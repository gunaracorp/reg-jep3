<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegistrationController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Halaman Utama - Landing Page
Route::get('/', function () {
    return view('welcome');
})->name('home');

// API Registration - Backend untuk menyimpan data pendaftar
Route::post('/api/register', [RegistrationController::class, 'store'])->name('api.register');

// Admin Panel - Lihat semua registrasi (dengan password protection sederhana)
Route::get('/admin/registrations', [RegistrationController::class, 'index'])->name('admin.registrations');
Route::post('/admin/login', [RegistrationController::class, 'adminLogin'])->name('admin.login');

// Stats API - Untuk get jumlah registrasi secara real-time
Route::get('/api/stats', [RegistrationController::class, 'stats'])->name('api.stats');
