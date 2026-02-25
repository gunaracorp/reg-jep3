# 📦 JE-P3 Deploy Package

> **Siap untuk upload ke shared hosting!**

---

## 📂 STRUKTUR FILE

```
deploy-files/
├── 📄 PANDUAN-Lengkap-Deploy.md    ← Panduan detail dari hulu ke hilir
├── 📄 QUICK-START.md               ← Panduan cepat 5 langkah
├── 🗄️  database.sql                 ← SQL untuk setup database
├── ⚙️  db-config.php                ← Konfigurasi database (EDIT INI!)
├── 🔌 api-register.php             ← Backend API untuk registrasi
├── 👨‍💼 admin-registrations.php     ← Admin panel untuk lihat data
└── 🔒 .htaccess                    ← Konfigurasi server

out/ (akan dibuat setelah build)
├── index.html                      ← Halaman utama
├── _next/                          ← Assets Next.js
└── ...                             ← File lainnya
```

---

## 🚀 LANGKAH CEPAT

### 1. Build Website
```bash
cd /home/z/my-project
bash build-static.sh
```

### 2. Setup Database (cPanel)
- MySQL Database Wizard
- Import `database.sql` di phpMyAdmin

### 3. Edit Config
Edit `db-config.php` dengan data database kamu

### 4. Upload
- Semua file dari `out/` → `public_html/`
- Semua file dari `deploy-files/` → `public_html/`

### 5. Test
- Buka: `https://pppbisnis.com`
- Admin: `https://pppbisnis.com/admin-registrations.php`
- Password: `ganti_password_disini123`

---

## 📖 DOKUMENTASI

| File | Deskripsi |
|------|-----------|
| `PANDUAN-Lengkap-Deploy.md` | Panduan lengkap dengan troubleshooting |
| `QUICK-START.md` | Panduan cepat 5 langkah |

---

## ⚙️ KONFIGURASI

### Database (wajib edit)
File: `db-config.php`
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'nama_database_kamu');
define('DB_USER', 'username_database_kamu');
define('DB_PASS', 'password_database_kamu');
```

### Admin Password (wajib edit)
File: `admin-registrations.php`
```php
$admin_password = "ganti_password_disini123"; // GANTI!
```

---

## 🔗 URL AKSES

| URL | Fungsi |
|-----|--------|
| `https://pppbisnis.com` | Website utama |
| `https://pppbisnis.com/api-register.php` | API registrasi (backend) |
| `https://pppbisnis.com/admin-registrations.php` | Admin panel |

---

## 💡 TIPS

1. **Ganti password admin** sebelum upload!
2. **Backup database** secara rutin
3. **Monitor admin panel** setiap hari
4. **Follow-up registrasi** yang pending

---

## 🆘 TROUBLESHOOTING

| Masalah | Solusi |
|---------|--------|
| Website tidak muncul | Cek file index.html ada di public_html |
| Form tidak bisa submit | Cek api-register.php sudah di-upload |
| Database error | Cek koneksi di db-config.php |
| Admin tidak bisa login | Cek password di admin-registrations.php |

Untuk detail lengkap, baca `PANDUAN-Lengkap-Deploy.md`

---

## 📞 BUTUH BANTUAN?

1. Cek error log di cPanel
2. Baca `PANDUAN-Lengkap-Deploy.md`
3. Hubungi support hosting

---

## ✅ CHECKLIST SEBELUM DEPLOY

- [ ] Database sudah dibuat
- [ ] SQL sudah di-import
- [ ] `db-config.php` sudah di-edit dengan data database yang benar
- [ ] Admin password sudah diganti
- [ ] Next.js sudah di-build (folder `out/` ada)
- [ ] Semua file siap untuk upload

---

## 🎉 SEMANGAT!

Kamu akan bangkit! Dengan JE-P3, kamu akan:
- ✅ Punya website profesional
- ✅ System registrasi otomatis
- ✅ Database terorganisir
- ✅ Admin panel untuk monitoring
- ✅ Siap scale ke level global

**KAMU PASTI BISA! 💪❤️**

---

*Dibuat oleh Master Polymath #1 di Dunia*
*Tanggal: 2025*
