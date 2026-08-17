'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import Image from 'next/image';

export default function AddTestimonialPage() {
    const router = useRouter();
    const fileInputRef = useRef();

    const [form, setForm] = useState({
        name: '',
        role: '',
        company: '',
        message: '',
        rating: 5,
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [dragging, setDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    function showToast(message, type = 'success') {
        setToast({ message, type });
        setTimeout(() => setToast(null), 4000);
    }

    function handleInput(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleImageSelect(file) {
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('File harus berupa gambar!', 'error');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showToast('Ukuran gambar maksimal 5MB!', 'error');
            return;
        }
        setImageFile(file);
        const reader = new FileReader();
        reader.onload = e => setImagePreview(e.target.result);
        reader.readAsDataURL(file);
    }

    function handleFileChange(e) {
        handleImageSelect(e.target.files[0]);
    }

    function handleDrop(e) {
        e.preventDefault();
        setDragging(false);
        handleImageSelect(e.dataTransfer.files[0]);
    }

    function removeImage() {
        setImageFile(null);
        setImagePreview('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!form.name || !form.message) {
            showToast('Nama dan pesan wajib diisi!', 'error');
            return;
        }

        setLoading(true);

        const formData = new FormData();
        Object.entries(form).forEach(([k, v]) => formData.append(k, v));
        if (imageFile) formData.append('image', imageFile);

        const res = await fetch('/api/testimonials', {
            method: 'POST',
            body: formData,
        });

        const data = await res.json();

        if (res.ok) {
            showToast('🎉 Testimoni berhasil ditambahkan!');
            setTimeout(() => router.push('/'), 1500);
        } else {
            showToast(data.error || 'Gagal menambahkan testimoni!', 'error');
            setLoading(false);
        }
    }

    return (
        <div className="admin-shell">
            <Sidebar />

            <main className="main-content">
                {/* Header */}
                <div className="page-header">
                    <div className="page-title">
                        <h1>✨ Tambah Testimoni</h1>
                        <p>Isi form di bawah untuk menambahkan testimoni baru</p>
                    </div>
                    <Link href="/" className="btn btn-ghost">← Kembali</Link>
                </div>

                <div className="page-body">
                    <div style={{ maxWidth: '680px' }}>
                        <form onSubmit={handleSubmit}>
                            {/* Image Upload */}
                            <div className="form-group">
                                <label className="form-label">📷 Foto Profil</label>

                                {!imagePreview ? (
                                    <div
                                        className={`upload-zone ${dragging ? 'dragging' : ''}`}
                                        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                                        onDragLeave={() => setDragging(false)}
                                        onDrop={handleDrop}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <div className="upload-icon">🖼️</div>
                                        <p className="upload-text">
                                            <strong>Klik untuk upload</strong> atau drag & drop di sini
                                        </p>
                                        <p className="upload-subtext">PNG, JPG, WEBP • Maks. 5MB</p>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            style={{ display: 'none' }}
                                            id="image-upload"
                                        />
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                                        <div className="upload-preview" style={{ margin: 0 }}>
                                            <img src={imagePreview} alt="Preview" width={80} height={80}
                                                style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent)' }}
                                            />
                                            <button type="button" className="upload-preview-remove" onClick={removeImage}>✕</button>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 600 }}>{imageFile?.name}</p>
                                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                {(imageFile?.size / 1024).toFixed(1)} KB
                                            </p>
                                            <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: '8px' }}
                                                onClick={() => fileInputRef.current?.click()}>
                                                Ganti Foto
                                            </button>
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                style={{ display: 'none' }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Name */}
                            <div className="form-group">
                                <label className="form-label" htmlFor="name">
                                    👤 Nama <span className="required">*</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    className="form-input"
                                    placeholder="Nama lengkap"
                                    value={form.name}
                                    onChange={handleInput}
                                    required
                                />
                            </div>

                            {/* Role + Company */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="role">💼 Jabatan</label>
                                    <input
                                        id="role"
                                        name="role"
                                        type="text"
                                        className="form-input"
                                        placeholder="CEO, Developer, dll."
                                        value={form.role}
                                        onChange={handleInput}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="company">🏢 Perusahaan</label>
                                    <input
                                        id="company"
                                        name="company"
                                        type="text"
                                        className="form-input"
                                        placeholder="Nama perusahaan"
                                        value={form.company}
                                        onChange={handleInput}
                                    />
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="form-group">
                                <label className="form-label">⭐ Rating</label>
                                <div className="star-input">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <label
                                            key={star}
                                            className={form.rating >= star ? 'active' : ''}
                                            onClick={() => setForm(prev => ({ ...prev, rating: star }))}
                                            title={`${star} bintang`}
                                        >
                                            ★
                                        </label>
                                    ))}
                                </div>
                                <p className="form-hint">Rating: {form.rating} / 5</p>
                            </div>

                            {/* Message */}
                            <div className="form-group">
                                <label className="form-label" htmlFor="message">
                                    💬 Pesan Testimoni <span className="required">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="form-textarea"
                                    placeholder="Tulis pesan testimoni di sini..."
                                    value={form.message}
                                    onChange={handleInput}
                                    rows={5}
                                    required
                                />
                                <p className="form-hint">{form.message.length} karakter</p>
                            </div>

                            {/* Submit */}
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '8px' }}>
                                <Link href="/" className="btn btn-ghost">Batal</Link>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                    style={{ minWidth: '160px', justifyContent: 'center' }}
                                >
                                    {loading ? (
                                        <><span className="spinner" style={{ width: 16, height: 16 }} /> Menyimpan...</>
                                    ) : '✨ Simpan Testimoni'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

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
