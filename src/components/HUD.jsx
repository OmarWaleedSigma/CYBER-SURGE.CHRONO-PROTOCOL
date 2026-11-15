import React from 'react';

export default function HUD({
  hp,
  maxHp,
  energy,
  maxEnergy,
  score,
  wave,
  combo,
  comboMult,
  level,
  exp,
  expToNext,
  isChronoWarping,
  coins,
  gems,
  godMode,
  isAdmin,
  onOpenAdminSuite
}) {
  const hpPct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  const energyPct = Math.max(0, Math.min(100, (energy / maxEnergy) * 100));

  return (
    <div id="ui-layer">
      <div className="hud-header">
        {/* Health & Energy */}
        <div className="hud-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="hud-title">VITAL INTEGRITY</div>
            <div style={{ fontSize: 11, fontWeight: 'bold', color: '#00ffaa', letterSpacing: 1 }}>
              {Math.ceil(hp)} / {maxHp}
            </div>
          </div>
          <div className="bar-wrap">
            <div className="bar-fill-hp" style={{ width: `${hpPct}%` }}></div>
          </div>
          <div style={{ height: 6 }}></div>
          <div className="hud-title">CHRONO-WARP DRIVE (SPACE)</div>
          <div className="bar-wrap" style={{ borderColor: '#00f0ff' }}>
            <div className="bar-fill-energy" style={{ width: `${energyPct}%` }}></div>
          </div>
        </div>

        {/* Score & Wave & Live Currencies */}
        <div className="hud-panel" style={{ textAlign: 'center' }}>
          <div className="hud-title">SCORE ARCHIVE</div>
          <div className="hud-value">{score.toString().padStart(6, '0')}</div>
          <div style={{ fontSize: 12, color: '#a0aec0', marginTop: 4 }}>
            WAVE <span style={{ color: '#ff007f', fontWeight: 'bold', fontSize: 14 }}>{wave}</span> /{' '}
            {wave % 5 === 0 ? (
              <span style={{ color: '#ff0055', fontWeight: 'bold' }}>BOSS INCOMING!</span>
            ) : (
              <span>{5 - (wave % 5)} WAVES TO BOSS</span>
            )}
          </div>
          {/* Live Coins & Gems Counter in HUD */}
          <div className="hud-currency-row">
            <span className="hud-coin">🪙 {coins || 0}</span>
            <span className="hud-gem">💎 {gems || 0}</span>
          </div>
        </div>

        {/* Multiplier & Level & Admin Tag */}
        <div className="hud-panel" style={{ textAlign: 'right' }}>
          <div className="hud-title">NEURAL OVERDRIVE</div>
          <div className="hud-value">
            <span>{comboMult.toFixed(1)}</span>x
            <span className="combo-badge">{combo} HIT</span>
          </div>
          <div style={{ fontSize: 12, color: '#00ffaa', marginTop: 4 }}>
            EXP: <span>{exp} / {expToNext}</span> (LVL <span>{level}</span>)
          </div>

          {isAdmin && (
            <div style={{ marginTop: 6 }}>
              <button
                className="admin-suite-hud-pill"
                onClick={onOpenAdminSuite}
                title="Open Administrative Command Suite"
              >
                ⚡ ADMIN COMMAND SUITE {godMode ? '[GOD ON]' : ''}
              </button>
            </div>
          )}
        </div>
      </div>

      {isChronoWarping && <div id="status-banner">CHRONO DILATION ACTIVE</div>}
      {godMode && <div id="godmode-banner">🛡️ GOD MODE ENGAGED (INVULNERABLE)</div>}

      <div className="controls-hint">
        <span><span className="key-badge">WASD</span> / <span className="key-badge">ARROWS</span> MOVE</span>
        <span><span className="key-badge">MOUSE</span> AIM & FIRE</span>
        <span><span className="key-badge">SPACE</span> BULLET-TIME WARP</span>
        <span><span className="key-badge">R-CLICK</span> EMP BLAST</span>
      </div>
    </div>
  );
}
