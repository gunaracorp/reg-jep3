import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, whatsapp, email, tier, location, projectedIncome } = body;

    // Validate required fields
    if (!name || !whatsapp || !email || !tier || !location) {
      return NextResponse.json(
        { error: 'Semua field wajib diisi' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      );
    }

    // Validate WhatsApp number (Indonesian format)
    const whatsappRegex = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
    const cleanWhatsapp = whatsapp.replace(/\s/g, '');
    if (!whatsappRegex.test(cleanWhatsapp)) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp tidak valid. Gunakan format Indonesia (08xx)' },
        { status: 400 }
      );
    }

    // Tier validation
    const validTiers = ['petani', 'founding', 'koperasi', 'kecamatan', 'kabupaten', 'provinsi', 'regional'];
    if (!validTiers.includes(tier)) {
      return NextResponse.json(
        { error: 'Tipe keanggotaan tidak valid' },
        { status: 400 }
      );
    }

    // Get tier details
    const tierDetails: Record<string, { name: string; price: number }> = {
      petani: { name: 'Petani Digital (Beasiswa)', price: 0 },
      founding: { name: 'Anggota Awal JEP3', price: 250000 },
      koperasi: { name: 'Koperasi & BUMDes Aggregator', price: 2500000 },
      kecamatan: { name: 'Regional Builder (Kecamatan)', price: 10000000 },
      kabupaten: { name: 'Regional Builder (Kabupaten/Kota)', price: 15000000 },
      provinsi: { name: 'Provincial Master Partner', price: 125000000 },
      regional: { name: 'Regional Global Partner', price: 1000000000 }
    };

    const selectedTier = tierDetails[tier];

    // Calculate registration timestamp
    const registrationTime = new Date().toISOString();
    const registrationDate = new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Generate registration ID
    const registrationId = `JEP3-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create registration data object
    const registrationData = {
      registrationId,
      name: name.trim(),
      whatsapp: cleanWhatsapp,
      email: email.toLowerCase().trim(),
      location: location.trim(),
      tier: tier,
      tierName: selectedTier.name,
      tierPrice: selectedTier.price,
      projectedIncome,
      registrationTime,
      registrationDate,
      status: 'pending_payment',
      paymentDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours from now
    };

    // Here you would typically:
    // 1. Save to database using Prisma
    // 2. Send confirmation email
    // 3. Send WhatsApp message
    // 4. Trigger payment gateway

    // For demo purposes, we'll log the data
    console.log('=== NEW REGISTRATION ===');
    console.log(JSON.stringify(registrationData, null, 2));
    console.log('========================');

    // Simulate async processing
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil! Tim kami akan menghubungi Anda segera.',
      data: {
        registrationId: registrationData.registrationId,
        name: registrationData.name,
        tierName: registrationData.tierName,
        tierPrice: registrationData.tierPrice,
        status: registrationData.status,
        paymentDeadline: registrationData.paymentDeadline
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
