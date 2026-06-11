import React, { useState, useEffect } from 'react';
import './VoiceInput.css';

const VoiceInput = ({ onCommand, onListeningChange }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = React.useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.language = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        onListeningChange(true);
      };

      recognitionRef.current.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setTranscript(transcript);
            onCommand(transcript);
          } else {
            interim += transcript;
          }
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        onListeningChange(false);
      };
    }
  }, [onCommand, onListeningChange]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      recognitionRef.current?.start();
    }
  };

  return (
    <div className="voice-input">
      <button
        className={`mic-button ${isListening ? 'listening' : ''}`}
        onClick={toggleListening}
      >
        <span className="mic-icon">🎤</span>
        {isListening ? 'Listening...' : 'Tap to Speak'}
      </button>
      {transcript && <div className="transcript">{transcript}</div>}
    </div>
  );
};

export default VoiceInput;
