<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'registration_id',
        'name',
        'whatsapp',
        'email',
        'location',
        'tier',
        'projected_income',
        'payment_deadline',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'projected_income' => 'decimal:2',
        'payment_deadline' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the formatted tier name.
     */
    public function getFormattedTierAttribute(): string
    {
        return match($this->tier) {
            'petani' => 'Petani Digital',
            'founding' => 'Anggota Awal JEP3',
            'koperasi' => 'Koperasi & BUMDes Aggregator',
            'kecamatan' => 'Regional Builder (Kecamatan)',
            'kabupaten' => 'Regional Builder (Kabupaten/Kota)',
            'provinsi' => 'Provincial Master Partner',
            'regional' => 'Regional Global Partner',
            default => $this->tier,
        };
    }

    /**
     * Get status badge color.
     */
    public function getStatusBadgeColor(): string
    {
        return match($this->status) {
            'pending' => 'bg-yellow-100 text-yellow-800',
            'paid' => 'bg-green-100 text-green-800',
            'active' => 'bg-blue-100 text-blue-800',
            'expired' => 'bg-red-100 text-red-800',
            default => 'bg-gray-100 text-gray-800',
        };
    }
}
