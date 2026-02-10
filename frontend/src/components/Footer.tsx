
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Logo />
            <p className="mt-4 text-slate-500 max-w-sm">
              Video → Intelligence for physical businesses. Turning existing CCTV into real-time retail insights for enterprise operations.
            </p>
            <div className="mt-6 flex space-x-4">
               {/* Social placeholders */}
               <a href="#" className="text-slate-400 hover:text-brand-violet transition-colors">
                 <span className="sr-only">LinkedIn</span>
                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
               </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link to="/solutions" className="text-slate-500 hover:text-brand-violet text-sm">Solutions</Link></li>
              <li><Link to="/how-it-works" className="text-slate-500 hover:text-brand-violet text-sm">How It Works</Link></li>
              <li><Link to="/case-studies" className="text-slate-500 hover:text-brand-violet text-sm">Case Studies</Link></li>
              <li><Link to="/partners" className="text-slate-500 hover:text-brand-violet text-sm">Partners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="text-slate-500 text-sm">contact@proactai.example</li>
              <li className="text-slate-500 text-sm">+91 98765 43210</li>
              <li className="text-slate-500 text-sm">Bangalore, India</li>
              <li className="pt-2">
                <Link to="/contact" className="text-sm font-bold brand-text-gradient">Request Pilot →</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2024 ProAct AI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
