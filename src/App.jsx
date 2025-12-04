import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import ChristmasCard from './components/ChristmasCard';
import Countdown from './components/Countdown';
import ChristmasTree from './components/ChristmasTree';
import SnowballFight from './components/SnowballFight';
import MemeGenerator from './components/MemeGenerator';
import Snowfall from './components/Snowfall';
import background from './assets/images/background.jpg';
import christmasMusic from './assets/sounds/christmasmusic.mp3';
import './App.css';

function App() {
  const [activeFeature, setActiveFeature] = useState('countdown');
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const renderFeature = () => {
    switch (activeFeature) {
      case 'countdown':
        return <Countdown />;
      case 'card':
        return <ChristmasCard />;
      case 'meme':
        return <MemeGenerator />;
      case 'tree':
        return <ChristmasTree />;
      case 'snowball':
        return <SnowballFight />;
      default:
        return <Countdown />;
    }
  };

  // ✅ Add this useEffect to autoplay music on initial load
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // If the browser blocks autoplay with sound, set isPlaying to false
        setIsPlaying(false);
      });
    }
  }, []); // empty dependency array = runs only once on page load

  // Existing toggle effect
  useEffect(() => {
    if (audioRef.current) {
      isPlaying ? audioRef.current.play() : audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <div className="app-container">
      {/* Background music */}
      <audio ref={audioRef} src={christmasMusic} loop />

      {/* Toggle button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="music-toggle"
      >
        {isPlaying ? '🔊 Pause Music' : '🔇 Play Music'}
      </button>

      <h1 className="app-title">🎄 Christmas Fun Hub 🎄</h1>

      {/* Navbar */}
      <Navbar active={activeFeature} setActive={setActiveFeature} />

      {/* Scrollable content */}
      <div className="feature-container">
        {renderFeature()}
      </div>

      <Snowfall />
    </div>
  );
}

export default App;
