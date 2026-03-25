import useProfileStore from '../store/profileStore';
import styles from './StatsBand.module.css';

export default function StatsBand() {
  const { profile } = useProfileStore();
  const bandUi = profile.ui?.statsBand || {};
  const marqueeItems = bandUi.marqueeItems?.length
    ? bandUi.marqueeItems
    : ['5000+ learners trained', '25+ institutions reached', '12 states covered', 'IBM-aligned delivery', 'Azure AI certified', 'Generative AI focused'];

  return (
    <section className={`section-shell ${styles.band}`} data-surface="ink">
      <div className={`marquee-viewport ${styles.marquee}`}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={`${item}-${index}`} className="marquee-item">
              {item}
              <span className="marquee-dot" />
            </div>
          ))}
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.headingBlock}>
          <span className="section-kicker">{bandUi.kicker || 'Results in motion'}</span>
          <h2 className={styles.title}>
            {bandUi.title || 'Proof that travels'}
            <br />
            <span className="display-italics">{bandUi.titleAccent || 'well beyond a resume.'}</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {profile.statsBand.map((item) => (
            <div key={item.label} className={`${styles.card} surface-panel notched-sm`}>
              <p className={styles.value}>
                {item.divisor > 1 ? item.value / item.divisor : item.value}
                <span>{item.suffix}</span>
              </p>
              <p className={styles.label}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
