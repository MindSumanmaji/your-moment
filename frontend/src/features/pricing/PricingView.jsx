import React, { useContext, useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Copy, Check, Upload, ArrowRight, ExternalLink, Loader2, ArrowLeft, AlertCircle, Clock
} from 'lucide-react';
import WishbitIcon from '../../components/icons/WishbitIcon';
import { useAuth } from '../../context/AuthContext';
import { ViewContext } from '../../context/NavContext';
import Footer from '../../layout/Footer';
import { uploadImage } from '../../services/cloudinary';
import { submitUpiPayment, getWishbitPacks, getPublicConfig } from '../../services/api';

export default function PricingView() {
  const [currentView, navigateTo] = useContext(ViewContext);
  const { currentUser, openAuthModal } = useAuth();
  const [couponCode, setCouponCode] = useState('');

  // Wishbit packs fetched from backend (Firestore is source of truth)
  const [wishbitPacks, setWishbitPacks] = useState([]);
  const [upiId, setUpiId] = useState('momentcrafter@upi');
  const [packsLoading, setPacksLoading] = useState(true);
  const [packsError, setPacksError] = useState('');

  useEffect(() => {
    setPacksLoading(true);
    Promise.all([
      getWishbitPacks(),
      getPublicConfig().catch(() => ({ upiId: 'momentcrafter@upi' }))
    ])
      .then(([packsRes, configRes]) => {
        setWishbitPacks(packsRes.packs || []);
        if (configRes?.upiId) setUpiId(configRes.upiId);
        setPacksLoading(false);
      })
      .catch(err => {
        console.error('Failed to load packs:', err);
        setPacksError('Could not load packs. Please refresh the page.');
        setPacksLoading(false);
      });
  }, []);

  // ─── LocalStorage checkout session key (per-user) ───────────────────────────
  const CHECKOUT_SESSION_KEY = currentUser
    ? `mc_checkout_session_${currentUser.uid}`
    : 'mc_checkout_session_guest';

  // ─── Checkout and manual UPI flow states ─────────────────────────────────────
  const [selectedPack, setSelectedPack] = useState(null);
  const [paymentStep, setPaymentStep] = useState('select'); // 'select', 'pay', 'details', 'success'
  const [orderId, setOrderId] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [screenshot, setScreenshot] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [sessionResumed, setSessionResumed] = useState(false); // banner state

  // ─── Copy feedback states ─────────────────────────────────────────────────────
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);
  
  // ─── Consent state ────────────────────────────────────────────────────────────
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // ─── Persist checkout session to localStorage ─────────────────────────────────
  const persistSession = useCallback((pack, step, oid) => {
    if (!pack || step === 'select') return;
    try {
      localStorage.setItem(CHECKOUT_SESSION_KEY, JSON.stringify({
        pack,
        step,
        orderId: oid,
        savedAt: Date.now(),
      }));
    } catch (_) { /* storage quota exceeded — safe to ignore */ }
  }, [CHECKOUT_SESSION_KEY]);

  const clearSession = useCallback(() => {
    try { localStorage.removeItem(CHECKOUT_SESSION_KEY); } catch (_) { }
  }, [CHECKOUT_SESSION_KEY]);

  // ─── Auto-resume on mount if user was mid-checkout ───────────────────────────
  useEffect(() => {
    if (!currentUser) return; // only resume for authenticated users
    try {
      const raw = localStorage.getItem(CHECKOUT_SESSION_KEY);
      if (!raw) return;
      const session = JSON.parse(raw);
      // Expire sessions older than 2 hours
      const TWO_HOURS = 2 * 60 * 60 * 1000;
      if (Date.now() - session.savedAt > TWO_HOURS) {
        clearSession();
        return;
      }
      // Don't auto-resume a session that already reached success
      if (session.step === 'success') {
        clearSession();
        return;
      }
      // Restore state — resume at 'pay' step (safest, screenshot cannot be persisted)
      setSelectedPack(session.pack);
      setOrderId(session.orderId);
      setPaymentStep('pay');
      setSessionResumed(true);
    } catch (_) { /* corrupt storage — ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (paymentStep !== 'select' && selectedPack) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (window.lenis && currentView !== 'pricing') window.lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (window.lenis && currentView !== 'pricing') window.lenis.start();
    };
  }, [paymentStep, selectedPack, currentView]);

  // ─── Copy Handlers ──────────────────────────────────────────────────────────
  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleCopyOrder = () => {
    navigator.clipboard.writeText(orderId);
    setCopiedOrder(true);
    setTimeout(() => setCopiedOrder(false), 2000);
  };

  // ─── Start a new checkout ─────────────────────────────────────────────────────
  const handlePurchase = (pack) => {
    if (!currentUser) {
      openAuthModal(() => navigateTo('pricing'));
      return;
    }
    // crypto.randomUUID() is only available in secure contexts (HTTPS/localhost).
    // When testing on local network IPs (http://10.x.x.x), we need a fallback.
    const uuid = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).substring(2);
    const generatedOrderId = `order_${uuid}`;

    setSelectedPack(pack);
    setOrderId(generatedOrderId);
    setPaymentStep('pay');
    setTransactionId('');
    setScreenshot(null);
    setScreenshotUrl('');
    setUploadError('');
    setSubmitError('');
    setSessionResumed(false);
    setAgreedToTerms(false);

    persistSession(pack, 'pay', generatedOrderId);
  };

  // ─── Advance to details step ──────────────────────────────────────────────────
  const handleAdvanceToDetails = () => {
    setPaymentStep('details');
    persistSession(selectedPack, 'details', orderId);
  };

  // ─── Cancel checkout ──────────────────────────────────────────────────────────
  const handleCancelCheckout = () => {
    clearSession();
    setPaymentStep('select');
    setSelectedPack(null);
    setSessionResumed(false);
    setAgreedToTerms(false);
  };

  const handleSubmitPayment = () => {
    if (!transactionId.trim() || !screenshot) return;

    // Optimistic UI Update: Instantly proceed to success step
    setPaymentStep('success');
    clearSession();

    // Perform upload and API request in the background
    (async () => {
      try {
        const uploadedUrl = await uploadImage(screenshot, null, 1920, 0.85, 'moment-crafter/payments');
        await submitUpiPayment({
          packId: selectedPack.id,
          orderId: orderId,
          transactionId: transactionId,
          screenshotUrl: uploadedUrl,
        });
      } catch (error) {
        console.error('Background payment submission failed:', error);
      }
    })();
  };

  if (currentView !== 'pricing') return null;


  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      alert(`Coupon "${couponCode.toUpperCase()}" applied! (Feature coming soon)`);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-fuchsia-500/30 w-full relative z-50">
      {/* Background Effects */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.07] z-0"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: '32px 32px' }}
      />
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-5%] left-[-5%] w-[60%] h-[40%] bg-fuchsia-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/5 blur-[120px] rounded-full" />
      </div>

      <main className="w-full max-w-[1600px] mx-auto px-6 md:px-12 pt-[110px] md:pt-[130px] pb-24 relative z-10">
        <header className="mb-12 md:mb-20 text-left relative flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="relative w-full md:max-w-2xl z-10">
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-white relative text-left">
              Pricing<br />
              <span className="text-transparent bg-clip-text bg-linear-to-br from-fuchsia-500 via-pink-400 to-orange-400">Plans.</span>
            </h1>
            <p className="mt-8 text-sm md:text-base text-white/40 w-full md:max-w-xl font-medium leading-relaxed md:leading-loose mx-0 relative text-left">
              Get wishbits to unlock premium cinematic templates, high-quality exports, and exclusive emotional storytelling assets.
            </p>
          </div>

          {/* Rich Clustered Decorative Wishbit Gems */}
          <div className="absolute top-[-50px] right-[-20px] md:relative md:top-auto md:right-auto w-64 h-64 md:w-full md:max-w-[500px] md:h-[300px] pointer-events-none select-none shrink-0 md:mr-20 lg:mr-32">
            <div className="absolute inset-0 scale-[0.55] md:scale-100 origin-top-right md:origin-right">
              {/* Main Cluster */}
              <div className="relative w-full h-full">
                {/* Foreground Gems */}
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [15, 22, 15] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[-10%] right-[10%] md:right-[25%] z-50"
                >
                  <WishbitIcon size={210} className="drop-shadow-[0_0_60px_rgba(217,70,239,0.5)]" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [-12, -8, -12] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute top-[35%] right-[35%] md:right-[42%] z-50"
                >
                  <WishbitIcon size={150} className="drop-shadow-[0_0_40px_rgba(251,146,60,0.5)]" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [35, 45, 35] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute top-[55%] right-[15%] md:right-[22%] z-50"
                >
                  <WishbitIcon size={130} className="drop-shadow-[0_0_30px_rgba(217,70,239,0.4)]" />
                </motion.div>

                {/* Midground Gems */}
                <motion.div
                  animate={{ y: [0, 15, 0], rotate: [-45, -35, -45] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  className="absolute top-[15%] right-[45%] md:right-[55%] z-30 opacity-80"
                >
                  <WishbitIcon size={120} />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [90, 100, 90] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute top-[45%] right-[10%] z-30 opacity-70"
                >
                  <WishbitIcon size={110} />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
                  className="absolute top-[0%] right-[40%] z-30 opacity-90"
                >
                  <WishbitIcon size={90} />
                </motion.div>

                {/* Background Gems */}
                <motion.div
                  animate={{ y: [0, -20, 0], rotate: [60, 75, 60] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                  className="absolute top-[25%] right-[68%] z-10 blur-[2px] opacity-40"
                >
                  <WishbitIcon size={140} />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 25, 0], rotate: [-20, -5, -20] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="absolute top-[60%] right-[55%] z-10 blur-[3px] opacity-30"
                >
                  <WishbitIcon size={100} />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [120, 140, 120] }}
                  transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                  className="absolute top-[10%] right-[15%] z-10 blur-[1px] opacity-50"
                >
                  <WishbitIcon size={115} />
                </motion.div>

                {/* Micro Gems/Accents */}
                <motion.div
                  animate={{ y: [0, 30, 0], rotate: [180, 200, 180] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[75%] right-[40%] z-40 opacity-90"
                >
                  <WishbitIcon size={60} />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -25, 0], rotate: [-90, -70, -90] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="absolute top-[5%] right-[75%] z-20 opacity-40"
                >
                  <WishbitIcon size={70} />
                </motion.div>

                {/* Additional Atmospheric Glows */}
                <div className="absolute top-[20%] right-[30%] w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none" />
                <div className="absolute top-[50%] right-[45%] w-72 h-72 bg-orange-600/10 blur-[110px] rounded-full pointer-events-none" />

                {/* Many Animated Sparkles */}
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.3, 1.4, 0.3],
                      y: [0, -50, 0],
                      x: [0, (i % 2 === 0 ? 15 : -15), 0]
                    }}
                    transition={{
                      duration: 3 + (i % 4),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3
                    }}
                    className="absolute bg-white rounded-full shadow-[0_0_15px_white] pointer-events-none"
                    style={{
                      width: 1 + (i % 3),
                      height: 1 + (i % 3),
                      top: `${10 + (i * 6)}%`,
                      right: `${15 + (i * 5)}%`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
          <div className="lg:col-span-12 space-y-12">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-black text-white">Select Wishbit Pack</h3>
                  <p className="text-white/40 text-sm mt-1">Choose the best plan to power your creativity.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                {packsLoading ? (
                  // Skeleton loader while fetching packs
                  [...Array(6)].map((_, i) => (
                    <div key={i} className="relative p-[1px] rounded-2xl md:rounded-[32px] bg-white/5 animate-pulse">
                      <div className="bg-[#0d0d0d] rounded-[calc(1rem-1px)] md:rounded-[calc(2rem-1px)] p-5 md:p-8 h-44" />
                    </div>
                  ))
                ) : packsError ? (
                  // Error state
                  <div className="col-span-2 lg:col-span-3 flex flex-col items-center gap-3 py-12 text-center">
                    <AlertCircle size={32} className="text-red-400" />
                    <p className="text-sm text-white/40">{packsError}</p>
                    <button
                      onClick={() => { setPacksError(''); setPacksLoading(true); getWishbitPacks().then(r => { setWishbitPacks(r.packs || []); setPacksLoading(false); }).catch(() => { setPacksError('Could not load packs. Please refresh the page.'); setPacksLoading(false); }); }}
                      className="text-xs text-fuchsia-400 hover:text-fuchsia-300 underline transition-colors"
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  wishbitPacks.map((pack) => (
                    <motion.div
                      key={pack.id}
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative p-[1px] rounded-2xl md:rounded-[32px] bg-linear-to-b from-fuchsia-500/40 to-orange-500/40 transition-all group shadow-2xl shadow-black/50 cursor-pointer select-none"
                      onClick={() => handlePurchase(pack)}
                    >
                      <div className="h-full bg-[#0D0D0D] p-3 md:p-8 rounded-[15px] md:rounded-[31px] flex flex-col relative overflow-hidden">
                        {pack.discount && (
                          <div className="absolute top-2 right-2 md:top-4 md:right-4 z-20">
                            <div className="bg-linear-to-r from-orange-500 to-pink-500 text-white text-[8px] md:text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                              {pack.discount}% OFF
                            </div>
                          </div>
                        )}
                        {/* Visual Aura */}
                        <div
                          className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 blur-[40px] md:blur-[60px] rounded-full opacity-10 pointer-events-none"
                          style={{ backgroundColor: '#d946ef' }}
                        />
                        <div className="flex items-center justify-center gap-2 md:gap-6 mb-6 md:mb-10 mt-2 md:mt-4">
                          <span className="text-3xl md:text-7xl font-black text-white tracking-tighter">{pack.amount}</span>
                          <div className="relative scale-75 md:scale-100">
                            <WishbitIcon size={40} className="md:w-[64px] md:h-[64px] drop-shadow-[0_0_20px_rgba(217,70,239,0.3)] relative z-10" />
                            <div className="absolute -top-3 -right-3 rotate-12 opacity-60"><WishbitIcon size={16} /></div>
                            <div className="absolute -bottom-1 -left-3 -rotate-12 opacity-60"><WishbitIcon size={16} /></div>
                          </div>
                        </div>
                        {/* Buy Action Bar */}
                        <div className="mt-auto bg-fuchsia-600 md:bg-white/5 border border-fuchsia-500 md:border-white/10 rounded-xl md:rounded-2xl p-2.5 md:p-4 flex items-center justify-center gap-2 backdrop-blur-md md:group-hover:bg-linear-to-r md:group-hover:from-fuchsia-500 md:group-hover:to-pink-500 transition-all duration-300 shadow-[0_4px_12px_rgba(217,70,239,0.2)] md:shadow-none md:group-hover:shadow-[0_4px_15px_rgba(217,70,239,0.4)]">
                          <span className="text-xs md:text-xs font-black uppercase tracking-wider md:tracking-[0.25em] text-white md:text-white/70 md:group-hover:text-white transition-colors">
                            {pack.real_price && pack.real_price !== pack.price && (
                              <span className="line-through text-white/50 md:group-hover:text-white/70 mr-1 md:mr-1.5">
                                ₹{pack.real_price}
                              </span>
                            )}
                            ₹{pack.price}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

            </div>

            <div className="p-10 rounded-2xl bg-linear-to-br from-white/5 to-transparent border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2 text-center md:text-left">
                <h4 className="text-xl font-black text-white">Have a coupon code?</h4>
                <p className="text-white/40 text-sm">Enter your code to get extra wishbits or discounts.</p>
              </div>
              <div className="flex w-full md:w-auto gap-3">
                <input
                  type="text"
                  placeholder="ENTER CODE"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-hidden focus:border-fuchsia-500/50 transition-colors w-full md:w-64"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-white text-black px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-fuchsia-500 hover:text-white transition-all active:scale-95 whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Checkout step-by-step modal */}
      {createPortal(
        <AnimatePresence>
          {paymentStep !== 'select' && selectedPack && (
            <motion.div
              key="checkout-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCancelCheckout}
              className="fixed inset-0 z-[2000] flex items-center justify-center p-2 sm:p-4 md:p-8 overflow-y-auto overscroll-none bg-black/90 backdrop-blur-md"
            >
              {/* Modal Container — stopPropagation prevents backdrop from firing on modal taps */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg md:max-w-3xl lg:max-w-4xl bg-[#0A0A0A] border border-white/10 rounded-[20px] md:rounded-[32px] overflow-hidden shadow-2xl shadow-black my-auto max-h-[95svh] md:h-auto md:max-h-[85vh] flex flex-col"
              >
                {/* Premium Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.01]">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Checkout</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
                    <span className="text-xs font-black text-white/80">{selectedPack.amount} Wishbits</span>
                    <span className="text-xs font-black text-green-400">₹{selectedPack.price}</span>
                  </div>
                  {!uploading && !submitting && paymentStep !== 'success' && (
                    <button
                      onClick={handleCancelCheckout}
                      className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                {/* Modal content body */}
                <div className="p-3 sm:p-4 md:p-5 flex-1 flex flex-col overflow-y-auto overflow-x-hidden custom-scrollbar">
                  {/* Progress Stepper */}
                  <div className="border-b border-white/5 pb-2 md:pb-4">
                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-wider text-white/45">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${paymentStep === 'pay' ? 'bg-fuchsia-500 text-white' : 'bg-green-500/20 text-green-400 border border-green-500/35'
                          }`}>
                          {paymentStep === 'pay' ? '1' : <Check size={10} />}
                        </span>
                        <span className={paymentStep === 'pay' ? 'text-white' : 'text-white/40'}>Pay</span>
                      </div>
                      <div className="h-[1px] bg-white/10 flex-1 mx-3" />
                      <div className="flex items-center gap-1.5">
                        <span className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[11px] md:text-xs font-bold ${paymentStep === 'details' ? 'bg-fuchsia-500 text-white' :
                            paymentStep === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/35' : 'bg-white/5 text-white/40 border border-white/10'
                          }`}>
                          {paymentStep === 'success' ? <Check size={10} /> : '2'}
                        </span>
                        <span className={paymentStep === 'details' ? 'text-white' : 'text-white/40'}>Details</span>
                      </div>
                      <div className="h-[1px] bg-white/10 flex-1 mx-3" />
                      <div className="flex items-center gap-1.5">
                        <span className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[11px] md:text-xs font-bold ${paymentStep === 'success' ? 'bg-fuchsia-500 text-white' : 'bg-white/5 text-white/40 border border-white/10'
                          }`}>
                          3
                        </span>
                        <span className={paymentStep === 'success' ? 'text-white' : 'text-white/40'}>Status</span>
                      </div>
                    </div>
                  </div>

                  {/* Session Resumed Banner */}
                  {sessionResumed && paymentStep === 'pay' && (
                    <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                      <p className="text-xs text-amber-300/90 font-semibold leading-relaxed">
                        Your previous checkout session has been restored. Your Order ID is still valid — you can continue your payment.
                      </p>
                      <button
                        onClick={handleCancelCheckout}
                        className="text-amber-400/60 hover:text-amber-300 transition-colors shrink-0"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}

                  {/* STEP 1: SCAN AND PAY */}
                  {paymentStep === 'pay' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start flex-1 mt-2 md:mt-4 shrink-0 pb-2 md:pb-4">
                      {/* Left Column - Summary & Alert */}
                      <div className="md:col-span-5 space-y-2 md:space-y-3">
                        {/* Desktop Order Summary (Large) */}
                        <div className="hidden md:block bg-white/[0.02] border border-white/5 rounded-2xl p-4 md:p-5 text-center space-y-3 relative overflow-hidden">
                          <div className="absolute inset-0 bg-radial from-fuchsia-500/10 to-transparent blur-xl pointer-events-none" />
                          <div className="flex justify-center">
                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 border border-fuchsia-500/20">
                              <WishbitIcon size={24} />
                            </div>
                          </div>
                          <div>
                            <h5 className="text-[10px] font-black text-white/40 uppercase tracking-widest">Order Summary</h5>
                            <h4 className="text-2xl md:text-3xl font-black text-white mt-1">{selectedPack.amount} Wishbits</h4>
                            <p className="text-[10px] md:text-xs text-white/30 mt-1">Premium Package</p>
                          </div>
                          <div className="border-t border-white/5 pt-3 md:pt-4 flex justify-between items-center text-xs">
                            <span className="text-white/40 font-bold uppercase">Price</span>
                            <span className="text-base md:text-lg font-black text-green-400">
                              {selectedPack.real_price && selectedPack.real_price !== selectedPack.price && (
                                <span className="line-through text-white/30 mr-2 text-sm font-semibold">₹{selectedPack.real_price}</span>
                              )}
                              ₹{selectedPack.price}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 bg-fuchsia-500/5 border border-fuchsia-500/10 p-2.5 md:p-3 rounded-lg md:rounded-xl">
                          <AlertCircle size={14} className="text-fuchsia-400 shrink-0 mt-0.5" />
                          <p className="text-[10px] md:text-xs text-fuchsia-300/80 leading-relaxed font-semibold">
                            IMPORTANT: Include the Order ID in the payment notes/add-msg field in your UPI app for instant approval.
                          </p>
                        </div>
                      </div>

                      {/* Right Column - QR & Copy info */}
                      <div className="md:col-span-7 space-y-3 md:space-y-4 flex flex-col h-full">
                        <div className="text-left space-y-0.5 md:space-y-1">
                          <h4 className="text-base md:text-xl font-black text-white tracking-tight">Scan & Pay via UPI</h4>
                          <p className="hidden md:block text-xs text-white/40">
                            Scan the QR code using any UPI app (GPay, PhonePe, Paytm, etc.) to pay.
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-center bg-white/[0.01] border border-white/5 p-3 md:p-4 rounded-2xl">
                          <div className="shrink-0 relative p-2 md:p-3 bg-white rounded-xl overflow-hidden shadow-lg shadow-black/80 border border-white/10">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                                `upi://pay?pa=${upiId}&pn=Moment%20Crafter&am=${selectedPack.price}&tr=${orderId}&tn=${orderId}`
                              )}`}
                              alt="Payment QR Code"
                              className="w-24 h-24 md:w-32 md:h-32 select-none pointer-events-none"
                            />
                          </div>

                          <div className="w-full space-y-2 md:space-y-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/40 font-bold uppercase tracking-wider text-sm">UPI ID</span>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-white/80 font-semibold text-sm">{upiId}</span>
                                <button
                                  onClick={handleCopyUpi}
                                  className="text-white/30 hover:text-fuchsia-400 p-1 transition-colors flex items-center gap-1 shrink-0"
                                >
                                  {copiedUpi ? (
                                    <span className="text-[10px] text-green-400 font-bold flex items-center gap-0.5">
                                      <Check size={10} />
                                      Copied
                                    </span>
                                  ) : (
                                    <Copy size={12} />
                                  )}
                                </button>
                              </div>
                            </div>

                            <div className="h-[1px] bg-white/5" />

                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/40 font-bold uppercase tracking-wider">Order ID</span>
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="font-mono text-white/80 font-semibold text-xs truncate max-w-[120px] sm:max-w-[150px]">{orderId}</span>
                                <button
                                  onClick={handleCopyOrder}
                                  className="text-white/30 hover:text-fuchsia-400 p-1 transition-colors flex items-center gap-1 shrink-0"
                                >
                                  {copiedOrder ? (
                                    <span className="text-[10px] text-green-400 font-bold flex items-center gap-0.5">
                                      <Check size={10} />
                                      Copied
                                    </span>
                                  ) : (
                                    <Copy size={12} />
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-auto">
                          <div className="flex items-start gap-2 pt-2 pb-2">
                            <input 
                              type="checkbox" 
                              id="termsConsent" 
                              checked={agreedToTerms}
                              onChange={(e) => setAgreedToTerms(e.target.checked)}
                              className="mt-0.5 md:mt-1 rounded border-white/20 bg-white/5 text-fuchsia-500 focus:ring-fuchsia-500/50 cursor-pointer"
                            />
                            <label htmlFor="termsConsent" className="text-[10px] md:text-xs text-white/50 leading-snug cursor-pointer select-none">
                              I agree to the{' '}
                              <span onClick={(e) => { e.preventDefault(); handleCancelCheckout(); navigateTo('terms'); }} className="text-white/80 hover:text-white underline decoration-white/30 hover:decoration-white transition-colors cursor-pointer">Terms of Service</span>
                              ,{' '}
                              <span onClick={(e) => { e.preventDefault(); handleCancelCheckout(); navigateTo('privacy'); }} className="text-white/80 hover:text-white underline decoration-white/30 hover:decoration-white transition-colors cursor-pointer">Privacy Policy</span>
                              , and{' '}
                              <span onClick={(e) => { e.preventDefault(); handleCancelCheckout(); navigateTo('refund'); }} className="text-white/80 hover:text-white underline decoration-white/30 hover:decoration-white transition-colors cursor-pointer">Refund Policy</span>
                              .
                            </label>
                          </div>

                          <button
                            onClick={handleAdvanceToDetails}
                            disabled={!agreedToTerms}
                            className={`w-full font-black uppercase text-[10px] md:text-xs tracking-widest py-3 md:py-4 rounded-lg md:rounded-2xl transition-all flex items-center justify-center gap-2 ${agreedToTerms ? 'bg-linear-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-600 hover:to-pink-600 text-white shadow-lg shadow-fuchsia-500/20 active:scale-98' : 'bg-white/5 text-white/30 cursor-not-allowed border border-white/10'}`}
                          >
                            I have paid, continue
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: DETAILS SUBMISSION */}
                  {paymentStep === 'details' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start flex-1 mt-3 md:mt-6 shrink-0">
                      {/* Left Column - Summary & Guidelines */}
                      <div className="md:col-span-5 space-y-2 md:space-y-4">
                        {/* Desktop Order Summary */}
                        <div className="hidden md:block bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center space-y-4 relative overflow-hidden">
                          <div className="absolute inset-0 bg-radial from-fuchsia-500/10 to-transparent blur-xl pointer-events-none" />
                          <div className="flex justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 border border-fuchsia-500/20">
                              <WishbitIcon size={32} />
                            </div>
                          </div>
                          <div>
                            <h5 className="text-xs font-black text-white/40 uppercase tracking-widest">Order Summary</h5>
                            <h4 className="text-3xl font-black text-white mt-1">{selectedPack.amount} Wishbits</h4>
                            <p className="text-xs text-white/30 mt-1">Premium Package</p>
                          </div>
                          <div className="border-t border-white/5 pt-4 flex justify-between items-center text-xs">
                            <span className="text-white/40 font-bold uppercase">Price</span>
                            <span className="text-lg font-black text-green-400">₹{selectedPack.price}</span>
                          </div>
                        </div>

                        <div className="bg-white/[0.01] border border-white/5 rounded-lg md:rounded-2xl p-2.5 md:p-4 space-y-1.5 md:space-y-3">
                          <h6 className="text-[10px] md:text-xs font-black uppercase tracking-wider text-white/50">Verification Rules</h6>
                          <ul className="text-[10px] md:text-xs text-white/40 space-y-1 md:space-y-2 list-disc pl-3 md:pl-4 font-semibold leading-relaxed">
                            <li>Enter the exact 12-digit UTR/Reference ID.</li>
                            <li>Upload a clear payment screenshot.</li>
                          </ul>
                        </div>
                      </div>

                      {/* Right Column - Form */}
                      <div className="md:col-span-7 space-y-3 md:space-y-6">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setPaymentStep('pay')}
                            disabled={uploading || submitting}
                            className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                          >
                            <ArrowLeft size={14} className="md:w-4 md:h-4" />
                          </button>
                          <div>
                            <h4 className="text-base md:text-lg font-black text-white tracking-tight">Submit details</h4>
                            <p className="text-[10px] md:text-xs text-white/40 font-bold uppercase tracking-wider">Step 2 of 3</p>
                          </div>
                        </div>

                        <div className="space-y-3 md:space-y-4">
                          {/* Transaction ID input */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-black uppercase tracking-widest text-white/40">
                              UPI Transaction ID / Ref No (12 Digits)
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 618290384712"
                              value={transactionId}
                              onChange={(e) => setTransactionId(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))}
                              disabled={uploading || submitting}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 md:py-3.5 text-xs font-mono tracking-widest text-white placeholder:text-white/20 focus:outline-hidden focus:border-fuchsia-500/50 transition-colors disabled:opacity-50"
                            />
                          </div>

                          {/* Screenshot upload */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-black uppercase tracking-widest text-white/40">
                              Payment Screenshot
                            </label>

                            <div className="relative">
                              <input
                                type="file"
                                accept="image/*"
                                id="screenshot-file"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    setScreenshot(e.target.files[0]);
                                    setUploadError('');
                                  }
                                }}
                                disabled={uploading || submitting}
                                className="hidden"
                              />

                              {screenshot ? (
                                <div className="border border-white/10 rounded-lg md:rounded-xl p-2.5 md:p-4 bg-white/[0.01] flex items-center justify-between gap-4">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/15 overflow-hidden">
                                      <img
                                        src={URL.createObjectURL(screenshot)}
                                        alt="Upload preview"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs md:text-sm font-bold text-white/80 truncate">{screenshot.name}</p>
                                      <p className="text-[10px] md:text-xs font-semibold text-white/30">
                                        {(screenshot.size / 1024 / 1024).toFixed(2)} MB
                                      </p>
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => setScreenshot(null)}
                                    disabled={uploading || submitting}
                                    className="text-white/40 hover:text-red-400 p-1.5 transition-colors disabled:opacity-20"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ) : (
                                <label
                                  htmlFor="screenshot-file"
                                  className="border border-dashed border-white/20 hover:border-fuchsia-500/50 rounded-lg md:rounded-xl p-4 md:p-8 flex flex-col items-center justify-center gap-2 md:gap-3 bg-white/[0.01] cursor-pointer hover:bg-fuchsia-500/[0.02] transition-all"
                                >
                                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                                    <Upload size={16} className="md:w-[18px] md:h-[18px]" />
                                  </div>
                                  <div className="text-center space-y-1">
                                    <p className="text-xs md:text-sm font-bold text-white/80">Click to upload screenshot</p>
                                    <p className="text-[10px] md:text-xs font-semibold text-white/30">Supports JPG, PNG, WEBP (Max 5MB)</p>
                                  </div>
                                </label>
                              )}
                            </div>
                          </div>

                          {/* Errors display */}
                          {(uploadError || submitError) && (
                            <div className="flex items-start gap-2 text-xs bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl">
                              <AlertCircle size={14} className="shrink-0 mt-0.5" />
                              <p className="font-semibold">{uploadError || submitError}</p>
                            </div>
                          )}
                        </div>

                        {/* Submit Action */}
                        <button
                          onClick={handleSubmitPayment}
                          disabled={uploading || submitting || !transactionId || !screenshot}
                          className="w-full bg-linear-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-600 hover:to-pink-600 disabled:from-white/5 disabled:to-white/5 text-white disabled:text-white/20 font-black uppercase text-xs tracking-widest py-3 md:py-4 rounded-lg md:rounded-2xl transition-all shadow-lg shadow-fuchsia-500/20 disabled:shadow-none disabled:cursor-not-allowed active:scale-98 flex items-center justify-center gap-2"
                        >
                          {uploading ? (
                            <>
                              <Loader2 size={14} className="animate-spin" />
                              Uploading...
                            </>
                          ) : submitting ? (
                            <>
                              <Loader2 size={14} className="animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Confirm Payment
                              <ArrowRight size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: SUCCESS CONFIRMATION */}
                  {paymentStep === 'success' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-2 md:py-4 flex-1 mt-4 md:mt-6 shrink-0">
                      {/* Left Column - Success animation */}
                      <div className="md:col-span-5 flex flex-col items-center justify-center space-y-3 md:space-y-4">
                        <div className="relative">
                          <div className="absolute w-20 h-20 md:w-28 md:h-28 rounded-full bg-amber-500/20 blur-xl animate-pulse" />
                          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-amber-500/10 border-2 border-amber-400 flex items-center justify-center text-amber-400 relative z-10 shadow-[0_0_35px_rgba(245,158,11,0.3)]">
                            <Clock size={30} className="stroke-[3] md:w-9 md:h-9" />
                          </div>
                        </div>
                        <p className="text-xs md:text-sm text-amber-400 font-bold uppercase tracking-wider">Verifying Payment</p>
                      </div>

                      {/* Right Column - Status info & actions */}
                      <div className="md:col-span-7 space-y-6">
                        <div className="space-y-2 text-left">
                          <h4 className="text-xl md:text-2xl font-black text-white tracking-tight text-center md:text-left">Verification in Progress</h4>
                          <p className="text-sm text-white/40 leading-relaxed">
                            Your payment details have been received successfully. We will verify your transaction and credit the Wishbits to your account shortly.
                          </p>
                          <p className="text-xs md:text-sm text-white/30 leading-relaxed mt-2">
                            If your Wishbits are not credited within 24 hours, please contact us at <a href="mailto:momentcrafterofficial@gmail.com" className="text-fuchsia-400 font-semibold hover:underline">momentcrafterofficial@gmail.com</a> with your Order ID.
                          </p>
                        </div>

                        {/* Order Info Reference Card */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-2 text-left">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-white/40 font-bold uppercase tracking-wider">Order ID</span>
                            <span className="font-mono text-white/70 font-semibold break-all text-right max-w-[200px] truncate">{orderId}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-white/40 font-bold uppercase tracking-wider">Status</span>
                            <span className="text-amber-500 font-bold flex items-center gap-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                              Pending Verification
                            </span>
                          </div>
                        </div>

                        {/* Done button */}
                        <button
                          onClick={() => {
                            setPaymentStep('select');
                            setSelectedPack(null);
                            sessionStorage.setItem('walletActiveSection', 'history');
                            navigateTo('wallet');
                          }}
                          className="w-full bg-white hover:bg-white/90 text-black font-black uppercase text-xs tracking-widest py-4 rounded-2xl transition-all active:scale-98"
                        >
                          Go to Wallet
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <Footer />
    </div>
  );
}
