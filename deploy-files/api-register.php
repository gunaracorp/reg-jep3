<?php
/**
 * JE-P3 Registration API
 * 
 * End point: https://pppbisnis.com/api-register.php
 */

// Include database config
require_once 'db-config.php';

// Set header untuk CORS (agar bisa diakses dari frontend)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Hanya terima POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(false, 'Method tidak diizinkan');
}

// Get JSON input
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    // Coba dari $_POST jika JSON kosong
    $data = $_POST;
}

// Validasi input
if (empty($data['name'])) {
    jsonResponse(false, 'Nama harus diisi');
}

if (empty($data['whatsapp'])) {
    jsonResponse(false, 'WhatsApp harus diisi');
}

if (empty($data['email'])) {
    jsonResponse(false, 'Email harus diisi');
}

if (empty($data['tier'])) {
    jsonResponse(false, 'Tier harus dipilih');
}

if (empty($data['location'])) {
    jsonResponse(false, 'Lokasi harus diisi');
}

// Sanitasi input
$name = htmlspecialchars(strip_tags($data['name']));
$whatsapp = preg_replace('/[^0-9]/', '', $data['whatsapp']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$location = htmlspecialchars(strip_tags($data['location']));
$tier = htmlspecialchars(strip_tags($data['tier']));
$projectedIncome = isset($data['projected_income']) ? floatval($data['projected_income']) : 0;

// Validasi format WhatsApp Indonesia
if (!preg_match('/^628[0-9]{8,11}$/', $whatsapp)) {
    jsonResponse(false, 'Format WhatsApp tidak valid. Gunakan format: 628123456789');
}

// Validasi format Email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(false, 'Format email tidak valid');
}

// Validasi tier yang valid
$validTiers = ['petani', 'founding', 'koperasi', 'kecamatan', 'kabupaten', 'provinsi', 'regional'];
if (!in_array($tier, $validTiers)) {
    jsonResponse(false, 'Tier tidak valid');
}

// Generate unique registration ID
$registrationId = 'JEP3-' . strtoupper(uniqid()) . '-' . rand(1000, 9999);

// Hitung payment deadline (3 hari dari sekarang)
$paymentDeadline = date('Y-m-d H:i:s', strtotime('+3 days'));

// Simpan ke database
$conn = getConnection();

// Cek duplikasi berdasarkan email atau whatsapp
$checkSql = "SELECT id FROM registrations WHERE email = ? OR whatsapp = ?";
$stmt = $conn->prepare($checkSql);
$stmt->bind_param("ss", $email, $whatsapp);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    jsonResponse(false, 'Email atau WhatsApp sudah terdaftar');
}

// Insert data
$insertSql = "INSERT INTO registrations (registration_id, name, whatsapp, email, location, tier, projected_income, payment_deadline) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($insertSql);
$stmt->bind_param("ssssssds", $registrationId, $name, $whatsapp, $email, $location, $tier, $projectedIncome, $paymentDeadline);

if ($stmt->execute()) {
    // Update stats
    $updateStats = "UPDATE stats SET stat_value = stat_value + 1 WHERE stat_name = 'total_registrations'";
    $conn->query($updateStats);
    $updateStats2 = "UPDATE stats SET stat_value = stat_value + 1 WHERE stat_name = 'pending_registrations'";
    $conn->query($updateStats2);
    
    // Kirim notifikasi WhatsApp (opsional - bisa di-setup nanti)
    // Format pesan: Halo $name, terima kasih telah mendaftar di JE-P3...
    
    jsonResponse(true, 'Pendaftaran berhasil!', [
        'registration_id' => $registrationId,
        'name' => $name,
        'tier' => $tier,
        'payment_deadline' => $paymentDeadline,
        'whatsapp' => $whatsapp
    ]);
} else {
    jsonResponse(false, 'Terjadi kesalahan saat menyimpan data');
}

$stmt->close();
$conn->close();
?>
