import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import { DEFAULT_SITE_NAV_LINKS, isActiveRoute, isExternalHref, normalizeSiteHref } from '../utils/siteNavigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { profile } = useProfileStore();
  const location = useLocation();
  const navigate = useNavigate();
  const navUi = profile.ui?.nav || {};
  const navLinks = useMemo(() => {
    const sourceLinks = navUi.links?.length ? navUi.links : DEFAULT_SITE_NAV_LINKS;

    return sourceLinks.map((item, index) => ({
      id: item.id || `nav-link-${index + 1}`,
      label: item.label,
      href: normalizeSiteHref(item.href),
    }));
  }, [navUi.links]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const heroStats = useMemo(() => profile.hero.stats.slice(0, 3), [profile.hero.stats]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 24);
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavigate = (event, href) => {
    const target = normalizeSiteHref(href);

    if (isExternalHref(target)) {
      setMenuOpen(false);
      return;
    }

    event.preventDefault();
    setMenuOpen(false);

    if (target.startsWith('#')) {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate(target);
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.progressTrack} aria-hidden="true">
          <span className={styles.progressBar} style={{ transform: `scaleX(${progress})` }} />
        </div>

        <div className={styles.inner}>
          <a href="/" className={styles.brand} onClick={(event) => handleNavigate(event, '/')}>
            <span className={styles.brandMark}>{navUi.brandMark || 'AK'}</span>
            <span className={styles.brandMeta}>
              <strong>{navUi.brandTitle || 'AI systems'}</strong>
              <small>{navUi.brandSubtitle || 'trainer / engineer'}</small>
            </span>
          </a>

          <ul className={styles.links}>
            {navLinks.map((item) => {
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`${styles.link} ${isActiveRoute(location.pathname, item.href) ? styles.linkActive : ''}`}
                    onClick={(event) => handleNavigate(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className={styles.actions}>
            <a href="/contact" className="btn-lime" onClick={(event) => handleNavigate(event, '/contact')}>
              {navUi.ctaLabel || 'Start a batch'}
            </a>

            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ''}`}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`}>
        <div className={styles.overlayCurtain} />

        <div className={styles.overlayInner}>
          <div className={styles.overlayTop}>
            <p className={styles.overlayLabel}>{navUi.overlayLabel || 'Navigate the portfolio'}</p>
            <button type="button" className={styles.closeButton} onClick={() => setMenuOpen(false)}>
              Close
            </button>
          </div>

          <div className={styles.overlayGrid}>
            <ul className={styles.overlayLinks}>
              {navLinks.map((item, index) => (
                <li key={item.label}>
                  <a href={item.href} onClick={(event) => handleNavigate(event, item.href)}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.infoColumn}>
              <div className={`${styles.infoCard} ${styles.infoLead}`}>
                <p>{navUi.overlayLead || 'Available for AI / ML batches, faculty development programs, and high-impact technical workshops across India.'}</p>
                <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
              </div>

              <div className={styles.metricList}>
                {heroStats.map((item) => (
                  <div key={item.label} className={styles.metricItem}>
                    <strong>{item.divisor > 1 ? item.value / item.divisor : item.value}{item.suffix}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.infoCard}>
                <small>{navUi.locationLabel || 'Base'}</small>
                <p>{navUi.locationValue || 'Delhi, Bangalore, Mysore and Pan-India campus delivery'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
