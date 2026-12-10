import React from 'react';
import type { ObjectId } from '../data/scenes';
import { renderBatchAArtwork, type BatchAObjectId } from './ObjectIllustrationBatchA';
import { renderBatchBArtwork, type BatchBObjectId } from './ObjectIllustrationBatchB';

interface ObjectIllustrationProps {
  id: ObjectId;
  state: 'upcoming' | 'active' | 'completed';
  className?: string;
}

const OUTLINE = '#1E293B';

function renderArtwork(id: ObjectId): React.ReactNode {
  switch (id) {
    case 'cat':
      return (
        <g>
          {/* Tail */}
          <path
            d="M84 88 C102 86, 106 66, 95 60"
            fill="none"
            stroke="#EA580C"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M84 88 C102 86, 106 66, 95 60"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Body */}
          <ellipse cx="60" cy="82" rx="26" ry="20" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" />
          {/* Ears */}
          <polygon points="36,46 40,22 54,38" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="84,46 80,22 66,38" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="40,42 42,28 51,38" fill="#FDBA74" />
          <polygon points="80,42 78,28 69,38" fill="#FDBA74" />
          {/* Head */}
          <circle cx="60" cy="52" r="23" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" />
          {/* Forehead stripes */}
          <path d="M55 32 L55 38 M60 30 L60 38 M65 32 L65 38" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="51" cy="50" r="3.5" fill={OUTLINE} />
          <circle cx="69" cy="50" r="3.5" fill={OUTLINE} />
          <circle cx="52.2" cy="48.8" r="1.2" fill="#FFFFFF" />
          <circle cx="70.2" cy="48.8" r="1.2" fill="#FFFFFF" />
          {/* Nose & Mouth */}
          <polygon points="57,56 63,56 60,60" fill="#F43F5E" />
          <path d="M54 62 Q57 65 60 61 Q63 65 66 62" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M31 53 L43 55 M30 59 L43 59 M89 53 L77 55 M90 59 L77 59" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="48" cy="98" rx="7" ry="4.5" fill="#FFEDD5" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="72" cy="98" rx="7" ry="4.5" fill="#FFEDD5" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'dog':
      return (
        <g>
          {/* Tail */}
          <path d="M84 82 Q98 70 94 58" fill="none" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="60" cy="82" rx="25" ry="19" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          {/* Red Collar */}
          <rect x="44" y="64" width="32" height="7" rx="3.5" fill="#EF4444" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="60" cy="72" r="3.5" fill="#FBBF24" stroke={OUTLINE} strokeWidth="1.5" />
          {/* Floppy Ears */}
          <ellipse cx="34" cy="52" rx="9" ry="16" transform="rotate(14 34 52)" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="86" cy="52" rx="9" ry="16" transform="rotate(-14 86 52)" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
          {/* Head */}
          <circle cx="60" cy="48" r="22" fill="#FCD34D" stroke={OUTLINE} strokeWidth="3" />
          {/* Patch */}
          <circle cx="69" cy="45" r="9" fill="#D97706" opacity="0.45" />
          {/* Eyes */}
          <circle cx="51" cy="46" r="3.5" fill={OUTLINE} />
          <circle cx="69" cy="46" r="3.5" fill={OUTLINE} />
          <circle cx="52" cy="44.8" r="1.2" fill="#FFFFFF" />
          <circle cx="70" cy="44.8" r="1.2" fill="#FFFFFF" />
          {/* Snout */}
          <ellipse cx="60" cy="56" rx="11" ry="8" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="60" cy="53" rx="4.5" ry="3" fill={OUTLINE} />
          <path d="M56 59 Q60 63 64 59" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Tongue */}
          <path d="M58 61 Q60 68 62 61" fill="#FB7185" stroke={OUTLINE} strokeWidth="1.8" />
          {/* Paws */}
          <ellipse cx="47" cy="98" rx="7" ry="4.5" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="73" cy="98" rx="7" ry="4.5" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'cow':
      return (
        <g>
          {/* Body */}
          <ellipse cx="60" cy="80" rx="28" ry="20" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <path d="M40 72 Q50 76 47 86 Q36 86 37 76 Z" fill="#334155" />
          <path d="M72 70 Q84 74 82 85 Q71 84 72 70 Z" fill="#334155" />
          {/* Horns */}
          <path d="M42 29 Q35 20 43 18 Q47 22 48 28 Z" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M78 29 Q85 20 77 18 Q73 22 72 28 Z" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Ears */}
          <ellipse cx="33" cy="40" rx="9" ry="5" transform="rotate(-15 33 40)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="87" cy="40" rx="9" ry="5" transform="rotate(15 87 40)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Head */}
          <rect x="38" y="27" width="44" height="39" rx="18" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          <path d="M40 33 Q52 34 50 45 Q40 46 39 38 Z" fill="#334155" />
          {/* Eyes */}
          <circle cx="50" cy="43" r="3.2" fill={OUTLINE} />
          <circle cx="70" cy="43" r="3.2" fill={OUTLINE} />
          {/* Pink Muzzle */}
          <ellipse cx="60" cy="58" rx="18" ry="11" fill="#FBCFE8" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="53" cy="56" r="2.2" fill="#9D174D" />
          <circle cx="67" cy="56" r="2.2" fill="#9D174D" />
          <path d="M54 62 Q60 66 66 62" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Hooves */}
          <rect x="44" y="94" width="10" height="8" rx="3" fill="#334155" stroke={OUTLINE} strokeWidth="2" />
          <rect x="66" y="94" width="10" height="8" rx="3" fill="#334155" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'pig':
      return (
        <g>
          {/* Curly Tail */}
          <path d="M86 78 C95 72, 98 84, 91 84 C86 84, 88 76, 95 74" fill="none" stroke="#F472B6" strokeWidth="3.5" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="60" cy="80" rx="27" ry="20" fill="#F9A8D4" stroke={OUTLINE} strokeWidth="3" />
          {/* Ears */}
          <polygon points="38,40 34,21 51,31" fill="#F472B6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="82,40 86,21 69,31" fill="#F472B6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="60" cy="50" r="23" fill="#F9A8D4" stroke={OUTLINE} strokeWidth="3" />
          {/* Eyes */}
          <circle cx="49" cy="45" r="3.2" fill={OUTLINE} />
          <circle cx="71" cy="45" r="3.2" fill={OUTLINE} />
          <circle cx="50" cy="44" r="1.1" fill="#FFFFFF" />
          <circle cx="72" cy="44" r="1.1" fill="#FFFFFF" />
          {/* Snout */}
          <ellipse cx="60" cy="56" rx="12" ry="8.5" fill="#F472B6" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="55.5" cy="56" r="2.2" fill={OUTLINE} />
          <circle cx="64.5" cy="56" r="2.2" fill={OUTLINE} />
          {/* Smile */}
          <path d="M53 66 Q60 70 67 66" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Hooves */}
          <rect x="44" y="94" width="9" height="8" rx="3" fill="#DB2777" stroke={OUTLINE} strokeWidth="2" />
          <rect x="67" y="94" width="9" height="8" rx="3" fill="#DB2777" stroke={OUTLINE} strokeWidth="2" />
        </g>
      );

    case 'sun':
      return (
        <g>
          {/* Rays */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30;
            return (
              <line
                key={i}
                x1="60"
                y1="14"
                x2="60"
                y2="24"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                transform={`rotate(${angle} 60 60)`}
              />
            );
          })}
          {/* Sun Disc */}
          <circle cx="60" cy="60" r="28" fill="#FACC15" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="60" cy="60" r="22" fill="#FDE047" />
          {/* Rosy Cheeks */}
          <circle cx="46" cy="63" r="4" fill="#FB923C" opacity="0.55" />
          <circle cx="74" cy="63" r="4" fill="#FB923C" opacity="0.55" />
          {/* Eyes & Smile */}
          <circle cx="51" cy="55" r="3" fill={OUTLINE} />
          <circle cx="69" cy="55" r="3" fill={OUTLINE} />
          <path d="M51 65 Q60 73 69 65" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'cup':
      return (
        <g>
          {/* Steam */}
          <path d="M49 28 Q45 21 50 15" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 26 Q58 19 63 13" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Handle */}
          <path d="M84 48 C99 48, 99 76, 84 76" fill="none" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />
          <path d="M84 48 C99 48, 99 76, 84 76" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
          {/* Mug Body */}
          <path d="M32 40 L84 40 L80 86 C79 93, 73 96, 58 96 C43 96, 37 93, 36 86 Z" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Mug Rim */}
          <ellipse cx="58" cy="40" rx="26" ry="7" fill="#DBEAFE" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="58" cy="41" rx="20" ry="4" fill="#78350F" />
          {/* Stripe / Heart */}
          <circle cx="58" cy="67" r="9" fill="#93C5FD" />
          <path d="M58 72 L53 67 A3 3 0 0 1 58 64 A3 3 0 0 1 63 67 Z" fill="#FFFFFF" />
        </g>
      );

    case 'cake':
      return (
        <g>
          {/* Plate */}
          <ellipse cx="60" cy="96" rx="42" ry="9" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
          {/* Candle */}
          <rect x="56" y="24" width="8" height="20" rx="2" fill="#60A5FA" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M60 12 Q65 18 60 23 Q55 18 60 12 Z" fill="#FBBF24" stroke="#EA580C" strokeWidth="1.5" />
          {/* Bottom Cake Tier */}
          <rect x="26" y="64" width="68" height="29" rx="6" fill="#FDE68A" stroke={OUTLINE} strokeWidth="3" />
          {/* Top Cake Tier */}
          <rect x="34" y="42" width="52" height="24" rx="6" fill="#FDBA74" stroke={OUTLINE} strokeWidth="3" />
          {/* Pink Frosting Drips */}
          <path
            d="M34 48 Q40 56 46 48 Q53 57 60 48 Q67 57 74 48 Q80 56 86 48 L86 44 Q86 40 80 40 L40 40 Q34 40 34 44 Z"
            fill="#F472B6"
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
          {/* Jam Stripe */}
          <rect x="28" y="76" width="64" height="5" fill="#FB7185" />
          {/* Sprinkles */}
          <circle cx="44" cy="45" r="2" fill="#FFFFFF" />
          <circle cx="60" cy="44" r="2" fill="#FACC15" />
          <circle cx="74" cy="45" r="2" fill="#34D399" />
        </g>
      );

    case 'milk':
      return (
        <g>
          {/* Bottle Cap */}
          <rect x="47" y="16" width="26" height="9" rx="3" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Glass Bottle Outline */}
          <path
            d="M48 25 L72 25 L74 39 L84 51 L84 93 C84 98, 79 101, 60 101 C41 101, 36 98, 36 93 L36 51 L46 39 Z"
            fill="#E0F2FE"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Milk Fill */}
          <path
            d="M39 55 L81 55 L81 92 C81 96, 77 98, 60 98 C43 98, 39 96, 39 92 Z"
            fill="#FFFFFF"
          />
          <ellipse cx="60" cy="55" rx="21" ry="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Label */}
          <rect x="42" y="65" width="36" height="20" rx="4" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="60" cy="75" r="5" fill="#FFFFFF" />
          {/* Shine */}
          <line x1="44" y1="50" x2="44" y2="88" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      );

    case 'pear':
      return (
        <g>
          {/* Stem */}
          <path d="M60 27 Q62 16 68 14" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          {/* Leaf */}
          <path d="M62 23 Q78 15 81 26 Q70 32 62 23 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Pear Body */}
          <path
            d="M60 27 C47 27, 44 42, 42 52 C38 62, 31 68, 33 82 C35 95, 47 101, 60 101 C73 101, 85 95, 87 82 C89 68, 82 62, 78 52 C76 42, 73 27, 60 27 Z"
            fill="#A3E635"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          {/* Highlight */}
          <path d="M44 68 Q41 80 48 90" fill="none" stroke="#ECFCCB" strokeWidth="4" strokeLinecap="round" />
          {/* Cute Freckles */}
          <circle cx="71" cy="78" r="1.8" fill="#65A30D" />
          <circle cx="75" cy="83" r="1.5" fill="#65A30D" />
          <circle cx="68" cy="85" r="1.5" fill="#65A30D" />
        </g>
      );

    case 'bowl':
      return (
        <g>
          {/* Wooden Spoon */}
          <line x1="76" y1="22" x2="62" y2="56" stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
          <line x1="76" y1="22" x2="62" y2="56" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="78" cy="21" rx="8" ry="11" transform="rotate(24 78 21)" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Bowl Body */}
          <path d="M22 54 L98 54 C96 84, 80 94, 60 94 C40 94, 24 84, 22 54 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Bowl Rim */}
          <ellipse cx="60" cy="54" rx="38" ry="10" fill="#FED7AA" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="60" cy="55" rx="30" ry="6.5" fill="#FACC15" />
          {/* Bowl Base */}
          <rect x="44" y="92" width="32" height="6" rx="3" fill="#EA580C" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Decorative Dots */}
          <circle cx="42" cy="72" r="3.5" fill="#FFEDD5" />
          <circle cx="60" cy="74" r="3.5" fill="#FFEDD5" />
          <circle cx="78" cy="72" r="3.5" fill="#FFEDD5" />
        </g>
      );

    case 'fish':
      return (
        <g>
          {/* Tail Fin */}
          <polygon points="82,60 105,40 101,60 105,80" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Top & Bottom Fins */}
          <path d="M48 39 Q60 22 72 41 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M52 81 Q62 94 70 79 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Body */}
          <ellipse cx="56" cy="60" rx="31" ry="22" fill="#FB923C" stroke={OUTLINE} strokeWidth="3" />
          {/* White Clownfish Stripes */}
          <path d="M47 40 Q52 60 47 80" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M66 41 Q71 60 66 79" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          {/* Eye */}
          <circle cx="37" cy="55" r="4.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="36" cy="55" r="2.2" fill={OUTLINE} />
          {/* Smile */}
          <path d="M29 64 Q35 68 39 64" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          {/* Bubbles */}
          <circle cx="18" cy="48" r="3.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="14" cy="36" r="2.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
        </g>
      );

    case 'crab':
      return (
        <g>
          {/* Legs */}
          <path d="M35 66 L19 72 L15 84 M36 74 L21 83 L19 93" fill="none" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M85 66 L101 72 L105 84 M84 74 L99 83 L101 93" fill="none" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Claws */}
          <path d="M38 56 L26 42" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <path d="M82 56 L94 42" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <path d="M18 32 A11 11 0 1 0 34 38 L26 35 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M102 32 A11 11 0 1 1 86 38 L94 35 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Eye Stalks */}
          <line x1="48" y1="50" x2="45" y2="36" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="72" y1="50" x2="75" y2="36" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="45" cy="35" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="75" cy="35" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="45" cy="35" r="2.2" fill={OUTLINE} />
          <circle cx="75" cy="35" r="2.2" fill={OUTLINE} />
          {/* Shell */}
          <ellipse cx="60" cy="68" rx="28" ry="20" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" />
          {/* Smile */}
          <path d="M51 70 Q60 77 69 70" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'ship':
      return (
        <g>
          {/* Mast */}
          <line x1="60" y1="20" x2="60" y2="74" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          {/* Flag */}
          <polygon points="60,20 77,26 60,32" fill="#EF4444" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          {/* Sails */}
          <path d="M57 28 L31 68 L57 68 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M63 34 L89 68 L63 68 Z" fill="#FEF08A" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Hull */}
          <path d="M22 72 L98 72 L86 93 L34 93 Z" fill="#B45309" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="27" y="72" width="66" height="6" fill="#EF4444" stroke={OUTLINE} strokeWidth="2" />
          {/* Water Line */}
          <path d="M16 96 Q30 90 44 96 Q58 102 72 96 Q86 90 104 96" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'star':
      return (
        <g>
          {/* Starfish */}
          <path
            d="M60 16 L71 42 L99 45 L78 64 L84 92 L60 77 L36 92 L42 64 L21 45 L49 42 Z"
            fill="#F97316"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Texture Dots */}
          <circle cx="60" cy="34" r="2.2" fill="#FED7AA" />
          <circle cx="42" cy="51" r="2.2" fill="#FED7AA" />
          <circle cx="78" cy="51" r="2.2" fill="#FED7AA" />
          <circle cx="48" cy="74" r="2.2" fill="#FED7AA" />
          <circle cx="72" cy="74" r="2.2" fill="#FED7AA" />
          {/* Eyes & Smile */}
          <circle cx="53" cy="54" r="3" fill={OUTLINE} />
          <circle cx="67" cy="54" r="3" fill={OUTLINE} />
          <path d="M55 62 Q60 66 65 62" fill="none" stroke={OUTLINE} strokeWidth="2.3" strokeLinecap="round" />
        </g>
      );

    case 'wave':
      return (
        <g>
          {/* Main Ocean Curl */}
          <path
            d="M16 86 C20 50, 48 24, 78 28 C95 30, 102 45, 92 54 C84 61, 74 53, 78 46 C62 43, 52 58, 60 72 C68 85, 86 80, 104 76 L104 96 L16 96 Z"
            fill="#0EA5E9"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* White Foam Crest */}
          <path
            d="M74 29 C92 30, 102 43, 93 53 C87 59, 77 56, 76 49"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="101" cy="34" r="3.5" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="106" cy="46" r="2.5" fill="#E0F2FE" stroke={OUTLINE} strokeWidth="1.5" />
          {/* Swirl Highlight */}
          <path d="M30 82 Q44 62 56 64" fill="none" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'tree':
      return (
        <g>
          {/* Trunk */}
          <path d="M52 68 L68 68 L72 100 L48 100 Z" fill="#92400E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M56 76 L46 66 M64 74 L74 64" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          {/* Canopy */}
          <circle cx="42" cy="54" r="19" fill="#22C55E" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="78" cy="54" r="19" fill="#22C55E" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="60" cy="36" r="23" fill="#4ADE80" stroke={OUTLINE} strokeWidth="3" />
          {/* Apples / Blossoms */}
          <circle cx="48" cy="40" r="3.5" fill="#EF4444" />
          <circle cx="72" cy="48" r="3.5" fill="#EF4444" />
          <circle cx="58" cy="58" r="3.5" fill="#EF4444" />
        </g>
      );

    case 'tent':
      return (
        <g>
          {/* Ground Line */}
          <line x1="16" y1="92" x2="104" y2="92" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Tent Main */}
          <polygon points="60,24 20,92 100,92" fill="#F59E0B" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Side Stripe */}
          <polygon points="60,24 80,92 100,92" fill="#D97706" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Inner Door */}
          <polygon points="60,50 45,92 75,92" fill="#1E293B" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Tent Flaps */}
          <polygon points="60,50 45,92 38,88" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          <polygon points="60,50 75,92 82,88" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          {/* Flag on Top */}
          <line x1="60" y1="14" x2="60" y2="24" stroke={OUTLINE} strokeWidth="2.5" />
          <polygon points="60,14 72,18 60,22" fill="#EF4444" stroke={OUTLINE} strokeWidth="1.5" />
        </g>
      );

    case 'frog':
      return (
        <g>
          {/* Lily Pad */}
          <ellipse cx="60" cy="93" rx="38" ry="8" fill="#16A34A" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Back Legs */}
          <ellipse cx="36" cy="82" rx="11" ry="7" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="84" cy="82" rx="11" ry="7" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Body */}
          <ellipse cx="60" cy="70" rx="24" ry="20" fill="#4ADE80" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="60" cy="75" rx="15" ry="12" fill="#DCFCE7" />
          {/* Big Frog Eyes */}
          <circle cx="44" cy="40" r="10" fill="#4ADE80" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="76" cy="40" r="10" fill="#4ADE80" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="44" cy="40" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="76" cy="40" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="44" cy="40" r="3" fill={OUTLINE} />
          <circle cx="76" cy="40" r="3" fill={OUTLINE} />
          {/* Wide Smile */}
          <path d="M44 58 Q60 68 76 58" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'bird':
      return (
        <g>
          {/* Branch */}
          <line x1="20" y1="92" x2="100" y2="86" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          {/* Tail */}
          <polygon points="82,66 105,54 100,72" fill="#2563EB" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="58" cy="64" rx="25" ry="21" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" />
          {/* Belly */}
          <ellipse cx="52" cy="70" rx="14" ry="12" fill="#DBEAFE" />
          {/* Wing */}
          <path d="M56 54 C74 52, 82 68, 66 74 C58 76, 50 66, 56 54 Z" fill="#1D4ED8" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Beak */}
          <polygon points="34,53 20,58 34,63" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="43" cy="52" r="3.5" fill={OUTLINE} />
          <circle cx="44" cy="51" r="1.2" fill="#FFFFFF" />
          {/* Feet */}
          <path d="M52 85 L52 91 M64 84 L64 90" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'fire':
      return (
        <g>
          {/* Logs */}
          <rect x="26" y="82" width="68" height="12" rx="6" transform="rotate(-10 60 88)" fill="#78350F" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="26" y="82" width="68" height="12" rx="6" transform="rotate(10 60 88)" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Outer Flame */}
          <path
            d="M60 18 C75 36, 86 52, 84 68 C83 80, 73 86, 60 86 C47 86, 37 80, 36 68 C34 52, 46 38, 60 18 Z"
            fill="#F97316"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Inner Flame */}
          <path
            d="M60 39 C69 50, 74 60, 72 71 C71 78, 66 82, 60 82 C54 82, 49 78, 48 71 C46 60, 52 50, 60 39 Z"
            fill="#FACC15"
          />
          {/* Sparks */}
          <circle cx="42" cy="30" r="2.5" fill="#F59E0B" />
          <circle cx="80" cy="28" r="2" fill="#F59E0B" />
        </g>
      );

    case 'ball':
      return (
        <g>
          <circle cx="60" cy="60" r="36" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
          {/* Stripes */}
          <path d="M60 24 A36 36 0 0 0 32 82 Q48 60 60 24 Z" fill="#EF4444" />
          <path d="M60 24 A36 36 0 0 1 88 82 Q72 60 60 24 Z" fill="#3B82F6" />
          <path d="M32 82 A36 36 0 0 0 88 82 Q60 72 32 82 Z" fill="#FACC15" />
          <circle cx="60" cy="60" r="36" fill="none" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="60" cy="40" r="6" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'kite':
      return (
        <g>
          {/* Tail String */}
          <path d="M60 84 Q70 96 58 103 Q48 108 62 112" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          {/* Bows */}
          <polygon points="56,95 66,91 66,99" fill="#EF4444" />
          <polygon points="66,95 56,91 56,99" fill="#EF4444" />
          {/* Diamond */}
          <polygon points="60,16 92,46 60,84 28,46" fill="#3B82F6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,16 92,46 60,46" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="60,46 28,46 60,84" fill="#22C55E" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="60,46 92,46 60,84" fill="#F43F5E" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Cross Spars */}
          <line x1="60" y1="16" x2="60" y2="84" stroke={OUTLINE} strokeWidth="2.5" />
          <line x1="28" y1="46" x2="92" y2="46" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      );

    case 'bear':
      return (
        <g>
          {/* Ears */}
          <circle cx="38" cy="30" r="10" fill="#B45309" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="82" cy="30" r="10" fill="#B45309" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="38" cy="30" r="5" fill="#FDE68A" />
          <circle cx="82" cy="30" r="5" fill="#FDE68A" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="24" ry="20" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="60" cy="82" rx="13" ry="12" fill="#FDE68A" />
          {/* Arms */}
          <ellipse cx="34" cy="76" rx="9" ry="6" transform="rotate(-25 34 76)" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx="86" cy="76" rx="9" ry="6" transform="rotate(25 86 76)" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Head */}
          <circle cx="60" cy="48" r="22" fill="#D97706" stroke={OUTLINE} strokeWidth="3" />
          {/* Eyes */}
          <circle cx="51" cy="44" r="3" fill={OUTLINE} />
          <circle cx="69" cy="44" r="3" fill={OUTLINE} />
          {/* Muzzle */}
          <ellipse cx="60" cy="54" rx="10" ry="8" fill="#FDE68A" stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="60" cy="51" rx="4" ry="2.8" fill={OUTLINE} />
          <path d="M56 57 Q60 60 64 57" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'drum':
      return (
        <g>
          {/* Drumsticks */}
          <line x1="26" y1="20" x2="54" y2="39" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="55" cy="40" r="4.5" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          <line x1="94" y1="20" x2="66" y2="39" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="65" cy="40" r="4.5" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="2" />
          {/* Drum Body */}
          <path d="M24 44 L96 44 L96 84 C96 93, 80 98, 60 98 C40 98, 24 93, 24 84 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" />
          {/* Zigzag Stripes */}
          <polyline points="25,60 39,82 53,58 67,82 81,58 95,78" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinejoin="round" />
          {/* Drum Head */}
          <ellipse cx="60" cy="44" rx="36" ry="11" fill="#FFFBEB" stroke={OUTLINE} strokeWidth="3" />
          <ellipse cx="60" cy="44" rx="28" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
        </g>
      );

    case 'train':
      return (
        <g>
          {/* Steam Puffs */}
          <circle cx="38" cy="24" r="7" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="48" cy="18" r="5" fill="#F1F5F9" stroke={OUTLINE} strokeWidth="2" />
          {/* Smokestack */}
          <rect x="33" y="34" width="11" height="18" rx="2" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Boiler */}
          <rect x="26" y="50" width="46" height="30" rx="6" fill="#2563EB" stroke={OUTLINE} strokeWidth="3" />
          {/* Cab */}
          <rect x="66" y="36" width="28" height="44" rx="4" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" />
          <rect x="73" y="43" width="14" height="14" rx="2" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="2" />
          {/* Cowcatcher */}
          <polygon points="26,68 16,82 26,82" fill="#FACC15" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Wheels */}
          <circle cx="38" cy="86" r="9" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="38" cy="86" r="3.5" fill="#FACC15" />
          <circle cx="60" cy="86" r="9" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="60" cy="86" r="3.5" fill="#FACC15" />
          <circle cx="82" cy="84" r="11" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="82" cy="84" r="4" fill="#FACC15" />
        </g>
      );

    case 'moon':
      return (
        <g>
          {/* Crescent Moon */}
          <path
            d="M72 22 C44 22, 24 44, 28 70 C32 92, 54 102, 78 94 C58 92, 48 76, 48 58 C48 40, 58 28, 72 22 Z"
            fill="#FDE047"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Small Twinkle Stars */}
          <path d="M84 34 L86 40 L92 42 L86 44 L84 50 L82 44 L76 42 L82 40 Z" fill="#FACC15" />
          <circle cx="76" cy="68" r="3" fill="#FDE047" />
        </g>
      );

    case 'mars':
      return (
        <g>
          <circle cx="60" cy="60" r="33" fill="#EA580C" stroke={OUTLINE} strokeWidth="3" />
          {/* Polar Cap */}
          <path d="M44 31 Q60 36 76 31 A33 33 0 0 0 44 31 Z" fill="#FFEDD5" />
          {/* Craters */}
          <circle cx="45" cy="56" r="7" fill="#C2410C" opacity="0.7" />
          <circle cx="72" cy="66" r="9" fill="#C2410C" opacity="0.7" />
          <circle cx="57" cy="78" r="5" fill="#C2410C" opacity="0.7" />
          <circle cx="60" cy="60" r="33" fill="none" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'earth':
      return (
        <g>
          <circle cx="60" cy="60" r="34" fill="#38BDF8" stroke={OUTLINE} strokeWidth="3" />
          {/* Continents */}
          <path d="M36 42 Q48 38 54 48 Q50 62 40 66 Q30 56 36 42 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="1.5" />
          <path d="M66 36 Q82 40 84 56 Q72 64 66 54 Q60 44 66 36 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="1.5" />
          <path d="M54 70 Q68 68 74 82 Q60 90 50 82 Z" fill="#22C55E" stroke={OUTLINE} strokeWidth="1.5" />
          {/* Clouds */}
          <rect x="44" y="33" width="18" height="6" rx="3" fill="#FFFFFF" opacity="0.85" />
          <rect x="64" y="64" width="20" height="6" rx="3" fill="#FFFFFF" opacity="0.85" />
          <circle cx="60" cy="60" r="34" fill="none" stroke={OUTLINE} strokeWidth="3" />
        </g>
      );

    case 'rocket':
      return (
        <g>
          {/* Exhaust Flame */}
          <path d="M51 84 L60 105 L69 84 Z" fill="#F97316" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M55 84 L60 96 L65 84 Z" fill="#FACC15" />
          {/* Fins */}
          <polygon points="44,64 26,84 44,82" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="76,64 94,84 76,82" fill="#EF4444" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Body */}
          <path d="M60 16 C45 32, 42 56, 44 84 L76 84 C78 56, 75 32, 60 16 Z" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
          {/* Nose Cone */}
          <path d="M60 16 C52 25, 48 34, 46 40 L74 40 C72 34, 68 25, 60 16 Z" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Porthole */}
          <circle cx="60" cy="56" r="9" fill="#38BDF8" stroke={OUTLINE} strokeWidth="3" />
          <circle cx="57" cy="53" r="2.5" fill="#FFFFFF" />
        </g>
      );

    case 'planet':
      return (
        <g>
          {/* Back Ring */}
          <path d="M22 68 A44 13 -18 0 1 98 52" fill="none" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
          {/* Planet Sphere */}
          <circle cx="60" cy="60" r="26" fill="#FBBF24" stroke={OUTLINE} strokeWidth="3" />
          <path d="M36 52 Q60 46 84 52" fill="none" stroke="#D97706" strokeWidth="3" />
          <path d="M38 70 Q60 64 82 70" fill="none" stroke="#D97706" strokeWidth="3" />
          {/* Front Ring */}
          <path d="M22 68 A44 13 -18 0 0 98 52" fill="none" stroke="#FDE047" strokeWidth="8" strokeLinecap="round" />
          <path d="M22 68 A44 13 -18 0 0 98 52" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'run':
    case 'jump':
    case 'swim':
    case 'spin':
    case 'clap':
    case 'sing':
    case 'dance':
    case 'bell':
    case 'horn':
    case 'hum':
    case 'rain':
    case 'wind':
    case 'drip':
    case 'coat':
    case 'boot':
    case 'draw':
    case 'paint':
    case 'cut':
    case 'glue':
    case 'fold':
    case 'ant':
    case 'bee':
    case 'fly':
    case 'dig':
    case 'grow':
    case 'snow':
    case 'sled':
    case 'ski':
    case 'hat':
    case 'melt':
    case 'bake':
    case 'mix':
    case 'roll':
    case 'bun':
    case 'pie':
    case 'duck':
    case 'dive':
    case 'hop':
    case 'lily':
    case 'reed':
    case 'wake':
    case 'wash':
    case 'eat':
    case 'read':
    case 'walk':
    case 'kick':
    case 'pass':
    case 'goal':
    case 'bat':
    case 'win':
      return renderBatchAArtwork(id as BatchAObjectId);

    default:
      return renderBatchBArtwork(id as BatchBObjectId);
  }
}

export const ObjectIllustration: React.FC<ObjectIllustrationProps> = ({
  id,
  state,
  className = '',
}) => {
  const stateClasses =
    state === 'completed'
      ? 'scale-105 opacity-100 drop-shadow-[0_6px_14px_rgba(16,185,129,0.28)]'
      : state === 'active'
        ? 'scale-100 opacity-100 drop-shadow-[0_4px_10px_rgba(37,99,235,0.18)]'
        : 'scale-95 opacity-80 saturate-[0.72]';

  return (
    <div
      className={`relative flex items-center justify-center transition-all duration-200 ${stateClasses} ${className}`}
    >
      {state === 'completed' && (
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-200/70 via-emerald-200/60 to-amber-100/70 blur-md"
        />
      )}
      <svg
        viewBox="0 0 120 120"
        className="relative z-10 h-full w-full select-none"
        role="img"
        aria-label={id}
      >
        {renderArtwork(id)}
      </svg>
    </div>
  );
};
