import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function Footer() {
  return (
    <footer className="bg-[#F8F8F6] dark:bg-[#090A0D] hairline-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 hairline-b">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[9px] overflow-hidden border border-border bg-[#0C0D10]">
                <img src="/logo.png" alt="ECHELON" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-[17px] tracking-[0.06em]">ECHELON</span>
            </Link>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground max-w-sm">
              Enterprise AI platform engineering autonomous AI agents, AI-native ERP applications, workflow automations, and Jinvexa Learning Cloud.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground mb-4">Platform</h4>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li><Link to="/platform" className="hover:text-foreground">AgentOS</Link></li>
              <li><Link to="/erp" className="hover:text-foreground">ERP Core</Link></li>
              <li><Link to="/automations" className="hover:text-foreground">Automations</Link></li>
              <li><Link to="/architecture" className="hover:text-foreground">Architecture</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground mb-4">Live Products</h4>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li><Link to="/jinvexa" className="hover:text-foreground">Jinvexa Overview</Link></li>
              <li>
                <a href={JINVEXA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#2D4EFF] font-medium hover:underline">
                  jinvexa.echelontech.online <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={JINVEXA_YT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
                  Jinvexa YouTube <ArrowUpRight size={13} />
                </a>
              </li>
              <li><Link to="/solutions" className="hover:text-foreground">Industry Solutions</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground mb-4">Company</h4>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li><Link to="/pricing" className="hover:text-foreground">Pricing &amp; ROI</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Book Demo</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-muted-foreground">
          <span>&copy; 2026 ECHELON Global Tech. All rights reserved.</span>
          <span className="font-mono text-[11.5px]">www.echelontech.online · jinvexa.echelontech.online</span>
        </div>
      </div>
    </footer>
  );
}
