# 🤖 Orange - Jarvis Voice Assistant

A dark sci-fi inspired voice assistant desktop application built with React, Node.js, and Electron.

## Features

✨ **Holographic UI** - Animated rings and glowing effects
🎤 **Voice Recognition** - Built-in speech-to-text
💬 **Natural Responses** - Backend AI processing
⚡ **Real-time Commands** - Instant command processing
🖥️ **Desktop App** - Cross-platform Electron wrapper

## Tech Stack

- **Frontend**: React 18 with CSS animations
- **Backend**: Node.js + Express
- **Desktop**: Electron
- **Build**: Electron Builder

## Installation

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..
```

## Development

### Option 1: Run both in one command
```bash
npm start
```

### Option 2: Run separately

Terminal 1 - Backend Server:
```bash
cd server
npm run dev
```

Terminal 2 - Frontend + Electron:
```bash
npm run electron-dev
```

## Building

```bash
npm run build
```

## Project Structure

```
Orange/
├── public/
│   ├── electron.js        # Electron main process
│   ├── preload.js         # Electron preload script
│   └── index.html         # React entry point
├── src/
│   ├── components/
│   │   ├── Jarvis.js      # Main holographic display
│   │   ├── VoiceInput.js  # Microphone input
│   │   └── CommandLog.js  # Command history
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   └── index.js
├── server/
│   ├── index.js           # Express server
│   └── package.json
└── package.json
```

## Commands

Try these voice commands:
- "Hello"
- "What time is it?"
- "What's today's date?"
- "Status"

## Future Enhancements

- [ ] Integration with AI APIs (OpenAI, Google Assistant)
- [ ] System control commands
- [ ] Smart home integration
- [ ] Custom voice profiles
- [ ] Advanced NLP
- [ ] Audio feedback synthesis

## License

MIT
