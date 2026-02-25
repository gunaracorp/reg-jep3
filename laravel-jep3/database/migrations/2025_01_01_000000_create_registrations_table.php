<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('registration_id')->unique();
            $table->string('name', 100);
            $table->string('whatsapp', 20);
            $table->string('email', 100);
            $table->string('location', 100);
            $table->enum('tier', ['petani', 'founding', 'koperasi', 'kecamatan', 'kabupaten', 'provinsi', 'regional']);
            $table->decimal('projected_income', 15, 2)->default(0);
            $table->dateTime('payment_deadline');
            $table->enum('status', ['pending', 'paid', 'active', 'expired'])->default('pending');
            $table->timestamps();
            
            // Indexes
            $table->index('tier');
            $table->index('status');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
