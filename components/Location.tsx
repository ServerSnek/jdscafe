import styles from './Location.module.css';

export default function Location() {
  return (
    <section id="location" className={`section ${styles.location}`}>
      <div className="container">
        <h2 className="section-title">Find Us</h2>
        <p className="section-subtitle">
          We&apos;d love to see you in person. Stop by for your next coffee fix.
        </p>

        <div className={styles.wrapper}>
          {/* Info */}
          <div className={styles.info}>
            <div className={styles.card}>
              <div className={styles.infoGroup}>
                <div className={styles.iconWrap}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h3>Address</h3>
                  <p>Radio Station Tower<br />Jamnagar - Rajkot Hwy<br />Rajkot, Gujarat 360110</p>
                </div>
              </div>

              <div className={styles.infoGroup}>
                <div className={styles.iconWrap}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <h3>Hours</h3>
                  <p>Mon – Fri: 7:00 AM – 9:00 PM</p>
                  <p>Saturday: 8:00 AM – 10:00 PM</p>
                  <p>Sunday: 8:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className={styles.infoGroup}>
                <div className={styles.iconWrap}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <h3>Contact</h3>
                  <p>hello@jdscafe.com</p>
                  <p>096622 55159</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className={styles.mapWrap}>
            <iframe
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Radio%20Station%20Tower,%20Jamnagar%20-%20Rajkot%20Hwy,%20Rajkot,%20Gujarat%20360110+(JD's%20Cafe)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JD's Cafe Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
