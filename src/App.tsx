import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Keyboard, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { SCENES, type LetterCase } from './data/scenes';
import { SceneStage } from './components/SceneStage';
import { HelperKeyboard } from './components/HelperKeyboard';
import { ScenePickerModal } from './components/ScenePickerModal';
import { GuideModal } from './components/GuideModal';
import { SplashScreen } from './components/SplashScreen';
import {
  playKeyHit,
  playKeyMiss,
  playSceneComplete,
  playWordComplete,
  prefetchLetters,
  prefetchWords,
  speakLetter,
  speakWord,
  stopSpeech,
} from './utils/sound';

type ViewMode = 'SPLASH' | 'PLAYING' | 'ALL_COMPLETE';

interface StoredProgress {
  completedSceneIds: string[];
  wordsCompletedCount: number;
}

const STORAGE_KEY = 'wordmeadow_progress_v1';

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedSceneIds: [], wordsCompletedCount: 0 };
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completedSceneIds: Array.isArray(parsed.completedSceneIds)
        ? parsed.completedSceneIds
        : [],
      wordsCompletedCount:
        typeof parsed.wordsCompletedCount === 'number'
          ? parsed.wordsCompletedCount
          : 0,
    };
  } catch {
    return { completedSceneIds: [], wordsCompletedCount: 0 };
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('SPLASH');
  const [sceneIndex, setSceneIndex] = useState(0);
  const [letterCase, setLetterCase] = useState<LetterCase>(() =>
    Math.random() < 0.5 ? 'lower' : 'upper'
  );
  const [activeObjectIndex, setActiveObjectIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [wrongAttemptsOnWord, setWrongAttemptsOnWord] = useState(0);
  const [shakeActiveWord, setShakeActiveWord] = useState(false);

  const [lastWrongChar, setLastWrongChar] = useState<string | null>(null);
  const [lastHitChar, setLastHitChar] = useState<string | null>(null);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showKeyboard, setShowKeyboard] = useState(true);

  const [showScenesModal, setShowScenesModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  const [sessionHits, setSessionHits] = useState(0);
  const [sessionAttempts, setSessionAttempts] = useState(0);

  const [savedProgress, setSavedProgress] = useState<StoredProgress>(() =>
    loadProgress()
  );

  const [autoAdvanceSecondsLeft, setAutoAdvanceSecondsLeft] = useState<
    number | null
  >(null);

  const wordTransitionTimerRef = useRef<number | null>(null);
  const keyFeedbackTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const isTransitioningWordRef = useRef(false);

  const currentScene = SCENES[sceneIndex];
  const isSceneComplete = completedIds.length === currentScene.objects.length;
  const isLastScene = sceneIndex === SCENES.length - 1;

  const activeObject =
    !isSceneComplete && activeObjectIndex < currentScene.objects.length
      ? currentScene.objects[activeObjectIndex]
      : null;

  const targetChar =
    activeObject && typedCount < activeObject.word.length
      ? activeObject.word[typedCount]
      : null;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProgress));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedProgress]);

  // Prefetch natural Gemini TTS audio for words and letters in the active scene
  useEffect(() => {
    if (voiceEnabled && viewMode === 'PLAYING') {
      const words = currentScene.objects.map((o) => o.word);
      prefetchWords(words);
      prefetchLetters(words.join('').split(''));
    }
  }, [currentScene, voiceEnabled, viewMode]);

  const clearPendingTimers = useCallback(() => {
    if (wordTransitionTimerRef.current !== null) {
      window.clearTimeout(wordTransitionTimerRef.current);
      wordTransitionTimerRef.current = null;
    }
    if (keyFeedbackTimerRef.current !== null) {
      window.clearTimeout(keyFeedbackTimerRef.current);
      keyFeedbackTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
    isTransitioningWordRef.current = false;
  }, []);

  const resetSceneState = useCallback(
    (targetIdx: number, isReplay = false) => {
      clearPendingTimers();
      stopSpeech();
      setSceneIndex(targetIdx);
      setLetterCase((prev) =>
        isReplay
          ? prev === 'lower'
            ? 'upper'
            : 'lower'
          : Math.random() < 0.5
            ? 'lower'
            : 'upper'
      );
      setActiveObjectIndex(0);
      setTypedCount(0);
      setCompletedIds([]);
      setWrongAttemptsOnWord(0);
      setLastWrongChar(null);
      setLastHitChar(null);
      setAutoAdvanceSecondsLeft(null);
      setViewMode('PLAYING');
    },
    [clearPendingTimers]
  );

  // Speak the active word aloud whenever a new active word appears
  useEffect(() => {
    if (
      viewMode === 'PLAYING' &&
      activeObject &&
      !isSceneComplete &&
      !showScenesModal &&
      !showGuideModal
    ) {
      const timer = window.setTimeout(() => {
        void speakWord(activeObject.word, voiceEnabled);
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [
    viewMode,
    sceneIndex,
    activeObject,
    isSceneComplete,
    voiceEnabled,
    showScenesModal,
    showGuideModal,
  ]);

  const handleAdvanceScene = useCallback(() => {
    clearPendingTimers();
    stopSpeech();
    if (isLastScene) {
      setViewMode('ALL_COMPLETE');
    } else {
      resetSceneState(sceneIndex + 1);
    }
  }, [clearPendingTimers, isLastScene, resetSceneState, sceneIndex]);

  // Automatic transition countdown when all objects in a scene are highlighted
  useEffect(() => {
    if (!isSceneComplete || viewMode !== 'PLAYING' || isLastScene) {
      setAutoAdvanceSecondsLeft(null);
      return;
    }

    setAutoAdvanceSecondsLeft(3);
    const intervalId = window.setInterval(() => {
      setAutoAdvanceSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isSceneComplete, viewMode, isLastScene]);

  useEffect(() => {
    if (autoAdvanceSecondsLeft === 0 && isSceneComplete && !isLastScene) {
      handleAdvanceScene();
    }
  }, [autoAdvanceSecondsLeft, isSceneComplete, isLastScene, handleAdvanceScene]);

  const processLetterInput = useCallback(
    (rawChar: string) => {
      if (
        viewMode !== 'PLAYING' ||
        isSceneComplete ||
        !activeObject ||
        isTransitioningWordRef.current
      ) {
        return;
      }

      const char = rawChar.toLowerCase();
      if (!/^[a-z]$/.test(char)) return;

      const expected = activeObject.word[typedCount];
      setSessionAttempts((prev) => prev + 1);

      if (char === expected) {
        setSessionHits((prev) => prev + 1);
        const nextTypedCount = typedCount + 1;
        void speakLetter(char, voiceEnabled);

        setLastHitChar(char);
        setLastWrongChar(null);
        setWrongAttemptsOnWord(0);

        if (keyFeedbackTimerRef.current !== null) {
          window.clearTimeout(keyFeedbackTimerRef.current);
        }
        keyFeedbackTimerRef.current = window.setTimeout(() => {
          setLastHitChar(null);
        }, 180);

        if (nextTypedCount === activeObject.word.length) {
          isTransitioningWordRef.current = true;
          setTypedCount(nextTypedCount);
          const updatedCompleted = [...completedIds, activeObject.id];
          setCompletedIds(updatedCompleted);

          const finishedSceneNow =
            updatedCompleted.length === currentScene.objects.length;

          if (finishedSceneNow) {
            playSceneComplete(soundEnabled);
            setSavedProgress((prev) => ({
              completedSceneIds: prev.completedSceneIds.includes(currentScene.id)
                ? prev.completedSceneIds
                : [...prev.completedSceneIds, currentScene.id],
              wordsCompletedCount: prev.wordsCompletedCount + 1,
            }));
            isTransitioningWordRef.current = false;
          } else {
            playWordComplete(soundEnabled);
            setSavedProgress((prev) => ({
              ...prev,
              wordsCompletedCount: prev.wordsCompletedCount + 1,
            }));

            wordTransitionTimerRef.current = window.setTimeout(() => {
              setActiveObjectIndex((prev) => prev + 1);
              setTypedCount(0);
              setWrongAttemptsOnWord(0);
              isTransitioningWordRef.current = false;
            }, 620);
          }
        } else {
          playKeyHit(typedCount, soundEnabled);
          setTypedCount(nextTypedCount);
        }
      } else {
        playKeyMiss(soundEnabled);
        setWrongAttemptsOnWord((prev) => prev + 1);
        setLastWrongChar(char);
        setShakeActiveWord(true);

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakeActiveWord(false);
        }, 320);

        if (keyFeedbackTimerRef.current !== null) {
          window.clearTimeout(keyFeedbackTimerRef.current);
        }
        keyFeedbackTimerRef.current = window.setTimeout(() => {
          setLastWrongChar(null);
        }, 280);
      }
    },
    [
      viewMode,
      isSceneComplete,
      activeObject,
      typedCount,
      completedIds,
      currentScene,
      soundEnabled,
      voiceEnabled,
    ]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showScenesModal || showGuideModal) {
        if (e.key === 'Escape') {
          setShowScenesModal(false);
          setShowGuideModal(false);
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (viewMode === 'SPLASH') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          resetSceneState(0);
        }
        return;
      }

      if (isSceneComplete && viewMode === 'PLAYING') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleAdvanceScene();
        }
        return;
      }

      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        processLetterInput(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showScenesModal,
    showGuideModal,
    isSceneComplete,
    viewMode,
    handleAdvanceScene,
    processLetterInput,
    resetSceneState,
  ]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      stopSpeech();
    };
  }, [clearPendingTimers]);

  const accuracyPct =
    sessionAttempts > 0 ? Math.round((sessionHits / sessionAttempts) * 100) : 100;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              clearPendingTimers();
              stopSpeech();
              setViewMode('SPLASH');
            }}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            WordMeadow
          </button>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => {
                setShowScenesModal(false);
                setShowGuideModal(false);
                if (viewMode === 'SPLASH') {
                  resetSceneState(sceneIndex);
                } else {
                  setViewMode('PLAYING');
                }
              }}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                viewMode === 'PLAYING'
                  ? 'text-slate-900 underline decoration-blue-600 decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              Play
            </button>

            <button
              type="button"
              onClick={() => setShowScenesModal(true)}
              className="transition-colors hover:text-slate-900 hover:underline decoration-slate-300 underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Scenes
            </button>

            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="transition-colors hover:text-slate-900 hover:underline decoration-slate-300 underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Guide
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                soundEnabled
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — Pictures First */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 sm:py-6 flex flex-col gap-4">
        {viewMode === 'SPLASH' ? (
          <SplashScreen
            scenes={SCENES}
            completedSceneIds={savedProgress.completedSceneIds}
            onStart={() => resetSceneState(0)}
            onSelectScene={(idx) => resetSceneState(idx)}
            onOpenAllScenes={() => setShowScenesModal(true)}
          />
        ) : viewMode === 'PLAYING' ? (
          <>
            <SceneStage
              scene={currentScene}
              letterCase={letterCase}
              activeObjectIndex={activeObjectIndex}
              typedCount={typedCount}
              completedIds={completedIds}
              wrongAttempts={wrongAttemptsOnWord}
              isSceneComplete={isSceneComplete}
              isLastScene={isLastScene}
              shakeActiveWord={shakeActiveWord}
              onSpeakActiveWord={() => {
                if (activeObject) void speakWord(activeObject.word, true);
              }}
              onAdvanceScene={handleAdvanceScene}
              onReplayScene={() => resetSceneState(sceneIndex, true)}
              autoAdvanceSecondsLeft={autoAdvanceSecondsLeft}
            />

            {showKeyboard && (
              <HelperKeyboard
                letterCase={letterCase}
                targetChar={targetChar}
                lastWrongChar={lastWrongChar}
                lastHitChar={lastHitChar}
                onVirtualKeyPress={processLetterInput}
                disabled={isSceneComplete}
              />
            )}

            {/* Quiet Adult/Utility Footer Strip tucked below keyboard */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-1 text-xs text-slate-500">
              <div className="flex items-center gap-2 tabular-nums">
                <span>
                  Scene {sceneIndex + 1} of {SCENES.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {completedIds.length} of {currentScene.objects.length} highlighted
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLetterCase((prev) => (prev === 'lower' ? 'upper' : 'lower'))
                  }
                  className="hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  {letterCase === 'upper' ? 'ABC' : 'abc'}
                </button>

                <span aria-hidden="true">·</span>

                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    if (!next) stopSpeech();
                    else if (activeObject) void speakWord(activeObject.word, true);
                  }}
                  aria-pressed={voiceEnabled}
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
                </button>

                <span aria-hidden="true">·</span>

                <button
                  type="button"
                  onClick={() => setShowKeyboard((prev) => !prev)}
                  aria-pressed={showKeyboard}
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showKeyboard ? 'Hide Keyboard' : 'Show Keyboard'}</span>
                </button>

                <span aria-hidden="true">·</span>

                <button
                  type="button"
                  onClick={() => resetSceneState(sceneIndex, true)}
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restart</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <section className="mx-auto my-6 w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm animate-pop-celebrate">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
              <Award className="h-8 w-8" aria-hidden="true" />
            </div>

            <h1 className="font-display mt-5 text-3xl sm:text-4xl font-bold text-slate-900">
              All {SCENES.length} Scenes Complete!
            </h1>
            <p className="mt-2 text-base text-slate-600 max-w-md mx-auto leading-relaxed">
              Amazing reading and typing! You lit up every picture and action across all {SCENES.length} worlds.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-y border-slate-100 py-5 text-sm font-medium text-slate-600 tabular-nums">
              <div>
                <div className="font-display text-2xl font-bold text-slate-900">
                  {SCENES.reduce((sum, s) => sum + s.objects.length, 0)}
                </div>
                <div>Words Mastered</div>
              </div>
              <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <div className="font-display text-2xl font-bold text-emerald-600">
                  {accuracyPct}%
                </div>
                <div>Typing Accuracy</div>
              </div>
              <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <div className="font-display text-2xl font-bold text-blue-600">
                  {SCENES.length}
                </div>
                <div>Worlds Explored</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSessionHits(0);
                  setSessionAttempts(0);
                  resetSceneState(0);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>

              <button
                type="button"
                onClick={() => setShowScenesModal(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
              >
                <span>Choose a Scene</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {showScenesModal && (
        <ScenePickerModal
          scenes={SCENES}
          currentSceneIndex={viewMode === 'SPLASH' ? -1 : sceneIndex}
          completedSceneIds={savedProgress.completedSceneIds}
          onSelectScene={(idx) => resetSceneState(idx)}
          onClose={() => setShowScenesModal(false)}
        />
      )}

      {showGuideModal && (
        <GuideModal onClose={() => setShowGuideModal(false)} />
      )}
    </div>
  );
}
