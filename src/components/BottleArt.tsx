import { useId } from 'react';

type BottleArtProps = {
  name: string;
  labelPrefix1: string;
  labelPrefix2: string;
  liquidLight: string;
  liquid: string;
  liquidDeep: string;
  className?: string;
};

const BOTTLE_PATH =
  'M 100 52 L 160 52 L 158 66 L 156 68 L 156 182 C 156 204 166 218 188 232 C 207 245 216 262 216 284 L 216 612 C 216 634 202 646 180 648 L 80 648 C 58 646 44 634 44 612 L 44 284 C 44 262 53 245 72 232 C 94 218 104 204 104 182 L 104 68 L 102 66 Z';

export function BottleArt({
  name,
  labelPrefix1,
  labelPrefix2,
  liquidLight,
  liquid,
  liquidDeep,
  className,
}: BottleArtProps) {
  const uid = useId().replace(/:/g, '');
  const liquidId = `liquid-${uid}`;
  const paperId = `paper-${uid}`;
  const capId = `cap-${uid}`;
  const clipId = `clip-${uid}`;
  const glassId = `glass-${uid}`;
  const nameSize = name.length > 9 ? 13.5 : name.length > 7 ? 15 : 16.5;

  return (
    <svg
      viewBox="0 0 260 680"
      className={className}
      role="img"
      aria-label={`Ilustração da garrafa Celeiro Velho ${name}, 500 ml`}
    >
      <defs>
        <linearGradient id={liquidId} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={liquidLight} />
          <stop offset="36%" stopColor={liquid} />
          <stop offset="100%" stopColor={liquidDeep} />
        </linearGradient>
        <linearGradient id={paperId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF6E8" />
          <stop offset="55%" stopColor="#F4EAD3" />
          <stop offset="100%" stopColor="#E8D8B8" />
        </linearGradient>
        <linearGradient id={capId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#21160F" />
          <stop offset="28%" stopColor="#4B3526" />
          <stop offset="55%" stopColor="#2C1E15" />
          <stop offset="100%" stopColor="#1A110B" />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="16%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="86%" stopColor="#000000" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d={BOTTLE_PATH} />
        </clipPath>
      </defs>

      <ellipse cx="130" cy="655" rx="96" ry="13" fill="#120B06" opacity="0.3" />

      {/* Liquid body clipped inside glass */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="38" y="174" width="184" height="482" fill={`url(#${liquidId})`} opacity="0.92" />
        <ellipse cx="130" cy="175" rx="27" ry="4.5" fill={liquidLight} opacity="0.85" />
        {/* Soft amber light caustic */}
        <ellipse cx="92" cy="470" rx="26" ry="150" fill={liquidLight} opacity="0.2" />
        {/* Inner glass shadow */}
        <rect x="40" y="50" width="180" height="600" fill={`url(#${glassId})`} />
      </g>

      {/* Glass bottle outline */}
      <path
        d={BOTTLE_PATH}
        fill="none"
        stroke="#2B1A0F"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d={BOTTLE_PATH}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.42"
        strokeWidth="1"
        transform="translate(1.5 0) scale(0.988 1)"
        style={{ transformOrigin: '130px 340px' }}
      />

      {/* Specular glass highlights */}
      <path
        d="M 113 82 L 113 180 C 113 206 103 223 83 236 C 67 247 60 262 60 284"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.45"
      />
      <rect x="57" y="300" width="7" height="292" rx="3.5" fill="#FFFFFF" opacity="0.28" />
      <rect x="69" y="306" width="2.5" height="270" rx="1.25" fill="#FFFFFF" opacity="0.2" />
      <rect x="200" y="302" width="4" height="282" rx="2" fill="#FFFFFF" opacity="0.16" />
      <path
        d="M 54 620 C 66 639 194 639 206 620"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Capsule */}
      <rect x="99" y="23" width="62" height="43" rx="7" fill={`url(#${capId})`} />
      <ellipse cx="130" cy="25" rx="28" ry="4" fill="#4A3425" />
      <rect x="99" y="50" width="62" height="6" fill="#C99547" />
      <rect x="99" y="55" width="62" height="1.5" fill="#8C5E23" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line
          key={i}
          x1={105 + i * 5.5}
          y1="28"
          x2={105 + i * 5.5}
          y2="48"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
      ))}
      <rect x="104" y="67" width="52" height="4" rx="2" fill="#FFFFFF" opacity="0.3" />

      {/* Label */}
      <g fontFamily="'DM Sans', system-ui, sans-serif" textAnchor="middle">
        <rect x="63" y="322" width="136" height="254" rx="4" fill="#1E1208" opacity="0.16" />
        <rect x="62" y="318" width="136" height="254" rx="3" fill={`url(#${paperId})`} />
        <rect
          x="67"
          y="323"
          width="126"
          height="244"
          fill="none"
          stroke="#8C6B43"
          strokeWidth="0.9"
          opacity="0.85"
        />
        <rect
          x="70"
          y="326"
          width="120"
          height="238"
          fill="none"
          stroke="#B59668"
          strokeWidth="0.5"
        />

        <image href="/images/logo-ink.png" x="101" y="330" width="58" height="58" />

        <text x="130" y="396" fontSize="6.4" letterSpacing="0.6" fill="#3C2A1A" fontWeight="600">
          SÍTIO NOSSA SENHORA
        </text>
        <text x="130" y="406" fontSize="5.9" letterSpacing="0.8" fill="#5D442D" fontWeight="600">
          DO ROSÁRIO · PIACATU/SP
        </text>

        <line x1="80" y1="415" x2="114" y2="415" stroke="#A9824D" strokeWidth="0.8" />
        <line x1="146" y1="415" x2="180" y2="415" stroke="#A9824D" strokeWidth="0.8" />
        <rect x="127.5" y="412.5" width="5" height="5" fill="#B3823B" transform="rotate(45 130 415)" />

        <text
          x="130"
          y="430"
          fontFamily="'Fraunces', Georgia, serif"
          fontStyle="italic"
          fontSize="9"
          fill="#5B4028"
        >
          {labelPrefix1}
        </text>
        <text
          x="130"
          y="441"
          fontFamily="'Fraunces', Georgia, serif"
          fontStyle="italic"
          fontSize="9"
          fill="#5B4028"
        >
          {labelPrefix2}
        </text>

        <text
          x="130"
          y="466"
          fontFamily="'Fraunces', Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize={nameSize}
          fill="#23160D"
        >
          {name}
        </text>

        <line x1="84" y1="478" x2="176" y2="478" stroke="#C19B62" strokeWidth="0.8" />
        <text x="130" y="492" fontSize="6.8" fill="#3E2B1B">
          Cachaça de Cana-de-açúcar
        </text>

        <text x="130" y="519" fontSize="5.5" letterSpacing="1.1" fontWeight="600" fill="#6D4E30">
          PRODUZIDO ARTESANALMENTE
        </text>
        <text x="130" y="534" fontSize="7.5" fill="#B07B33" letterSpacing="3">
          ✦ ✦ ✦
        </text>
        <text x="130" y="554" fontSize="10.5" fontWeight="700" letterSpacing="1.2" fill="#23160D">
          500 ml
        </text>
      </g>
    </svg>
  );
}
