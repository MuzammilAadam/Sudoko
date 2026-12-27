import { Zap, ArrowRight, Sparkles } from 'lucide-react';
import { getLevelTitle } from './LevelProgress';

/**
 * Small Professional Level-Up Modal
 *
 * Props:
 *  newLevel: number
 *  onClose: () => void
 */
export default function LevelUpModal({ newLevel = 2, onClose }) {
  const title = getLevelTitle(newLevel);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 10, 10, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 115,
        padding: '16px',
        animation: 'backdropFadeIn 0.25s ease-out forwards',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-up-modal-title"
    >
      <style>{`
        @keyframes backdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes levelUpPop {
          0% {
            transform: scale(0.85) translateY(24px);
            opacity: 0;
          }
          65% {
            transform: scale(1.05) translateY(-4px);
            opacity: 1;
          }
          100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
        @keyframes confettiFall {
          0% { transform: rotate(0deg) translateY(-20px); opacity: 1; }
          100% { transform: rotate(720deg) translateY(220px); opacity: 0; }
        }
      `}</style>

      <div
        className="neo-card"
        style={{
          background: 'white',
          border: '3.5px solid #0A0A0A',
          borderRadius: '16px',
          boxShadow: '8px 8px 0 #0A0A0A',
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          padding: '36px 24px 28px',
          position: 'relative',
          overflow: 'hidden',
          animation: 'levelUpPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
      >
        {/* Confetti particles */}
        {[
          { color: '#FFD60A', left: '12%', delay: '0s',    size: 10 },
          { color: '#FF3CAC', left: '28%', delay: '0.08s', size: 8  },
          { color: '#22C55E', left: '44%', delay: '0.04s', size: 12 },
          { color: '#2563EB', left: '60%', delay: '0.12s', size: 9  },
          { color: '#F97316', left: '76%', delay: '0.06s', size: 11 },
          { color: '#7C3AED', left: '88%', delay: '0.15s', size: 8  },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: 0,
            left: c.left,
            width: `${c.size}px`,
            height: `${c.size}px`,
            background: c.color,
            border: '1.5px solid #0A0A0A',
            borderRadius: '2px',
            animation: `confettiFall 1.2s ease-out ${c.delay} forwards`,
            transform: 'rotate(45deg)',
            pointerEvents: 'none',
            zIndex: 10,
          }} />
        ))}

        {/* Top Accent Stripe */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: '#FF3CAC',
            borderBottom: '2px solid #0A0A0A',
          }}
        />

        {/* Level Up Badge Icon */}
        <div
          className="anim-trophy"
          style={{
            width: '74px',
            height: '74px',
            borderRadius: '16px',
            border: '3px solid #0A0A0A',
            background: '#FFD60A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '4px 4px 0 #0A0A0A',
          }}
        >
          <Zap size={38} color="#0A0A0A" strokeWidth={2.5} />
        </div>

        {/* Tag */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: 900,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#FF3CAC',
            marginBottom: '6px',
          }}
        >
          <Sparkles size={14} color="#FF3CAC" />
          <span>RANK UPGRADE</span>
        </div>

        {/* Title */}
        <h2
          id="level-up-modal-title"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 900,
            fontSize: '1.8rem',
            color: '#0A0A0A',
            margin: '0 0 6px',
            lineHeight: 1.2,
          }}
        >
          LEVEL {newLevel}!
        </h2>

        {/* Body message */}
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '15px',
            color: '#4B5563',
            margin: '0 0 18px',
            fontWeight: 600,
          }}
        >
          You ranked up to <strong style={{ color: '#0A0A0A' }}>Level {newLevel}</strong>. Keep solving to reach the next tier!
        </p>

        {/* New Title Badge */}
        <div
          className="anim-bounce-in"
          style={{
            display: 'inline-block',
            padding: '8px 16px',
            border: '2.5px solid #0A0A0A',
            borderRadius: '10px',
            background: '#FFFBF0',
            fontSize: '13.5px',
            fontWeight: 800,
            color: '#0A0A0A',
            boxShadow: '3px 3px 0 #0A0A0A',
            marginBottom: '24px',
          }}
        >
          Title unlocked: <span style={{ color: '#FF3CAC', fontWeight: 900 }}>{title}</span>
        </div>

        {/* Continue button */}
        <button
          id="level-up-continue-btn"
          onClick={onClose}
          className="neo-btn-pop"
          style={{
            width: '100%',
            padding: '13px 18px',
            border: '3px solid #0A0A0A',
            borderRadius: '10px',
            background: '#FFD60A',
            color: '#0A0A0A',
            fontWeight: 900,
            fontSize: '15px',
            cursor: 'pointer',
            boxShadow: '4px 4px 0 #0A0A0A',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontFamily: "'Space Grotesk', sans-serif",
            transition: 'transform 0.1s ease, box-shadow 0.1s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translate(-2px, -2px)';
            e.currentTarget.style.boxShadow = '6px 6px 0 #0A0A0A';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translate(0, 0)';
            e.currentTarget.style.boxShadow = '4px 4px 0 #0A0A0A';
          }}
        >
          <span>CONTINUE</span>
          <ArrowRight size={17} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
