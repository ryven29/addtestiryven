'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError('');

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
        });

        const data = await res.json();

        if (res.ok) {
            router.push('/');
            router.refresh();
        } else {
            setError(data.error || 'Login gagal!');
            setLoading(false);
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(124,58,237,0.18), transparent)',
        }}>
            {/* Background Orbs */}
            <div style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                pointerEvents: 'none', overflow: 'hidden', zIndex: 0,
            }}>
                <div style={{
                    position: 'absolute', top: '15%', left: '10%',
                    width: '400px', height: '400px',
                    background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(40px)',
                }} />
                <div style={{
                    position: 'absolute', bottom: '20%', right: '10%',
                    width: '300px', height: '300px',
                    background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(40px)',
                }} />
            </div>

            <div style={{
                position: 'relative', zIndex: 1,
                width: '100%', maxWidth: '420px',
            }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: '64px', height: '64px',
                        background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                        borderRadius: '20px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '28px', margin: '0 auto 16px',
                        boxShadow: '0 0 40px rgba(124,58,237,0.4)',
                    }}>⭐</div>
                    <h1 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                        Admin Panel
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
                        Masuk untuk mengelola testimoni
                    </p>
                </div>

                {/* Card */}
                <div style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    padding: '36px',
                    backdropFilter: 'blur(20px)',
                }}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="password">
                                🔑 Password Admin
                            </label>
                            <input
                                id="password"
                                type="password"
                                className="form-input"
                                placeholder="Masukkan password..."
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                autoFocus
                            />
                        </div>

                        {error && (
                            <div style={{
                                background: 'var(--danger-bg)',
                                border: '1px solid rgba(239,68,68,0.2)',
                                color: '#fca5a5',
                                padding: '12px 16px',
                                borderRadius: '10px',
                                fontSize: '14px',
                                marginBottom: '20px',
                                display: 'flex', alignItems: 'center', gap: '8px',
                            }}>
                                ⚠️ {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                            style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
                        >
                            {loading ? (
                                <><span className="spinner" style={{ width: 16, height: 16 }} /> Memverifikasi...</>
                            ) : (
                                <>'Masuk ke Dashboard'</>
                            )}
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '12px', marginTop: '24px' }}>
                    🔒 Halaman ini bersifat privat dan dilindungi.
                </p>
            </div>
        </div>
    );
}
