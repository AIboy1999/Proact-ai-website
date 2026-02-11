import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Logo = ({ size = 'default' }) => {
  const isLarge = size === 'large';
  
  return (
    <div className={`flex items-center ${isLarge ? 'gap-4' : 'gap-3'} select-none`}>
      {/* Gradient oval with play/P icon */}
      <div 
        className={`${isLarge ? 'w-14 h-14' : 'w-10 h-10'} rounded-full flex items-center justify-center shadow-lg`}
        style={{
          background: 'linear-gradient(135deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)'
        }}
      >
        <svg 
          viewBox="0 0 24 24" 
          fill="none"
          className={`${isLarge ? 'w-7 h-7' : 'w-5 h-5'}`}
        >
          {/* Play button / P shape */}
          <path 
            d="M8 5v14l11-7L8 5z" 
            fill="white"
            stroke="white"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {/* Text with gradient */}
      <span 
        className={`${isLarge ? 'text-3xl' : 'text-2xl'} font-extrabold font-heading tracking-tight`}
        style={{
          background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 40%, #FF1493 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        proactai
      </span>
    </div>
  );
};

const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-secondary/30 border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-muted-foreground max-w-sm text-sm leading-relaxed">
              Transforming existing CCTV into real-time retail intelligence. Enterprise-grade Vision AI for physical businesses.
            </p>
            <div className="mt-6 flex space-x-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="social-linkedin"
                className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="social-twitter"
                className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="mailto:contact@proactai.com"
                data-testid="social-email"
                className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4 font-heading">Platform</h4>
            <ul className="space-y-3">
              <li><Link to="/solutions" className="text-muted-foreground hover:text-primary text-sm transition-colors">Solutions</Link></li>
              <li><Link to="/how-it-works" className="text-muted-foreground hover:text-primary text-sm transition-colors">How It Works</Link></li>
              <li><Link to="/case-studies" className="text-muted-foreground hover:text-primary text-sm transition-colors">Case Studies</Link></li>
              <li><Link to="/partners" className="text-muted-foreground hover:text-primary text-sm transition-colors">Partners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4 font-heading">Contact</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground text-sm">contact@proactai.com</li>
              <li className="text-muted-foreground text-sm">+91 98765 43210</li>
              <li className="text-muted-foreground text-sm">Bangalore, India</li>
              <li className="pt-2">
                <Link to="/contact" className="text-sm font-semibold text-primary hover:underline">Request Pilot →</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© 2024 ProAct AI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
