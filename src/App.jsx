import { useEffect, useState } from "react";
import SummaryCard from "./components/SummaryCard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import CategorySummary from "./components/CategorySummary";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("fintrack-transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    localStorage.setItem("fintrack-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpense;

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id)
    );
  };

  const categories = [
    ...new Set(transactions.map((transaction) => transaction.category)),
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      filterType === "all" || transaction.type === filterType;

    const matchesCategory =
      filterCategory === "all" || transaction.category === filterCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const handleResetFilter = () => {
    setSearchTerm("");
    setFilterType("all");
    setFilterCategory("all");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>FinTrack</h1>
        <p>Kelola keuangan pribadi dengan lebih mudah.</p>
      </header>

      <main>
        <section className="summary-section">
          <SummaryCard
            title="Total Pemasukan"
            amount={totalIncome}
            color="income-text"
          />
          <SummaryCard
            title="Total Pengeluaran"
            amount={totalExpense}
            color="expense-text"
          />
          <SummaryCard
            title="Saldo Akhir"
            amount={balance}
            color="balance-text"
          />
        </section>

        <CategorySummary transactions={transactions} />

        <section className="content-section">
          <TransactionForm onAddTransaction={handleAddTransaction} />

          <div className="transaction-list">
            <h2>Riwayat Transaksi</h2>

            <div className="filter-section">
              <input
                type="text"
                placeholder="Cari transaksi..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <select
                value={filterType}
                onChange={(event) => setFilterType(event.target.value)}
              >
                <option value="all">Semua Jenis</option>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>

              <select
                value={filterCategory}
                onChange={(event) => setFilterCategory(event.target.value)}
              >
                <option value="all">Semua Kategori</option>
                {categories.map((category) => (
                  <option value={category} key={category}>
                    {category}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="reset-filter-button"
                onClick={handleResetFilter}
              >
                Reset Filter
              </button>
            </div>

            <TransactionList
              transactions={filteredTransactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>FinTrack © 2026 - Personal Finance Management</p>
      </footer>
    </div>
  );
}

export default App;