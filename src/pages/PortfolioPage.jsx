import { Suspense, lazy } from 'react';
import SeoManager from '../components/SeoManager';
import Hero from '../sections/Hero';
import StatsBand from '../sections/StatsBand';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Institutions from '../sections/Institutions';
import Contact from '../sections/Contact';

const SceneBackground = lazy(() => import('../components/SceneBackground'));

export default function PortfolioPage() {
  return (
    <>
      <SeoManager />

      <Suspense fallback={null}>
        <SceneBackground />
      </Suspense>

      <Hero />
      <StatsBand />
      <Skills preview />
      <Experience preview />
      <Projects preview />
      <Institutions preview />
      <Contact />
    </>
  );
}
