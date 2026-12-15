import React, { useState, useContext } from 'react';
import { 
  Menu, X, Sparkles, Home, LayoutGrid, Heart, Tag, 
  Wallet, Gift, Settings, HelpCircle, Info, LogOut, ChevronRight,
  Camera, Lock
} from 'lucide-react';
import { ViewContext } from '../context/NavContext';
import { useAuth } from '../context/AuthContext';
import { useWallet } from '../context/WalletContext';
import AnimatedBalance from '../components/ui/AnimatedBalance';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [currentView, navigateTo] = useContext(ViewContext);
  const { currentUser, openAuthModal, logout } = useAuth();
  const { balance, loading: walletLoading } = useWallet();
  const dropdownRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    if (isProfileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen]);

  // Lock body scroll when mobile menu is open (keep sidebar scrollable via data-lenis-prevent)
  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (e, targetView) => {
    e.preventDefault();
    navigateTo(targetView);
    setIsMobileMenuOpen(false);
  };

  const handleCtaClick = (e) => {
    e.preventDefault();
    if (currentUser) {
      navigateTo('moments');
    } else {
      openAuthModal(() => navigateTo('moments'));
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logout();
      setIsMobileMenuOpen(false);
      navigateTo('landing');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Profile avatar logic
  const displayName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';
  const avatarUrl = currentUser?.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(displayName)}`;

  return (
    <>
      <nav className="navbar" id="navbar">
        <div className={`nav-inner${!currentUser ? ' guest' : ''}`}>
          {/* Mobile Hamburger Button (Left side on mobile) */}
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Open menu">
            <Menu size={28} color="var(--color-accent)" strokeWidth={2.5} />
          </button>

          <a href="#" className="nav-logo mobile-logo-center" onClick={(e) => handleLinkClick(e, 'landing')}>
            <div className="nav-logo-text-wrapper" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-display)' }}>
              <span className="logo-moment" style={{ color: 'white', fontWeight: '900', fontSize: '18px', textTransform: 'uppercase', letterSpacing: '-0.025em', fontFamily: 'var(--font-display)' }}>MOMENT</span>
              <span
                className="logo-crafter"
                style={{
                  fontWeight: '900',
                  fontSize: '18px',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.025em',
                  WebkitTextStroke: '1px #FFD700',
                  WebkitTextStrokeWidth: '0.8px',
                  color: 'transparent',
                  fontFamily: 'var(--font-display)'
                }}
              >CRAFTER</span>
            </div>
          </a>
          
          {/* Desktop Links */}
          <div className="nav-links desktop-only">
            <a 
              href="#" 
              className={`nav-link ${currentView === 'landing' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'landing')}
            >
              <Home size={18} strokeWidth={2} />
              Home
            </a>
            <a 
              href="#" 
              className={`nav-link ${currentView === 'categories' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'categories')}
            >
              <LayoutGrid size={18} strokeWidth={2} />
              Categories
            </a>
            <a 
              href="#" 
              className={`nav-link ${currentView === 'moments' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'moments')}
            >
              <Heart size={18} strokeWidth={2} />
              My Moments
            </a>
            <a 
              href="#" 
              className={`nav-link ${currentView === 'pricing' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, 'pricing')}
            >
              <Tag size={18} strokeWidth={2} />
              Pricing
            </a>
          </div>
          
          <div className="nav-actions desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '16px', position: 'relative' }} ref={dropdownRef}>
            {currentUser ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {/* Wishbit Balance - AnimatedBalance */}
                <button
                  className="nav-balance-pill"
                  onClick={() => navigateTo('wallet')}
                  title="Go to Wallet"
                  style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', minWidth: '90px', display: 'flex', justifyContent: 'flex-end' }}
                >
                  <AnimatedBalance
                    value={balance}
                    iconSize={28}
                    loading={walletLoading}
                    textClassName="text-sm"
                  />
                </button>

              <div className="profile-dropdown-container">
                <button 
                  className="nav-profile-btn"
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  style={{ 
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer'
                  }}
                >
                  <img 
                    src={avatarUrl} 
                    alt="Avatar" 
                    className="nav-avatar-img"
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '50%', 
                      objectFit: 'cover', 
                      border: '2px solid var(--color-accent)',
                      transition: 'transform 0.3s ease'
                    }} 
                  />

                  <svg 
                    width="12" 
                    height="12" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3" 
                    style={{ 
                      opacity: 0.7, 
                      color: 'var(--color-white)', 
                      transform: isProfileDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                 {isProfileDropdownOpen && (
                  <div className="desktop-profile-dropdown">
                    <button 
                      className="dropdown-item" 
                      onClick={() => { setIsProfileDropdownOpen(false); navigateTo('wallet'); }}
                    >
                      <Wallet size={16} className="item-icon" />
                      <span>Wallet</span>
                    </button>
                    <button 
                      className="dropdown-item" 
                      onClick={() => { setIsProfileDropdownOpen(false); navigateTo('refer'); }}
                    >
                      <Gift size={16} className="item-icon" />
                      <span>Refer & Earn</span>
                    </button>
                    <button 
                      className="dropdown-item" 
                      onClick={() => { setIsProfileDropdownOpen(false); navigateTo('settings'); }}
                    >
                      <Settings size={16} className="item-icon" />
                      <span>Settings</span>
                    </button>
                    <div className="dropdown-divider" />
                    <button 
                      className="dropdown-item logout-btn" 
                      onClick={(e) => { setIsProfileDropdownOpen(false); handleLogout(e); }}
                    >
                      <LogOut size={16} className="item-icon text-red" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
              </div>
            ) : (
              <a href="#" className="nav-cta" onClick={handleCtaClick}>
                Get Started
              </a>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="mobile-nav-actions mobile-only" style={{ display: 'flex', alignItems: 'center' }}>
            {currentUser ? (
              <button 
                className="mobile-nav-profile"
                onClick={toggleMenu}
                style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                aria-label="Open profile sidebar"
              >
                <img 
                  src={avatarUrl} 
                  alt="Avatar" 
                  style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    objectFit: 'cover', 
                    border: '1.5px solid var(--color-accent)' 
                  }} 
                />
              </button>
            ) : (
              <button 
                onClick={openAuthModal}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-white)',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  padding: '6px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: 'var(--font-display)'
                }}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMenu}></div>
      <div className={`mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`} data-lenis-prevent>
        
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <button className="sidebar-close-btn" onClick={toggleMenu} aria-label="Close menu">
            <X size={24} color="white" strokeWidth={2.5} />
          </button>
          
          {/* Moment Crafter branding header (always rendered) */}
          <div style={{ marginTop: '0px', marginBottom: '15px', paddingLeft: '10px' }}>
            <h3 style={{ 
              fontFamily: 'var(--font-display)', 
              marginBottom: '0px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span style={{ color: 'white', fontWeight: '900', fontSize: '18px', textTransform: 'uppercase', letterSpacing: '-0.025em' }}>MOMENT</span>
              <span
                style={{
                  fontWeight: '900',
                  fontSize: '18px',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.025em',
                  WebkitTextStroke: '1px #FFD700',
                  WebkitTextStrokeWidth: '0.8px',
                  color: 'transparent'
                }}
              >CRAFTER</span>
            </h3>
          </div>

          {currentUser ? (
            <div className="user-profile" style={{ paddingLeft: '10px' }}>
              <div className="user-avatar">
                <img src={avatarUrl} alt="Avatar" />
              </div>
              <div className="user-info">
                <h3>{displayName}</h3>
                {/* Wishbit balance in sidebar */}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('wallet');
                  }}
                  style={{ 
                    background: 'transparent', 
                    border: 'none', 
                    padding: 0, 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: '2px',
                    textAlign: 'left'
                  }}
                >
                  {isMobileMenuOpen && (
                    <AnimatedBalance
                      value={balance}
                      iconSize={20}
                      loading={walletLoading}
                      textClassName="text-[13px]"
                      delay={0.4}
                    />
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ marginTop: '10px' }}>
              <a 
                href="#" 
                className="sidebar-link" 
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  openAuthModal();
                }}
                style={{ border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}
              >
                <Lock size={22} strokeWidth={2} color="var(--color-accent)" />
                <span>Login / Sign Up</span>
                <ChevronRight className="chevron" size={18} strokeWidth={2} />
              </a>
            </div>
          )}
        </div>

        {/* Sidebar Links */}
        <div className="sidebar-content">
          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'landing' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'landing')}
          >
            <Home size={22} strokeWidth={2} />
            <span>Home</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>
          
          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'categories' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'categories')}
          >
            <LayoutGrid size={22} strokeWidth={2} />
            <span>Categories</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'moments' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'moments')}
          >
            <Heart size={22} strokeWidth={2} />
            <span>My Moments</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'pricing' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'pricing')}
          >
            <Tag size={22} strokeWidth={2} />
            <span>Pricing</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'wallet' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'wallet')}
          >
            <Wallet size={22} strokeWidth={2} />
            <span>Wallet</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'refer' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'refer')}
          >
            <Gift size={22} strokeWidth={2} />
            <span>Refer & Earn</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'settings' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'settings')}
          >
            <Settings size={22} strokeWidth={2} />
            <span>Settings</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>
          
          <div className="sidebar-divider"></div>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'contact' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <HelpCircle size={22} strokeWidth={2} />
            <span>Contact & Support</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>

          <a 
            href="#" 
            className={`sidebar-link ${currentView === 'about' ? 'active' : ''}`}
            onClick={(e) => handleLinkClick(e, 'about')}
          >
            <Info size={22} strokeWidth={2} />
            <span>About Us</span>
            <ChevronRight className="chevron" size={18} strokeWidth={2} />
          </a>
          
          {currentUser && (
            <>
              <div className="sidebar-divider"></div>
              <a href="#" className="sidebar-link" onClick={handleLogout}>
                <LogOut size={22} strokeWidth={2} />
                <span>Logout</span>
                <ChevronRight className="chevron" size={18} strokeWidth={2} />
              </a>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
