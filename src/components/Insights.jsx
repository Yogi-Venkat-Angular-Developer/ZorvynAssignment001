import { useStore } from "../store/useStore";

const Insights = () => {
  const { transactions } = useStore();

  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const categories = Object.keys(categoryMap);

  const highest =
    categories.length > 0
      ? categories.reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  return (
    <div className="bg-card p-5 rounded-xl border border-border">
      <h2 className="text-lg mb-3">Insights</h2>

      <p className="text-gray-300">
        Highest spending category:{" "}
        <span className="text-red-400">{highest}</span>
      </p>
    </div>
  );
};

export default Insights;