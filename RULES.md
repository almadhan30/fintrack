# RULES – FinTrack

## 1. Teknologi

- Gunakan React dengan Vite.
- Gunakan JavaScript (JSX), bukan TypeScript.
- Gunakan CSS untuk styling.
- Gunakan Local Storage untuk menyimpan data.
- Jangan menambahkan library eksternal tanpa alasan yang jelas.

## 2. Struktur Kode

- Gunakan React Functional Components.
- Pisahkan komponen agar kode mudah dibaca dan dikelola.
- Simpan komponen reusable di folder `src/components`.
- Gunakan nama komponen dengan format PascalCase.
- Gunakan nama variabel dan fungsi yang deskriptif.

## 3. Aturan Pengelolaan Data

- Gunakan struktur transaksi yang sudah ditentukan dalam PRD.md.
- Setiap transaksi harus memiliki ID unik.
- Nominal transaksi harus berupa angka positif.
- Jenis transaksi hanya boleh `income` atau `expense`.
- Simpan perubahan data ke Local Storage.
- Pastikan data tetap tersedia setelah halaman dimuat ulang.

## 4. Aturan Tampilan

- Gunakan desain yang sederhana, modern, dan mudah dipahami.
- Pastikan tampilan responsif untuk desktop dan mobile.
- Gunakan format Rupiah (IDR) untuk nominal uang.
- Gunakan warna yang konsisten untuk membedakan pemasukan dan pengeluaran.
- Pastikan setiap tombol memiliki fungsi yang jelas.

## 5. Aturan Git dan GitHub

- Gunakan branch `main` sebagai branch utama.
- Setiap fitur baru harus dikembangkan melalui feature branch.
- Gunakan nama branch sesuai fitur yang dikerjakan.
- Gunakan commit message yang jelas dan deskriptif.
- Lakukan `git pull` sebelum memulai pekerjaan pada branch yang membutuhkan pembaruan.
- Gabungkan fitur ke `main` melalui Pull Request.
- Setiap Pull Request harus memiliki judul dan deskripsi yang jelas.
- Hindari mengerjakan seluruh fitur langsung di branch `main`.

## 6. Aturan Pengembangan

- Kerjakan fitur secara bertahap sesuai PRD.md.
- Pastikan fitur yang sudah dibuat berjalan sebelum melanjutkan.
- Periksa kembali kode setelah mendapatkan bantuan AI.
- Hindari kode duplikat yang tidak diperlukan.
- Jangan menghapus fitur yang sudah berjalan tanpa alasan yang jelas.

## 7. Aturan Deployment

- Pastikan aplikasi berhasil dijalankan secara lokal.
- Pastikan proses build berhasil menggunakan `npm run build`.
- Hubungkan repository GitHub dengan Vercel.
- Pastikan deployment Production dapat diakses secara publik.
