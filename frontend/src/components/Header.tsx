
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link to="/">
            <Logo size="small" />
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/solutions" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'brand-text-gradient' : 'text-slate-600 hover:text-slate-900'}`}>Solutions</NavLink>
            <NavLink to="/how-it-works" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'brand-text-gradient' : 'text-slate-600 hover:text-slate-900'}`}>How It Works</NavLink>
            <NavLink to="/case-studies" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'brand-text-gradient' : 'text-slate-600 hover:text-slate-900'}`}>Case Studies</NavLink>
            <NavLink to="/partners" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'brand-text-gradient' : 'text-slate-600 hover:text-slate-900'}`}>Partners</NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'brand-text-gradient' : 'text-slate-600 hover:text-slate-900'}`}>About</NavLink>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <Link to="/partners" className="hidden lg:block text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Partner with us
          </Link>
          <Link to="/contact" className="brand-gradient text-white px-5 py-2.5 rounded-brand text-sm font-semibold hover:opacity-90 transition-all shadow-sm">
            Request Demo
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
