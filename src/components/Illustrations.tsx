import { useId } from 'react';

export function InstagramIcon({
  size = 20,
  strokeWidth = 1.8,
  className,
}: {
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function RotatingSeal({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light' | 'amber';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const pathId = `seal-path-${uid}`;
  const logoSrc = variant === 'dark' ? '/images/logo-cream.png' : '/images/logo-ink.png';

  return (
    <div className={`rotating-seal seal-${variant} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -77,0 a 77,77 0 1,1 154,0 a 77,77 0 1,1 -154,0"
          />
        </defs>
        <g className="seal-rotor">
          <text className="seal-text">
            <textPath href={`#${pathId}`} startOffset="0%">
              CELEIRO VELHO • PIACATU-SP • PRODUÇÃO ARTESANAL •
            </textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="56" className="seal-inner-ring" />
        <circle cx="100" cy="100" r="49" className="seal-inner-ring dashed" />
        <image href={logoSrc} x="59" y="59" width="82" height="82" />
      </svg>
    </div>
  );
}

export function CaneLineArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 600" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 580 C126 430 118 260 136 40" />
        <path d="M190 590 C186 440 204 250 196 10" />
        <path d="M260 585 C252 460 276 310 282 90" />
        {[120, 200, 285, 370, 455].map((y, i) => (
          <g key={y}>
            <path d={`M${116 + i * 3} ${y} L${132 + i * 3} ${y - 4}`} />
            <path d={`M${184 + i * 2} ${y + 20} L${202 + i * 2} ${y + 16}`} />
          </g>
        ))}
        <path d="M132 110 C80 80 44 44 22 10 C68 26 110 58 133 96" />
        <path d="M128 210 C70 200 30 172 4 138 C58 146 104 168 128 196" />
        <path d="M126 330 C74 338 34 366 12 408 C62 392 104 368 125 348" />
        <path d="M196 90 C246 52 296 28 356 18 C312 52 252 86 197 114" />
        <path d="M198 205 C256 176 312 168 374 178 C318 198 256 214 198 226" />
        <path d="M200 322 C254 318 304 336 348 376 C290 366 242 350 200 340" />
        <path d="M280 180 C322 144 356 118 396 104 C366 142 328 172 278 204" />
        <path d="M275 288 C324 270 362 268 398 280 C354 296 316 304 272 306" />
      </g>
    </svg>
  );
}

export function BarrelLineArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M130 72 C95 170 95 330 130 428 L370 428 C405 330 405 170 370 72 Z" />
        <ellipse cx="250" cy="72" rx="120" ry="24" />
        <ellipse cx="250" cy="428" rx="120" ry="22" />
        {[108, 132, 160].map((y) => (
          <path
            key={y}
            d={`M${110 - (y - 108) * 0.35} ${y} C95 180 95 180 108 108`}
            opacity="0"
          />
        ))}
        <path d="M112 110 C100 132 100 148 104 162" />
        <path d="M105 112 C92 176 92 186 102 250" />
        <path d="M102 245 C92 305 96 352 112 392" />
        <path d="M388 112 C400 176 400 186 392 250" />
        <path d="M394 245 C404 305 400 352 384 392" />
        <path d="M186 76 C172 180 172 320 186 424" />
        <path d="M218 76 C212 180 212 320 218 424" />
        <path d="M250 76 L250 424" />
        <path d="M282 76 C288 180 288 320 282 424" />
        <path d="M314 76 C328 180 328 320 314 424" />
        <circle cx="250" cy="245" r="16" />
        <circle cx="250" cy="245" r="10" />
      </g>
    </svg>
  );
}

export function ProcessArt({ type }: { type: 'cane' | 'craft' | 'barrel' | 'bottle' }) {
  return (
    <svg viewBox="0 0 160 150" fill="none" className="process-art-svg" aria-hidden="true">
      <g
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === 'cane' && (
          <>
            <path d="M68 138 L74 24 M98 138 L94 16" />
            <path d="M65 55 L77 52 M67 84 L79 81 M66 114 L78 111 M88 46 L100 44 M88 78 L101 76 M88 110 L101 108" />
            <path d="M73 48 C50 34 36 20 26 8 C48 14 64 26 74 38" />
            <path d="M70 92 C46 86 28 74 16 58 C42 62 60 72 70 82" />
            <path d="M95 34 C114 18 128 12 144 10 C128 24 112 34 95 44" />
            <path d="M96 78 C118 68 132 68 146 72 C128 82 112 86 96 88" />
            <circle cx="132" cy="120" r="12" />
            <path d="M126 120 L138 120 M132 114 L132 126" />
          </>
        )}
        {type === 'craft' && (
          <>
            <path d="M42 64 L118 64 L124 126 C124 132 118 136 112 136 L48 136 C42 136 36 132 36 126 Z" />
            <ellipse cx="80" cy="64" rx="38" ry="9" />
            <ellipse cx="80" cy="64" rx="28" ry="5" strokeDasharray="3 4" />
            <path d="M58 48 C50 38 66 32 58 20" />
            <path d="M80 46 C72 36 88 30 80 18" />
            <path d="M102 48 C94 38 110 32 102 20" />
            <path d="M48 84 L118 84 M50 108 L120 108" opacity="0.45" />
            <path d="M80 96 C74 104 74 110 80 114 C86 110 86 104 80 96 Z" fill="currentColor" fillOpacity="0.15" />
          </>
        )}
        {type === 'barrel' && (
          <>
            <path d="M48 26 C34 62 34 96 48 130 L112 130 C126 96 126 62 112 26 Z" />
            <ellipse cx="80" cy="26" rx="32" ry="7" />
            <ellipse cx="80" cy="130" rx="32" ry="6" />
            <path d="M62 28 C54 62 54 96 62 128 M80 28 L80 128 M98 28 C106 62 106 96 98 128" />
            <path d="M40 46 L120 46 M36 76 L124 76 M39 106 L121 106" strokeWidth="3.5" />
            <circle cx="80" cy="91" r="4" />
          </>
        )}
        {type === 'bottle' && (
          <>
            <path d="M68 20 L92 20 L92 50 C92 58 96 64 106 70 C114 76 118 84 118 94 L118 130 C118 135 114 138 108 138 L52 138 C46 138 42 135 42 130 L42 94 C42 84 46 76 54 70 C64 64 68 58 68 50 Z" />
            <path d="M67 22 L93 22 L93 32 L67 32 Z" />
            <rect x="52" y="88" width="56" height="34" rx="2" />
            <path d="M58 98 L102 98 M64 106 L96 106" opacity="0.6" />
            <path d="M49 96 L49 126" strokeOpacity="0.5" />
            <path d="M126 52 C126 52 136 62 136 68 C136 74 132 78 126 78 C120 78 116 74 116 68 C116 62 126 52 126 52 Z" />
          </>
        )}
      </g>
    </svg>
  );
}
