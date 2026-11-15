import React from 'react';

export default function LevelClearModal({
  waveCompleted,
  score,
  onNextLevel,
  onSaveAndExit,
  coins,
  gems,
  enemiesPurged,
  coinsCollected,
  gemsCollected
}) {
  const isBossAhead = (waveCompleted + 1) % 5 === 0;

  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ fontSize: 42, color: '#00ffaa', marginBottom: 6 }}>
        SECTOR SECURED
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 12 }}>
        WAVE {waveCompleted} CLEARED • CURRENT SCORE: <strong style={{ color: '#00f0ff' }}>{score}</strong>
      </div>

      {/* Sector Performance Debrief */}
      <div className="run-summary-box" style={{ borderColor: 'rgba(0, 255, 170, 0.4)' }}>
        <div className="run-stat-item">
          <span className="run-stat-label">👾 ENEMIES PURGED</span>
          <span className="run-stat-val" style={{ color: '#00ffaa' }}>{enemiesPurged || 0}</span>
        </div>
        <div className="run-stat-item">
          <span className="run-stat-label">🪙 MISSION COINS</span>
          <span className="run-stat-val" style={{ color: '#ffe600' }}>+{coinsCollected || 0}</span>
        </div>
        <div className="run-stat-item">
          <span className="run-stat-label">💎 MISSION GEMS</span>
          <span className="run-stat-val" style={{ color: '#00f0ff' }}>+{gemsCollected || 0}</span>
        </div>
      </div>

      <div className="modal-currency-pill" style={{ marginBottom: 18 }}>
        <span>🪙 VAULT BALANCE: <strong style={{ color: '#ffe600' }}>{coins}</strong></span>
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
          marginBottom: 20,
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
