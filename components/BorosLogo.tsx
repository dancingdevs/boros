import React from 'react';

interface BorosLogoProps {
  className?: string;
  withText?: boolean;
}

export const BorosLogo: React.FC<BorosLogoProps> = ({ className = "w-10 h-10", withText = true }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Base Shape - Cyber Hexagon/Shield Vibe */}
        <path d="M50 5 L95 25 V75 L50 95 L5 75 V25 L50 5 Z" className="stroke-white/10" strokeWidth="1" />
        
        {/* The 'B' Construct - Top Half (Radio/Orange) */}
        <path 
          d="M35 25 H55 C70 25 75 35 70 45 C65 55 55 55 50 55 H35 V25 Z" 
          className="fill-boros-orange" 
          style={{ filter: 'drop-shadow(0 0 8px rgba(255, 107, 53, 0.5))' }}
        />
        
        {/* The 'B' Construct - Bottom Half (Vision/Teal) */}
        <path 
          d="M35 55 H55 C75 55 80 70 70 80 C60 90 45 85 35 80 V55 Z" 
          className="fill-boros-teal" 
          style={{ filter: 'drop-shadow(0 0 8px rgba(0, 196, 204, 0.5))' }}
        />

        {/* Digital Circuit Line Cutting Through */}
        <path d="M25 50 H85" stroke="black" strokeWidth="3" />
        <path d="M25 50 H85" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        
        {/* Tech Accents */}
        <rect x="28" y="25" width="2" height="55" className="fill-white/80" />
      </svg>

      {withText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-2xl font-bold tracking-[0.2em] text-white">
            BOROS
          </span>
          <div className="flex justify-between w-full">
            <span className="text-[0.5rem] font-bold text-boros-orange uppercase tracking-wider">Radio</span>
            <span className="text-[0.5rem] font-bold text-boros-teal uppercase tracking-wider">Vision</span>
          </div>
        </div>
      )}
    </div>
  );
};