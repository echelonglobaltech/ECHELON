import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';

const LINKS = [
  { to: '/platform', label: 'Platform' },
  { to: '/agents', label: 'AI Agents' },
  { to: '/erp', label: 'ERP Core' },
  { to: '/jinvexa', label: 'Jinvexa' },
  { to: '/automations', label: 'Automations' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/pricing', label: 'Pricing' },
];

export default function Navbar({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-14 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#08090C]/85 backdrop-blur-2xl border-b border-[#E5E5EA] dark:border-white/[0.09]'
          : 'bg-white/70 dark:bg-[#08090C]/70 backdrop-blur-xl border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display font-bold text-[15px] tracking-[0.08em] text-[#17171A] dark:text-[#F4F5F8] hover:opacity-80 transition-opacity shrink-0"
        >
          <img src="/logo.png" alt="ECHELON" className="w-6 h-6 rounded-[6px] object-cover border border-black/10 dark:border-white/15" />
          <span>ECHELON</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-1.5 rounded-full text-[13px] transition-colors ${
                  active
                    ? 'text-[#17171A] dark:text-white font-semibold bg-black/[0.06] dark:bg-white/[0.1]'
                    : 'text-[#66666E] dark:text-[#A7AFBE] font-medium hover:text-[#17171A] dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center text-[#17171A] dark:text-[#F4F5F8] hover:border-[#2D4EFF]/50 transition-colors"
          >
            {dark ? <Sun size={14} strokeWidth={1.7} /> : <Moon size={14} strokeWidth={1.7} />}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center h-8 px-4 rounded-full bg-[#17171A] dark:bg-[#F4F5F8] text-white dark:text-[#08090C] text-[12.5px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white transition-colors"
          >
            Book Demo
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-8 h-8 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center"
          >
            {open ? <X size={16} strokeWidth={1.6} /> : <Menu size={16} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile"
            className="md:hidden bg-white dark:bg-[#08090C] border-b border-[#E5E5EA] dark:border-white/10 px-6 py-5 flex flex-col gap-2"
          >
            {LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="py-2 text-[16px] font-medium text-[#17171A] dark:text-[#F4F5F8]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 py-2.5 rounded-full text-center bg-[#2D4EFF] text-white text-sm font-semibold"
            >
              Book a Demo
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#2D4EFF]/80 origin-left pointer-events-none"
        aria-hidden="true"
      />
    </header>
  );
}
