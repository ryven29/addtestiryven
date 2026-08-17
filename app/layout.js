import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
    title: 'Admin Panel - Testimoni',
    description: 'Panel admin untuk mengelola testimoni',
    robots: 'noindex, nofollow', // Private panel - jangan diindex Google
};

export default function RootLayout({ children }) {
    return (
        <html lang="id">
            <body className={inter.variable}>
                {children}
            </body>
        </html>
    );
}
