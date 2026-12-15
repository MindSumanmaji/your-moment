import { lazy, Suspense, useEffect } from 'react'
import HeroCarousel from './HeroCarousel'

const Tutorial = lazy(() => import('./Tutorial'))
const SocialProof = lazy(() => import('./SocialProof'))
const FAQ = lazy(() => import('./FAQ'))
const Footer = lazy(() => import('../../layout/Footer'))

const LandingPage = () => {
    // ── Smooth Scroll Navigation (Backwards compatible with Nav & Footer) ──
    useEffect(() => {
        const scrollToLandingSection = (targetId, attempt = 0, forceInstant = false) => {
            const target = document.getElementById(targetId);
            if (!target) return;

            const isDeepLink = forceInstant || !!window.pendingScrollTarget;
            window.pendingScrollTarget = null;

            if (window.lenis) {
                window.lenis.scrollTo(target, {
                    offset: -40,
                    immediate: isDeepLink,
                    duration: isDeepLink ? 0 : 1.5,
                    force: true,
                });
            } else {
                target.scrollIntoView({ behavior: isDeepLink ? 'auto' : 'smooth', block: 'start' });
            }
        };

        window.scrollLandingSection = scrollToLandingSection;

        if (window.pendingScrollTarget) {
            const targetId = window.pendingScrollTarget;
            window.setTimeout(() => scrollToLandingSection(targetId, 0, true), 400);
        }

        return () => {
            if (window.scrollLandingSection === scrollToLandingSection) {
                delete window.scrollLandingSection;
            }
        };
    }, []);

    // ── Scroll Lock Release Fail-safe ──
    useEffect(() => {
        window.releaseLandingScrollLocks = () => {};
        return () => {
            delete window.releaseLandingScrollLocks;
        };
    }, []);

    return (
        <>

            {/* Google Labs-Style Hero Carousel */}
            <HeroCarousel />
            <Suspense fallback={null}>
                <Tutorial />
            </Suspense>
            <Suspense fallback={null}>
                <SocialProof />
            </Suspense>
            <Suspense fallback={null}>
                <div id="faq-section-landing">
                    <FAQ />
                </div>
            </Suspense>
            
            <Suspense fallback={null}>
                <Footer />
            </Suspense>
        </>
    )
}

export default LandingPage
