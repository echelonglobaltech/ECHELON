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

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary">
          {LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors ${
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
            className="lg:hidden w-9 h-9 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center"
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
            className="lg:hidden bg-white dark:bg-[#08090C] border-b border-[#E5E5EA] dark:border-white/10 shadow-xl px-5 py-4 flex flex-col gap-1 max-h-[calc(100vh-3.5rem)] overflow-y-auto"
          >
            {LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-2.5 px-3 rounded-xl text-[15.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#2D4EFF]/10 text-[#2D4EFF] font-semibold'
                      : 'text-[#17171A] dark:text-[#F4F5F8] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-3 py-3 rounded-full text-center bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[14.5px] font-semibold transition-colors"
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
