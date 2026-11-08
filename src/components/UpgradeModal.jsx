import React from 'react';

export default function UpgradeModal({ choices, currentRanks, onSelect }) {
  return (
    <div className="screen-overlay">
      <div className="screen-title" style={{ fontSize: 40, marginBottom: 6 }}>
        CYBERNETIC MATRIX UPGRADE
      </div>
      <div className="screen-subtitle" style={{ marginBottom: 20 }}>
        Synthesize neural chips to adapt combat capabilities
      </div>

      <div id="upgrade-container">
        {choices.map((upg) => {
          const rank = currentRanks[upg.id] || 0;
          return (
            <div
              key={upg.id}
              className="upgrade-card"
              onPointerDown={(e) => {
                e.stopPropagation();
                onSelect(upg.id);
              }}
            >
              <div className="upgrade-icon">{upg.icon}</div>
              <div className="upgrade-title">{upg.name}</div>
              <div className="upgrade-desc">{upg.desc}</div>
              <div className="upgrade-badge">CURRENT LVL: {rank}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
