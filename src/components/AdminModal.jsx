import React, { useState } from 'react';

export default function AdminModal({
  isOpen,
  onClose,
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
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <div className="admin-title">⚡ ADMIN COMMAND SUITE</div>
          <button className="admin-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="admin-body">
          <div className="admin-status-strip">
            <span style={{ color: '#00ffaa' }}>● ONLINE: ROOT OVERRIDE ACCESS</span>
            <button className="admin-logout-btn" onClick={onLogout} title="Logout and purge admin modifications">
              LOGOUT (PURGE)
            </button>
          </div>

          <div style={{ color: '#94a3b8', fontSize: 12, marginBottom: 14 }}>
            Direct administrative override controls. Modify resources, bypass progression barriers, or engage live combat overrides.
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

          {/* Live Combat Overrides (active if in game) */}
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
              CLOSE COMMAND SUITE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
