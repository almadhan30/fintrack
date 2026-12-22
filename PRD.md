# PRD – FinTrack

## Personal Finance Management

### 1. Informasi Proyek

- **Nama Aplikasi:** FinTrack
- **Jenis Aplikasi:** Catatan Keuangan Pribadi
- **Tujuan:** Membantu pengguna mencatat dan memantau pemasukan serta pengeluaran pribadi.
- **Platform:** Web Application
- **Teknologi:** React, Vite, JavaScript (JSX), CSS, dan Local Storage.

### 2. Latar Belakang

Pengelolaan keuangan pribadi membutuhkan pencatatan pemasukan dan pengeluaran yang teratur. Tanpa pencatatan, pengguna akan kesulitan mengetahui jumlah uang yang diterima, digunakan, dan tersisa.

FinTrack dikembangkan sebagai aplikasi sederhana yang membantu pengguna mencatat transaksi dan melihat ringkasan kondisi keuangan secara praktis.

### 3. Tujuan Aplikasi

1. Memudahkan pengguna mencatat pemasukan.
2. Memudahkan pengguna mencatat pengeluaran.
3. Menampilkan ringkasan kondisi keuangan.
4. Menyimpan riwayat transaksi.
5. Membantu pengguna memantau transaksi berdasarkan kategori dan pencarian.

### 4. Target Pengguna

Aplikasi ditujukan untuk individu yang ingin mengelola keuangan pribadi, seperti mahasiswa, pelajar, dan masyarakat umum.

### 5. Fitur Utama

#### 5.1 Dashboard

- Menampilkan total pemasukan.
- Menampilkan total pengeluaran.
- Menampilkan saldo akhir.
- Menampilkan ringkasan transaksi terbaru.

#### 5.2 Pencatatan Transaksi

- Pengguna dapat menambahkan transaksi.
- Pengguna dapat memilih jenis transaksi: pemasukan atau pengeluaran.
- Pengguna dapat mengisi nama transaksi, nominal, kategori, dan tanggal.
- Pengguna dapat menghapus transaksi.

#### 5.3 Kategori Transaksi

- Menyediakan kategori untuk pemasukan dan pengeluaran.
- Pemasukan memiliki kategori seperti Gaji, Uang Saku, dan Bonus.
- Pengeluaran memiliki kategori seperti Makanan, Transportasi, Pendidikan, dan Hiburan.

#### 5.4 Riwayat Transaksi

- Menampilkan seluruh transaksi yang telah dicatat.
- Menampilkan nama, jenis, nominal, kategori, dan tanggal transaksi.

#### 5.5 Pencarian dan Filter

- Pengguna dapat mencari transaksi berdasarkan nama.
- Pengguna dapat memfilter transaksi berdasarkan jenis transaksi.
- Pengguna dapat memfilter transaksi berdasarkan kategori.

### 6. Struktur Data

Setiap transaksi disimpan dengan struktur berikut:

```json
{
  "id": 1734230000000,
  "description": "Makan siang",
  "amount": 25000,
  "type": "expense",
  "category": "Makanan",
  "date": "2026-12-22"
}
```

Keterangan:

- `id`: Identitas unik transaksi.
- `description`: Nama atau keterangan transaksi.
- `amount`: Nominal transaksi.
- `type`: Jenis transaksi (`income` atau `expense`).
- `category`: Kategori transaksi.
- `date`: Tanggal transaksi.

### 7. Penyimpanan Data

- Data transaksi disimpan menggunakan Local Storage.
- Data tetap tersedia ketika halaman dimuat ulang.
- Setiap perubahan transaksi harus memperbarui data di Local Storage.
- Aplikasi tidak membutuhkan database eksternal.

### 8. Kriteria Penerimaan (Acceptance Criteria)

Aplikasi dianggap memenuhi kebutuhan apabila:

1. Pengguna dapat membuka halaman dashboard.
2. Dashboard menampilkan total pemasukan, pengeluaran, dan saldo dengan benar.
3. Pengguna dapat menambahkan transaksi pemasukan.
4. Pengguna dapat menambahkan transaksi pengeluaran.
5. Transaksi yang ditambahkan muncul di riwayat transaksi.
6. Pengguna dapat menghapus transaksi.
7. Data transaksi tetap tersimpan setelah halaman dimuat ulang.
8. Pengguna dapat mencari transaksi berdasarkan nama.
9. Pengguna dapat memfilter transaksi berdasarkan jenis dan kategori.
10. Tampilan aplikasi dapat digunakan pada desktop maupun perangkat mobile.

### 9. Rencana Pengembangan

Pengembangan dilakukan secara bertahap menggunakan GitHub Branch dan Pull Request.

| Tahap | Branch                      | Fitur                                  |
| ----- | --------------------------- | -------------------------------------- |
| PR 1  | `fitur/dashboard-transaksi` | Dashboard dan pencatatan transaksi     |
| PR 2  | `fitur/kategori-transaksi`  | Kategori transaksi                     |
| PR 3  | `fitur/filter-pencarian`    | Pencarian dan filter riwayat transaksi |

### 10. Deployment

Aplikasi akan diunggah ke GitHub sebagai repository proyek dan di-deploy menggunakan Vercel agar dapat diakses secara publik.
