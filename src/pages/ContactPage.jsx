import SeoManager from '../components/SeoManager';
import Contact from '../sections/Contact';
import useProfileStore from '../store/profileStore';

export default function ContactPage() {
  const { profile } = useProfileStore();
  const baseUrl = (profile.meta.siteUrl || window.location.origin).replace(/\/$/, '');

  return (
    <>
      <SeoManager
        page={{
          title: `${profile.hero.name} | Contact and Booking`,
          description: 'Get in touch for AI, ML, Azure AI, faculty development, and institution-focused training programs.',
          canonicalUrl: `${baseUrl}/contact`,
        }}
      />
      <Contact />
    </>
  );
}
