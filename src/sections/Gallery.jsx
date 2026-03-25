import useProfileStore from '../store/profileStore';
import { resolveMediaSource } from '../data/mediaLibrary';
import styles from './Gallery.module.css';

function GalleryTile({ item, className }) {
  const media = resolveMediaSource(item.media);

  if (!media) return null;

  return (
    <article className={`${className} ${styles.tile} ${media.type === 'video' ? `${styles.videoCard} surface-panel` : 'surface-panel-light'} notched-sm`}>
      {media.type === 'video' ? (
        <video autoPlay loop muted playsInline preload="metadata" src={media.src} />
      ) : (
        <img src={media.src} alt={item.alt || media.alt || item.title} />
      )}

      <div className={styles.tileCopy}>
        <span>{item.tag}</span>
        <strong>{item.title}</strong>
      </div>
    </article>
  );
}

export default function Gallery() {
  const { profile } = useProfileStore();
  const galleryUi = profile.ui?.gallery || {};
  const items = profile.gallery || [];
  const marqueeItems = galleryUi.marqueeItems?.length
    ? galleryUi.marqueeItems
    : ['Batch sessions', 'IBM programs', 'Azure AI workshops', 'Faculty development', 'Campus delivery'];
  const feature = items.find((item) => item.layout === 'feature') || items[0];
  const video = items.find((item) => item.layout === 'video');
  const wide = items.find((item) => item.layout === 'wide');
  const smallItems = items.filter((item) => !['feature', 'video', 'wide'].includes(item.layout));

  return (
    <section id="gallery" className={`section-shell ${styles.gallery}`} data-surface="cream">
      <div className={`container ${styles.header}`}>
        <div>
          <span className="section-kicker is-lime">{galleryUi.kicker || 'Proof of delivery'}</span>
          <h2 className={styles.title}>
            {galleryUi.title || 'Real rooms.'}
            <br />
            {galleryUi.titleAccent || 'Real attention.'}
          </h2>
        </div>

        <p className={styles.copy}>{galleryUi.copy || 'This section is fully content-driven now. You can add, remove, reorder, and retheme proof tiles from the admin panel while keeping the same campaign-style wall layout.'}</p>
      </div>

      <div className={`container ${styles.wall}`}>
        {feature && <GalleryTile item={feature} className={styles.featureCard} />}
        {video && <GalleryTile item={video} className={styles.videoSlot} />}

        {smallItems.slice(0, 3).map((item, index) => (
          <GalleryTile key={item.id} item={item} className={styles[`small${index + 1}`]} />
        ))}

        {wide && <GalleryTile item={wide} className={styles.wideCard} />}
      </div>

      <div className={`marquee-viewport cream-marquee ${styles.marquee}`}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={`${item}-${index}`} className="marquee-item">
              <strong>{item}</strong>
              <span className="marquee-dot" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
