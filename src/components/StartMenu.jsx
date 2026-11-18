import React, { useState } from 'react';

export default function StartMenu({
  characters,
  bossesDefeated,
  selectedCharId,
  onSelectChar,
  onDeploy,
  hasSavedRun,
  onResumeSavedRun,
  coins,
  gems,
  unlockedShips,
  onBuyShip,
  isAdmin,
  currentUser,
  onOpenAccountModal,
  onOpenAdminPrompt,
  onOpenAdminPanel
}) {
  const [purchaseMsg, setPurchaseMsg] = useState(null);

  const handleBuy = (e, char) => {
    e.stopPropagation();
    const result = onBuyShip(char);
    if (!result.success) {
      setPurchaseMsg({ error: true, text: result.msg });
    } else {
      setPurchaseMsg({ error: false, text: result.msg });
    }
    setTimeout(() => setPurchaseMsg(null), 3500);
  };

  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ marginBottom: 4 }}>CYBER-SURGE</div>
      <div style={{ fontFamily: 'Orbitron', fontSize: 18, color: '#00f0ff', letterSpacing: 5, marginBottom: 8 }}>
        CHRONO PROTOCOL 2088
      </div>

      {/* Currency & User Career Status Bar */}
      <div className="menu-status-bar">
        {/* User Account / Profile Button */}
        <button
          className={`currency-pill user-profile-pill ${isAdmin ? 'admin-active' : ''}`}
          onClick={onOpenAccountModal}
          title="Account Manager: Sign In, Sign Up, Switch Pilot"
        >
          <span className="currency-icon">👤</span>
          <span className={`currency-val user-name-val ${isAdmin ? 'user-name-admin' : 'user-name-pilot'}`}>
            {isAdmin ? 'ADMIN' : (currentUser || 'PILOT')}
          </span>
          {isAdmin && <span className="admin-inline-tag">ROOT</span>}
          <span className="account-switch-hint">⇄</span>
        </button>

        <div className="currency-pill coins-pill">
          <span className="currency-icon">🪙</span>
          <span className="currency-val">{coins}</span>
          <span className="currency-label">COINS</span>
        </div>
        <div className="currency-pill gems-pill">
          <span className="currency-icon">💎</span>
          <span className="currency-val">{gems}</span>
          <span className="currency-label">GEMS</span>
        </div>
        <div className="currency-pill titans-pill">
          <span className="currency-icon">🏆</span>
          <span className="currency-val">{bossesDefeated}</span>
          <span className="currency-label">TITANS PURGED</span>
        </div>

        {isAdmin ? (
          <button className="admin-status-badge" onClick={onOpenAdminPanel} title="Open Admin Command Suite">
            ⚡ ADMIN COMMAND SUITE
          </button>
        ) : (
          <button className="admin-login-link" onClick={onOpenAdminPrompt}>
            🔒 ADMIN COMMAND SUITE
          </button>
        )}
      </div>

      <div className="screen-subtitle" style={{ marginBottom: 14, fontSize: 13 }}>
        Select your combat chassis ({characters.length} Prototypes). Unlock via Titan kills OR buy with Coins & Gems!
      </div>

      {purchaseMsg && (
        <div
          className={`purchase-banner ${purchaseMsg.error ? 'purchase-err' : 'purchase-ok'}`}
        >
          {purchaseMsg.text}
        </div>
      )}

      {/* Deploy / Resume action buttons */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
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

      {/* Roster Container */}
      <div id="roster-container" style={{ maxHeight: '46vh', overflowY: 'auto', padding: '10px' }}>
        {characters.map((char) => {
          const isUnlockedByTitans = bossesDefeated >= char.bossesRequired;
          const isPurchased = unlockedShips.includes(char.id);
          const isUnlocked = isUnlockedByTitans || isPurchased;
          const isSelected = selectedCharId === char.id && isUnlocked;

          const canAfford = coins >= (char.costCoins || 0) && gems >= (char.costGems || 0);

          return (
            <div
              key={char.id}
              className={`char-card ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`}
              onPointerDown={(e) => {
                e.stopPropagation();
                if (isUnlocked) onSelectChar(char.id);
              }}
            >
              <div className="char-icon">{char.icon}</div>
              <div className="char-name">{char.name}</div>
              <div className="char-desc">{char.desc}</div>

              {/* Pros box */}
              <div className="char-pros-box">
                <span className="pro-label">PRO:</span> {char.pros}
              </div>

              {/* Cons box */}
              <div className="char-cons-box">
                <span className="con-label">CON:</span> {char.cons}
              </div>

              <div className="char-perk">{char.perk}</div>

              {/* Locked Overlay with Titan Requirement + Buy Option */}
              {!isUnlocked && (
                <div className="lock-overlay">
                  <div className="lock-icon">🔒</div>
                  <div className="lock-status-title">LOCKED CHASSIS</div>

                  <div className="lock-requirement-box">
                    <div className="lock-req-label">CAREER REQUIREMENT</div>
                    <div className="lock-req-value">
                      🏆 {char.bossesRequired} TITANS PURGED
                    </div>
                    <div className="lock-req-progress">
                      (YOUR RECORD: {bossesDefeated}/{char.bossesRequired})
                    </div>
                  </div>

                  <div className="lock-divider">
                    <span>OR BUY INSTANTLY</span>
                  </div>

                  <div className="cost-tag-box">
                    <div className="cost-tag coin-tag">
                      <span className="cost-tag-icon">🪙</span>
                      <span className="cost-tag-amount">{char.costCoins}</span>
                      <span className="cost-tag-name">COINS</span>
                    </div>
                    <div className="cost-tag gem-tag">
                      <span className="cost-tag-icon">💎</span>
                      <span className="cost-tag-amount">{char.costGems}</span>
                      <span className="cost-tag-name">GEMS</span>
                    </div>
                  </div>

                  <button
                    className={`btn-buy-ship ${canAfford ? 'can-buy' : 'cant-buy'}`}
                    onPointerDown={(e) => handleBuy(e, char)}
                  >
                    {canAfford ? 'PURCHASE CHASSIS' : 'INSUFFICIENT FUNDS'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 10, fontSize: 12, color: '#94a3b8', letterSpacing: 1 }}>
        ESC: PAUSE COMBAT • SPACE: BULLET TIME • WASD: THRUSTERS • MOUSE: FIRE
      </div>
    </div>
  );
}
