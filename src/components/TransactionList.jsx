function TransactionList({ transactions, onDeleteTransaction }) {
  const formatRupiah = (amount) => {
    return amount.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };

  return (
    <div className="transaction-list">
      <h2>Riwayat Transaksi</h2>

      {transactions.length === 0 ? (
        <p className="empty-message">Belum ada transaksi.</p>
      ) : (
        <div className="transaction-items">
          {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
              <div className="transaction-info">
                <h3>{transaction.description}</h3>
                <p>
                  {transaction.category} • {transaction.date}
                </p>
              </div>

              <div className="transaction-actions">
                <span
                  className={
                    transaction.type === "income"
                      ? "income-text"
                      : "expense-text"
                  }
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatRupiah(transaction.amount)}
                </span>

                <button
                  className="delete-button"
                  onClick={() => onDeleteTransaction(transaction.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;