import React from 'react';

export default function PauseModal({ onResume, onSaveAndExit }) {
  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ fontSize: 44, color: '#00f0ff', marginBottom: 6 }}>
        SIMULATION PAUSED
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 28 }}>
        Rest your hands, agent. Chrono systems in quantum stasis.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 260 }}>
        <button
          className="btn-cyber"
          style={{ width: '100%' }}
          onPointerDown={onResume}
        >
          RESUME COMBAT (ESC)
        </button>

        <button
          className="btn-cyber"
          style={{
            width: '100%',
            background: 'linear-gradient(90deg, #7000ff, #00f0ff)',
            boxShadow: '0 0 25px rgba(112,0,255,0.6)'
          }}
          onPointerDown={onSaveAndExit}
        >
          SAVE & RETURN TO BASE
        </button>
      </div>
    </div>
  );
}
