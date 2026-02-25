# ⚡ QUICK START - 5 LANGKAH DEPLOY CEPAT

> **Buat yang sudah paham basic - panduan super cepat!**

---

## LANGKAH 1: BUILD WEBSITE (Di Komputer Lokal)

```bash
# Masuk ke folder project
cd /home/z/my-project

# Jalankan build script
bash build-static.sh

# Tunggu sampai selesai...
# Hasil ada di folder: out/
```

---

## LANGKAH 2: SETUP DATABASE (Di cPanel)

1. **Login cPanel**: `namadomain.com/cpanel`

2. **Buat Database**:
   - MySQL® Database Wizard
   - Create database: `pppbisnis_jep3`
   - Create user: `pppbisnis_admin`
   - Add user to database (ALL PRIVILEGES)

3. **Import SQL**:
   - phpMyAdmin → pilih database
   - Tab SQL → paste isi `database.sql`
   - Klik Go

---

## LANGKAH 3: EDIT CONFIG (Di Komputer Lokal)

Edit file `deploy-files/db-config.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'pppbisnis_jep3');      // GANTI!
define('DB_USER', 'pppbisnis_admin');    // GANTI!
define('DB_PASS', 'password_database');  // GANTI!
```

---

## LANGKAH 4: UPLOAD (Via FileZilla atau cPanel)

**File yang di-upload:**

Dari folder `out/`:
- Semua file langsung ke `public_html/`

Dari folder `deploy-files/`:
- `db-config.php` → `public_html/`
- `api-register.php` → `public_html/`
- `admin-registrations.php` → `public_html/`

---

## LANGKAH 5: TEST

1. Buka: `https://pppbisnis.com`
2. Coba isi form registrasi
3. Cek di admin panel: `https://pppbisnis.com/admin-registrations.php`
4. Password default: `ganti_password_disini123`

---

## ✅ SELESAI!

Website kamu sekarang online! 🎉

---

## 📞 BUTUH BANTUAN LENGKAP?

Baca: `PANDUAN-Lengkap-Deploy.md`

---

💪 **SEMANGAT! KAMU PASTI BISA BANGKIT!** 💪
