import React from 'react';
import { Check, X } from 'lucide-react';
import type { SceneData } from '../data/scenes';
import { SceneBackdrop } from './SceneBackdrop';

interface ScenePickerModalProps {
  scenes: SceneData[];
  currentSceneIndex: number;
  completedSceneIds: string[];
  onSelectScene: (index: number) => void;
  onClose: () => void;
}

export const ScenePickerModal: React.FC<ScenePickerModalProps> = ({
  scenes,
  currentSceneIndex,
  completedSceneIds,
  onSelectScene,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scene-picker-title"
    >
      <div className="w-full max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="scene-picker-title"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Choose a Scene ({scenes.length} Worlds)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Pick any picture world to practice reading nouns and action verbs.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scene picker"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenes.map((scene, idx) => {
            const isCurrent = idx === currentSceneIndex;
            const isDone = completedSceneIds.includes(scene.id);

            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  onSelectScene(idx);
                  onClose();
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isCurrent
                    ? 'border-2 border-blue-600 bg-blue-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="relative h-24 w-full overflow-hidden bg-slate-100">
                  <SceneBackdrop
                    scene={scene}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  {isDone && (
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white shadow-sm">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      <span>Done</span>
                    </span>
                  )}
                </div>

                <div className="p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                    <span>{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{scene.difficultyLabel}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                    {scene.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 truncate">
                    {scene.objects.map((o) => o.word).join(', ')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
