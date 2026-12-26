"use client";

export default function MotionGraphic({ className = "" }) {
  return (
    <div className={`motion-graphic ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" role="presentation">
        <defs>
          <linearGradient id="mgGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="mgGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
          </linearGradient>
          <filter id="mgGlow">
            <feGaussianBlur stdDeviation="6" result blur="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="mg-spin-slow">
          <circle cx="210" cy="210" r="150" fill="none" stroke="url(#mgGradB)" strokeWidth="1.2" strokeDasharray="10 14" opacity="0.7" />
          <circle cx="210" cy="210" r="118" fill="none" stroke="#5eead4" strokeWidth="1" strokeDasharray="2 10" opacity="0.35" />
        </g>

        <g className="mg-spin-rev">
          <path
            d="M210 70 C285 70 350 135 350 210 C350 285 285 350 210 350 C135 350 70 285 70 210 C70 145 125 90 190 75"
            fill="none"
            stroke="url(#mgGradA)"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <circle cx="190" cy="75" r="5" fill="#2dd4bf" filter="url(#mgGlow)" />
          <circle cx="350" cy="210" r="4" fill="#60a5fa" filter="url(#mgGlow)" />
        </g>

        <g className="mg-float">
          <path
            d="M210 120 L286 165 L286 255 L210 300 L134 255 L134 165 Z"
            fill="rgba(20,184,166,0.08)"
            stroke="url(#mgGradA)"
            strokeWidth="1.5"
          />
          <path
            d="M210 150 L258 178 L258 236 L210 264 L162 236 L162 178 Z"
            fill="rgba(59,130,246,0.08)"
            stroke="#67e8f9"
            strokeWidth="1"
            opacity="0.9"
          />
          <circle cx="210" cy="210" r="22" fill="rgba(15,23,42,0.65)" stroke="#2dd4bf" strokeWidth="1.2" />
          <circle cx="210" cy="210" r="6" fill="#5eead4" className="mg-pulse" />
        </g>

        <g className="mg-orbit">
          <circle cx="210" cy="60" r="7" fill="#2dd4bf" />
          <circle cx="210" cy="60" r="14" fill="none" stroke="#2dd4bf" strokeWidth="1" opacity="0.5" />
        </g>
        <g className="mg-orbit mg-orbit-b">
          <circle cx="340" cy="300" r="5" fill="#60a5fa" />
          <circle cx="340" cy="300" r="11" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.45" />
        </g>

        <g className="mg-lines" opacity="0.7">
          <line x1="210" y1="188" x2="210" y2="150" stroke="#5eead4" strokeWidth="1" />
          <line x1="232" y1="210" x2="258" y2="210" stroke="#60a5fa" strokeWidth="1" />
          <line x1="188" y1="210" x2="162" y2="210" stroke="#60a5fa" strokeWidth="1" />
          <line x1="210" y1="232" x2="210" y2="264" stroke="#5eead4" strokeWidth="1" />
        </g>
      </svg>
      <div className="motion-graphic-badge">
        <span className="motion-graphic-dot"></span>
        Motion-ready digital systems
      </div>
    </div>
  );
}
