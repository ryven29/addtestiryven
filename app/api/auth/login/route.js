import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// POST /api/auth/login
export async function POST(request) {
    const { password } = await request.json();

    if (password !== process.env.ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Password salah!' }, { status: 401 });
    }

    const response = NextResponse.json({ success: true, message: 'Login berhasil!' });

    // Set cookie for session (7 days)
    response.cookies.set('admin_session', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });

    return response;
}

// DELETE /api/auth/login (logout)
export async function DELETE() {
    const response = NextResponse.json({ success: true, message: 'Logout berhasil!' });
    response.cookies.delete('admin_session');
    return response;
}
