import { Field, PanelSection, TextareaField } from './AdminFields';
import styles from '../../pages/AdminPage.module.css';

export default function AdminContentUtilityPanel({
  section,
  profile,
  rawProfile,
  setRawProfile,
  setRawDirty,
  updateField,
  updatePath,
  onApplyRaw,
}) {
  if (section === 'contact') {
    return (
      <PanelSection kicker="Contact and footer" title="Contact-facing system" description="This page controls the booking section, footer identity, preloader messaging, and cookie banner language.">
        <div className={styles.formGrid}>
          <Field label="Phone" value={profile.contact.phone} onChange={(value) => updateField('contact', 'phone', value)} />
          <Field label="Email" value={profile.contact.email} onChange={(value) => updateField('contact', 'email', value)} />
          <Field label="LinkedIn URL" value={profile.contact.linkedin} onChange={(value) => updateField('contact', 'linkedin', value)} />
          <Field label="LinkedIn label" value={profile.contact.linkedinDisplay} onChange={(value) => updateField('contact', 'linkedinDisplay', value)} />
          <Field label="GitHub URL" value={profile.contact.github} onChange={(value) => updateField('contact', 'github', value)} />
          <Field label="GitHub label" value={profile.contact.githubDisplay} onChange={(value) => updateField('contact', 'githubDisplay', value)} />
          <TextareaField label="Contact tagline" value={profile.contact.tagline} onChange={(value) => updateField('contact', 'tagline', value)} rows={4} />
          <Field label="Contact kicker" value={profile.ui?.contact?.kicker} onChange={(value) => updatePath('ui.contact.kicker', value)} />
          <Field label="Contact title" value={profile.ui?.contact?.title} onChange={(value) => updatePath('ui.contact.title', value)} />
          <Field label="Contact accent" value={profile.ui?.contact?.titleAccent} onChange={(value) => updatePath('ui.contact.titleAccent', value)} />
          <Field label="Contact suffix" value={profile.ui?.contact?.titleSuffix} onChange={(value) => updatePath('ui.contact.titleSuffix', value)} />
          <Field label="Email CTA" value={profile.ui?.contact?.emailCtaLabel} onChange={(value) => updatePath('ui.contact.emailCtaLabel', value)} />
          <Field label="LinkedIn CTA" value={profile.ui?.contact?.linkedinCtaLabel} onChange={(value) => updatePath('ui.contact.linkedinCtaLabel', value)} />
          <Field label="Availability label" value={profile.ui?.contact?.availabilityLabel} onChange={(value) => updatePath('ui.contact.availabilityLabel', value)} />
          <TextareaField label="Availability copy" value={profile.ui?.contact?.availabilityCopy} onChange={(value) => updatePath('ui.contact.availabilityCopy', value)} rows={4} />
          <Field label="Footer mark" value={profile.ui?.footer?.mark} onChange={(value) => updatePath('ui.footer.mark', value)} />
          <Field label="Footer brand name" value={profile.ui?.footer?.brandName} onChange={(value) => updatePath('ui.footer.brandName', value)} />
          <Field label="Footer brand role" value={profile.ui?.footer?.brandRole} onChange={(value) => updatePath('ui.footer.brandRole', value)} />
          <Field label="Footer year" value={profile.meta.footerYear} onChange={(value) => updateField('meta', 'footerYear', value)} />
          <Field label="Back to top label" value={profile.ui?.footer?.backToTopLabel} onChange={(value) => updatePath('ui.footer.backToTopLabel', value)} />
          <Field label="Site title" value={profile.meta.siteTitle} onChange={(value) => updateField('meta', 'siteTitle', value)} />
          <Field label="Site URL" value={profile.meta.siteUrl} onChange={(value) => updateField('meta', 'siteUrl', value)} />
          <Field label="Author" value={profile.meta.author} onChange={(value) => updateField('meta', 'author', value)} />
        </div>
      </PanelSection>
    );
  }

  if (section === 'advanced') {
    return (
      <>
        <PanelSection kicker="Preloader and cookie copy" title="Microcopy systems" description="Edit the preloader, cookie banner, and other small interface language from a dedicated page.">
          <div className={styles.formGrid}>
            <Field label="Loading signal" value={profile.ui?.preloader?.loadingSignal} onChange={(value) => updatePath('ui.preloader.loadingSignal', value)} />
            <TextareaField label="Loading caption" value={profile.ui?.preloader?.loadingCaption} onChange={(value) => updatePath('ui.preloader.loadingCaption', value)} rows={3} />
            <Field label="Ready signal" value={profile.ui?.preloader?.readySignal} onChange={(value) => updatePath('ui.preloader.readySignal', value)} />
            <Field label="Ready title" value={profile.ui?.preloader?.readyTitle} onChange={(value) => updatePath('ui.preloader.readyTitle', value)} />
            <Field label="Ready accent" value={profile.ui?.preloader?.readyTitleAccent} onChange={(value) => updatePath('ui.preloader.readyTitleAccent', value)} />
            <TextareaField label="Ready caption" value={profile.ui?.preloader?.readyCaption} onChange={(value) => updatePath('ui.preloader.readyCaption', value)} rows={3} />
            <Field label="Enter label" value={profile.ui?.preloader?.enterLabel} onChange={(value) => updatePath('ui.preloader.enterLabel', value)} />
            <Field label="Cookie step one kicker" value={profile.ui?.cookie?.stepOneKicker} onChange={(value) => updatePath('ui.cookie.stepOneKicker', value)} />
            <Field label="Cookie step one title" value={profile.ui?.cookie?.stepOneTitle} onChange={(value) => updatePath('ui.cookie.stepOneTitle', value)} />
            <TextareaField label="Cookie step one copy" value={profile.ui?.cookie?.stepOneCopy} onChange={(value) => updatePath('ui.cookie.stepOneCopy', value)} rows={4} />
            <Field label="Decline label" value={profile.ui?.cookie?.declineLabel} onChange={(value) => updatePath('ui.cookie.declineLabel', value)} />
            <Field label="Accept label" value={profile.ui?.cookie?.acceptLabel} onChange={(value) => updatePath('ui.cookie.acceptLabel', value)} />
            <Field label="Cookie step two kicker" value={profile.ui?.cookie?.stepTwoKicker} onChange={(value) => updatePath('ui.cookie.stepTwoKicker', value)} />
            <Field label="Cookie step two title" value={profile.ui?.cookie?.stepTwoTitle} onChange={(value) => updatePath('ui.cookie.stepTwoTitle', value)} />
            <TextareaField label="Cookie step two copy" value={profile.ui?.cookie?.stepTwoCopy} onChange={(value) => updatePath('ui.cookie.stepTwoCopy', value)} rows={4} />
            <Field label="Name placeholder" value={profile.ui?.cookie?.namePlaceholder} onChange={(value) => updatePath('ui.cookie.namePlaceholder', value)} />
            <Field label="Email placeholder" value={profile.ui?.cookie?.emailPlaceholder} onChange={(value) => updatePath('ui.cookie.emailPlaceholder', value)} />
            <Field label="Skip label" value={profile.ui?.cookie?.skipLabel} onChange={(value) => updatePath('ui.cookie.skipLabel', value)} />
            <Field label="Submit label" value={profile.ui?.cookie?.submitLabel} onChange={(value) => updatePath('ui.cookie.submitLabel', value)} />
          </div>
        </PanelSection>

        <PanelSection kicker="Raw profile studio" title="Full JSON editor" description="Use this page when you want complete control over the underlying profile object.">
          <div className={styles.formGrid}>
            <TextareaField
              label="Raw profile JSON"
              value={rawProfile}
              onChange={(value) => {
                setRawProfile(value);
                setRawDirty(true);
              }}
              rows={20}
            />
          </div>

          <div className={styles.inlineActions}>
            <button type="button" className="btn-lime" onClick={onApplyRaw}>
              Apply raw JSON
            </button>
            <button
              type="button"
              className="btn-outline-dark"
              onClick={() => {
                setRawProfile(JSON.stringify(profile, null, 2));
                setRawDirty(false);
              }}
            >
              Reset JSON buffer
            </button>
          </div>
        </PanelSection>
      </>
    );
  }

  return null;
}
