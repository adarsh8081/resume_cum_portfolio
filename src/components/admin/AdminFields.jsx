import styles from '../../pages/AdminPage.module.css';

export function PanelSection({ kicker, title, description, actions, children }) {
  return (
    <section className={`${styles.panelSection} surface-panel notched`}>
      <div className={styles.panelHead}>
        <div>
          {kicker ? <p className={styles.panelKicker}>{kicker}</p> : null}
          <h2 className={styles.panelTitle}>{title}</h2>
          {description ? <p className={styles.panelCopy}>{description}</p> : null}
        </div>

        {actions ? <div className={styles.panelActions}>{actions}</div> : null}
      </div>

      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}

export function MetricCard({ label, value, detail, tone = 'default' }) {
  const toneClass =
    tone === 'lime' ? styles.metricCardLime : tone === 'warning' ? styles.metricCardWarning : '';

  return (
    <article className={`${styles.metricCard} ${toneClass}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {detail ? <small>{detail}</small> : null}
    </article>
  );
}

export function Field({ label, value, onChange, placeholder, type = 'text', help, inputMode, step, min, list }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        step={step}
        min={min}
        list={list}
      />
      {help ? <small>{help}</small> : null}
    </label>
  );
}

export function TextareaField({ label, value, onChange, placeholder, rows = 4, help }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <textarea value={value ?? ''} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={rows} />
      {help ? <small>{help}</small> : null}
    </label>
  );
}

export function SelectField({ label, value, onChange, options, help }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <select value={value ?? ''} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {help ? <small>{help}</small> : null}
    </label>
  );
}

export function LinesField({ label, value, onChange, placeholder, rows = 4, help }) {
  return (
    <TextareaField
      label={label}
      value={(value || []).join('\n')}
      onChange={(nextValue) =>
        onChange(
          nextValue
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean),
        )
      }
      placeholder={placeholder}
      rows={rows}
      help={help}
    />
  );
}

export function CardControls({ onMoveUp, onMoveDown, onDelete, disableUp, disableDown, deleteLabel = 'Delete' }) {
  return (
    <div className={styles.cardControls}>
      <button type="button" className={styles.ghostButton} onClick={onMoveUp} disabled={disableUp}>
        Move up
      </button>
      <button type="button" className={styles.ghostButton} onClick={onMoveDown} disabled={disableDown}>
        Move down
      </button>
      <button type="button" className={styles.dangerButton} onClick={onDelete}>
        {deleteLabel}
      </button>
    </div>
  );
}

export function SearchPreview({ preview, score }) {
  return (
    <div className={styles.searchPreview}>
      <div className={styles.searchTop}>
        <span>Live search preview</span>
        {score ? <strong>{score.score}/100 SEO</strong> : null}
      </div>
      <p className={styles.searchUrl}>{preview.url}</p>
      <h3>{preview.title}</h3>
      <p>{preview.description}</p>
    </div>
  );
}

export function CollectionCard({ index, title, subtitle, controls, children }) {
  return (
    <article className={`${styles.editorCard} surface-panel-light notched-sm`}>
      <div className={styles.editorCardHead}>
        <div className={styles.editorIdentity}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{title}</h3>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
        </div>
        {controls}
      </div>
      <div className={styles.formGrid}>{children}</div>
    </article>
  );
}

export function EmptyState({ label }) {
  return <div className={styles.emptyState}>{label}</div>;
}
