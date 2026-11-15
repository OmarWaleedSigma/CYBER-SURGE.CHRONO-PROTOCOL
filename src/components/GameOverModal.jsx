import React from 'react';

export default function GameOverModal({
  score,
  wave,
  timeElapsed,
  onReboot,
  onChangeChassis,
  coins,
  gems,
  enemiesPurged,
  coinsCollected,
  gemsCollected
}) {
  const mins = Math.floor((timeElapsed || 0) / 60);
  const secs = Math.floor((timeElapsed || 0) % 60).toString().padStart(2, '0');

  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ color: '#ff0055', filter: 'drop-shadow(0 0 25px rgba(255, 0, 85, 0.7))' }}>
        SYSTEM CORRUPTED
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 12 }}>
        Final Score: <strong style={{ color: '#00f0ff' }}>{score}</strong> | Highest Wave:{' '}
        <strong style={{ color: '#ff007f' }}>{wave}</strong> | Combat Time:{' '}
        <strong>{mins}:{secs}</strong>
      </div>

      {/* Detailed End-of-Run Mission Summary */}
      <div className="run-summary-box">
        <div className="run-stat-item">
          <span className="run-stat-label">👾 ENEMIES PURGED</span>
          <span className="run-stat-val" style={{ color: '#ff0055' }}>{enemiesPurged || 0}</span>
        </div>
        <div className="run-stat-item">
          <span className="run-stat-label">🪙 COINS COLLECTED</span>
          <span className="run-stat-val" style={{ color: '#ffe600' }}>+{coinsCollected || 0}</span>
        </div>
        <div className="run-stat-item">
          <span className="run-stat-label">💎 GEMS RECOVERED</span>
          <span className="run-stat-val" style={{ color: '#00f0ff' }}>+{gemsCollected || 0}</span>
        </div>
      </div>

      <div className="modal-currency-pill" style={{ marginBottom: 20 }}>
        <span>🪙 VAULT BALANCE: <strong style={{ color: '#ffe600' }}>{coins}</strong></span>
        <span style={{ margin: '0 12px' }}>•</span>
        <span>💎 VAULT GEMS: <strong style={{ color: '#00f0ff' }}>{gems}</strong></span>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <button
          className="btn-cyber"
          style={{ background: 'linear-gradient(90deg, #ff0055, #ff7700)', boxShadow: '0 0 25px rgba(255,0,85,0.6)' }}
          onPointerDown={onReboot}
        >
          REBOOT RUN
        </button>
        <button
          className="btn-cyber"
          style={{ background: 'linear-gradient(90deg, #7000ff, #00f0ff)', boxShadow: '0 0 25px rgba(112,0,255,0.6)' }}
          onPointerDown={onChangeChassis}
        >
          CHANGE CHASSIS
        </button>
      </div>
    </div>
  );
}
