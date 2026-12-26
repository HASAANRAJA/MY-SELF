import { useState } from 'react';
import { CarFront } from 'lucide-react';
import { type CarSilhouetteType, type DreamCar } from '../data/portfolioData';

interface CarVisualProps {
  car: DreamCar;
  className?: string;
  expanded?: boolean;
}

function DetailedBlueprintFallback({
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

  const shapes: Record<
    CarSilhouetteType,
    { body: string; aero: string; glass: string; light: string; wheels: [number, number] }
  > = {
    'ferrari-track': {
      body: 'M 28 148 L 42 128 L 98 112 L 166 88 L 244 86 L 306 106 L 352 94 L 368 98 L 362 126 L 372 148 L 316 148 M 262 148 L 138 148 M 84 148 L 28 148',
      aero: 'M 326 102 L 366 90 L 362 104 M 30 144 L 82 144 M 142 142 L 258 142 M 212 118 Q 254 110 272 132',
      glass: 'M 128 110 L 176 92 L 238 91 L 274 109 Z',
      light: 'M 48 126 L 86 118',
      wheels: [111, 289],
    },
    'ferrari-wedge': {
      body: 'M 28 148 L 38 134 L 106 114 L 172 90 L 242 90 L 304 108 L 358 116 L 370 134 L 366 148 L 316 148 M 262 148 L 138 148 M 84 148 L 28 148',
      aero: 'M 36 144 L 84 144 M 142 140 L 260 140 M 204 116 L 262 114 L 252 134',
      glass: 'M 132 112 L 176 95 L 236 95 L 274 112 Z',
      light: 'M 44 130 L 82 120',
      wheels: [111, 289],
    },
    'lambo-angular': {
      body: 'M 26 148 L 46 126 L 116 106 L 180 86 L 250 90 L 326 108 L 368 118 L 372 144 L 316 148 M 262 148 L 136 148 M 82 148 L 26 148',
      aero: 'M 120 124 L 164 118 L 154 134 M 228 114 L 268 108 L 262 132 M 34 144 L 82 144',
      glass: 'M 134 108 L 184 91 L 248 94 L 286 110 Z',
      light: 'M 48 124 L 80 116 L 68 122',
      wheels: [109, 289],
    },
    'muscle-coupe': {
      body: 'M 32 148 L 42 118 L 124 108 L 172 86 L 256 88 L 322 110 L 362 116 L 368 148 L 318 148 M 264 148 L 138 148 M 84 148 L 32 148',
      aero: 'M 72 112 L 118 108 M 142 142 L 262 142 M 340 108 L 362 104',
      glass: 'M 140 108 L 178 92 L 248 93 L 288 109 Z',
      light: 'M 44 126 L 62 124 M 44 131 L 60 129',
      wheels: [111, 291],
    },
    'corvette-mid': {
      body: 'M 28 148 L 44 128 L 112 110 L 172 88 L 236 90 L 306 108 L 360 116 L 370 142 L 318 148 M 264 148 L 138 148 M 84 148 L 28 148',
      aero: 'M 206 116 L 256 112 L 244 136 M 142 142 L 260 142 M 332 112 L 364 102',
      glass: 'M 134 110 L 176 93 L 230 95 L 270 109 Z',
      light: 'M 46 126 L 82 118',
      wheels: [111, 291],
    },
    'bmw-coupe': {
      body: 'M 34 148 L 44 120 L 122 108 L 172 84 L 254 84 L 316 108 L 360 114 L 366 148 L 316 148 M 262 148 L 138 148 M 84 148 L 34 148',
      aero: 'M 132 116 L 274 116 M 142 142 L 260 142 M 338 112 L 358 108',
      glass: 'M 142 106 L 178 89 L 248 89 L 284 106 Z',
      light: 'M 44 124 L 68 122',
      wheels: [111, 289],
    },
  };

  const shape = shapes[type];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0e0e13] blueprint-grid flex flex-col justify-between p-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 62% 45%, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
        <span>BLUEPRINT · {name.toUpperCase()}</span>
        <span style={{ color: strokeColor }}>{power}</span>
      </div>

      <svg
        viewBox="0 0 400 180"
        className="relative w-full h-auto my-auto drop-shadow-[0_0_20px_rgba(0,0,0,0.7)]"
        role="img"
        aria-label={`${name} detailed blueprint illustration`}
      >
        <line x1="16" y1="164" x2="384" y2="164" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="16" y1="169" x2="124" y2="169" stroke={strokeColor} strokeOpacity="0.8" strokeWidth="1.5" />
        {/* Aero flow streamline */}
        <path
          d="M 20 112 Q 124 72 224 72 T 378 88"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        {/* Main sculpted body shell */}
        <path
          d={shape.body}
          fill="rgba(255,255,255,0.05)"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Aero creases, intakes & splitters */}
        <path
          d={shape.aero}
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Cabin glasshouse */}
        <path
          d={shape.glass}
          fill="rgba(0,229,255,0.07)"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.3"
        />
        {/* LED DRL headlight */}
        <path d={shape.light} fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        {/* Multi-spoke forged rims & brake calipers */}
        {shape.wheels.map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="146" r="24" fill="#0b0b10" stroke="rgba(255,255,255,0.82)" strokeWidth="2.2" />
            <circle cx={cx} cy="146" r="17" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx={cx} cy="146" r="12" fill="none" stroke={strokeColor} strokeOpacity="0.7" strokeWidth="1.6" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <line
                key={deg}
                x1={cx}
                y1={146}
                x2={cx + Math.cos((deg * Math.PI) / 180) * 16}
                y2={146 + Math.sin((deg * Math.PI) / 180) * 16}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.2"
              />
            ))}
            <path
              d={`M ${cx - 8} 139 A 10 10 0 0 1 ${cx - 10} 152`}
              fill="none"
              stroke={strokeColor}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx={cx} cy="146" r="3" fill="#ffffff" />
          </g>
        ))}
      </svg>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>CHASSIS GEOMETRY</span>
        <span>01 — SPEC VIEW</span>
      </div>
    </div>
  );
}

export function CarVisual({ car, className = '', expanded = false }: CarVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (car.image && !imgFailed) {
    return (
      <div className={`card-shine relative overflow-hidden bg-[#0c0c11] ${className}`}>
        <img
          src={car.image}
          alt={`${car.make} ${car.name}`}
          width={800}
          height={600}
          referrerPolicy="no-referrer"
          loading={expanded ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={expanded ? 'high' : 'auto'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover contrast-[1.06] saturate-[1.1] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080b]/60 via-transparent to-transparent" />
      </div>
    );
  }

  if (car.silhouette) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <DetailedBlueprintFallback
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
