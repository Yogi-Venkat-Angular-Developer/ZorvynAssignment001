import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useStore } from "../store/useStore";

const Charts = () => {
  const { transactions, user } = useStore();

  let balance = (user?.salary || 0) - (user?.initialSpend || 0);

  const data = transactions.map((t) => {
    balance += t.type === "income" ? t.amount : -t.amount;

    return {
      date: t.date,
      balance,
    };
  });

  return (
    <div className="w-full">

      <h2 className="mb-4 text-base md:text-lg font-semibold">
        Balance Trend ({user?.month})
      </h2>

      <div className="w-full h-55 md:h-75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <Tooltip />
            <Line dataKey="balance" stroke="#6366F1" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Charts;