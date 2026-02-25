<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class RegistrationController extends Controller
{
    /**
     * Simpan data registrasi baru
     */
    public function store(Request $request)
    {
        // Validasi input
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100',
            'whatsapp' => 'required|string|regex:/^628[0-9]{8,11}$/',
            'email' => 'required|email|max:100',
            'location' => 'required|string|max:100',
            'tier' => 'required|in:petani,founding,koperasi,kecamatan,kabupaten,provinsi,regional',
            'projected_income' => 'nullable|numeric|min:0',
        ], [
            'name.required' => 'Nama harus diisi',
            'whatsapp.required' => 'WhatsApp harus diisi',
            'whatsapp.regex' => 'Format WhatsApp tidak valid. Gunakan format: 628123456789',
            'email.required' => 'Email harus diisi',
            'email.email' => 'Format email tidak valid',
            'location.required' => 'Lokasi harus diisi',
            'tier.required' => 'Tier harus dipilih',
            'tier.in' => 'Tier tidak valid',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first()
            ], 422);
        }

        try {
            // Generate unique registration ID
            $registrationId = 'JEP3-' . strtoupper(Str::random(8)) . '-' . rand(1000, 9999);

            // Calculate payment deadline (3 days from now)
            $paymentDeadline = now()->addDays(3);

            // Create registration
            $registration = Registration::create([
                'registration_id' => $registrationId,
                'name' => $request->name,
                'whatsapp' => $request->whatsapp,
                'email' => $request->email,
                'location' => $request->location,
                'tier' => $request->tier,
                'projected_income' => $request->projected_income ?? 0,
                'payment_deadline' => $paymentDeadline,
                'status' => 'pending',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Pendaftaran Berhasil! Tim kami akan menghubungi Anda segera.',
                'data' => [
                    'registration_id' => $registrationId,
                    'name' => $registration->name,
                    'tier' => $registration->tier,
                    'payment_deadline' => $paymentDeadline->format('Y-m-d H:i:s'),
                    'whatsapp' => $registration->whatsapp,
                ]
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat menyimpan data: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Admin panel - Lihat semua registrasi
     */
    public function index(Request $request)
    {
        // Check admin login via session
        if (!session('admin_logged_in')) {
            return view('admin-login');
        }

        // Get all registrations, ordered by created_at DESC
        $registrations = Registration::orderBy('created_at', 'desc')->get();
        
        // Get stats
        $total = Registration::count();
        $pending = Registration::where('status', 'pending')->count();
        $paid = Registration::where('status', 'paid')->count();
        $active = Registration::where('status', 'active')->count();

        return view('admin-registrations', compact('registrations', 'total', 'pending', 'paid', 'active'));
    }

    /**
     * Admin login
     */
    public function adminLogin(Request $request)
    {
        $password = $request->input('password');
        
        // Password admin sederhana (ganti di production!)
        $adminPassword = env('ADMIN_PASSWORD', 'jep3_admin_2025');
        
        if ($password === $adminPassword) {
            session(['admin_logged_in' => true]);
            return redirect()->route('admin.registrations');
        }
        
        return redirect()->back()->with('error', 'Password salah!');
    }

    /**
     * Get stats for real-time counter
     */
    public function stats()
    {
        $total = Registration::count();
        
        return response()->json([
            'success' => true,
            'total_registrations' => $total,
            'timestamp' => now()->toIso8601String()
        ]);
    }
}
