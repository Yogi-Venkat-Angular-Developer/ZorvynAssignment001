import { useState } from "react";
import { useStore } from "../store/useStore";

const AddTransactionForm = () => {
  const { addTransaction } = useStore();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
  });

  const handleSubmit = () => {
    if (!form.amount || !form.category) return;

    addTransaction({
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
    });

    setForm({ amount: "", category: "", type: "expense" });
  };

  return (
    <div className="bg-card p-4 rounded-xl border border-border space-y-3">

      <input
        placeholder="Amount"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
        className="w-full p-2 border rounded"
      />

      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
        className="w-full p-2 border rounded"
      />

      <select
        value={form.type}
        onChange={(e) =>
          setForm({ ...form, type: e.target.value })
        }
        className="w-full p-2 border rounded"
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-primary w-full py-2 rounded"
      >
        Add Transaction
      </button>
    </div>
  );
};

export default AddTransactionForm;