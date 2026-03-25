import { create } from 'zustand';

const ANALYTICS_KEY = 'adarsh_analytics';
const VISITORS_KEY = 'adarsh_visitors';

function fallbackAnalytics() {
  return { totalHits: 0, uniqueVisitors: 0, sessions: [] };
}

function loadAnalytics() {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    return raw ? JSON.parse(raw) : fallbackAnalytics();
  } catch (error) {
    console.warn('Unable to load analytics', error);
    return fallbackAnalytics();
  }
}

function loadVisitors() {
  try {
    const raw = localStorage.getItem(VISITORS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.warn('Unable to load visitors', error);
    return [];
  }
}

function saveAnalytics(data) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Unable to save analytics', error);
  }
}

function saveVisitors(data) {
  try {
    localStorage.setItem(VISITORS_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Unable to save visitors', error);
  }
}

function getDeviceType() {
  const ua = navigator.userAgent;
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'Tablet';
  if (/mobile|android|iphone|ipod|blackberry|windows phone/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function getOS() {
  const ua = navigator.userAgent;
  if (/windows/i.test(ua)) return 'Windows';
  if (/mac/i.test(ua)) return 'macOS';
  if (/android/i.test(ua)) return 'Android';
  if (/ios|iphone|ipad/i.test(ua)) return 'iOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Unknown';
}

function getBrowser() {
  const ua = navigator.userAgent;
  if (/edg/i.test(ua)) return 'Edge';
  if (/chrome/i.test(ua)) return 'Chrome';
  if (/firefox/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  if (/opera/i.test(ua)) return 'Opera';
  return 'Unknown';
}

async function fetchGeoLocation() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();

    return {
      ip: data.ip || 'Unknown',
      city: data.city || 'Unknown',
      region: data.region || 'Unknown',
      country: data.country_name || 'Unknown',
      countryCode: data.country_code || '??',
    };
  } catch (error) {
    console.warn('Unable to fetch geolocation', error);
    return { ip: 'Unknown', city: 'Unknown', region: 'Unknown', country: 'Unknown', countryCode: '??' };
  }
}

const useAnalyticsStore = create((set) => ({
  analytics: loadAnalytics(),
  visitors: loadVisitors(),

  recordHit: () => {
    set((state) => {
      const updated = { ...state.analytics, totalHits: state.analytics.totalHits + 1 };
      saveAnalytics(updated);
      return { analytics: updated };
    });
  },

  recordVisitor: async ({ name = '', email = '' } = {}) => {
    const geo = await fetchGeoLocation();
    const now = new Date();

    const visitor = {
      id: Date.now(),
      name: name || 'Anonymous',
      email: email || '-',
      device: getDeviceType(),
      os: getOS(),
      browser: getBrowser(),
      screenRes: `${window.screen.width}x${window.screen.height}`,
      ip: geo.ip,
      city: geo.city,
      region: geo.region,
      country: geo.country,
      countryCode: geo.countryCode,
      date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      timestamp: now.toISOString(),
    };

    set((state) => {
      const updatedVisitors = [visitor, ...state.visitors].slice(0, 500);
      const updatedAnalytics = { ...state.analytics, uniqueVisitors: state.analytics.uniqueVisitors + 1 };

      saveVisitors(updatedVisitors);
      saveAnalytics(updatedAnalytics);

      return { visitors: updatedVisitors, analytics: updatedAnalytics };
    });
  },

  clearVisitors: () => {
    saveVisitors([]);
    set({ visitors: [] });
  },

  clearAnalytics: () => {
    const reset = fallbackAnalytics();
    saveAnalytics(reset);
    set({ analytics: reset });
  },
}));

export default useAnalyticsStore;
