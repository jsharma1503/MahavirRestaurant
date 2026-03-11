import Link from 'next/link';
import styles from './admin.module.css';

export const metadata = { title: 'Admin Dashboard | Heritage' };

export default function AdminLayout({ children }) {
    return (
        <div className={styles.adminContainer}>
            <aside className={styles.sidebar}>
                <h2 className={styles.brand}>Heritage Admin</h2>
                <nav className={styles.adminNav}>
                    <Link href="/admin">Dashboard Overview</Link>
                    <Link href="/admin/orders">Order Management</Link>
                    <Link href="/admin/menu">Menu Management</Link>
                    <Link href="/">← Back to Site</Link>
                </nav>
            </aside>
            <main className={styles.mainContent}>
                {children}
            </main>
        </div>
    );
}
