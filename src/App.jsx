import { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import Preloader from './components/Preloader';
import SiteLayout from './components/SiteLayout';

const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const CapabilitiesPage = lazy(() => import('./pages/CapabilitiesPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProofPage = lazy(() => import('./pages/ProofPage'));
const MediaPage = lazy(() => import('./pages/MediaPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ReactLenis root>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      
      {loaded && (
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route path="/" element={<PortfolioPage />} />
                <Route path="/capabilities" element={<CapabilitiesPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/proof" element={<ProofPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>
              <Route path="/admin/*" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      )}
    </ReactLenis>
  );
}
