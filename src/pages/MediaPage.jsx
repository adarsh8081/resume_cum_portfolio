import SeoManager from '../components/SeoManager';
import MediaShowcase from '../sections/MediaShowcase';
import useProfileStore from '../store/profileStore';

export default function MediaPage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | Media Showcase`,
          description: 'See the full visual archive with portraits, campus frames, and motion reels in a dedicated media chapter.',
          canonicalUrl: `${baseUrl}/media`,
        }}
      />
      <MediaShowcase />
    </>
  );
}
