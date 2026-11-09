import React from 'react';

export default function StartMenu({ characters, bossesDefeated, selectedCharId, onSelectChar, onDeploy, hasSavedRun, onResumeSavedRun }) {
  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ marginBottom: 4 }}>CYBER-SURGE</div>
      <div style={{ fontFamily: 'Orbitron', fontSize: 18, color: '#00f0ff', letterSpacing: 5, marginBottom: 10 }}>
        CHRONO PROTOCOL 2088
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 16, fontSize: 14 }}>
        Select your combat chassis ({characters.length} Prototypes available). Defeat escalating Cyber-Titans to unlock legendary platforms!
      </div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
        {hasSavedRun && (
          <button
            className="btn-cyber"
            style={{
              background: 'linear-gradient(90deg, #ff007f, #00f0ff)',
              boxShadow: '0 0 25px rgba(255, 0, 127, 0.7)'
            }}
            onPointerDown={onResumeSavedRun}
          >
            RESUME SAVED CAMPAIGN
          </button>
        )}
        <button className="btn-cyber" onPointerDown={onDeploy}>
          DEPLOY NEW CAMPAIGN
        </button>
      </div>

      <div id="roster-container" style={{ maxHeight: '48vh', overflowY: 'auto', padding: '10px' }}>
        {characters.map((char) => {
          const isLocked = bossesDefeated < char.bossesRequired;
          const isSelected = selectedCharId === char.id && !isLocked;

          return (
            <div
              key={char.id}
              className={`char-card ${isSelected ? 'selected' : ''} ${isLocked ? 'locked' : ''}`}
              onPointerDown={(e) => {
                e.stopPropagation();
                if (!isLocked) onSelectChar(char.id);
              }}
            >
              <div className="char-icon">{char.icon}</div>
              <div className="char-name">{char.name}</div>
              <div className="char-desc">{char.desc}</div>

              {/* Explicit Pros and Cons Display */}
              <div className="char-pros-cons">
                <div className="char-advantage">
                  <span className="pro-label">PRO:</span> {char.pros}
                </div>
                <div className="char-disadvantage">
                  <span className="con-label">CON:</span> {char.cons}
                </div>
              </div>

              <div className="char-perk">{char.perk}</div>

              {isLocked && (
                <div className="lock-overlay">
                  <div className="lock-icon">🔒</div>
                  <div>UNLOCKS AT</div>
                  <div style={{ color: '#ffe600', fontWeight: 'bold', marginTop: 2 }}>
                    {char.bossesRequired} TITAN DEFEATS
                  </div>
                  <div style={{ fontSize: 9, color: '#a0aec0', marginTop: 4 }}>
                    CURRENT: {bossesDefeated}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 12, fontSize: 12, color: '#94a3b8', letterSpacing: 1 }}>
        TITANS PURGED IN CAREER: <span style={{ color: '#00ffaa', fontWeight: 'bold' }}>{bossesDefeated}</span> • PRESS <span className="key-badge">ESC</span> IN-GAME TO PAUSE
      </div>
    </div>
  );
}
