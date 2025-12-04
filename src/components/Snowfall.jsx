import React, { useEffect, useState } from 'react';
import snowflake from '../assets/images/snowflake.png';

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSnowflakes(prev => {
        const newFlake = {
          id: Date.now(),
          left: Math.random() * window.innerWidth,
          size: 30 + Math.random() * 30, // 30px to 60px
          drift: (Math.random() - 0.5) * 50,
          top: -50 - Math.random() * 100 // start slightly above the screen randomly
        };
        const flakes = [...prev, newFlake];
        return flakes.length > 150 ? flakes.slice(-150) : flakes; // limit total flakes
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) translateX(0); opacity: 1; }
          100% { transform: translateY(100vh) translateX(var(--drift)); opacity: 0; }
        }
      `}</style>

      {snowflakes.map(flake => (
        <img
          key={flake.id}
          src={snowflake}
          alt="snowflake"
          style={{
            position: 'absolute',
            top: flake.top,
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animation: `fall 5s linear`,
            animationTimingFunction: 'linear',
            animationIterationCount: 1,
            '--drift': `${flake.drift}px`,
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  );
}
