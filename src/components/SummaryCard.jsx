function SummaryCard({ title, amount, color }) {
  return (
    <div className="summary-card">
      <p className="summary-title">{title}</p>
      <h2 className={color}>
        {amount.toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
          minimumFractionDigits: 0,
        })}
      </h2>
    </div>
  );
}

export default SummaryCard;