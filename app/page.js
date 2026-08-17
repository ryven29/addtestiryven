'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import AdminTestimonialCard from '@/components/AdminTestimonialCard';

export default function DashboardPage() {
    const [testimonials, setTestimonials] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    function showToast(message, type = 'success') {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    }

    const fetchTestimonials = useCallback(async () => {
        setLoading(true);
        const url = filter === 'all' ? '/api/testimonials' : `/api/testimonials?status=${filter}`;
        const res = await fetch(url);
        const { data } = await res.json();
        setTestimonials(data || []);
        setLoading(false);
    }, [filter]);

    useEffect(() => {
        fetchTestimonials();
    }, [fetchTestimonials]);

    async function handleToggle(id, newStatus) {
        const res = await fetch(`/api/testimonials/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_active: newStatus }),
        });
        if (res.ok) {
            showToast(`Testimoni ${newStatus ? 'diaktifkan' : 'dinonaktifkan'}!`);
            fetchTestimonials();
        } else {
            showToast('Gagal memperbarui status!', 'error');
        }
    }

    async function handleDelete(id) {
        const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
        if (res.ok) {
            showToast('Testimoni berhasil dihapus!');
            fetchTestimonials();
        } else {
            showToast('Gagal menghapus testimoni!', 'error');
        }
    }

    // Stats computation
    const total = testimonials.length;
    const activeCount = testimonials.filter(t => t.is_active).length;
    const allTestimonials = testimonials; // filtered by API already

    // For stat cards we need total counts — only shown on "all" tab
    const stats = {
        total: filter === 'all' ? total : '—',
        active: activeCount,
    };

    return (
        <div className="admin-shell">
            <Sidebar stats={{ active: activeCount }} />

            <main className="main-content">
                {/* Header */}
                <div className="page-header">
                    <div className="page-title">
                        <h1>📊 Dashboard</h1>
                        <p>Kelola semua testimoni dari sini</p>
                    </div>
                    <Link href="/add" className="btn btn-primary">
                        ✨ Tambah Testimoni
                    </Link>
                </div>

                <div className="page-body">
                    {/* Stats */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">📋</div>
                            <div className="stat-value">{total}</div>
                            <div className="stat-label">Total Testimoni</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">✅</div>
                            <div className="stat-value">{testimonials.filter(t => t.is_active).length}</div>
                            <div className="stat-label">Aktif & Tampil</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">⏸</div>
                            <div className="stat-value">{testimonials.filter(t => !t.is_active).length}</div>
                            <div className="stat-label">Nonaktif</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-value">
                                {total > 0
                                    ? (testimonials.reduce((s, t) => s + (t.rating || 0), 0) / total).toFixed(1)
                                    : '—'
                                }
                            </div>
                            <div className="stat-label">Rating Rata-rata</div>
                        </div>
                    </div>

                    {/* Filter + Table */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        {/* Filter Tabs */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                            <div className="filter-tabs">
                                {[
                                    { key: 'all', label: 'Semua' },
                                    { key: 'active', label: '✅ Aktif' },
                                    { key: 'pending', label: '⏸ Nonaktif' },
                                ].map(tab => (
                                    <button
                                        key={tab.key}
                                        className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
                                        onClick={() => setFilter(tab.key)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                                {total} data ditampilkan
                            </span>
                        </div>

                        {/* Table */}
                        {loading ? (
                            <div className="loading-overlay">
                                <div className="spinner" style={{ width: 32, height: 32 }} />
                                <span>Memuat data...</span>
                            </div>
                        ) : testimonials.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">🗂️</div>
                                <h3>Belum ada testimoni</h3>
                                <p>Klik "Tambah Testimoni" untuk menambahkan data pertama kamu!</p>
                                <Link href="/add" className="btn btn-primary" style={{ marginTop: '20px' }}>
                                    ✨ Tambah Sekarang
                                </Link>
                            </div>
                        ) : (
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Pengguna</th>
                                            <th>Pesan</th>
                                            <th>Rating</th>
                                            <th>Status</th>
                                            <th>Tanggal</th>
                                            <th>Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {testimonials.map(testi => (
                                            <AdminTestimonialCard
                                                key={testi.id}
                                                testi={testi}
                                                onToggle={handleToggle}
                                                onDelete={handleDelete}
                                            />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Toast */}
            {toast && (
                <div className="toast-container">
                    <div className={`toast toast-${toast.type}`}>
                        <span>{toast.type === 'success' ? '✅' : '❌'}</span>
                        <span>{toast.message}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
