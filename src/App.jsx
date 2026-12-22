import { useEffect, useState } from "react";
import SummaryCard from "./components/SummaryCard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";
import CategorySummary from "./components/CategorySummary";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("fintrack-transactions");

    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  // Menyimpan transaksi ke Local Storage
  useEffect(() => {
    localStorage.setItem(
      "fintrack-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Menghitung total pemasukan
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Menghitung total pengeluaran
  const totalExpense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Menghitung saldo
  const balance = totalIncome - totalExpense;

  // Menambahkan transaksi
  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [
      newTransaction,
      ...prevTransactions,
    ]);
  };

  // Menghapus transaksi
  const handleDeleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id)
    );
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

          <TransactionList
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>FinTrack © 2026 - Personal Finance Management</p>
      </footer>
    </div>
  );
}

export default App;