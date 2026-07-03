Berikut adalah versi yang telah disesuaikan untuk Website Richesse sebagai website pemesanan makanan (rice bowl dan makanan cepat saji).

PRODUCT REQUIREMENTS DOCUMENT (PRD)

Website Richesse

Versi Dokumen: 1.0

Tanggal: Juli 2026

Product Owner: Tim Richesse

Project: Website Pemesanan Makanan "Richesse"

---

1. Project Overview

1.1 Name6a Produk

Website Richesse

1.2 Latar Belakang

Richesse merupakan usaha kuliner yang menyediakan berbagai menu makanan seperti rice bowl, ayam crispy, kentang goreng, camilan, dan minuman. Untuk meningkatkan kualitas pelayanan dan memperluas jangkauan pelanggan, Richesse membutuhkan website sebagai media informasi sekaligus sistem pemesanan online.

Saat ini proses penjualan masih mengandalkan media sosial dan aplikasi pesan instan sehingga pelanggan harus menghubungi admin secara manual. Website Richesse diharapkan menjadi pusat informasi menu, promo, serta mempermudah proses pemesanan secara cepat dan praktis.

---

2. Problem Statement

Permasalahan yang dihadapi:

- Informasi menu masih tersebar di media sosial.
- Pemesanan dilakukan melalui chat sehingga membutuhkan waktu lama.
- Pelanggan kesulitan melihat seluruh menu beserta harga.
- Promo belum terkelola secara otomatis.
- Tidak tersedia riwayat pemesanan pelanggan.
- Admin masih mencatat pesanan secara manual.

---

3. Goals

Website dibuat untuk:

- Mempermudah pelanggan melakukan pemesanan makanan.
- Menampilkan katalog menu secara lengkap.
- Mengurangi proses pemesanan manual.
- Mempermudah pengelolaan pesanan oleh admin.
- Meningkatkan penjualan dan loyalitas pelanggan.
- Memberikan pengalaman pengguna (User Experience) yang lebih baik.

---

4. Success Metrics

Target keberhasilan:

- Waktu pemesanan kurang dari 3 menit.
- Minimal 80% transaksi dilakukan melalui website.
- Bounce Rate di bawah 40%.
- Tingkat konversi penjualan minimal 15%.
- Kepuasan pelanggan minimal 4,5/5.
- Loading website kurang dari 3 detik.

---

5. Stakeholders

Role| Tanggung Jawab
Product Owner| Menentukan kebutuhan produk
UI/UX Designer| Mendesain tampilan website
Front-End Developer| Mengembangkan antarmuka website
Back-End Developer| Mengembangkan server dan database
QA Tester| Menguji sistem
Admin Richesse| Mengelola menu dan pesanan
Customer| Menggunakan website

---

6. Target User

Primary User

- Pelajar
- Mahasiswa
- Karyawan
- Keluarga

Usia:

15–40 tahun

Secondary User

- Komunitas
- Wisatawan
- Pelanggan yang memesan dalam jumlah besar

---

7. User Persona

Persona 1

Nama: Nanda

Usia: 20 Tahun

Status: Mahasiswa

Kebutuhan:

- Ingin memesan makanan dengan cepat.
- Dapat melihat harga dan deskripsi menu sebelum membeli.
- Dapat melakukan pembayaran secara online.

Pain Point:

- Harus chat admin.
- Menunggu balasan cukup lama.
- Sulit melihat semua menu dalam satu tempat.

---

8. User Journey

Customer membuka website

↓

Melihat daftar menu

↓

Memilih produk

↓

Menentukan jumlah pesanan

↓

Menambahkan menu ke keranjang

↓

Checkout

↓

Pembayaran

↓

Pesanan diproses

↓

Pesanan selesai

---

9. Sitemap

Home

├── Menu

├── Promo

├── Tentang Kami

├── Artikel

├── FAQ

├── Contact

├── Login

├── Register

├── Cart

├── Checkout

├── Profile

└── Admin Dashboard

---

10. Functional Requirements

Home

Fitur:

- Banner promosi
- Menu favorit
- Promo terbaru
- Testimoni pelanggan
- Informasi Richesse
- Footer

---

Login

Pengguna dapat:

- Login Email
- Login Google
- Lupa Password

---

Register

Pengguna dapat membuat akun menggunakan:

- Nama
- Email
- Password
- Nomor HP

---

Menu

Menampilkan:

- Foto Menu
- Nama Menu
- Harga
- Deskripsi
- Kategori
- Rating
- Tombol Pesan

---

Detail Produk

Menampilkan:

- Foto Produk
- Harga
- Deskripsi
- Komposisi
- Pilihan tingkat kepedasan
- Pilihan ukuran/porsi
- Tambahan topping
- Status stok

---

Cart

Fitur:

- Tambah produk
- Hapus produk
- Edit jumlah
- Hitung subtotal otomatis

---

Checkout

Input:

- Nama
- Alamat
- Nomor HP
- Metode Pembayaran
- Catatan Pesanan
- Voucher

---

Payment

Metode:

- QRIS
- Transfer Bank
- E-Wallet
- COD

---

Order Tracking

Status:

Menunggu Pembayaran

↓

Diproses

↓

Sedang Dimasak

↓

Sedang Diantar / Siap Diambil

↓

Selesai

---

Customer Profile

Menampilkan:

- Riwayat Pesanan
- Alamat
- Wishlist
- Voucher
- Edit Profil

---

Contact

- WhatsApp
- Instagram
- Google Maps
- Email

---

11. Admin Features

- Dashboard
- Kelola Menu
- Kelola Promo
- Kelola Pesanan
- Kelola Customer
- Kelola Banner
- Kelola Artikel
- Kelola Voucher
- Laporan Penjualan
- Export Excel

---

12. Non Functional Requirements

Performance

- Loading < 3 detik
- Mendukung 1000 pengguna secara bersamaan
- Response API < 500 ms

---

Security

- HTTPS
- JWT Authentication
- Password Hash
- Role Management
- CAPTCHA Login

---

Compatibility

- Google Chrome
- Mozilla Firefox
- Safari
- Microsoft Edge
- Android
- iPhone
- Tablet
- Desktop

---

Availability

Uptime 99%

---

13. Database

Table User

- id
- nama
- email
- password
- phone

Table Product

- id
- nama
- kategori
- harga
- stok
- deskripsi
- gambar

Table Order

- id
- user_id
- total
- status
- tanggal

Table Order Detail

- id
- order_id
- product_id
- qty
- subtotal

Table Promo

- id
- nama
- diskon
- tanggal_mulai
- tanggal_selesai

---

14. API Requirement

- GET /products
- GET /product/{id}
- POST /login
- POST /register
- POST /checkout
- GET /orders
- GET /profile
- PUT /profile
- DELETE /cart

---

15. UI Requirement

Dominan warna:

- Merah Maroon
- Putih
- Krem

Font:

- Poppins

Button:

- Rounded
- Responsive
- Dark Mode (Opsional)

---

16. Wireframe

Homepage

Navbar

↓

Banner

↓

Kategori Menu

↓

Menu Best Seller

↓

Promo

↓

Testimoni

↓

Footer

---

Product Page

Filter

↓

Grid Produk

↓

Pagination

---

Checkout

Alamat

↓

Ringkasan Pesanan

↓

Pembayaran

↓

Konfirmasi

---

17. Business Rules

- Customer wajib login sebelum checkout.
- Voucher hanya dapat digunakan satu kali.
- Pesanan otomatis dibatalkan setelah 30 menit jika belum dibayar.
- Menu yang stoknya habis tidak dapat dipesan.
- Admin dapat mengubah status pesanan.

---

18. Acceptance Criteria

- Home berhasil ditampilkan.
- Login berhasil.
- Register berhasil.
- Checkout berhasil.
- Pembayaran berhasil.
- Admin dapat mengubah status pesanan.
- Customer menerima notifikasi pesanan.
- Riwayat pesanan tersimpan.

---

19. Timeline

Analisis Kebutuhan: 1 minggu

Desain UI/UX: 2 minggu

Front-End Development: 3 minggu

Back-End Development: 3 minggu

Testing: 2 minggu

Deployment: 1 minggu

Total estimasi: 12 minggu

---

20. Future Development

- Program Membership.
- Sistem Poin dan Reward.
- Loyalty Member.
- Live Chat Customer Service.
- AI Recommendation Menu.
- Multi Cabang.
- Integrasi dengan aplikasi mobile.
- Dashboard analitik penjualan.

---

21. Lampiran

- Wireframe UI.
- Desain Figma.
- ERD Database.
- Flowchart Sistem.
- Use Case Diagram.
- Sequence Diagram.
- Activity Diagram.
- API Documentation.Versi ini sudah disesuaikan dengan Website Richesse sebagai platform pemesanan makanan. Jika Richesse memiliki konsep khusus (misalnya restoran ayam crispy, rice bowl premium, atau fast food), detail menu, fitur, dan identitas visual dapat disesuaikan lagi agar benar-benar mencerminkan bisnis Richesse.

```

```
