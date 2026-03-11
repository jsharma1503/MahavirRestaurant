'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    revealRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className="container text-center">
            <h1 className={`${styles.heroTitle} animate-up`}>
              Serving timeless flavors and handcrafted sweets for over 26 years.
            </h1>
            <div className={`separator animate-up delay-1`}>
              <span className="separator-icon">⟡</span>
            </div>
            <p className={`${styles.heroSubtitle} animate-up delay-1`}>
              Experience the true essence of Mahavir in every bite in a royal, traditional yet modern atmosphere.
            </p>
            <div className={`${styles.heroActions} animate-up delay-2`}>
              <Link href="/menu" className="btn-primary">View Menu</Link>
              <Link href="/checkout" className="btn-secondary">Order Online</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container reveal" ref={addToRefs} style={{ marginTop: '40px', position: 'relative', zIndex: 10 }}>
        <div className={styles.highlights}>
          <div className={styles.highlightCard}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>✧</span>
            </div>
            <h3>Artisanal Quality</h3>
            <p>Fresh ingredients sourced organically to ensure maximum freshness and quality.</p>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>✧</span>
            </div>
            <h3>Royal Recipes</h3>
            <p>Authentic methods passed down through generations, crafted to perfection.</p>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>✧</span>
            </div>
            <h3>A 26-Year Legacy</h3>
            <p>Built on trust, taste, and wonderful memories shared together with our community.</p>
          </div>
        </div>
      </div>

      <section className={`${styles.storySection} reveal`} ref={addToRefs}>
        <div className="container">
          <div className={styles.splitLayout}>
            <div className={styles.storyImageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Heritage Sweet Making"
                className={styles.storyImage}
              />
              <div className={styles.yearBadge}>
                <span>Est.</span>
                <h4>1999</h4>
              </div>
            </div>
            <div className={styles.storyText}>
              <div className="section-subtitle" style={{ textAlign: 'left', marginBottom: '10px' }}>Our Heritage</div>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Serving families and communities with dedication and tradition.</h2>
              <div style={{ justifyContent: 'flex-start', margin: '20px 0' }} className="separator">
                <span className="separator-icon" style={{ margin: '0 10px 0 0' }}>⟡</span>
              </div>
              <p>For more than two decades, we have been more than just a restaurant; we have been a place where families gather to celebrate life's sweetest moments. From our handcrafted festival sweets to our rich, traditional main courses, every dish tells a story of passion.</p>
              <Link href="/about" className="btn-primary" style={{ marginTop: '30px' }}>Discover Our Story</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.featuredSweets} reveal`} ref={addToRefs}>
        <div className="container text-center">
          <div className="section-subtitle">A Taste of Tradition</div>
          <h2 className="section-title">Handcrafted Sweets</h2>
          <div className="separator"><span className="separator-icon">⟡</span></div>

          <div className={styles.sweetsGrid}>
            <div className={styles.sweetCard}>
              <img src="https://images.unsplash.com/photo-1605807646983-377bc5a76493?ixlib=rb-4.0.3&auto=format&fit=crop&w=1324&q=80" alt="Rasgulla" />
              <div className={styles.sweetOverlay}>
                <h3>Classic Rasgulla</h3>
                <span>View Details</span>
              </div>
            </div>
            <div className={styles.sweetCard}>
              <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Kesar Peda" />
              <div className={styles.sweetOverlay}>
                <h3>Premium Kesar Peda</h3>
                <span>View Details</span>
              </div>
            </div>
            <div className={styles.sweetCard}>
              <img src="https://plus.unsplash.com/premium_photo-1663045437877-1d5756cd41e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Motichoor Ladoo" />
              <div className={styles.sweetOverlay}>
                <h3>Motichoor Ladoo</h3>
                <span>View Details</span>
              </div>
            </div>
          </div>

          <Link href="/menu" className="btn-secondary" style={{ marginTop: '40px', borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>Explore Full Menu</Link>
        </div>
      </section>

      <section className={`${styles.testimonials} reveal`} ref={addToRefs}>
        <div className="container text-center">
          <div className="section-subtitle" style={{ color: 'var(--color-secondary-light)' }}>Testimonials</div>
          <h2 className="section-title" style={{ color: '#fff' }}>What Our Guests Say</h2>
          <div className="separator"><span className="separator-icon" style={{ color: '#fff' }}>⟡</span></div>

          <div className={styles.testimonialGrid}>
            <div className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <p>"The sweets here take me right back to my childhood. The atmosphere is as premium as the taste. Highly recommend to everyone in Nepal seeking true Mahavir taste."</p>
              <h4>- Anjali S.</h4>
            </div>
            <div className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <p>"We completely trust them for all our family gatherings. The 26 years of experience really show in every perfectly curated detail on our plates."</p>
              <h4>- Raj Pradhan</h4>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.cta} reveal`} ref={addToRefs}>
        <div className="container text-center">
          <h2 className="section-title">Experience the Magic of Tradition</h2>
          <p>Order online for fast delivery directly to your door in an elegant packaging.</p>
          <br />
          <Link href="/checkout" className="btn-primary">Order Now</Link>
        </div>
      </section>
    </>
  );
}
