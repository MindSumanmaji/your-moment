import { useContext, useEffect, useRef, useState } from 'react'
import { ViewContext } from '../../context/NavContext'
import { useAuth } from '../../context/AuthContext'
import WishbitIcon from '../../components/icons/WishbitIcon'
import CheckoutModal from '../../components/ui/CheckoutModal'
import { useWallet } from '../../context/WalletContext'
import { templateYoutubeUrls, templates } from '../../data/templates'
import './template-preview.css'
import { useParams } from 'react-router-dom'

const getYoutubeEmbedUrl = (urlOrId) => {
    if (!urlOrId) return "";
    let videoId = "";
    
    // Check if it's a full URL containing embed format
    if (urlOrId.includes("/embed/")) {
        const parts = urlOrId.split("/embed/");
        if (parts.length > 1) {
            videoId = parts[1].split(/[?#]/)[0];
        }
    }
    
    // If not extracted yet, try matching standard watch/short URLs using regex
    if (!videoId) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = urlOrId.match(regExp);
        if (match && match[2].length === 11) {
            videoId = match[2];
        } else {
            videoId = urlOrId; // fallback to assuming it's a raw ID
        }
    }
    
    // Fallback logic
    if (!videoId || videoId.length !== 11) {
        return urlOrId;
    }
    
    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&enablejsapi=1`;
};

export default function TemplatePreview() {
    const { templateId } = useParams()
    const [currentView, navigateTo, selectedTemplate, setSelectedTemplate, templateCustomization] = useContext(ViewContext)
    const { currentUser, openAuthModal, favorites, handleToggleFavorite } = useAuth()
    const containerRef = useRef(null)
    const cardRef = useRef(null)
    const contentRef = useRef(null)
    const actionsRef = useRef(null)
    const iframeContainerRef = useRef(null)
    const iframeRef = useRef(null) // Added to target iframe directly for postMessage
    const [iframeScale, setIframeScale] = useState(1)
    const [deviceView, setDeviceView] = useState('desktop')
    const [isTogglingFavorite, setIsTogglingFavorite] = useState(false)
    const [isMobileFullPreview, setIsMobileFullPreview] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)
    const [iframeLoading, setIframeLoading] = useState(true)
    const { balance, unlockedTemplates, templatePrices, unlock, loading: walletLoading } = useWallet()

    const activeTemplate = selectedTemplate || templates.find(t => t.id === templateId)

    // Sync selectedTemplate to context if it was loaded directly from url parameter
    useEffect(() => {
        if (!selectedTemplate && activeTemplate && setSelectedTemplate) {
            setSelectedTemplate(activeTemplate)
        }
    }, [selectedTemplate, activeTemplate, setSelectedTemplate])

    // Reset loader on template change, view change or manual refresh
    useEffect(() => {
        setIframeLoading(true)
    }, [activeTemplate, deviceView, refreshKey])

    useEffect(() => {
        if (activeTemplate) {
            document.title = `Preview ${activeTemplate.title} - Moment Crafter`
        } else {
            document.title = 'Preview Wish - Moment Crafter'
        }
    }, [activeTemplate])

    const price = templatePrices[activeTemplate?.id] ?? null
    const isPriceLoading = walletLoading || price === null
    const isUnlockedGlobal = unlockedTemplates?.includes(activeTemplate?.id)
    const [isUnlocking, setIsUnlocking] = useState(false)
    const [checkoutTarget, setCheckoutTarget] = useState(null)

    const handleGlobalUnlock = () => {
        if (!currentUser) {
            openAuthModal()
            return
        }
        if (isPriceLoading) return
        setCheckoutTarget({
            ...activeTemplate,
            price: price
        })
    }

    const handleConfirmUnlock = async () => {
        if (!checkoutTarget) return
        setIsUnlocking(true)
        try {
            await unlock(checkoutTarget.id)
            setCheckoutTarget(null)
        } catch (err) {
            console.error("Unlock failed in TemplatePreview:", err)
        } finally {
            setIsUnlocking(false)
        }
    }

    const isFavorite = favorites?.includes(activeTemplate?.id)

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1)
    }

    // Lock body scroll on desktop when preview is active
    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => { document.body.style.overflow = '' }
    }, [])

    // Handle initial resize scaling
    useEffect(() => {
        if (!iframeContainerRef.current || currentView !== 'preview') return;

        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                // Determine base dimensions based on current view mode
                let baseWidth = 1280;
                let baseHeight = 720;

                if (isMobileFullPreview) {
                    baseWidth = 393;
                    baseHeight = 852;
                } else {
                    if (deviceView === 'tablet') { baseWidth = 768; baseHeight = 1024; }
                    if (deviceView === 'mobile') { baseWidth = 393; baseHeight = 852; }
                }

                const scaleX = entry.contentRect.width / baseWidth;
                const scaleY = entry.contentRect.height / baseHeight;

                // Use the minimum scale to ensure it fits both width and height (no scrolling)
                let scale = Math.min(scaleX, scaleY);

                // Prevent over-scaling (zooming) on desktop when not in fullscreen
                if (deviceView === 'desktop' && !isMobileFullPreview) {
                    scale = Math.min(scale, 1);
                }

                // Round to 4 decimal places to avoid subpixel fractional rendering seams in Chrome
                setIframeScale(Math.round(scale * 10000) / 10000);
            }
        });

        observer.observe(iframeContainerRef.current);
        return () => observer.disconnect();
    }, [currentView, activeTemplate, deviceView, isMobileFullPreview]);


    if (currentView !== 'preview' || !activeTemplate) return null

    // --- LivePreviewer-style inline frame sizing ---
    const getFrameStyle = () => {
        const base = {
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        }

        if (isMobileFullPreview) {
            return {
                ...base,
                width: '100%',
                height: '100%',
                aspectRatio: '9/16',
                borderRadius: '0',
                border: 'none',
                padding: '0',
                background: '#000',
                backdropFilter: 'none',
                boxShadow: 'none'
            }
        }

        switch (deviceView) {
            case 'tablet':
            case 'mobile':
                return { ...base, width: 'max-content', height: 'auto' }
            case 'desktop':
            default:
                return { ...base, width: '100%', maxWidth: '920px', height: 'auto' }
        }
    }

    const getIframeDimensions = () => {
        if (isMobileFullPreview) {
            return { width: 393, height: 852 }
        }
        switch (deviceView) {
            case 'tablet': return { width: 768, height: 1024 }
            case 'mobile': return { width: 393, height: 852 }
            default: return { width: 1280, height: 720 }
        }
    }

    const getContentAspectStyle = () => {
        const base = {
            position: 'relative',
            borderRadius: isMobileFullPreview ? '0' : '16px',
            clipPath: isMobileFullPreview ? 'none' : 'inset(0px round 16px)',
            overflow: 'hidden',
            background: 'transparent',
            transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
        }

        if (isMobileFullPreview) {
            return {
                ...base,
                width: '100%',
                height: '100%',
                maxWidth: 'none',
                maxHeight: 'none',
                aspectRatio: '9/16',
                margin: '0',
                borderRadius: '0'
            }
        }

        switch (deviceView) {
            case 'tablet':
                return { ...base, height: '80vh', aspectRatio: '768/1024' }
            case 'mobile':
                return { ...base, height: '80vh', aspectRatio: '390/844' }
            case 'desktop':
            default:
                return { ...base, width: '100%', aspectRatio: '16/9' }
        }
    }


    const handleCustomize = () => {
        if (!currentUser) {
            openAuthModal(() => navigateTo(`/editor/new/${activeTemplate.id}`))
            return
        }
        navigateTo(`/editor/new/${activeTemplate.id}`)
    }

    const handleBack = () => {
        navigateTo('gallery')
    }

    const onToggleFavorite = async () => {
        setIsTogglingFavorite(true)
        await handleToggleFavorite(activeTemplate.id)
        setIsTogglingFavorite(false)
    }

    return (
        <div ref={containerRef} className={`tp-showcase-container view-${deviceView} ${isMobileFullPreview ? 'tp-mobile-fullscreen' : ''}`}>
            {/* Premium Animated Background */}
            <div className="tp-bg-gradient" />
            <div className="tp-bg-glow" />

            {/* Top Navigation */}
            <nav className="w-full h-12 flex items-center px-6 md:px-12 border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-100">
                <div className="w-full flex items-center justify-between">
                    <button
                        className="group flex items-center gap-3 text-white/40 hover:text-white transition-colors"
                        onClick={handleBack}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:-translate-x-1 transition-transform">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Gallery</span>
                    </button>
                </div>
            </nav>

            <main className="tp-content-main">
                {/* Left Column: Description & Actions */}
                <div className="tp-left-column">
                    {/* Tier 2: Description & Message (Side by Side) */}
                    <div ref={contentRef} className="tp-info-section">
                        <div className="tp-info-row">
                            <div className="tp-description-points">
                                {(activeTemplate.features || [
                                    { emoji: "✨", text: "Premium layout, perfect for memories" },
                                    { emoji: "🔒", text: "Secure, ad-free and private viewing" }
                                ]).map((feature, idx) => (
                                    <div key={idx} className="tp-trust-point">
                                        <span className="tp-emoji">{feature.emoji}</span> {feature.text}
                                    </div>
                                ))}
                            </div>

                            <div className="tp-touch-card-mini">
                                <div className="tp-touch-thumb-mini">
                                    <img src={activeTemplate.img} alt={activeTemplate.title} />
                                </div>
                                <div className="tp-touch-info-mini">
                                    <strong>{activeTemplate.title}</strong>
                                    <span>
                                        {activeTemplate.category?.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase())}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tier 3: Action Buttons */}
                    <div ref={actionsRef} className="tp-actions-pills">
                        <button
                            className="tp-pill-btn tp-pill-secondary"
                            onClick={onToggleFavorite}
                            disabled={isTogglingFavorite}
                        >
                            <span className="flex items-center gap-2">
                                {isFavorite ? (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" className="text-pink-500">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                        Remove from favorite
                                    </>
                                ) : (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                        Add to favorite
                                    </>
                                )}
                            </span>
                        </button>
                        <button
                            className="tp-pill-btn tp-pill-primary"
                            onClick={handleCustomize}
                            disabled={isUnlocking || isPriceLoading}
                        >
                            <span>
                                {isPriceLoading ? 'Loading...' : 'Customize'}
                            </span>
                            <div className="tp-pill-arrow">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </div>
                        </button>
                    </div>
                </div>

                <div className="tp-right-column">
                    <div ref={cardRef} className="tp-card-wrapper" style={getFrameStyle()}>
                        <div
                            ref={iframeContainerRef}
                            style={getContentAspectStyle()}
                        >
                            {(() => {
                                const { width: iWidth, height: iHeight } = getIframeDimensions();
                                const youtubeUrl = templateYoutubeUrls[activeTemplate.id];
                                const iframeSrc = getYoutubeEmbedUrl(youtubeUrl) || activeTemplate.url;
                                const isYoutube = !!youtubeUrl;
                                return (
                                    <>
                                        {iframeLoading && (
                                            <div className="tp-preview-skeleton" />
                                        )}
                                        <iframe
                                            key={refreshKey}
                                            ref={iframeRef}
                                            src={iframeSrc}
                                            title="Template Preview"
                                            className="tp-preview-iframe"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                            onLoad={() => setIframeLoading(false)}
                                            style={{
                                                position: 'absolute',
                                                top: (isMobileFullPreview || !isYoutube) ? 0 : '-1%',
                                                left: (isMobileFullPreview || !isYoutube) ? 0 : '-1%',
                                                width: isMobileFullPreview ? '100%' : isYoutube ? '102%' : `${iWidth}px`,
                                                height: isMobileFullPreview ? '100%' : isYoutube ? '102%' : `${iHeight}px`,
                                                transform: (isMobileFullPreview || isYoutube) ? 'none' : `scale(${iframeScale}) translateZ(0)`,
                                                transformOrigin: 'top left',
                                                border: 'none',
                                                display: 'block',
                                                pointerEvents: 'auto',
                                                background: 'transparent',
                                            }}
                                        />
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            </main>

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={!!checkoutTarget}
                onClose={() => setCheckoutTarget(null)}
                template={checkoutTarget}
                userBalance={balance}
                isProcessing={isUnlocking}
                onConfirm={handleConfirmUnlock}
                onBuyWishbits={() => navigateTo('pricing')}
            />
        </div>
    )
}
