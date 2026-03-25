import { EmptyState, MetricCard, PanelSection, SearchPreview } from './AdminFields';
import { mediaLibrary } from '../../data/mediaLibrary';
import styles from '../../pages/AdminPage.module.css';

export default function AdminOverviewPanel({
  collectionCount,
  preview,
  profile,
  seoScore,
  suggestions,
  onGenerateSeo,
  onOpenContent,
}) {
  return (
    <>
      <PanelSection
        kicker="Studio status"
        title="Command deck"
        description="This admin writes into the dynamic profile store that powers the public site."
        actions={
          <>
            <button type="button" className="btn-outline-dark" onClick={onGenerateSeo}>
              Generate SEO baseline
            </button>
            <button type="button" className="btn-outline-dark" onClick={onOpenContent}>
              Open content studio
            </button>
          </>
        }
      >
        <div className={styles.metricGrid}>
          <MetricCard label="Editable nodes" value={collectionCount} detail="Collections and nested metrics ready for CRUD." tone="lime" />
          <MetricCard label="SEO score" value={`${seoScore.score}/100`} detail={`${seoScore.titleLength} title chars / ${seoScore.descLength} description chars`} />
          <MetricCard label="AI suggestions" value={suggestions.length} detail="Generated from live copy, metadata, and gallery density." />
          <MetricCard label="Media assets" value={mediaLibrary.length} detail="Reusable image/video references for hero, gallery, and social cards." />
        </div>
      </PanelSection>

      <PanelSection kicker="Search readiness" title="Live result preview" description="See how the current metadata reads before changing anything.">
        <div className={styles.previewLayout}>
          <SearchPreview preview={preview} score={seoScore} />
          <div className={styles.insightStack}>
            <div className={styles.insightCard}>
              <strong>Hero promise</strong>
              <p>{profile.hero.bio}</p>
            </div>
            <div className={styles.insightCard}>
              <strong>Current CTA</strong>
              <p>
                {profile.hero.ctaPrimary.label} / {profile.hero.ctaSecondary.label}
              </p>
            </div>
            <div className={styles.insightCard}>
              <strong>Site state</strong>
              <p>{profile.meta.siteUrl || 'Add a live domain in SEO studio to finish the search setup.'}</p>
            </div>
          </div>
        </div>
      </PanelSection>

      <PanelSection kicker="Media registry" title="Reusable asset ids" description="Use these IDs in hero, gallery, and SEO image fields or paste an external URL when needed.">
        {mediaLibrary.length ? (
          <div className={styles.mediaGrid}>
            {mediaLibrary.map((item) => (
              <article key={item.id} className={styles.mediaCard}>
                <strong>{item.id}</strong>
                <span>{item.type}</span>
                <small>{item.alt || 'No alt text saved yet.'}</small>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState label="No reusable media ids found in the local library." />
        )}
      </PanelSection>
    </>
  );
}
