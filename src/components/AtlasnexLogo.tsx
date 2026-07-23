import React from 'react';

interface AtlasnexLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textClassName?: string;
  badgeClassName?: string;
  showBadge?: boolean;
}

export const AtlasnexLogo: React.FC<AtlasnexLogoProps> = ({
  className = '',
  size = 32,
  showText = true,
  textClassName = 'text-[#111827]',
  badgeClassName = 'text-[#2563EB] bg-blue-50/80 border-blue-200/80',
  showBadge = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Precision Geometric 'A' + Quantum Nexus Icon */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            {/* Primary Gradient Background */}
            <linearGradient id="atlasGradBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>

            {/* Bright Cyan Glow for Bridge */}
            <linearGradient id="atlasGradCyan" x1="12" y1="20" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#4FD1C5" />
            </linearGradient>
          </defs>

          {/* Rounded Squircle Container with Subtle Inner Glow */}
          <rect width="40" height="40" rx="10" fill="url(#atlasGradBg)" />

          {/* High-Precision Interlocking 'A' & Diamond Facets */}
          {/* Left Diagonal Wing */}
          <path
            d="M12 30L20 8L23.2 14L17.2 30H12Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          {/* Right Diagonal Wing */}
          <path
            d="M28 30L20 8L16.8 14L22.8 30H28Z"
            fill="#FFFFFF"
            fillOpacity="0.75"
          />
          {/* High-Tech Horizontal Quantum Bridge */}
          <path
            d="M14.2 22H25.8L23.8 25H16.2L14.2 22Z"
            fill="url(#atlasGradCyan)"
          />
          {/* Central Quantum Core Node */}
          <circle cx="20" cy="20.5" r="3.2" fill="#FFFFFF" />
          <circle cx="20" cy="20.5" r="2.0" fill="#1E40AF" />
          <circle cx="20" cy="20.5" r="0.9" fill="#38BDF8" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex items-center gap-2">
          <span className={`font-display font-extrabold text-base tracking-tight ${textClassName}`}>
            ATLASNEX
          </span>
          {showBadge && (
            <span className={`text-[9px] font-bold tracking-widest px-1.5 py-0.5 rounded-full border uppercase ${badgeClassName}`}>
              AI
            </span>
          )}
        </div>
      )}
    </div>
  );
};
