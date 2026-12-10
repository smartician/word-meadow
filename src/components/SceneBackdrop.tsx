import React, { useState } from 'react';
import type { SceneData, VectorBackdropId } from '../data/scenes';

interface SceneBackdropProps {
  scene: SceneData;
  className?: string;
}

function renderVectorBackdrop(theme: VectorBackdropId): React.ReactNode {
  switch (theme) {
    case 'art':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#FEF9C3" />
          <rect y="330" width="800" height="120" fill="#FDE68A" />
          <circle cx="150" cy="110" r="90" fill="#BAE6FD" opacity="0.7" />
          <circle cx="670" cy="130" r="110" fill="#FBCFE8" opacity="0.6" />
          <path d="M0 320 Q200 280 420 320 T800 300 L800 340 L0 340 Z" fill="#FDBA74" opacity="0.45" />
          <rect x="70" y="70" width="160" height="200" rx="16" fill="#FFFFFF" opacity="0.65" />
          <rect x="570" y="90" width="140" height="170" rx="16" fill="#FFFFFF" opacity="0.55" />
        </svg>
      );

    case 'garden':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#E0F2FE" />
          <circle cx="680" cy="85" r="46" fill="#FDE047" />
          <path d="M0 290 Q240 230 480 280 T800 260 L800 450 L0 450 Z" fill="#BBF7D0" />
          <path d="M0 340 Q260 300 540 340 T800 320 L800 450 L0 450 Z" fill="#86EFAC" />
          <ellipse cx="180" cy="95" rx="68" ry="26" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="420" cy="70" rx="54" ry="20" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'pond':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#ECFEFF" />
          <path d="M0 240 Q200 210 420 235 T800 220 L800 450 L0 450 Z" fill="#A5F3FC" />
          <path d="M0 330 Q260 290 540 330 T800 310 L800 450 L0 450 Z" fill="#86EFAC" opacity="0.8" />
          <ellipse cx="400" cy="300" rx="280" ry="55" fill="#67E8F9" opacity="0.5" />
          <circle cx="140" cy="85" r="40" fill="#FEF08A" />
        </svg>
      );

    case 'morning':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#FFF7ED" />
          <circle cx="400" cy="240" r="140" fill="#FDE68A" opacity="0.65" />
          <path d="M0 310 Q220 260 460 300 T800 285 L800 450 L0 450 Z" fill="#FED7AA" opacity="0.7" />
          <rect x="60" y="65" width="190" height="210" rx="18" fill="#E0F2FE" opacity="0.75" />
          <rect x="550" y="65" width="190" height="210" rx="18" fill="#E0F2FE" opacity="0.75" />
        </svg>
      );

    case 'sports':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#DBEAFE" />
          <path d="M0 260 Q240 230 500 250 T800 240 L800 450 L0 450 Z" fill="#86EFAC" />
          <rect y="310" width="800" height="140" fill="#4ADE80" opacity="0.7" />
          <line x1="0" y1="335" x2="800" y2="335" stroke="#FFFFFF" strokeWidth="6" opacity="0.7" />
          <ellipse cx="200" cy="90" rx="75" ry="26" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="600" cy="110" rx="60" ry="22" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'city':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#E0F2FE" />
          <rect x="40" y="130" width="110" height="220" rx="10" fill="#CBD5E1" />
          <rect x="170" y="90" width="130" height="260" rx="10" fill="#93C5FD" opacity="0.7" />
          <rect x="330" y="150" width="120" height="200" rx="10" fill="#FDE68A" opacity="0.8" />
          <rect x="480" y="100" width="140" height="250" rx="10" fill="#CBD5E1" />
          <rect x="640" y="140" width="120" height="210" rx="10" fill="#FCA5A5" opacity="0.6" />
          <rect y="330" width="800" height="120" fill="#94A3B8" opacity="0.55" />
        </svg>
      );

    case 'beach':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#E0F2FE" />
          <circle cx="660" cy="85" r="45" fill="#FACC15" />
          <rect y="230" width="800" height="100" fill="#38BDF8" opacity="0.55" />
          <path d="M0 305 Q220 280 480 310 T800 295 L800 450 L0 450 Z" fill="#FDE68A" />
          <ellipse cx="180" cy="85" rx="70" ry="24" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'pet':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#FFFBEB" />
          <circle cx="160" cy="140" r="100" fill="#FDE68A" opacity="0.55" />
          <circle cx="650" cy="120" r="95" fill="#BBF7D0" opacity="0.55" />
          <path d="M0 320 Q240 285 480 320 T800 305 L800 450 L0 450 Z" fill="#FED7AA" opacity="0.6" />
        </svg>
      );

    case 'bedtime':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#1E1B4B" />
          <circle cx="660" cy="95" r="42" fill="#FEF08A" opacity="0.9" />
          <circle cx="120" cy="90" r="4" fill="#FDE68A" />
          <circle cx="260" cy="70" r="3" fill="#FDE68A" />
          <circle cx="430" cy="100" r="4" fill="#FDE68A" />
          <circle cx="520" cy="60" r="3" fill="#FDE68A" />
          <circle cx="740" cy="150" r="3.5" fill="#FDE68A" />
          <path d="M0 330 Q220 290 480 325 T800 310 L800 450 L0 450 Z" fill="#312E81" />
        </svg>
      );

    case 'treasure':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#BAE6FD" />
          <circle cx="130" cy="80" r="42" fill="#FDE047" />
          <rect y="240" width="800" height="100" fill="#0EA5E9" opacity="0.45" />
          <path d="M120 320 Q400 245 680 320 L800 450 L0 450 Z" fill="#FDE68A" />
        </svg>
      );

    case 'meadow':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#E0F2FE" />
          <path d="M0 270 Q200 220 420 265 T800 250 L800 450 L0 450 Z" fill="#BBF7D0" />
          <path d="M0 330 Q260 295 540 335 T800 320 L800 450 L0 450 Z" fill="#86EFAC" />
          <circle cx="140" cy="360" r="8" fill="#F472B6" />
          <circle cx="340" cy="370" r="8" fill="#FACC15" />
          <circle cx="620" cy="355" r="8" fill="#F472B6" />
          <ellipse cx="580" cy="85" rx="75" ry="26" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'builder':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#EFF6FF" />
          <path d="M0 320 Q240 280 500 315 T800 300 L800 450 L0 450 Z" fill="#FDE68A" opacity="0.8" />
          <rect x="80" y="140" width="120" height="180" rx="8" fill="#CBD5E1" opacity="0.55" />
          <rect x="610" y="110" width="110" height="210" rx="8" fill="#BFDBFE" opacity="0.65" />
        </svg>
      );

    case 'mountain':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#E0F2FE" />
          <polygon points="40,340 230,130 420,340" fill="#94A3B8" opacity="0.55" />
          <polygon points="280,340 500,100 720,340" fill="#64748B" opacity="0.5" />
          <polygon points="455,150 500,100 545,150 520,142 500,155 480,142" fill="#FFFFFF" opacity="0.9" />
          <path d="M0 310 Q240 275 500 310 T800 295 L800 450 L0 450 Z" fill="#BBF7D0" />
        </svg>
      );

    case 'orchard':
      return (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="800" height="450" fill="#FEF3C7" />
          <circle cx="140" cy="180" r="75" fill="#86EFAC" opacity="0.7" />
          <circle cx="660" cy="175" r="82" fill="#86EFAC" opacity="0.7" />
          <path d="M0 300 Q240 265 480 305 T800 290 L800 450 L0 450 Z" fill="#FDE68A" />
          <ellipse cx="400" cy="80" rx="75" ry="26" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
  }
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({
  scene,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const resolvedBackdropSrc = scene.backdropImage
    ? scene.backdropImage.startsWith('/')
      ? `${import.meta.env.BASE_URL}${scene.backdropImage.slice(1)}`
      : scene.backdropImage
    : undefined;

  if (resolvedBackdropSrc && !imageError) {
    return (
      <img
        src={resolvedBackdropSrc}
        alt={`${scene.title} illustrated backdrop`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`pointer-events-none h-full w-full object-cover ${className}`}
      />
    );
  }

  if (scene.vectorBackdrop) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none h-full w-full ${className}`}
      >
        {renderVectorBackdrop(scene.vectorBackdrop)}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${
        scene.isDarkScene
          ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800'
          : 'bg-gradient-to-br from-sky-100 via-emerald-50 to-amber-50'
      } ${className}`}
    />
  );
};
