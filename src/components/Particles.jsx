import { useMemo } from 'react';

const COLORS = ['rgba(129,236,255,0.25)', 'rgba(69,254,201,0.18)', 'rgba(233,102,255,0.18)'];

export default function Particles() {
  const particles = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      key: i,
      size: Math.random() * 3 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      dx: (Math.random() - 0.5) * 300,
      dy: (Math.random() - 0.5) * 300,
      dur: Math.random() * 25 + 18,
      delay: Math.random() * -25,
    }));
  }, []);

  return (
    <>
      {particles.map(p => (
        <div
          key={p.key}
          className="particle"
          style={{
            width: p.size, height: p.size,
            left: `${p.left}%`, top: `${p.top}%`,
            background: p.color,
            '--dx': `${p.dx}px`, '--dy': `${p.dy}px`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}
