import React from 'react';

export default function Navbar({ active, setActive }) {
  const features = [
    { key: 'countdown', label: 'Countdown' },
    { key: 'card', label: 'Christmas Card' },
    { key: 'meme', label: 'Meme Generator' },
    { key: 'tree', label: 'Decorate the Tree' },
    { key: 'snowball', label: 'Snowball Fight' },
  ];

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '20px',
      }}
    >
      {features.map((feature) => (
        <button
          key={feature.key}
          onClick={() => setActive(feature.key)}
          style={{
            width: '150px',                // same width for all buttons
            padding: '10px 15px',
            cursor: 'pointer',
            borderRadius: '6px',
            border: 'none',
            fontWeight: 'bold',
            backgroundColor: active === feature.key ? '#ff4d4d' : 'rgba(255,255,255,0.8)', // readable bg
            color: active === feature.key ? '#fff' : '#000',
            textAlign: 'center',
            transition: '0.3s',
          }}
        >
          {feature.label}
        </button>
      ))}
    </nav>
  );
}
