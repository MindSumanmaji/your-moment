import React, { useState, useEffect, useRef } from 'react';
import CarouselSlide from './CarouselSlide';
import CarouselNav from './CarouselNav';
import { slideData } from './SlideData';
import './HeroCarousel.css';

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideoDuration, setActiveVideoDuration] = useState(null);
  
  // Ref to track touch start position
  const touchStartX = useRef(0);
  const SWIPE_THRESHOLD = 50;

  const totalSlides = slideData.length;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Keep a stable ref to the current slide so the timer callback always reads the latest value
  const activeSlideRef = useRef(slideData[activeIndex]);
  activeSlideRef.current = slideData[activeIndex];

  const activeSlide = slideData[activeIndex];

  // Autoplay Logic — single effect, stable via ref
  useEffect(() => {
    const currentSlide = activeSlideRef.current;
    const isMobileLocal = window.innerWidth < 768;
    const currentVideoSrc = (isMobileLocal && currentSlide?.videoSrcMobile) ? currentSlide.videoSrcMobile : currentSlide?.videoSrc;
    const isVideoLocal = currentSlide?.type === 'video' || (isMobileLocal && !!currentVideoSrc);

    if (isVideoLocal) {
      // For video slides: wait for onEnded event. Fallback after 60s if video stalls.
      const fallbackTimer = setTimeout(() => {
        nextSlide();
      }, 60000);
      return () => clearTimeout(fallbackTimer);
    }

    // Grid slides: fixed 6-second timer
    const timer = setTimeout(() => {
      nextSlide();
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Touch handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const activeAccent = activeSlide?.accent || '#FF6B9D';
  const isMobileLocal = window.innerWidth < 768;
  const currentVideoSrc = (isMobileLocal && activeSlide?.videoSrcMobile) ? activeSlide.videoSrcMobile : activeSlide?.videoSrc;
  const isVideoLocal = activeSlide?.type === 'video' || (isMobileLocal && !!currentVideoSrc);
  const progressDuration = isVideoLocal && activeVideoDuration ? activeVideoDuration : 6;

  return (
    <section 
      className="hero" 
      id="hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ '--accent-color': activeAccent }}
    >
      <div className="carousel" id="carousel">
        {slideData.map((slide, index) => (
          <CarouselSlide 
            key={slide.id} 
            slide={slide} 
            index={index} 
            isActive={index === activeIndex} 
            onVideoEnded={nextSlide}
            onVideoDurationKnown={(duration) => setActiveVideoDuration(duration)}
          />
        ))}
      </div>
      <CarouselNav 
        slides={slideData}
        activeIndex={activeIndex}
        onDotClick={setActiveIndex}
        onNextClick={nextSlide}
        progressDuration={progressDuration}
      />
    </section>
  );
};

export default HeroCarousel;
