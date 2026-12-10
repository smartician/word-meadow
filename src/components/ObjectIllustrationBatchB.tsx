import React from 'react';

const OUTLINE = '#1E293B';

export type BatchBObjectId =
  | 'lion'
  | 'zebra'
  | 'roar'
  | 'leap'
  | 'nap'
  | 'bus'
  | 'bike'
  | 'ride'
  | 'stop'
  | 'zoom'
  | 'sand'
  | 'shell'
  | 'surf'
  | 'sit'
  | 'grin'
  | 'hug'
  | 'feed'
  | 'pet'
  | 'bark'
  | 'wag'
  | 'bed'
  | 'lamp'
  | 'yawn'
  | 'sleep'
  | 'dream'
  | 'map'
  | 'gold'
  | 'find'
  | 'row'
  | 'sail'
  | 'rose'
  | 'seed'
  | 'bloom'
  | 'pick'
  | 'smell'
  | 'nail'
  | 'saw'
  | 'lift'
  | 'push'
  | 'build'
  | 'hill'
  | 'climb'
  | 'look'
  | 'rest'
  | 'peak'
  | 'apple'
  | 'corn'
  | 'pour'
  | 'peel'
  | 'share'
  | 'desk'
  | 'book'
  | 'pen'
  | 'write'
  | 'learn'
  | 'car'
  | 'van'
  | 'plane'
  | 'truck'
  | 'drive'
  | 'shoe'
  | 'sock'
  | 'shirt'
  | 'zip'
  | 'wear'
  | 'egg'
  | 'rice'
  | 'soup'
  | 'chop'
  | 'taste';

export function renderBatchBArtwork(id: BatchBObjectId): React.ReactNode {
  switch (id) {
    case 'lion':
      return (
        <g>
          {/* Mane */}
          <circle cx="60" cy="56" r="34" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          {/* Ears */}
          <circle cx="38" cy="34" r="8" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="82" cy="34" r="8" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Face */}
          <circle cx="60" cy="58" r="22" fill="#FCD34D" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="51" cy="54" r="3" fill={OUTLINE} />
          <circle cx="69" cy="54" r="3" fill={OUTLINE} />
          <polygon points="56,61 64,61 60,66" fill="#92400E" />
          <path d="M54 69 Q60 73 66 69" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'zebra':
      return (
        <g>
          {/* Mane */}
          <path d="M46 28 L56 20 L62 32 L72 28 L72 48 L46 48 Z" fill={OUTLINE} />
          {/* Head */}
          <ellipse cx="58" cy="56" rx="22" ry="25" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          {/* Stripes */}
          <path d="M38 46 L52 50 M80 46 L66 50 M38 58 L50 60 M80 58 L68 60" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="49" cy="52" r="3" fill={OUTLINE} />
          <circle cx="67" cy="52" r="3" fill={OUTLINE} />
          <ellipse cx="58" cy="70" rx="12" ry="8" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      );

    case 'roar':
      return (
        <g>
          {/* Sound waves */}
          <path d="M84 42 Q94 56 84 70 M94 34 Q108 56 94 78" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          {/* Lion Roaring */}
          <circle cx="48" cy="58" r="28" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="48" cy="58" r="19" fill="#FCD34D" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="42" cy="50" r="2.8" fill={OUTLINE} />
          <circle cx="56" cy="50" r="2.8" fill={OUTLINE} />
          <ellipse cx="50" cy="64" rx="9" ry="8" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'leap':
      return (
        <g>
          {/* Leap arc */}
          <path d="M20 88 Q60 44 100 88" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="6 5" strokeLinecap="round" />
          {/* Leaping Gazelle/Cat */}
          <ellipse cx="60" cy="46" rx="20" ry="9" transform="rotate(-12 60 46)" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="78" cy="36" r="7" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M78 29 L82 18 M75 29 L77 18" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M44 50 L28 60 M72 48 L88 56" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'nap':
      return (
        <g>
          {/* Curled sleeping cat/cub */}
          <ellipse cx="60" cy="74" rx="30" ry="18" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="44" cy="68" r="14" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          <path d="M36 66 Q40 70 44 66 M48 66 Q52 70 56 66" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Zzz */}
          <path d="M68 42 L78 42 L68 52 L78 52 M82 28 L90 28 L82 36 L90 36" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'bus':
      return (
        <g>
          {/* School Bus */}
          <rect x="16" y="34" width="88" height="48" rx="10" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <rect x="24" y="42" width="16" height="16" rx="2" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <rect x="46" y="42" width="16" height="16" rx="2" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <rect x="68" y="42" width="16" height="16" rx="2" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <line x1="16" y1="64" x2="104" y2="64" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="36" cy="84" r="10" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="36" cy="84" r="4" fill="#E2E8F0" />
          <circle cx="84" cy="84" r="10" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="84" cy="84" r="4" fill="#E2E8F0" />
        </g>
      );

    case 'bike':
      return (
        <g>
          <circle cx="32" cy="76" r="18" fill="none" stroke={OUTLINE} strokeWidth="4" />
          <circle cx="88" cy="76" r="18" fill="none" stroke={OUTLINE} strokeWidth="4" />
          <path d="M32 76 L54 48 L80 48 L88 76 M54 48 L60 76 L32 76 M80 48 L74 36 L84 36" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="48" y1="42" x2="58" y2="42" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'ride':
      return (
        <g>
          {/* Scooter with motion lines */}
          <path d="M16 74 L30 74 M12 82 L26 82" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="84" r="10" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="86" cy="84" r="10" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M38 84 L82 84 L74 32 L64 32" fill="none" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rider */}
          <circle cx="58" cy="24" r="9" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M58 34 L56 64 L44 82" fill="none" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'stop':
      return (
        <g>
          {/* Post */}
          <rect x="56" y="72" width="8" height="28" fill="#64748B" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Octagon */}
          <polygon
            points="44,20 76,20 96,40 96,64 76,84 44,84 24,64 24,40"
            fill="#EF4444"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <polygon
            points="44,20 76,20 96,40 96,64 76,84 44,84 24,64 24,40"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          {/* Hand icon inside stop sign */}
          <rect x="52" y="42" width="16" height="20" rx="5" fill="#FFFFFF" />
          <line x1="54" y1="34" x2="54" y2="45" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="60" y1="32" x2="60" y2="45" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="66" y1="34" x2="66" y2="45" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'zoom':
      return (
        <g>
          {/* Speed lines */}
          <path d="M12 52 L34 52 M16 64 L32 64 M10 74 L28 74" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          {/* Racecar */}
          <path d="M28 72 L38 50 L72 50 L88 64 L102 68 L102 78 L28 78 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="44,52 68,52 78,62 42,62" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="44" cy="80" r="10" fill="#1E293B" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="44" cy="80" r="4" fill="#E2E8F0" />
          <circle cx="84" cy="80" r="10" fill="#1E293B" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="84" cy="80" r="4" fill="#E2E8F0" />
        </g>
      );

    case 'sand':
      return (
        <g>
          {/* Sandcastle */}
          <rect x="26" y="60" width="68" height="34" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          <rect x="24" y="48" width="16" height="14" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="52" y="42" width="16" height="20" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="80" y="48" width="16" height="14" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M52 94 L52 76 A8 8 0 0 1 68 76 L68 94 Z" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Flag */}
          <line x1="60" y1="24" x2="60" y2="42" stroke={OUTLINE} strokeWidth="2.5" />
          <polygon points="60,24 74,29 60,34" fill="#EF4444" />
        </g>
      );

    case 'shell':
      return (
        <g>
          {/* Scallop Seashell */}
          <path
            d="M60 88 L46 88 L22 58 C18 38, 38 22, 60 22 C82 22, 102 38, 98 58 L74 88 Z"
            fill="#FBCFE8"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M60 86 L60 24 M60 86 L40 28 M60 86 L80 28 M60 86 L26 46 M60 86 L94 46" stroke="#F472B6" strokeWidth="2.5" />
        </g>
      );

    case 'surf':
      return (
        <g>
          {/* Ocean Wave */}
          <path d="M14 82 Q44 58 74 78 Q92 90 106 76 L106 98 L14 98 Z" fill="#0EA5E9" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Surfboard */}
          <ellipse cx="58" cy="60" rx="28" ry="9" transform="rotate(-18 58 60)" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <line x1="32" y1="68" x2="84" y2="52" stroke="#EF4444" strokeWidth="3.5" />
        </g>
      );

    case 'sit':
      return (
        <g>
          {/* Chair */}
          <path d="M36 30 L36 68 L74 68 L74 96 M36 68 L36 96 M84 68 L84 96" fill="none" stroke="#92400E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Seated child */}
          <circle cx="52" cy="30" r="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M46 42 L58 42 L58 66 L76 66 L76 86" fill="none" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'grin':
      return (
        <g>
          <circle cx="60" cy="60" r="34" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="47" cy="49" r="4" fill={OUTLINE} />
          <circle cx="73" cy="49" r="4" fill={OUTLINE} />
          {/* Big Happy Grin */}
          <path d="M38 64 Q60 88 82 64 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="38" cy="60" r="4.5" fill="#FB923C" opacity="0.55" />
          <circle cx="82" cy="60" r="4.5" fill="#FB923C" opacity="0.55" />
        </g>
      );

    case 'hug':
      return (
        <g>
          {/* Heart */}
          <path d="M60 32 L52 24 A6 6 0 0 1 60 16 A6 6 0 0 1 68 24 Z" fill="#EF4444" />
          {/* Plush Bear / Friend */}
          <circle cx="60" cy="54" r="20" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="43" cy="38" r="7" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="77" cy="38" r="7" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="53" cy="51" r="2.5" fill={OUTLINE} />
          <circle cx="67" cy="51" r="2.5" fill={OUTLINE} />
          <ellipse cx="60" cy="60" rx="8" ry="6" fill="#FDE68A" />
          {/* Hugging arms */}
          <path d="M24 72 Q42 64 56 76 M96 72 Q78 64 64 76" fill="none" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          <path d="M24 72 Q42 64 56 76 M96 72 Q78 64 64 76" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'feed':
      return (
        <g>
          {/* Falling Kibble */}
          <circle cx="56" cy="40" r="3.5" fill="#B45309" />
          <circle cx="64" cy="48" r="3.5" fill="#B45309" />
          <circle cx="58" cy="56" r="3.5" fill="#B45309" />
          {/* Scoop */}
          <path d="M72 20 L92 32 L78 44 L64 34 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Pet Bowl */}
          <path d="M28 68 L92 68 L84 94 L36 94 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="60" cy="68" rx="32" ry="7" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'pet':
      return (
        <g>
          {/* Puppy Head */}
          <ellipse cx="38" cy="64" rx="8" ry="14" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="82" cy="64" rx="8" ry="14" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="60" cy="64" r="21" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="52" cy="60" r="2.8" fill={OUTLINE} />
          <circle cx="68" cy="60" r="2.8" fill={OUTLINE} />
          <ellipse cx="60" cy="69" rx="5" ry="3.5" fill={OUTLINE} />
          {/* Gentle Hand */}
          <path d="M78 26 L56 36 C48 40, 52 48, 60 46 L86 38 Z" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );

    case 'bark':
      return (
        <g>
          {/* Sound waves */}
          <path d="M84 40 Q94 52 84 64 M94 34 Q108 52 94 70" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
          {/* Pup Profile */}
          <circle cx="52" cy="56" r="22" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="38" cy="58" rx="7" ry="14" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="56" cy="48" r="3" fill={OUTLINE} />
          <ellipse cx="70" cy="58" rx="8" ry="6" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="74" cy="55" r="3" fill={OUTLINE} />
        </g>
      );

    case 'wag':
      return (
        <g>
          {/* Wag arcs */}
          <path d="M74 28 Q90 30 96 42 M82 22 Q98 24 104 38" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          {/* Happy Dog Back & Wagging Tail */}
          <ellipse cx="52" cy="72" rx="28" ry="18" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          <path d="M76 64 Q94 48 86 36" fill="none" stroke="#B45309" strokeWidth="8" strokeLinecap="round" />
          <rect x="32" y="84" width="9" height="14" rx="4" fill="#FCD34D" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="64" y="84" width="9" height="14" rx="4" fill="#FCD34D" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'bed':
      return (
        <g>
          {/* Headboard & Frame */}
          <rect x="18" y="34" width="12" height="60" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="92" y="54" width="10" height="40" rx="3" fill="#92400E" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="26" y="72" width="70" height="14" fill="#B45309" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Pillow */}
          <rect x="30" y="52" width="22" height="12" rx="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Quilt */}
          <rect x="44" y="56" width="50" height="18" rx="4" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.8" />
        </g>
      );

    case 'lamp':
      return (
        <g>
          {/* Warm glow */}
          <polygon points="44,54 76,54 90,82 30,82" fill="#FEF08A" opacity="0.6" />
          {/* Lampshade */}
          <polygon points="40,26 80,26 90,54 30,54" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Stand */}
          <rect x="56" y="54" width="8" height="32" fill="#64748B" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="60" cy="88" rx="20" ry="6" fill="#475569" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'yawn':
      return (
        <g>
          <circle cx="60" cy="60" r="32" fill="#FDE68A" stroke={OUTLINE} strokeWidth="3" />
          {/* Sleepy closed eyes */}
          <path d="M42 48 Q48 52 54 48 M66 48 Q72 52 78 48" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          {/* Big oval yawn */}
          <ellipse cx="60" cy="70" rx="10" ry="12" fill="#FB7185" stroke={OUTLINE} strokeWidth="2.8" />
        </g>
      );

    case 'sleep':
      return (
        <g>
          <circle cx="56" cy="64" r="30" fill="#FDE68A" stroke={OUTLINE} strokeWidth="3" />
          <path d="M40 60 Q46 66 52 60 M60 60 Q66 66 72 60" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M52 74 Q56 77 60 74" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          {/* Zzz */}
          <path d="M78 36 L90 36 L78 48 L90 48 M88 20 L98 20 L88 30 L98 30" fill="none" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'dream':
      return (
        <g>
          {/* Thought bubbles */}
          <circle cx="34" cy="90" r="4" fill="#E0E7FF" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="44" cy="80" r="6" fill="#E0E7FF" stroke={OUTLINE} strokeWidth="2" />
          {/* Dream Cloud */}
          <path
            d="M36 68 C24 68, 22 50, 34 46 C36 30, 56 24, 68 34 C80 26, 98 34, 96 50 C104 54, 102 68, 88 68 Z"
            fill="#EEF2FF"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon points="62,40 65,48 73,48 67,53 69,61 62,56 55,61 57,53 51,48 59,48" fill="#FACC15" />
        </g>
      );

    case 'map':
      return (
        <g>
          {/* Folded Map */}
          <polygon points="18,32 46,24 74,34 102,24 102,86 74,94 46,84 18,92" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <line x1="46" y1="24" x2="46" y2="84" stroke="#D97706" strokeWidth="2" />
          <line x1="74" y1="34" x2="74" y2="94" stroke="#D97706" strokeWidth="2" />
          {/* Dotted trail */}
          <path d="M30 74 Q46 54 62 66 T82 48" fill="none" stroke="#92400E" strokeWidth="3" strokeDasharray="5 5" />
          {/* Red X */}
          <path d="M78 40 L90 52 M90 40 L78 52" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'gold':
      return (
        <g>
          {/* Stack of Coins */}
          <ellipse cx="44" cy="82" rx="18" ry="7" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="44" cy="74" rx="18" ry="7" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="44" cy="66" rx="18" ry="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="74" cy="82" rx="18" ry="7" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="74" cy="74" rx="18" ry="7" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="74" cy="66" rx="18" ry="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="74" cy="58" rx="18" ry="7" fill="#FDE047" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Sparkle */}
          <path d="M60 28 L63 36 L71 39 L63 42 L60 50 L57 42 L49 39 L57 36 Z" fill="#FACC15" />
        </g>
      );

    case 'find':
      return (
        <g>
          {/* Gem inside lens */}
          <polygon points="52,40 64,40 70,50 58,64 46,50" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Magnifying Glass */}
          <line x1="74" y1="68" x2="96" y2="90" stroke="#92400E" strokeWidth="9" strokeLinecap="round" />
          <circle cx="56" cy="50" r="24" fill="none" stroke="#475569" strokeWidth="6" />
          <circle cx="56" cy="50" r="24" fill="none" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'row':
      return (
        <g>
          {/* Water */}
          <path d="M14 82 Q38 74 60 82 Q82 90 106 82 L106 96 L14 96 Z" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Wooden Rowboat */}
          <path d="M22 64 L98 64 L86 84 L34 84 Z" fill="#B45309" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Oars */}
          <line x1="56" y1="64" x2="36" y2="90" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <line x1="68" y1="64" x2="88" y2="90" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="48" r="9" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'sail':
      return (
        <g>
          {/* Wind lines */}
          <path d="M16 40 L36 40 M12 52 L32 52" stroke="#7DD3FC" strokeWidth="3.5" strokeLinecap="round" />
          {/* Mast & Big Sail */}
          <line x1="60" y1="20" x2="60" y2="76" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <path d="M62 24 C86 38, 88 58, 62 70 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M28 76 L92 76 L80 92 L40 92 Z" fill="#2563EB" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    case 'rose':
      return (
        <g>
          {/* Stem & Leaves */}
          <line x1="60" y1="54" x2="60" y2="96" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 76 Q42 66 38 76 Q48 84 60 76 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.2" />
          <path d="M60 70 Q78 60 82 70 Q72 78 60 70 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.2" />
          {/* Rose Bloom */}
          <circle cx="60" cy="40" r="20" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" />
          <path d="M60 32 C68 32, 70 44, 60 46 C50 48, 48 36, 56 34" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'seed':
      return (
        <g>
          {/* Soil */}
          <path d="M22 90 Q60 74 98 90 Z" fill="#92400E" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Dropping Seeds */}
          <ellipse cx="44" cy="48" rx="6" ry="9" transform="rotate(-15 44 48)" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="62" cy="36" rx="6" ry="9" transform="rotate(10 62 36)" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="76" cy="54" rx="6" ry="9" transform="rotate(20 76 54)" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M62 50 L62 68" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="3 3" strokeLinecap="round" />
        </g>
      );

    case 'bloom':
      return (
        <g>
          <line x1="60" y1="62" x2="60" y2="98" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          {/* Flower Petals */}
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse
              key={i}
              cx="60"
              cy="32"
              rx="10"
              ry="15"
              transform={`rotate(${i * 60} 60 48)`}
              fill="#F472B6"
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
          ))}
          <circle cx="60" cy="48" r="11" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'pick':
      return (
        <g>
          {/* Daisy */}
          <line x1="60" y1="54" x2="60" y2="96" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="50" cy="44" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="70" cy="44" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="60" cy="34" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="60" cy="54" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="60" cy="44" r="7" fill="#FACC15" stroke={OUTLINE} strokeWidth="2" />
          {/* Hand picking stem */}
          <path d="M88 68 L64 74 C58 76, 58 84, 66 84 L92 80 Z" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );

    case 'smell':
      return (
        <g>
          {/* Flower */}
          <circle cx="40" cy="68" r="14" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="40" cy="68" r="6" fill="#FACC15" />
          <line x1="40" y1="82" x2="40" y2="98" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Scent swirls */}
          <path d="M46 46 Q56 36 52 26 M58 50 Q70 40 66 28" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Smiling face sniffing */}
          <circle cx="78" cy="58" r="18" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M70 54 Q74 58 78 54" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M72 66 Q78 70 84 66" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'nail':
      return (
        <g>
          {/* Wood block */}
          <rect x="22" y="76" width="76" height="20" rx="4" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          {/* Nail */}
          <rect x="57" y="54" width="6" height="22" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
          <rect x="51" y="50" width="18" height="5" rx="2" fill="#64748B" stroke={OUTLINE} strokeWidth="2" />
          {/* Hammer */}
          <g transform="rotate(-20 68 34)">
            <rect x="64" y="24" width="32" height="9" rx="3" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="46" y="18" width="22" height="20" rx="4" fill="#475569" stroke={OUTLINE} strokeWidth="2.8" />
          </g>
        </g>
      );

    case 'saw':
      return (
        <g>
          {/* Wood Plank */}
          <rect x="18" y="66" width="84" height="20" rx="4" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          {/* Hand Saw */}
          <polygon points="30,44 92,32 92,50 30,54" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="18" y="40" width="16" height="20" rx="5" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" />
        </g>
      );

    case 'lift':
      return (
        <g>
          {/* Up arrow */}
          <path d="M26 68 L26 32 M20 39 L26 31 L32 39" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Crane Hook & Cable */}
          <line x1="60" y1="12" x2="60" y2="42" stroke="#475569" strokeWidth="4" />
          <path d="M60 42 C68 42, 68 54, 60 54 C54 54, 54 48, 56 46" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
          {/* Heavy Box */}
          <rect x="38" y="56" width="44" height="32" rx="6" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <line x1="38" y1="68" x2="82" y2="68" stroke="#D97706" strokeWidth="3" />
        </g>
      );

    case 'push':
      return (
        <g>
          {/* Arrow */}
          <path d="M74 36 L98 36 M90 30 L99 36 L90 42" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Box */}
          <rect x="58" y="50" width="38" height="38" rx="6" fill="#F59E0B" stroke={OUTLINE} strokeWidth="3" />
          {/* Pushing child */}
          <circle cx="34" cy="40" r="9" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M34 50 L42 66 L32 88 M40 54 L58 58" fill="none" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'build':
      return (
        <g>
          {/* Stacking Toy Blocks */}
          <rect x="26" y="72" width="30" height="24" rx="4" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="64" y="72" width="30" height="24" rx="4" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="44" y="46" width="32" height="24" rx="4" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.8" />
          <polygon points="44,44 76,44 60,22" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    case 'hill':
      return (
        <g>
          <path d="M14 90 Q46 36 82 90 Z" fill="#4ADE80" stroke={OUTLINE} strokeWidth="3" />
          <path d="M44 90 Q76 48 106 90 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="3" />
          {/* Trail */}
          <path d="M40 90 Q54 74 48 64" fill="none" stroke="#FEF3C7" strokeWidth="5" strokeLinecap="round" />
          <circle cx="90" cy="28" r="11" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'climb':
      return (
        <g>
          {/* Steps */}
          <path d="M22 92 L46 92 L46 74 L70 74 L70 56 L96 56" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Up arrow */}
          <path d="M28 52 L50 30 M40 30 L51 29 L50 40" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Climber Boot */}
          <path d="M48 42 L60 42 L62 54 L72 56 L72 64 L48 64 Z" fill="#EA580C" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );

    case 'look':
      return (
        <g>
          {/* Binoculars */}
          <rect x="26" y="44" width="26" height="36" rx="8" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
          <rect x="68" y="44" width="26" height="36" rx="8" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
          <rect x="48" y="54" width="24" height="10" fill="#475569" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="39" cy="70" r="10" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="81" cy="70" r="10" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="36" cy="67" r="3" fill="#FFFFFF" />
          <circle cx="78" cy="67" r="3" fill="#FFFFFF" />
        </g>
      );

    case 'rest':
      return (
        <g>
          {/* Park Bench */}
          <rect x="22" y="42" width="76" height="18" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="20" y="64" width="80" height="10" rx="3" fill="#B45309" stroke={OUTLINE} strokeWidth="2.8" />
          <line x1="30" y1="74" x2="30" y2="92" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="74" x2="90" y2="92" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'peak':
      return (
        <g>
          {/* Mountain Peak */}
          <polygon points="16,92 60,22 104,92" fill="#64748B" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="41,52 60,22 79,52 68,46 60,55 52,46" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Flag */}
          <line x1="60" y1="12" x2="60" y2="22" stroke={OUTLINE} strokeWidth="2.5" />
          <polygon points="60,12 74,16 60,20" fill="#EF4444" />
        </g>
      );

    case 'apple':
      return (
        <g>
          <path d="M60 32 Q62 20 68 18" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 28 Q76 18 80 28 Q70 35 62 28 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.2" />
          <path
            d="M60 36 C42 28, 24 42, 26 66 C28 88, 44 98, 60 92 C76 98, 92 88, 94 66 C96 42, 78 28, 60 36 Z"
            fill="#EF4444"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          <path d="M38 52 Q35 64 40 74" fill="none" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'corn':
      return (
        <g>
          {/* Corn Cob */}
          <ellipse cx="60" cy="48" rx="16" ry="28" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <path d="M50 34 L70 34 M48 46 L72 46 M50 58 L70 58 M60 24 L60 72" stroke="#D97706" strokeWidth="2" />
          {/* Green Husks */}
          <path d="M44 52 Q32 76 58 96 Q44 74 44 52 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M76 52 Q88 76 62 96 Q76 74 76 52 Z" fill="#16A34A" stroke={OUTLINE} strokeWidth="2.8" />
        </g>
      );

    case 'pour':
      return (
        <g>
          {/* Pitcher */}
          <g transform="rotate(-30 42 40)">
            <rect x="26" y="24" width="30" height="36" rx="6" fill="#38BDF8" stroke={OUTLINE} strokeWidth="2.8" />
          </g>
          {/* Stream */}
          <path d="M58 46 Q68 58 68 74" fill="none" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
          {/* Cup */}
          <path d="M54 68 L84 68 L80 94 L58 94 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="69" cy="74" rx="12" ry="4" fill="#F97316" />
        </g>
      );

    case 'peel':
      return (
        <g>
          {/* Banana Body */}
          <path d="M48 34 L70 34 L70 68 L48 68 Z" fill="#FEF08A" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="54" y="20" width="10" height="14" rx="3" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Peeling Flaps */}
          <path d="M48 48 Q26 54 24 78 Q38 80 48 68 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M70 48 Q92 54 94 78 Q80 80 70 68 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M52 68 Q60 90 68 68 Z" fill="#EAB308" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'share':
      return (
        <g>
          {/* Two orange/cookie halves being shared */}
          <circle cx="42" cy="46" r="14" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="78" cy="46" r="14" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M56 32 L64 32 M60 28 L60 36" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          {/* Two Hands */}
          <ellipse cx="38" cy="74" rx="16" ry="8" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="82" cy="74" rx="16" ry="8" fill="#FED7AA" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'desk':
      return (
        <g>
          {/* Desk Top & Frame */}
          <rect x="18" y="48" width="84" height="12" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          <rect x="24" y="60" width="72" height="18" rx="3" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.8" />
          <line x1="28" y1="78" x2="28" y2="96" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <line x1="92" y1="78" x2="92" y2="96" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          {/* Little Apple & Pencil Cup on Desk */}
          <circle cx="40" cy="40" r="8" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="74" y="32" width="12" height="16" rx="2" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      );

    case 'book':
      return (
        <g>
          {/* Closed Storybook */}
          <rect x="28" y="22" width="64" height="76" rx="8" fill="#2563EB" stroke={OUTLINE} strokeWidth="3" />
          <rect x="28" y="22" width="14" height="76" rx="4" fill="#1D4ED8" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="50" y="34" width="32" height="22" rx="4" fill="#FEF08A" stroke={OUTLINE} strokeWidth="2.2" />
          <polygon points="66,38 68,43 73,43 69,46 70,51 66,48 62,51 63,46 59,43 64,43" fill="#F59E0B" />
          <line x1="50" y1="68" x2="82" y2="68" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="50" y1="78" x2="74" y2="78" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'pen':
      return (
        <g>
          <g transform="rotate(-35 60 60)">
            {/* Pen Body */}
            <rect x="52" y="20" width="16" height="58" rx="4" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
            {/* Cap Clip */}
            <line x1="72" y1="24" x2="72" y2="48" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
            {/* Tip */}
            <polygon points="52,78 68,78 60,96" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="60" cy="94" r="2.2" fill="#1D4ED8" />
          </g>
        </g>
      );

    case 'write':
      return (
        <g>
          {/* Lined Paper */}
          <rect x="20" y="22" width="66" height="76" rx="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <line x1="30" y1="40" x2="74" y2="40" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="30" y1="56" x2="74" y2="56" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="30" y1="72" x2="74" y2="72" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Written squiggle */}
          <path d="M32 37 Q38 30 44 37 T56 37" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 53 Q38 46 44 53 T56 53" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          {/* Pencil */}
          <g transform="rotate(-35 84 62)">
            <rect x="78" y="34" width="11" height="44" rx="2" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
            <polygon points="78,78 89,78 83.5,90" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.2" />
          </g>
        </g>
      );

    case 'learn':
      return (
        <g>
          {/* Idea Rays */}
          <path d="M60 12 L60 20 M36 20 L42 26 M84 20 L78 26 M26 42 L34 42 M94 42 L86 42" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Lightbulb */}
          <path d="M44 46 A18 18 0 1 1 76 46 C76 54, 68 58, 68 64 L52 64 C52 58, 44 54, 44 46 Z" fill="#FDE047" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="52" y="64" width="16" height="9" rx="2" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Open Book Base */}
          <path d="M24 80 L60 86 L96 80 L96 96 L60 100 L24 96 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="60" y1="86" x2="60" y2="100" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'car':
      return (
        <g>
          {/* Compact Car */}
          <path d="M20 72 L24 54 L40 38 L78 38 L94 54 L102 60 L102 76 L20 76 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="44,44 74,44 84,54 34,54" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="38" cy="78" r="11" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="38" cy="78" r="4.5" fill="#E2E8F0" />
          <circle cx="84" cy="78" r="11" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="84" cy="78" r="4.5" fill="#E2E8F0" />
        </g>
      );

    case 'van':
      return (
        <g>
          {/* Family Van */}
          <path d="M18 40 C18 34, 22 32, 28 32 L78 32 C86 32, 92 42, 96 54 L102 58 L102 78 L18 78 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="26" y="40" width="22" height="16" rx="3" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <rect x="54" y="40" width="20" height="16" rx="3" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          <polygon points="80,40 90,54 80,54" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="36" cy="80" r="10.5" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="36" cy="80" r="4" fill="#E2E8F0" />
          <circle cx="84" cy="80" r="10.5" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="84" cy="80" r="4" fill="#E2E8F0" />
        </g>
      );

    case 'plane':
      return (
        <g>
          {/* Clouds */}
          <ellipse cx="32" cy="86" rx="16" ry="7" fill="#E0F2FE" />
          {/* Wing */}
          <polygon points="48,54 74,24 84,26 66,58" fill="#93C5FD" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Fuselage */}
          <path d="M22 60 C22 50, 74 44, 96 56 C104 60, 102 68, 92 68 L30 68 L20 50 L28 50 L36 60 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Lower Wing */}
          <polygon points="50,64 68,86 78,84 66,64" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="52" cy="58" r="3" fill="#38BDF8" />
          <circle cx="64" cy="58" r="3" fill="#38BDF8" />
          <circle cx="76" cy="58" r="3" fill="#38BDF8" />
        </g>
      );

    case 'truck':
      return (
        <g>
          {/* Cargo Box */}
          <rect x="16" y="34" width="54" height="40" rx="5" fill="#F97316" stroke={OUTLINE} strokeWidth="3" />
          {/* Cab */}
          <path d="M70 46 L90 46 L102 60 L102 74 L70 74 Z" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="75,51 88,51 95,60 75,60" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          {/* Wheels */}
          <circle cx="34" cy="78" r="10.5" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="34" cy="78" r="4" fill="#E2E8F0" />
          <circle cx="84" cy="78" r="10.5" fill="#334155" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="84" cy="78" r="4" fill="#E2E8F0" />
        </g>
      );

    case 'drive':
      return (
        <g>
          {/* Road ahead */}
          <polygon points="44,44 76,44 96,24 24,24" fill="#CBD5E1" />
          <line x1="60" y1="24" x2="60" y2="44" stroke="#FACC15" strokeWidth="3" strokeDasharray="4 4" />
          {/* Steering Wheel */}
          <circle cx="60" cy="68" r="26" fill="none" stroke="#334155" strokeWidth="8" />
          <circle cx="60" cy="68" r="7" fill="#475569" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="36" y1="68" x2="84" y2="68" stroke="#475569" strokeWidth="5" />
          <line x1="60" y1="68" x2="60" y2="92" stroke="#475569" strokeWidth="5" />
          {/* Hands steering */}
          <circle cx="36" cy="58" r="7" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="84" cy="58" r="7" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'shoe':
      return (
        <g>
          {/* Sneaker */}
          <path
            d="M22 76 L26 42 L44 42 L58 58 L92 66 C98 68, 98 84, 88 84 L22 84 Z"
            fill="#EF4444"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* White Sole & Toe Cap */}
          <rect x="20" y="80" width="76" height="9" rx="4" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" />
          <path d="M52 52 L60 48 M57 57 L65 53" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'sock':
      return (
        <g>
          {/* Cozy Striped Sock */}
          <path
            d="M44 22 L70 22 L70 64 L88 76 C94 80, 90 94, 78 94 L46 92 C38 92, 38 82, 44 74 Z"
            fill="#38BDF8"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="44" y="22" width="26" height="10" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="44" y1="42" x2="70" y2="42" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="44" y1="54" x2="70" y2="54" stroke="#FFFFFF" strokeWidth="5" />
        </g>
      );

    case 'shirt':
      return (
        <g>
          {/* T-Shirt */}
          <path
            d="M42 24 Q60 34 78 24 L98 42 L86 56 L78 48 L78 94 L42 94 L42 48 L34 56 L22 42 Z"
            fill="#22C55E"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Star print on shirt */}
          <polygon points="60,46 63,54 71,54 65,59 67,67 60,62 53,67 55,59 49,54 57,54" fill="#FACC15" />
        </g>
      );

    case 'zip':
      return (
        <g>
          {/* Jacket panels */}
          <rect x="26" y="24" width="32" height="72" rx="6" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          <rect x="62" y="24" width="32" height="72" rx="6" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          {/* Zipper Teeth */}
          <line x1="60" y1="26" x2="60" y2="94" stroke="#CBD5E1" strokeWidth="5" strokeDasharray="4 4" />
          {/* Zipper Pull & Up Arrow */}
          <rect x="54" y="44" width="12" height="16" rx="3" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M60 36 L60 20 M54 26 L60 19 L66 26" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'wear':
      return (
        <g>
          {/* Kid wearing cozy sweater & scarf */}
          <circle cx="60" cy="30" r="14" fill="#FDBA74" stroke={OUTLINE} strokeWidth="2.8" />
          <circle cx="55" cy="29" r="2" fill={OUTLINE} />
          <circle cx="65" cy="29" r="2" fill={OUTLINE} />
          <path d="M56 35 Q60 38 64 35" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Sweater */}
          <path d="M40 48 L80 48 L92 68 L80 74 L76 64 L76 94 L44 94 L44 64 L40 74 L28 68 Z" fill="#A855F7" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Bright Scarf */}
          <rect x="44" y="44" width="32" height="10" rx="4" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="64" y="52" width="10" height="22" rx="3" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      );

    case 'egg':
      return (
        <g>
          {/* Sunny-side up egg on plate */}
          <circle cx="60" cy="60" r="36" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
          <path
            d="M42 40 C30 44, 28 64, 38 74 C46 82, 68 84, 80 74 C90 66, 88 46, 74 40 C64 34, 52 36, 42 40 Z"
            fill="#FFFFFF"
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
          <circle cx="58" cy="58" r="14" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
          <circle cx="53" cy="53" r="3.5" fill="#FEF9C3" />
        </g>
      );

    case 'rice':
      return (
        <g>
          {/* Fluffy Rice Mound */}
          <path d="M30 56 C30 34, 90 34, 90 56 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          {/* Chopsticks */}
          <line x1="66" y1="20" x2="88" y2="48" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <line x1="76" y1="18" x2="94" y2="48" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
          {/* Rice Bowl */}
          <path d="M24 56 L96 56 C94 82, 78 92, 60 92 C42 92, 26 82, 24 56 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="44" y="92" width="32" height="6" rx="2" fill="#1D4ED8" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      );

    case 'soup':
      return (
        <g>
          {/* Steam */}
          <path d="M46 28 Q42 20 48 14 M62 26 Q58 18 64 12 M76 28 Q72 20 78 14" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Soup Bowl */}
          <path d="M22 52 L98 52 C96 82, 80 92, 60 92 C40 92, 24 82, 22 52 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="60" cy="52" rx="38" ry="10" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          {/* Veggie bits */}
          <circle cx="48" cy="52" r="4" fill="#22C55E" />
          <circle cx="64" cy="54" r="4" fill="#F97316" />
          <circle cx="74" cy="50" r="3.5" fill="#FACC15" />
        </g>
      );

    case 'chop':
      return (
        <g>
          {/* Cutting Board */}
          <rect x="18" y="64" width="84" height="24" rx="5" fill="#FDE68A" stroke={OUTLINE} strokeWidth="3" />
          {/* Carrot Slices */}
          <ellipse cx="38" cy="68" rx="7" ry="10" fill="#F97316" stroke={OUTLINE} strokeWidth="2.2" />
          <ellipse cx="54" cy="68" rx="7" ry="10" fill="#FB923C" stroke={OUTLINE} strokeWidth="2.2" />
          {/* Safe Knife */}
          <g transform="rotate(-15 72 44)">
            <polygon points="48,34 86,34 86,52 54,52" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="86" y="34" width="20" height="10" rx="4" fill="#334155" stroke={OUTLINE} strokeWidth="2.2" />
          </g>
        </g>
      );

    case 'taste':
      return (
        <g>
          {/* Happy Face Tasting */}
          <circle cx="62" cy="54" r="28" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          <path d="M48 48 Q52 44 56 48 M68 48 Q72 44 76 48" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M52 64 Q62 72 72 64" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          {/* Little Heart/Yum spark */}
          <path d="M94 32 L88 26 A4 4 0 0 1 94 20 A4 4 0 0 1 100 26 Z" fill="#EF4444" />
          {/* Spoon */}
          <line x1="20" y1="84" x2="48" y2="68" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="50" cy="67" rx="8" ry="5" transform="rotate(-28 50 67)" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );
  }
}
