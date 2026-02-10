
import React from 'react';

interface LogoProps {
  size?: 'small' | 'large';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'small', className = '' }) => {
  const isLarge = size === 'large';
  return (
    <div className={`flex items-center space-x-2 select-none ${className}`}>
      <div className={`${isLarge ? 'w-10 h-10' : 'w-7 h-7'} rounded-full brand-gradient flex items-center justify-center`}>
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className={isLarge ? 'w-6 h-6' : 'w-4 h-4'}
        >
          <path d="M7 21V3h7a5 5 0 0 1 5 5v0a5 5 0 0 1-5 5H7" />
        </svg>
      </div>
      <span className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold tracking-tight text-slate-900`}>
        proact<span className="brand-text-gradient">ai</span>
      </span>
    </div>
  );
};

export default Logo;
