import { Skull, RotateCcw } from 'lucide-react';

/**
 * GameOverModal — fullscreen overlay shown when the player runs out of chances.
 * Props:
 *  mistakes    - number
 *  timerSeconds - number
 *  onNewGame   - () => void
 */
export default function GameOverModal({ mistakes = 3, timerSeconds = 0, onNewGame }) {
  const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const ss = String(timerSeconds % 60).padStart(2, '0');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10,10,10,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: '16px',
        animation: 'backdropFadeIn 0.25s ease forwards',
      }}
    >
      <style>{`
        @keyframes backdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalDropShake {
          0% { transform: translateY(-50px) scale(0.9); opacity: 0; }
          60% { transform: translateY(8px) scale(1.02); opacity: 1; }
          75% { transform: translateY(-4px); }
          90% { transform: translateY(2px); }
          100% { transform: translateY(0) scale(1); }
        }
      `}</style>

      <div
        className="neo-card"
        style={{
          background: 'white',
          padding: '40px 32px',
          maxWidth: '420px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: '4px solid #0A0A0A',
          boxShadow: '10px 10px 0 #0A0A0A',
          animation: 'modalDropShake 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
      >
        {/* Decorative corner doodle marks */}
        <div
          className="anim-float"
          style={{
            position: 'absolute',
            top: '12px',
            right: '16px',
            fontSize: '18px',
            fontWeight: 900,
            color: '#EF4444',
            transform: 'rotate(15deg)',
            userSelect: 'none',
          }}
        >
          ✕
        </div>
        <div
          className="anim-float-slow"
          style={{
            position: 'absolute',
            top: '20px',
            left: '18px',
            fontSize: '16px',
            fontWeight: 900,
            color: '#F97316',
            transform: 'rotate(-20deg)',
            userSelect: 'none',
          }}
        >
          ✕
        </div>

        {/* Skull Icon */}
        <div
          className="animate-shake"
          style={{
            width: '80px',
            height: '80px',
            border: '4px solid #0A0A0A',
            borderRadius: '50%',
            background: '#EF4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '5px 5px 0 #0A0A0A',
          }}
        >
          <Skull size={40} color="white" />
        </div>

        <h2
          style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 900,
            fontSize: '2.2rem',
            marginBottom: '8px',
            color: '#EF4444',
            letterSpacing: '-1px',
          }}
        >
          GAME OVER
        </h2>

        <p style={{ color: '#6B7280', marginBottom: '24px', fontWeight: 600 }}>
          You made <strong style={{ color: '#0A0A0A' }}>{mistakes} mistake{mistakes !== 1 ? 's' : ''}</strong> and ran out of chances.
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            marginBottom: '28px',
          }}
        >
          <div
            className="anim-fade-up anim-delay-1"
            style={{
              border: '3px solid #0A0A0A',
              borderRadius: '10px',
              padding: '12px 20px',
              boxShadow: '4px 4px 0 #0A0A0A',
              background: '#FEE2E2',
              flex: 1,
            }}
          >
            <p style={{ fontSize: '11px', fontWeight: 800, color: '#991B1B', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 4px 0' }}>Mistakes</p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontWeight: 900, fontSize: '1.5rem', color: '#EF4444', margin: 0 }}>{mistakes}/3</p>
          </div>
          <div
            className="anim-fade-up anim-delay-2"
            style={{
              border: '3px solid #0A0A0A',
              borderRadius: '10px',
              padding: '12px 20px',
              boxShadow: '4px 4px 0 #0A0A0A',
              background: '#FFFBF0',
              flex: 1,
            }}
          >
            <p style={{ fontSize: '11px', fontWeight: 800, color: '#4B5563', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 4px 0' }}>Time</p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontWeight: 900, fontSize: '1.5rem', color: '#0A0A0A', margin: 0 }}>{mm}:{ss}</p>
          </div>
        </div>

        <button
          onClick={onNewGame}
          className="neo-btn-pop"
          style={{
            width: '100%',
            padding: '14px',
            border: '3px solid #0A0A0A',
            borderRadius: '12px',
            fontWeight: 900,
            fontSize: '16px',
            cursor: 'pointer',
            background: '#FF3CAC',
            color: 'white',
            boxShadow: '5px 5px 0 #0A0A0A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.1s',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translate(-2px,-2px)';
            e.currentTarget.style.boxShadow = '7px 7px 0 #0A0A0A';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translate(0,0)';
            e.currentTarget.style.boxShadow = '5px 5px 0 #0A0A0A';
          }}
        >
          <RotateCcw size={18} strokeWidth={2.5} />
          <span>TRY AGAIN</span>
        </button>
      </div>
    </div>
  );
}
