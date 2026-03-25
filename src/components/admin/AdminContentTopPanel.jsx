import { CardControls, CollectionCard, Field, LinesField, PanelSection, TextareaField } from './AdminFields';
import { asNumber, createId, matchesSearch, reorder } from './adminUtils';
import styles from '../../pages/AdminPage.module.css';

export default function AdminContentTopPanel({ section, heroStats, navLinks, profile, query, updateField, updatePath }) {
  if (section === 'hero') {
    return (
      <PanelSection kicker="Hero and navigation" title="Top-of-page system" description="Everything driving the opening impression, nav menu, and hero story lives here.">
        <div className={styles.formGrid}>
          <Field label="Name" value={profile.hero.name} onChange={(value) => updateField('hero', 'name', value)} />
          <Field label="Name highlight" value={profile.hero.nameHighlight} onChange={(value) => updateField('hero', 'nameHighlight', value)} />
          <Field label="Hero eyebrow" value={profile.hero.eyebrow} onChange={(value) => updateField('hero', 'eyebrow', value)} />
          <Field label="Booking email" value={profile.hero.hireMeEmail} onChange={(value) => updateField('hero', 'hireMeEmail', value)} />
          <Field label="Primary CTA label" value={profile.hero.ctaPrimary.label} onChange={(value) => updatePath('hero.ctaPrimary.label', value)} />
          <Field label="Primary CTA href" value={profile.hero.ctaPrimary.href} onChange={(value) => updatePath('hero.ctaPrimary.href', value)} />
          <Field label="Secondary CTA label" value={profile.hero.ctaSecondary.label} onChange={(value) => updatePath('hero.ctaSecondary.label', value)} />
          <Field label="Secondary CTA href" value={profile.hero.ctaSecondary.href} onChange={(value) => updatePath('hero.ctaSecondary.href', value)} />
          <Field label="Portrait media" value={profile.hero.media?.portrait} onChange={(value) => updatePath('hero.media.portrait', value)} list="admin-media-library" help="Use a media id or paste a direct URL." />
          <Field label="Stage media" value={profile.hero.media?.stage} onChange={(value) => updatePath('hero.media.stage', value)} list="admin-media-library" />
          <Field label="Support media" value={profile.hero.media?.support} onChange={(value) => updatePath('hero.media.support', value)} list="admin-media-library" />
          <Field label="Nav CTA label" value={profile.ui?.nav?.ctaLabel} onChange={(value) => updatePath('ui.nav.ctaLabel', value)} />
          <Field label="Nav brand title" value={profile.ui?.nav?.brandTitle} onChange={(value) => updatePath('ui.nav.brandTitle', value)} />
          <Field label="Nav brand subtitle" value={profile.ui?.nav?.brandSubtitle} onChange={(value) => updatePath('ui.nav.brandSubtitle', value)} />
          <Field label="Location label" value={profile.ui?.nav?.locationLabel} onChange={(value) => updatePath('ui.nav.locationLabel', value)} />
          <Field label="Location value" value={profile.ui?.nav?.locationValue} onChange={(value) => updatePath('ui.nav.locationValue', value)} />
          <Field label="Hero focus label" value={profile.ui?.hero?.focusLabel} onChange={(value) => updatePath('ui.hero.focusLabel', value)} />
          <Field label="Hero footer lead" value={profile.ui?.hero?.footerLead} onChange={(value) => updatePath('ui.hero.footerLead', value)} />
          <TextareaField label="Hero bio" value={profile.hero.bio} onChange={(value) => updateField('hero', 'bio', value)} rows={6} />
          <TextareaField label="Overlay lead" value={profile.ui?.nav?.overlayLead} onChange={(value) => updatePath('ui.nav.overlayLead', value)} rows={4} />
          <LinesField label="Hero pills" value={profile.hero.pills} onChange={(value) => updateField('hero', 'pills', value)} help="One line per pill." />
          <LinesField label="Signal lines" value={profile.hero.typewriterLines} onChange={(value) => updateField('hero', 'typewriterLines', value)} help="One line per rotating signal." />
        </div>

        <div className={styles.collectionHeader}>
          <h3>Hero metrics</h3>
          <button
            type="button"
            className="btn-outline-dark"
            onClick={() =>
              updatePath('hero.stats', [
                ...heroStats,
                { id: createId('hero-stat'), label: 'New stat', value: 1, suffix: '+', divisor: 1 },
              ])
            }
          >
            Add hero stat
          </button>
        </div>
        <div className={styles.collectionStack}>
          {heroStats.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.label}
              subtitle="Metric chip"
              controls={
                <CardControls
                  onMoveUp={() => updatePath('hero.stats', reorder(heroStats, index, 'up'))}
                  onMoveDown={() => updatePath('hero.stats', reorder(heroStats, index, 'down'))}
                  onDelete={() => updatePath('hero.stats', heroStats.filter((stat) => stat.id !== item.id))}
                  disableUp={index === 0}
                  disableDown={index === heroStats.length - 1}
                />
              }
            >
              <Field label="Label" value={item.label} onChange={(value) => updatePath('hero.stats', heroStats.map((stat) => (stat.id === item.id ? { ...stat, label: value } : stat)))} />
              <Field label="Value" type="number" value={item.value} onChange={(value) => updatePath('hero.stats', heroStats.map((stat) => (stat.id === item.id ? { ...stat, value: asNumber(value, 0) } : stat)))} />
              <Field label="Suffix" value={item.suffix} onChange={(value) => updatePath('hero.stats', heroStats.map((stat) => (stat.id === item.id ? { ...stat, suffix: value } : stat)))} />
              <Field label="Divisor" type="number" value={item.divisor} onChange={(value) => updatePath('hero.stats', heroStats.map((stat) => (stat.id === item.id ? { ...stat, divisor: asNumber(value, 1) } : stat)))} />
            </CollectionCard>
          ))}
        </div>

        <div className={styles.collectionHeader}>
          <h3>Menu links</h3>
          <button
            type="button"
            className="btn-outline-dark"
            onClick={() => updatePath('ui.nav.links', [...navLinks, { id: createId('nav'), label: 'New link', href: '#contact' }])}
          >
            Add nav link
          </button>
        </div>
        <div className={styles.collectionStack}>
          {navLinks.filter((item) => matchesSearch(item, query)).map((item, index) => (
            <CollectionCard
              key={item.id}
              index={index}
              title={item.label}
              subtitle={item.href}
              controls={
                <CardControls
                  onMoveUp={() => updatePath('ui.nav.links', reorder(navLinks, index, 'up'))}
                  onMoveDown={() => updatePath('ui.nav.links', reorder(navLinks, index, 'down'))}
                  onDelete={() => updatePath('ui.nav.links', navLinks.filter((link) => link.id !== item.id))}
                  disableUp={index === 0}
                  disableDown={index === navLinks.length - 1}
                />
              }
            >
              <Field label="Label" value={item.label} onChange={(value) => updatePath('ui.nav.links', navLinks.map((link) => (link.id === item.id ? { ...link, label: value } : link)))} />
              <Field label="Href" value={item.href} onChange={(value) => updatePath('ui.nav.links', navLinks.map((link) => (link.id === item.id ? { ...link, href: value } : link)))} />
            </CollectionCard>
          ))}
        </div>
      </PanelSection>
    );
  }

  if (section === 'media') {
    return (
      <PanelSection kicker="Media showcase" title="Expanded media chapter" description="Edit the copy driving the portraits, archive wall, and motion-reel storytelling section.">
        <div className={styles.formGrid}>
          <Field label="Section kicker" value={profile.ui?.mediaShowcase?.kicker} onChange={(value) => updatePath('ui.mediaShowcase.kicker', value)} />
          <Field label="Section title" value={profile.ui?.mediaShowcase?.title} onChange={(value) => updatePath('ui.mediaShowcase.title', value)} />
          <Field label="Section title accent" value={profile.ui?.mediaShowcase?.titleAccent} onChange={(value) => updatePath('ui.mediaShowcase.titleAccent', value)} />
          <TextareaField label="Section copy" value={profile.ui?.mediaShowcase?.copy} onChange={(value) => updatePath('ui.mediaShowcase.copy', value)} rows={4} />
          <Field label="Identity kicker" value={profile.ui?.mediaShowcase?.identityKicker} onChange={(value) => updatePath('ui.mediaShowcase.identityKicker', value)} />
          <Field label="Identity title" value={profile.ui?.mediaShowcase?.identityTitle} onChange={(value) => updatePath('ui.mediaShowcase.identityTitle', value)} />
          <TextareaField label="Identity copy" value={profile.ui?.mediaShowcase?.identityCopy} onChange={(value) => updatePath('ui.mediaShowcase.identityCopy', value)} rows={4} />
          <Field label="Archive kicker" value={profile.ui?.mediaShowcase?.archiveKicker} onChange={(value) => updatePath('ui.mediaShowcase.archiveKicker', value)} />
          <Field label="Archive title" value={profile.ui?.mediaShowcase?.archiveTitle} onChange={(value) => updatePath('ui.mediaShowcase.archiveTitle', value)} />
          <TextareaField label="Archive copy" value={profile.ui?.mediaShowcase?.archiveCopy} onChange={(value) => updatePath('ui.mediaShowcase.archiveCopy', value)} rows={4} />
          <Field label="Motion kicker" value={profile.ui?.mediaShowcase?.motionKicker} onChange={(value) => updatePath('ui.mediaShowcase.motionKicker', value)} />
          <Field label="Motion title" value={profile.ui?.mediaShowcase?.motionTitle} onChange={(value) => updatePath('ui.mediaShowcase.motionTitle', value)} />
          <TextareaField label="Motion copy" value={profile.ui?.mediaShowcase?.motionCopy} onChange={(value) => updatePath('ui.mediaShowcase.motionCopy', value)} rows={4} />
          <LinesField label="Media marquee items" value={profile.ui?.mediaShowcase?.marqueeItems} onChange={(value) => updatePath('ui.mediaShowcase.marqueeItems', value)} help="One line per marquee phrase." />
        </div>
      </PanelSection>
    );
  }

  return null;
}
