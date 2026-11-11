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

export default function App() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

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
        setBossesDefeated(parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10));
        sessionStorage.removeItem('cyber_saved_campaign');
        setHasSavedRun(false);
      },
      () => {
        // onPause callback
        setGameState('PAUSED');
      },
      (waveCleared, currentScore) => {
        // onLevelClear callback
        setLevelClearInfo({ wave: waveCleared, score: currentScore });
        setGameState('LEVEL_CLEAR');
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

  const handleSelectChar = (charId) => {
    setSelectedCharId(charId);
    sessionStorage.setItem('cyber_selected_char', charId);
    sounds.playPowerup();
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
    setBossesDefeated(parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10));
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
    setBossesDefeated(parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10));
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
      {gameState !== 'TITLE' && <HUD {...hudData} />}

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
        />
      )}
    </>
  );
}
