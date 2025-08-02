import React, { useEffect } from 'react';
import Lottie from 'lottie-react';
import './Intro.css';
import health from '../animations/health.json';

function Intro({ onFinish }) {
  useEffect(() => {
       // ✅ Play welcome voice once
    const alreadySpoken = sessionStorage.getItem('welcomeSpoken');
    if (!alreadySpoken && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance("Welcome to Expo-Go Medical Technologies");
      utterance.rate = 1;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
      sessionStorage.setItem('welcomeSpoken', 'true');
    }
      // ✅ Handle click/keyboard exit
    const handleExit = (e) => {
      if (
        e.type === 'click' ||
        e.key === 'Enter' ||
        e.key === ' ' ||
        e.keyCode === 13 ||
        e.keyCode === 32
      ) {
        onFinish();
      }
    };

    window.addEventListener('click', handleExit);
    window.addEventListener('keydown', handleExit);
    return () => {
      window.removeEventListener('click', handleExit);
      window.removeEventListener('keydown', handleExit);
    };
  }, [onFinish]);

  return (
    <div className="intro-container">
      <div className="lottie-bg">
        <Lottie animationData={health} loop autoPlay />
      </div>

      <div className="word-line">
        <span className="word expo">Expo-Go</span>
        <span className="word medical">Medical</span>
        <span className="word technology">Technology</span>
      </div>

      <div className="enter-hint">Click or Press Enter / Space to Enter</div>
    </div>
  );
}

export default Intro;
