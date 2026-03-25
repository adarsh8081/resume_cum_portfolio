import { Suspense, lazy, useEffect, useState } from 'react';
import styles from './AdminPageShell.module.css';

const AdminPanelLegacy = lazy(() => import('./AdminPanelLegacy.jsx'));

const securityHighlights = [
  {
    title: 'Server-side password verification',
    body: 'Primary credentials are checked on the server so the browser never decides who gets admin access.',
  },
  {
    title: 'Mandatory 2-step challenge',
    body: 'A separate time-based code is required after the password step before the admin workspace unlocks.',
  },
  {
    title: 'HttpOnly session cookies',
    body: 'Authenticated sessions are issued through secure cookies instead of local storage tokens.',
  },
];

const overviewCards = [
  {
    label: 'Security posture',
    value: 'Locked',
    copy: 'Admin tools stay hidden until both authentication steps pass.',
  },
  {
    label: 'Release discipline',
    value: 'Fail-closed',
    copy: 'If the auth API is not configured, the dashboard stays unavailable instead of falling back.',
  },
  {
    label: 'Load behavior',
    value: 'Lazy',
    copy: 'The legacy admin bundle only loads after authentication to avoid shipping private tooling up front.',
  },
];

const launchChecklist = [
  'Store the password hash and TOTP secret only in server-side environment variables.',
  'Keep the authenticator app enrolled before promoting the new admin screen.',
  'Verify that your deployment platform serves the /api/admin/* routes on the same origin as the Vite app.',
];

const initialForm = {
  email: '',
  password: '',
  code: '',
};

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'include',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });

  const text = await response.text();
  let payload = {};

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = {
        message: text,
      };
    }
  }

  if (!response.ok) {
    throw new Error(payload.message || 'Request failed.');
  }

  return payload;
}

function getPhaseLabel(phase) {
  switch (phase) {
    case 'checking':
      return 'Checking session';
    case 'credentials':
      return 'Step 1 of 2';
    case 'mfa':
      return 'Step 2 of 2';
    case 'authenticated':
      return 'Authenticated';
    default:
      return 'Secured';
  }
}

export default function AdminPage() {
  const [phase, setPhase] = useState('checking');
  const [form, setForm] = useState(initialForm);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [authenticatedEmail, setAuthenticatedEmail] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        const payload = await requestJson('/api/admin/session', {
          method: 'GET',
          headers: {},
        });

        if (cancelled) {
          return;
        }

        if (payload.authenticated) {
          setAuthenticatedEmail(payload.email || '');
          setPhase('authenticated');
          setNotice('Admin session restored.');
          return;
        }

        setPhase('credentials');

        if (!payload.configured) {
          setError(
            'Admin auth is not fully configured yet. Add the server-side admin environment variables before using this page.',
          );
        }
      } catch (sessionError) {
        if (!cancelled) {
          setPhase('credentials');
          setError(sessionError.message);
        }
      }
    }

    checkSession();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleCredentialSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    setNotice('');

    try {
      const payload = await requestJson('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      setPhase(payload.requiresTwoFactor ? 'mfa' : 'authenticated');
      setAuthenticatedEmail(form.email.trim());
      setForm((current) => ({
        ...current,
        password: '',
        code: '',
      }));
      setNotice(payload.message || 'Primary verification complete. Finish the second step.');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setPending(false);
    }
  }

  async function handleCodeSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    setNotice('');

    try {
      const payload = await requestJson('/api/admin/verify-2fa', {
        method: 'POST',
        body: JSON.stringify({
          code: form.code,
        }),
      });

      setPhase('authenticated');
      setForm((current) => ({
        ...current,
        code: '',
      }));
      setNotice(payload.message || '2-step verification complete.');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setPending(false);
    }
  }

  async function handleLogout() {
    setPending(true);
    setError('');
    setNotice('');

    try {
      await requestJson('/api/admin/logout', {
        method: 'POST',
        body: JSON.stringify({}),
      });

      setAuthenticatedEmail('');
      setForm(initialForm);
      setPhase('credentials');
      setNotice('Admin session closed.');
    } catch (logoutError) {
      setError(logoutError.message);
    } finally {
      setPending(false);
    }
  }

  const isChecking = phase === 'checking';
  const isAuthenticated = phase === 'authenticated';

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroMain}>
            <span className={styles.eyebrow}>Admin Control Room</span>
            <h1 className={styles.title}>Secure operations before content changes go live.</h1>
            <p className={styles.subtitle}>
              The admin workspace now opens through a deliberate two-step flow and keeps the
              original management tools tucked behind an authenticated shell.
            </p>
          </div>

          <aside className={styles.heroAside}>
            <div className={styles.statusCard}>
              <span className={styles.statusLabel}>Access state</span>
              <strong className={styles.statusValue}>{getPhaseLabel(phase)}</strong>
              <span className={styles.statusMeta}>
                {authenticatedEmail || 'No active admin session'}
              </span>
            </div>

            <div className={styles.stackCard}>
              <span className={styles.stackLabel}>Security stack</span>
              <div className={styles.stackPills}>
                <span>Server auth</span>
                <span>TOTP MFA</span>
                <span>HttpOnly session</span>
              </div>
            </div>
          </aside>
        </section>

        <section className={styles.overviewGrid}>
          {overviewCards.map((card) => (
            <article key={card.label} className={styles.metricCard}>
              <span className={styles.metricLabel}>{card.label}</span>
              <strong className={styles.metricValue}>{card.value}</strong>
              <p className={styles.metricCopy}>{card.copy}</p>
            </article>
          ))}
        </section>

        <section className={styles.authLayout}>
          <article className={styles.authCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardEyebrow}>Access Gate</span>
              <h2 className={styles.cardTitle}>
                {phase === 'mfa' ? 'Finish 2-step verification' : 'Authenticate the admin workspace'}
              </h2>
              <p className={styles.cardCopy}>
                {phase === 'mfa'
                  ? 'Enter the 6-digit code from your authenticator app.'
                  : 'Use your admin email and password to start the secure sign-in flow.'}
              </p>
            </div>

            {error ? <p className={styles.errorBanner}>{error}</p> : null}
            {notice ? <p className={styles.noticeBanner}>{notice}</p> : null}

            {isChecking ? (
              <div className={styles.loadingState}>
                <div className={styles.loadingPulse} />
                <p>Checking for an existing authenticated session.</p>
              </div>
            ) : null}

            {!isChecking && phase !== 'mfa' && !isAuthenticated ? (
              <form className={styles.form} onSubmit={handleCredentialSubmit}>
                <label className={styles.field}>
                  <span>Email</span>
                  <input
                    autoComplete="username"
                    className={styles.input}
                    name="email"
                    onChange={updateField}
                    placeholder="admin@example.com"
                    type="email"
                    value={form.email}
                    required
                  />
                </label>

                <label className={styles.field}>
                  <span>Password</span>
                  <input
                    autoComplete="current-password"
                    className={styles.input}
                    name="password"
                    onChange={updateField}
                    placeholder="Enter your admin password"
                    type="password"
                    value={form.password}
                    required
                  />
                </label>

                <button className={styles.primaryButton} disabled={pending} type="submit">
                  {pending ? 'Verifying credentials...' : 'Continue to 2-step verification'}
                </button>
              </form>
            ) : null}

            {phase === 'mfa' ? (
              <form className={styles.form} onSubmit={handleCodeSubmit}>
                <label className={styles.field}>
                  <span>Authenticator code</span>
                  <input
                    autoComplete="one-time-code"
                    className={styles.input}
                    inputMode="numeric"
                    maxLength={6}
                    name="code"
                    onChange={updateField}
                    pattern="[0-9]{6}"
                    placeholder="123456"
                    type="text"
                    value={form.code}
                    required
                  />
                </label>

                <div className={styles.buttonRow}>
                  <button className={styles.primaryButton} disabled={pending} type="submit">
                    {pending ? 'Validating code...' : 'Unlock admin workspace'}
                  </button>
                  <button
                    className={styles.secondaryButton}
                    disabled={pending}
                    onClick={() => {
                      setPhase('credentials');
                      setForm((current) => ({
                        ...current,
                        code: '',
                      }));
                      setError('');
                      setNotice('');
                    }}
                    type="button"
                  >
                    Back
                  </button>
                </div>
              </form>
            ) : null}

            {isAuthenticated ? (
              <div className={styles.sessionCard}>
                <p className={styles.sessionText}>
                  Signed in as <strong>{authenticatedEmail || 'admin user'}</strong>
                </p>
                <div className={styles.buttonRow}>
                  <button className={styles.primaryButton} disabled={pending} onClick={handleLogout} type="button">
                    {pending ? 'Signing out...' : 'Sign out'}
                  </button>
                </div>
              </div>
            ) : null}
          </article>

          <aside className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardEyebrow}>Release Notes</span>
              <h2 className={styles.cardTitle}>What changed in this admin refresh</h2>
            </div>

            <div className={styles.highlightList}>
              {securityHighlights.map((item) => (
                <article key={item.title} className={styles.highlightItem}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>

            <div className={styles.checklist}>
              <h3>Launch checklist</h3>
              <ul>
                {launchChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className={styles.workspaceShell}>
          <div className={styles.workspaceHeader}>
            <div>
              <span className={styles.cardEyebrow}>Workspace</span>
              <h2 className={styles.workspaceTitle}>Existing admin tools, now behind the auth wall</h2>
            </div>
            <p className={styles.workspaceCopy}>
              The original admin implementation stays intact and only loads after authentication.
            </p>
          </div>

          <div className={styles.workspaceFrame}>
            {isAuthenticated ? (
              <Suspense
                fallback={
                  <div className={styles.loadingState}>
                    <div className={styles.loadingPulse} />
                    <p>Loading the admin workspace.</p>
                  </div>
                }
              >
                <div className={styles.legacyMount}>
                  <AdminPanelLegacy />
                </div>
              </Suspense>
            ) : (
              <div className={styles.lockedState}>
                <strong>Admin workspace locked</strong>
                <p>Finish both authentication steps to load the existing management panel.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
