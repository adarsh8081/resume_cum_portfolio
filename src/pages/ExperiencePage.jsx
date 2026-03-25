import SeoManager from '../components/SeoManager';
import Experience from '../sections/Experience';
import useProfileStore from '../store/profileStore';

export default function ExperiencePage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | Experience Timeline`,
          description: 'A focused timeline of teaching, AI engineering, IBM partnership work, and technical training delivery across India.',
          canonicalUrl: `${baseUrl}/experience`,
        }}
      />
      <Experience />
    </>
  );
}
