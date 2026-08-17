import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

// GET /api/testimonials - Get all testimonials
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status'); // 'active', 'pending', or null (all)

    let query = supabaseAdmin
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

    if (status === 'active') {
        query = query.eq('is_active', true);
    } else if (status === 'pending') {
        query = query.eq('is_active', false);
    }

    const { data, error } = await query;

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
}

// POST /api/testimonials - Create new testimonial
export async function POST(request) {
    const formData = await request.formData();

    const name = formData.get('name');
    const role = formData.get('role');
    const company = formData.get('company');
    const message = formData.get('message');
    const rating = parseInt(formData.get('rating') || '5');
    const imageFile = formData.get('image');

    if (!name || !message) {
        return NextResponse.json({ error: 'Nama dan pesan wajib diisi!' }, { status: 400 });
    }

    let image_url = null;

    // Upload image if provided
    if (imageFile && imageFile.size > 0) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

        const arrayBuffer = await imageFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
            .from('testimonial-images')
            .upload(fileName, buffer, {
                contentType: imageFile.type,
                upsert: false,
            });

        if (uploadError) {
            return NextResponse.json({ error: `Upload gagal: ${uploadError.message}` }, { status: 500 });
        }

        // Get public URL
        const { data: urlData } = supabaseAdmin.storage
            .from('testimonial-images')
            .getPublicUrl(fileName);

        image_url = urlData.publicUrl;
    }

    // Insert to database
    const { data, error } = await supabaseAdmin
        .from('testimonials')
        .insert([{
            name,
            role: role || null,
            company: company || null,
            message,
            rating,
            image_url,
            is_active: true,
            created_at: new Date().toISOString(),
        }])
        .select()
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data, message: 'Testimoni berhasil ditambahkan!' }, { status: 201 });
}
