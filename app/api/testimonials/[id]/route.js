import { supabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

// PATCH /api/testimonials/[id] - Toggle active status or update
export async function PATCH(request, { params }) {
    const { id } = params;
    const body = await request.json();

    const { data, error } = await supabaseAdmin
        .from('testimonials')
        .update(body)
        .eq('id', id)
        .select()
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data, message: 'Testimoni berhasil diperbarui!' });
}

// DELETE /api/testimonials/[id] - Delete testimonial
export async function DELETE(request, { params }) {
    const { id } = params;

    // First get the testimonial to find the image URL
    const { data: testi } = await supabaseAdmin
        .from('testimonials')
        .select('image_url')
        .eq('id', id)
        .single();

    // Delete image from storage if exists
    if (testi?.image_url) {
        const urlParts = testi.image_url.split('/');
        const fileName = urlParts[urlParts.length - 1];
        await supabaseAdmin.storage.from('testimonial-images').remove([fileName]);
    }

    // Delete from database
    const { error } = await supabaseAdmin
        .from('testimonials')
        .delete()
        .eq('id', id);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Testimoni berhasil dihapus!' });
}
