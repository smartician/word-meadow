import React from 'react';
import { Grid, Play } from 'lucide-react';
import { SCENES, type ObjectId, type SceneData } from '../data/scenes';
import { SceneBackdrop } from './SceneBackdrop';
import { ObjectIllustration } from './ObjectIllustration';

interface SplashScreenProps {
  scenes: SceneData[];
  completedSceneIds: string[];
  onStart: () => void;
  onSelectScene: (index: number) => void;
  onOpenAllScenes: () => void;
}

const FEATURED_PREVIEW_OBJECTS: Array<{ id: ObjectId; label: string }> = [
  { id: 'cat', label: 'cat' },
  { id: 'sun', label: 'sun' },
  { id: 'plane', label: 'plane' },
  { id: 'cake', label: 'cake' },
  { id: 'star', label: 'star' },
];

const QUICK_START_SCENE_IDS = [
  'sunny-farm',
  'ocean-reef',
  'starry-space',
  'school-days',
  'transport-move',
  'yummy-food',
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  scenes,
  completedSceneIds,
  onStart,
  onSelectScene,
  onOpenAllScenes,
}) => {
  const heroScene = scenes[0] ?? SCENES[0];
  const quickScenes = QUICK_START_SCENE_IDS.map((id) => ({
    index: scenes.findIndex((s) => s.id === id),
    scene: scenes.find((s) => s.id === id),
  })).filter(
    (entry): entry is { index: number; scene: SceneData } =>
      entry.index >= 0 && Boolean(entry.scene)
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Illustrated Storybook Welcome Hero */}
      <section
        aria-label="Welcome to WordMeadow"
        className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="relative flex flex-col items-center justify-center px-6 py-10 sm:px-10 sm:py-12 text-center">
          <SceneBackdrop scene={heroScene} className="absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/75 to-white/90"
          />

          <div className="relative z-10 flex max-w-2xl flex-col items-center">
            {/* Cheerful Picture Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {FEATURED_PREVIEW_OBJECTS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-white bg-white/95 p-2 shadow-md transition-transform duration-200 hover:-translate-y-1 ${
                    idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                  }`}
                >
                  <ObjectIllustration id={item.id} state="active" />
                </div>
              ))}
            </div>

            <h1 className="font-display mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              WordMeadow
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-slate-700 max-w-md leading-relaxed">
              See the picture, read the word, and type each letter to light up the world!
            </p>

            {/* Primary Actions: Big START + Pick a Scene */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-3 rounded-2xl bg-blue-600 px-9 py-4 font-display text-xl font-bold tracking-wide text-white shadow-lg transition-all duration-150 hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
              >
                <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                <span>START</span>
              </button>

              <button
                type="button"
                onClick={onOpenAllScenes}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white/95 px-6 py-4 font-display text-base font-bold text-slate-800 shadow-sm transition-all duration-150 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
              >
                <Grid className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <span>Pick a Scene ({scenes.length})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Quick-Start Scene Picker */}
      <section aria-label="Quick start scenes" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4 px-1">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Or jump straight into a scene
          </h2>
          <button
            type="button"
            onClick={onOpenAllScenes}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Browse all {scenes.length} scenes
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {quickScenes.map(({ index, scene }) => {
            const isDone = completedSceneIds.includes(scene.id);
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelectScene(index)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all duration-150 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="relative h-20 w-full overflow-hidden bg-slate-100">
                  <SceneBackdrop
                    scene={scene}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  {isDone && (
                    <span className="absolute right-2 top-2 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      Done
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="font-display text-sm font-bold text-slate-900 truncate">
                    {scene.title}
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    {scene.objects.map((o) => o.word).join(', ')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
