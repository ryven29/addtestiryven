'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
    { href: '/', icon: '📊', label: 'Dashboard' },
    { href: '/add', icon: '➕', label: 'Tambah Testimoni' },
];

export default function Sidebar({ stats = {} }) {
    const pathname = usePathname();
    const router = useRouter();

    async function handleLogout() {
        await fetch('/api/auth/login', { method: 'DELETE' });
        router.push('/login');
        router.refresh();
    }

    return (
        <aside className="sidebar">
            {/* Logo */}
            <div className="sidebar-logo">
                <div className="sidebar-logo-icon">⭐</div>
                <div className="sidebar-logo-text">
                    <h2>TestiAdmin</h2>
                    <span>Panel Pengelola</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                <span className="nav-label">Menu</span>

                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`nav-item ${pathname === item.href ? 'active' : ''}`}
                    >
                        <span className="nav-item-icon">{item.icon}</span>
                        {item.label}
                        {item.href === '/' && stats.active > 0 && (
                            <span className="nav-badge">{stats.active}</span>
                        )}
                    </Link>
                ))}
            </nav>

            {/* Footer / Logout */}
            <div className="sidebar-footer">
                <button className="nav-item" onClick={handleLogout} style={{ color: '#ef4444' }}>
                    <span className="nav-item-icon">🚪</span>
                    Keluar
                </button>
            </div>
        </aside>
    );
}
