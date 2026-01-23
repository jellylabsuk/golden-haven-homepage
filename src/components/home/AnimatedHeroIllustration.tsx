import { motion } from "framer-motion";
import { FC } from "react";

interface StarProps {
  cx: number;
  cy: number;
  size: number;
  delay: number;
  duration: number;
}

const TwinklingStar: FC<StarProps> = ({ cx, cy, size, delay, duration }) => (
  <motion.g
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0, 1, 0.3, 1, 0],
      scale: [0.5, 1, 0.8, 1, 0.5]
    }}
    transition={{ 
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    {/* Star glow */}
    <circle 
      cx={cx} 
      cy={cy} 
      r={size * 2} 
      fill="url(#starGlow)" 
      opacity={0.5}
    />
    {/* 8-point star */}
    <motion.path
      d={`
        M ${cx} ${cy - size}
        L ${cx + size * 0.3} ${cy - size * 0.3}
        L ${cx + size} ${cy}
        L ${cx + size * 0.3} ${cy + size * 0.3}
        L ${cx} ${cy + size}
        L ${cx - size * 0.3} ${cy + size * 0.3}
        L ${cx - size} ${cy}
        L ${cx - size * 0.3} ${cy - size * 0.3}
        Z
      `}
      fill="currentColor"
    />
    {/* Inner sparkle */}
    <circle cx={cx} cy={cy} r={size * 0.3} fill="white" opacity={0.8} />
  </motion.g>
);

interface FloatingLanternProps {
  x: number;
  y: number;
  scale: number;
  delay: number;
}

const FloatingLantern: FC<FloatingLanternProps> = ({ x, y, scale, delay }) => (
  <motion.g
    initial={{ opacity: 0, y: y + 20 }}
    animate={{ 
      opacity: [0.6, 1, 0.6],
      y: [y, y - 15, y]
    }}
    transition={{ 
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    transform={`translate(${x}, 0) scale(${scale})`}
  >
    {/* Lantern glow effect */}
    <motion.ellipse
      cx={30}
      cy={50}
      rx={25}
      ry={30}
      fill="url(#lanternGlow)"
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.1, 1]
      }}
      transition={{ 
        duration: 2,
        delay: delay + 0.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
    
    {/* Lantern body */}
    <g stroke="hsl(var(--gold))" strokeWidth="1.5" fill="none">
      {/* Top hook */}
      <motion.path 
        d="M25 0 Q25 5 30 5 Q35 5 35 0"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "30px 0px" }}
      />
      <line x1="30" y1="5" x2="30" y2="12" />
      
      {/* Top cap */}
      <path d="M15 12 L45 12 L42 20 L18 20 Z" fill="hsl(var(--gold))" fillOpacity="0.3" />
      
      {/* Main body - curved */}
      <path d="M18 20 Q5 50 18 80 L42 80 Q55 50 42 20" />
      
      {/* Decorative geometric patterns */}
      <path d="M22 30 L30 22 L38 30 L30 38 Z" strokeWidth="0.8" opacity={0.6} />
      <path d="M22 50 L30 42 L38 50 L30 58 Z" strokeWidth="0.8" opacity={0.6} />
      <path d="M22 70 L30 62 L38 70 L30 78 Z" strokeWidth="0.8" opacity={0.6} />
      
      {/* Bottom */}
      <path d="M18 80 L22 88 L38 88 L42 80" />
      <circle cx="30" cy="92" r="4" />
      
      {/* Inner flame glow */}
      <motion.ellipse 
        cx={30} 
        cy={50} 
        rx={8} 
        ry={20} 
        fill="hsl(var(--gold))" 
        fillOpacity={0.25}
        animate={{ 
          ry: [20, 22, 18, 20],
          fillOpacity: [0.25, 0.35, 0.2, 0.25]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
    
    {/* Flame */}
    <motion.path
      d="M30 45 Q26 50 28 55 Q30 60 30 55 Q30 60 32 55 Q34 50 30 45"
      fill="url(#flameGradient)"
      animate={{ 
        d: [
          "M30 45 Q26 50 28 55 Q30 60 30 55 Q30 60 32 55 Q34 50 30 45",
          "M30 43 Q25 48 27 54 Q30 62 30 54 Q30 62 33 54 Q35 48 30 43",
          "M30 46 Q27 51 29 56 Q30 59 30 56 Q30 59 31 56 Q33 51 30 46",
          "M30 45 Q26 50 28 55 Q30 60 30 55 Q30 60 32 55 Q34 50 30 45"
        ]
      }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.g>
);

const ReadingNiqabSilhouette: FC = () => (
  <motion.g
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
  >
    {/* Subtle breathing animation */}
    <motion.g
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Head with niqab */}
      <ellipse cx="200" cy="165" rx="28" ry="35" fill="hsl(var(--desert))" />
      
      {/* Eye area - gentle gaze down at book */}
      <path 
        d="M180 158 Q200 154 220 158" 
        stroke="hsl(var(--sand))" 
        strokeWidth="4" 
        fill="none" 
        opacity="0.25"
      />
      
      {/* Body/abaya - seated position */}
      <path 
        d="M155 200 Q135 250 145 320 L255 320 Q265 250 245 200 Q230 180 200 180 Q170 180 155 200" 
        fill="hsl(var(--desert))"
      />
      
      {/* Elegant abaya folds */}
      <path 
        d="M170 220 Q175 270 168 320" 
        stroke="hsl(var(--sand))" 
        strokeWidth="0.8" 
        fill="none" 
        opacity="0.15"
      />
      <path 
        d="M230 220 Q225 270 232 320" 
        stroke="hsl(var(--sand))" 
        strokeWidth="0.8" 
        fill="none" 
        opacity="0.15"
      />
      <path 
        d="M195 210 Q200 260 195 320" 
        stroke="hsl(var(--sand))" 
        strokeWidth="0.5" 
        fill="none" 
        opacity="0.1"
      />
      
      {/* Arms holding book */}
      <path 
        d="M160 220 Q150 240 155 260 L175 270 Q180 255 175 240 Q170 225 160 220" 
        fill="hsl(var(--desert))"
      />
      <path 
        d="M240 220 Q250 240 245 260 L225 270 Q220 255 225 240 Q230 225 240 220" 
        fill="hsl(var(--desert))"
      />
      
      {/* Open book with gentle page turn animation */}
      <motion.g
        animate={{ rotate: [-1, 1, -1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "200px 265px" }}
      >
        {/* Book base */}
        <path 
          d="M155 250 Q155 245 200 245 Q245 245 245 250 L245 290 Q200 285 155 290 Z" 
          fill="hsl(var(--sand))" 
          stroke="hsl(var(--gold))" 
          strokeWidth="1"
        />
        
        {/* Left page */}
        <path 
          d="M160 252 L160 285 Q180 282 198 285 L198 252 Q180 250 160 252" 
          fill="hsl(var(--parchment))"
        />
        
        {/* Right page */}
        <motion.path 
          d="M202 252 L202 285 Q220 282 240 285 L240 252 Q220 250 202 252" 
          fill="hsl(var(--parchment))"
          animate={{ 
            d: [
              "M202 252 L202 285 Q220 282 240 285 L240 252 Q220 250 202 252",
              "M202 252 L202 285 Q218 281 238 284 L240 252 Q220 249 202 252",
              "M202 252 L202 285 Q220 282 240 285 L240 252 Q220 250 202 252"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Text lines - left page */}
        <line x1="165" y1="260" x2="193" y2="260" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        <line x1="165" y1="268" x2="190" y2="268" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        <line x1="165" y1="276" x2="188" y2="276" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        
        {/* Text lines - right page */}
        <line x1="207" y1="260" x2="235" y2="260" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        <line x1="207" y1="268" x2="232" y2="268" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        <line x1="207" y1="276" x2="230" y2="276" stroke="hsl(var(--desert))" strokeWidth="0.5" opacity="0.3" />
        
        {/* Center spine */}
        <line x1="200" y1="248" x2="200" y2="288" stroke="hsl(var(--gold))" strokeWidth="1.5" />
      </motion.g>
    </motion.g>
  </motion.g>
);

const AnimatedHeroIllustration: FC<{ className?: string }> = ({ className = "" }) => {
  // Star positions for twinkling effect
  const stars = [
    { cx: 50, cy: 40, size: 4, delay: 0, duration: 3 },
    { cx: 120, cy: 25, size: 3, delay: 0.5, duration: 2.5 },
    { cx: 280, cy: 35, size: 5, delay: 1, duration: 3.5 },
    { cx: 320, cy: 60, size: 3, delay: 1.5, duration: 2.8 },
    { cx: 350, cy: 20, size: 4, delay: 0.3, duration: 3.2 },
    { cx: 80, cy: 70, size: 2, delay: 2, duration: 2.5 },
    { cx: 250, cy: 50, size: 3, delay: 0.8, duration: 3 },
    { cx: 180, cy: 30, size: 2, delay: 1.2, duration: 2.7 },
    { cx: 30, cy: 90, size: 3, delay: 1.8, duration: 3.3 },
    { cx: 370, cy: 85, size: 2, delay: 0.6, duration: 2.6 },
  ];

  return (
    <motion.svg
      viewBox="0 0 400 350"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <defs>
        {/* Gradient definitions */}
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity="0.8" />
          <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0" />
        </radialGradient>
        
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity="0.6" />
          <stop offset="50%" stopColor="hsl(var(--gold))" stopOpacity="0.2" />
          <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0" />
        </radialGradient>
        
        <linearGradient id="flameGradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="hsl(45, 100%, 85%)" />
          <stop offset="50%" stopColor="hsl(40, 95%, 60%)" />
          <stop offset="100%" stopColor="hsl(30, 90%, 45%)" />
        </linearGradient>
        
        <linearGradient id="skyGradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--desert))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(var(--sand))" stopOpacity="0.1" />
        </linearGradient>
        
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--parchment))" stopOpacity="0.9" />
          <stop offset="70%" stopColor="hsl(var(--gold))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Sky background gradient */}
      <rect x="0" y="0" width="400" height="350" fill="url(#skyGradient)" />
      
      {/* Crescent moon with glow */}
      <motion.g
        animate={{ 
          opacity: [0.8, 1, 0.8],
          scale: [1, 1.02, 1]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "340px 45px" }}
      >
        <circle cx="340" cy="45" r="25" fill="url(#moonGlow)" />
        <path 
          d="M340 20 A25 25 0 1 1 340 70 A18 18 0 1 0 340 20"
          fill="hsl(var(--parchment))"
        />
      </motion.g>
      
      {/* Twinkling stars */}
      <g className="text-gold">
        {stars.map((star, i) => (
          <TwinklingStar key={i} {...star} />
        ))}
      </g>
      
      {/* Floating lanterns at different positions */}
      <FloatingLantern x={20} y={80} scale={0.7} delay={0} />
      <FloatingLantern x={310} y={60} scale={0.8} delay={1.5} />
      <FloatingLantern x={100} y={95} scale={0.5} delay={0.8} />
      
      {/* Decorative arch frame */}
      <motion.path
        d="M50 350 L50 150 Q50 50 200 50 Q350 50 350 150 L350 350"
        stroke="hsl(var(--gold))"
        strokeWidth="2"
        fill="none"
        opacity={0.25}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
      />
      
      {/* Inner decorative arch */}
      <motion.path
        d="M70 350 L70 160 Q70 70 200 70 Q330 70 330 160 L330 350"
        stroke="hsl(var(--gold))"
        strokeWidth="1"
        fill="none"
        opacity={0.15}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
      />
      
      {/* Desert dunes background */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Far dunes */}
        <path 
          d="M0 350 L0 280 Q50 250 100 270 Q150 290 200 260 Q250 230 300 255 Q350 280 400 250 L400 350 Z"
          fill="hsl(var(--desert))"
          opacity={0.15}
        />
        
        {/* Mid dunes */}
        <path 
          d="M0 350 L0 300 Q60 275 120 290 Q180 305 240 280 Q300 255 360 275 Q380 285 400 275 L400 350 Z"
          fill="hsl(var(--desert))"
          opacity={0.25}
        />
        
        {/* Mosque silhouette on distant dune */}
        <g opacity={0.2} transform="translate(280, 230) scale(0.5)">
          <path d="M60 120 L60 60 Q60 20 100 20 Q140 20 140 60 L140 120" fill="hsl(var(--desert))" />
          <circle cx="100" cy="12" r="5" fill="hsl(var(--desert))" />
          <rect x="25" y="55" width="12" height="65" fill="hsl(var(--desert))" />
          <path d="M25 55 L31 38 L37 55" fill="hsl(var(--desert))" />
          <rect x="163" y="55" width="12" height="65" fill="hsl(var(--desert))" />
          <path d="M163 55 L169 38 L175 55" fill="hsl(var(--desert))" />
        </g>
        
        {/* Front dunes */}
        <path 
          d="M0 350 L0 310 Q80 290 160 305 Q240 320 320 300 Q360 290 400 305 L400 350 Z"
          fill="hsl(var(--desert))"
          opacity={0.35}
        />
      </motion.g>
      
      {/* Main illustration: Niqab reading */}
      <ReadingNiqabSilhouette />
      
      {/* Subtle particle effects */}
      {[...Array(6)].map((_, i) => (
        <motion.circle
          key={`particle-${i}`}
          cx={100 + i * 40}
          cy={200}
          r={1.5}
          fill="hsl(var(--gold))"
          initial={{ opacity: 0, y: 200 }}
          animate={{ 
            opacity: [0, 0.6, 0],
            y: [200, 120, 50]
          }}
          transition={{ 
            duration: 4 + i * 0.5,
            delay: i * 0.8,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      ))}
    </motion.svg>
  );
};

export default AnimatedHeroIllustration;
