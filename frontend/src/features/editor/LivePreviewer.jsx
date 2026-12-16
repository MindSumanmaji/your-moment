import { useState, useRef, useEffect, useContext, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ViewContext } from '../../context/NavContext'
import { useAuth } from '../../context/AuthContext'
import { Check, Share2, Edit3, RotateCcw, PlayCircle } from 'lucide-react'
import { saveMoment, updateMoment } from '../../services/api'
import { uploadImage, base64ToFile, getFirebaseToken } from '../../services/cloudinary'
import { getIntroById } from '../../data/intros'
import { getFontThemeVariables } from '../../data/fontThemes'

export default function LivePreviewer({ template, customization, refreshKey, introId, senderName, isMobileFullPreview, setIsMobileFullPreview, deviceView, activeField, isMuted, isEditorModeActive = true, isSidebarCollapsed, setIsSidebarCollapsed, onShare, saveStatus }) {
    const [, navigateTo, , , , , , , setSharedMomentId, editingMomentId, setEditingMomentId] = useContext(ViewContext)
    const iframeContainerRef = useRef(null)
    const [iframeScale, setIframeScale] = useState(1)
    const frameRef = useRef(null)
    const [internalRefreshKey, setInternalRefreshKey] = useState(0)
    const [isReadyToRender, setIsReadyToRender] = useState(false)

    // Delayed preview mount on template/refresh transitions
    useEffect(() => {
        setIsReadyToRender(false)
        const timer = setTimeout(() => {
            setIsReadyToRender(true)
        }, 600)
        return () => clearTimeout(timer)
    }, [template?.id, refreshKey])

    // Send mute toggle to iframe
    useEffect(() => {
        const iframe = frameRef.current
        if (iframe?.contentWindow) {
            iframe.contentWindow.postMessage({ type: 'toggleMute', isMuted }, '*')
        }
    }, [isMuted, internalRefreshKey])

    // Intro Playback State
    const [showIntro, setShowIntro] = useState(false)
    const introConfig = useMemo(() => introId ? getIntroById(introId) : null, [introId])

    // Generate shareable URL
    const getMomentUrl = () => {
        const domain = typeof window !== 'undefined' ? window.location.origin : 'momentcrafter.app'
        if (editingMomentId) {
            return `${domain}/w/${editingMomentId}`
        }
        return `${domain}/w/moment`
    }

    // Always keep a ref to the latest customization so iframe load handlers
    // don't get trapped in a stale closure
    const customizationRef = useRef(customization)
    useEffect(() => {
        customizationRef.current = customization
    }, [customization])

    const activeFieldRef = useRef(activeField)
    useEffect(() => {
        activeFieldRef.current = activeField
    }, [activeField])

    // Send active field information to the iframe
    useEffect(() => {
        const iframe = frameRef.current
        if (activeField && iframe?.contentWindow) {
            iframe.contentWindow.postMessage({
                type: 'activeField',
                stateKey: activeField.stateKey,
                index: activeField.index,
                isFocus: activeField.isFocus
            }, '*')
        }
    }, [activeField, template, internalRefreshKey, showIntro])

    const syncCustomization = (data) => {
        const iframe = frameRef.current
        if (iframe?.contentWindow) {
            // Send the explicit data or the current customization prop
            iframe.contentWindow.postMessage({ 
                type: 'customize', 
                isEditorMode: isEditorModeActive,
                ...(data ?? customization) 
            }, '*')
        }
    }

    // Only sync/reload on template change or explicit refresh
    useEffect(() => {
        if (!showIntro) syncCustomization(customization)
    }, [template, refreshKey, internalRefreshKey, showIntro, customization, isEditorModeActive])

    // Play intro when a new intro is selected
    useEffect(() => {
        if (introConfig) {
            setShowIntro(true)
        }
    }, [introId])

    const checkIsFirstStepField = (activeField, template) => {
        if (!activeField || !activeField.stateKey) return true;
        if (!template) return false;
        
        if (template.steps && template.steps.length > 0) {
            const firstStepFields = template.steps[0].fields || [];
            return firstStepFields.includes(activeField.stateKey) || 
                   activeField.stateKey === 'selectedFontSet' || 
                   activeField.stateKey === 'general';
        } else if (template.schema && template.schema.length > 0) {
            return template.schema[0].stateKey === activeField.stateKey || 
                   activeField.stateKey === 'selectedFontSet' || 
                   activeField.stateKey === 'general';
        } else {
            return activeField.stateKey === 'selectedFontSet' || 
                   activeField.stateKey === 'recipientName' || 
                   activeField.stateKey === 'general';
        }
    };

    // Stop intro if user navigates to a later step
    useEffect(() => {
        if (activeField && template) {
            const isFirstStepField = checkIsFirstStepField(activeField, template);
            
            if (!isFirstStepField) {
                setShowIntro(false);
            }
        }
    }, [activeField, template])

    const handleManualRefresh = () => {
        setInternalRefreshKey(prev => prev + 1)
        const isFirstStepField = checkIsFirstStepField(activeField, template);
        if (introConfig && isFirstStepField) setShowIntro(true)
    }

    // Link global refresh button (from header) to local refresh logic
    useEffect(() => {
        if (refreshKey > 0) {
            handleManualRefresh()
        }
    }, [refreshKey])

    useEffect(() => {
        const handleMessage = (e) => {
            if (e.data?.type === 'TEMPLATE_MOUNTED') {
                console.log("[LivePreviewer] Template mounted handshake received, sending initial state.");
                syncCustomization(customizationRef.current)
                const iframe = frameRef.current
                if (activeFieldRef.current && iframe?.contentWindow) {
                    iframe.contentWindow.postMessage({
                        type: 'activeField',
                        stateKey: activeFieldRef.current.stateKey,
                        index: activeFieldRef.current.index,
                        isFocus: activeFieldRef.current.isFocus
                    }, '*')
                }
                if (iframe?.contentWindow) {
                    iframe.contentWindow.postMessage({
                        type: 'toggleMute',
                        isMuted: isMutedRef.current
                    }, '*')
                }
            }
        }
        window.addEventListener('message', handleMessage)
        return () => window.removeEventListener('message', handleMessage)
    }, [])


    useEffect(() => {
        if (!iframeContainerRef.current) return;

        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                let baseWidth = 1280;
                if (deviceView === 'tablet') baseWidth = 768;
                if (deviceView === 'mobile') baseWidth = 393;
                setIframeScale(entry.contentRect.width / baseWidth);
            }
        });

        observer.observe(iframeContainerRef.current);
        return () => observer.disconnect();
    }, [deviceView]);

    const isMutedRef = useRef(isMuted)
    useEffect(() => {
        isMutedRef.current = isMuted
    }, [isMuted])

    const handleLoad = (e) => {
        const iframe = e.target
        let count = 0
        const interval = setInterval(() => {
            syncCustomization(customizationRef.current)
            if (activeFieldRef.current && iframe?.contentWindow) {
                iframe.contentWindow.postMessage({
                    type: 'activeField',
                    stateKey: activeFieldRef.current.stateKey,
                    index: activeFieldRef.current.index,
                    isFocus: activeFieldRef.current.isFocus
                }, '*')
            }
            if (iframe?.contentWindow) {
                iframe.contentWindow.postMessage({
                    type: 'toggleMute',
                    isMuted: isMutedRef.current
                }, '*')
            }
            count++
            if (count > 5) clearInterval(interval)
        }, 200)
    }

    const getFrameStyle = () => {
        const base = {
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.08)',
            overflow: 'hidden',
            background: '#000',
            transition: 'max-width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }
        if (isMobileFullPreview) {
            return { ...base, height: '100%', width: '100%', aspectRatio: '9/16', borderRadius: '0' }
        }
        switch (deviceView) {
            case 'tablet':
                return { ...base, height: '85%', aspectRatio: '768/1024', borderRadius: '24px' }
            case 'mobile':
                return {
                    ...base, height: '90%', aspectRatio: '390/844', borderRadius: '24px'
                }
            case 'desktop':
            default:
                return { 
                    ...base, 
                    width: '90%', 
                    maxWidth: isSidebarCollapsed ? '1000px' : '950px', 
                    borderRadius: '16px'
                }
        }
    }

    const getContentAspectStyle = () => {
        if (isMobileFullPreview) {
            return { flex: 1, width: '100%', position: 'relative' }
        }
        return { flex: deviceView === 'desktop' ? 'none' : 1, width: '100%', position: 'relative', aspectRatio: deviceView === 'desktop' ? '16/9' : undefined }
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

    // Build the correct iframe src
    const getIframeSrc = () => {
        if (!template) return ''
        if (template.id === 'heartfelt-remembrance' || template.id === 'birthday-mosaic' || template.id === 'pearl-glow-birthday' || template.id === 'imperial-friendship' || template.id === 'chic-compliment' || template.id === 'missing-motif' || template.id === 'charming-proposal' || template.id === 'cherry-blossom-proposal' || template.id === 'happy-new-year' || template.id === 'royal-wedding-invite') {
            return template.url // These templates use postMessage, hash is unnecessary and might cause flicker
        }
        return `${template.url}#${activeField?.stateKey || ''}`
    }

    // Compute a step key that forces a full iframe reload when the user navigates
    // to a different step (activeField.stateKey matches a step field id and isFocus=false).
    // Field focus/blur uses the schema stateKey (e.g. 'images') which is NOT in
    // step.fields (which stores ids like 'looks_photos'), so those events do NOT
    // change this key and therefore do NOT cause an unnecessary reload.
    const activeStepKey = (() => {
        if (template?.id === 'heartfelt-remembrance' || template?.id === 'birthday-mosaic' || template?.id === 'pearl-glow-birthday' || template?.id === 'imperial-friendship' || template?.id === 'chic-compliment' || template?.id === 'missing-motif' || template?.id === 'charming-proposal' || template?.id === 'cherry-blossom-proposal' || template?.id === 'happy-new-year' || template?.id === 'royal-wedding-invite') return '' // Prevent forced iframe reload, let them handle scene transitions via postMessage
        if (!activeField?.stateKey || activeField?.isFocus) return ''
        if (!template?.steps) return ''
        const inSteps = template.steps.some(s => s.fields?.includes(activeField.stateKey))
        return inSteps ? activeField.stateKey : ''
    })()

    const { width: iWidth, height: iHeight } = getIframeDimensions()

    const IntroComp = introConfig?.component;

    return (
        <div className="editor-preview-area flex-1 w-full relative pt-0 md:pt-20 transition-all duration-500 flex justify-center items-start md:items-center">



            <div className="preview-device-frame" style={getFrameStyle()}>


                <div className="browser-content bg-black relative overflow-hidden flex-1" ref={iframeContainerRef} style={getContentAspectStyle()}>
                    {!isReadyToRender ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0e12] text-white/40 gap-4 z-50">
                            {/* Frosted loading spinner */}
                            <svg className="animate-spin h-8 w-8 text-[#ff3d6a]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/50 select-none animate-pulse">Loading Studio Preview...</span>
                        </div>
                    ) : showIntro && IntroComp ? (
                        <div 
                            className="absolute inset-0 z-50 bg-black"
                            style={{
                                ...(isMobileFullPreview ? { width: '100%', height: '100%' } : {
                                    width: `${iWidth}px`,
                                    height: `${iHeight}px`,
                                    transform: `scale(${iframeScale})`,
                                    transformOrigin: 'top left'
                                }),
                                ...getFontThemeVariables(template?.id, customization?.selectedFontSet)
                            }}
                        >
                            <IntroComp
                                key={`${refreshKey}-${internalRefreshKey}`}
                                senderName={senderName || "Your Name"}
                                onFinish={() => setShowIntro(false)}
                            />
                        </div>
                    ) : template ? (
                        <iframe
                            key={`${refreshKey}-${internalRefreshKey}-${customization?.selectedFontSet || ''}-${activeStepKey}`}
                            ref={frameRef}
                            src={getIframeSrc()}
                            onLoad={handleLoad}
                            title="Preview"
                            className="bg-black border-0 absolute top-0 left-0"
                            style={isMobileFullPreview ? { width: '100%', height: '100%' } : {
                                width: `${iWidth}px`,
                                height: `${iHeight}px`,
                                transform: `scale(${iframeScale})`,
                                transformOrigin: 'top left'
                            }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/20 font-mono italic">Select a template...</div>
                    )}
                </div>
            </div>

            {/* Mobile floating buttons */}
            {isMobileFullPreview && (
                <motion.div 
                    drag
                    dragMomentum={false}
                    className="fixed bottom-6 right-6 z-[150] flex flex-col gap-4 md:hidden"
                >
                    {onShare && (saveStatus === 'saved' || saveStatus === 'sharing') && (
                        <button
                            onClick={onShare}
                            disabled={saveStatus !== 'saved' && saveStatus !== 'sharing'}
                            className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(255,255,255,0.2)] transition-transform active:scale-95 tp-pulse-white ${saveStatus === 'sharing' ? 'bg-pink-500' : 'bg-green-500'}`}
                            title="Share Moment"
                        >
                            {saveStatus === 'sharing' ? (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                            ) : (
                                <Share2 className="w-6 h-6" />
                            )}
                        </button>
                    )}

                    <button 
                        onClick={() => {
                            setIsMobileFullPreview(false);
                            if (setIsSidebarCollapsed) setIsSidebarCollapsed(false);
                        }}
                        className="w-14 h-14 bg-pink-500 rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(236,72,153,0.5)] transition-transform active:scale-95"
                        title="Back to Editor"
                    >
                        <Edit3 className="w-6 h-6" />
                    </button>
                </motion.div>
            )}
        </div>
    )
}
