import React, { useState, useEffect, useRef } from 'react';
import { sounds } from './engine/sound.js';
import { GameEngine } from './engine/gameEngine.js';
import { CHARACTERS } from './data/gameData.js';
import StartMenu from './components/StartMenu.jsx';
import HUD from './components/HUD.jsx';
import UpgradeModal from './components/UpgradeModal.jsx';
import GameOverModal from './components/GameOverModal.jsx';
import PauseModal from './components/PauseModal.jsx';
import LevelClearModal from './components/LevelClearModal.jsx';
import AdminModal from './components/AdminModal.jsx';
import AccountModal from './components/AccountModal.jsx';
import { loadAccountData, saveAccountData } from './utils/accountManager.js';

export default function App() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  // Current Logged-in Profile (Defaults to Guest/Pilot or restored from sessionStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    return sessionStorage.getItem('cyber_active_user') || 'PILOT';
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

  // Check if active account has an ongoing saved run
  const getActiveCampaignKey = (user = currentUser, admin = isAdmin) => {
    return admin ? 'cyber_campaign_admin' : `cyber_campaign_${(user || 'guest').toLowerCase()}`;
  };

  const [hasSavedRun, setHasSavedRun] = useState(() => {
    const initUser = sessionStorage.getItem('cyber_active_user') || 'PILOT';
    const initAdmin = sessionStorage.getItem('cyber_admin_mode') === 'true';
    const key = initAdmin ? 'cyber_campaign_admin' : `cyber_campaign_${initUser.toLowerCase()}`;
    return !!sessionStorage.getItem(key);
  });

  // Currency & Unlocks State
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

  // Admin and Account Modals
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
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
    isChronoWarping: false
  });

  // Modals Data
  const [upgradeChoices, setUpgradeChoices] = useState([]);
  const [currentRanks, setCurrentRanks] = useState({});
  const [gameOverStats, setGameOverStats] = useState({ score: 0, wave: 1, timeElapsed: 0 });
  const [levelClearInfo, setLevelClearInfo] = useState({ wave: 1, score: 0 });

  // Sync state from sessionStorage
  const refreshStorageState = (user = currentUser, admin = isAdmin) => {
    setCoins(parseInt(sessionStorage.getItem('cyber_coins') || '0', 10));
    setGems(parseInt(sessionStorage.getItem('cyber_gems') || '0', 10));
    setBossesDefeated(parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10));
    try {
      setUnlockedShips(JSON.parse(sessionStorage.getItem('cyber_unlocked_ships') || '[]'));
    } catch {
      setUnlockedShips([]);
    }
    const campKey = getActiveCampaignKey(user, admin);
    setHasSavedRun(!!sessionStorage.getItem(campKey));
  };

  // Helper to persist current user profile to long-term storage
  const syncProfileToStore = (user = currentUser, admin = isAdmin) => {
    if (admin) return; // Admin is scratch/live session
    if (!user || user === 'PILOT') return;

    const currentCoins = parseInt(sessionStorage.getItem('cyber_coins') || '0', 10);
    const currentGems = parseInt(sessionStorage.getItem('cyber_gems') || '0', 10);
    const currentBosses = parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10);
    const currentChar = sessionStorage.getItem('cyber_selected_char') || 'vanguard';
    let currentUnlocks = [];
    try {
      currentUnlocks = JSON.parse(sessionStorage.getItem('cyber_unlocked_ships') || '[]');
    } catch {}

    saveAccountData(user, {
      coins: currentCoins,
      gems: currentGems,
      bossesDefeated: currentBosses,
      unlockedShips: currentUnlocks,
      selectedChar: currentChar
    });
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new GameEngine(
      canvasRef.current,
      (liveData) => setHudData(liveData),
      (choices, ranks) => {
        setUpgradeChoices(choices);
        setCurrentRanks(ranks);
        setGameState('UPGRADING');
      },
      (stats) => {
        setGameOverStats(stats);
        setGameState('GAMEOVER');
        const activeCampKey = getActiveCampaignKey();
        sessionStorage.removeItem(activeCampKey);
        setHasSavedRun(false);
        refreshStorageState();
        syncProfileToStore();
      },
      () => {
        // onPause callback
        setGameState('PAUSED');
      },
      (waveCleared, currentScore) => {
        // onLevelClear callback
        setLevelClearInfo({ wave: waveCleared, score: currentScore });
        setGameState('LEVEL_CLEAR');
        refreshStorageState();
        syncProfileToStore();
      }
    );

    engineRef.current = engine;

    const handleResize = () => engine.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      engine.destroy();
    };
  }, [currentUser, isAdmin]);

  const handleSelectChar = (charId) => {
    setSelectedCharId(charId);
    sessionStorage.setItem('cyber_selected_char', charId);
    syncProfileToStore();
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

    syncProfileToStore();
    return { success: true, msg: `CHASSIS UNLOCKED & EQUIPPED: ${char.name}!` };
  };

  // --- ACCOUNT SWITCHING & RESTORATION ---
  const handleSwitchToAccount = (account) => {
    // 1. If currently in an active game, save campaign to current account before switching!
    if (gameState === 'PLAYING' || gameState === 'PAUSED' || gameState === 'LEVEL_CLEAR') {
      if (engineRef.current) {
        const curCampKey = getActiveCampaignKey(currentUser, isAdmin);
        engineRef.current.saveCampaignProgress(curCampKey);
      }
    }
    // Sync current user's profile to long term store
    syncProfileToStore(currentUser, isAdmin);

    // 2. Stop running combat and return to Start Menu
    if (engineRef.current) {
      engineRef.current.state = 'TITLE';
      engineRef.current.mouse.isDown = false;
      engineRef.current.godMode = false;
    }
    setGameState('TITLE');
    setGodModeActive(false);

    // 3. Switch active user credentials
    const targetUser = account.username;
    const targetAdmin = false; // standard account
    setCurrentUser(targetUser);
    setIsAdmin(false);

    sessionStorage.setItem('cyber_active_user', targetUser);
    sessionStorage.setItem('cyber_admin_mode', 'false');

    // 4. Restore target account's resources & career
    const storedCoins = account.coins || 0;
    const storedGems = account.gems || 0;
    const storedBosses = account.bossesDefeated || 0;
    const storedUnlocks = account.unlockedShips || [];
    const storedSelected = account.selectedChar || 'vanguard';

    setCoins(storedCoins);
    setGems(storedGems);
    setBossesDefeated(storedBosses);
    setUnlockedShips(storedUnlocks);
    setSelectedCharId(storedSelected);

    sessionStorage.setItem('cyber_coins', storedCoins.toString());
    sessionStorage.setItem('cyber_gems', storedGems.toString());
    sessionStorage.setItem('cyber_bosses_defeated', storedBosses.toString());
    sessionStorage.setItem('cyber_unlocked_ships', JSON.stringify(storedUnlocks));
    sessionStorage.setItem('cyber_selected_char', storedSelected);

    // 5. Check if THIS account has its own saved campaign!
    const targetCampKey = getActiveCampaignKey(targetUser, false);
    const hasTargetCampaign = !!sessionStorage.getItem(targetCampKey);
    setHasSavedRun(hasTargetCampaign);

    if (engineRef.current) {
      engineRef.current.isAdmin = false;
      engineRef.current.syncCurrencies();
    }

    sounds.playPowerup();
  };

  // --- ADMIN AUTHENTICATION & LOGIN ---
  const handleAdminLogin = (key) => {
    const validKeys = ['ADMIN2088', 'ADMIN', 'CYBERROOT', 'OMAR'];
    if (validKeys.includes(key.toUpperCase())) {
      // 1. If switching from regular user while playing, preserve user's campaign to user's key!
      if (gameState === 'PLAYING' || gameState === 'PAUSED' || gameState === 'LEVEL_CLEAR') {
        if (engineRef.current) {
          const userCampKey = getActiveCampaignKey(currentUser, false);
          engineRef.current.saveCampaignProgress(userCampKey);
        }
      }
      syncProfileToStore(currentUser, false);

      // Stop current play session to cleanly enter admin mode
      if (engineRef.current) {
        engineRef.current.state = 'TITLE';
        engineRef.current.mouse.isDown = false;
      }
      setGameState('TITLE');

      // 2. Activate Admin Mode
      setIsAdmin(true);
      sessionStorage.setItem('cyber_admin_mode', 'true');

      if (engineRef.current) {
        engineRef.current.isAdmin = true;
      }

      // Check if admin has a saved campaign
      const adminCampKey = getActiveCampaignKey(currentUser, true);
      setHasSavedRun(!!sessionStorage.getItem(adminCampKey));

      sounds.playPowerup();
      return { success: true };
    }
    return { success: false };
  };

  const handleAdminLogout = () => {
    // If admin is in a game, save to admin's key
    if (gameState === 'PLAYING' || gameState === 'PAUSED' || gameState === 'LEVEL_CLEAR') {
      if (engineRef.current) {
        const adminCampKey = getActiveCampaignKey(currentUser, true);
        engineRef.current.saveCampaignProgress(adminCampKey);
      }
    }

    // Stop combat
    if (engineRef.current) {
      engineRef.current.state = 'TITLE';
      engineRef.current.mouse.isDown = false;
      engineRef.current.isAdmin = false;
      engineRef.current.godMode = false;
    }
    setGameState('TITLE');
    setGodModeActive(false);

    // Deactivate admin
    setIsAdmin(false);
    sessionStorage.setItem('cyber_admin_mode', 'false');

    // Restore the current regular account's saved resources
    const savedProfile = loadAccountData(currentUser);
    if (savedProfile) {
      setCoins(savedProfile.coins || 0);
      setGems(savedProfile.gems || 0);
      setBossesDefeated(savedProfile.bossesDefeated || 0);
      setUnlockedShips(savedProfile.unlockedShips || []);
      setSelectedCharId(savedProfile.selectedChar || 'vanguard');

      sessionStorage.setItem('cyber_coins', (savedProfile.coins || 0).toString());
      sessionStorage.setItem('cyber_gems', (savedProfile.gems || 0).toString());
      sessionStorage.setItem('cyber_bosses_defeated', (savedProfile.bossesDefeated || 0).toString());
      sessionStorage.setItem('cyber_unlocked_ships', JSON.stringify(savedProfile.unlockedShips || []));
      sessionStorage.setItem('cyber_selected_char', savedProfile.selectedChar || 'vanguard');
    } else {
      // Guest reset
      setCoins(0);
      setGems(0);
      setBossesDefeated(0);
      setUnlockedShips([]);
      setSelectedCharId('vanguard');

      sessionStorage.setItem('cyber_coins', '0');
      sessionStorage.setItem('cyber_gems', '0');
      sessionStorage.setItem('cyber_bosses_defeated', '0');
      sessionStorage.removeItem('cyber_unlocked_ships');
      sessionStorage.setItem('cyber_selected_char', 'vanguard');
    }

    // Restore regular account campaign
    const userCampKey = getActiveCampaignKey(currentUser, false);
    setHasSavedRun(!!sessionStorage.getItem(userCampKey));

    if (engineRef.current) {
      engineRef.current.syncCurrencies();
    }

    setIsAdminModalOpen(false);
    sounds.playHit();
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
      const activeCampKey = getActiveCampaignKey();
      sessionStorage.removeItem(activeCampKey);
      setHasSavedRun(false);
      engineRef.current.start(selectedCharId);
      setGameState('PLAYING');
    }
  };

  const handleResumeSavedRun = () => {
    sounds.init();
    const activeCampKey = getActiveCampaignKey();
    const raw = sessionStorage.getItem(activeCampKey);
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
      const activeCampKey = getActiveCampaignKey();
      engineRef.current.saveCampaignProgress(activeCampKey);
      setHasSavedRun(true);
    }
    setGameState('TITLE');
    refreshStorageState();
    syncProfileToStore();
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
      const activeCampKey = getActiveCampaignKey();
      sessionStorage.removeItem(activeCampKey);
      setHasSavedRun(false);
      engineRef.current.start(selectedCharId);
      setGameState('PLAYING');
    }
  };

  const handleChangeChassis = () => {
    setGameState('TITLE');
    refreshStorageState();
    syncProfileToStore();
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

      {/* Main Canvas Viewport - Always mounted and rendering */}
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
          onOpenAdminPanel={() => setIsAdminModalOpen(true)}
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
          onOpenAccountModal={() => setIsAccountModalOpen(true)}
          onOpenAdminPrompt={() => setIsAdminModalOpen(true)}
          onOpenAdminPanel={() => setIsAdminModalOpen(true)}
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
        isAdmin={isAdmin}
        onLogin={handleAdminLogin}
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

      {/* Pilot Account Enlist & Login Modal */}
      <AccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onSwitchToAccount={handleSwitchToAccount}
      />
    </>
  );
}
