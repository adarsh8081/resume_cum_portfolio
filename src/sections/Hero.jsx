import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import { resolveMediaSource } from '../data/mediaLibrary';
import { isExternalHref, normalizeSiteHref } from '../utils/siteNavigation';
import styles from './Hero.module.css';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function Hero() {
  const { profile } = useProfileStore();
  const navigate = useNavigate();
  const { hero } = profile;
  const heroUi = profile.ui?.hero || {};
  const [signalIndex, setSignalIndex] = useState(0);
  const { scrollYProgress } = useScroll();

  const copyY = useTransform(scrollYProgress, [0, 0.25], [0, -80]);
  const nameShift = useTransform(scrollYProgress, [0, 0.2], [0, 48]);
  const nameShiftReverse = useTransform(scrollYProgress, [0, 0.2], [0, -48]);
  const visualY = useTransform(scrollYProgress, [0, 0.28], [0, 90]);
  const cardY = useTransform(scrollYProgress, [0, 0.24], [0, -40]);
  const cardYSoft = useTransform(scrollYProgress, [0, 0.24], [0, -26]);
  const cardYInverse = useTransform(scrollYProgress, [0, 0.24], [0, 16]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.16], [0.9, 0.25]);
  const portraitMedia = resolveMediaSource(hero.media?.portrait);
  const stageMedia = resolveMediaSource(hero.media?.stage);
  const supportMedia = resolveMediaSource(hero.media?.support);

  const handleAction = (event, href) => {
    const target = normalizeSiteHref(href);

    if (isExternalHref(target)) {
      return;
    }

    event.preventDefault();

    if (target.startsWith('#')) {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate(target);
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setSignalIndex((value) => (value + 1) % hero.typewriterLines.length);
    }, 2400);

    return () => window.clearInterval(id);
  }, [hero.typewriterLines.length]);

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroTrack}>
        <div className={styles.heroSticky}>
          <MotionDiv className={styles.heroGlow} style={{ opacity: glowOpacity }} />

          <div className={`container ${styles.container}`}>
            <div className={styles.layout}>
              <MotionDiv className={styles.copyColumn} style={{ y: copyY }}>
                <div className={styles.eyebrowRow}>
                  <span className="section-kicker is-lime">{hero.eyebrow}</span>
                  <span className={styles.eyebrowNote}>{heroUi.eyebrowNote || 'Pan-India delivery'}</span>
                </div>

                <div className={styles.titleWrap}>
                  <MotionSpan className={styles.nameTop} style={{ x: nameShift }}>
                    {hero.name.split(' ')[0] || hero.name}
                  </MotionSpan>
                  <MotionSpan className={styles.nameBottom} style={{ x: nameShiftReverse }}>
                    {hero.nameHighlight || hero.name.split(' ').slice(1).join(' ') || hero.name}
                  </MotionSpan>
                </div>

                <div className={`${styles.signalPanel} surface-panel notched`}>
                  <div className={styles.signalTop}>
                    <span>{heroUi.signalLabel || 'Current signal'}</span>
                    <span>0{signalIndex + 1}</span>
                  </div>
                  <p>{hero.typewriterLines[signalIndex]}</p>
                </div>

                <p className={styles.bio}>{hero.bio}</p>

                <div className={styles.pills}>
                  {hero.pills.map((pill) => (
                    <span key={pill} className="pill">
                      {pill}
                    </span>
                  ))}
                </div>

                <div className={styles.buttonRow}>
                  <a href={normalizeSiteHref(hero.ctaPrimary.href)} className="btn-lime" onClick={(event) => handleAction(event, hero.ctaPrimary.href)}>
                    {hero.ctaPrimary.label}
                  </a>
                  <a href={normalizeSiteHref(hero.ctaSecondary.href)} className="btn-outline-dark" onClick={(event) => handleAction(event, hero.ctaSecondary.href)}>
                    {hero.ctaSecondary.label}
                  </a>
                </div>

                <div className={styles.metricsRow}>
                  {hero.stats.map((item) => (
                    <div key={item.label} className="metric-chip">
                      <strong>{item.divisor > 1 ? item.value / item.divisor : item.value}{item.suffix}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </MotionDiv>

              <MotionDiv className={styles.visualColumn} style={{ y: visualY }}>
                <div className={styles.visualStack}>
                  <div className={`${styles.heroCard} ${styles.heroPortrait} surface-panel notched-lg`}>
                    <div className={styles.heroCardHeader}>
                      <span>{heroUi.leadLabel || 'Lead trainer'}</span>
                      <span>{heroUi.leadValue || '2026'}</span>
                    </div>
                    <img src={portraitMedia?.src} alt={portraitMedia?.alt || 'Adarsh Kumar portrait'} />
                    <div className={styles.heroCardFooter}>
                      <strong>{heroUi.leadTitle || 'Training room presence'}</strong>
                      <p>{heroUi.leadCopy || 'Premium delivery for AI, ML, Azure AI, and generative systems.'}</p>
                    </div>
                  </div>

                  <MotionDiv className={`${styles.floatingCard} ${styles.primaryFloat} surface-panel notched`} style={{ y: cardY }}>
                    <span className={styles.floatLabel}>{heroUi.focusLabel || 'Focus now'}</span>
                    <strong>{heroUi.focusCopy || 'Gen AI bootcamps, faculty development, and IBM-aligned institutional delivery.'}</strong>
                  </MotionDiv>

                  <MotionDiv className={`${styles.mediaCard} ${styles.tallMedia} surface-panel notched-sm`} style={{ y: cardYSoft }}>
                    <img src={supportMedia?.src} alt={supportMedia?.alt || 'Training session in progress'} />
                    <div className={styles.mediaCardCopy}>
                      <span>{heroUi.supportLabel || 'On campus'}</span>
                      <strong>{heroUi.supportTitle || 'Workshop floor energy'}</strong>
                    </div>
                  </MotionDiv>

                  <MotionDiv className={`${styles.mediaCard} ${styles.wideMedia} surface-panel notched-sm`} style={{ y: cardYInverse }}>
                    <img src={stageMedia?.src} alt={stageMedia?.alt || 'Adarsh leading a live batch'} />
                    <div className={styles.mediaCardCopy}>
                      <span>{heroUi.stageLabel || 'Audience scale'}</span>
                      <strong>{heroUi.stageTitle || 'Sessions built for attention and retention'}</strong>
                    </div>
                  </MotionDiv>
                </div>
              </MotionDiv>
            </div>

            <div className={styles.heroFooter}>
              <div className={styles.heroFooterLine} />
              <div className={styles.heroFooterText}>
                <span>{heroUi.footerLead || 'Scroll to enter the capability stack'}</span>
                <span>{heroUi.footerCopy || 'Trusted by IBM, ICT Academy, GeeksforGeeks, Ethnotech, and campus partners across India.'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
