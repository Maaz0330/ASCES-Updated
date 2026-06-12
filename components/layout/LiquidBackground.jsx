import React from 'react';

const LiquidBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none bg-slate-100 dark:bg-[#070b15] transition-colors duration-700">
      {/* Blob container optimized for GPU-only composition */}
      <div className="absolute inset-0 w-full h-full transform-gpu will-change-transform">
        {/* Dynamic Gemini-branded colorful blobs */}
        <div className="absolute top-[-15%] left-[-15%] w-[60vw] h-[60vw] min-w-[400px] min-h-[400px] rounded-full bg-blob-1 mix-blend-multiply dark:mix-blend-screen filter blur-[80px] md:blur-[120px] opacity-75 dark:opacity-60 animate-liquid-1" />
        
        <div className="absolute bottom-[-15%] right-[-15%] w-[65vw] h-[65vw] min-w-[450px] min-h-[450px] rounded-full bg-blob-2 mix-blend-multiply dark:mix-blend-screen filter blur-[80px] md:blur-[120px] opacity-70 dark:opacity-55 animate-liquid-2" />
        
        <div className="absolute top-[30%] right-[5%] w-[50vw] h-[50vw] min-w-[350px] min-h-[350px] rounded-full bg-blob-3 mix-blend-multiply dark:mix-blend-screen filter blur-[80px] md:blur-[120px] opacity-65 dark:opacity-50 animate-liquid-3" />
        
        <div className="absolute bottom-[25%] left-[-5%] w-[55vw] h-[55vw] min-w-[380px] min-h-[380px] rounded-full bg-blob-4 mix-blend-multiply dark:mix-blend-screen filter blur-[80px] md:blur-[120px] opacity-70 dark:opacity-60 animate-liquid-4" />
      </div>

      {/* Grid Pattern Overlay for high-end digital design texture */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

      {/* Film Grain Noise Texture */}
      <div className="absolute inset-0 bg-noise-pattern pointer-events-none" />
      
      {/* Soft overlay gradient to ensure excellent contrast for text */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-white/10 dark:from-black/20 dark:via-transparent dark:to-black/10 pointer-events-none" />
    </div>
  );
};

export default LiquidBackground;
