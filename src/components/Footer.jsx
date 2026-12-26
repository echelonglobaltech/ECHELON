import { Link } from 'react-router-dom';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F7] dark:bg-[#0A0A0C] text-[#6E6E73] dark:text-[#A1A1A6] border-t border-black/[0.08] dark:border-white/[0.1]">
      <div className="max-w-[1040px] mx-auto px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-8 border-b border-black/[0.08] dark:border-white/[0.1] text-[12px]">
          <div>
            <h4 className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 tracking-normal">Products</h4>
            <ul className="space-y-2">
              <li><Link to="/jinvexa" className="hover:text-[#1D1D1F] dark:hover:text-white">Jinvexa</Link></li>
              <li><Link to="/erp" className="hover:text-[#1D1D1F] dark:hover:text-white">ERP Core</Link></li>
              <li><Link to="/platform" className="hover:text-[#1D1D1F] dark:hover:text-white">AgentOS</Link></li>
              <li><Link to="/automations" className="hover:text-[#1D1D1F] dark:hover:text-white">Automation Studio</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 tracking-normal">Live</h4>
            <ul className="space-y-2">
              <li>
                <a href={JINVEXA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D1D1F] dark:hover:text-white">
                  jinvexa.echelontech.online
                </a>
              </li>
              <li>
                <a href={JINVEXA_YT_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D1D1F] dark:hover:text-white">
                  YouTube (@jinvexa-edu)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 tracking-normal">Enterprise</h4>
            <ul className="space-y-2">
              <li><Link to="/solutions" className="hover:text-[#1D1D1F] dark:hover:text-white">Solutions</Link></li>
              <li><Link to="/architecture" className="hover:text-[#1D1D1F] dark:hover:text-white">Security &amp; Architecture</Link></li>
              <li><Link to="/pricing" className="hover:text-[#1D1D1F] dark:hover:text-white">Pricing &amp; ROI</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 tracking-normal">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="hover:text-[#1D1D1F] dark:hover:text-white">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-[#1D1D1F] dark:hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#1D1D1F] dark:hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px]">
          <span>Copyright &copy; 2026 ECHELON Global Tech. All rights reserved.</span>
          <a href="mailto:echelonglobaltech@gmail.com" className="hover:text-[#1D1D1F] dark:hover:text-white">
            echelonglobaltech@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
