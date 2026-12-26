import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '../data/platformData.js';

export default function Footer() {
  return (
    <footer className="bg-[#F8F8F6] dark:bg-[#0C0D10] hairline-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 hairline-b">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[9px] overflow-hidden border border-[#E6E8EC] dark:border-white/15 bg-[#0C0D10]">
                <img src="/logo.png" alt="ECHELON" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-[17px] tracking-[0.06em] text-[#111216] dark:text-[#F5F5F7]">
                ECHELON
              </span>
            </Link>
            <p className="mt-4 text-[14px] leading-relaxed text-[#5C606B] dark:text-[#9CA3AF] max-w-sm">
              Enterprise AI platform engineering autonomous AI agents, AI-native ERP applications, workflow automations, and Jinvexa Learning Cloud.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5C606B] dark:text-[#9CA3AF] mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#5C606B] dark:text-[#9CA3AF]">
              <li><a href="/#jinvexa" className="hover:text-[#111216] dark:hover:text-white">Jinvexa Cloud</a></li>
              <li><a href="/#agentos" className="hover:text-[#111216] dark:hover:text-white">AgentOS</a></li>
              <li><a href="/#erp-core" className="hover:text-[#111216] dark:hover:text-white">ERP Core</a></li>
              <li><a href="/#automations" className="hover:text-[#111216] dark:hover:text-white">Automation Studio</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5C606B] dark:text-[#9CA3AF] mb-4">
              Live Products
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#5C606B] dark:text-[#9CA3AF]">
              <li>
                <a
                  href={JINVEXA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2D4EFF] font-medium hover:underline"
                >
                  Jinvexa Learning Cloud <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={JINVEXA_YT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#111216] dark:hover:text-white"
                >
                  Jinvexa YouTube <ArrowUpRight size={13} />
                </a>
              </li>
              <li><a href="/#products" className="hover:text-[#111216] dark:hover:text-white">Finance &amp; AP Autopilot</a></li>
              <li><a href="/#products" className="hover:text-[#111216] dark:hover:text-white">Supply Chain AI</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5C606B] dark:text-[#9CA3AF] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#5C606B] dark:text-[#9CA3AF]">
              <li><a href="/#pricing" className="hover:text-[#111216] dark:hover:text-white">Pricing</a></li>
              <li><a href="/#contact" className="hover:text-[#111216] dark:hover:text-white">Book Demo</a></li>
              <li><Link to="/privacy" className="hover:text-[#111216] dark:hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#111216] dark:hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#5C606B] dark:text-[#9CA3AF]">
          <span>&copy; 2026 ECHELON Global Tech. All rights reserved.</span>
          <span className="font-mono text-[11.5px]">www.echelontech.online · jinvexa.echelontech.online</span>
        </div>
      </div>
    </footer>
  );
}
