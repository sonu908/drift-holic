import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { ArrowIcon } from '@/components/common';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import slides from './heroSlides';

const AUTOPLAY_MS = 6000;

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = slides.length;

  const goTo = (i) => setIndex((i + count) % count);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, isPaused]);

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`hero-slide hero-slide-${slide.layout} ${i === index ? 'is-active' : ''}`}
          aria-hidden={i !== index}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
        >
          <div className="hero-media">
            <img src={slide.image} alt={slide.imageAlt} />
          </div>
          <div className="hero-content container">
            <h2 className="hero-title">
              {slide.title[0].map((line) => <span key={line} className="hero-title-line">{line}</span>)}
              {slide.title[1].map((line) => (
                <span key={line} className="hero-title-line hero-title-accent">{line}</span>
              ))}
            </h2>
            <p className="hero-text">{slide.text}</p>
            <Link className="button button-cta button-large hero-cta" to={slide.cta.to} tabIndex={i === index ? 0 : -1}>
              {slide.cta.label}
              <ArrowIcon />
            </Link>
            <ul className="hero-specs">
              {slide.specs.map((spec) => <li key={spec}>{spec}</li>)}
            </ul>
          </div>
        </div>
      ))}
      <div className="hero-controls container">
        <div className="hero-dots" role="tablist" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              aria-label={`Go to slide ${i + 1}`}
              aria-selected={i === index}
              className={`hero-dot ${i === index ? 'is-active' : ''}`}
              onClick={() => goTo(i)}
              role="tab"
              type="button"
            />
          ))}
        </div>
        <div className="hero-arrows">
          <button aria-label="Previous slide" className="hero-arrow" onClick={prev} type="button">
            <LeftOutlined />
          </button>
          <button aria-label="Next slide" className="hero-arrow" onClick={next} type="button">
            <RightOutlined />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
