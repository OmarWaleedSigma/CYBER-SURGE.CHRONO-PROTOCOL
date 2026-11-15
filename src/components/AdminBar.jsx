import React from 'react';

export default function AdminBar({
  onAddCoins,
  onAddGems,
  onUnlockAllShips,
  onSetBossKills,
  onToggleGodMode,
  godModeActive,
  onNukeEnemies,
  onSkipWave,
  onLogout,
  inGame
}) {
  return (
    <div className="admin-actions-bar">
      <div className="admin-bar-header">
        <div className="admin-bar-tag">
          <span className="admin-pulse-dot"></span>
          <strong>⚡ ADMIN COMMAND SUITE:</strong>
          <span className="admin-bar-desc">
            Direct root override active. Use the tools below to modify resources, unlock ships, or bypass combat.
          </span>
        </div>
        <button className="admin-bar-logout-btn" onClick={onLogout} title="Logout and purge all admin modifications">
          LOGOUT (PURGE PROGRESS)
        </button>
      </div>

      <div className="admin-bar-buttons">
        <button
          className="admin-bar-btn"
          onClick={() => onAddCoins(1000)}
          title="Inject 1,000 coins into session vault"
        >
          🪙 +1,000 COINS
        </button>

        <button
          className="admin-bar-btn"
          onClick={() => onAddGems(250)}
          title="Inject 250 gems into session vault"
        >
          💎 +250 GEMS
        </button>

        <button
          className="admin-bar-btn max-btn"
          onClick={() => {
            onAddCoins(999999);
            onAddGems(99999);
          }}
          title="Max out coins and gems immediately"
        >
          👑 UNLIMITED VAULT
        </button>

        <button
          className="admin-bar-btn unlock-btn"
          onClick={onUnlockAllShips}
          title="Instantly unlock all 32+ combat platforms"
        >
          🚀 UNLOCK ALL SHIPS
        </button>

        <button
          className="admin-bar-btn"
          onClick={() => onSetBossKills(20)}
          title="Set career boss defeats to 20"
        >
          👁️ SET 20 TITAN KILLS
        </button>

        {inGame && (
          <>
            <button
              className={`admin-bar-btn ${godModeActive ? 'active-god' : ''}`}
              onClick={onToggleGodMode}
              title="Toggle complete player invulnerability"
            >
              🛡️ {godModeActive ? 'GOD MODE: [ON]' : 'GOD MODE: [OFF]'}
            </button>

            <button
              className="admin-bar-btn danger-btn"
              onClick={onNukeEnemies}
              title="Annihilate all hostile drones & bosses on screen"
            >
              💥 NUKE ALL ENEMIES
            </button>

            <button
              className="admin-bar-btn"
              onClick={onSkipWave}
              title="Instantly clear current wave"
            >
              ⏩ SKIP WAVE
            </button>
          </>
        )}
      </div>
    </div>
  );
}
