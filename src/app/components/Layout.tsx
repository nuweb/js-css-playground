import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import styles from './layout.module.css';

const navItems = [
  { to: '/', label: 'Grid Layout' },
  { to: '/flexbox', label: 'Flexbox Layout' },
];

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div id="layout" className={styles.layout}>
      <header id="header" className={styles.header}>
        {/* Top Bar - contains the hamburger menu button, logo, and primary navigation */}
        <div className={styles.topBar} id="top-bar">
          {/* Hamburger menu button */}
          <button
            type="button"
            className={styles.menuButton}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </button>

          {/* Logo */}
          <NavLink to="/" className={styles.logo} onClick={closeMenu}>
            {`JS-CSS`}
          </NavLink>

          {/* Primary Navigation */}
          <nav className={styles.desktopNav} aria-label="Primary Navigation">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions - contains the search and profile icons */}
          <div className={styles.actions}>
            <button type="button" className={styles.iconButton} aria-label="Search">
              <SearchIcon />
            </button>
            <button type="button" className={styles.iconButton} aria-label="Profile">
              <ProfileIcon />
            </button>
          </div>
        </div>
        {/* Mobile Primary Navigation */}
        <nav
          id="mobile-primary-nav"
          className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`.trim()}
          aria-label="Primary Navigation"
        >
          <ul className={styles.mobileNavList}>
            {navItems.map((item) => (
              <li key={`mobile-${item.to}`}>
                <NavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${styles.mobileNavLink} ${isActive ? styles.navLinkActive : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>

      <footer id="footer" className={styles.footer}>
        <small>Welcome js-css-playground</small>
      </footer>
    </div>
  );
}
