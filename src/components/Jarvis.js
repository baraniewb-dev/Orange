import React, { useEffect, useState } from 'react';
import './Jarvis.css';

const Jarvis = ({ isListening, response }) => {
  const [displayText, setDisplayText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (response && charIndex < response.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + response[charIndex]);
        setCharIndex(charIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [response, charIndex]);

  useEffect(() => {
    setDisplayText('');
    setCharIndex(0);
  }, [response]);

  return (
    <div className="jarvis-container">
      <div className={`core ${isListening ? 'listening' : ''}`}>
        <div className="ring ring-1"></div>
        <div className="ring ring-2"></div>
        <div className="ring ring-3"></div>
        <div className="center-sphere"></div>
      </div>
      
      <div className="display-panel">
        <div className="panel-header">JARVIS</div>
        <div className="response-text">{displayText}</div>
        {isListening && <div className="listening-indicator">● Listening...</div>}
      </div>
    </div>
  );
};

export default Jarvis;
