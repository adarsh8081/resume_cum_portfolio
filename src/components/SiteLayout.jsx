import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CookieBanner from './CookieBanner';
import Footer from './Footer';
import Navbar from './Navbar';
import useAnalyticsStore from '../store/analyticsStore';

export default function SiteLayout() {
  const location = useLocation();
  const { recordHit } = useAnalyticsStore();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    recordHit();
  }, [location.pathname, recordHit]);

  return (
    <div className="page-shell">
      <Navbar />

      <div id="app-content" className="page-content">
        <Outlet />
        <Footer />
      </div>

      <CookieBanner />
    </div>
  );
}
