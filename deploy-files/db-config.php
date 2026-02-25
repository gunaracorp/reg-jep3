<?php
/**
 * JE-P3 Database Configuration
 * 
 * PANDUAN:
 * 1. Login ke cPanel
 * 2. Buka MySQL® Database Wizard
 * 3. Buat database baru (contoh: yourdomain_jep3)
 * 4. Buat user database baru
 * 5. Catat nama database, username, dan password
 * 6. Isi data di bawah ini sesuai dengan yang sudah dibuat
 */

// GANTI DENGAN DATA DATABASE KAMU
define('DB_HOST', 'localhost');        // Biasanya localhost
define('DB_NAME', 'yourdomain_jep3'); // Ganti: yourdomain = nama domain kamu
define('DB_USER', 'yourdomain_user'); // Ganti: user database kamu
define('DB_PASS', 'password_kamu');   // Ganti: password database kamu

// Koneksi ke Database
function getConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    if ($conn->connect_error) {
        die("Koneksi gagal: " . $conn->connect_error);
    }
    
    // Set charset ke utf8mb4 untuk mendukung Bahasa Indonesia
    $conn->set_charset("utf8mb4");
    
    return $conn;
}

// Response helper
function jsonResponse($success, $message, $data = null) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data
    ]);
    exit;
}
?>
