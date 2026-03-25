const CACHE_TTL = 1000 * 60 * 60 * 6;

function createCacheKey(username, includeForks) {
  return `github_projects_${username}_${includeForks ? 'forks' : 'clean'}`;
}

export function extractGithubUsername(value) {
  if (!value) return '';

  const trimmed = value.trim().replace(/\/+$/, '');
  const match = trimmed.match(/github\.com\/([^/]+)/i);
  return match ? match[1] : trimmed.replace(/^@/, '');
}

function prettifyRepoName(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function fallbackDescription(repo) {
  if (repo.homepage) {
    return `${prettifyRepoName(repo.name)} is a deployed project connected to a live build.`;
  }

  if (repo.language) {
    return `${prettifyRepoName(repo.name)} is a ${repo.language}-based repository imported from GitHub.`;
  }

  return `${prettifyRepoName(repo.name)} is a GitHub project imported from the live portfolio source.`;
}

function createGithubPreviewImage(owner, repoName) {
  if (!owner || !repoName) return '';
  return `https://opengraph.githubassets.com/1/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`;
}

function projectScore(repo, featuredNames) {
  let score = 0;
  const updatedAt = new Date(repo.updated_at || 0).getTime();

  if (featuredNames.includes(repo.name)) score += 1000;
  if (repo.homepage) score += 120;
  if (repo.description) score += 80;
  if (repo.language) score += 40;
  score += Math.floor(updatedAt / 100000000);
  score += (repo.stargazers_count || 0) * 25;
  score += (repo.forks_count || 0) * 18;

  return score;
}

export function normalizeGithubRepo(repo, featuredNames = []) {
  const owner = repo.owner?.login || '';
  const previewImage = createGithubPreviewImage(owner, repo.name);

  return {
    id: `project-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${repo.id || Date.now()}`,
    name: prettifyRepoName(repo.name),
    repoName: repo.name,
    description: repo.description?.trim() || fallbackDescription(repo),
    repoUrl: repo.html_url,
    liveUrl: repo.homepage || '',
    language: repo.language || 'Web product',
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    updatedAt: repo.updated_at,
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    featured: featuredNames.includes(repo.name),
    imageUrl: previewImage,
    imageAlt: `${prettifyRepoName(repo.name)} GitHub repository preview`,
  };
}

export function prepareGithubProjects(repos, username, { includeForks = false, featuredNames = [] } = {}) {
  const items = repos
    .filter((repo) => !repo.archived)
    .filter((repo) => includeForks || !repo.fork)
    .filter((repo) => repo.name.toLowerCase() !== username.toLowerCase())
    .sort((left, right) => projectScore(right, featuredNames) - projectScore(left, featuredNames))
    .map((repo) => normalizeGithubRepo(repo, featuredNames));

  // Deduplicate IDs so React never encounters duplicate keys
  const seen = new Set();
  return items.map((item) => {
    let uniqueId = item.id;
    let counter = 2;
    while (seen.has(uniqueId)) {
      uniqueId = `${item.id}-${counter}`;
      counter += 1;
    }
    seen.add(uniqueId);
    return uniqueId === item.id ? item : { ...item, id: uniqueId };
  });
}

export async function importGithubProjects(usernameInput, options = {}) {
  const username = extractGithubUsername(usernameInput);
  if (!username) return [];

  const includeForks = Boolean(options.includeForks);
  const featuredNames = Array.isArray(options.featuredNames) ? options.featuredNames.filter(Boolean) : [];
  const cacheKey = createCacheKey(username, includeForks);

  try {
    const rawCache = localStorage.getItem(cacheKey);
    if (rawCache) {
      const cached = JSON.parse(rawCache);
      if (Date.now() - cached.timestamp < CACHE_TTL) {
        return prepareGithubProjects(cached.items, username, { includeForks, featuredNames });
      }
    }
  } catch (error) {
    console.warn('Unable to read GitHub project cache', error);
  }

  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub import failed with status ${response.status}`);
  }

  const repos = await response.json();
  const items = prepareGithubProjects(repos, username, { includeForks, featuredNames });

  try {
    localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), items: repos }));
  } catch (error) {
    console.warn('Unable to cache GitHub projects', error);
  }

  return items;
}
