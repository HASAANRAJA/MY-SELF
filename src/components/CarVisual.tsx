import { useState } from 'react';
import { CarFront } from 'lucide-react';
import { type CarSilhouetteType, type DreamCar } from '../data/portfolioData';

interface CarVisualProps {
  car: DreamCar;
  className?: string;
  expanded?: boolean;
}

function SilhouetteArt({
  type,
  accent,
  name,
  power,
}: {
  type: CarSilhouetteType;
  accent: 'crimson' | 'cyan';
  name: string;
  power: string;
}) {
  const strokeColor = accent === 'crimson' ? '#e10600' : '#00e5ff';
  const glowColor =
    accent === 'crimson' ? 'rgba(225, 6, 0, 0.22)' : 'rgba(0, 229, 255, 0.2)';

  const paths: Record<CarSilhouetteType, { body: string; glass: string; wheels: [number, number] }> = {
    'ferrari-track': {
      body: 'M 42 152 L 54 134 L 116 118 L 178 96 L 246 96 L 298 112 L 336 106 L 348 110 L 348 134 L 360 152 L 308 152 M 266 152 L 136 152 M 94 152 L 42 152',
      glass: 'M 140 116 L 184 101 L 236 101 L 266 116 Z',
      wheels: [115, 287],
    },
    'ferrari-wedge': {
      body: 'M 40 152 L 50 138 L 112 121 L 178 98 L 238 98 L 294 114 L 344 121 L 356 138 L 352 152 L 308 152 M 266 152 L 134 152 M 92 152 L 40 152',
      glass: 'M 140 119 L 182 103 L 232 103 L 268 118 Z',
      wheels: [113, 287],
    },
    'lambo-angular': {
      body: 'M 38 152 L 54 134 L 122 114 L 182 95 L 242 97 L 316 114 L 354 124 L 358 148 L 308 152 M 266 152 L 132 152 M 90 152 L 38 152',
      glass: 'M 136 116 L 184 100 L 240 102 L 278 116 Z',
      wheels: [111, 287],
    },
    'muscle-coupe': {
      body: 'M 44 152 L 52 126 L 126 118 L 168 95 L 254 96 L 316 118 L 352 124 L 356 152 L 310 152 M 268 152 L 134 152 M 92 152 L 44 152',
      glass: 'M 144 116 L 174 100 L 246 101 L 284 116 Z',
      wheels: [113, 289],
    },
    'corvette-mid': {
      body: 'M 40 152 L 52 135 L 118 118 L 174 96 L 232 98 L 296 114 L 348 122 L 356 146 L 310 152 M 268 152 L 136 152 M 94 152 L 40 152',
      glass: 'M 136 116 L 178 101 L 228 103 L 266 115 Z',
      wheels: [115, 289],
    },
    'bmw-coupe': {
      body: 'M 46 152 L 54 128 L 124 116 L 168 92 L 250 92 L 308 116 L 350 122 L 354 152 L 308 152 M 266 152 L 136 152 M 94 152 L 46 152',
      glass: 'M 144 114 L 174 97 L 244 97 L 278 114 Z',
      wheels: [115, 287],
    },
  };

  const shape = paths[type];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0e0e13] blueprint-grid flex flex-col justify-between p-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 65% 42%, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
        <span>PROFILE SPEC</span>
        <span style={{ color: strokeColor }}>{power}</span>
      </div>

      <svg
        viewBox="0 0 400 180"
        className="relative w-full h-auto my-auto drop-shadow-[0_0_16px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-[1.03]"
        role="img"
        aria-label={`${name} technical profile illustration`}
      >
        <line x1="20" y1="158" x2="380" y2="158" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="20" y1="164" x2="110" y2="164" stroke={strokeColor} strokeOpacity="0.65" strokeWidth="1.5" />
        <path
          d={shape.body}
          fill="rgba(255,255,255,0.035)"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={shape.glass}
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.3"
        />
        {shape.wheels.map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="150" r="21" fill="#0e0e13" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" />
            <circle cx={cx} cy="150" r="12" fill="none" stroke={strokeColor} strokeOpacity="0.7" strokeWidth="1.4" />
            <circle cx={cx} cy="150" r="3" fill={strokeColor} />
          </g>
        ))}
        {/* Subtle aero airflow vector lines */}
        <path
          d="M 28 118 Q 120 96 220 82 T 366 94"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>CHASSIS ARCHIVE</span>
        <span>01 — SCALE 1:18</span>
      </div>
    </div>
  );
}

export function CarVisual({ car, className = '', expanded = false }: CarVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (car.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0e0e13] ${className}`}>
        <img
          src={car.image}
          alt={`${car.make} ${car.name}`}
          referrerPolicy="no-referrer"
          loading={expanded ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/75 via-transparent to-transparent" />
      </div>
    );
  }

  if (car.silhouette) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <SilhouetteArt
          type={car.silhouette}
          accent={car.accent}
          name={`${car.make} ${car.name}`}
          power={car.power}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-[#111116] text-zinc-400 blueprint-grid ${className}`}
    >
      <CarFront className="h-8 w-8 text-zinc-500" aria-hidden="true" />
      <span className="text-xs font-mono text-zinc-400">
        {car.make} {car.name}
      </span>
    </div>
  );
}
