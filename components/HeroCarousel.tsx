'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './HeroCarousel.module.css';

const slides = [
  {
    image: '/images/hero-new.png',
    title: 'Experience',
    subtitle: "JD's Cafe",
    description: 'Taste of Perfection',
  },
  {
    image: '/images/hero-1.jpg',
    title: 'Welcome to',
    subtitle: "JD's Cafe",
    description: 'Where every cup tells a story',
  },
  {
    image: '/images/hero-2.jpg',
    title: 'Artisan Coffee',
    subtitle: 'Freshly Roasted',
    description: 'Handcrafted beverages made with passion',
  },
  {
    image: '/images/hero-3.jpg',
    title: 'Homemade',
    subtitle: 'Delights',
    description: 'Freshly baked pastries every morning',
  },
  {
    image: '/images/hero-4.jpg',
    title: 'Your Cozy',
    subtitle: 'Corner Awaits',
    description: 'Inquire about owning your own franchise',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const handleFranchiseClick = () => {
    const el = document.getElementById('franchise');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMenuClick = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={styles.hero}>
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === current ? styles.active : ''}`}
        >
          <div
            className={styles.slideImage}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={styles.content}>
        <div key={current} className={styles.textWrap}>
          <span className={styles.eyebrow}>{slides[current].title}</span>
          <h1 className={styles.title}>{slides[current].subtitle}</h1>
          <p className={styles.description}>{slides[current].description}</p>
          <div className={styles.actions}>
            <button className="btn btn-primary" onClick={handleFranchiseClick}>
              Own a Franchise
            </button>
            <button className="btn btn-outline-light" onClick={handleMenuClick}>
              View Menu
            </button>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
