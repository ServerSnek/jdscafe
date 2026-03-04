'use client';

import { useState } from 'react';
import styles from './Gallery.module.css';

const galleryImages = [
  { src: '/images/gallery-1.jpg', alt: 'Cozy cafe interior with warm lighting', span: 'tall' },
  { src: '/images/gallery-2.jpg', alt: 'Latte art on a freshly made coffee', span: 'normal' },
  { src: '/images/gallery-3.jpg', alt: 'Fresh pastries on display', span: 'normal' },
  { src: '/images/gallery-4.jpg', alt: 'Barista crafting espresso', span: 'normal' },
  { src: '/images/gallery-5.jpg', alt: 'Outdoor seating area', span: 'tall' },
  { src: '/images/gallery-6.jpg', alt: 'Beautiful plated brunch dish', span: 'normal' },
  { src: '/images/gallery-7.jpg', alt: 'Coffee beans and grinder close-up', span: 'normal' },
  { src: '/images/gallery-8.jpg', alt: 'Evening ambiance with candles', span: 'normal' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);

  const goNext = () => {
    if (lightbox !== null) setLightbox((lightbox + 1) % galleryImages.length);
  };
  const goPrev = () => {
    if (lightbox !== null) setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="gallery" className={`section ${styles.gallery}`}>
      <div className="container">
        <h2 className="section-title">Our Space</h2>
        <p className="section-subtitle">
          Step inside JD&apos;s Cafe — where warmth meets character.
        </p>

        <div className={styles.grid}>
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`${styles.item} ${img.span === 'tall' ? styles.tall : ''}`}
              style={{ animationDelay: `${i * 0.07}s` }}
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.itemOverlay}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close lightbox">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <button className={`${styles.lightboxNav} ${styles.navPrev}`} onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Previous image">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className={styles.lightboxImage}
            onClick={(e) => e.stopPropagation()}
          />
          <button className={`${styles.lightboxNav} ${styles.navNext}`} onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Next image">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
