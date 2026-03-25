import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useProfileStore from '../store/profileStore';
import { extractGithubUsername, importGithubProjects } from '../utils/githubProjects';
import styles from './Projects.module.css';

function formatDate(value) {
  if (!value) return 'Recently updated';

  try {
    return new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return 'Recently updated';
  }
}

function languageTone(language) {
  const label = (language || '').toLowerCase();

  if (label.includes('python')) return styles.python;
  if (label.includes('type')) return styles.typescript;
  if (label.includes('java')) return styles.javascript;
  if (label.includes('html')) return styles.html;
  if (label.includes('mern')) return styles.mern;
  return styles.defaultTone;
}

function ProjectCard({ item, featured = false }) {
  const tone = languageTone(item.language);
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = !imageFailed ? item.imageUrl : '';

  return (
    <article className={`${featured ? styles.featureCard : styles.projectCard} ${tone} surface-panel${featured ? '' : '-light'} notched-sm`}>
      <div className={styles.mediaShell}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={item.imageAlt || `${item.name} project preview`}
            className={styles.mediaImage}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className={styles.mediaFallback}>
            <strong>{item.repoName}</strong>
            <span>{item.language}</span>
          </div>
        )}

        <div className={styles.mediaScrim} />

        <div className={styles.cardTop}>
          <span>{item.language}</span>
          <small>{formatDate(item.updatedAt)}</small>
        </div>

        <div className={styles.mediaBadge}>{item.liveUrl ? 'Live build' : 'Source repo'}</div>
      </div>

      <div className={styles.cardBody}>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>

      <div className={styles.metricsRow}>
        <span className={styles.statChip}>Stars {item.stars || 0}</span>
        <span className={styles.statChip}>Forks {item.forks || 0}</span>
        {item.liveUrl ? <span className={styles.statChip}>Deployed</span> : null}
      </div>

      <div className={styles.metaRow}>
        {item.topics?.slice(0, 3).map((topic) => (
          <span key={topic} className={styles.topicChip}>
            {topic}
          </span>
        ))}
      </div>

      <div className={styles.cardActions}>
        <a href={item.repoUrl} target="_blank" rel="noreferrer" className={featured ? 'btn-outline-dark' : 'btn-outline-light'}>
          GitHub repo
        </a>
        {item.liveUrl ? (
          <a href={item.liveUrl} target="_blank" rel="noreferrer" className="btn-lime">
            Live demo
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects({ preview = false }) {
  const { profile } = useProfileStore();
  const projectsUi = profile.ui?.projects || {};
  const featuredNames = useMemo(() => profile.projects?.featuredRepoNames || [], [profile.projects?.featuredRepoNames]);
  const username = extractGithubUsername(profile.projects?.githubUsername || profile.projects?.githubUrl || profile.contact.github);
  const fallbackItems = useMemo(() => profile.projects?.items || [], [profile.projects?.items]);
  const [projects, setProjects] = useState(fallbackItems);
  const [status, setStatus] = useState(fallbackItems.length ? 'ready' : 'loading');

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      if (!username) {
        setProjects(fallbackItems);
        setStatus('ready');
        return;
      }

      setStatus(fallbackItems.length ? 'refreshing' : 'loading');

      try {
        const imported = await importGithubProjects(username, {
          includeForks: profile.projects?.includeForks,
          featuredNames,
        });

        if (!cancelled) {
          setProjects(imported.length ? imported : fallbackItems);
          setStatus('ready');
        }
      } catch (error) {
        console.warn('Unable to load GitHub projects', error);
        if (!cancelled) {
          setProjects(fallbackItems);
          setStatus('error');
        }
      }
    };

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, [fallbackItems, featuredNames, profile.projects?.includeForks, username]);

  const visibleProjects = projects.length ? projects : fallbackItems;
  const featuredProjects = useMemo(
    () => {
      const explicit = visibleProjects.filter((item) => item.featured).slice(0, 3);
      return explicit.length ? explicit : visibleProjects.slice(0, 3);
    },
    [visibleProjects],
  );
  const archiveProjects = useMemo(() => {
    const featuredIds = new Set(featuredProjects.map((item) => item.id));
    return visibleProjects.filter((item) => !featuredIds.has(item.id));
  }, [featuredProjects, visibleProjects]);
  const showcaseProjects = preview ? featuredProjects.slice(0, 3) : featuredProjects;

  return (
    <section id="projects" className={`section-shell ${styles.projects}`} data-surface="cream">
      <div className={`container ${styles.header}`}>
        <div>
          <span className="section-kicker is-lime">{projectsUi.kicker || 'Project architecture'}</span>
          <h2 className={styles.title}>
            {projectsUi.title || 'Codebases with'}
            <br />
            <span className="display-italics">{projectsUi.titleAccent || 'real delivery weight.'}</span>
          </h2>
        </div>

        <div className={styles.headerSide}>
          <p className={styles.copy}>
            {projectsUi.copy || 'Imported from GitHub and presented like a premium case-study system: featured builds first, full project library after that.'}
          </p>
          <div className={styles.sourceBadge}>
            <span>{projectsUi.sourceLabel || 'Live GitHub import'}</span>
            <strong>{username || 'GitHub source'}</strong>
            <small>{status === 'loading' ? 'Syncing projects...' : status === 'error' ? 'Using saved fallback data' : 'Repository sync ready'}</small>
          </div>
        </div>
      </div>

      <div className={`container ${styles.featuredBlock}`}>
        <div className={styles.blockHeader}>
          <div>
            <span className="section-kicker is-lime">{projectsUi.featuredKicker || 'Featured builds'}</span>
            <h3>{projectsUi.featuredTitle || 'Recent flagship projects'}</h3>
          </div>
          <p>{projectsUi.featuredCopy || 'The strongest repositories surface first with live links, repo links, stack cues, and status metadata.'}</p>
        </div>

        <div className={styles.featuredGrid}>
          {showcaseProjects.map((item) => (
            <ProjectCard key={item.id} item={item} featured />
          ))}
        </div>
      </div>

      {preview ? (
        <div className={`container ${styles.previewAction}`}>
          <Link to="/projects" className="btn-outline-light">
            {projectsUi.pageCtaLabel || 'Open full project archive'}
          </Link>
        </div>
      ) : null}

      {!preview ? (
        <div className={`container ${styles.archiveBlock}`}>
          <div className={styles.blockHeader}>
            <div>
              <span className="section-kicker is-lime">{projectsUi.archiveKicker || 'Full project archive'}</span>
              <h3>{projectsUi.archiveTitle || 'Every major build in one place'}</h3>
            </div>
            <p>{projectsUi.archiveCopy || 'The rest of the GitHub portfolio stays visible in a dense browsing grid so nothing important gets buried.'}</p>
          </div>

          <div className={styles.archiveGrid}>
            {archiveProjects.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
