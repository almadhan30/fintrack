function CategorySummary({ transactions }) {
  const categories = {};

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      categories[transaction.category] =
        (categories[transaction.category] || 0) + transaction.amount;
    });

  const formatRupiah = (amount) => {
    return amount.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };

  const categoryEntries = Object.entries(categories).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <section className="category-summary">
      <h2>Pengeluaran Berdasarkan Kategori</h2>

      {categoryEntries.length === 0 ? (
        <p className="empty-message">Belum ada data pengeluaran.</p>
      ) : (
        <div className="category-items">
          {categoryEntries.map(([category, amount]) => (
            <div className="category-item" key={category}>
              <span>{category}</span>
              <strong>{formatRupiah(amount)}</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CategorySummary;