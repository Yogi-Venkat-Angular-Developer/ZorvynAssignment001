import { useStore } from "../store/useStore";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import ThemeToggle from "../components/ThemeToggle";

const Dashboard = () => {
  const { user, loginTime, role, logout } = useStore();

  // 💰 CALCULATIONS
  const salary = user?.salary || 0;
  const spend = user?.initialSpend || 0;

  const needs = Math.round(salary * 0.5);
  const wants = Math.round(salary * 0.3);
  const savings = Math.round(salary * 0.2);

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-3">

        <div>
          <h1 className="text-xl md:text-3xl font-bold">
            Welcome {user?.name} 👋
          </h1>

          <p className="text-xs text-gray-400">
            Role: {role?.toUpperCase()}
          </p>
        </div>

        <div className="flex gap-2">
          <ThemeToggle />

          <button
            onClick={logout}
            className="px-3 py-1 bg-red-500 rounded hover:scale-105 transition"
          >
            Switch Login
          </button>
        </div>

      </div>

      {/* LOGIN TIME */}
      <p className="text-xs md:text-sm text-gray-400">
        Logged in at: {loginTime}
      </p>

      {/* MAIN CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

        <div className="card">
          <p className="label">Salary</p>
          <h2 className="value">₹{salary}</h2>
        </div>

        <div className="card">
          <p className="label">Month</p>
          <h2 className="value">{user?.month}</h2>
        </div>

        <div className="card">
          <p className="label">Initial Spend</p>
          <h2 className="value">₹{spend}</h2>
        </div>

      </div>

      {/* BUDGET SPLIT */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="card">
          <p className="label">Needs (50%)</p>
          <h2 className="value">₹{needs}</h2>
        </div>

        <div className="card">
          <p className="label">Wants (30%)</p>
          <h2 className="value">₹{wants}</h2>
        </div>

        <div className="card">
          <p className="label">Savings (20%)</p>
          <h2 className="value">₹{savings}</h2>
        </div>

      </div>

      {/* CHART */}
      <div className="card">
        <Charts />
      </div>

      {/* TABLE */}
      <div className="card">
        <TransactionTable />
      </div>

    </div>
  );
};

export default Dashboard;