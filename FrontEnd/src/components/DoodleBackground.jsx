import { useMemo } from 'react';

/* ─── Internal sub-components ─────────────────────────────────────────────── */

function HomeDoodles() {
  return (
    <>
      {/* 1. Top-left: Asterisk / 6-pointed star */}
      <svg
        className="anim-float"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        style={{
          position: 'absolute',
          top: '3%',
          left: '2%',
          transform: 'rotate(15deg)',
        }}
        aria-hidden="true"
      >
        {/* 6 lines at 60° intervals radiating from centre (30,30) */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 30 + 25 * Math.cos(rad);
          const y2 = 30 + 25 * Math.sin(rad);
          return (
            <line
              key={deg}
              x1="30"
              y1="30"
              x2={x2}
              y2={y2}
              stroke="#FFD60A"
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* 2. Top-right: Zigzag lightning bolt */}
      <svg
        className="anim-float-slow"
        width="50"
        height="70"
        viewBox="0 0 50 70"
        style={{
          position: 'absolute',
          top: '4%',
          right: '5%',
        }}
        aria-hidden="true"
      >
        <polyline
          points="30,2 14,32 26,32 10,68"
          stroke="#FF3CAC"
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* 3. Bottom-left: 3×3 dot grid */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '3%',
        }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 15}
              cy={6 + row * 15}
              r="3"
              fill="#0A0A0A"
            />
          ))
        )}
      </svg>

      {/* 4. Bottom-right: Wavy scribble (sine-wave path) */}
      <svg
        className="anim-float"
        width="120"
        height="40"
        viewBox="0 0 120 40"
        style={{
          position: 'absolute',
          bottom: '8%',
          right: '4%',
        }}
        aria-hidden="true"
      >
        <path
          d="M0,20 C15,5 30,35 45,20 C60,5 75,35 90,20 C105,5 120,35 135,20"
          stroke="#2563EB"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* 5. Mid-left (25% from top): Diamond / rotated square */}
      <svg
        className="anim-float-rotate"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        style={{
          position: 'absolute',
          top: '25%',
          left: '1.5%',
        }}
        aria-hidden="true"
      >
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          stroke="#22C55E"
          strokeWidth="3"
          fill="none"
          transform="rotate(45 20 20)"
        />
      </svg>

      {/* 6. Mid-right (60% from top): Spiral */}
      <svg
        className="anim-float-slow"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        style={{
          position: 'absolute',
          top: '60%',
          right: '2%',
        }}
        aria-hidden="true"
      >
        <path
          d="M30,30
             m0,-14 a14,14 0 1,1 -0.01,0
             m0,4 a10,10 0 1,1 -0.01,0
             m0,4 a6,6 0 1,1 -0.01,0"
          stroke="#F97316"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* 7. Center-top: Large faint atmospheric circle */}
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        style={{
          position: 'absolute',
          top: '-5%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 1,
        }}
        aria-hidden="true"
      >
        <circle
          cx="210"
          cy="210"
          r="200"
          stroke="rgba(255,60,172,0.1)"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {/* 8. Scattered tiny filled circles */}
      {[
        { top: '12%', left: '18%', color: '#FFD60A', r: 5 },
        { top: '45%', left: '8%',  color: '#FF3CAC', r: 4 },
        { top: '70%', left: '55%', color: '#22C55E', r: 5 },
        { top: '30%', right: '20%', color: '#FFD60A', r: 3 },
        { top: '80%', right: '30%', color: '#FF3CAC', r: 4 },
      ].map((dot, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: dot.top,
            left: dot.left,
            right: dot.right,
            width: dot.r * 2,
            height: dot.r * 2,
            borderRadius: '50%',
            background: dot.color,
          }}
          aria-hidden="true"
        />
      ))}

      {/* 9. Sparkle (4-pointed star) top-right area */}
      <svg
        className="anim-float-rotate"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        style={{
          position: 'absolute',
          top: '10%',
          right: '12%',
        }}
        aria-hidden="true"
      >
        {/* 4-pointed star via polygon */}
        <polygon
          points="15,1 18,12 29,15 18,18 15,29 12,18 1,15 12,12"
          fill="#FFD60A"
          stroke="#0A0A0A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* 10. Dashed circle outline, center-left */}
      <svg
        width="174"
        height="174"
        viewBox="0 0 174 174"
        style={{
          position: 'absolute',
          top: '35%',
          left: '5%',
          opacity: 0.15,
        }}
        aria-hidden="true"
      >
        <circle
          cx="87"
          cy="87"
          r="80"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeDasharray="6 4"
          fill="none"
        />
      </svg>
    </>
  );
}

function GameDoodles() {
  return (
    <>
      {/* 1. Top-right: 3×3 sudoku-style dot grid */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        style={{
          position: 'absolute',
          top: '2%',
          right: '2%',
          opacity: 0.4,
        }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 15}
              cy={6 + row * 15}
              r="3"
              fill="#FFD60A"
            />
          ))
        )}
      </svg>

      {/* 2. Bottom-left: Tiny asterisk */}
      <svg
        className="anim-float-slow"
        width="36"
        height="36"
        viewBox="0 0 36 36"
        style={{
          position: 'absolute',
          bottom: '4%',
          left: '3%',
          opacity: 0.3,
        }}
        aria-hidden="true"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 18 + 14 * Math.cos(rad);
          const y2 = 18 + 14 * Math.sin(rad);
          return (
            <line
              key={deg}
              x1="18"
              y1="18"
              x2={x2}
              y2={y2}
              stroke="#FF3CAC"
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* 3. Top-left: Dashed rounded square outline */}
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        style={{
          position: 'absolute',
          top: '1%',
          left: '1%',
          opacity: 0.1,
        }}
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="72"
          height="72"
          rx="12"
          ry="12"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeDasharray="6 4"
          fill="none"
        />
      </svg>
    </>
  );
}

function MinimalDoodles() {
  return (
    <>
      {/* 3 tiny scattered dots in brand colors */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '5%',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#FFD60A',
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: '6%',
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: '#FF3CAC',
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '45%',
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#22C55E',
        }}
        aria-hidden="true"
      />
    </>
  );
}

/* ─── Main export ──────────────────────────────────────────────────────────── */

export default function DoodleBackground({ variant = 'home', zIndex = 0 }) {
  const doodles = useMemo(() => {
    if (variant === 'home') return <HomeDoodles />;
    if (variant === 'game') return <GameDoodles />;
    return <MinimalDoodles />;
  }, [variant]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex,
      }}
    >
      {doodles}
    </div>
  );
}
