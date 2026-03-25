import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import styles from './Experience.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience({ preview = false }) {
  const { profile } = useProfileStore();
  const experienceUi = profile.ui?.experience || {};
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const previewItems = profile.experience.slice(0, 3);

  useLayoutEffect(() => {
    if (preview || !sectionRef.current || !trackRef.current) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(min-width: 960px)', () => {
        const distance = Math.max(trackRef.current.scrollWidth - window.innerWidth + 120, 0);

        gsap.to(trackRef.current, {
          x: () => -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${distance + window.innerHeight * 0.8}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });
      });
    }, sectionRef);

    return () => {
      context.revert();
      media.revert();
    };
  }, [preview, profile.experience.length]);

  if (preview) {
    return (
      <section id="experience" className={`section-shell ${styles.experience}`} data-surface="ink">
        <div className={`container ${styles.header}`}>
          <div className={styles.headerCopy}>
            <span className="section-kicker is-lime">{experienceUi.kicker || 'Timeline'}</span>
            <h2 className={styles.title}>
              {experienceUi.title || 'A career track built'}
              <br />
              <span className="display-italics">{experienceUi.titleAccent || 'in motion.'}</span>
            </h2>
          </div>

          <div className={styles.headerSide}>
            <p className={styles.lede}>{experienceUi.copy || 'The page now shifts into a horizontal flow so experience feels like momentum, not a static resume list. Each card is a stage in the system you are building as a trainer and engineer.'}</p>
            <Link to="/experience" className="btn-outline-dark">
              {experienceUi.pageCtaLabel || 'View full timeline'}
            </Link>
          </div>
        </div>

        <div className={`container ${styles.previewGrid}`}>
          {previewItems.map((item, index) => (
            <article key={item.id} className={`${styles.card} ${styles.previewCard} surface-panel notched`}>
              <div className={styles.cardTop}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{item.badge || 'Career stage'}</small>
              </div>

              <p className={styles.date}>{item.date}</p>
              <h3>{item.role}</h3>
              <p className={styles.org}>{item.org}</p>

              <ul>
                {item.points.slice(0, 2).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="experience" ref={sectionRef} className={`section-shell ${styles.experience}`} data-surface="ink">
      <div className={`container ${styles.header}`}>
        <div className={styles.headerCopy}>
          <span className="section-kicker is-lime">{experienceUi.kicker || 'Timeline'}</span>
          <h2 className={styles.title}>
            {experienceUi.title || 'A career track built'}
            <br />
            <span className="display-italics">{experienceUi.titleAccent || 'in motion.'}</span>
          </h2>
        </div>

        <p className={styles.lede}>{experienceUi.copy || 'The page now shifts into a horizontal flow so experience feels like momentum, not a static resume list. Each card is a stage in the system you are building as a trainer and engineer.'}</p>
      </div>

      <div className={styles.viewport}>
        <div ref={trackRef} className={styles.track}>
          {profile.experience.map((item, index) => (
            <article key={item.id} className={`${styles.card} surface-panel notched`}>
              <div className={styles.cardTop}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{item.badge || 'Career stage'}</small>
              </div>

              <p className={styles.date}>{item.date}</p>
              <h3>{item.role}</h3>
              <p className={styles.org}>{item.org}</p>

              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className={`${styles.card} ${styles.endCard} surface-panel notched`}>
            <span className={styles.endLabel}>{experienceUi.endLabel || 'Next chapter'}</span>
            <h3>{experienceUi.endTitle || 'Ready for the next batch, next city, next campus, next team.'}</h3>
            <p>{experienceUi.endCopy || 'Built for institutions, academies, and training-led organizations that want premium delivery instead of plain slide decks.'}</p>
            <Link to="/contact" className="btn-lime">
              {experienceUi.endCtaLabel || 'Build the next program'}
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
