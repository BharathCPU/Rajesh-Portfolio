import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { useSmoothScrollAndReveals } from './hooks/useReveal';

function AppShell() {
  const location = useLocation();
  const [loaderDone, setLoaderDone] = useState(false);

  useSmoothScrollAndReveals(location.pathname);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <Loader onDone={() => setLoaderDone(true)} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage ready={loaderDone} />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/works/" element={<WorksPage />} />
          <Route path="/works/:slug" element={<CaseStudyPage />} />
          <Route path="/works/:slug/" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/privacy-policy/" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/terms/" element={<LegalPage type="terms" />} />
          <Route path="*" element={<HomePage ready={loaderDone} />} />
        </Routes>
      </main>
      <Footer />
      <CustomCursor />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
