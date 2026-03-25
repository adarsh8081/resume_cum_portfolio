import { Link } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import styles from './Institutions.module.css';

export default function Institutions({ preview = false }) {
  const { profile } = useProfileStore();
  const proofUi = profile.ui?.proof || {};
  const institutions = profile.institutions.slice(0, preview ? 4 : 8);
  const clients = preview ? profile.clients.slice(0, 4) : profile.clients;
  const certifications = preview ? profile.certifications.slice(0, 2) : profile.certifications;

  return (
    <section className={`section-shell ${styles.proof}`} data-surface="ink">
      <div className={`container ${styles.header}`}>
        <div>
          <span className="section-kicker is-lime">{proofUi.kicker || 'Trust and reach'}</span>
          <h2 className={styles.title}>
            {proofUi.title || 'Institutions, certifications,'}
            <br />
            {proofUi.titleLineTwo || 'and partner credibility'}
            <span className="display-italics">{proofUi.titleAccent || ' in one system.'}</span>
          </h2>
        </div>

        <div className={styles.headerSide}>
          <p className={styles.copy}>{proofUi.copy || 'Instead of scattering proof into three weaker sections, this redesign consolidates your credibility into one tighter showcase: partner names, institution reach, and certifications that actually support the pitch.'}</p>
          {preview ? (
            <Link to="/proof" className="btn-outline-dark">
              {proofUi.pageCtaLabel || 'Open proof page'}
            </Link>
          ) : null}
        </div>
      </div>

      <div className={`container ${styles.partnerRail}`}>
        {clients.map((client) => (
          <div key={client.id || client.name} className={styles.partnerChip}>
            <strong>{client.name}</strong>
            <span>{client.role}</span>
          </div>
        ))}
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={`${styles.institutionPanel} surface-panel notched-lg`}>
          <div className={styles.panelTop}>
            <span>{proofUi.institutionLabel || 'Institution footprint'}</span>
            <span>{profile.institutions.length} campuses</span>
          </div>

          <div className={styles.institutionList}>
            {institutions.map((institution) => (
              <div key={institution.id || institution.name} className={styles.row}>
                <div>
                  <strong>{institution.no}</strong>
                </div>
                <div className={styles.rowCopy}>
                  <h3>{institution.name}</h3>
                  <p>{institution.programme}</p>
                </div>
                <span>{institution.location}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sideColumn}>
          {certifications.map((item) => (
            <article key={item.id} className={`${styles.certCard} surface-panel notched`}>
              <div className={styles.certTop}>
                <span>{item.logo}</span>
                <small>{item.from}</small>
              </div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </article>
          ))}

          <article className={`${styles.noteCard} surface-panel notched`}>
            <span className={styles.noteLabel}>{proofUi.noteLabel || 'Delivery model'}</span>
            <h3>{proofUi.noteTitle || 'Designed for universities, academies, and AI-first institutions that want better learner experience.'}</h3>
            <p>{profile.contact.tagline}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
