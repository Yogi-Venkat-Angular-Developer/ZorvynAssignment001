import { useState, useEffect } from "react";

const EditTransactionModal = ({ isOpen, onClose, onSave, data }) => {
  const [form, setForm] = useState({
    id: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // ✅ Load data properly when modal opens
  useEffect(() => {
    if (data) {
      setForm(data);
    }
  }, [data]);

  // ❌ Prevent empty modal
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">

      {/* MODAL CARD */}
      <div className="bg-[#0f172a] text-white p-6 rounded-xl w-full max-w-sm space-y-4 border border-white/10">

        <h2 className="text-lg font-semibold">Edit Transaction</h2>

        {/* AMOUNT */}
        <input
          type="number"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: Number(e.target.value) })
          }
          className="w-full p-2 rounded bg-white/10 border border-white/20 outline-none"
        />

        {/* CATEGORY */}
        <input
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
          className="w-full p-2 rounded bg-white/10 border border-white/20 outline-none"
        />

        {/* TYPE */}
        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
          className="w-full p-2 rounded bg-white/10 border border-white/20"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        {/* BUTTONS */}
        <div className="flex gap-3">

          <button
            onClick={() => onSave(form)}
            className="flex-1 py-2 rounded bg-green-500 hover:scale-105 transition"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-2 rounded bg-red-500 hover:scale-105 transition"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
};

export default EditTransactionModal;