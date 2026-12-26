import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { JINVEXA_URL } from '../data/platformData.js';

const NAV_ITEMS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Jinvexa', href: '#jinvexa' },
  { label: 'ERP Core', href: '#erp-core' },
  { label: 'AI Agents', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('platform');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (location.pathname !== '/') return;
      let current = 'platform';
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.href.slice(1);
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + href);
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F8F6]/85 dark:bg-[#0C0D10]/85 backdrop-blur-xl border-b border-[#E6E8EC] dark:border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#2D4EFF] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-[9px] overflow-hidden border border-[#E6E8EC] dark:border-white/15 bg-[#0C0D10]">
            <img src="/logo.png" alt="ECHELON" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold text-[17px] tracking-[0.06em] text-[#111216] dark:text-[#F5F5F7]">
            ECHELON
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#111216] dark:text-white bg-black/[0.06] dark:bg-white/[0.09]'
                    : 'text-[#5C606B] dark:text-[#9CA3AF] hover:text-[#111216] dark:hover:text-[#F5F5F7] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#E6E8EC] dark:border-white/15 bg-white/80 dark:bg-[#14161B]/80 text-[13px] font-semibold text-[#111216] dark:text-[#F5F5F7] hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            Jinvexa
            <ArrowUpRight size={13} strokeWidth={2} />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full border border-[#E6E8EC] dark:border-white/15 bg-white/80 dark:bg-[#14161B]/80 flex items-center justify-center text-[#111216] dark:text-[#F5F5F7] hover:border-[#2D4EFF]/40 transition-colors"
          >
            {dark ? <Sun size={16} strokeWidth={1.6} /> : <Moon size={16} strokeWidth={1.6} />}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216] text-[13.5px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white transition-colors"
          >
            Book a Demo
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="lg:hidden w-9 h-9 rounded-full border border-[#E6E8EC] dark:border-white/15 bg-white/80 dark:bg-[#14161B]/80 flex items-center justify-center"
          >
            {open ? <X size={17} strokeWidth={1.6} /> : <Menu size={17} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#F8F8F6]/95 dark:bg-[#0C0D10]/95 backdrop-blur-xl border-b border-[#E6E8EC] dark:border-white/10 px-6 pb-6 pt-2"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="py-3 px-2 rounded-xl text-[15px] font-medium text-[#111216] dark:text-[#F5F5F7] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={JINVEXA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-2 rounded-xl text-[15px] font-semibold text-[#2D4EFF] inline-flex items-center gap-1.5"
              >
                Launch Jinvexa
                <ArrowUpRight size={15} />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="mt-2 py-3 rounded-full text-center bg-[#2D4EFF] text-white text-[14.5px] font-semibold"
              >
                Book a Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
