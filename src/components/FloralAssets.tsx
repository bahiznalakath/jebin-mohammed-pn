import React from 'react';

interface FloralProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Watercolor-inspired botanical & floral cluster matching the reference artwork
 * (dusty mauve hibiscus, blush & cream roses, muted brown stems & seed pods).
 */
export const FloralCornerCluster: React.FC<FloralProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 360 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="blushRose" cx="45%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#FDF8F5" />
        <stop offset="55%" stopColor="#EED8D2" />
        <stop offset="100%" stopColor="#D6B4AC" />
      </radialGradient>
      <radialGradient id="mauveBloom" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stopColor="#B89B9D" />
        <stop offset="65%" stopColor="#8C6F73" />
        <stop offset="100%" stopColor="#6B5054" />
      </radialGradient>
      <radialGradient id="creamPeony" cx="45%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="60%" stopColor="#F5EAE4" />
        <stop offset="100%" stopColor="#DFC9BF" />
      </radialGradient>
    </defs>

    {/* Botanical twigs & muted brown leaves */}
    <g stroke="#7A5A4D" strokeWidth="1.2" strokeLinecap="round" opacity="0.72">
      <path d="M22 14 C65 42, 102 68, 145 78" />
      <path d="M335 16 C292 48, 255 68, 212 76" />
      <path d="M180 8 C176 44, 178 72, 184 102" />
      <path d="M52 38 C42 66, 38 88, 44 114" />
      <path d="M308 36 C318 66, 322 92, 314 118" />
    </g>

    {/* Seed pods & small buds */}
    <g fill="#B69B8D" opacity="0.75">
      <ellipse cx="44" cy="116" rx="4" ry="6" />
      <ellipse cx="30" cy="96" rx="3.2" ry="5" transform="rotate(-15 30 96)" />
      <ellipse cx="314" cy="120" rx="4" ry="6" />
      <ellipse cx="330" cy="98" rx="3.2" ry="5" transform="rotate(15 330 98)" />
      <circle cx="185" cy="106" r="3" fill="#8C6F73" />
    </g>

    {/* Soft leaves */}
    <g fill="#8B7065" opacity="0.38">
      <path d="M90 48 C72 62, 68 82, 82 94 C98 84, 104 64, 90 48Z" />
      <path d="M270 46 C288 60, 292 80, 278 92 C262 82, 256 62, 270 46Z" />
      <path d="M148 56 C132 70, 130 90, 146 98 C158 88, 160 70, 148 56Z" />
      <path d="M214 54 C230 68, 232 88, 216 96 C204 86, 202 68, 214 54Z" />
    </g>

    {/* Left Cream Peony */}
    <g transform="translate(64, 24)">
      <circle cx="0" cy="0" r="24" fill="url(#creamPeony)" opacity="0.95" />
      <circle cx="-8" cy="-4" r="14" fill="#FAF2ED" opacity="0.9" />
      <circle cx="8" cy="-2" r="13" fill="#F2E2DA" opacity="0.85" />
      <circle cx="0" cy="6" r="11" fill="#FDF8F5" opacity="0.95" />
      <circle cx="0" cy="0" r="5" fill="#DFC3B8" opacity="0.7" />
    </g>

    {/* Center-Left Blush Rose */}
    <g transform="translate(116, 28)">
      <circle cx="0" cy="0" r="28" fill="url(#blushRose)" opacity="0.96" />
      <path d="M-14 -6 C-6 -18, 12 -16, 16 -2 C18 10, 4 18, -10 12 C-18 8, -18 -2, -14 -6Z" fill="#F7EAE4" opacity="0.88" />
      <path d="M-8 -2 C-2 -10, 8 -8, 10 0 C10 8, 0 12, -6 7Z" fill="#E8CEC8" opacity="0.85" />
      <circle cx="1" cy="1" r="4" fill="#C9A39B" opacity="0.7" />
    </g>

    {/* Center Dusty Mauve Hibiscus */}
    <g transform="translate(182, 30)">
      <ellipse cx="-18" cy="-4" rx="20" ry="15" transform="rotate(-22 -18 -4)" fill="url(#mauveBloom)" opacity="0.92" />
      <ellipse cx="18" cy="-4" rx="20" ry="15" transform="rotate(22 18 -4)" fill="url(#mauveBloom)" opacity="0.9" />
      <ellipse cx="-12" cy="14" rx="18" ry="14" transform="rotate(20 -12 14)" fill="url(#mauveBloom)" opacity="0.88" />
      <ellipse cx="12" cy="14" rx="18" ry="14" transform="rotate(-20 12 14)" fill="url(#mauveBloom)" opacity="0.86" />
      <ellipse cx="0" cy="-12" rx="18" ry="14" fill="#9E8285" opacity="0.92" />
      <circle cx="0" cy="2" r="6" fill="#5D4245" opacity="0.75" />
      <line x1="0" y1="2" x2="0" y2="34" stroke="#C8ABA6" strokeWidth="1.4" />
      <circle cx="-2" cy="35" r="1.8" fill="#E8CEC8" />
      <circle cx="2" cy="35" r="1.8" fill="#E8CEC8" />
    </g>

    {/* Center-Right Blush Rose */}
    <g transform="translate(248, 26)">
      <circle cx="0" cy="0" r="26" fill="url(#blushRose)" opacity="0.96" />
      <path d="M-12 -5 C-5 -16, 10 -14, 14 -1 C15 9, 3 16, -9 10Z" fill="#FAF0EB" opacity="0.9" />
      <circle cx="0" cy="0" r="7" fill="#E4C4BC" opacity="0.8" />
    </g>

    {/* Right Cream Blossom */}
    <g transform="translate(302, 24)">
      <ellipse cx="0" cy="8" rx="22" ry="26" fill="url(#creamPeony)" opacity="0.95" />
      <path d="M-12 2 C-6 -10, 6 -10, 12 2 C8 18, -8 18, -12 2Z" fill="#FFFFFF" opacity="0.85" />
      <circle cx="0" cy="8" r="4" fill="#D5B6AA" opacity="0.75" />
    </g>
  </svg>
);

export const FloralSprig: React.FC<FloralProps> = ({ className, style }) => (
  <svg
    viewBox="0 0 180 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <path d="M10 20 Q50 18 76 20" stroke="#8C6F73" strokeWidth="1" strokeOpacity="0.45" />
    <path d="M104 20 Q130 18 170 20" stroke="#8C6F73" strokeWidth="1" strokeOpacity="0.45" />
    <path d="M62 20 C56 12, 46 12, 44 19 C50 24, 58 23, 62 20Z" fill="#A58A82" fillOpacity="0.45" />
    <path d="M118 20 C124 12, 134 12, 136 19 C130 24, 122 23, 118 20Z" fill="#A58A82" fillOpacity="0.45" />
    <circle cx="90" cy="20" r="8" fill="#E8CEC8" fillOpacity="0.9" />
    <circle cx="90" cy="20" r="4.5" fill="#8C6F73" fillOpacity="0.75" />
    <circle cx="78" cy="18" r="3.5" fill="#F2E2DA" />
    <circle cx="102" cy="18" r="3.5" fill="#F2E2DA" />
  </svg>
);
