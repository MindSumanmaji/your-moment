import React, { useState, useEffect, useRef } from 'react';
import { Heart, Star, StarHalf, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import './SocialProof.css';

const testimonials = [
  {
    id: 1,
    name: 'Rohan Verma',
    location: 'India 🇮🇳',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan',
    text: 'Moment Crafter helped me surprise my partner like never before. Truly an amazing experience that we will never forget.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ananya Sharma',
    location: 'India 🇮🇳',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
    text: 'I created a birthday wish for my best friend and her reaction was priceless! Moment Crafter makes every moment magical.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sneha Iyer',
    location: 'India 🇮🇳',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
    text: 'My parents were in tears seeing the wish I made. Truly beautiful! The templates are so easy to use.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Kabir Das',
    location: 'India 🇮🇳',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kabir',
    text: 'Highly recommend this to anyone who wants to make their loved ones feel special. The 3D effects are stunning.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Priya Patel',
    location: 'India 🇮🇳',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    text: 'The best platform for creating digital memories. It took me just 5 minutes to create a masterpiece.',
    rating: 5,
  }
];

const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

const SocialProof = () => {
  const [activeIndex, setActiveIndex] = useState(testimonials.length); // Start in the middle block for both desktop and mobile
  const [isTransitioning, setIsTransitioning] = useState(false); // Start false — no unwanted initial animation
  const [isMobile, setIsMobile] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth <= 768 : false;
  });
  const trackRef = useRef(null);
  const isAnimatingRef = useRef(false); // Guard: prevents nextSlide firing mid-transition

  // Check window size on mount and resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll mobile container to the middle block on initial render
  useEffect(() => {
    if (isMobile && trackRef.current) {
      const container = trackRef.current.parentElement;
      const itemWidth = window.innerWidth * 0.85 + 15; // 85vw + 15px gap
      container.scrollLeft = testimonials.length * itemWidth;
    }
  }, [isMobile]);

  // Auto-scroll logic — only fires when not already animating
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAnimatingRef.current) {
        nextSlide();
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [activeIndex, isMobile]);

  const nextSlide = () => {
    if (isAnimatingRef.current) return; // Prevent double-fire
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    
    if (isMobile) {
      setActiveIndex((prev) => {
        const nextIdx = prev + 1;
        if (trackRef.current) {
          const container = trackRef.current.parentElement;
          const itemWidth = window.innerWidth * 0.85 + 15;
          container.scrollTo({
            left: nextIdx * itemWidth,
            behavior: 'smooth'
          });
        }
        return nextIdx;
      });
    } else {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (isAnimatingRef.current) return; // Prevent double-fire
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    
    if (isMobile) {
      setActiveIndex((prev) => {
        const prevIdx = prev - 1;
        if (trackRef.current) {
          const container = trackRef.current.parentElement;
          const itemWidth = window.innerWidth * 0.85 + 15;
          container.scrollTo({
            left: prevIdx * itemWidth,
            behavior: 'smooth'
          });
        }
        return prevIdx;
      });
    } else {
      setActiveIndex((prev) => prev - 1);
    }
  };

  // Handle mobile native scroll to update active dot and perform infinite loop jump
  const handleScroll = (e) => {
    if (!isMobile) return;
    const container = e.target;
    const scrollPosition = container.scrollLeft;
    const itemWidth = window.innerWidth * 0.85 + 15; // 85vw + 15px gap
    if (!itemWidth) return;
    
    // Update active dot in real-time
    const newIndex = Math.round(scrollPosition / itemWidth);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < extendedTestimonials.length) {
      setActiveIndex(newIndex);
    }
    
    // Perform infinite scroll reset ONLY when user stops swiping/scrolling.
    // This ensures smooth touch physics and momentum deceleration.
    clearTimeout(container.scrollTimeout);
    container.scrollTimeout = setTimeout(() => {
      const firstBlockEnd = testimonials.length * itemWidth;
      const secondBlockEnd = testimonials.length * 2 * itemWidth;
      
      if (scrollPosition >= secondBlockEnd) {
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = scrollPosition - firstBlockEnd;
        container.style.scrollBehavior = 'smooth';
      } else if (scrollPosition <= (testimonials.length - 1) * itemWidth) {
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = scrollPosition + firstBlockEnd;
        container.style.scrollBehavior = 'smooth';
      }
      // Unlock animation guard on mobile once native scrolling settles
      isAnimatingRef.current = false;
    }, 150);
  };

  // Handle desktop infinite jump via transition end
  // Uses functional update to always read the LATEST activeIndex (avoids stale closure)
  const handleTransitionEnd = () => {
    if (isMobile) return;
    isAnimatingRef.current = false; // Unlock for next slide
    setActiveIndex((prev) => {
      if (prev >= testimonials.length * 2) {
        setIsTransitioning(false);
        return prev - testimonials.length;
      } else if (prev < testimonials.length) {
        setIsTransitioning(false);
        return prev + testimonials.length;
      }
      setIsTransitioning(false);
      return prev;
    });
  };

  // Calculate transform for desktop
  const getTransform = () => {
    if (isMobile) return 'none';
    const cardWidth = 380;
    const gap = 32;
    const itemWidth = cardWidth + gap;
    const shift = activeIndex * itemWidth;
    return `translateX(calc(min(1204px, 100vw) / 2 - ${itemWidth / 2}px - ${shift}px))`;
  };

  // Modulo index for pagination dots
  const realIndex = activeIndex % testimonials.length;
  const displayTestimonials = extendedTestimonials;

  return (
    <section className="social-proof-section" id="responses">
      <div className="sp-glow-bg"></div>

      {/* Header Area */}
      <div className="sp-header">
        <div className="sp-badge">
          <Heart size={16} fill="var(--color-accent)" />
          Loved by Thousands
        </div>
        
        <h2 className="sp-title">
          Creating Memories<br />
          That Last <span className="sp-highlight">Forever</span>
        </h2>
        
        <p className="sp-subtitle">
          Join thousands of happy users who trust Moment Crafter
        </p>

        <div className="sp-avatars-wrapper">
          <div className="sp-avatars">
            <div className="sp-avatar-circle">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=A" alt="User" />
            </div>
            <div className="sp-avatar-circle">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=B" alt="User" />
            </div>
            <div className="sp-avatar-circle">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=C" alt="User" />
            </div>
            <div className="sp-avatar-circle">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=D" alt="User" />
            </div>
            <div className="sp-avatar-circle" style={{ background: 'var(--color-bg)' }}>
              <span className="sp-avatar-count">+12K</span>
            </div>
          </div>
          
          <div className="sp-rating">
            <div className="sp-stars">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <StarHalf size={16} fill="currentColor" />
            </div>
            4.9/5 from 2,500+ reviews
          </div>
        </div>
      </div>

      {/* Testimonial Carousel */}
      <div className="sp-testimonials">
        <div className="sp-section-heading">
          <h3>What Our Users Say</h3>
          <p>Real stories from real people</p>
        </div>

        <div className="sp-carousel-container">
          {/* Nav Arrows (Desktop) */}
          <button className="sp-nav-btn prev" onClick={prevSlide} aria-label="Previous review">
            <ArrowLeft size={24} />
          </button>
          
          <button className="sp-nav-btn next" onClick={nextSlide} aria-label="Next review">
            <ArrowRight size={24} />
          </button>

          <div 
            className="sp-track-wrapper" 
            onScroll={handleScroll}
          >
            <div 
              className="sp-track" 
              ref={trackRef}
              style={{ 
                transform: getTransform(),
                transition: isTransitioning ? 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {displayTestimonials.map((test, index) => {
                const isActive = (index % testimonials.length) === realIndex;
                
                return (
                  <div 
                    key={`${test.id}-${index}`} 
                    className={`sp-card ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      if (!isMobile) {
                        setIsTransitioning(true);
                        setActiveIndex(index);
                      }
                    }}
                  >
                    <Quote className="sp-quote-icon" size={32} fill="currentColor" />
                    <Quote className="sp-quote-icon-bg" size={120} fill="currentColor" />
                    
                    <p className="sp-review-text">
                      {test.text}
                    </p>
                    
                    <div className="sp-user-details">
                      <div className="sp-user-meta">
                        <img src={test.image} alt={test.name} className="sp-user-img" />
                        <div className="sp-user-info">
                          <h4>{test.name}</h4>
                          <p>{test.location}</p>
                        </div>
                      </div>
                      
                      <div className="sp-card-stars">
                        {[...Array(test.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="sp-dots">
          {testimonials.map((_, index) => (
            <button 
              key={index} 
              className={`sp-dot ${index === realIndex ? 'active' : ''}`}
              onClick={() => {
                if (isAnimatingRef.current) return;
                isAnimatingRef.current = true;
                setIsTransitioning(true);
                if (isMobile) {
                  const targetIndex = index + testimonials.length;
                  setActiveIndex(targetIndex);
                  if (trackRef.current) {
                    const container = trackRef.current.parentElement;
                    const itemWidth = window.innerWidth * 0.85 + 15;
                    container.scrollTo({
                      left: targetIndex * itemWidth,
                      behavior: 'smooth'
                    });
                  }
                } else {
                  const targetIndex = index + testimonials.length;
                  setActiveIndex(targetIndex);
                }
              }}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
