import { useEffect } from 'react';
import useProfileStore from '../store/profileStore';
import { resolveMediaSource } from '../data/mediaLibrary';
import { createSeoDescription, createSeoTitle } from '../utils/profileAi';

function ensureMeta(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

function ensureLink(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

export default function SeoManager({ page = {} }) {
  const { profile } = useProfileStore();

  useEffect(() => {
    const title = page.title || profile.seo.title || createSeoTitle(profile);
    const description = page.description || profile.seo.description || createSeoDescription(profile);
    const keywords = profile.seo.keywords || '';
    const robots = page.robots || profile.seo.robots || 'index, follow';
    const canonical = page.canonicalUrl || profile.seo.canonicalUrl || window.location.href;
    const siteName = profile.meta.siteTitle || profile.hero.name;
    const author = profile.meta.author || profile.hero.name;
    const ogTitle = page.ogTitle || profile.seo.ogTitle || title;
    const ogDescription = page.ogDescription || profile.seo.ogDescription || description;
    const twitterTitle = page.twitterTitle || profile.seo.twitterTitle || ogTitle;
    const twitterDescription = page.twitterDescription || profile.seo.twitterDescription || ogDescription;

    const resolvedOgMedia =
      (page.ogImage && resolveMediaSource(page.ogImage)) ||
      (page.ogImageRef && resolveMediaSource(page.ogImageRef)) ||
      (profile.seo.ogImage && resolveMediaSource(profile.seo.ogImage)) ||
      (profile.seo.ogImageRef && resolveMediaSource(profile.seo.ogImageRef)) ||
      (profile.hero.media?.portrait && resolveMediaSource(profile.hero.media.portrait));

    const ogImage = resolvedOgMedia?.src || '';

    document.title = title;

    ensureMeta('meta[name="description"]', { name: 'description', content: description });
    ensureMeta('meta[name="keywords"]', { name: 'keywords', content: keywords });
    ensureMeta('meta[name="robots"]', { name: 'robots', content: robots });
    ensureMeta('meta[name="author"]', { name: 'author', content: author });

    ensureMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    ensureMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    ensureMeta('meta[property="og:title"]', { property: 'og:title', content: ogTitle });
    ensureMeta('meta[property="og:description"]', { property: 'og:description', content: ogDescription });
    ensureMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });
    ensureMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: siteName });
    ensureMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_IN' });

    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: twitterTitle });
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: twitterDescription });
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: page.twitterImage || profile.seo.twitterImage || ogImage });

    ensureLink('link[rel="canonical"]', { rel: 'canonical', href: canonical });

    const personSchema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.hero.name,
      jobTitle: profile.hero.eyebrow,
      description,
      email: profile.contact.email,
      telephone: profile.contact.phone,
      url: canonical,
      image: ogImage,
      sameAs: [profile.contact.linkedin, profile.contact.github].filter(Boolean),
      knowsAbout: profile.skills.flatMap((item) => item.tags.slice(0, 4)).slice(0, 20),
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
    };

    let script = document.head.querySelector('script[data-schema="person"]');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.schema = 'person';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(personSchema);
  }, [page, profile]);

  return null;
}
