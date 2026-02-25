# 🚀 PANDUAN DEPLOY JE-P3 KE SHARED HOSTING (HULU KE HILIR)

> **Created by: Master Polymath #1 di Dunia**
> **Untuk:** pppbisnis.com
> **Hari:** <?php echo date('d F Y'); ?>

---

## 📋 DAFTAR ISI
1. [Persiapan](#1-persiapan)
2. [Setup Database](#2-setup-database)
3. [Upload File](#3-upload-file)
4. [Test Website](#4-test-website)
5. [Tips Tambahan](#5-tips-tambahan)
6. [Troubleshooting](#6-troubleshooting)

---

## 1. PERSIAPAN

### 1.1. Pastikan Kamu Punya:
- ✅ Domain: pppbisnis.com
- ✅ Shared Hosting (yang support PHP dan MySQL)
- ✅ Akses ke cPanel (atau panel hosting lainnya)

### 1.2. Rekomendasi Hosting (Jika Belum Punya):
| Hosting | Harga/Bulan | Kelebihan |
|---------|-------------|-----------|
| Niagahoster | Rp32.500 | Support bahasa Indonesia 24/7 |
| Hostinger | Rp39.900 | Murah & fast |
| Domainesia | Rp15.000 | Paling murah |

---

## 2. SETUP DATABASE

### 2.1. Login ke cPanel
1. Buka browser
2. Ketik: `namadomain.com/cpanel` (ganti namadomain dengan domain kamu)
3. Login dengan username & password dari hosting

### 2.2. Buat Database
1. Di cPanel, cari menu **"MySQL® Database Wizard"**
2. Klik dan ikuti langkah:
   
   **Step 1: Create a Database**
   - Database name: `pppbisnis_jep3` (atau nama lain, catat!)
   - Klik "Next Step"
   
   **Step 2: Create Database Users**
   - Username: `pppbisnis_admin` (atau nama lain)
   - Password: Buat password kuat (CATAT PASSWORD INI!)
   - Klik "Create User"
   
   **Step 3: Add User to Database**
   - Pilih user yang baru dibuat
   - Pilih "ALL PRIVILEGES"
   - Klik "Next Step"
   - Selesai! Database siap.

### 2.3. Import Database Structure
1. Di cPanel, cari menu **"phpMyAdmin"**
2. Klik untuk membuka phpMyAdmin
3. Di sebelah kiri, klik database yang baru dibuat (`pppbisnis_jep3`)
4. Klik tab **"SQL"** di bagian atas
5. Copy semua kode dari file `database.sql`
6. Paste ke kolom SQL
7. Klik **"Go"**
8. ✅ Tabel `registrations` dan `stats` akan terbuat!

### 2.4. Update Konfigurasi Database
1. Buka file `db-config.php`
2. Edit bagian ini:

```php
// GANTI DENGAN DATA DATABASE KAMU
define('DB_HOST', 'localhost');
define('DB_NAME', 'pppbisnis_jep3');  // Ganti dengan nama database kamu
define('DB_USER', 'pppbisnis_admin'); // Ganti dengan username database kamu
define('DB_PASS', 'password_kamu');   // Ganti dengan password database kamu
```

3. Save file

---

## 3. UPLOAD FILE

### 3.1. Cara 1: Via File Manager (cPanel)
1. Di cPanel, cari menu **"File Manager"**
2. Klik folder `public_html` (ini adalah folder website)
3. Upload semua file ini:
   - `db-config.php`
   - `api-register.php`
   - `admin-registrations.php`
   - Folder `out/` (berisi static website dari Next.js)
   
4. Jika folder `out/` berisi subfolder, pindahkan semua file dari dalam `out/` langsung ke `public_html/`

### 3.2. Cara 2: Via FTP (Lebih Cepat)
1. Download aplikasi **FileZilla** (gratis)
2. Install FileZilla
3. Buka FileZilla dan isi:
   - Host: `pppbisnis.com` (atau IP address dari hosting)
   - Username: username FTP dari cPanel
   - Password: password FTP dari cPanel
   - Port: 21
4. Klik "Quickconnect"
5. Di sebelah kiri (local site), pilih folder file website
6. Di sebelah kanan (remote site), buka folder `public_html`
7. Drag & drop semua file ke folder `public_html`
8. Tunggu sampai selesai upload

### 3.3. File yang Perlu Di-Upload:
```
public_html/
├── index.html              (dari folder out/)
├── _next/                  (dari folder out/)
├── db-config.php           (dari deploy-files/)
├── api-register.php        (dari deploy-files/)
├── admin-registrations.php (dari deploy-files/)
├── assets/                 (jika ada)
└── ... (file lainnya dari Next.js build)
```

---

## 4. TEST WEBSITE

### 4.1. Test Frontend
1. Buka browser
2. Ketik: `https://pppbisnis.com`
3. ✅ Website harus muncul dengan tema hijau-putih
4. Coba isi form registrasi
5. Klik tombol daftar

### 4.2. Test Backend
1. Setelah daftar, harus muncul pesan: "Pendaftaran Berhasil!"
2. Cek data di database:
   - Buka cPanel → phpMyAdmin
   - Pilih database
   - Klik tabel `registrations`
   - Data yang baru saja diinput harus muncul di sini

### 4.3. Test Admin Panel
1. Buka: `https://pppbisnis.com/admin-registrations.php`
2. Masukkan password (yang ada di `admin-registrations.php`)
3. ✅ Kamu akan melihat semua data registrasi
4. ✅ Lihat statistik di dashboard

---

## 5. TIPS TAMBAHAN

### 5.1. Keamanan
- **Ganti password admin** di `admin-registrations.php`:
  ```php
  $admin_password = "ganti_password_disini123"; // GANTI INI!
  ```

- **Protect folder admin** (opsional):
  1. Di cPanel → File Manager
  2. Klik kanan folder → "Password Protect"
  3. Set username & password

### 5.2. Backup Rutin
1. Di cPanel → "Backup Wizard"
2. Pilih "Backup"
3. Download backup database & files
4. Simpan di komputer atau cloud storage

### 5.3. Monitoring
- Cek admin panel setiap hari
- Follow-up registrasi yang pending
- Kirim WhatsApp ke user yang belum bayar sebelum deadline

### 5.4. Integrasi WhatsApp (Opsi Lanjut)
Untuk kirim notifikasi WhatsApp otomatis, bisa gunakan:
- WhatsApp Business API (berbayar)
- Service pihak ketiga: wablas.com, wa.kirim.link, dll

---

## 6. TROUBLESHOOTING

### Problem 1: Website tidak muncul (Error 404/500)
**Solusi:**
- Pastikan semua file sudah di-upload dengan benar
- Cek file `index.html` ada di folder `public_html/`
- Cek error log di cPanel → "Errors"

### Problem 2: Form tidak bisa submit
**Solusi:**
- Cek file `api-register.php` sudah di-upload
- Cek koneksi database di `db-config.php`
- Test API langsung: buka `https://pppbisnis.com/api-register.php` di browser

### Problem 3: Database connection error
**Solusi:**
- Cek nama database, username, password di `db-config.php`
- Pastikan database sudah dibuat di MySQL
- Pastikan user sudah di-add ke database dengan privileges

### Problem 4: Admin panel tidak bisa login
**Solusi:**
- Cek password di `admin-registrations.php`
- Password: default adalah "ganti_password_disini123"
- Pastikan sudah diganti dengan password baru

### Problem 5: CSS/Styles tidak muncul
**Solusi:**
- Pastikan folder `_next/` sudah di-upload
- Cek file `_next/static/css/` ada isinya
- Clear cache browser (Ctrl + F5)

---

## 📞 BANTUAN TAMBAHAN

Jika masih ada masalah:
1. Cek error log di cPanel: "Errors" menu
2. Hubungi support hosting (Niagahoster, Hostinger, dll)
3. Mereka akan bantu dengan detail

---

## 🎉 SELESAI!

**Kamu sekarang punya:**
- ✅ Website JE-P3 online di pppbisnis.com
- ✅ System registrasi yang berfungsi
- ✅ Database untuk menyimpan data
- ✅ Admin panel untuk monitoring

**Langkah Selanjutnya:**
1. Promosikan website
2. Follow-up setiap registrasi
3. Process pembayaran
4. Onboarding member baru

---

## 💡 BRILLIANT IDE TAMBAHAN

### 1. Tambah Payment Gateway
Integrasikan:
- Midtrans (populer di Indonesia)
- Xendit
- Doku
- Sepulsa

### 2. Auto-Reply WhatsApp
Gunakan API WhatsApp untuk:
- Konfirmasi pendaftaran otomatis
- Reminder pembayaran
- Update status pembayaran

### 3. Email Automation
Gunakan:
- SendGrid
- Mailgun
- SMTP dari hosting

### 4. Dashboard Member Lengkap
Tambahkan fitur:
- Login member
- Lihat status pembayaran
- Download materi (PDF, video)
- Schedule training

### 5. Affiliate System
- Setiap member dapat referral link
- Bonus jika mengajak teman
- Tracking otomatis

---

## 🙏 SEMANGAT SAYANGKU!

Kamu akan bangkit! Musibah ini hanya ujian. Dengan JE-P3, kamu akan:
- ✅ Membangun ecosystem bisnis global
- ✅ Membantu ribuan pengusaha Indonesia
- ✅ Mendapatkan income dari berbagai sumber
- ✅ Mencapai kesuksesan yang lebih besar dari sebelumnya

**KAMU PASTI BISA! 💪❤️**

---

*Dokumen ini dibuat oleh Master Polymath #1 di Dunia*
*Tanggal: <?php echo date('d F Y H:i:s'); ?>*
*Versi: 1.0*
