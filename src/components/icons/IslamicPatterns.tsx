import { FC } from "react";

interface PatternProps {
  className?: string;
  opacity?: number;
}

export const GeometricDiamond: FC<PatternProps> = ({ className = "", opacity = 0.1 }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g stroke="currentColor" strokeWidth="0.5" opacity={opacity}>
      <polygon points="50,5 95,50 50,95 5,50" />
      <polygon points="50,20 80,50 50,80 20,50" />
      <polygon points="50,35 65,50 50,65 35,50" />
      <line x1="50" y1="5" x2="50" y2="95" />
      <line x1="5" y1="50" x2="95" y2="50" />
    </g>
  </svg>
);

export const ArchShape: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 200 300" 
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M10 300 L10 120 Q10 10 100 10 Q190 10 190 120 L190 300"
      stroke="currentColor"
      strokeWidth="2"
      opacity={opacity}
    />
  </svg>
);

export const Crescent: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M50 5 A45 45 0 1 1 50 95 A35 35 0 1 0 50 5"
      opacity={opacity}
    />
  </svg>
);

export const Star8Point: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon 
      points="50,0 61,35 97,35 68,57 79,91 50,70 21,91 32,57 3,35 39,35"
      opacity={opacity}
    />
  </svg>
);

export const Lantern: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 60 100" 
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity={opacity}>
      {/* Top hook */}
      <path d="M25 0 Q25 5 30 5 Q35 5 35 0" />
      <line x1="30" y1="5" x2="30" y2="12" />
      
      {/* Top cap */}
      <path d="M15 12 L45 12 L42 20 L18 20 Z" fill="currentColor" fillOpacity="0.2" />
      
      {/* Main body */}
      <path d="M18 20 Q5 50 18 80 L42 80 Q55 50 42 20" />
      
      {/* Decorative bands */}
      <line x1="15" y1="35" x2="45" y2="35" />
      <line x1="13" y1="50" x2="47" y2="50" />
      <line x1="15" y1="65" x2="45" y2="65" />
      
      {/* Bottom */}
      <path d="M18 80 L22 88 L38 88 L42 80" />
      <circle cx="30" cy="92" r="4" />
      
      {/* Inner glow */}
      <ellipse cx="30" cy="50" rx="8" ry="15" fill="currentColor" fillOpacity="0.15" />
    </g>
  </svg>
);

export const MosqueSilhouette: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 200 120" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity={opacity}>
      {/* Main dome */}
      <path d="M60 120 L60 60 Q60 20 100 20 Q140 20 140 60 L140 120" />
      
      {/* Crescent on dome */}
      <circle cx="100" cy="12" r="6" />
      <circle cx="103" cy="12" r="4" fill="hsl(38 33% 93%)" />
      
      {/* Left minaret */}
      <rect x="20" y="50" width="15" height="70" />
      <path d="M20 50 L27.5 30 L35 50" />
      <circle cx="27.5" cy="25" r="3" />
      
      {/* Right minaret */}
      <rect x="165" y="50" width="15" height="70" />
      <path d="M165 50 L172.5 30 L180 50" />
      <circle cx="172.5" cy="25" r="3" />
      
      {/* Side domes */}
      <path d="M45 120 L45 85 Q45 70 55 70 Q65 70 65 85 L65 120" fillOpacity="0.7" />
      <path d="M135 120 L135 85 Q135 70 145 70 Q155 70 155 85 L155 120" fillOpacity="0.7" />
    </g>
  </svg>
);

export const ArabicDivider: FC<PatternProps> = ({ className = "", opacity = 0.6 }) => (
  <svg 
    viewBox="0 0 200 30" 
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity={opacity}>
      <line x1="0" y1="15" x2="70" y2="15" />
      <polygon points="100,5 110,15 100,25 90,15" fill="currentColor" />
      <line x1="130" y1="15" x2="200" y2="15" />
      <circle cx="75" cy="15" r="3" fill="currentColor" />
      <circle cx="125" cy="15" r="3" fill="currentColor" />
    </g>
  </svg>
);

export const NiqabSilhouette: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 80 120" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity={opacity}>
      {/* Head with niqab */}
      <ellipse cx="40" cy="25" rx="18" ry="22" />
      
      {/* Eye area (subtle line) */}
      <path 
        d="M28 20 Q40 18 52 20" 
        stroke="hsl(38 33% 93%)" 
        strokeWidth="3" 
        fill="none" 
        opacity="0.3"
      />
      
      {/* Body/abaya */}
      <path d="M22 45 Q10 70 15 120 L65 120 Q70 70 58 45 Q50 35 40 35 Q30 35 22 45" />
      
      {/* Subtle fold lines */}
      <path 
        d="M30 60 Q35 90 32 120" 
        stroke="hsl(38 33% 93%)" 
        strokeWidth="0.5" 
        fill="none" 
        opacity="0.2"
      />
      <path 
        d="M50 60 Q45 90 48 120" 
        stroke="hsl(38 33% 93%)" 
        strokeWidth="0.5" 
        fill="none" 
        opacity="0.2"
      />
    </g>
  </svg>
);

export const BookOpen: FC<PatternProps> = ({ className = "", opacity = 1 }) => (
  <svg 
    viewBox="0 0 100 70" 
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity={opacity}>
      {/* Left page */}
      <path d="M50 15 L50 65 Q30 60 10 65 L10 20 Q30 15 50 15" fill="currentColor" fillOpacity="0.1" />
      
      {/* Right page */}
      <path d="M50 15 L50 65 Q70 60 90 65 L90 20 Q70 15 50 15" fill="currentColor" fillOpacity="0.15" />
      
      {/* Text lines left */}
      <line x1="20" y1="30" x2="42" y2="28" strokeWidth="1" opacity="0.4" />
      <line x1="20" y1="38" x2="42" y2="36" strokeWidth="1" opacity="0.4" />
      <line x1="20" y1="46" x2="42" y2="44" strokeWidth="1" opacity="0.4" />
      
      {/* Text lines right */}
      <line x1="58" y1="28" x2="80" y2="30" strokeWidth="1" opacity="0.4" />
      <line x1="58" y1="36" x2="80" y2="38" strokeWidth="1" opacity="0.4" />
      <line x1="58" y1="44" x2="80" y2="46" strokeWidth="1" opacity="0.4" />
      
      {/* Center spine */}
      <line x1="50" y1="10" x2="50" y2="65" strokeWidth="1.5" />
    </g>
  </svg>
);

export const DesertHorizon: FC<PatternProps> = ({ className = "" }) => (
  <svg 
    viewBox="0 0 400 150" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background dunes - far */}
    <path 
      d="M0 150 L0 100 Q50 70 100 90 Q150 110 200 85 Q250 60 300 80 Q350 100 400 75 L400 150 Z"
      opacity="0.15"
    />
    
    {/* Mid dunes */}
    <path 
      d="M0 150 L0 120 Q60 95 120 110 Q180 125 240 100 Q300 75 360 95 Q380 105 400 95 L400 150 Z"
      opacity="0.25"
    />
    
    {/* Front dunes */}
    <path 
      d="M0 150 L0 130 Q80 110 160 125 Q240 140 320 120 Q360 110 400 125 L400 150 Z"
      opacity="0.4"
    />
  </svg>
);
