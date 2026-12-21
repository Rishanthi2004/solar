import React from 'react';

interface BrandLogoProps {
  className?: string;
  /** Places the mark on a clean white circular disc for strong legibility over dark backgrounds. */
  withDisc?: boolean;
}

/**
 * Recreates the Masimagam Solar & Battery circular emblem:
 * swirling teal waves on the left, radiating blue solar-panel segments on the right,
 * warm amber sun behind a bold navy-outlined diagonal lightning bolt.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-10 w-10',
  withDisc = false,
}) => {
  // 9 radiating solar-panel wedges spanning clockwise from top (-100 deg) to bottom (+102 deg)
  const wedgeAngles = [-98, -73, -48, -23, 2, 27, 52, 77, 100];
  const cx = 64;
  const cy = 64;
  const rInner = 33;
  const rMid = 43.5;
  const rOuter = 54;
  const halfSpan = 8.8; // degrees on each side of wedge center

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (r: number, deg: number) => {
    const rad = toRad(deg);
    return `${(cx + r * Math.cos(rad)).toFixed(2)} ${(cy + r * Math.sin(rad)).toFixed(2)}`;
  };

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {withDisc && <circle cx="64" cy="64" r="62" fill="#FFFFFF" />}

      {/* Left-side swirling teal energy waves */}
      <g>
        {/* Outer teal ribbon */}
        <path
          d="M52 14C29 19 14 40 14 64C14 89 31 109 55 113C43 106 34 94 31 79C27 59 35 37 52 24V14Z"
          fill="#2AA89B"
        />
        {/* Middle teal wave */}
        <path
          d="M52 28C37 36 28 53 31 71C34 88 45 101 60 107C49 99 42 86 41 72C40 57 46 44 57 35L52 28Z"
          fill="#42BEB0"
        />
        {/* Inner lower curl */}
        <path
          d="M20 79C24 96 37 110 55 115C44 107 37 97 33 85C29 73 29 63 32 54C24 60 19 69 20 79Z"
          fill="#219388"
        />
        {/* White wave dividers for crisp card fidelity */}
        <path
          d="M52 22C34 32 23 50 24 71C25 89 35 104 51 112"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M56 32C42 41 35 56 37 73C38 87 46 99 58 106"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Right-side radiating solar-panel arc */}
      <g>
        {wedgeAngles.map((angle, idx) => {
          const a1 = angle - halfSpan;
          const a2 = angle + halfSpan;
          const aMid = angle;
          return (
            <g key={angle}>
              <path
                d={`M ${pt(rInner, a1)} L ${pt(rOuter, a1)} A ${rOuter} ${rOuter} 0 0 1 ${pt(rOuter, a2)} L ${pt(rInner, a2)} A ${rInner} ${rInner} 0 0 0 ${pt(rInner, a1)} Z`}
                fill={idx % 2 === 0 ? '#2D5E9B' : '#254E84'}
              />
              {/* Solar cell grid cross-lines */}
              <path
                d={`M ${pt(rMid, a1)} A ${rMid} ${rMid} 0 0 1 ${pt(rMid, a2)}`}
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeOpacity="0.9"
              />
              <line
                x1={(cx + rInner * Math.cos(toRad(aMid))).toFixed(2)}
                y1={(cy + rInner * Math.sin(toRad(aMid))).toFixed(2)}
                x2={(cx + rOuter * Math.cos(toRad(aMid))).toFixed(2)}
                y2={(cy + rOuter * Math.sin(toRad(aMid))).toFixed(2)}
                stroke="#FFFFFF"
                strokeWidth="1.1"
                strokeOpacity="0.88"
              />
            </g>
          );
        })}
      </g>

      {/* Warm amber sun disc */}
      <circle cx="66" cy="64" r="24" fill="#F2B138" />
      <path
        d="M52 46C61 39 75 40 83 49C74 44 62 45 52 52Z"
        fill="#F8C85C"
        fillOpacity="0.7"
      />

      {/* Crisp white halo behind the bolt for unmistakable silhouette */}
      <path
        d="M21 51 L62 49 L56 26 L109 79 L68 81 L74 104 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinejoin="miter"
      />

      {/* Deep slate-navy lightning bolt outline */}
      <path
        d="M24 52 L63 50 L58 29 L106 78 L67 80 L72 101 Z"
        fill="#233E63"
        stroke="#233E63"
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />

      {/* Inner golden amber bolt core */}
      <path
        d="M35 56 L66 54 L63 40 L94 72 L64 74 L67 88 Z"
        fill="#F2AF2E"
      />
      {/* Highlight facet on bolt */}
      <path
        d="M35 56 L66 54 L63 40 L76 62 L58 63 Z"
        fill="#F9CA5A"
        fillOpacity="0.55"
      />
    </svg>
  );
};
