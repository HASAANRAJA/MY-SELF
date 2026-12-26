import { useEffect } from 'react';
import { X } from 'lucide-react';
import { type DreamCar, type GameTitle } from '../data/portfolioData';
import { CarVisual } from './CarVisual';
import { GamePosterVisual } from './GamePosterVisual';

export type ModalTarget =
  | { type: 'car'; item: DreamCar }
  | { type: 'game'; item: GameTitle }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
}

export function DetailModal({ target, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={target.type === 'car' ? target.item.name : target.item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#111116] border border-white/12 shadow-2xl card-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-zinc-200 border border-white/15 hover:bg-black hover:text-white hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
        >
          <X className="h-5 w-5" />
        </button>

        {target.type === 'car' ? (
          <div>
            <CarVisual car={target.item} expanded className="aspect-[16/9] w-full" />
            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{target.item.make}</span>
                  <span aria-hidden="true">·</span>
                  <span>{target.item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{target.item.origin}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{target.item.year}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {target.item.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {target.item.highlight}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs text-zinc-500">Powertrain</p>
                  <p className="mt-1 text-sm font-medium text-white">{target.item.engine}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Output</p>
                  <p className="mt-1 text-sm font-mono font-semibold text-white tabular-nums">
                    {target.item.power}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Top Speed</p>
                  <p className="mt-1 text-sm font-mono font-semibold text-white tabular-nums">
                    {target.item.topSpeed}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">0–100 km/h</p>
                  <p className="mt-1 text-sm font-mono font-semibold text-white tabular-nums">
                    {target.item.zeroToHundred}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <GamePosterVisual game={target.item} className="h-44 sm:h-52 w-full" />
            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{target.item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{target.item.developer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{target.item.year}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      target.item.accent === 'crimson' ? 'text-[#ff5954]' : 'text-[#00e5ff]'
                    }
                  >
                    {target.item.modStatus}
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {target.item.title}
                </h3>
                <p className="text-sm font-medium text-zinc-300">{target.item.tagLine}</p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {target.item.note}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
                <span>Franchise: {target.item.series}</span>
                <span>Press ESC or click outside to close</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
