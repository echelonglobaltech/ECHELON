import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F7] dark:bg-[#08090C] text-[#66666E] dark:text-[#A7AFBE] hairline-t">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-10 hairline-b text-[13.5px]">
          <div className="col-span-2 md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#17171A] dark:text-[#F4F5F8] font-display font-bold text-[15px] tracking-[0.08em]">
              <img src="/logo.png" alt="ECHELON" className="w-6 h-6 rounded-[6px] object-cover border border-black/10 dark:border-white/15" />
              <span>ECHELON</span>
            </Link>
            <p className="mt-3 max-w-sm leading-relaxed">
              Enterprise AI platform building AI-native ERP applications, autonomous agents including Mitra-Agent, workflow automations, and Jinvexa Learning Cloud.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-[#17171A] dark:text-[#F4F5F8] mb-3 text-[12px] uppercase tracking-[0.06em] font-mono">Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/platform" className="hover:text-[#17171A] dark:hover:text-white">AgentOS</Link></li>
              <li><Link to="/agents" className="hover:text-[#17171A] dark:hover:text-white">AI Agents</Link></li>
              <li><Link to="/erp" className="hover:text-[#17171A] dark:hover:text-white">ERP Core</Link></li>
              <li><Link to="/automations" className="hover:text-[#17171A] dark:hover:text-white">Automations</Link></li>
              <li><Link to="/architecture" className="hover:text-[#17171A] dark:hover:text-white">Architecture</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold text-[#17171A] dark:text-[#F4F5F8] mb-3 text-[12px] uppercase tracking-[0.06em] font-mono">Live Products</h4>
            <ul className="space-y-2">
              <li>
                <a href={JINVEXA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#2D4EFF] font-medium hover:underline">
                  jinvexa.echelontech.online <ArrowUpRight size={13} />
                </a>
              </li>
              <li><Link to="/mitra" className="hover:text-[#17171A] dark:hover:text-white">Mitra-Agent Overview</Link></li>
              <li><Link to="/jinvexa" className="hover:text-[#17171A] dark:hover:text-white">Jinvexa Overview</Link></li>
              <li>
                <a href={JINVEXA_YT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#17171A] dark:hover:text-white">
                  YouTube (@jinvexa-edu) <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-[#17171A] dark:text-[#F4F5F8] mb-3 text-[12px] uppercase tracking-[0.06em] font-mono">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/solutions" className="hover:text-[#17171A] dark:hover:text-white">Solutions</Link></li>
              <li><Link to="/pricing" className="hover:text-[#17171A] dark:hover:text-white">Pricing &amp; ROI</Link></li>
              <li><Link to="/contact" className="hover:text-[#17171A] dark:hover:text-white">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-[#17171A] dark:hover:text-white">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-[#17171A] dark:hover:text-white">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12.5px]">
          <span>&copy; 2026 ECHELON Global Tech. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:mitra@echelontech.online" className="hover:text-[#17171A] dark:hover:text-white">
              mitra@echelontech.online
            </a>
            <a href="mailto:echelonglobaltech@gmail.com" className="hover:text-[#17171A] dark:hover:text-white">
              echelonglobaltech@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
