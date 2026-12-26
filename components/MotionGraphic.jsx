"use client";

export default function MotionGraphic({ className = "" }) {
  return (
    <div className={`motion-graphic ${className}`} aria-hidden="true">
      <div className="mg-glow mg-glow-a" />
      <div className="mg-glow mg-glow-b" />
      <svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" role="presentation">
        <defs>
          <linearGradient id="mgA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="mgB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id="mgCore" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#2dd4bf" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <filter id="mgSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="mgBlur">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* outer orbit */}
        <g className="mg-rotate-slow">
          <ellipse cx="260" cy="260" rx="210" ry="120" fill="none" stroke="url(#mgB)" strokeWidth="1.2" opacity="0.55" />
          <ellipse cx="260" cy="260" rx="210" ry="120" fill="none" stroke="#5eead4" strokeWidth="1" strokeDasharray="8 18" opacity="0.35" />
          <circle cx="470" cy="260" r="6" fill="#5eead4" filter="url(#mgSoftGlow)" />
        </g>

        <g className="mg-rotate-mid">
          <ellipse cx="260" cy="260" rx="165" ry="165" fill="none" stroke="url(#mgA)" strokeWidth="1.1" strokeDasharray="2 12" opacity="0.35" />
          <ellipse cx="260" cy="260" rx="165" ry="92" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.35" />
          <circle cx="260" cy="95" r="5" fill="#60a5fa" filter="url(#mgSoftGlow)" />
          <circle cx="425" cy="260" r="4" fill="#2dd4bf" filter="url(#mgSoftGlow)" />
        </g>

        <g className="mg-rotate-rev">
          <circle cx="260" cy="260" r="136" fill="none" stroke="rgba(94,234,212,0.35)" strokeWidth="1.2" />
          <path d="M260 124 A136 136 0 0 1 396 260" fill="none" stroke="url(#mgA)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M124 260 A136 136 0 0 1 260 396" fill="none" stroke="url(#mgA)" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <circle cx="396" cy="260" r="5" fill="#67e8f9" />
        </g>

        {/* core */}
        <circle cx="260" cy="260" r="118" fill="url(#mgCore)" opacity="0.35" />
        <g className="mg-float">
          <path d="M260 168 L340 214 L340 306 L260 352 L180 306 L180 214 Z" fill="rgba(15,23,42,0.45)" stroke="url(#mgA)" strokeWidth="1.6" />
          <path d="M260 168 L260 260 L340 214" fill="none" stroke="rgba(94,234,212,0.22)" strokeWidth="1" />
          <path d="M260 260 L340 306" fill="none" stroke="rgba(94,234,212,0.22)" strokeWidth="1" />
          <path d="M260 260 L180 214" fill="none" stroke="rgba(94,234,212,0.22)" strokeWidth="1" />
          <path d="M260 260 L260 352" fill="none" stroke="rgba(94,234,212,0.22)" strokeWidth="1" />
          <path d="M260 196 L314 227 L314 289 L260 320 L206 289 L206 227 Z" fill="rgba(45,212,191,0.08)" stroke="#67e8f9" strokeWidth="1" opacity="0.95" />
          <circle cx="260" cy="260" r="34" fill="rgba(2,6,23,0.72)" stroke="url(#mgA)" strokeWidth="1.4" />
          <circle cx="260" cy="260" r="24" fill="none" stroke="#5eead4" strokeWidth="1" opacity="0.45" className="mg-pulse-ring" />
          <circle cx="260" cy="260" r="8" fill="#5eead4" filter="url(#mgSoftGlow)" className="mg-core-pulse" />
        </g>

        {/* connection lines */}
        <g className="mg-lines">
          <line x1="260" y1="168" x2="260" y2="124" stroke="#5eead4" strokeWidth="1" opacity="0.55" />
          <line x1="340" y1="214" x2="396" y2="182" stroke="#60a5fa" strokeWidth="1" opacity="0.45" />
          <line x1="340" y1="306" x2="392" y2="338" stroke="#60a5fa" strokeWidth="1" opacity="0.45" />
          <line x1="180" y1="306" x2="128" y2="338" stroke="#2dd4bf" strokeWidth="1" opacity="0.45" />
          <line x1="180" y1="214" x2="124" y2="182" stroke="#2dd4bf" strokeWidth="1" opacity="0.45" />
          <circle cx="260" cy="124" r="3.5" fill="#5eead4" />
          <circle cx="396" cy="182" r="3.5" fill="#60a5fa" />
          <circle cx="392" cy="338" r="3.5" fill="#60a5fa" />
          <circle cx="128" cy="338" r="3.5" fill="#2dd4bf" />
          <circle cx="124" cy="182" r="3.5" fill="#2dd4bf" />
        </g>

        {/* floating cards */}
        <g className="mg-card mg-card-a">
          <rect x="58" y="96" width="112" height="54" rx="14" fill="rgba(15,23,42,0.72)" stroke="rgba(94,234,212,0.28)" />
          <circle cx="82" cy="123" r="10" fill="rgba(45,212,191,0.18)" stroke="#5eead4" />
          <path d="M78 123l3 3 6-7" fill="none" stroke="#5eead4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="100" y="112" width="52" height="5" rx="2.5" fill="rgba(148,163,184,0.55)" />
          <rect x="100" y="124" width="36" height="5" rx="2.5" fill="rgba(94,234,212,0.45)" />
        </g>

        <g className="mg-card mg-card-b">
          <rect x="350" y="364" width="120" height="58" rx="14" fill="rgba(15,23,42,0.72)" stroke="rgba(96,165,250,0.28)" />
          <path d="M372 400 L382 388 L392 395 L404 378 L418 384 L432 368" fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="432" cy="368" r="3" fill="#67e8f9" />
          <rect x="372" y="406" width="54" height="4.5" rx="2.2" fill="rgba(148,163,184,0.45)" />
        </g>

        <g className="mg-card mg-card-c">
          <rect x="352" y="72" width="96" height="44" rx="12" fill="rgba(15,23,42,0.68)" stroke="rgba(94,234,212,0.24)" />
          <text x="370" y="99" fill="#cbd5e1" fontSize="11" fontFamily="Inter, Arial, sans-serif">99.9% uptime</text>
        </g>

        {/* scanning ring */}
        <circle cx="260" cy="260" r="176" fill="none" stroke="rgba(96,165,250,0.12)" strokeWidth="18" />
        <path className="mg-scan" d="M260 84 A176 176 0 0 1 436 260" fill="none" stroke="url(#mgA)" strokeWidth="3" strokeLinecap="round" filter="url(#mgSoftGlow)" />
      </svg>
      <div className="motion-graphic-badge">
        <span className="motion-graphic-dot"></span>
        Smart digital solutions
      </div>
    </div>
  );
}
