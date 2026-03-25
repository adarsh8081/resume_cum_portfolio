import { MetricCard, PanelSection } from './AdminFields';
import styles from '../../pages/AdminPage.module.css';

export default function AdminAnalyticsPanel({ analytics, deferredQuery, visitors, onClearVisitors, onResetAnalytics }) {
  return (
    <PanelSection
      kicker="Traffic telemetry"
      title="Analytics dashboard"
      description="Cookie opt-ins and visitor captures are stored locally in this browser session."
      actions={
        <>
          <button type="button" className="btn-outline-dark" onClick={onClearVisitors}>
            Clear visitors
          </button>
          <button type="button" className="btn-outline-dark" onClick={onResetAnalytics}>
            Reset analytics
          </button>
        </>
      }
    >
      <div className={styles.metricGrid}>
        <MetricCard label="Total hits" value={analytics.totalHits} detail="Portfolio page loads recorded locally." tone="lime" />
        <MetricCard label="Consent captures" value={analytics.uniqueVisitors} detail="Accepted visitor submissions and anonymous captures." />
        <MetricCard label="Tracked visitors" value={visitors.length} detail="Latest entries retained in storage." />
        <MetricCard label="Search filter" value={deferredQuery || 'None'} detail="Current analytics search state." />
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Location</th>
              <th>Device</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {visitors.length ? (
              visitors.map((visitor) => (
                <tr key={visitor.id}>
                  <td>{visitor.name}</td>
                  <td>
                    <strong>{visitor.email}</strong>
                    <small>{visitor.ip}</small>
                  </td>
                  <td>
                    {visitor.city}, {visitor.countryCode}
                    <small>
                      {visitor.region}, {visitor.country}
                    </small>
                  </td>
                  <td>
                    {visitor.device}
                    <small>
                      {visitor.os} / {visitor.browser}
                    </small>
                  </td>
                  <td>
                    {visitor.date}
                    <small>{visitor.time}</small>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={styles.tableEmpty}>
                  No visitor records match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </PanelSection>
  );
}
