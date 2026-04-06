import { useState } from "react";
import { useStore } from "../store/useStore";

const Onboarding = () => {
  const { setUser } = useStore();

  const [form, setForm] = useState({
    name: "",
    salary: "",
    month: "",
    spend: "",
  });

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const handleSubmit = () => {
    if (!form.name || !form.salary || !form.month) {
      alert("Fill all fields");
      return;
    }

    setUser({
      name: form.name,
      salary: Number(form.salary),
      month: form.month,
      initialSpend: Number(form.spend || 0),
    });
  };

  return (
    <div className="h-screen flex items-center justify-center px-4">

      <div className="bg-white/10 backdrop-blur p-6 rounded-xl w-full max-w-sm space-y-4">

        <h2 className="text-xl font-semibold">Setup Profile</h2>

        <input
          placeholder="Name"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Salary"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />

        {/* ALL MONTHS */}
        <select
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, month: e.target.value })}
        >
          <option value="">Select Month</option>
          {months.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Initial Spend"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, spend: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 w-full py-2 rounded hover:scale-105 transition"
        >
          Continue
        </button>

      </div>
    </div>
  );
};

export default Onboarding;