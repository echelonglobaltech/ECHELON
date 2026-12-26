import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';

const LINKS = [
  { to: '/jinvexa', label: 'Jinvexa' },
  { to: '/erp', label: 'ERP Core' },
  { to: '/platform', label: 'AgentOS' },
  { to: '/automations', label: 'Automations' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-12 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/80 dark:bg-[#000000]/80 backdrop-blur-2xl border-b border-black/[0.08] dark:border-white/[0.12]'
          : 'bg-[#FFFFFF]/70 dark:bg-[#000000]/70 backdrop-blur-xl border-b border-transparent'
      }`}
    >
      <div className="max-w-[1040px] mx-auto px-5 h-full flex items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display font-semibold text-[13.5px] tracking-[0.08em] text-[#1D1D1F] dark:text-[#F5F5F7] hover:opacity-75 transition-opacity"
        >
          <img src="/logo.png" alt="ECHELON" className="w-4 h-4 rounded-[4px] object-cover" />
          <span>ECHELON</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-[12px] tracking-[0.005em] transition-opacity ${
                  active
                    ? 'text-[#1D1D1F] dark:text-[#F5F5F7] font-medium'
                    : 'text-[#1D1D1F]/75 dark:text-[#F5F5F7]/75 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="text-[#1D1D1F]/75 dark:text-[#F5F5F7]/75 hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
          >
            {dark ? <Sun size={14} strokeWidth={1.7} /> : <Moon size={14} strokeWidth={1.7} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden text-[#1D1D1F] dark:text-[#F5F5F7]"
          >
            {open ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile"
            className="md:hidden bg-[#FFFFFF] dark:bg-[#000000] border-b border-black/10 dark:border-white/15 px-6 py-5 flex flex-col gap-3"
          >
            {LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[19px] font-display font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
