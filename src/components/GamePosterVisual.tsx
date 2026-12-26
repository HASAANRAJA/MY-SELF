import { type GameTitle } from '../data/portfolioData';

interface GamePosterVisualProps {
  game: GameTitle;
  className?: string;
}

export function GamePosterVisual({ game, className = '' }: GamePosterVisualProps) {
  const accentHex = game.accent === 'crimson' ? '#e10600' : '#00e5ff';
  const softGlow =
    game.accent === 'crimson' ? 'rgba(225, 6, 0, 0.16)' : 'rgba(0, 229, 255, 0.14)';

  const renderMotif = () => {
    switch (game.motif) {
      case 'crosshair':
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-24 w-40 opacity-50 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="155" cy="60" r="36" fill="none" stroke={accentHex} strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="155" cy="60" r="20" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <line x1="108" y1="60" x2="202" y2="60" stroke={accentHex} strokeWidth="1" strokeOpacity="0.6" />
            <line x1="155" y1="14" x2="155" y2="106" stroke={accentHex} strokeWidth="1" strokeOpacity="0.6" />
          </svg>
        );
      case 'diagonal':
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute inset-0 h-full w-full opacity-45"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="115" y1="120" x2="210" y2="0" stroke={accentHex} strokeWidth="1.4" strokeOpacity="0.6" />
            <line x1="138" y1="120" x2="233" y2="0" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <line x1="162" y1="120" x2="257" y2="0" stroke={accentHex} strokeWidth="0.9" strokeOpacity="0.35" />
          </svg>
        );
      case 'rings':
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute -right-6 top-1/2 -translate-y-1/2 h-36 w-36 opacity-50 transition-transform duration-500 group-hover:rotate-12"
            aria-hidden="true"
          >
            <circle cx="120" cy="60" r="52" fill="none" stroke={accentHex} strokeWidth="1" strokeOpacity="0.38" strokeDasharray="6 6" />
            <circle cx="120" cy="60" r="36" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <circle cx="120" cy="60" r="18" fill="none" stroke={accentHex} strokeWidth="1.2" strokeOpacity="0.55" />
          </svg>
        );
      case 'horizon':
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute inset-x-0 bottom-0 h-20 w-full opacity-55"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 0 92 Q 70 46 140 78 T 240 60 L 240 120 L 0 120 Z" fill="rgba(255,255,255,0.035)" />
            <path d="M 0 92 Q 70 46 140 78 T 240 60" fill="none" stroke={accentHex} strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="0" y1="104" x2="240" y2="104" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          </svg>
        );
      case 'apex':
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute inset-0 h-full w-full opacity-55"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 20 120 Q 125 32 238 18" fill="none" stroke={accentHex} strokeWidth="1.8" strokeOpacity="0.65" />
            <path d="M 55 120 Q 145 48 238 36" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="5 5" />
          </svg>
        );
      case 'grid':
      default:
        return (
          <svg
            viewBox="0 0 240 120"
            className="absolute inset-0 h-full w-full opacity-40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="168" y1="0" x2="168" y2="120" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <line x1="196" y1="0" x2="196" y2="120" stroke={accentHex} strokeWidth="1" strokeOpacity="0.45" />
            <line x1="120" y1="74" x2="240" y2="74" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#0e0e13] border-b border-white/[0.06] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 82% 28%, ${softGlow}, transparent 68%)`,
        }}
      />
      {renderMotif()}
      <div className="relative flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
          <span>{game.year}</span>
          <span style={{ color: accentHex }}>{game.category}</span>
        </div>
        <div className="max-w-[85%]">
          <p className="text-xs font-medium text-zinc-400 truncate">{game.series}</p>
        </div>
      </div>
    </div>
  );
}
