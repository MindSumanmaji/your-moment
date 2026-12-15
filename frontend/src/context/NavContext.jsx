import { createContext, useState, useRef, useCallback, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { auth } from '../config/firebase'

export const NavbarContext = createContext(null)
export const NavbarColorContext = createContext(null)
export const ViewContext = createContext(null)

const SAFE_VIEWS_TO_RESTORE = ['landing', 'categories', 'gallery', 'moments', 'about', 'share', 'settings', 'copyright', 'preview', 'wallet', 'refer', 'terms', 'privacy', 'refund', 'contact', 'helpcenter', 'pricing', 'sign-in', 'sign-up', 'reset-password', 'verify-email']

const VIEW_PATH_MAP = {
    landing: '/',
    categories: '/categories',
    gallery: '/gallery',
    preview: '/preview',
    editor: '/editor',
    share: '/share',
    moments: '/moments',
    settings: '/settings',
    wallet: '/wallet',
    refer: '/refer',
    about: '/about',
    copyright: '/copyright',
    terms: '/terms',
    privacy: '/privacy',
    refund: '/refund',
    contact: '/contact',
    helpcenter: '/helpcenter',
    pricing: '/pricing',
    'sign-in': '/sign-in',
    'sign-up': '/sign-up',
    'verify-email': '/verify-email',
    'reset-password': '/reset-password',
}

const PATH_VIEW_MAP = Object.fromEntries(
    Object.entries(VIEW_PATH_MAP).map(([view, path]) => [path, view])
)

const getViewFromPath = (path) => {
    if (path.startsWith('/w/')) return 'share'
    if (path.startsWith('/preview')) return 'preview'
    if (path.startsWith('/editor')) return 'editor'
    if (path.startsWith('/gallery')) return 'gallery'
    return PATH_VIEW_MAP[path] || 'landing'
}

const VIEW_TITLE_MAP = {
    landing: 'Moment Crafter - Create Interactive Wishes',
    categories: 'Browse Categories - Moment Crafter',
    gallery: 'Gallery - Moment Crafter',
    preview: 'Preview Wish - Moment Crafter',
    editor: 'Design Wish - Moment Crafter',
    share: 'Share Wish - Moment Crafter',
    moments: 'My Moments - Moment Crafter',
    settings: 'Settings - Moment Crafter',
    wallet: 'Wallet - Moment Crafter',
    refer: 'Refer & Earn - Moment Crafter',
    about: 'About Us - Moment Crafter',
    copyright: 'Copyright Policy - Moment Crafter',
    terms: 'Terms of Service - Moment Crafter',
    privacy: 'Privacy Policy - Moment Crafter',
    refund: 'Refund Policy - Moment Crafter',
    contact: 'Contact Us - Moment Crafter',
    helpcenter: 'Help Center & FAQs - Moment Crafter',
    pricing: 'Pricing - Moment Crafter',
    'sign-in': 'Sign In | Moment Crafter',
    'sign-up': 'Sign Up | Moment Crafter',
    'verify-email': 'Verify Email | Moment Crafter',
    'reset-password': 'Reset Password | Moment Crafter',
}

const getInitialView = () => {
    if (typeof window === 'undefined') return 'landing'
    const path = window.location.pathname
    return getViewFromPath(path)
}

const getInitialSharedMomentId = () => {
    return sessionStorage.getItem('sharedMomentId') || null
}

const getInitialSelectedTemplate = () => {
    const saved = sessionStorage.getItem('selectedTemplate')
    try {
        return saved ? JSON.parse(saved) : null
    } catch {
        return null
    }
}

const getInitialTemplateCustomization = () => {
    const saved = sessionStorage.getItem('templateCustomization')
    try {
        return saved ? JSON.parse(saved) : {}
    } catch {
        return {}
    }
}

const getInitialEditingMomentId = () => {
    return sessionStorage.getItem('editingMomentId') || null
}

const getInitialSelectedIntroId = () => {
    return sessionStorage.getItem('selectedIntroId') || 'bubble-burst-2.0'
}

export const NavProvider = ({ children }) => {
    const [navOpen, setNavOpen] = useState(false)
    const [navColor, setNavColor] = useState('white')
    const [currentView, setCurrentView] = useState(getInitialView()) 
    const [selectedTemplate, setSelectedTemplate] = useState(getInitialSelectedTemplate())
    const [templateCustomization, setTemplateCustomization] = useState(getInitialTemplateCustomization())
    const [sharedMomentId, setSharedMomentId] = useState(getInitialSharedMomentId())
    const [editingMomentId, setEditingMomentId] = useState(getInitialEditingMomentId())
    const [selectedIntroId, setSelectedIntroId] = useState(getInitialSelectedIntroId())

    const navigate = useNavigate()
    const location = useLocation()

    // Reset selectedIntroId when starting a new moment
    useEffect(() => {
        if (editingMomentId === null) {
            setSelectedIntroId('bubble-burst-2.0');
        }
    }, [editingMomentId])

    const { currentUser, openAuthModal, loading } = useAuth()
    const PROTECTED_VIEWS = ['editor', 'moments', 'settings', 'share', 'wallet', 'refer']

    // Ref that App.jsx will attach SvgTransition to
    const transitionRef = useRef(null)
    const isTransitioning = useRef(false)

    // Sync currentView state with router path changes
    useEffect(() => {
        const path = location.pathname
        const matchedView = getViewFromPath(path)
        if (currentView !== matchedView) {
            setCurrentView(matchedView)
        }
    }, [location.pathname])

    useEffect(() => {
        const isAuth = auth.currentUser && auth.currentUser.emailVerified
        
        // 1. Kick out unauthenticated users from protected views
        if (PROTECTED_VIEWS.includes(currentView) && !isAuth && !loading) {
            navigate('/', { replace: true })
            openAuthModal()
        }
    }, [currentUser, currentView, loading, navigate])

    // Save safe views to sessionStorage whenever they change
    useEffect(() => {
        if (SAFE_VIEWS_TO_RESTORE.includes(currentView) || currentView === 'editor') {
            sessionStorage.setItem('currentView', currentView)
        }
    }, [currentView])

    // Update dynamic browser tab title on view changes
    useEffect(() => {
        if (['gallery', 'preview', 'editor'].includes(currentView)) return
        const title = VIEW_TITLE_MAP[currentView] || 'Moment Crafter'
        document.title = title
    }, [currentView])

    useEffect(() => {
        if (sharedMomentId) {
            sessionStorage.setItem('sharedMomentId', sharedMomentId)
        } else {
            sessionStorage.removeItem('sharedMomentId')
        }
    }, [sharedMomentId])

    useEffect(() => {
        if (selectedTemplate) {
            sessionStorage.setItem('selectedTemplate', JSON.stringify(selectedTemplate))
        } else {
            sessionStorage.removeItem('selectedTemplate')
        }
    }, [selectedTemplate])

    useEffect(() => {
        if (templateCustomization && Object.keys(templateCustomization).length > 0) {
            sessionStorage.setItem('templateCustomization', JSON.stringify(templateCustomization))
        } else {
            sessionStorage.removeItem('templateCustomization')
        }
    }, [templateCustomization])

    useEffect(() => {
        if (editingMomentId) {
            sessionStorage.setItem('editingMomentId', editingMomentId)
        } else {
            sessionStorage.removeItem('editingMomentId')
        }
    }, [editingMomentId])

    useEffect(() => {
        if (selectedIntroId) {
            sessionStorage.setItem('selectedIntroId', selectedIntroId)
        } else {
            sessionStorage.removeItem('selectedIntroId')
        }
    }, [selectedIntroId])

    // Transition-aware navigation — plays SVG transition then navigates path at midpoint
    const navigateTo = useCallback((nextView) => {
        const targetPath = VIEW_PATH_MAP[nextView] || nextView
        const isAuth = auth.currentUser && auth.currentUser.emailVerified
        const matchedView = getViewFromPath(targetPath)

        if (PROTECTED_VIEWS.includes(matchedView) && !isAuth && !loading) {
            navigate('/', { replace: true })
            openAuthModal()
            return
        }

        // If already transitioning or same path, just navigate directly
        if (isTransitioning.current || targetPath === location.pathname) {
            window.isProgrammaticNav = true
            navigate(targetPath)
            setTimeout(() => { window.isProgrammaticNav = false }, 100)
            return
        }

        const transition = transitionRef.current

        if (!transition) {
            window.isProgrammaticNav = true
            navigate(targetPath)
            setTimeout(() => { window.isProgrammaticNav = false }, 100)
            return
        }

        isTransitioning.current = true

        if (currentView === 'landing' && matchedView !== 'landing') {
            window.releaseLandingScrollLocks?.()
        }

        // playPromise resolves at the midpoint of the SVG animation
        transition.play(matchedView).then(() => {
            if (currentView === 'landing' && matchedView !== 'landing') {
                window.releaseLandingScrollLocks?.()
            }
            if (window.lenis) {
                window.lenis.start()
                window.lenis.scrollTo(0, { immediate: true, force: true })
            } else {
                window.scrollTo(0, 0)
            }
            document.body.style.overflow = ''
            document.documentElement.style.overflow = ''
            document.body.style.touchAction = ''
            
            window.isProgrammaticNav = true
            navigate(targetPath)
            setTimeout(() => { window.isProgrammaticNav = false }, 100)
            
            // Faster lock time (1.5s) as recently tuned
            setTimeout(() => { isTransitioning.current = false }, 1500)
        })
    }, [currentView, location.pathname, loading, navigate])

    return (
        <ViewContext.Provider value={[currentView, navigateTo, selectedTemplate, setSelectedTemplate, templateCustomization, setTemplateCustomization, transitionRef, sharedMomentId, setSharedMomentId, editingMomentId, setEditingMomentId, selectedIntroId, setSelectedIntroId, setCurrentView]}>
            <NavbarColorContext.Provider value={[navColor, setNavColor]}>
                <NavbarContext.Provider value={[navOpen, setNavOpen]}>
                    {children}
                </NavbarContext.Provider>
            </NavbarColorContext.Provider>
        </ViewContext.Provider>
    )
}
