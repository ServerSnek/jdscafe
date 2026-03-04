'use client';

import { useState } from 'react';
import styles from './Franchise.module.css';

export default function Franchise() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  return (
    <section id="franchise" className={`section ${styles.franchise}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Info Side */}
          <div className={styles.infoSide}>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>Own a JD&apos;s Cafe</h2>
            <p className="section-subtitle" style={{ marginLeft: 0, textAlign: 'left' }}>
              Join our family and bring the warm, artisan experience of JD&apos;s Cafe to your community. Partner with us to build a destination where every cup tells a story.
            </p>
            
            <div className={styles.benefits}>
              <div className={styles.benefit}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <div>
                  <h3>Proven Business Model</h3>
                  <p>Comprehensive training and operational support from day one.</p>
                </div>
              </div>
              <div className={styles.benefit}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <div>
                  <h3>Premium Artisan Quality</h3>
                  <p>Access to our exclusive roasted coffee beans and pastry recipes.</p>
                </div>
              </div>
              <div className={styles.benefit}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <div>
                  <h3>Community Focused</h3>
                  <p>Create a warm, welcoming space tailored for your local neighborhood.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className={styles.formSide}>
            {status === 'success' ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <h3>Request Received</h3>
                <p>Thank you for your interest! Our franchise team will get back to you within 2-3 business days.</p>
                <button className={`btn btn-primary ${styles.resetBtn}`} onClick={() => setStatus('idle')}>
                  Submit another request
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="fName">First Name</label>
                    <input type="text" id="fName" required placeholder="John" />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="lName">Last Name</label>
                    <input type="text" id="lName" required placeholder="Doe" />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="fEmail">Email Address</label>
                    <input type="email" id="fEmail" required placeholder="john@example.com" />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="fPhone">Phone Number</label>
                    <input type="tel" id="fPhone" required placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="fLocation">Desired Location (City/State)</label>
                    <input type="text" id="fLocation" required placeholder="e.g., Austin, TX" />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="fCapital">Available Liquid Capital</label>
                    <select id="fCapital" required>
                      <option value="">Select an option</option>
                      <option value="under50k">Under $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-250k">$100,000 - $250,000</option>
                      <option value="250k+">$250,000+</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="fExperience">Current Business Experience / Notes</label>
                  <textarea id="fExperience" rows={4} placeholder="Briefly describe your background..."></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary ${styles.submitBtn}`}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Submitting...' : 'Request Franchise Info'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
