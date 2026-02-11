import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Logo = ({ size = 'default' }) => {
  const isLarge = size === 'large';
  
  return (
    <div className={`flex items-center ${isLarge ? 'gap-3' : 'gap-2'} select-none`}>
      {/* Gradient oval with P/play icon */}
      <div 
        className={`${isLarge ? 'w-12 h-14' : 'w-9 h-11'} rounded-[50%] flex items-center justify-center`}
        style={{
          background: 'linear-gradient(180deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)'
        }}
      >
        <svg 
          viewBox="0 0 24 28" 
          fill="none"
          className={`${isLarge ? 'w-6 h-7' : 'w-5 h-6'}`}
        >
          {/* P shape with play button style */}
          <path 
            d="M6 4v20M6 4h6c3.5 0 6 2.5 6 6s-2.5 6-6 6H6" 
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
      
      {/* Text with gradient */}
      <div className="flex items-baseline">
        <span 
          className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold font-heading tracking-tight`}
          style={{
            background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 35%, #AA55DD 65%, #FF1493 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          proacta
        </span>
        <span 
          className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold font-heading tracking-tight`}
          style={{ color: '#FF1493' }}
        >
          i
        </span>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-gray-100 border-t border-gray-200">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-3 text-muted-foreground text-xs leading-relaxed">
              Vision AI for retail intelligence.
            </p>
            <div className="mt-4 flex space-x-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="social-linkedin"
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Linkedin size={14} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="social-twitter"
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Twitter size={14} />
              </a>
              <a 
                href="mailto:contact@proactai.com"
                data-testid="social-email"
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 font-heading">Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/solutions" className="text-muted-foreground hover:text-primary text-xs transition-colors">Solutions</Link></li>
              <li><Link to="/how-it-works" className="text-muted-foreground hover:text-primary text-xs transition-colors">How It Works</Link></li>
              <li><Link to="/case-studies" className="text-muted-foreground hover:text-primary text-xs transition-colors">Client Outcomes</Link></li>
              <li><Link to="/partners" className="text-muted-foreground hover:text-primary text-xs transition-colors">Partners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 font-heading">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary text-xs transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary text-xs transition-colors">Contact</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">Terms</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3 font-heading">Contact</h4>
            <ul className="space-y-2">
              <li className="text-muted-foreground text-xs">contact@proactai.com</li>
              <li className="text-muted-foreground text-xs">+91 98765 43210</li>
              <li className="text-muted-foreground text-xs">Bangalore, India</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-xs">© 2024 ProAct AI. All rights reserved.</p>
          <Link to="/contact" className="text-xs font-semibold text-primary hover:underline mt-2 md:mt-0">Request Demo →</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
