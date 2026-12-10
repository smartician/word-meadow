import React from 'react';
import { ArrowRight, Check, RotateCcw, Volume2 } from 'lucide-react';
import type { LetterCase, SceneData } from '../data/scenes';
import { ObjectIllustration } from './ObjectIllustration';
import { SceneBackdrop } from './SceneBackdrop';

interface SceneStageProps {
  scene: SceneData;
  letterCase: LetterCase;
  activeObjectIndex: number;
  typedCount: number;
  completedIds: string[];
  wrongAttempts: number;
  isSceneComplete: boolean;
  isLastScene: boolean;
  shakeActiveWord: boolean;
  onSpeakActiveWord: () => void;
  onAdvanceScene: () => void;
  onReplayScene: () => void;
  autoAdvanceSecondsLeft: number | null;
}

export const SceneStage: React.FC<SceneStageProps> = ({
  scene,
  letterCase,
  activeObjectIndex,
  typedCount,
  completedIds,
  wrongAttempts,
  isSceneComplete,
  isLastScene,
  shakeActiveWord,
  onSpeakActiveWord,
  onAdvanceScene,
  onReplayScene,
  autoAdvanceSecondsLeft,
}) => {
  const formatText = (text: string) =>
    letterCase === 'upper' ? text.toUpperCase() : text.toLowerCase();

  const activeObject =
    !isSceneComplete && activeObjectIndex < scene.objects.length
      ? scene.objects[activeObjectIndex]
      : null;

  const targetLetter =
    activeObject && typedCount < activeObject.word.length
      ? formatText(activeObject.word[typedCount])
      : null;

  return (
    <section
      aria-label={`${scene.title} reading and typing stage`}
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Storybook Scene Backdrop */}
      <div className="relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-between p-5 sm:p-8">
        <SceneBackdrop scene={scene} className="absolute inset-0" />

        {/* Measured protective scrim so pictures and letters stay crisp */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            scene.isDarkScene
              ? 'bg-gradient-to-b from-slate-950/45 via-slate-950/25 to-slate-950/55'
              : 'bg-gradient-to-b from-white/55 via-white/30 to-white/65'
          }`}
        />

        {/* Minimal Top Row: Clean Scene Title + Speaker Button */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <h1
            className={`font-display text-2xl sm:text-3xl font-bold tracking-tight drop-shadow-xs ${
              scene.isDarkScene ? 'text-white' : 'text-slate-900'
            }`}
          >
            {scene.title}
          </h1>

          {activeObject && (
            <button
              type="button"
              onClick={onSpeakActiveWord}
              aria-label={`Hear the word ${activeObject.word}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition-all duration-150 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
            >
              <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>Hear Word</span>
            </button>
          )}
        </div>

        {/* Multiple Objects Showcase — Pictures are the Main Attraction */}
        <div className="relative z-10 my-auto py-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 sm:gap-5 items-center">
          {scene.objects.map((item, idx) => {
            const isCompleted = completedIds.includes(item.id);
            const isActive = !isSceneComplete && idx === activeObjectIndex;
            const state = isCompleted
              ? 'completed'
              : isActive
                ? 'active'
                : 'upcoming';

            return (
              <div
                key={item.id}
                className={`relative flex flex-col items-center justify-center rounded-2xl px-3 py-5 transition-all duration-200 ${
                  isCompleted
                    ? 'border-2 border-emerald-500 bg-gradient-to-b from-amber-50/95 via-white to-emerald-50/95 shadow-md animate-pop-celebrate'
                    : isActive
                      ? 'border-2 border-blue-600 bg-white shadow-xl ring-4 ring-blue-500/15 -translate-y-1.5'
                      : 'border border-white/70 bg-white/80 backdrop-blur-sm'
                }`}
              >
                {/* Word Banner Appearing Right Over Active Picture */}
                {isActive && (
                  <div
                    className={`absolute -top-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center ${
                      shakeActiveWord ? 'animate-gentle-shake' : ''
                    }`}
                  >
                    <div
                      className="flex items-center gap-1 rounded-xl border-2 border-blue-600 bg-white px-3.5 py-1.5 shadow-lg"
                      aria-live="polite"
                      aria-label={`Type the word ${item.word}`}
                    >
                      {formatText(item.word)
                        .split('')
                        .map((char, charIdx) => {
                          const isTyped = charIdx < typedCount;
                          const isCurrent = charIdx === typedCount;

                          return (
                            <span
                              key={charIdx}
                              className={`font-display inline-flex min-w-[26px] items-center justify-center rounded-lg px-1.5 py-0.5 text-3xl sm:text-4xl font-bold leading-none transition-all duration-150 ${
                                isTyped
                                  ? 'bg-emerald-600 text-white'
                                  : isCurrent
                                    ? 'bg-blue-50 text-blue-700 border-b-4 border-blue-600'
                                    : 'text-slate-400'
                              }`}
                            >
                              {char}
                            </span>
                          );
                        })}
                    </div>

                    {wrongAttempts >= 1 && targetLetter && (
                      <span className="mt-1 font-display text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300 rounded-md px-2 py-0.5 shadow-xs whitespace-nowrap">
                        {targetLetter}
                      </span>
                    )}
                  </div>
                )}

                {/* Highlighted Checkmark Badge on Completed Picture */}
                {isCompleted && (
                  <div
                    aria-label="Completed"
                    className="absolute -top-3.5 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white shadow-md"
                  >
                    <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                  </div>
                )}

                {/* Large Hero Picture */}
                <div className="flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
                  <ObjectIllustration id={item.id} state={state} />
                </div>

                {/* Clean Word Label After Completion */}
                <div className="mt-2 min-h-[28px] flex items-center justify-center">
                  {isCompleted && (
                    <span className="font-display text-2xl font-bold tracking-wide text-emerald-700">
                      {formatText(item.word)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Area: Only shown when scene finishes (zero clutter during play) */}
        <div className="relative z-10 min-h-[12px]">
          {isSceneComplete && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-emerald-500 bg-white/95 px-5 py-3.5 shadow-md backdrop-blur-md animate-pop-celebrate">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {scene.title} Complete!
                </h2>
                {!isLastScene && autoAdvanceSecondsLeft !== null && (
                  <p className="text-sm text-slate-600 tabular-nums">
                    Next scene in {autoAdvanceSecondsLeft}s...
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onReplayScene}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Replay</span>
                </button>

                <button
                  type="button"
                  onClick={onAdvanceScene}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap"
                >
                  <span>{isLastScene ? 'Finish' : 'Next Scene'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
