import { useEffect, useRef, useState } from 'react';
import { Heart, HeartCrack } from 'lucide-react';

export default function ChancesDisplay({ remaining = 3, total = 3 }) {
  const prevRemainingRef = useRef(remaining);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (remaining < prevRemainingRef.current) {
      setShaking(true);
      const timer = setTimeout(() => setShaking(false), 500);
      prevRemainingRef.current = remaining;
      return () => clearTimeout(timer);
    }
    prevRemainingRef.current = remaining;
  }, [remaining]);

  const isCritical = remaining === 1;

  return (
    <div
      className={shaking ? 'animate-shake' : ''}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 8px',
        borderRadius: '8px',
        background: isCritical ? 'rgba(239, 68, 68, 0.15)' : 'transparent',
        border: isCritical ? '2px dashed #EF4444' : '2px solid transparent',
        transition: 'all 0.2s ease',
      }}
      title={`Remaining chances: ${remaining} of ${total}`}
    >
      {Array.from({ length: total }).map((_, i) => {
        const alive = i < remaining;
        const isLastLife = alive && isCritical;

        return alive ? (
          <div
            key={i}
            className={isLastLife ? 'animate-pulse' : 'anim-bounce-in'}
            style={{
              display: 'inline-flex',
              transform: isLastLife ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.2s ease',
            }}
          >
            <Heart
              size={22}
              fill="#FF3CAC"
              color="#FF3CAC"
              style={{
                filter: 'drop-shadow(1px 1px 0 #0A0A0A)',
                animation: isLastLife ? 'wiggle 0.8s ease-in-out infinite' : 'none',
              }}
            />
          </div>
        ) : (
          <div key={i} className="anim-pop" style={{ display: 'inline-flex' }}>
            <HeartCrack
              size={22}
              fill="#E5E7EB"
              color="#9CA3AF"
            />
          </div>
        );
      })}
    </div>
  );
}
