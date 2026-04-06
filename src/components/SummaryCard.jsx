const SummaryCard = ({ title, amount, color }) => {
  return (
    <div className="bg-card p-5 rounded-xl border border-border hover:-translate-y-1 transition-all">
      <h2 className="text-sm text-gray-400">{title}</h2>

      <p className={`text-2xl font-semibold mt-2 ${color}`}>
        ₹{amount}
      </p>
    </div>
  );
};

export default SummaryCard;