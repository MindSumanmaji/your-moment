import { useEffect, useRef, useContext, useLayoutEffect, lazy, Suspense, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Observer } from 'gsap/Observer'
import Lenis from 'lenis'
import './index.css'

// Base UI
import NoiseOverlay from './base/NoiseOverlay'

// Layout
const Navbar = lazy(() => import('./layout/Navbar'))


// Context
import { NavProvider, ViewContext } from './context/NavContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { WalletProvider } from './context/WalletContext'

// Auth
import AuthPage from './features/auth/AuthPage'
import VerifyEmailPage from './features/auth/VerifyEmailPage'
import ResetPasswordPage from './features/auth/ResetPasswordPage'

import PublicViewer from './features/public/PublicViewer'

// Features
const LandingPage = lazy(() => import('./features/landing/LandingPage'))
const CategoriesExplorer = lazy(() => import('./features/explorer/CategoriesExplorer'))
const GalleryExplorer = lazy(() => import('./features/explorer/GalleryExplorer'))
const TemplatePreview = lazy(() => import('./features/preview/TemplatePreview'))
const EditorView = lazy(() => import('./features/editor/EditorView'))
const ShareView = lazy(() => import('./features/share/ShareView'))
const MyMomentsView = lazy(() => import('./features/moments/MyMomentsView'))
const SettingsView = lazy(() => import('./features/settings/SettingsView'))
const AboutUs = lazy(() => import('./features/about/AboutUs'))
const CopyrightPage = lazy(() => import('./features/legal/CopyrightPage'))
const TermsOfService = lazy(() => import('./features/legal/TermsOfService'))
const PrivacyPolicy = lazy(() => import('./features/legal/PrivacyPolicy'))
const RefundPolicy = lazy(() => import('./features/legal/RefundPolicy'))
const ContactUs = lazy(() => import('./features/legal/ContactUs'))
const HelpCenter = lazy(() => import('./features/legal/HelpCenter'))
const ReferalView = lazy(() => import('./features/referral/ReferalView'))
const WalletView = lazy(() => import('./features/wallet/WalletView'))
const PricingView = lazy(() => import('./features/pricing/PricingView'))
import DailyStreakModal from './components/ui/DailyStreakModal'
import GoogleOneTap from './components/ui/GoogleOneTap'
import { useWallet } from './context/WalletContext'

const PATH_VIEW_MAP = {
  '/': 'landing',
  '/categories': 'categories',
  '/gallery': 'gallery',
  '/preview': 'preview',
  '/editor': 'editor',
  '/share': 'share',
  '/moments': 'moments',
  '/settings': 'settings',
  '/wallet': 'wallet',
  '/pricing': 'pricing',
  '/refer': 'refer',
  '/about': 'about',
  '/copyright': 'copyright',
  '/terms': 'terms',
  '/privacy': 'privacy',
  '/refund': 'refund',
  '/contact': 'contact',
  '/helpcenter': 'helpcenter',
  '/sign-in': 'sign-in',
  '/sign-up': 'sign-up',
  '/reset-password': 'reset-password',
}

gsap.registerPlugin(ScrollTrigger, Observer)

function AppContent() {
  const lenisRef = useRef(null)
  const [currentView, , , , , , transitionRef] = useContext(ViewContext)
  const { currentUser, openAuthModal } = useAuth()
  const { streakInfo, loading: walletLoading } = useWallet()
  const [showStreakModal, setShowStreakModal] = useState(false)
  const [modalDismissedThisSession, setModalDismissedThisSession] = useState(false)




  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)

  // Listen to path changes (handles Back/Forward button transitions)
  useEffect(() => {
    if (location.pathname === displayLocation.pathname) return

    const isProgrammatic = window.isProgrammaticNav
    
    if (!isProgrammatic) {
      const transition = transitionRef.current
      if (transition) {
        const getViewFromPath = (pathname) => {
          if (pathname.startsWith('/w/')) return 'share'
          if (pathname.startsWith('/preview')) return 'preview'
          if (pathname.startsWith('/editor')) return 'editor'
          if (pathname.startsWith('/gallery')) return 'gallery'
          return PATH_VIEW_MAP[pathname] || 'landing'
        }
        const matchedView = getViewFromPath(location.pathname)
        
        transition.play(matchedView).then(() => {
          if (window.lenis) {
            window.lenis.start()
            window.lenis.scrollTo(0, { immediate: true, force: true })
          } else {
            window.scrollTo(0, 0)
          }
          
          setDisplayLocation(location)
        })
      } else {
        setDisplayLocation(location)
      }
    } else {
      setDisplayLocation(location)
    }
  }, [location, transitionRef, displayLocation])

  // Auto-trigger Daily Streak Modal logic
  useEffect(() => {
    // Determine if today's reward has already been claimed:
    // If today is a deferred day (Days 2, 4, 6), they cannot claim anything today,
    // but we still want the modal to pop up once on a fresh refresh/session to show streak progress.
    // If today is not a deferred day, we check if they've already claimed it (streakInfo.count is in claimedDays).
    const isDeferredDay = streakInfo && [2, 4, 6].includes(streakInfo.count);
    const alreadyClaimedToday = currentUser && streakInfo && Array.isArray(streakInfo.claimedDays) &&
                                !isDeferredDay &&
                                streakInfo.claimedDays.includes(streakInfo.count);

    // Show modal ONLY IF:
    // 1. User is logged in & wallet loaded
    // 2. Current view is 'My Moments' ('moments')
    // 3. User hasn't already claimed today's reward
    // 4. User hasn't manually dismissed it in this browser session
    if (
      currentUser && 
      !walletLoading && 
      currentView === 'moments' && 
      !alreadyClaimedToday && 
      !modalDismissedThisSession
    ) {
      setShowStreakModal(true)
    } else if (currentView !== 'moments') {
      // Hide if user navigates away before closing
      setShowStreakModal(false)
    }
  }, [currentUser, walletLoading, currentView, streakInfo, modalDismissedThisSession])

  const handleCloseStreakModal = () => {
    setShowStreakModal(false)
    setModalDismissedThisSession(true) // Prevent showing again until full page refresh
  }

  // Auto-trigger AuthModal for new referred users
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const path = window.location.pathname;

    // Step 1: Capture the referral code from URL into localStorage
    let refCode = params.get('rh') || params.get('ref');
    if (!refCode && path.includes('/ref/')) {
      refCode = path.split('/ref/')[1]?.split('/')[0]?.split('?')[0];
    }
    if (refCode) {
      const cleanRef = refCode.trim().toUpperCase();
      localStorage.setItem('pending_referral', cleanRef);
      console.log('Referral Captured:', cleanRef);
      // Clean the URL
      const newUrl = (window.location.pathname === '/' || path.startsWith('/ref/') || path.startsWith('/join') || path.startsWith('/welcome'))
        ? '/'
        : window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }

    if (params.get('action') === 'login') {
      openAuthModal();
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Step 2: After capture, check if we should auto-open AuthModal for referral visitors
    const hasPendingRef = localStorage.getItem('pending_referral');
  }, [currentUser, openAuthModal]);

  useEffect(() => {

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })
    lenisRef.current = lenis
    window.lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh()
    })
    resizeObserver.observe(document.body)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(updateLenis)
      resizeObserver.disconnect()
    }
  }, [])

  const prevViewRef = useRef(currentView)

  useLayoutEffect(() => {
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
    document.body.style.touchAction = ''

    if (window.lenis && currentView !== 'editor' && currentView !== 'moments' && currentView !== 'preview' && currentView !== 'settings' && currentView !== 'wallet' && currentView !== 'refer' && currentView !== 'pricing') {
      window.lenis.start()
      window.lenis.scrollTo(0, { immediate: true, force: true })
    } else if (currentView !== 'editor' && currentView !== 'moments' && currentView !== 'settings' && currentView !== 'wallet' && currentView !== 'refer') {
      window.scrollTo(0, 0)
    }

  }, [currentView])

  useEffect(() => {
    if (prevViewRef.current !== currentView) {
      const dotGridBg = document.getElementById('dot-grid-bg')
      if (dotGridBg) dotGridBg.style.opacity = '1'

      document.querySelectorAll('body > .icon').forEach((el) => el.remove())
      document.querySelectorAll('.falling-emoji, .minimal-glow, .light-wave, .minimal-particle, .minimal-heart, #ty-canvas-fullscreen, .soap-bubble, .bubble-blast-particle').forEach((el) => el.remove())

      // Global scroll/touch reset fail-safe — use double-RAF so it runs AFTER
      // all child component cleanup effects AND any pending RAF loops complete.
      const forceUnlockScroll = () => {
        document.body.style.overflow = ''
        document.documentElement.style.overflow = ''
        document.body.style.touchAction = ''
        // Don't restart Lenis on pricing — it must stay stopped to allow mobile tap events
        if (window.lenis && currentView !== 'pricing') window.lenis.start()
      }
      // Double-RAF: fires after all pending paint + RAF callbacks finish
      requestAnimationFrame(() => requestAnimationFrame(forceUnlockScroll))
      // Mobile safety net: some touch-action locks persist longer on mobile browsers
      setTimeout(forceUnlockScroll, 100)

      if (currentView === 'editor' || currentView === 'share' || currentView === 'preview' || currentView === 'pricing') {
        // Only lock overflow on desktop for editor views. Let mobile scroll naturally.
        if (window.innerWidth > 768 && currentView !== 'pricing') {
          document.body.style.overflow = 'hidden';
        }
        // Destroy Lenis so mouse wheel works natively in these views
        if (window.lenis) {
          window.lenis.destroy()
          window.lenis = null
          lenisRef.current = null
        }
      } else {
        // Recreate Lenis if it was destroyed (coming back from editor/share/moments)
        if (!window.lenis) {
          const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
          })
          lenisRef.current = lenis
          window.lenis = lenis
          lenis.on('scroll', ScrollTrigger.update)
          gsap.ticker.add((time) => lenis.raf(time * 1000))
        } else if (currentView !== 'pricing') {
          window.lenis.start()
        }
      }

      window.dispatchEvent(new CustomEvent('momentNavToggle', {
        detail: { visible: ['landing', 'about', 'categories', 'gallery', 'moments', 'settings', 'wallet', 'refer', 'pricing'].includes(currentView) }
      }))

      prevViewRef.current = currentView
    }

    if (window.lenis && currentView !== 'editor' && currentView !== 'moments' && currentView !== 'preview' && currentView !== 'settings' && currentView !== 'wallet' && currentView !== 'refer' && currentView !== 'pricing') {
      window.lenis.scrollTo(0, { immediate: true, force: true })
    } else if (currentView !== 'editor' && currentView !== 'moments' && currentView !== 'settings' && currentView !== 'wallet' && currentView !== 'refer' && currentView !== 'pricing') {
      window.scrollTo(0, 0)
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, currentView === 'categories' ? 80 : 180)

    return () => clearTimeout(timer)
  }, [currentView])

  return (
    <>


      {currentView !== 'editor' && currentView !== 'preview' && (
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
      )}
      {currentView !== 'share' && currentView !== 'moments' && currentView !== 'settings' && currentView !== 'wallet' && currentView !== 'refer' && currentView !== 'pricing' && <NoiseOverlay />}

      <Routes>
        <Route path="/" element={
          <div className="relative z-10">
            <Suspense fallback={null}>
              <LandingPage />
            </Suspense>
          </div>
        } />
        <Route path="/categories" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <CategoriesExplorer />
            </Suspense>
          </div>
        } />
        <Route path="/gallery" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <GalleryExplorer />
            </Suspense>
          </div>
        } />
        <Route path="/gallery/:categoryName" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <GalleryExplorer />
            </Suspense>
          </div>
        } />
        <Route path="/preview" element={
          <div className="relative z-10">
            <Suspense fallback={null}>
              <TemplatePreview />
            </Suspense>
          </div>
        } />
        <Route path="/preview/:templateId" element={
          <div className="relative z-10">
            <Suspense fallback={null}>
              <TemplatePreview />
            </Suspense>
          </div>
        } />
        <Route path="/editor" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#1a0d0d]"></div>}>
              <EditorView />
            </Suspense>
          </div>
        } />
        <Route path="/editor/:momentId" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#1a0d0d]"></div>}>
              <EditorView />
            </Suspense>
          </div>
        } />
        <Route path="/editor/new/:templateId" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#1a0d0d]"></div>}>
              <EditorView />
            </Suspense>
          </div>
        } />
        <Route path="/share" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0d0a0e]"></div>}>
              <ShareView />
            </Suspense>
          </div>
        } />
        <Route path="/moments" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0a0a12]"></div>}>
              <MyMomentsView />
            </Suspense>
          </div>
        } />
        <Route path="/settings" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0a0a12]"></div>}>
              <SettingsView />
            </Suspense>
          </div>
        } />
        <Route path="/wallet" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0a0a12]"></div>}>
              <WalletView />
            </Suspense>
          </div>
        } />
        <Route path="/pricing" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0a0a12]"></div>}>
              <PricingView />
            </Suspense>
          </div>
        } />
        <Route path="/refer" element={
          <div className="relative z-20">
            <Suspense fallback={<div className="fixed inset-0 z-200 bg-[#0a0a12]"></div>}>
              <ReferalView />
            </Suspense>
          </div>
        } />
        <Route path="/about" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <AboutUs />
            </Suspense>
          </div>
        } />
        <Route path="/copyright" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <CopyrightPage />
            </Suspense>
          </div>
        } />
        <Route path="/terms" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <TermsOfService />
            </Suspense>
          </div>
        } />
        <Route path="/privacy" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <PrivacyPolicy />
            </Suspense>
          </div>
        } />
        <Route path="/refund" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <RefundPolicy />
            </Suspense>
          </div>
        } />
        <Route path="/contact" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <ContactUs />
            </Suspense>
          </div>
        } />
        <Route path="/helpcenter" element={
          <div className="relative z-10">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050508]"></div>}>
              <HelpCenter />
            </Suspense>
          </div>
        } />
        <Route path="/sign-in" element={
          <div className="relative z-[10000]">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#080714]"></div>}>
              <AuthPage defaultMode="login" />
            </Suspense>
          </div>
        } />
        <Route path="/sign-up" element={
          <div className="relative z-[10000]">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#080714]"></div>}>
              <AuthPage defaultMode="signup" />
            </Suspense>
          </div>
        } />
        <Route path="/reset-password" element={
          <div className="relative z-[10000]">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#080714]"></div>}>
              {new URLSearchParams(window.location.search).has('oobCode') ? <ResetPasswordPage oobCode={new URLSearchParams(window.location.search).get('oobCode')} /> : <AuthPage defaultMode="reset" />}
            </Suspense>
          </div>
        } />
        <Route path="/verify-email" element={
          <div className="relative z-[10000]">
            <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#080714]"></div>}>
              <VerifyEmailPage oobCode={new URLSearchParams(window.location.search).get('oobCode')} />
            </Suspense>
          </div>
        } />
      </Routes>



      <DailyStreakModal 
        isOpen={showStreakModal} 
        onClose={handleCloseStreakModal} 
      />

      {/* Google One Tap — all pages, only for logged-out users, not on auth pages */}
      {!currentUser && !['/sign-in', '/sign-up', '/reset-password', '/verify-email'].includes(location.pathname) && (
        <GoogleOneTap />
      )}


    </>
  )
}

export default function App() {
  // Check if the URL path starts with /w/
  const path = window.location.pathname
  const momentId = path.startsWith('/w/') ? path.split('/w/')[1] : null

  // Check for email verification params
  const params = new URLSearchParams(window.location.search)
  const mode = params.get('mode')
  const oobCode = params.get('oobCode')

  if (mode === 'verifyEmail' && oobCode) {
    window.location.href = `/verify-email?oobCode=${oobCode}`
    return null
  }

  if (mode === 'resetPassword' && oobCode) {
    // Note: We use /reset-password for both the AuthPage 'reset' mode and this action.
    // However, the action has an oobCode. 
    window.location.href = `/reset-password?oobCode=${oobCode}&action=true`
    return null
  }

  // Completely bypass the main SPA if a public share link is detected
  if (momentId) {
    return <PublicViewer momentId={momentId} />
  }

  return (
    <AuthProvider>
      <WalletProvider>
        <NavProvider>
          <AppContent />
        </NavProvider>
      </WalletProvider>
    </AuthProvider>
  )
}
