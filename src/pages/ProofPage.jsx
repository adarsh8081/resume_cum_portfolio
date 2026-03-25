import SeoManager from '../components/SeoManager';
import Gallery from '../sections/Gallery';
import Institutions from '../sections/Institutions';
import useProfileStore from '../store/profileStore';

export default function ProofPage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | Proof, Partners, and Delivery`,
          description: 'A dedicated proof page covering live workshop delivery, institution reach, certifications, and partner credibility.',
          canonicalUrl: `${baseUrl}/proof`,
        }}
      />
      <Gallery />
      <Institutions />
    </>
  );
}
