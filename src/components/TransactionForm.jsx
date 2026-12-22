import { useState } from "react";

function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Makanan");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || Number(amount) <= 0) {
      alert("Nama transaksi dan nominal harus diisi dengan benar!");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    };

    onAddTransaction(newTransaction);

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("Makanan");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>Tambah Transaksi</h2>

      <div className="form-group">
        <label>Nama Transaksi</label>
        <input
          type="text"
          placeholder="Contoh: Makan siang"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Nominal (Rp)</label>
        <input
          type="number"
          placeholder="Masukkan nominal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="1"
          required
        />
      </div>

      <div className="form-group">
        <label>Jenis Transaksi</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
      </div>

      <div className="form-group">
        <label>Kategori</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {type === "income" ? (
            <>
              <option value="Gaji">Gaji</option>
              <option value="Uang Saku">Uang Saku</option>
              <option value="Bonus">Bonus</option>
            </>
          ) : (
            <>
              <option value="Makanan">Makanan</option>
              <option value="Transportasi">Transportasi</option>
              <option value="Pendidikan">Pendidikan</option>
              <option value="Hiburan">Hiburan</option>
            </>
          )}
        </select>
      </div>

      <div className="form-group">
        <label>Tanggal</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="submit-button">
        Simpan Transaksi
      </button>
    </form>
  );
}

export default TransactionForm;