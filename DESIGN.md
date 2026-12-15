# MyLibrary — Design Document

## 1. Project Overview

MyLibrary adalah aplikasi perpustakaan digital untuk mengelola koleksi buku secara sederhana dan praktis.

## 2. Target Users

Aplikasi ini ditujukan untuk pengguna yang ingin menyimpan, mencari, dan mengatur koleksi buku pribadi.

## 3. Pages

- **Dashboard:** Menampilkan statistik jumlah buku dan grafik.
- **Explore:** Menampilkan daftar buku, pencarian, dan filter genre.
- **Book Detail:** Menampilkan informasi lengkap sebuah buku.
- **Manage:** Menambahkan, mengedit, dan menghapus buku.
- **Favorite:** Menampilkan buku yang disukai.
- **About:** Menampilkan informasi aplikasi.
- **Not Found:** Menampilkan halaman ketika alamat tidak ditemukan.

## 4. Design Concept

MyLibrary menggunakan desain minimalis dan modern dengan warna utama biru, latar belakang abu-abu muda, serta kartu berwarna putih.

## 5. Components

- Navbar
- BookCard
- BookForm
- SearchBar
- StatCard
- LibraryChart
- OpenLibrary

## 6. Data Management

Data buku dan daftar favorit disimpan menggunakan LocalStorage agar tetap tersedia setelah halaman di-refresh.

Open Library API digunakan untuk mengambil informasi buku dari sumber eksternal.

## 7. Responsive Design

Layout menggunakan Tailwind CSS dengan grid responsif agar aplikasi dapat menyesuaikan ukuran layar desktop maupun perangkat mobile.

## 8. Unique Feature

Fitur Favorite memungkinkan pengguna menyimpan buku pilihan dan melihatnya kembali pada halaman khusus.