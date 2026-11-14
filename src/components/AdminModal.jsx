import React, { useState } from 'react';

export default function AdminModal({
  isOpen,
  onClose,
  isAdmin,
  onLogin,
  onLogout,
  onAddCoins,
  onAddGems,
  onUnlockAllShips,
  onSetBossKills,
  onToggleGodMode,
  godModeActive,
  onNukeEnemies,
  onSkipWave,
  inGame
}) {
  const [inputKey, setInputKey] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleKeySubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    const res = onLogin(inputKey.trim());
    if (res.success) {
      setSuccessMsg('ACCESS GRANTED: ADMIN PRIVILEGES UNLOCKED');
      setInputKey('');
    } else {
      setErrorMsg('ACCESS DENIED: INVALID SECURITY KEY');
    }
  };

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <div className="admin-title">⚡ CYBER-CORE ADMIN CONSOLE</div>
          <button className="admin-close-btn" onClick={onClose}>✕</button>
        </div>

        {!isAdmin ? (
          // Login Form
          <form onSubmit={handleKeySubmit} className="admin-body">
            <div style={{ color: '#94a3b8', fontSize: 13, marginBottom: 12 }}>
              Enter security clearance key to activate high-level developer overrides & unlimited resources.
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 11, color: '#00f0ff', letterSpacing: 1, marginBottom: 6 }}>
                CLEARANCE MASTER KEY
              </label>
              <input
                type="password"
                className="admin-input"
                placeholder="Enter ADMIN_KEY..."
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                autoFocus
              />
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                Default security clearance: <code style={{ color: '#00ffaa' }}>ADMIN2088</code>
              </div>
            </div>

            {errorMsg && <div className="admin-msg error">{errorMsg}</div>}
            {successMsg && <div className="admin-msg success">{successMsg}</div>}

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button type="submit" className="btn-cyber admin-btn-action">
                AUTHENTICATE
              </button>
              <button type="button" className="btn-cyber admin-btn-secondary" onClick={onClose}>
                CANCEL
              </button>
            </div>
          </form>
        ) : (
          // Admin Dashboard & Controls
          <div className="admin-body">
            <div className="admin-status-strip">
              <span style={{ color: '#00ffaa' }}>● ONLINE: ROOT PRIVILEGES</span>
              <button className="admin-logout-btn" onClick={onLogout}>LOGOUT</button>
            </div>

            {successMsg && <div className="admin-msg success">{successMsg}</div>}

            {/* Currency Cheats */}
            <div className="admin-section">
              <div className="admin-section-title">RESOURCES & CURRENCIES</div>
              <div className="admin-btn-grid">
                <button
                  className="admin-tool-btn"
                  onClick={() => {
                    onAddCoins(1000);
                    setSuccessMsg('+1,000 COINS INJECTED');
                  }}
                >
                  🪙 +1,000 COINS
                </button>
                <button
                  className="admin-tool-btn"
                  onClick={() => {
                    onAddGems(250);
                    setSuccessMsg('+250 GEMS INJECTED');
                  }}
                >
                  💎 +250 GEMS
                </button>
                <button
                  className="admin-tool-btn highlight"
                  onClick={() => {
                    onAddCoins(999999);
                    onAddGems(99999);
                    setSuccessMsg('UNLIMITED VAULT: 999,999 COINS & 99,999 GEMS!');
                  }}
                >
                  👑 UNLIMITED VAULT (MAX)
                </button>
                <button
                  className="admin-tool-btn"
                  onClick={() => {
                    onUnlockAllShips();
                    setSuccessMsg('ALL 32+ COMBAT CHASSIS UNLOCKED');
                  }}
                >
                  🚀 UNLOCK ALL SHIPS
                </button>
              </div>
            </div>

            {/* Career / Titan Defeats */}
            <div className="admin-section">
              <div className="admin-section-title">CAREER PROGRESSION</div>
              <div className="admin-btn-grid">
                <button
                  className="admin-tool-btn"
                  onClick={() => {
                    onSetBossKills(5);
                    setSuccessMsg('CAREER TITAN KILLS SET TO 5');
                  }}
                >
                  🏆 SET 5 TITAN KILLS
                </button>
                <button
                  className="admin-tool-btn"
                  onClick={() => {
                    onSetBossKills(20);
                    setSuccessMsg('CAREER TITAN KILLS SET TO 20 (MAX UNLOCKS)');
                  }}
                >
                  👁️ SET 20 TITAN KILLS (MAX)
                </button>
              </div>
            </div>

            {/* Live Combat Overrides (only active if in game) */}
            {inGame && (
              <div className="admin-section">
                <div className="admin-section-title">TACTICAL IN-GAME OVERRIDES</div>
                <div className="admin-btn-grid">
                  <button
                    className={`admin-tool-btn ${godModeActive ? 'active-god' : ''}`}
                    onClick={() => {
                      const active = onToggleGodMode();
                      setSuccessMsg(active ? 'GOD MODE ACTIVATED: INVULNERABLE' : 'GOD MODE DEACTIVATED');
                    }}
                  >
                    🛡️ {godModeActive ? 'GOD MODE: [ON]' : 'GOD MODE: [OFF]'}
                  </button>
                  <button
                    className="admin-tool-btn danger"
                    onClick={() => {
                      onNukeEnemies();
                      setSuccessMsg('TACTICAL NUKE DISPATCHED');
                    }}
                  >
                    💥 NUKE ALL ENEMIES
                  </button>
                  <button
                    className="admin-tool-btn"
                    onClick={() => {
                      onSkipWave();
                      setSuccessMsg('WAVE INSTANTLY COMPLETED');
                      onClose();
                    }}
                  >
                    ⏩ SKIP CURRENT WAVE
                  </button>
                </div>
              </div>
            )}

            <div style={{ marginTop: 14, textAlign: 'right' }}>
              <button className="btn-cyber admin-btn-secondary" onClick={onClose}>
                CLOSE CONSOLE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
