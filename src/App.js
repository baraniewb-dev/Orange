import React, { useState, useRef } from 'react';
import Jarvis from './components/Jarvis';
import VoiceInput from './components/VoiceInput';
import CommandLog from './components/CommandLog';
import './App.css';

function App() {
  const [isListening, setIsListening] = useState(false);
  const [commands, setCommands] = useState([]);
  const [response, setResponse] = useState('');

  const handleVoiceCommand = async (transcript) => {
    const timestamp = new Date().toLocaleTimeString();
    setCommands([...commands, { text: transcript, timestamp, type: 'user' }]);
    
    try {
      const res = await fetch('http://localhost:5000/api/voice/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: transcript }),
      });
      
      const data = await res.json();
      setResponse(data.response);
      setCommands(prev => [...prev, { text: data.response, timestamp: new Date().toLocaleTimeString(), type: 'jarvis' }]);
    } catch (error) {
      console.error('Error:', error);
      setResponse('Connection error. Server may be offline.');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <Jarvis isListening={isListening} response={response} />
        <VoiceInput onCommand={handleVoiceCommand} onListeningChange={setIsListening} />
        <CommandLog commands={commands} />
      </div>
    </div>
  );
}

export default App;
