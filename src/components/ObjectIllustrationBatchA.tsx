import React from 'react';

const OUTLINE = '#1E293B';

export type BatchAObjectId =
  | 'run'
  | 'jump'
  | 'swim'
  | 'spin'
  | 'clap'
  | 'sing'
  | 'dance'
  | 'bell'
  | 'horn'
  | 'hum'
  | 'rain'
  | 'wind'
  | 'drip'
  | 'coat'
  | 'boot'
  | 'draw'
  | 'paint'
  | 'cut'
  | 'glue'
  | 'fold'
  | 'ant'
  | 'bee'
  | 'fly'
  | 'dig'
  | 'grow'
  | 'snow'
  | 'sled'
  | 'ski'
  | 'hat'
  | 'melt'
  | 'bake'
  | 'mix'
  | 'roll'
  | 'bun'
  | 'pie'
  | 'duck'
  | 'dive'
  | 'hop'
  | 'lily'
  | 'reed'
  | 'wake'
  | 'wash'
  | 'eat'
  | 'read'
  | 'walk'
  | 'kick'
  | 'pass'
  | 'goal'
  | 'bat'
  | 'win';

export function renderBatchAArtwork(id: BatchAObjectId): React.ReactNode {
  switch (id) {
    case 'run':
      return (
        <g>
          {/* Speed lines */}
          <path d="M16 44 L34 44 M12 56 L30 56 M18 68 L32 68" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          {/* Head */}
          <circle cx="64" cy="26" r="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Torso leaning forward */}
          <path d="M58 37 L70 39 L62 64 L50 61 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Pumping arms */}
          <path d="M62 42 L78 48 L84 39" fill="none" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 42 L42 50 L38 60" fill="none" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Striding legs */}
          <path d="M60 63 L76 74 L84 94" fill="none" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 63 L40 78 L26 84" fill="none" stroke="#1D4ED8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Sneakers */}
          <ellipse cx="88" cy="95" rx="8" ry="4.5" fill="#FACC15" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="24" cy="86" rx="8" ry="4.5" transform="rotate(-25 24 86)" fill="#FACC15" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'jump':
      return (
        <g>
          {/* Jump arc */}
          <path d="M24 92 Q60 68 96 92" fill="none" stroke="#86EFAC" strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round" />
          {/* Upward arrows */}
          <path d="M26 52 L26 32 M21 38 L26 31 L31 38" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94 52 L94 32 M89 38 L94 31 L99 38" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Joyful jumper */}
          <circle cx="60" cy="24" r="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M50 36 L70 36 L68 62 L52 62 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Raised arms */}
          <path d="M50 40 L36 24 M70 40 L84 24" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          {/* Bent jumping legs */}
          <path d="M55 62 L44 76 L50 86 M65 62 L76 76 L70 86" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'swim':
      return (
        <g>
          {/* Water */}
          <path d="M14 66 Q30 58 46 66 Q62 74 78 66 Q94 58 106 66 L106 98 L14 98 Z" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Swimmer */}
          <circle cx="72" cy="48" r="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Goggles */}
          <rect x="66" y="45" width="14" height="5" rx="2.5" fill="#2563EB" />
          {/* Swimming arm */}
          <path d="M62 56 Q46 38 30 52" fill="none" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M62 56 Q46 38 30 52" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Splash drops */}
          <circle cx="24" cy="40" r="3" fill="#BAE6FD" />
          <circle cx="34" cy="34" r="2.5" fill="#BAE6FD" />
          {/* Ripples */}
          <path d="M26 82 Q44 77 60 82 Q76 87 94 82" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'spin':
      return (
        <g>
          {/* Circular motion arrows */}
          <path d="M24 58 A36 36 0 0 1 60 22" fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="64,22 55,17 55,27" fill="#3B82F6" />
          <path d="M96 62 A36 36 0 0 1 60 98" fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="56,98 65,93 65,103" fill="#3B82F6" />
          {/* Spinning Top */}
          <rect x="56" y="28" width="8" height="14" rx="3" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="60" cy="54" rx="26" ry="12" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" />
          <ellipse cx="60" cy="52" rx="18" ry="7" fill="#FACC15" />
          <polygon points="36,58 84,58 60,90" fill="#2563EB" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    case 'clap':
      return (
        <g>
          {/* Sound bursts */}
          <path d="M60 16 L60 27 M44 22 L50 30 M76 22 L70 30" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          {/* Left Hand */}
          <path
            d="M24 88 L38 56 C40 50, 48 52, 46 58 L54 42 C56 37, 62 39, 60 45 L56 64 L56 84 L38 96 Z"
            fill="#FDBA74"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Right Hand */}
          <path
            d="M96 88 L82 56 C80 50, 72 52, 74 58 L66 42 C64 37, 58 39, 60 45 L64 64 L64 84 L82 96 Z"
            fill="#FED7AA"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'sing':
      return (
        <g>
          {/* Musical notes */}
          <path d="M84 34 L84 18 L96 16 L96 31" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="81" cy="34" r="4" fill="#2563EB" />
          <circle cx="93" cy="31" r="4" fill="#2563EB" />
          {/* Singing child head */}
          <circle cx="48" cy="56" r="24" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          <path d="M24 52 C24 30, 72 30, 72 52 Q60 40 48 44 Q36 40 24 52 Z" fill="#78350F" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="40" cy="54" r="3" fill={OUTLINE} />
          <circle cx="56" cy="54" r="3" fill={OUTLINE} />
          {/* Open singing mouth */}
          <ellipse cx="48" cy="67" rx="5.5" ry="6.5" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.2" />
          {/* Microphone */}
          <rect x="64" y="72" width="7" height="24" rx="3" fill="#475569" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="67.5" cy="68" r="7" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'dance':
      return (
        <g>
          {/* Music notes */}
          <circle cx="24" cy="36" r="4" fill="#EC4899" />
          <path d="M27 36 L27 22 L35 20" fill="none" stroke="#EC4899" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="96" cy="40" r="4" fill="#8B5CF6" />
          <path d="M99 40 L99 26 L106 24" fill="none" stroke="#8B5CF6" strokeWidth="2.8" strokeLinecap="round" />
          {/* Dancer */}
          <circle cx="60" cy="24" r="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M52 36 L68 36 L78 66 L42 66 Z" fill="#EC4899" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Expressive arms */}
          <path d="M52 40 Q36 28 28 42 M68 40 Q84 22 92 32" fill="none" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          {/* Dancing legs */}
          <path d="M52 66 L44 88 L36 92 M68 66 L80 82 L88 78" fill="none" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'bell':
      return (
        <g>
          {/* Ringing waves */}
          <path d="M24 44 Q18 54 24 64 M96 44 Q102 54 96 64" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Bell */}
          <path
            d="M60 22 C43 22, 36 38, 34 58 L26 76 L94 76 L86 58 C84 38, 77 22, 60 22 Z"
            fill="#FACC15"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="81" r="7" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="60" cy="18" r="5" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M45 36 Q42 50 38 66" fill="none" stroke="#FEF9C3" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'horn':
      return (
        <g>
          {/* Sound lines */}
          <path d="M96 36 L106 30 M98 50 L110 50 M96 64 L106 70" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Trumpet body */}
          <rect x="20" y="46" width="48" height="10" rx="4" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.8" />
          <polygon points="66,46 92,28 92,74 66,56" fill="#FBBF24" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Valves */}
          <rect x="40" y="36" width="5" height="12" rx="2" fill="#D97706" stroke={OUTLINE} strokeWidth="2" />
          <rect x="48" y="36" width="5" height="12" rx="2" fill="#D97706" stroke={OUTLINE} strokeWidth="2" />
          <rect x="56" y="36" width="5" height="12" rx="2" fill="#D97706" stroke={OUTLINE} strokeWidth="2" />
          {/* Loop */}
          <rect x="36" y="56" width="28" height="12" rx="6" fill="none" stroke="#D97706" strokeWidth="5" />
          <rect x="14" y="48" width="8" height="6" rx="2" fill="#FDE047" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'hum':
      return (
        <g>
          {/* Hummingbird */}
          <path d="M62 46 Q86 22 92 40 Q82 54 64 54 Z" fill="#34D399" stroke={OUTLINE} strokeWidth="2.8" />
          <ellipse cx="56" cy="60" rx="18" ry="13" transform="rotate(-20 56 60)" fill="#10B981" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="42" cy="48" r="11" fill="#10B981" stroke={OUTLINE} strokeWidth="3" />
          {/* Long beak */}
          <polygon points="32,46 14,42 32,51" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="46" r="2.5" fill={OUTLINE} />
          {/* Musical notes */}
          <circle cx="88" cy="76" r="3.5" fill="#2563EB" />
          <path d="M91 76 L91 62 L100 60" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'rain':
      return (
        <g>
          {/* Cloud */}
          <path
            d="M32 54 C22 54, 18 42, 26 36 C28 24, 44 20, 54 27 C62 18, 82 20, 86 35 C97 37, 98 54, 86 54 Z"
            fill="#CBD5E1"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Raindrops */}
          <path d="M36 66 L32 78 M52 68 L48 80 M68 66 L64 78 M82 68 L78 80 M44 86 L40 96 M62 86 L58 96" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'wind':
      return (
        <g>
          {/* Swirling wind */}
          <path d="M16 44 L70 44 C82 44, 84 28, 72 28 C64 28, 62 36, 68 38" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 60 L88 60 C98 60, 100 46, 90 46" fill="none" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 76 L68 76 C78 76, 80 90, 70 90 C63 90, 62 83, 67 82" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          {/* Blowing leaves */}
          <path d="M88 74 Q98 66 102 76 Q92 82 88 74 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2" />
          <path d="M34 28 Q42 20 46 29 Q37 35 34 28 Z" fill="#4ADE80" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'drip':
      return (
        <g>
          {/* Leaf */}
          <path d="M18 32 Q52 16 74 36 Q46 50 18 32 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Falling droplet */}
          <path d="M72 48 Q82 64 72 72 Q62 64 72 48 Z" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Puddle ripple */}
          <ellipse cx="72" cy="90" rx="26" ry="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="72" cy="90" rx="13" ry="3.5" fill="none" stroke="#0284C7" strokeWidth="2" />
        </g>
      );

    case 'coat':
      return (
        <g>
          {/* Yellow Raincoat */}
          <path
            d="M44 26 L76 26 L98 56 L86 64 L78 50 L78 96 L42 96 L42 50 L34 64 L22 56 Z"
            fill="#FACC15"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Hood / Collar */}
          <path d="M44 26 Q60 38 76 26 Q72 16 60 16 Q48 16 44 26 Z" fill="#EAB308" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="60" y1="34" x2="60" y2="96" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="55" cy="50" r="2.5" fill={OUTLINE} />
          <circle cx="55" cy="65" r="2.5" fill={OUTLINE} />
          <circle cx="55" cy="80" r="2.5" fill={OUTLINE} />
        </g>
      );

    case 'boot':
      return (
        <g>
          {/* Puddle */}
          <ellipse cx="62" cy="96" rx="34" ry="7" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2" />
          {/* Rain boot */}
          <path
            d="M40 24 L68 24 L68 70 L90 76 C94 78, 94 92, 86 92 L38 92 Z"
            fill="#FACC15"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="38" y="88" width="52" height="7" rx="3" fill="#EA580C" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="40" y="24" width="28" height="8" rx="2" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      );

    case 'draw':
      return (
        <g>
          {/* Sketchpad */}
          <rect x="20" y="24" width="64" height="74" rx="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          {/* Drawn star */}
          <path d="M44 46 L48 56 L58 57 L50 64 L52 74 L44 69 L36 74 L38 64 L30 57 L40 56 Z" fill="#FDE047" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Pencil */}
          <g transform="rotate(-35 84 60)">
            <rect x="78" y="34" width="12" height="44" rx="2" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
            <polygon points="78,78 90,78 84,92" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="78" y="26" width="12" height="8" rx="2" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.5" />
          </g>
        </g>
      );

    case 'paint':
      return (
        <g>
          {/* Palette */}
          <path
            d="M58 26 C32 26, 18 46, 22 68 C26 88, 50 96, 74 90 C92 86, 98 68, 86 58 C78 52, 88 40, 82 32 C76 26, 68 26, 58 26 Z"
            fill="#FDE68A"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          <circle cx="40" cy="46" r="6" fill="#EF4444" />
          <circle cx="58" cy="39" r="6" fill="#3B82F6" />
          <circle cx="36" cy="68" r="6" fill="#22C55E" />
          <circle cx="54" cy="78" r="6" fill="#A855F7" />
          {/* Paintbrush */}
          <line x1="68" y1="74" x2="98" y2="26" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
          <path d="M92 35 L104 20 L101 38 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'cut':
      return (
        <g>
          {/* Paper strip */}
          <rect x="20" y="24" width="80" height="24" rx="4" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="60" y1="24" x2="60" y2="48" stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" />
          {/* Scissors */}
          <line x1="48" y1="76" x2="66" y2="38" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <line x1="72" y1="76" x2="54" y2="38" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <circle cx="44" cy="84" r="11" fill="none" stroke="#EF4444" strokeWidth="6" />
          <circle cx="76" cy="84" r="11" fill="none" stroke="#EF4444" strokeWidth="6" />
          <circle cx="60" cy="56" r="3" fill={OUTLINE} />
        </g>
      );

    case 'glue':
      return (
        <g>
          {/* Nozzle */}
          <polygon points="54,26 66,26 62,12 58,12" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="50" y="26" width="20" height="10" rx="2" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Bottle */}
          <rect x="38" y="36" width="44" height="60" rx="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <rect x="44" y="50" width="32" height="28" rx="4" fill="#3B82F6" />
          <circle cx="60" cy="64" r="7" fill="#FACC15" />
        </g>
      );

    case 'fold':
      return (
        <g>
          {/* Paper Airplane */}
          <polygon points="18,60 100,26 78,86 58,68" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="100,26 58,68 48,86 44,64" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Dashed fold trail */}
          <path d="M14 82 Q30 78 40 70" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
        </g>
      );

    case 'ant':
      return (
        <g>
          {/* Legs */}
          <path d="M48 64 L38 82 M60 66 L60 84 M72 64 L82 82" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          {/* Abdomen, Thorax, Head */}
          <ellipse cx="78" cy="62" rx="14" ry="11" fill="#B45309" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="58" cy="58" r="9" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="40" cy="52" r="11" fill="#B45309" stroke={OUTLINE} strokeWidth="3" />
          {/* Antennae */}
          <path d="M35 42 L26 30 M42 41 L38 28" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="36" cy="51" r="2.5" fill="#FFFFFF" />
          <circle cx="36" cy="51" r="1.2" fill={OUTLINE} />
        </g>
      );

    case 'bee':
      return (
        <g>
          {/* Wings */}
          <ellipse cx="52" cy="36" rx="12" ry="16" transform="rotate(-15 52 36)" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="68" cy="36" rx="12" ry="16" transform="rotate(15 68 36)" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Body */}
          <ellipse cx="60" cy="64" rx="24" ry="18" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          {/* Stripes */}
          <path d="M52 47 L52 81 M64 46 L64 82 M75 50 L75 78" stroke={OUTLINE} strokeWidth="6" />
          {/* Eye & Smile */}
          <circle cx="43" cy="60" r="3" fill={OUTLINE} />
          <path d="M38 68 Q43 72 47 68" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Stinger */}
          <polygon points="84,61 94,64 84,67" fill={OUTLINE} />
        </g>
      );

    case 'fly':
      return (
        <g>
          {/* Flight loop trail */}
          <path d="M16 78 Q28 50 44 62 Q54 70 46 80" fill="none" stroke="#93C5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
          {/* Butterfly */}
          <ellipse cx="48" cy="44" rx="16" ry="13" transform="rotate(-25 48 44)" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.8" />
          <ellipse cx="76" cy="44" rx="16" ry="13" transform="rotate(25 76 44)" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.8" />
          <ellipse cx="52" cy="62" rx="11" ry="10" fill="#A855F7" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="72" cy="62" rx="11" ry="10" fill="#A855F7" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="59" y="36" width="6" height="36" rx="3" fill={OUTLINE} />
          <path d="M60 36 L52 24 M64 36 L72 24" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'dig':
      return (
        <g>
          {/* Soil Mound */}
          <path d="M20 92 Q60 66 100 92 Z" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
          {/* Garden Trowel */}
          <g transform="rotate(35 60 54)">
            <rect x="55" y="18" width="10" height="24" rx="4" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="58" y="42" width="4" height="12" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
            <path d="M46 54 L74 54 L68 82 Q60 90 52 82 Z" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          </g>
          {/* Dirt crumbs */}
          <circle cx="38" cy="70" r="3" fill="#78350F" />
          <circle cx="82" cy="66" r="3.5" fill="#78350F" />
        </g>
      );

    case 'grow':
      return (
        <g>
          {/* Soil */}
          <path d="M22 92 Q60 76 98 92 Z" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
          {/* Up arrow */}
          <path d="M88 64 L88 30 M82 37 L88 29 L94 37" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Sprouting plant */}
          <path d="M60 84 L60 40" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 60 Q40 50 38 36 Q54 38 60 60 Z" fill="#4ADE80" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M60 50 Q80 40 82 26 Q66 28 60 50 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'snow':
      return (
        <g>
          {/* Snowflake */}
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 60} 60 60)`}>
              <line x1="60" y1="20" x2="60" y2="60" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
              <line x1="60" y1="32" x2="50" y2="24" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              <line x1="60" y1="32" x2="70" y2="24" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="60" cy="60" r="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        </g>
      );

    case 'sled':
      return (
        <g>
          {/* Wooden Sled */}
          <path d="M24 80 L94 80 C102 80, 106 70, 96 66" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <line x1="36" y1="68" x2="36" y2="80" stroke={OUTLINE} strokeWidth="4" />
          <line x1="78" y1="68" x2="78" y2="80" stroke={OUTLINE} strokeWidth="4" />
          <rect x="20" y="60" width="68" height="10" rx="4" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="26" y="54" width="56" height="6" rx="2" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'ski':
      return (
        <g>
          {/* Skis */}
          <path d="M22 86 L92 66 C100 64, 104 58, 98 54" fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
          <path d="M26 96 L96 76 C104 74, 108 68, 102 64" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          {/* Poles */}
          <line x1="42" y1="26" x2="64" y2="94" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="68" y1="22" x2="88" y2="88" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="62" cy="88" r="4" fill="#FACC15" />
          <circle cx="86" cy="82" r="4" fill="#FACC15" />
        </g>
      );

    case 'hat':
      return (
        <g>
          {/* Pom-pom */}
          <circle cx="60" cy="24" r="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Knit Beanie */}
          <path d="M28 70 C28 38, 92 38, 92 70 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" />
          <path d="M40 44 L40 70 M60 40 L60 70 M80 44 L80 70" stroke="#DC2626" strokeWidth="3" />
          {/* Ribbed Brim */}
          <rect x="24" y="68" width="72" height="18" rx="8" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'melt':
      return (
        <g>
          {/* Sun */}
          <circle cx="88" cy="28" r="12" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Puddle */}
          <ellipse cx="60" cy="90" rx="38" ry="10" fill="#7DD3FC" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Melting Ice Cube */}
          <path d="M38 56 L72 52 L78 82 Q60 88 38 82 Z" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Drops */}
          <path d="M52 74 Q56 82 52 86 Q48 82 52 74 Z" fill="#38BDF8" />
        </g>
      );

    case 'bake':
      return (
        <g>
          {/* Steam */}
          <path d="M46 26 Q42 18 48 12 M62 24 Q58 16 64 10 M76 26 Q72 18 78 12" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Oven */}
          <rect x="24" y="34" width="72" height="62" rx="8" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="38" cy="44" r="3.5" fill={OUTLINE} />
          <circle cx="50" cy="44" r="3.5" fill={OUTLINE} />
          <circle cx="82" cy="44" r="3.5" fill="#EF4444" />
          {/* Oven Window showing warm glow + loaf */}
          <rect x="34" y="54" width="52" height="32" rx="4" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M44 78 C44 66, 76 66, 76 78 Z" fill="#D97706" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'mix':
      return (
        <g>
          {/* Whisk */}
          <line x1="72" y1="18" x2="62" y2="48" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="59" cy="54" rx="8" ry="14" transform="rotate(15 59 54)" fill="none" stroke="#64748B" strokeWidth="2.5" />
          {/* Swirl */}
          <path d="M40 52 Q60 44 80 52" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="4 4" />
          {/* Mixing Bowl */}
          <path d="M22 54 L98 54 C96 84, 80 94, 60 94 C40 94, 24 84, 22 54 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="60" cy="54" rx="38" ry="9" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'roll':
      return (
        <g>
          {/* Dough */}
          <ellipse cx="60" cy="78" rx="38" ry="12" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Rolling Pin */}
          <g transform="rotate(-12 60 58)">
            <rect x="20" y="52" width="14" height="10" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="86" y="52" width="14" height="10" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="34" y="46" width="52" height="22" rx="6" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          </g>
        </g>
      );

    case 'bun':
      return (
        <g>
          {/* Cinnamon / Glazed Bun */}
          <ellipse cx="60" cy="68" rx="34" ry="22" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          <path d="M60 52 C74 52, 78 68, 66 74 C52 80, 42 66, 52 56 C58 50, 68 54, 64 62" fill="none" stroke="#FEF3C7" strokeWidth="5" strokeLinecap="round" />
          <path d="M36 58 Q48 48 60 52 Q74 48 84 58" fill="none" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'pie':
      return (
        <g>
          {/* Pie Pan */}
          <path d="M20 62 L100 62 L90 88 L30 88 Z" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Golden Crust */}
          <ellipse cx="60" cy="62" rx="40" ry="14" fill="#F59E0B" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="60" cy="62" rx="31" ry="9" fill="#EF4444" />
          {/* Lattice strips */}
          <path d="M40 56 L78 68 M40 68 L78 56" stroke="#FDE68A" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'duck':
      return (
        <g>
          {/* Water ripple */}
          <ellipse cx="60" cy="92" rx="34" ry="7" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2" />
          {/* Body */}
          <ellipse cx="62" cy="72" rx="26" ry="18" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <path d="M54 66 Q72 64 76 76 Q60 80 54 66 Z" fill="#EAB308" stroke={OUTLINE} strokeWidth="2" />
          {/* Head */}
          <circle cx="44" cy="44" r="15" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          {/* Beak */}
          <polygon points="30,43 16,48 30,52" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="40" cy="41" r="2.8" fill={OUTLINE} />
        </g>
      );

    case 'dive':
      return (
        <g>
          {/* Water Splash */}
          <path d="M16 76 Q36 68 60 76 Q84 84 104 76 L104 98 L16 98 Z" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M44 74 L34 56 M76 74 L86 56" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
          {/* Diving arrow/person */}
          <path d="M36 22 Q54 24 60 66" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeDasharray="5 5" strokeLinecap="round" />
          <circle cx="60" cy="56" r="8" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M52 46 L42 26 M68 46 L52 24" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'hop':
      return (
        <g>
          {/* Hop arcs */}
          <path d="M22 86 Q40 52 58 86 M58 86 Q78 52 96 86" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeDasharray="5 5" strokeLinecap="round" />
          {/* Little Bunny */}
          <ellipse cx="42" cy="56" rx="13" ry="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="52" cy="44" r="9" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          <ellipse cx="49" cy="28" rx="3.5" ry="9" transform="rotate(-12 49 28)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="56" cy="28" rx="3.5" ry="9" transform="rotate(8 56 28)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="55" cy="43" r="2" fill={OUTLINE} />
          <circle cx="28" cy="56" r="4" fill="#F1F5F9" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'lily':
      return (
        <g>
          {/* Lily Pad */}
          <path d="M60 72 L94 64 A36 16 0 1 1 88 58 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Pink Water Lily */}
          <polygon points="60,28 50,52 70,52" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="40,38 48,60 60,54" fill="#F9A8D4" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="80,38 72,60 60,54" fill="#F9A8D4" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="54" r="6" fill="#FACC15" />
        </g>
      );

    case 'reed':
      return (
        <g>
          {/* Pond base */}
          <ellipse cx="60" cy="94" rx="36" ry="7" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2" />
          {/* Stems & Cattails */}
          <line x1="44" y1="92" x2="44" y2="26" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <rect x="38" y="34" width="12" height="24" rx="6" fill="#78350F" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="66" y1="92" x2="66" y2="20" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <rect x="60" y="28" width="12" height="26" rx="6" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M44 90 Q28 66 26 52 M66 90 Q84 68 88 54" fill="none" stroke="#22C55E" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'wake':
      return (
        <g>
          {/* Sunbeams */}
          <circle cx="88" cy="28" r="13" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Alarm clock */}
          <circle cx="48" cy="64" r="24" fill="#FFFFFF" stroke="#EF4444" strokeWidth="5" />
          <circle cx="32" cy="40" r="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="64" cy="40" r="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="48" y1="64" x2="48" y2="50" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="64" x2="60" y2="64" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M22 30 Q18 38 22 46 M74 30 Q78 38 74 46" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'wash':
      return (
        <g>
          {/* Faucet */}
          <path d="M26 24 L56 24 Q64 24 64 34 L64 42" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" />
          {/* Water */}
          <path d="M60 44 L58 66 M68 44 L70 66" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          {/* Hands & Bubbles */}
          <ellipse cx="48" cy="76" rx="14" ry="8" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="72" cy="78" rx="14" ry="8" fill="#FED7AA" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="54" cy="66" r="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="66" cy="64" r="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="60" cy="74" r="4" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
        </g>
      );

    case 'eat':
      return (
        <g>
          {/* Plate */}
          <circle cx="60" cy="62" r="32" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="60" cy="62" r="22" fill="#FEF3C7" stroke="#CBD5E1" strokeWidth="2" />
          {/* Food */}
          <circle cx="54" cy="58" r="7" fill="#EF4444" />
          <circle cx="68" cy="64" r="7" fill="#22C55E" />
          {/* Fork & Spoon */}
          <line x1="20" y1="34" x2="20" y2="88" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M16 34 L16 46 M20 34 L20 46 M24 34 L24 46" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="44" x2="100" y2="88" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="100" cy="38" rx="6" ry="9" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'read':
      return (
        <g>
          {/* Open Book */}
          <path d="M18 38 L60 46 L60 92 L18 84 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M102 38 L60 46 L60 92 L102 84 Z" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <line x1="26" y1="52" x2="52" y2="57" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="26" y1="64" x2="52" y2="69" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="57" x2="94" y2="52" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <rect x="70" y="64" width="20" height="14" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </g>
      );

    case 'walk':
      return (
        <g>
          {/* Footsteps */}
          <ellipse cx="26" cy="78" rx="8" ry="13" transform="rotate(-18 26 78)" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="56" cy="54" rx="8" ry="13" transform="rotate(12 56 54)" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="86" cy="34" rx="8" ry="13" transform="rotate(-12 86 34)" fill="#2563EB" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Motion arrows */}
          <path d="M20 96 L96 76" fill="none" stroke="#93C5FD" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
        </g>
      );

    case 'kick':
      return (
        <g>
          {/* Motion lines */}
          <path d="M48 68 L68 58 M52 76 L72 68" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Kicking Leg & Shoe */}
          <path d="M24 34 L38 74 L56 76" fill="none" stroke="#1D4ED8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="52" cy="78" rx="12" ry="6.5" transform="rotate(-15 52 78)" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Soccer Ball */}
          <circle cx="84" cy="48" r="18" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <polygon points="84,38 91,44 88,52 80,52 77,44" fill={OUTLINE} />
        </g>
      );

    case 'pass':
      return (
        <g>
          {/* Arc arrow */}
          <path d="M28 54 Q60 20 90 54" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />
          <polygon points="94,58 84,54 91,47" fill="#F59E0B" />
          {/* Basketball */}
          <circle cx="32" cy="64" r="15" fill="#F97316" stroke={OUTLINE} strokeWidth="3" />
          <path d="M17 64 L47 64 M32 49 L32 79" stroke={OUTLINE} strokeWidth="2" />
          {/* Catching hands */}
          <ellipse cx="90" cy="72" rx="10" ry="7" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'goal':
      return (
        <g>
          {/* Net */}
          <path d="M22 86 L22 32 L98 32 L98 86" fill="none" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 32 L36 86 M52 32 L52 86 M68 32 L68 86 M84 32 L84 86 M22 48 L98 48 M22 66 L98 66" stroke="#CBD5E1" strokeWidth="2" />
          {/* Ball inside net */}
          <circle cx="62" cy="68" r="14" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          <polygon points="62,60 68,65 66,72 58,72 56,65" fill={OUTLINE} />
        </g>
      );

    case 'bat':
      return (
        <g>
          {/* Wooden Bat */}
          <g transform="rotate(-38 60 60)">
            <rect x="53" y="18" width="14" height="72" rx="7" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
            <rect x="55" y="76" width="10" height="16" rx="3" fill="#78350F" />
          </g>
          {/* Baseball */}
          <circle cx="82" cy="76" r="14" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M74 66 Q80 76 74 86 M90 66 Q84 76 90 86" fill="none" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      );

    case 'win':
      return (
        <g>
          {/* Golden Trophy */}
          <path d="M34 32 L86 32 L80 62 C78 72, 68 76, 60 76 C52 76, 42 72, 40 62 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M34 38 C22 38, 22 56, 38 56" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M86 38 C98 38, 98 56, 82 56" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <rect x="54" y="76" width="12" height="12" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="40" y="88" width="40" height="10" rx="3" fill="#92400E" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Star on cup */}
          <polygon points="60,40 63,48 71,48 65,53 67,61 60,56 53,61 55,53 49,48 57,48" fill="#FEF9C3" />
        </g>
      );
  }
}
