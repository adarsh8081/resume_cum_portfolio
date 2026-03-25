import useProfileStore from '../store/profileStore';
import { useLocation, useNavigate } from 'react-router-dom';
import { normalizeSiteHref } from '../utils/siteNavigation';
import styles from './Footer.module.css';

export default function Footer() {
  const { profile } = useProfileStore();
  const location = useLocation();
  const navigate = useNavigate();
  const footerUi = profile.ui?.footer || {};

  const scrollTop = (event) => {
    event.preventDefault();
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      return;
    }

    navigate(normalizeSiteHref('#hero'));
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <div className={styles.mark}>{footerUi.mark || 'AK'}</div>
          <div>
            <strong>{footerUi.brandName || profile.hero.name}</strong>
            <p>{footerUi.brandRole || 'AI / ML trainer and engineer'}</p>
          </div>
        </div>

        <div className={styles.meta}>
          <span>{footerUi.copyrightPrefix || 'Copyright'} {profile.meta.footerYear}</span>
          <a href="#hero" onClick={scrollTop}>
            {footerUi.backToTopLabel || 'Back to top'}
          </a>
        </div>
      </div>
    </footer>
  );
}
