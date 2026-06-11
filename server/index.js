const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/api/status', (req, res) => {
  res.json({ status: 'Jarvis online', timestamp: new Date() });
});

// Voice processing endpoint
app.post('/api/voice/process', (req, res) => {
  const { text } = req.body;
  
  // Mock response - replace with actual AI integration
  const response = processVoiceCommand(text);
  res.json({ response, timestamp: new Date() });
});

// Command processing
function processVoiceCommand(text) {
  const command = text.toLowerCase();
  
  if (command.includes('hello')) {
    return 'Good day. How may I assist you?';
  } else if (command.includes('time')) {
    return `The current time is ${new Date().toLocaleTimeString()}`;
  } else if (command.includes('date')) {
    return `Today is ${new Date().toLocaleDateString()}`;
  } else if (command.includes('status')) {
    return 'All systems nominal. Ready for commands.';
  }
  
  return 'Command not recognized. Please try again.';
}

app.listen(PORT, () => {
  console.log(`🤖 Jarvis server running on http://localhost:${PORT}`);
});
