export const PANELS = [
  { id: 'overview', label: 'Overview', copy: 'Studio status, media registry, and live search preview.' },
  { id: 'content', label: 'Content', copy: 'CRUD controls for sections, lists, copy blocks, and raw profile JSON.' },
  { id: 'seo', label: 'SEO', copy: 'Metadata, social cards, canonical settings, and search-readiness.' },
  { id: 'assistant', label: 'AI Assistant', copy: 'Local suggestions generated from your live content and metadata.' },
  { id: 'analytics', label: 'Analytics', copy: 'Traffic, consent captures, and visitor telemetry.' },
];

export const CONTENT_PAGES = [
  { id: 'hero', label: 'Hero', title: 'Hero and navigation' },
  { id: 'results', label: 'Results', title: 'Stats and marquee band' },
  { id: 'skills', label: 'Skills', title: 'Capabilities section' },
  { id: 'experience', label: 'Experience', title: 'Timeline section' },
  { id: 'projects', label: 'Projects', title: 'GitHub-powered project section' },
  { id: 'gallery', label: 'Gallery', title: 'Proof wall section' },
  { id: 'media', label: 'Media', title: 'Expanded media showcase' },
  { id: 'proof', label: 'Proof', title: 'Institutions, certifications, and clients' },
  { id: 'contact', label: 'Contact', title: 'Contact and footer section' },
  { id: 'advanced', label: 'Advanced', title: 'Raw profile and import/export tools' },
];

export const GALLERY_LAYOUT_OPTIONS = [
  { value: 'feature', label: 'Feature' },
  { value: 'video', label: 'Video' },
  { value: 'small', label: 'Small' },
  { value: 'wide', label: 'Wide' },
];

export const MEDIA_TYPE_OPTIONS = [
  { value: 'image', label: 'Image' },
  { value: 'video', label: 'Video' },
];

export const ROBOTS_OPTIONS = [
  { value: 'index, follow', label: 'Index and follow' },
  { value: 'noindex, follow', label: 'No index, follow' },
  { value: 'index, nofollow', label: 'Index, nofollow' },
  { value: 'noindex, nofollow', label: 'No index, nofollow' },
];

export function createCaptcha() {
  return {
    left: Math.floor(Math.random() * 10) + 1,
    right: Math.floor(Math.random() * 10) + 1,
  };
}

export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function asNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function setDeepValue(target, path, value) {
  const keys = path.split('.');
  let cursor = target;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }

    cursor[key] = Array.isArray(cursor[key]) ? [...cursor[key]] : { ...(cursor[key] || {}) };
    cursor = cursor[key];
  });
}

export function reorder(items, index, direction) {
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= items.length) return items;

  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function downloadJson(fileName, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function matchesSearch(value, search) {
  if (!search) return true;
  return JSON.stringify(value).toLowerCase().includes(search);
}
