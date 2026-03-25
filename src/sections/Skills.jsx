import { Link } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import styles from './Skills.module.css';

export default function Skills({ preview = false }) {
  const { profile } = useProfileStore();
  const skillsUi = profile.ui?.skills || {};
  const visibleSkills = preview ? profile.skills.slice(0, 4) : profile.skills;

  return (
    <section id="skills" className={`section-shell ${styles.skills}`} data-surface="cream">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copyColumn}>
          <span className="section-kicker is-lime">{skillsUi.kicker || 'Capabilities'}</span>
          <h2 className={styles.title}>
            {skillsUi.title || 'From classroom'}
            <br />
            <span className="display-italics">{skillsUi.titleAccent || 'command'}</span> {skillsUi.titleSuffix || 'to AI system design.'}
          </h2>
          <p className={styles.copy}>{skillsUi.copy || 'The reference site works because each section has a clear role in the story. Here, the story is capability: curriculum design, live delivery, cloud tooling, model building, and real-world execution.'}</p>

          <div className={styles.summaryPanel}>
            <strong>{skillsUi.summaryTitle || 'What makes the stack different'}</strong>
            <p>{skillsUi.summaryCopy || 'Not just tools. Delivery, pedagogy, architecture, and batch performance all matter here.'}</p>
          </div>

          {preview ? (
            <Link to="/capabilities" className="btn-outline-light">
              {skillsUi.pageCtaLabel || 'Open capabilities page'}
            </Link>
          ) : null}
        </div>

        <div className={styles.cardGrid}>
          {visibleSkills.map((skill, index) => (
            <article key={skill.category} className={`${styles.card} surface-panel-light notched`}>
              <div className={styles.cardTop}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{preview ? `${Math.min(skill.tags.length, 6)} of ${skill.tags.length} tools` : `${skill.tags.length} tools`}</small>
              </div>

              <h3>{skill.category}</h3>

              <div className={styles.tags}>
                {(preview ? skill.tags.slice(0, 6) : skill.tags).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
