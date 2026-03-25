import SeoManager from '../components/SeoManager';
import Skills from '../sections/Skills';
import useProfileStore from '../store/profileStore';

export default function CapabilitiesPage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | AI, ML, and Training Capabilities`,
          description: 'Explore the full capabilities stack across AI engineering, generative AI systems, cloud tooling, and institutional training delivery.',
          canonicalUrl: `${baseUrl}/capabilities`,
        }}
      />
      <Skills />
    </>
  );
}
