import React from 'react';
import ascesLogo from '../../assets/asces-logo.jpg';

const Logo = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {/* New emblem using the uploaded ASCES logo image */}
      <div className="h-9 w-9 rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center shadow-md border border-slate-200/20 dark:border-slate-800/50 transform-gpu transition-transform duration-200 hover:scale-105 active:scale-95">
        <img 
          src={ascesLogo} 
          alt="ASCES" 
          className="h-full w-full object-cover"
        />
      </div>
      {/* Brand name text rendered in pure white, with soft dark drop shadow to retain crisp contrast */}
      <span className="text-xl font-bold text-white tracking-tight drop-shadow-[0_1.5px_3px_rgba(15,23,42,0.65)] dark:drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]">
        ASCES
      </span>
    </div>
  );
};

export default Logo;
