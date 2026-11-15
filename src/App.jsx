import React, { useState, useEffect, useRef } from 'react';
import { sounds } from './engine/sound.js';
import { GameEngine } from './engine/gameEngine.js';
import { CHARACTERS } from './data/gameData.js';
import LoginPage from './components/LoginPage.jsx';
import StartMenu from './components/StartMenu.jsx';
import HUD from './components/HUD.jsx';
import UpgradeModal from './components/UpgradeModal.jsx';
import GameOverModal from './components/GameOverModal.jsx';
import PauseModal from './components/PauseModal.jsx';
import LevelClearModal from './components/LevelClearModal.jsx';
import AdminModal from './components/AdminModal.jsx';

export default function App() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  // Authentication & Session User State
  const [currentUser, setCurrentUser] = useState(() => {
    return sessionStorage.getItem('cyber_user_name') || null;
  });
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('cyber_admin_mode') === 'true';
  });

  const [gameState, setGameState] = useState('TITLE'); // 'TITLE' | 'PLAYING' | 'PAUSED' | 'LEVEL_CLEAR' | 'UPGRADING' | 'GAMEOVER'
  const [bossesDefeated, setBossesDefeated] = useState(() => {
    return parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10);
  });
  const [selectedCharId, setSelectedCharId] = useState(() => {
    return sessionStorage.getItem('cyber_selected_char') || 'vanguard';
  });
  const [isMuted, setIsMuted] = useState(false);
  const [hasSavedRun, setHasSavedRun] = useState(() => {
    return !!sessionStorage.getItem('cyber_saved_campaign');
  });

  // Currency & Unlocks State (Session-only, resets on refresh/close)
  const [coins, setCoins] = useState(() => {
    return parseInt(sessionStorage.getItem('cyber_coins') || '0', 10);
  });
  const [gems, setGems] = useState(() => {
    return parseInt(sessionStorage.getItem('cyber_gems') || '0', 10);
  });
  const [unlockedShips, setUnlockedShips] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('cyber_unlocked_ships') || '[]');
    } catch {
      return [];
    }
  });

  // Admin Modal Console State
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [godModeActive, setGodModeActive] = useState(false);

  // HUD Realtime State
  const [hudData, setHudData] = useState({
    hp: 100,
    maxHp: 100,
    energy: 100,
    maxEnergy: 100,
    score: 0,
    wave: 1,
    combo: 0,
    comboMult: 1.0,
    level: 1,
    exp: 0,
    expToNext: 80,
    isChronoWarping: false,
    coins: 0,
    gems: 0,
    godMode: false,
    isAdmin: false
  });

  // Modals Data
  const [upgradeChoices, setUpgradeChoices] = useState([]);
  const [currentRanks, setCurrentRanks] = useState({});
  const [gameOverStats, setGameOverStats] = useState({
    score: 0,
    wave: 1,
    timeElapsed: 0,
    enemiesPurged: 0,
    coinsCollected: 0,
    gemsCollected: 0
  });
  const [levelClearInfo, setLevelClearInfo] = useState({
    wave: 1,
    score: 0,
    enemiesPurged: 0,
    coinsCollected: 0,
    gemsCollected: 0
  });

  // Sync state from sessionStorage
  const refreshStorageState = () => {
    setCoins(parseInt(sessionStorage.getItem('cyber_coins') || '0', 10));
    setGems(parseInt(sessionStorage.getItem('cyber_gems') || '0', 10));
    setBossesDefeated(parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10));
    try {
      setUnlockedShips(JSON.parse(sessionStorage.getItem('cyber_unlocked_ships') || '[]'));
    } catch {
      setUnlockedShips([]);
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new GameEngine(
      canvasRef.current,
      (liveData) => {
        setHudData(liveData);
        if (liveData.coins !== undefined) setCoins(liveData.coins);
        if (liveData.gems !== undefined) setGems(liveData.gems);
        if (liveData.godMode !== undefined) setGodModeActive(liveData.godMode);
      },
      (choices, ranks) => {
        setUpgradeChoices(choices);
        setCurrentRanks(ranks);
        setGameState('UPGRADING');
      },
      (stats) => {
        setGameOverStats(stats);
        setGameState('GAMEOVER');
        refreshStorageState();
        sessionStorage.removeItem('cyber_saved_campaign');
        setHasSavedRun(false);
      },
      () => {
        // onPause callback
        setGameState('PAUSED');
      },
      (waveCleared, currentScore, extra) => {
        // onLevelClear callback
        setLevelClearInfo({
          wave: waveCleared,
          score: currentScore,
          enemiesPurged: extra ? extra.enemiesPurged : 0,
          coinsCollected: extra ? extra.coinsCollected : 0,
          gemsCollected: extra ? extra.gemsCollected : 0
        });
        setGameState('LEVEL_CLEAR');
        refreshStorageState();
      }
    );

    engineRef.current = engine;

    const handleResize = () => engine.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      engine.destroy();
    };
  }, []);

  const handleLoginSuccess = ({ username, isAdmin: adminRole }) => {
    setCurrentUser(username);
    setIsAdmin(adminRole);
    sessionStorage.setItem('cyber_user_name', username);
    sessionStorage.setItem('cyber_admin_mode', adminRole ? 'true' : 'false');

    if (engineRef.current) {
      engineRef.current.isAdmin = adminRole;
      engineRef.current.syncCurrencies();
    }
    sounds.playPowerup();
  };

  const handleSelectChar = (charId) => {
    setSelectedCharId(charId);
    sessionStorage.setItem('cyber_selected_char', charId);
    sounds.playPowerup();
  };

  const handleBuyShip = (char) => {
    const costC = char.costCoins || 0;
    const costG = char.costGems || 0;

    if (coins < costC || gems < costG) {
      return { success: false, msg: `NEED ${costC} COINS & ${costG} GEMS TO UNLOCK ${char.name}!` };
    }

    const newCoins = coins - costC;
    const newGems = gems - costG;
    setCoins(newCoins);
    setGems(newGems);
    sessionStorage.setItem('cyber_coins', newCoins.toString());
    sessionStorage.setItem('cyber_gems', newGems.toString());

    const updated = [...unlockedShips, char.id];
    setUnlockedShips(updated);
    sessionStorage.setItem('cyber_unlocked_ships', JSON.stringify(updated));

    handleSelectChar(char.id);
    sounds.playPurchase();

    if (engineRef.current) {
      engineRef.current.syncCurrencies();
    }

    return { success: true, msg: `CHASSIS UNLOCKED & EQUIPPED: ${char.name}!` };
  };

  // Admin Actions
  const handleAdminLogout = () => {
    // Reset all admin state
    setIsAdmin(false);
    sessionStorage.removeItem('cyber_admin_mode');

    // Wipe any cheat progression or unlocked ships added during admin session
    sessionStorage.removeItem('cyber_unlocked_ships');
    setUnlockedShips([]);

    // Reset currency to standard 0
    sessionStorage.setItem('cyber_coins', '0');
    sessionStorage.setItem('cyber_gems', '0');
    setCoins(0);
    setGems(0);

    // Reset bosses to standard 0
    sessionStorage.setItem('cyber_bosses_defeated', '0');
    setBossesDefeated(0);

    // Reset chosen ship to default vanguard
    setSelectedCharId('vanguard');
    sessionStorage.setItem('cyber_selected_char', 'vanguard');

    if (engineRef.current) {
      engineRef.current.isAdmin = false;
      engineRef.current.godMode = false;
      engineRef.current.coins = 0;
      engineRef.current.gems = 0;
    }
    setGodModeActive(false);
    setIsAdminModalOpen(false);
    sounds.playHit();
  };

  const handleSwitchUser = () => {
    handleAdminLogout();
    sessionStorage.removeItem('cyber_user_name');
    setCurrentUser(null);
  };

  const handleAdminAddCoins = (amount) => {
    const next = coins + amount;
    setCoins(next);
    sessionStorage.setItem('cyber_coins', next.toString());
    if (engineRef.current) {
      engineRef.current.coins = next;
    }
    sounds.playCoin();
  };

  const handleAdminAddGems = (amount) => {
    const next = gems + amount;
    setGems(next);
    sessionStorage.setItem('cyber_gems', next.toString());
    if (engineRef.current) {
      engineRef.current.gems = next;
    }
    sounds.playGem();
  };

  const handleAdminUnlockAll = () => {
    const allIds = CHARACTERS.map((c) => c.id);
    setUnlockedShips(allIds);
    sessionStorage.setItem('cyber_unlocked_ships', JSON.stringify(allIds));
    sounds.playPowerup();
  };

  const handleAdminSetBossKills = (kills) => {
    setBossesDefeated(kills);
    sessionStorage.setItem('cyber_bosses_defeated', kills.toString());
    sounds.playPowerup();
  };

  const handleAdminToggleGodMode = () => {
    if (engineRef.current) {
      const active = engineRef.current.toggleGodMode();
      setGodModeActive(active);
      return active;
    }
    return false;
  };

  const handleAdminNuke = () => {
    if (engineRef.current) {
      engineRef.current.adminNukeScreen();
    }
  };

  const handleAdminSkipWave = () => {
    if (engineRef.current) {
      engineRef.current.adminSkipWave();
    }
  };

  const handleDeploy = () => {
    sounds.init();
    if (engineRef.current) {
      sessionStorage.removeItem('cyber_saved_campaign');
      setHasSavedRun(false);
      engineRef.current.start(selectedCharId);
      setGameState('PLAYING');
    }
  };

  const handleResumeSavedRun = () => {
    sounds.init();
    const raw = sessionStorage.getItem('cyber_saved_campaign');
    if (raw && engineRef.current) {
      try {
        const parsed = JSON.parse(raw);
        engineRef.current.resumeFromSave(parsed);
        setGameState('PLAYING');
      } catch {
        handleDeploy();
      }
    }
  };

  const handleSelectUpgrade = (upgradeId) => {
    if (engineRef.current) {
      engineRef.current.applyUpgrade(upgradeId);
      setGameState('PLAYING');
    }
  };

  const handleResumeGame = () => {
    if (engineRef.current) {
      engineRef.current.resumeGame();
      setGameState('PLAYING');
    }
  };

  const handleSaveAndExit = () => {
    if (engineRef.current) {
      engineRef.current.saveCampaignProgress();
      setHasSavedRun(true);
    }
    setGameState('TITLE');
    refreshStorageState();
  };

  const handleNextLevel = () => {
    if (engineRef.current) {
      engineRef.current.state = 'PLAYING';
      engineRef.current.lastTime = performance.now();
      engineRef.current.startWave(levelClearInfo.wave + 1);
      setGameState('PLAYING');
    }
  };

  const handleReboot = () => {
    if (engineRef.current) {
      sessionStorage.removeItem('cyber_saved_campaign');
      setHasSavedRun(false);
      engineRef.current.start(selectedCharId);
      setGameState('PLAYING');
    }
  };

  const handleChangeChassis = () => {
    setGameState('TITLE');
    refreshStorageState();
  };

  const toggleSound = () => {
    sounds.init();
    const muted = sounds.toggleMute();
    setIsMuted(muted);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // If user is not logged in yet, present the full Login Terminal page!
  if (!currentUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      {/* Top Floating Controls */}
      <div className="top-controls">
        {isAdmin && (
          <div
            className="icon-btn admin-btn-hud"
            title="Open Admin Command Suite"
            onClick={() => setIsAdminModalOpen(true)}
            style={{ color: '#00ffaa', borderColor: '#00ffaa' }}
          >
            ⚡
          </div>
        )}
        {gameState === 'PLAYING' && (
          <div
            className="icon-btn"
            title="Pause Combat (ESC)"
            onClick={() => engineRef.current && engineRef.current.pauseGame()}
          >
            ⏸
          </div>
        )}
        <div id="fullscreen-toggle" className="icon-btn" title="Toggle Fullscreen" onClick={toggleFullscreen}>
          ⛶
        </div>
        <div id="audio-toggle" className="icon-btn" title="Toggle Sound" onClick={toggleSound}>
          {isMuted ? '🔇' : '🔊'}
        </div>
      </div>

      <div className="crt-overlay"></div>

      {/* Main Canvas Viewport */}
      <div id="canvas-container">
        <canvas ref={canvasRef} id="gameCanvas" />
      </div>

      {/* In-Game HUD */}
      {gameState !== 'TITLE' && (
        <HUD
          {...hudData}
          coins={coins}
          gems={gems}
          godMode={godModeActive}
          isAdmin={isAdmin}
          onOpenAdminSuite={() => setIsAdminModalOpen(true)}
        />
      )}

      {/* Start Menu Overlay */}
      {gameState === 'TITLE' && (
        <StartMenu
          characters={CHARACTERS}
          bossesDefeated={bossesDefeated}
          selectedCharId={selectedCharId}
          onSelectChar={handleSelectChar}
          onDeploy={handleDeploy}
          hasSavedRun={hasSavedRun}
          onResumeSavedRun={handleResumeSavedRun}
          coins={coins}
          gems={gems}
          unlockedShips={unlockedShips}
          onBuyShip={handleBuyShip}
          isAdmin={isAdmin}
          currentUser={currentUser}
          onSwitchUser={handleSwitchUser}
          onOpenAdminSuite={() => setIsAdminModalOpen(true)}
        />
      )}

      {/* Pause Screen Overlay (ESC) */}
      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={handleResumeGame}
          onSaveAndExit={handleSaveAndExit}
        />
      )}

      {/* Level Clear Intermission Menu */}
      {gameState === 'LEVEL_CLEAR' && (
        <LevelClearModal
          waveCompleted={levelClearInfo.wave}
          score={levelClearInfo.score}
          onNextLevel={handleNextLevel}
          onSaveAndExit={handleSaveAndExit}
          coins={coins}
          gems={gems}
          enemiesPurged={levelClearInfo.enemiesPurged}
          coinsCollected={levelClearInfo.coinsCollected}
          gemsCollected={levelClearInfo.gemsCollected}
        />
      )}

      {/* Upgrade Level-Up Modal */}
      {gameState === 'UPGRADING' && (
        <UpgradeModal
          choices={upgradeChoices}
          currentRanks={currentRanks}
          onSelect={handleSelectUpgrade}
        />
      )}

      {/* Game Over Modal */}
      {gameState === 'GAMEOVER' && (
        <GameOverModal
          {...gameOverStats}
          onReboot={handleReboot}
          onChangeChassis={handleChangeChassis}
          coins={coins}
          gems={gems}
        />
      )}

      {/* Admin Command Suite Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLogout={handleAdminLogout}
        onAddCoins={handleAdminAddCoins}
        onAddGems={handleAdminAddGems}
        onUnlockAllShips={handleAdminUnlockAll}
        onSetBossKills={handleAdminSetBossKills}
        onToggleGodMode={handleAdminToggleGodMode}
        godModeActive={godModeActive}
        onNukeEnemies={handleAdminNuke}
        onSkipWave={handleAdminSkipWave}
        inGame={gameState === 'PLAYING' || gameState === 'PAUSED'}
      />
    </>
  );
}
