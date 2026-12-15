import React from 'react';
import './HeroCarousel.css';

const CarouselNav = ({ slides, activeIndex, onDotClick, onNextClick, progressDuration }) => {
  return (
    <div className="carousel-nav" id="carousel-nav">
      <div className="carousel-dots" id="carousel-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => onDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
          >
            <img src={slide.thumbnail} alt={slide.title} />
            <span
              className="dot-progress"
              style={{
                animation: index === activeIndex ? `progress-fill-carousel ${progressDuration}s linear forwards` : 'none'
              }}
            ></span>
          </button>
        ))}
      </div>
      <button
        className="carousel-btn carousel-btn--next"
        id="next-btn"
        onClick={onNextClick}
        aria-label="Next slide"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>
  );
};

export default CarouselNav;
