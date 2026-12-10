import React from 'react';

import type { LetterCase } from '../data/scenes';

const KEYBOARD_ROWS: string[][] = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

interface HelperKeyboardProps {
  letterCase: LetterCase;
  targetChar: string | null;
  lastWrongChar: string | null;
  lastHitChar: string | null;
  onVirtualKeyPress: (char: string) => void;
  disabled?: boolean;
}

export const HelperKeyboard: React.FC<HelperKeyboardProps> = ({
  letterCase,
  targetChar,
  lastWrongChar,
  lastHitChar,
  onVirtualKeyPress,
  disabled = false,
}) => {
  const formatChar = (ch: string) =>
    letterCase === 'upper' ? ch.toUpperCase() : ch.toLowerCase();

  return (
    <div
      className="w-full rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm select-none"
      aria-label="On-screen helper keyboard"
    >
      <div className="mb-2.5 flex items-center justify-between px-1 text-xs font-medium text-slate-500">
        <span>Keyboard Guide</span>
        {targetChar ? (
          <span className="text-slate-700">
            Find and press{' '}
            <strong className="font-display text-sm font-bold text-blue-600">
              {formatChar(targetChar)}
            </strong>
          </span>
        ) : (
          <span>Scene complete</span>
        )}
      </div>

      <div className="flex flex-col items-center gap-1.5 sm:gap-2">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex w-full justify-center gap-1 sm:gap-1.5"
          >
            {row.map((letter) => {
              const displayLetter = formatChar(letter);
              const isTarget = targetChar === letter && !disabled;
              const isWrong = lastWrongChar === letter;
              const isHit = lastHitChar === letter;

              let keyClasses =
                'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:border-slate-300';

              if (isTarget) {
                keyClasses =
                  'border-blue-700 bg-blue-600 text-white shadow-md ring-2 ring-blue-200 -translate-y-0.5 hover:bg-blue-700';
              } else if (isWrong) {
                keyClasses =
                  'border-amber-400 bg-amber-100 text-amber-900 animate-gentle-shake';
              } else if (isHit) {
                keyClasses =
                  'border-emerald-500 bg-emerald-100 text-emerald-800';
              }

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={disabled}
                  onClick={() => onVirtualKeyPress(letter)}
                  aria-label={`Type letter ${displayLetter}`}
                  className={`font-display flex h-11 min-w-[30px] flex-1 max-w-[52px] items-center justify-center rounded-xl border-b-2 border text-base sm:text-lg font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:translate-y-0 disabled:opacity-50 disabled:cursor-default ${keyClasses}`}
                >
                  {displayLetter}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
