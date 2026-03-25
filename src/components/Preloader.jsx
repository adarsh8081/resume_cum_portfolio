import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useProfileStore from '../store/profileStore';
import styles from './Preloader.module.css';

const INTRO_KEY = 'adarsh_intro_seen';
const MotionDiv = motion.div;

export default function Preloader({ onComplete }) {
  const { profile } = useProfileStore();
  const preloaderUi = profile.ui?.preloader || {};
  const [phase, setPhase] = useState('loading');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_KEY)) {
      onComplete();
      return;
    }

    let current = 0;

    const tick = window.setInterval(() => {
      current += Math.floor(Math.random() * 9) + 5;

      if (current >= 100) {
        current = 100;
        window.clearInterval(tick);
        window.setTimeout(() => setPhase('ready'), 420);
      }

      setProgress(current);
    }, 60);

    return () => window.clearInterval(tick);
  }, [onComplete]);

  const handleEnter = () => {
    sessionStorage.setItem(INTRO_KEY, 'true');
    setPhase('done');
    window.setTimeout(() => onComplete(), 850);
  };

  return (
    <AnimatePresence mode="wait">
      {phase !== 'done' && (
        <MotionDiv
          className={styles.shell}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className={styles.backgroundGlow} />

          {phase === 'loading' ? (
            <MotionDiv
              key="loading"
              className={styles.loadingPanel}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
            >
              <p className={styles.signal}>{preloaderUi.loadingSignal || 'Loading signal'}</p>
              <div className={styles.number}>{String(progress).padStart(2, '0')}</div>
              <div className={styles.track}>
                <span className={styles.fill} style={{ transform: `scaleX(${progress / 100})` }} />
              </div>
              <p className={styles.caption}>{preloaderUi.loadingCaption || 'Adarsh Kumar / AI training systems / batch-ready interface'}</p>
            </MotionDiv>
          ) : (
            <MotionDiv
              key="ready"
              className={styles.readyPanel}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={styles.signal}>{preloaderUi.readySignal || 'Portfolio synced'}</p>
              <h1 className={styles.title}>
                {preloaderUi.readyTitle || 'Build trust.'}
                <br />
                <span>{preloaderUi.readyTitleAccent || 'Teach beautifully.'}</span>
              </h1>
              <p className={styles.caption}>{preloaderUi.readyCaption || 'A premium AI trainer portfolio inspired by performance storytelling, rebuilt around your own work.'}</p>
              <button type="button" className={`btn-lime ${styles.enterButton}`} onClick={handleEnter}>
                {preloaderUi.enterLabel || 'Enter experience'}
              </button>
            </MotionDiv>
          )}
        </MotionDiv>
      )}
    </AnimatePresence>
  );
}
