import { EmptyState, PanelSection } from './AdminFields';
import styles from '../../pages/AdminPage.module.css';

export default function AdminAssistantPanel({ suggestions, onApplyAll, onApplyOne, onGenerateTitle, onGenerateDescription, onGenerateKeywords }) {
  return (
    <>
      <PanelSection
        kicker="Local AI"
        title="Suggestion engine"
        description="These recommendations are generated from the current profile, SEO metadata, and content density."
        actions={
          <button type="button" className="btn-lime" onClick={onApplyAll}>
            Apply all visible
          </button>
        }
      >
        {suggestions.length ? (
          <div className={styles.suggestionGrid}>
            {suggestions.map((item) => (
              <article key={item.id} className={`${styles.suggestionCard} surface-panel notched-sm`}>
                <div className={styles.suggestionTop}>
                  <span className={`${styles.priorityPill} ${styles[`priority${item.priority.charAt(0).toUpperCase()}${item.priority.slice(1)}`]}`}>
                    {item.priority}
                  </span>
                  <small>{item.group}</small>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={styles.inlineActions}>
                  <button type="button" className="btn-outline-dark" onClick={() => onApplyOne(item)}>
                    Apply
                  </button>
                  <span className={styles.patchCount}>
                    {item.patches.length} patch{item.patches.length === 1 ? '' : 'es'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState label="No suggestions match the current filter. The portfolio is in a healthy state." />
        )}
      </PanelSection>

      <PanelSection kicker="Quick generators" title="One-click copy helpers" description="Useful when you want a fast baseline before fine-tuning.">
        <div className={styles.inlineActions}>
          <button type="button" className="btn-outline-dark" onClick={onGenerateTitle}>
            Generate title
          </button>
          <button type="button" className="btn-outline-dark" onClick={onGenerateDescription}>
            Generate description
          </button>
          <button type="button" className="btn-outline-dark" onClick={onGenerateKeywords}>
            Generate keywords
          </button>
        </div>
      </PanelSection>
    </>
  );
}
