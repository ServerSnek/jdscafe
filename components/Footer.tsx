import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <h3 className={styles.logo}>JD&apos;s Cafe</h3>
            <p className={styles.tagline}>
              Where every cup tells a story. Artisan coffee, homemade delights, and the warmest welcome in town.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.linksGroup}>
            <h4 className={styles.linksTitle}>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#franchise">Franchise</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#location">Find Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.linksGroup}>
            <h4 className={styles.linksTitle}>Contact</h4>
            <ul>
              <li>Radio Station Tower</li>
              <li>Jamnagar - Rajkot Hwy</li>
              <li>Rajkot, Gujarat 360110</li>
              <li><a href="mailto:hello@jdscafe.com">hello@jdscafe.com</a></li>
              <li><a href="tel:09662255159">096622 55159</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} JD&apos;s Cafe. All rights reserved.</p>
          <p>Made with love and a lot of coffee.</p>
        </div>
      </div>
    </footer>
  );
}
