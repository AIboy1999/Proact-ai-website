import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Logo = () => (
  <div className="flex items-center space-x-2 select-none">
    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="white" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="w-5 h-5"
      >
        <path d="M7 21V3h7a5 5 0 0 1 5 5v0a5 5 0 0 1-5 5H7" />
      </svg>
    </div>
    <span className="text-xl font-bold font-heading tracking-tight text-foreground">
      proact<span className="text-gradient">ai</span>
    </span>
  </div>
);

const navItems = [
  { path: '/solutions', label: 'Solutions' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/case-studies', label: 'Case Studies' },
  { path: '/partners', label: 'Partners' },
  { path: '/about', label: 'About' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header 
      data-testid="header" 
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border/50"
    >
      <div className="container-custom h-16 flex items-center justify-between">
        <Link to="/" data-testid="logo-link" className="flex-shrink-0">
          <Logo />
        </Link>
        
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path} 
              data-testid={`nav-${item.path.slice(1)}`}
              className={({ isActive }) => 
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        
        <div className="flex items-center space-x-4">
          <Link 
            to="/contact" 
            data-testid="header-cta"
            className="hidden sm:inline-flex bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
          >
            Request Demo
          </Link>
          
          <button 
            data-testid="mobile-menu-toggle"
            className="lg:hidden p-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            data-testid="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <nav className="container-custom py-4 space-y-2">
              {navItems.map((item) => (
                <NavLink 
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `block py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-secondary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link 
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-4 bg-primary text-primary-foreground rounded-lg text-sm font-semibold text-center mt-4"
              >
                Request Demo
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
