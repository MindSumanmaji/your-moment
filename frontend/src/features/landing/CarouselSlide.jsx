import React, { useContext, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ViewContext } from '../../context/NavContext';
import { useCachedVideo } from './useCachedVideo';
import { templates } from '../../data/templates';
import './HeroCarousel.css';

const CarouselSlide = ({ slide, index, isActive, onVideoEnded, onVideoDurationKnown }) => {
  const [, navigateTo, , setSelectedTemplate, , setTemplateCustomization, , , , , setEditingMomentId] = useContext(ViewContext);
  const isMobile = window.innerWidth < 768;
  const activeVideoSrc = (isMobile && slide.videoSrcMobile) ? slide.videoSrcMobile : slide.videoSrc;
  const cachedVideoSrc = useCachedVideo(activeVideoSrc);
  const finalVideoSrc = cachedVideoSrc || activeVideoSrc;
  const videoRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const onMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const onMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };

    btn.addEventListener("mousemove", onMouseMove);
    btn.addEventListener("mouseleave", onMouseLeave);

    return () => {
      btn.removeEventListener("mousemove", onMouseMove);
      btn.removeEventListener("mouseleave", onMouseLeave);
    };
  }, { scope: buttonRef });

  // Handle video source loading when the URL changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.load();
    if (isActive) {
      video.play().catch(err => {
        console.warn('Video playback failed:', err);
      });
    }
  }, [finalVideoSrc]);

  // Handle playing/pausing when slide active state changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play().catch(err => {
        console.warn('Video playback failed:', err);
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive]);

  const handleCtaClick = (e) => {
    e.preventDefault();
    const template = templates.find(t => t.id === slide.id);
    if (!template) return;

    if (setEditingMomentId) setEditingMomentId(null);
    if (setTemplateCustomization) {
      setTemplateCustomization(prev => {
        const next = { ...prev };
        delete next[template.id];
        return next;
      });
    }

    if (setSelectedTemplate) setSelectedTemplate(template);
    navigateTo(`/preview/${slide.id}`);
  };

  const shouldShowVideo = slide.type === 'video' || (isMobile && !!activeVideoSrc);

  return (
    <div
      className={`carousel-slide ${isActive ? 'active' : ''}`}
      data-slide={index}
      style={{ '--slide-accent': slide.accent }}
    >
      {shouldShowVideo ? (
        <div className="grid-bg grid-bg--single">
          {/* Thumbnail preview loaded underneath to prevent black screen flashing during loading/transitions */}
          <img 
            src={slide.thumbnail} 
            alt="" 
            className="bg-webp" 
            style={{ pointerEvents: 'none' }}
          />
          <video
            ref={videoRef}
            muted
            playsInline
            className="bg-webp"
            src={finalVideoSrc}
            onEnded={isActive ? onVideoEnded : null}
            onError={isActive ? onVideoEnded : null}
            onLoadedMetadata={(e) => isActive && onVideoDurationKnown && onVideoDurationKnown(e.target.duration)}
            style={{ background: 'transparent' }}
          >
            <source src={activeVideoSrc} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div className="grid-bg">
          {/* Row 1 */}
          <div className="grid-track grid-track--row1" style={{ animationDuration: '33s' }}>
            {[...slide.gridImages, ...slide.gridImages].map((imgSrc, i) => (
              <div className="grid-item" key={`r1-${i}`}>
                <img src={imgSrc} alt="" loading="lazy" />
              </div>
            ))}
          </div>
          {/* Row 2 */}
          <div className="grid-track grid-track--row2" style={{ animationDuration: '38s' }}>
            {[...slide.gridImages, ...slide.gridImages].reverse().map((imgSrc, i) => (
              <div className="grid-item" key={`r2-${i}`}>
                <img src={imgSrc} alt="" loading="lazy" />
              </div>
            ))}
          </div>
          {/* Row 3 */}
          <div className="grid-track grid-track--row3" style={{ animationDuration: '29s' }}>
            {[...slide.gridImages.slice(2), ...slide.gridImages, ...slide.gridImages.slice(0, 2)].map((imgSrc, i) => (
              <div className="grid-item" key={`r3-${i}`}>
                <img src={imgSrc} alt="" loading="lazy" />
              </div>
            ))}
          </div>
          {/* Row 4 */}
          <div className="grid-track grid-track--row4" style={{ animationDuration: '36s' }}>
            {[...slide.gridImages, ...slide.gridImages].sort(() => 0.5 - Math.random()).map((imgSrc, i) => (
              <div className="grid-item" key={`r4-${i}`}>
                <img src={imgSrc} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="slide-overlay"></div>
      
      <div className="slide-content">
        <span className="slide-badge">{slide.badge}</span>
        <h1 className="slide-title">{slide.title}</h1>
        <p className="slide-desc">{slide.desc}</p>
        <a 
          ref={buttonRef}
          href="/categories" 
          className="slide-cta magnetic-btn group overflow-hidden" 
          onClick={handleCtaClick}
        >
          <span className="slide-cta-text">Try it now</span>
          <div className="slide-cta-bg"></div>
        </a>
      </div>
    </div>
  );
};

export default CarouselSlide;
