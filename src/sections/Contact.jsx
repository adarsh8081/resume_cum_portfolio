import useProfileStore from '../store/profileStore';
import styles from './Contact.module.css';

export default function Contact() {
  const { profile } = useProfileStore();
  const { contact } = profile;
  const contactUi = profile.ui?.contact || {};

  return (
    <section id="contact" className={`section-shell ${styles.contact}`} data-surface="cream">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copyColumn}>
          <span className="section-kicker is-lime">{contactUi.kicker || 'Contact and booking'}</span>
          <h2 className={styles.title}>
            {contactUi.title || "Let's build the"}
            <br />
            <span className="display-italics">{contactUi.titleAccent || 'next batch'}</span> {contactUi.titleSuffix || 'properly.'}
          </h2>
          <p className={styles.copy}>{contact.tagline}</p>

          <div className={styles.buttonRow}>
            <a href={`mailto:${contact.email}`} className="btn-lime">
              {contactUi.emailCtaLabel || 'Send an email'}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn-outline-light">
              {contactUi.linkedinCtaLabel || 'View LinkedIn'}
            </a>
          </div>
        </div>

        <div className={styles.cardColumn}>
          <a href={`mailto:${contact.email}`} className={`${styles.linkCard} surface-panel-light notched`}>
            <span>Email</span>
            <strong>{contact.email}</strong>
          </a>

          <a href={`tel:${contact.phone}`} className={`${styles.linkCard} surface-panel-light notched`}>
            <span>Phone</span>
            <strong>{contact.phone}</strong>
          </a>

          <a href={contact.linkedin} target="_blank" rel="noreferrer" className={`${styles.linkCard} surface-panel-light notched`}>
            <span>LinkedIn</span>
            <strong>{contact.linkedinDisplay}</strong>
          </a>

          <a href={contact.github} target="_blank" rel="noreferrer" className={`${styles.linkCard} surface-panel-light notched`}>
            <span>GitHub</span>
            <strong>{contact.githubDisplay}</strong>
          </a>

          <div className={`${styles.noteCard} surface-panel-light notched`}>
            <small>{contactUi.availabilityLabel || 'Availability'}</small>
            <p>{contactUi.availabilityCopy || 'Open for AI / ML cohorts, institutional programs, faculty development, and consulting-led curriculum work.'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
