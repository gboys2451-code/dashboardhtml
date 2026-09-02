# 📂 ModulApp - Student Assignment Repository Platform

ModulApp adalah platform repositori berbasis web minimalis yang dirancang untuk mengumpulkan, mengorganisasi, dan menampilkan seluruh kumpulan tugas kuliah mahasiswa dalam satu wadah terpusat. Aplikasi ini mempermudah mahasiswa dalam memantau riwayat modul praktikum, tugas harian, serta proyek akhir semester secara rapi dan mudah diakses.

---

## ⚡ Fitur Utama (Core Features)

- **Centralized Assignment Directory:** Menampilkan daftar katalog seluruh tugas kuliah yang dikelompokkan berdasarkan nama mata kuliah atau nomor modul praktikum.
- **Dynamic Task Filter & Search:** Fitur pencarian cepat dan penyaringan tugas berdasarkan status (Belum Selesai, Sudah Dikumpul, Perlu Revisi) atau tenggat waktu (*deadline*).
- **Client-Side Data Persistence:** Memanfaatkan fitur bawaan browser (Web Storage API / `localStorage`) untuk menyimpan data penambahan tugas baru secara lokal tanpa memerlukan konfigurasi database eksternal.
- **Responsive & Lightweight Visuals:** Antarmuka web yang super ringan dan responsif, nyaman dibuka melalui layar HP (*mobile browser*) maupun komputer desktop.

---

## 🛠️ Tech Stack & Tools yang Digunakan

Proyek ini dibangun murni menggunakan teknologi web dasar (*native web technologies*) demi performa yang instan dan tanpa dependensi rumit:

1. **HTML5:** Digunakan untuk merancang struktur semantik halaman web, form input tugas, dan tabel direktori modul.
2. **Vanilla JavaScript (ES6+):** Digunakan untuk menangani seluruh logika manipulasi DOM secara dinamis, sistem filter data array tugas, serta manajemen penyimpanan ke `localStorage`.
3. **CSS3 (atau Tailwind CSS CDN):** Digunakan untuk memberikan sentuhan gaya visual tata letak yang bersih, modern, dan tata warna yang ergonomis.

---

## 🚀 Panduan Instalasi & Cara Menjalankan Proyek

Kelebihan utama dari proyek berbasis HTML & JavaScript murni ini adalah **tidak memerlukan proses kompilasi atau server lokal yang rumit**. Anda bisa langsung menjalankannya dalam hitungan detik:

### 1. Clone Repositori
Buka terminal atau command prompt Anda, pilih folder direktori tujuan, lalu jalankan perintah:
```bash
git clone https://github.com
cd ModulApp
```

### 2. Cara Menjalankan Aplikasi
Anda memiliki dua cara mudah untuk membuka dan melihat aplikasi ini berjalan:

- **Cara 1 (Langsung Klik):** 
  Buka folder proyek `ModulApp` melalui File Explorer komputer Anda, lalu klik dua kali pada file **`index.html`**. Web akan langsung terbuka di browser utama Anda (Chrome/Firefox/Edge).
  
- **Cara 2 (Menggunakan VS Code Live Server - Direkomendasikan):**
  Jika Anda membuka proyek ini menggunakan VS Code, instal ekstensi bernama **Live Server**. Setelah terinstal, klik kanan pada file `index.html` dan pilih opsi **"Open with Live Server"**. Web akan berjalan secara lokal di alamat `http://127.0.0.1:5500`.

---

## 📂 Struktur Direktori Proyek

```text
ModulApp/
│
├── index.html          # Halaman utama (Dashboard Utama & List Tugas)
├── detail.html         # Halaman rincian konten modul/tugas (opsional)
├── css/
│   └── style.css       # File konfigurasi gaya visual dan tata letak
└── js/
    └── app.js          # Core JavaScript (Logika CRUD & LocalStorage)
```
