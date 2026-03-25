import { useState, useEffect } from 'react';
import useAnalyticsStore from '../store/analyticsStore';
import useProfileStore from '../store/profileStore';
import styles from './CookieBanner.module.css';

const COOKIE_KEY = 'adarsh_cookie_consent';

export default function CookieBanner() {
  const { profile } = useProfileStore();
  const cookieUi = profile.ui?.cookie || {};
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(1); // 1=initial, 2=optional form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { recordVisitor } = useAnalyticsStore();

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 2400);
      return () => clearTimeout(t);
    }
  }, []);

  const handleAccept = async () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify({ accepted: true, ts: Date.now() }));
    await recordVisitor({ name, email });
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify({ accepted: false, ts: Date.now() }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.overlay}>
      <div className={`${styles.banner} notched`}>
        {step === 1 ? (
          <>
            <div className={styles.top}>
              <span className={styles.kicker}>{cookieUi.stepOneKicker || 'Data Collection'}</span>
              <span className={styles.icon}>///</span>
            </div>
            <div className={styles.text}>
              <strong>{cookieUi.stepOneTitle || 'Cookie Usage'}</strong>
              <p>{cookieUi.stepOneCopy || 'We use cookies to analyze traffic, location, and device usage to optimize your experience. Do you accept these tracking cookies?'}</p>
            </div>
            <div className={styles.actions}>
              <button className="btn-outline-light" onClick={handleDecline}>{cookieUi.declineLabel || 'Decline'}</button>
              <button className="btn-lime" onClick={() => setStep(2)}>{cookieUi.acceptLabel || 'Accept and continue'}</button>
            </div>
          </>
        ) : (
          <>
            <div className={styles.top}>
              <span className={styles.kicker}>{cookieUi.stepTwoKicker || 'Optional Details'}</span>
              <span className={styles.icon}>///</span>
            </div>
            <div className={styles.text}>
              <strong>{cookieUi.stepTwoTitle || 'Leave Your Mark'}</strong>
              <p>{cookieUi.stepTwoCopy || 'Optionally provide your name and email so Adarsh can reach out. Otherwise, skip to continue anonymously.'}</p>
            </div>
            <div className={styles.form}>
              <input
                className={styles.input} type="text" placeholder={cookieUi.namePlaceholder || 'YOUR NAME'}
                value={name} onChange={e => setName(e.target.value)}
              />
              <input
                className={styles.input} type="email" placeholder={cookieUi.emailPlaceholder || 'YOUR EMAIL'}
                value={email} onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className={styles.actions}>
              <button className="btn-outline-light" onClick={handleAccept}>{cookieUi.skipLabel || 'Skip'}</button>
              <button className="btn-lime" onClick={handleAccept}>{cookieUi.submitLabel || 'Submit'}</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
