import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('echelon_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('echelon_theme', dark ? 'dark' : 'light');
    } catch {
      /* ignore storage errors */
    }
  }, [dark]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <div className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh] bg-[#F8F8F6] dark:bg-[#0C0D10]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
