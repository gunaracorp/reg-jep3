-- JE-P3 Database Setup
-- 
-- CARA MENJALANKAN:
-- 1. Login ke cPanel
-- 2. Buka phpMyAdmin
-- 3. Pilih database yang sudah dibuat
-- 4. Klik tab "SQL"
-- 5. Copy-paste semua kode ini
-- 6. Klik "Go"

-- Tabel Registrasi
CREATE TABLE IF NOT EXISTS `registrations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `registration_id` varchar(50) NOT NULL UNIQUE,
  `name` varchar(100) NOT NULL,
  `whatsapp` varchar(20) NOT NULL,
  `email` varchar(100) NOT NULL,
  `location` varchar(100) NOT NULL,
  `tier` varchar(50) NOT NULL,
  `projected_income` decimal(15,2) DEFAULT NULL,
  `payment_deadline` datetime DEFAULT NULL,
  `status` enum('pending','paid','active','expired') DEFAULT 'pending',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `registration_id` (`registration_id`),
  KEY `tier` (`tier`),
  KEY `created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabel Stats (untuk tracking)
CREATE TABLE IF NOT EXISTS `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `stat_name` varchar(50) NOT NULL UNIQUE,
  `stat_value` int(11) NOT NULL DEFAULT 0,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert initial stats
INSERT INTO `stats` (`stat_name`, `stat_value`) VALUES
('total_registrations', 0),
('pending_registrations', 0),
('paid_registrations', 0)
ON DUPLICATE KEY UPDATE stat_value=stat_value;
