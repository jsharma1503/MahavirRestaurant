'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { cart } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <div className={styles.logo}>
                    <Link href="/">
                        <h1>Mahavir</h1>
                        <span className={styles.logoSub}>Since 1999</span>
                    </Link>
                </div>
                <nav className={styles.navLinks}>
                    <Link href="/">Home</Link>
                    <Link href="/about">Story</Link>
                    <Link href="/menu">Menu</Link>
                    <Link href="/contact">Contact</Link>
                    <Link href="/checkout" className={styles.cartBtn}>
                        <span className={styles.cartIcon}>🛒</span>
                        <span className={styles.cartBadge}>{totalItems}</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
