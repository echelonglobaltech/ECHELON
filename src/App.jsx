import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';

const HomePage = lazy(() => import('@/pages/HomePage'));
const PlatformPage = lazy(() => import('@/pages/PlatformPage'));
const ErpPage = lazy(() => import('@/pages/ErpPage'));
const AutomationsPage = lazy(() => import('@/pages/AutomationsPage'));
const JinvexaPage = lazy(() => import('@/pages/JinvexaPage'));
const SolutionsPage = lazy(() => import('@/pages/SolutionsPage'));
const ArchitecturePage = lazy(() => import('@/pages/ArchitecturePage'));
const PricingPage = lazy(() => import('@/pages/PricingPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('echelon_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [cmdOpen, setCmdOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#08090C' : '#F8F8F6');
    try {
      localStorage.setItem('echelon_theme', dark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [dark]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onOpenSearch={() => setCmdOpen(true)}
        />
        <CommandPalette
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
        />
        <div className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <Routes location={location}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/platform" element={<PlatformPage />} />
                  <Route path="/erp" element={<ErpPage />} />
                  <Route path="/automations" element={<AutomationsPage />} />
                  <Route path="/jinvexa" element={<JinvexaPage />} />
                  <Route path="/solutions" element={<SolutionsPage />} />
                  <Route path="/architecture" element={<ArchitecturePage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </div>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </div>
    </TooltipProvider>
  );
}
