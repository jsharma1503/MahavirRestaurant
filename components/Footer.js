import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.brandCol}>
                    <h2>Heritage</h2>
                    <span className={styles.estLabel}>EST. 1998</span>
                    <p>Serving quality food and sweets with tradition and care for over 26 years.</p>
                    <div className={styles.socialIcons}>
                        <span>FB</span>
                        <span>IG</span>
                        <span>TW</span>
                    </div>
                </div>

                <div className={styles.linksCol}>
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/menu">Our Menu</Link></li>
                        <li><Link href="/about">Heritage Story</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className={styles.contactCol}>
                    <h3>Contact & Hours</h3>
                    <p><strong>📍 Location:</strong><br />Kathmandu Valley, Nepal</p>
                    <p><strong>📞 Phone:</strong><br />+977 1-4000000</p>
                    <p><strong>🕰 Hours:</strong><br />Mon - Sun: 10:00 AM - 10:00 PM</p>
                </div>

                <div className={styles.newsletterCol}>
                    <h3>Join The Family</h3>
                    <p>Subscribe for exclusive updates and festival sweet pre-orders.</p>
                    <div className={styles.newsletterForm}>
                        <input type="email" placeholder="Email address" />
                        <button type="button">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className={styles.bottomBar}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <p>&copy; {new Date().getFullYear()} Heritage Restaurant & Sweets. All rights reserved.</p>
                    <div className={styles.bottomLinks}>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
