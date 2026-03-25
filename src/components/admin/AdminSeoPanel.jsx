import { Field, PanelSection, SearchPreview, SelectField, TextareaField } from './AdminFields';
import { ROBOTS_OPTIONS } from './adminUtils';
import styles from '../../pages/AdminPage.module.css';

export default function AdminSeoPanel({ preview, profile, seoScore, onGenerateBaseline, onApplySuggestions, updateField }) {
  return (
    <>
      <PanelSection
        kicker="Metadata control"
        title="SEO studio"
        description="Tune how the portfolio appears in search, social cards, and crawlers."
        actions={
          <>
            <button type="button" className="btn-lime" onClick={onGenerateBaseline}>
              Generate baseline
            </button>
            <button type="button" className="btn-outline-dark" onClick={onApplySuggestions}>
              Apply AI suggestions
            </button>
          </>
        }
      >
        <div className={styles.formGrid}>
          <Field label="SEO title" value={profile.seo.title} onChange={(value) => updateField('seo', 'title', value)} />
          <Field label="Canonical URL" value={profile.seo.canonicalUrl} onChange={(value) => updateField('seo', 'canonicalUrl', value)} />
          <TextareaField label="SEO description" value={profile.seo.description} onChange={(value) => updateField('seo', 'description', value)} rows={4} />
          <TextareaField label="Keywords" value={profile.seo.keywords} onChange={(value) => updateField('seo', 'keywords', value)} rows={4} />
          <Field label="Site title" value={profile.meta.siteTitle} onChange={(value) => updateField('meta', 'siteTitle', value)} />
          <Field label="Site URL" value={profile.meta.siteUrl} onChange={(value) => updateField('meta', 'siteUrl', value)} />
          <Field label="Author" value={profile.meta.author} onChange={(value) => updateField('meta', 'author', value)} />
          <SelectField label="Robots" value={profile.seo.robots} onChange={(value) => updateField('seo', 'robots', value)} options={ROBOTS_OPTIONS} />
        </div>
      </PanelSection>

      <PanelSection kicker="Social cards" title="Open Graph and Twitter" description="Keep link previews strong on social platforms and messaging apps.">
        <div className={styles.formGrid}>
          <Field label="OG title" value={profile.seo.ogTitle} onChange={(value) => updateField('seo', 'ogTitle', value)} />
          <TextareaField label="OG description" value={profile.seo.ogDescription} onChange={(value) => updateField('seo', 'ogDescription', value)} rows={4} />
          <Field label="OG image ref" value={profile.seo.ogImageRef} onChange={(value) => updateField('seo', 'ogImageRef', value)} list="admin-media-library" />
          <Field label="OG image URL" value={profile.seo.ogImage} onChange={(value) => updateField('seo', 'ogImage', value)} />
          <Field label="Twitter title" value={profile.seo.twitterTitle} onChange={(value) => updateField('seo', 'twitterTitle', value)} />
          <TextareaField label="Twitter description" value={profile.seo.twitterDescription} onChange={(value) => updateField('seo', 'twitterDescription', value)} rows={4} />
          <Field label="Twitter image URL" value={profile.seo.twitterImage} onChange={(value) => updateField('seo', 'twitterImage', value)} />
        </div>

        <div className={styles.previewLayout}>
          <SearchPreview preview={preview} score={seoScore} />
          <div className={styles.insightStack}>
            <div className={styles.insightCard}>
              <strong>Title width</strong>
              <p>{seoScore.titleLength} characters. Target around 50-60.</p>
            </div>
            <div className={styles.insightCard}>
              <strong>Description width</strong>
              <p>{seoScore.descLength} characters. Target around 110-160.</p>
            </div>
            <div className={styles.insightCard}>
              <strong>JSON-LD</strong>
              <p>The site already injects Person schema using the current profile and contact data.</p>
            </div>
          </div>
        </div>
      </PanelSection>
    </>
  );
}
