import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AdminAnalyticsPanel from '../components/admin/AdminAnalyticsPanel';
import AdminAssistantPanel from '../components/admin/AdminAssistantPanel';
import AdminContentPanel from '../components/admin/AdminContentPanel';
import AdminOverviewPanel from '../components/admin/AdminOverviewPanel';
import AdminSeoPanel from '../components/admin/AdminSeoPanel';
import { Field } from '../components/admin/AdminFields';
import { CONTENT_PAGES, PANELS, createCaptcha, deepClone, downloadJson, matchesSearch, setDeepValue } from '../components/admin/adminUtils';
import { mediaLibrary } from '../data/mediaLibrary';
import useAnalyticsStore from '../store/analyticsStore';
import useProfileStore from '../store/profileStore';
import { extractGithubUsername, importGithubProjects } from '../utils/githubProjects';
import { buildAdminSuggestions, buildSearchPreview, createKeywordList, createSeoDescription, createSeoTitle, evaluateSeo } from '../utils/profileAi';
import styles from './AdminPage.module.css';

const AUTH_KEY = 'adarsh_admin_auth';
const ADMIN_EMAIL = 'adarsh.kumar.808168@gmail.com';
const ADMIN_PASS = '@Adarshami8081';

export default function AdminPanelLegacy() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    profile,
    updateField,
    updatePath,
    updateProfile,
    addArrayItem,
    updateArrayItem,
    deleteArrayItem,
    moveArrayItem,
    replaceProfile,
    resetToDefault,
  } = useProfileStore();
  const { analytics, visitors, clearVisitors, clearAnalytics } = useAnalyticsStore();
  const fileInputRef = useRef(null);
  const [auth, setAuth] = useState(() => sessionStorage.getItem(AUTH_KEY) === 'true');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [captcha, setCaptcha] = useState(createCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const [notice, setNotice] = useState(null);
  const [rawProfile, setRawProfile] = useState(() => JSON.stringify(profile, null, 2));
  const [rawDirty, setRawDirty] = useState(false);
  const [projectsSyncing, setProjectsSyncing] = useState(false);

  const pathParts = useMemo(
    () => location.pathname.replace(/^\/admin\/?/, '').split('/').filter(Boolean),
    [location.pathname],
  );
  const panel = PANELS.some((item) => item.id === pathParts[0]) ? pathParts[0] : 'overview';
  const contentSection = CONTENT_PAGES.some((item) => item.id === pathParts[1]) ? pathParts[1] : 'hero';

  useEffect(() => {
    if (!rawDirty) {
      setRawProfile(JSON.stringify(profile, null, 2));
    }
  }, [profile, rawDirty]);

  useEffect(() => {
    if (!auth) return;

    const validPanel = PANELS.some((item) => item.id === pathParts[0]);
    const isRootAdmin = location.pathname === '/admin' || location.pathname === '/admin/';

    if (isRootAdmin || !validPanel) {
      navigate('/admin/overview', { replace: true });
      return;
    }

    if (panel === 'content' && !CONTENT_PAGES.some((item) => item.id === pathParts[1])) {
      navigate('/admin/content/hero', { replace: true });
    }
  }, [auth, location.pathname, navigate, panel, pathParts]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const preview = useMemo(() => buildSearchPreview(profile), [profile]);
  const seoScore = useMemo(() => evaluateSeo(profile), [profile]);
  const suggestions = useMemo(() => buildAdminSuggestions(profile), [profile]);
  const filteredSuggestions = useMemo(
    () => suggestions.filter((item) => matchesSearch(item, deferredQuery)),
    [suggestions, deferredQuery],
  );
  const filteredVisitors = useMemo(
    () => visitors.filter((item) => matchesSearch(item, deferredQuery)),
    [visitors, deferredQuery],
  );
  const collectionCount =
    profile.skills.length +
    profile.experience.length +
    (profile.projects?.items?.length || 0) +
    profile.gallery.length +
    profile.institutions.length +
    profile.certifications.length +
    profile.clients.length +
    profile.statsBand.length +
    (profile.hero.stats?.length || 0);
  const currentPanel = PANELS.find((item) => item.id === panel) || PANELS[0];
  const currentContentPage = CONTENT_PAGES.find((item) => item.id === contentSection) || CONTENT_PAGES[0];
  const heroStats = profile.hero.stats || [];
  const navLinks = profile.ui?.nav?.links || [];

  const showNotice = (text, tone = 'success') => setNotice({ text, tone });

  const applyPatches = (patches, successText) => {
    if (!patches.length) {
      showNotice('No actionable suggestions in that selection yet.', 'warning');
      return;
    }

    updateProfile((current) => {
      const next = deepClone(current);
      patches.forEach((patch) => setDeepValue(next, patch.path, patch.value));
      return next;
    });

    showNotice(successText || 'Changes applied.');
  };

  const generateSeoBaseline = () =>
    applyPatches(
      [
        { path: 'seo.title', value: createSeoTitle(profile) },
        { path: 'seo.description', value: createSeoDescription(profile) },
        { path: 'seo.keywords', value: createKeywordList(profile) },
        { path: 'seo.ogTitle', value: profile.seo.ogTitle || createSeoTitle(profile) },
        { path: 'seo.ogDescription', value: profile.seo.ogDescription || createSeoDescription(profile) },
        { path: 'seo.ogImageRef', value: profile.seo.ogImageRef || profile.hero.media?.portrait || 'hero-portrait' },
        { path: 'seo.twitterTitle', value: profile.seo.twitterTitle || createSeoTitle(profile) },
        { path: 'seo.twitterDescription', value: profile.seo.twitterDescription || createSeoDescription(profile) },
      ],
      'SEO baseline generated.',
    );

  const handleLogin = (event) => {
    event.preventDefault();

    if (email !== ADMIN_EMAIL || pass !== ADMIN_PASS) {
      showNotice('Invalid admin credentials.', 'error');
      setCaptcha(createCaptcha());
      setCaptchaInput('');
      return;
    }

    if (Number(captchaInput) !== captcha.left + captcha.right) {
      showNotice('Captcha mismatch. Try again.', 'error');
      setCaptcha(createCaptcha());
      setCaptchaInput('');
      return;
    }

    sessionStorage.setItem(AUTH_KEY, 'true');
    setAuth(true);
    showNotice('Control room unlocked.');
  };

  const handleRawApply = () => {
    try {
      replaceProfile(JSON.parse(rawProfile));
      setRawDirty(false);
      showNotice('Raw profile JSON applied.');
    } catch {
      showNotice('Raw profile contains invalid JSON.', 'error');
    }
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      replaceProfile(JSON.parse(await file.text()));
      setRawDirty(false);
      showNotice('Profile JSON imported.');
    } catch {
      showNotice('Unable to import that JSON file.', 'error');
    } finally {
      event.target.value = '';
    }
  };

  const handleImportProjects = async () => {
    const username = extractGithubUsername(profile.projects?.githubUsername || profile.projects?.githubUrl || profile.contact.github);

    if (!username) {
      showNotice('Add a GitHub username first.', 'error');
      return;
    }

    setProjectsSyncing(true);

    try {
      const items = await importGithubProjects(username, {
        includeForks: profile.projects?.includeForks,
        featuredNames: profile.projects?.featuredRepoNames || [],
      });

      updateProfile((current) => ({
        ...current,
        projects: {
          ...current.projects,
          githubUsername: username,
          githubUrl: `https://github.com/${username}`,
          lastImportedAt: new Date().toISOString(),
          items,
        },
      }));

      showNotice(`Imported ${items.length} GitHub projects.`);
    } catch (error) {
      console.warn('Unable to import GitHub projects', error);
      showNotice('GitHub import failed. Check the username or try again in a moment.', 'error');
    } finally {
      setProjectsSyncing(false);
    }
  };

  const handlePanelNavigate = (panelId) => {
    navigate(panelId === 'content' ? `/admin/content/${contentSection || 'hero'}` : `/admin/${panelId}`);
  };

  if (!auth) {
    return (
      <div className={styles.authShell}>
        <div className={styles.authGlow} />
        <div className={`${styles.authPanel} surface-panel notched-lg`}>
          <div className={styles.authHeader}>
            <span className={styles.authKicker}>Local Control Room</span>
            <h1>Dynamic portfolio studio</h1>
            <p>One place for content CRUD, SEO tuning, AI guidance, and analytics.</p>
          </div>

          <form className={styles.authForm} onSubmit={handleLogin}>
            <Field label="Admin email" value={email} onChange={setEmail} placeholder="name@example.com" />
            <Field label="Password" type="password" value={pass} onChange={setPass} placeholder="Enter password" />
            <Field label={`Security check: ${captcha.left} + ${captcha.right}`} type="number" value={captchaInput} onChange={setCaptchaInput} placeholder="Enter the sum" />

            {notice ? <div className={`${styles.notice} ${notice.tone === 'error' ? styles.noticeError : styles.noticeSuccess}`}>{notice.text}</div> : null}

            <div className={styles.authActions}>
              <button type="submit" className="btn-lime">
                Enter studio
              </button>
              <a href="/" className="btn-outline-dark">
                Back to site
              </a>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminShell}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <div className={styles.brandLockup}>
            <span>{profile.ui?.nav?.brandMark || 'AK'}</span>
            <div>
              <strong>Future CMS</strong>
              <small>{profile.hero.name}</small>
            </div>
          </div>
          <div className={styles.sidebarCopy}>
            <p>Changes save locally in the browser and update the live portfolio instantly.</p>
          </div>
        </div>

        <nav className={styles.sidebarNav}>
          {PANELS.map((item, index) => (
            <button key={item.id} type="button" className={`${styles.navButton} ${panel === item.id ? styles.navButtonActive : ''}`} onClick={() => handlePanelNavigate(item.id)}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className={`${styles.sidebarPanel} surface-panel notched`}>
          <small>Quick actions</small>
          <button type="button" className={styles.sidebarAction} onClick={() => downloadJson('adarsh-profile.json', profile)}>
            Export JSON
          </button>
          <button type="button" className={styles.sidebarAction} onClick={() => fileInputRef.current?.click()}>
            Import JSON
          </button>
          <button type="button" className={styles.sidebarAction} onClick={() => window.open('/', '_blank', 'noopener')}>
            Open site
          </button>
          <button
            type="button"
            className={styles.sidebarAction}
            onClick={() => {
              resetToDefault();
              setRawDirty(false);
              showNotice('Profile reset to defaults.', 'warning');
            }}
          >
            Reset defaults
          </button>
          <button
            type="button"
            className={styles.sidebarActionDanger}
            onClick={() => {
              sessionStorage.removeItem(AUTH_KEY);
              setAuth(false);
              setEmail('');
              setPass('');
              setCaptcha(createCaptcha());
              setCaptchaInput('');
            }}
          >
            Log out
          </button>
        </div>
      </aside>

      <main className={styles.workspace}>
        <header className={styles.topbar}>
          <div>
            <p className={styles.topbarKicker}>AI-enabled control room</p>
            <h1>{panel === 'content' ? currentContentPage.label : currentPanel.label}</h1>
            <p>{panel === 'content' ? `Edit the ${currentContentPage.title.toLowerCase()} without scrolling through unrelated sections.` : currentPanel.copy}</p>
          </div>

          <div className={styles.topbarTools}>
            <label className={styles.searchField}>
              <span>Search content</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search entries, metadata, visitors..." />
            </label>

            <button type="button" className="btn-lime" onClick={() => applyPatches(filteredSuggestions.flatMap((item) => item.patches), 'Visible AI suggestions applied.')}>
              Apply AI fixes
            </button>
          </div>
        </header>

        {notice ? (
          <div className={`${styles.notice} ${notice.tone === 'error' ? styles.noticeError : notice.tone === 'warning' ? styles.noticeWarning : styles.noticeSuccess}`}>
            {notice.text}
          </div>
        ) : null}

        {panel === 'overview' ? <AdminOverviewPanel collectionCount={collectionCount} preview={preview} profile={profile} seoScore={seoScore} suggestions={suggestions} onGenerateSeo={generateSeoBaseline} onOpenContent={() => navigate('/admin/content/hero')} /> : null}
        {panel === 'content' ? <AdminContentPanel section={contentSection} sections={CONTENT_PAGES} onSectionChange={(nextSection) => navigate(`/admin/content/${nextSection}`)} heroStats={heroStats} navLinks={navLinks} profile={profile} query={deferredQuery} updateField={updateField} updatePath={updatePath} addArrayItem={addArrayItem} updateArrayItem={updateArrayItem} deleteArrayItem={deleteArrayItem} moveArrayItem={moveArrayItem} rawProfile={rawProfile} setRawProfile={setRawProfile} setRawDirty={setRawDirty} onApplyRaw={handleRawApply} onImportProjects={handleImportProjects} projectsSyncing={projectsSyncing} /> : null}
        {panel === 'seo' ? <AdminSeoPanel preview={preview} profile={profile} seoScore={seoScore} onGenerateBaseline={generateSeoBaseline} onApplySuggestions={() => applyPatches(filteredSuggestions.flatMap((item) => item.patches), 'SEO suggestions applied.')} updateField={updateField} /> : null}
        {panel === 'assistant' ? <AdminAssistantPanel suggestions={filteredSuggestions} onApplyAll={() => applyPatches(filteredSuggestions.flatMap((item) => item.patches), 'All visible suggestions applied.')} onApplyOne={(item) => applyPatches(item.patches, `${item.title} applied.`)} onGenerateTitle={() => updateField('seo', 'title', createSeoTitle(profile))} onGenerateDescription={() => updateField('seo', 'description', createSeoDescription(profile))} onGenerateKeywords={() => updateField('seo', 'keywords', createKeywordList(profile))} /> : null}
        {panel === 'analytics' ? <AdminAnalyticsPanel analytics={analytics} deferredQuery={deferredQuery} visitors={filteredVisitors} onClearVisitors={clearVisitors} onResetAnalytics={clearAnalytics} /> : null}

        <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={handleImportFile} />
        <datalist id="admin-media-library">
          {mediaLibrary.map((item) => (
            <option key={item.id} value={item.id}>
              {item.type}
            </option>
          ))}
        </datalist>
      </main>
    </div>
  );
}
