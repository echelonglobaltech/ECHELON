import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Badge } from '@/components/ui/badge';
import { JINVEXA_URL } from '@/data/platformData';

const PLATFORM_LINKS = [
  { to: '/platform', title: 'AgentOS & Orchestration', desc: 'Multi-agent runtime, routing & guardrails' },
  { to: '/erp', title: 'Echelon ERP Core', desc: 'Finance, Procurement, Inventory & HR' },
  { to: '/automations', title: 'Automation Studio', desc: 'Visual Trigger → Agent → ERP pipelines' },
  { to: '/architecture', title: 'Security & Architecture', desc: '4-layer stack, VPC & on-prem topology' },
];

export default function Navbar({ dark, onToggleTheme, onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F8F6]/85 dark:bg-[#090A0D]/85 backdrop-blur-xl border-b border-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-[9px] overflow-hidden border border-border bg-[#0C0D10]">
            <img src="/logo.png" alt="ECHELON" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold text-[17px] tracking-[0.06em]">ECHELON</span>
        </Link>

        {/* Desktop Mega-Menu */}
        <div className="hidden lg:flex items-center gap-1">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid grid-cols-2 gap-2 p-4 w-[520px]">
                    {PLATFORM_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="rounded-xl p-3 hover:bg-muted/70 transition-colors"
                      >
                        <p className="text-sm font-semibold text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid grid-cols-2 gap-2.5 p-4 w-[480px]">
                    <Link
                      to="/jinvexa"
                      className="rounded-xl p-3.5 border border-[#2D4EFF]/30 bg-[#2D4EFF]/5 hover:bg-[#2D4EFF]/10 transition-colors"
                    >
                      <Badge variant="live" className="mb-2">Live</Badge>
                      <p className="text-sm font-semibold text-foreground">Jinvexa Learning Cloud</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        SOP-to-course AI platform with 1080p video &amp; RAG tutor.
                      </p>
                    </Link>
                    <Link
                      to="/erp"
                      className="rounded-xl p-3.5 border border-border hover:bg-muted/60 transition-colors"
                    >
                      <Badge variant="primary" className="mb-2">Suite</Badge>
                      <p className="text-sm font-semibold text-foreground">Echelon ERP Core</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Multi-tenant Finance, Procurement, WMS &amp; HRMS.
                      </p>
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            to="/solutions"
            className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
              location.pathname === '/solutions'
                ? 'text-foreground bg-muted'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Solutions
          </Link>
          <Link
            to="/pricing"
            className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
              location.pathname === '/pricing'
                ? 'text-foreground bg-muted'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Pricing
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden md:inline-flex items-center gap-2 h-9 px-3 rounded-full border border-border bg-white/75 dark:bg-[#12141A]/75 text-xs text-muted-foreground hover:border-[#2D4EFF]/40 transition-colors"
          >
            <Search size={13} />
            <span>Search</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted text-foreground">⌘K</kbd>
          </button>

          <a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1 h-9 px-3.5 rounded-full border border-border bg-white/75 dark:bg-[#12141A]/75 text-[13px] font-semibold hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            Jinvexa
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full border border-border bg-white/75 dark:bg-[#12141A]/75 flex items-center justify-center hover:border-[#2D4EFF]/40 transition-colors"
          >
            {dark ? <Sun size={16} strokeWidth={1.6} /> : <Moon size={16} strokeWidth={1.6} />}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216] text-[13.5px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white transition-colors"
          >
            Book Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 rounded-full border border-border bg-white/75 dark:bg-[#12141A]/75 flex items-center justify-center"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#F8F8F6]/95 dark:bg-[#090A0D]/95 backdrop-blur-xl border-b border-border px-6 pb-6 pt-2 space-y-1"
          >
            {[
              { to: '/platform', label: 'AgentOS & Platform' },
              { to: '/erp', label: 'Echelon ERP Core' },
              { to: '/automations', label: 'Automation Studio' },
              { to: '/jinvexa', label: 'Jinvexa Learning Cloud' },
              { to: '/solutions', label: 'Solutions' },
              { to: '/architecture', label: 'Architecture & Security' },
              { to: '/pricing', label: 'Pricing & ROI Calculator' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block py-2.5 px-2 rounded-xl text-[15px] font-medium hover:bg-muted/70"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-3 block py-3 rounded-full text-center bg-[#2D4EFF] text-white text-sm font-semibold"
            >
              Book a Demo
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
