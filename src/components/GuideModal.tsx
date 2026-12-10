import React from 'react';
import { Keyboard, Volume2, CheckCircle2, X } from 'lucide-react';

interface GuideModalProps {
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
    >
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2
            id="guide-title"
            className="font-display text-2xl font-bold text-slate-900"
          >
            How WordMeadow Works
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Keyboard className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                1. Spot the Active Word
              </h3>
              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                A word appears above one picture at a time. Type each letter on your keyboard or tap the blue highlighted key on screen.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                2. Light Up Every Picture
              </h3>
              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                Finishing a word highlights its picture and advances to the next object. When all five objects glow, the game moves to the next themed screen.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                3. Read Along Out Loud
              </h3>
              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                Each new word is spoken aloud automatically when voice is turned on. Click Hear Word anytime to listen again.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Back to Playing
          </button>
        </div>
      </div>
    </div>
  );
};
