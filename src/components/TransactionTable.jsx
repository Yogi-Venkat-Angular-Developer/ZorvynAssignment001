import { useMemo, useState } from "react";
import { useStore } from "../store/useStore";
import EditTransactionModal from "./EditTransactionModal";

const TransactionTable = () => {
  const {
    transactions,
    search,
    setSearch,
    filter,
    setFilter,
    deleteTransaction,
    updateTransaction,
    user,
  } = useStore();

  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  // ✅ FILTERED DATA
  const filteredData = useMemo(() => {
    return transactions
      .filter((t) =>
        t.category.toLowerCase().includes(search.toLowerCase())
      )
      .filter((t) =>
        filter === "all" ? true : t.type === filter
      );
  }, [transactions, search, filter]);

  // ✅ CALCULATIONS
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const balance =
    (user?.salary || 0) + totalIncome - totalExpense;

  return (
    <div className="w-full">

      {/* SUMMARY */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4 text-sm">
        <p>
          Income:{" "}
          <span className="text-green-400">₹{totalIncome}</span>
        </p>

        <p>
          Expense:{" "}
          <span className="text-red-400">₹{totalExpense}</span>
        </p>

        <p>
          Balance:{" "}
          <span className="text-blue-400">₹{balance}</span>
        </p>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">

        <input
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 flex-1 rounded border"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 rounded border"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-150 w-full text-left">

          <thead>
            <tr className="text-gray-400 text-sm">
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  No transactions yet 🚀
                </td>
              </tr>
            ) : (
              filteredData.map((t) => {
                const isIncome = t.type === "income";

                return (
                  <tr
                    key={t.id}
                    className="border-t hover:bg-white/5 transition"
                  >
                    <td>{t.date}</td>
                    <td>{t.category}</td>

                    <td
                      className={`font-semibold ${
                        isIncome
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {isIncome ? "+" : "-"} ₹{t.amount}
                    </td>

                    <td>
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          isIncome
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {isIncome ? "Credited" : "Debited"}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="flex gap-2">

                      <button
                        onClick={() => {
                          setSelected(t);   // ✅ pass data
                          setOpen(true);
                        }}
                        className="text-blue-400 text-xs hover:underline"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTransaction(t.id)}
                        className="text-red-400 text-xs hover:underline"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                );
              })
            )}
          </tbody>

        </table>
      </div>

      {/* ✅ MODAL */}
      <EditTransactionModal
        isOpen={open}
        data={selected}
        onClose={() => setOpen(false)}
        onSave={(updated) => {
          updateTransaction(updated); // ✅ correct update
          setOpen(false);
        }}
      />

    </div>
  );
};

export default TransactionTable;