'use client';

import Image from 'next/image';
import { useState } from 'react';

function StarDisplay({ rating }) {
    return (
        <span title={`${rating}/5`}>
            {Array.from({ length: 5 }, (_, i) => (
                <span key={i} style={{ color: i < rating ? '#f59e0b' : '#334155', fontSize: '14px' }}>★</span>
            ))}
        </span>
    );
}

export default function AdminTestimonialCard({ testi, onToggle, onDelete }) {
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    async function handleToggle() {
        setLoading(true);
        await onToggle(testi.id, !testi.is_active);
        setLoading(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Hapus testimoni dari "${testi.name}"? Aksi ini tidak dapat dibatalkan.`)) return;
        setDeleting(true);
        await onDelete(testi.id);
        setDeleting(false);
    }

    const initials = testi.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

    return (
        <tr>
            {/* Avatar + Name */}
            <td>
                <div className="td-name">
                    {testi.image_url ? (
                        <Image
                            src={testi.image_url}
                            alt={testi.name}
                            width={40}
                            height={40}
                            className="avatar"
                            style={{ borderRadius: '50%', objectFit: 'cover' }}
                        />
                    ) : (
                        <div className="avatar-placeholder">{initials}</div>
                    )}
                    <div className="name-info">
                        <strong>{testi.name}</strong>
                        <span>{testi.role || '—'} {testi.company ? `· ${testi.company}` : ''}</span>
                    </div>
                </div>
            </td>

            {/* Message */}
            <td style={{ maxWidth: '300px' }}>
                <span style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    fontSize: '13px',
                    lineHeight: '1.5'
                }}>
                    {testi.message}
                </span>
            </td>

            {/* Rating */}
            <td>
                <StarDisplay rating={testi.rating} />
            </td>

            {/* Status */}
            <td>
                <span className={`badge ${testi.is_active ? 'badge-success' : 'badge-warning'}`}>
                    {testi.is_active ? '✓ Aktif' : '○ Nonaktif'}
                </span>
            </td>

            {/* Date */}
            <td style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {new Date(testi.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric', month: 'short', year: 'numeric'
                })}
            </td>

            {/* Actions */}
            <td>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                        className={`btn btn-sm ${testi.is_active ? 'btn-ghost' : 'btn-success'}`}
                        onClick={handleToggle}
                        disabled={loading}
                        title={testi.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    >
                        {loading ? <span className="spinner" style={{ width: 12, height: 12 }} /> : (testi.is_active ? '⏸' : '▶')}
                    </button>
                    <button
                        className="btn btn-sm btn-danger"
                        onClick={handleDelete}
                        disabled={deleting}
                        title="Hapus"
                    >
                        {deleting ? <span className="spinner" style={{ width: 12, height: 12 }} /> : '🗑'}
                    </button>
                </div>
            </td>
        </tr>
    );
}
