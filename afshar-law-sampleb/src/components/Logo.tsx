import React from 'react';
import logoImg from '../Afshar-Law-logo-300x287.png';

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = '', light = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="afshar-logo">
      <img 
        src={logoImg} 
        alt="Afshar Law Firm" 
        className="h-14 md:h-16 w-auto object-contain transition-all duration-300"
        style={{
          filter: light 
            ? 'brightness(0) invert(1)' 
            : 'brightness(0) saturate(100%) invert(9%) sepia(36%) saturate(4605%) hue-rotate(209deg) brightness(91%) contrast(98%)'
        }}
      />
    </div>
  );
}

