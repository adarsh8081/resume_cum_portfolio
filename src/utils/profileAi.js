function unique(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function trimToLength(value, max) {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trim()}...`;
}

export function createSeoTitle(profile) {
  const base = `${profile.hero.name} | AI / ML Trainer | IBM Faculty`;
  return trimToLength(base, 60);
}

export function createSeoDescription(profile) {
  const stats = profile.hero.stats || [];
  const learners = stats.find((item) => item.label.toLowerCase().includes('learner'));
  const institutions = stats.find((item) => item.label.toLowerCase().includes('institution'));
  const states = stats.find((item) => item.label.toLowerCase().includes('state'));

  const sentence = `${profile.hero.name} is an AI / ML trainer and Azure AI certified engineer with ${learners ? `${learners.value / learners.divisor}${learners.suffix} learners` : 'high-volume learner impact'}, ${institutions ? `${institutions.value}${institutions.suffix} institutions` : 'institution reach'}, and ${states ? `${states.value}${states.suffix} states` : 'pan-India delivery'}.`;
  return trimToLength(sentence, 155);
}

export function createKeywordList(profile) {
  const skillWords = profile.skills.flatMap((item) => item.tags.slice(0, 3));
  const clientWords = profile.clients.map((item) => item.name);
  const seed = [
    'AI trainer India',
    'Machine learning trainer',
    'Generative AI trainer',
    'Azure AI trainer',
    ...skillWords,
    ...clientWords,
    profile.hero.name,
  ];

  return unique(seed).slice(0, 14).join(', ');
}

export function createHeroEyebrow() {
  return 'IBM faculty / Azure AI certified / AI training delivery / India';
}

export function createPrimaryCta(profile) {
  return profile.experience.length > 5 ? 'View track record' : 'View experience';
}

export function createSecondaryCta() {
  return 'Book a training batch';
}

export function evaluateSeo(profile) {
  const titleLength = (profile.seo.title || '').length;
  const descLength = (profile.seo.description || '').length;
  let score = 100;

  if (titleLength < 35 || titleLength > 65) score -= 15;
  if (descLength < 110 || descLength > 165) score -= 20;
  if (!(profile.seo.keywords || '').trim()) score -= 10;
  if (!(profile.seo.ogImage || profile.seo.ogImageRef)) score -= 12;
  if (!(profile.seo.canonicalUrl || '').trim()) score -= 8;
  if (!(profile.meta.siteUrl || '').trim()) score -= 8;

  return {
    score: Math.max(score, 0),
    titleLength,
    descLength,
  };
}

export function buildAdminSuggestions(profile) {
  const suggestions = [];
  const seoAudit = evaluateSeo(profile);

  if (seoAudit.titleLength < 35 || seoAudit.titleLength > 65) {
    suggestions.push({
      id: 'seo-title',
      priority: 'high',
      group: 'SEO',
      title: 'Tighten the SEO title',
      description: 'Search titles perform better when they stay inside the typical 50-60 character range and foreground your role clearly.',
      patches: [{ path: 'seo.title', value: createSeoTitle(profile) }],
    });
  }

  if (seoAudit.descLength < 110 || seoAudit.descLength > 165) {
    suggestions.push({
      id: 'seo-description',
      priority: 'high',
      group: 'SEO',
      title: 'Rewrite the meta description',
      description: 'The description should read like a compact pitch with proof points, location, and a clear role signal.',
      patches: [{ path: 'seo.description', value: createSeoDescription(profile) }],
    });
  }

  if (!(profile.seo.keywords || '').trim()) {
    suggestions.push({
      id: 'seo-keywords',
      priority: 'medium',
      group: 'SEO',
      title: 'Generate keyword coverage',
      description: 'Keywords help your metadata stay aligned with the services and technologies already present across the site.',
      patches: [{ path: 'seo.keywords', value: createKeywordList(profile) }],
    });
  }

  if (!(profile.seo.ogImage || profile.seo.ogImageRef)) {
    suggestions.push({
      id: 'seo-og-image',
      priority: 'medium',
      group: 'SEO',
      title: 'Attach a social preview image',
      description: 'Open Graph and Twitter cards should use a strong visual by default so shares look deliberate.',
      patches: [{ path: 'seo.ogImageRef', value: profile.hero.media?.portrait || 'hero-portrait' }],
    });
  }

  if ((profile.hero.eyebrow || '').length < 24) {
    suggestions.push({
      id: 'hero-eyebrow',
      priority: 'medium',
      group: 'Content',
      title: 'Sharpen the hero eyebrow',
      description: 'The opening label should quickly establish authority, geography, and specialization.',
      patches: [{ path: 'hero.eyebrow', value: createHeroEyebrow() }],
    });
  }

  if ((profile.hero.ctaPrimary?.label || '').length > 18) {
    suggestions.push({
      id: 'hero-cta-primary',
      priority: 'low',
      group: 'Content',
      title: 'Make the primary CTA punchier',
      description: 'Shorter action labels feel more premium and read better in compact button UI.',
      patches: [{ path: 'hero.ctaPrimary.label', value: createPrimaryCta(profile) }],
    });
  }

  if ((profile.hero.ctaSecondary?.label || '').length > 18) {
    suggestions.push({
      id: 'hero-cta-secondary',
      priority: 'low',
      group: 'Content',
      title: 'Strengthen the secondary CTA',
      description: 'Secondary actions work best when they describe a concrete next step instead of a generic contact label.',
      patches: [{ path: 'hero.ctaSecondary.label', value: createSecondaryCta() }],
    });
  }

  if (profile.gallery.length < 5) {
    suggestions.push({
      id: 'gallery-density',
      priority: 'medium',
      group: 'Content',
      title: 'Add one more proof tile',
      description: 'This design language benefits from a denser gallery wall so the proof section feels like a campaign rather than a single photo strip.',
      patches: [],
    });
  }

  return suggestions;
}

export function buildSearchPreview(profile) {
  return {
    title: profile.seo.title || createSeoTitle(profile),
    url: profile.seo.canonicalUrl || profile.meta.siteUrl || 'https://example.com/',
    description: profile.seo.description || createSeoDescription(profile),
  };
}
