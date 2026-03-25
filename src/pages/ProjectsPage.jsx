import SeoManager from '../components/SeoManager';
import Projects from '../sections/Projects';
import useProfileStore from '../store/profileStore';

export default function ProjectsPage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | Projects and GitHub Showcase`,
          description: 'Browse featured GitHub projects, live demos, and the wider portfolio archive in one dedicated case-study page.',
          canonicalUrl: `${baseUrl}/projects`,
        }}
      />
      <Projects />
    </>
  );
}
