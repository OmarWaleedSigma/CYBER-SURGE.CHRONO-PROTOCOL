import React from 'react';

export default function LevelClearModal({ waveCompleted, score, onNextLevel, onSaveAndExit, coins, gems }) {
  const isBossAhead = (waveCompleted + 1) % 5 === 0;

  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ fontSize: 42, color: '#00ffaa', marginBottom: 6 }}>
        SECTOR SECURED
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 12 }}>
        WAVE {waveCompleted} CLEARED • CURRENT SCORE: <strong style={{ color: '#00f0ff' }}>{score}</strong>
      </div>

      <div className="modal-currency-pill" style={{ marginBottom: 20 }}>
        <span>🪙 VAULT COINS: <strong style={{ color: '#ffe600' }}>{coins}</strong></span>
        <span style={{ margin: '0 12px' }}>•</span>
        <span>💎 VAULT GEMS: <strong style={{ color: '#00f0ff' }}>{gems}</strong></span>
      </div>

      {isBossAhead && (
        <div style={{
          background: 'rgba(255, 0, 85, 0.2)',
          border: '1px solid #ff0055',
          borderRadius: 8,
          padding: '10px 20px',
          color: '#ff3377',
          fontFamily: 'Orbitron',
          fontSize: 13,
          letterSpacing: 2,
          marginBottom: 24,
          animation: 'pulseTitle 2s infinite alternate'
        }}>
          ⚠️ HIGH-ENERGY SIGNATURE: CYBER-TITAN BOSS IMMINENT!
        </div>
      )}

      <div style={{ display: 'flex', gap: 16 }}>
        <button
          className="btn-cyber"
          style={{ background: 'linear-gradient(90deg, #00ffaa, #00f0ff)' }}
          onPointerDown={onNextLevel}
        >
          ENGAGE WAVE {waveCompleted + 1}
        </button>

        <button
          className="btn-cyber"
          style={{
            background: 'linear-gradient(90deg, #7000ff, #ff007f)',
            boxShadow: '0 0 25px rgba(255, 0, 127, 0.5)'
          }}
          onPointerDown={onSaveAndExit}
        >
          SAVE & RETURN TO MENU
        </button>
      </div>
    </div>
  );
}
