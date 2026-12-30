import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/useTheme';

// Sun/moon button that switches between light and dark
const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const label = isDarkMode ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-foreground/15 bg-foreground/5 text-secondary hover:bg-teal-glow/10 hover:text-teal-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-light transition-colors cursor-pointer"
    >
      {isDarkMode ? (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );
};

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuLocation, setMenuLocation] = useState(null);
  const mobileOpen = menuLocation === location;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;
  const linkColors = (path) => isActive(path)
    ? 'text-teal-light bg-teal-glow/10'
    : 'text-secondary hover:text-foreground hover:bg-foreground/5';

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/issues', label: 'Issues' },
    ...(isAuthenticated ? [
      { to: '/report', label: 'Report' },
      { to: '/my-issues', label: 'My Issues' },
    ] : []),
    ...(isAdmin ? [{ to: '/admin', label: 'Dashboard', isAdmin: true }] : []),
  ];

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'var(--nav-bg-scrolled)'
          : 'var(--nav-bg)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 30px var(--shadow-color)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(20,184,166,0.1))',
                border: '1px solid rgba(20,184,166,0.3)',
                boxShadow: '0 0 20px rgba(20,184,166,0.15)'
              }}
            >
              <span className="font-display text-lg font-bold text-teal-light">C</span>
            </div>
            <div>
              <span className="font-display text-lg font-bold text-foreground tracking-tight">CivicSpot</span>
              <span className="hidden sm:block text-[10px] text-muted tracking-wider uppercase -mt-0.5">Community Platform</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${linkColors(to)}`}
              >
                {label}
                {isActive(to) && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-teal-glow" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            <ThemeToggle />
            <div className="hidden lg:contents">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-foreground/10 bg-foreground/5">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ background: 'linear-gradient(135deg, #14b8a6, #4a7fd4)' }}>
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="leading-none">
                      <p className="text-sm font-semibold text-foreground max-w-24 truncate">{user?.name?.split(' ')[0]}</p>
                      {isAdmin && <p className="text-[10px] text-amber-light mt-0.5">Official</p>}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-danger transition-all"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-4 py-2 text-sm font-medium text-secondary hover:text-foreground transition-colors">
                    Login
                  </Link>
                  <Link to="/register"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                    style={{ background: 'var(--primary-gradient)', boxShadow: '0 0 20px rgba(20,184,166,0.25)' }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 35px rgba(20,184,166,0.45)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(20,184,166,0.25)'}
                  >
                    Get Started
                  </Link>
                  <Link to="/admin-login"
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-amber-light transition-all ml-1"
                    style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,158,11,0.08)'}
                  >
                    Official
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMenuLocation(mobileOpen ? null : location)}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2.5 rounded-xl text-secondary hover:text-foreground border border-foreground/10 aria-expanded:bg-foreground/10 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-foreground/5"
          style={{ background: 'var(--nav-bg-scrolled)', backdropFilter: 'blur(24px)' }}>
          <div className="px-5 py-5 space-y-1.5">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${linkColors(to)}`}
              >
                {label}
              </Link>
            ))}
            <div className="h-px my-3" style={{ background: 'var(--glass-border)' }} />
            {isAuthenticated ? (
              <button type="button" onClick={handleLogout}
                className="w-full py-3 rounded-xl text-sm font-semibold text-danger"
                style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                Sign Out
              </button>
            ) : (
              <div className="space-y-2 pt-1">
                <Link to="/login" className="block text-center py-3 rounded-xl text-sm font-medium text-body border border-foreground/10 bg-foreground/5">
                  Login
                </Link>
                <Link to="/register" className="block text-center py-3 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'var(--primary-gradient)' }}>
                  Get Started
                </Link>
                <Link to="/admin-login" className="block text-center py-3 rounded-xl text-sm font-semibold text-amber-light"
                  style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
                  Official Portal
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;