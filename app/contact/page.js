import styles from './page.module.css';

export const metadata = { title: 'Contact Us | Heritage Restaurant' };

export default function Contact() {
    return (
        <div className={`container ${styles.contactContainer}`}>
            <div className={styles.infoCol}>
                <h2>Get in Touch</h2>
                <p>We'd love to hear from you. Whether it's a reservation, an inquiry about our festival sweets, or just saying hello.</p>

                <div className={styles.infoBox}>
                    <h3>📍 Location</h3>
                    <p>Kathmandu Valley, Nepal<br />(Main City Branch)</p>
                </div>
                <div className={styles.infoBox}>
                    <h3>🕰 Opening Hours</h3>
                    <p>Monday - Sunday<br />10:00 AM - 10:00 PM</p>
                </div>
                <div className={styles.infoBox}>
                    <h3>📞 Contact</h3>
                    <p>Phone: +977 1-4000000<br />Mobile: +977 9800000000</p>
                </div>
            </div>

            <div className={styles.formCol}>
                <form className={styles.contactForm}>
                    <h3>Send us a Message</h3>
                    <label>Your Name</label>
                    <input type="text" placeholder="John Doe" required />

                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" required />

                    <label>Message</label>
                    <textarea rows="5" placeholder="How can we help you?" required></textarea>

                    <button type="button" className="btn-primary" style={{ marginTop: '20px' }}>Submit Message</button>
                </form>
            </div>
        </div>
    );
}
