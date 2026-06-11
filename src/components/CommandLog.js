import React from 'react';
import './CommandLog.css';

const CommandLog = ({ commands }) => {
  return (
    <div className="command-log">
      <div className="log-header">COMMAND LOG</div>
      <div className="log-content">
        {commands.length === 0 ? (
          <div className="log-entry placeholder">Awaiting commands...</div>
        ) : (
          commands.map((cmd, index) => (
            <div key={index} className={`log-entry ${cmd.type}`}>
              <span className="timestamp">[{cmd.timestamp}]</span>
              <span className="sender">{cmd.type === 'user' ? 'USER' : 'JARVIS'}:</span>
              <span className="message">{cmd.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommandLog;
