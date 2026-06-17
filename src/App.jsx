import React, { useState, useEffect, useRef } from 'react';
import { SignReader } from './components/SignReader';
import { useSpeech } from './hooks/useSpeech';
import { Volume2, VolumeX, Hand } from 'lucide-react';

function App() {
  const [currentSign, setCurrentSign] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const { speak } = useSpeech();
  
  // Ref to keep track of consecutive frames a sign is detected for debouncing
  const consecutiveFrames = useRef({ sign: null, count: 0 });
  const REQUIRED_FRAMES = 10; // sign must be stable for ~10 frames

  const handleSignDetected = (signName) => {
    if (!signName) {
      consecutiveFrames.current = { sign: null, count: 0 };
      setCurrentSign(null);
      return;
    }

    if (consecutiveFrames.current.sign === signName) {
      consecutiveFrames.current.count += 1;
      if (consecutiveFrames.current.count >= REQUIRED_FRAMES) {
        // Sign is stable
        setCurrentSign(signName);
        if (!isMuted) {
          // If the sign is thumbs up, maybe translate it or just speak "Thumbs up"
          const speakText = signName.length === 1 ? signName : signName;
          speak(speakText);
        }
      }
    } else {
      consecutiveFrames.current = { sign: signName, count: 1 };
    }
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="logo-container">
          <Hand className="logo-icon" size={32} />
          <h1>SignSpeak AI</h1>
        </div>
        <button 
          className="mute-btn" 
          onClick={() => setIsMuted(!isMuted)}
          title={isMuted ? "Unmute Speech" : "Mute Speech"}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </header>

      <main className="main-content">
        <div className="camera-section">
          <div className="camera-wrapper">
            <SignReader onSignDetected={handleSignDetected} />
            <div className="corner corner-tl"></div>
            <div className="corner corner-tr"></div>
            <div className="corner corner-bl"></div>
            <div className="corner corner-br"></div>
          </div>
        </div>

        <div className="info-section">
          <div className="prediction-box">
            <h2>Current Sign</h2>
            <div className="sign-display">
              {currentSign ? (
                <span className="sign-text active">{currentSign}</span>
              ) : (
                <span className="sign-text idle">Waiting...</span>
              )}
            </div>
            <p className="helper-text">
              Try signing <strong>A, B, C, I, L, V, Y</strong> or <strong>Thumbs Up</strong>!
            </p>
          </div>
        </div>
      </main>
      
      <div className="background-elements">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
    </div>
  );
}

export default App;
