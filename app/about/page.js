import styles from './page.module.css';

export const metadata = { title: 'About Us | Heritage Restaurant' };

export default function About() {
    return (
        <div className={`container ${styles.aboutContainer}`}>
            <div className={styles.imageCol}>
                <img
                    src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    alt="Traditional Sweets Making"
                    className={styles.aboutImage}
                />
            </div>
            <div className={styles.textCol}>
                <h2 className={styles.heading}>Our Story</h2>
                <h3 className={styles.subheading}>26 Years in Nepal</h3>
                <p>
                    Established over two decades ago, we began our journey with a simple promise: to serve authentic, time-honored flavors and traditional recipes to the families of Nepal. From handcrafted festival sweets to wholesome daily meals, our commitment to quality has never wavered.
                </p>
                <p>
                    We source the finest ingredients from local farmers. Every dish tells a story of heritage, love, and careful preparation, meant to delight both children and adults in a family-friendly atmosphere.
                </p>
                <p>
                    Thank you for letting us be a part of your celebrations and everyday lives. Join us as we continue to craft unforgettable culinary experiences.
                </p>
            </div>
        </div>
    );
}
