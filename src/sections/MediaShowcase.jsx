import useProfileStore from '../store/profileStore';
import { mediaLibrary } from '../data/mediaLibrary';
import styles from './MediaShowcase.module.css';

const ARCHIVE_PATTERNS = ['wide', 'tall', 'square', 'landscape', 'portrait', 'wide', 'square', 'tall'];

function MediaFrame({ item, className, label }) {
  return (
    <article className={`${styles.frame} ${className}`}>
      <img src={item.src} alt={item.alt || item.label} loading="lazy" />
      <div className={styles.frameCopy}>
        <span>{label}</span>
        <strong>{item.label}</strong>
      </div>
    </article>
  );
}

export default function MediaShowcase() {
  const { profile } = useProfileStore();
  const mediaUi = profile.ui?.mediaShowcase || {};
  const identityMedia = mediaLibrary.filter((item) => item.group === 'Identity');
  const archiveMedia = mediaLibrary.filter((item) => item.group === 'Session');
  const motionMedia = mediaLibrary.filter((item) => item.group === 'Motion');
  const marqueeItems = mediaUi.marqueeItems?.length
    ? mediaUi.marqueeItems
    : ['Live classrooms', 'Workshop floors', 'Audience energy', 'Technical delivery', 'Motion reels', 'Pan-India batches'];

  const leadIdentity = identityMedia[0];
  const stackedIdentity = identityMedia.slice(1, 3);
  const stripIdentity = identityMedia.slice(3);

  return (
    <section id="media" className={`section-shell ${styles.media}`} data-surface="ink">
      <div className={`container ${styles.header}`}>
        <div>
          <span className="section-kicker is-lime">{mediaUi.kicker || 'Full media experience'}</span>
          <h2 className={styles.title}>
            {mediaUi.title || 'Every frame.'}
            <br />
            <span className="display-italics">{mediaUi.titleAccent || 'Every live moment.'}</span>
          </h2>
        </div>

        <p className={styles.copy}>
          {mediaUi.copy || 'This is the expanded visual system: portraits, campus rooms, floor energy, stage moments, and motion clips all woven into one cinematic section.'}
        </p>
      </div>

      <div className={`container ${styles.identityBlock}`}>
        <div className={styles.blockHeader}>
          <div>
            <span className="section-kicker">{mediaUi.identityKicker || 'Identity frames'}</span>
            <h3>{mediaUi.identityTitle || 'Portraits and stage presence'}</h3>
          </div>
          <p>{mediaUi.identityCopy || 'The opening collage turns your personal brand and classroom presence into a visual signature instead of a single static headshot.'}</p>
        </div>

        <div className={styles.identityLayout}>
          {leadIdentity ? <MediaFrame item={leadIdentity} className={styles.identityLead} label="Lead frame" /> : null}

          <div className={styles.identityStack}>
            {stackedIdentity.map((item, index) => (
              <MediaFrame key={item.id} item={item} className={styles.identitySupport} label={`Profile ${String(index + 2).padStart(2, '0')}`} />
            ))}
          </div>

          <div className={styles.identityStrip}>
            {stripIdentity.map((item, index) => (
              <MediaFrame key={item.id} item={item} className={styles.identityMini} label={`Presence ${String(index + 1).padStart(2, '0')}`} />
            ))}
          </div>
        </div>
      </div>

      <div className={`marquee-viewport ${styles.marquee}`}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={`${item}-${index}`} className="marquee-item">
              <strong>{item}</strong>
              <span className="marquee-dot" />
            </div>
          ))}
        </div>
      </div>

      <div className={`container ${styles.archiveBlock}`}>
        <div className={styles.blockHeader}>
          <div>
            <span className="section-kicker">{mediaUi.archiveKicker || 'Session archive'}</span>
            <h3>{mediaUi.archiveTitle || 'A denser proof wall'}</h3>
          </div>
          <p>{mediaUi.archiveCopy || 'Every training image becomes part of a varied editorial grid so the portfolio feels active, lived-in, and high-energy.'}</p>
        </div>

        <div className={styles.archiveGrid}>
          {archiveMedia.map((item, index) => {
            const pattern = ARCHIVE_PATTERNS[index % ARCHIVE_PATTERNS.length];

            return (
              <article key={item.id} className={`${styles.archiveCard} ${styles[pattern]} surface-panel notched-sm`}>
                <img src={item.src} alt={item.alt || item.label} loading="lazy" />
                <div className={styles.archiveCopy}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{item.label}</strong>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className={`container ${styles.motionBlock}`}>
        <div className={styles.blockHeader}>
          <div>
            <span className="section-kicker">{mediaUi.motionKicker || 'Motion reels'}</span>
            <h3>{mediaUi.motionTitle || 'Videos with momentum'}</h3>
          </div>
          <p>{mediaUi.motionCopy || 'All clips are surfaced in a cinematic horizontal runway so the page carries real movement, not just stills.'}</p>
        </div>

        <div className={styles.videoRail}>
          {motionMedia.map((item, index) => (
            <article key={item.id} className={`${styles.videoCard} surface-panel notched-sm`}>
              <video autoPlay loop muted playsInline preload="metadata" src={item.src} />
              <div className={styles.videoMeta}>
                <span>Motion {String(index + 1).padStart(2, '0')}</span>
                <strong>{item.label}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
