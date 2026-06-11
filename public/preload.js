const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  sendVoiceCommand: (command) => ipcRenderer.send('voice-command', command),
  onVoiceResponse: (callback) => ipcRenderer.on('voice-response', callback),
});
