// =========================================================================
// CYBER-SURGE: CHRONO PROTOCOL - Next-Gen Synthwave Bullet-Hell Rogue-lite
// Fully self-contained WebAudio engine, Vector Grid, Particle physics,
// Multi-phase bosses, Bullet-time dynamic dilation, and Cyberware build synergies.
// =========================================================================

// --- AUDIO SYNTHESIS ENGINE (Web Audio API) ---
class SoundController {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.muted = false;
    this.isInitialized = false;
    this.bgmTimer = null;
    this.step = 0;
  }

  init() {
    if (this.isInitialized) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
    this.isInitialized = true;
    this.startSynthMusic();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.3, this.ctx.currentTime);
    }
    return this.muted;
  }

  playLaser(pitch = 880, duration = 0.12) {
    if (!this.ctx || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playExplosion(isLarge = false) {
    if (!this.ctx || this.muted) return;
    const dur = isLarge ? 0.6 : 0.25;
    const bufferSize = this.ctx.sampleRate * dur;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isLarge ? 400 : 800, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + dur);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(isLarge ? 0.6 : 0.35, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + dur);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }

  playHit() {
    if (!this.ctx || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(220, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playTimeWarp(isStart) {
    if (!this.ctx || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const startFreq = isStart ? 600 : 180;
    const endFreq = isStart ? 180 : 600;
    osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, this.ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playEmp() {
    if (!this.ctx || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.45);
  }

  playHeal() {
    if (!this.ctx || this.muted) return;
    const chords = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio chime
    chords.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.05);
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.05 + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(this.ctx.currentTime + idx * 0.05);
      osc.stop(this.ctx.currentTime + idx * 0.05 + 0.22);
    });
  }

  playPowerup() {
    if (!this.ctx || this.muted) return;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.06);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.06 + 0.12);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(this.ctx.currentTime + idx * 0.06);
      osc.stop(this.ctx.currentTime + idx * 0.06 + 0.12);
    });
  }

  startSynthMusic() {
    if (!this.ctx) return;
    const bassline = [55, 55, 65.41, 55, 49, 49, 58.27, 49]; // A1, C2, B0...
    const melody = [440, 0, 523.25, 0, 659.25, 587.33, 523.25, 392];
    
    const interval = 135; // ms per 16th note ~ 111 BPM
    const beat = () => {
      if (this.ctx && !this.muted && this.ctx.state === 'running') {
        const time = this.ctx.currentTime;
        // Bass Synth
        const bFreq = bassline[this.step % bassline.length];
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'sawtooth';
        bOsc.frequency.setValueAtTime(bFreq, time);
        bGain.gain.setValueAtTime(0.12, time);
        bGain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
        bOsc.connect(bGain);
        bGain.connect(this.masterGain);
        bOsc.start(time);
        bOsc.stop(time + 0.12);

        // Arp / Melody Synth on alternate beats
        if (this.step % 2 === 0) {
          const mFreq = melody[(this.step / 2) % melody.length];
          if (mFreq > 0) {
            const mOsc = this.ctx.createOscillator();
            const mGain = this.ctx.createGain();
            mOsc.type = 'sine';
            mOsc.frequency.setValueAtTime(mFreq, time);
            mGain.gain.setValueAtTime(0.06, time);
            mGain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
            mOsc.connect(mGain);
            mGain.connect(this.masterGain);
            mOsc.start(time);
            mOsc.stop(time + 0.2);
          }
        }
        this.step++;
      }
      this.bgmTimer = setTimeout(beat, interval);
    };
    beat();
  }
}

const sounds = new SoundController();

// --- FLOATING TEXT & PARTICLES ---
class Particle {
  constructor(x, y, vx, vy, color, size, life, shape = 'circle') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.maxLife = life;
    this.life = life;
    this.shape = shape;
  }

  update(dt) {
    this.x += this.vx * dt * 60;
    this.y += this.vy * dt * 60;
    this.vx *= 0.96;
    this.vy *= 0.96;
    this.life -= dt;
  }

  draw(ctx) {
    if (this.life <= 0) return;
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    if (this.shape === 'spark') {
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.vx * 3, this.y - this.vy * 3);
      ctx.strokeStyle = this.color;
      ctx.lineWidth = this.size;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

class FloatingText {
  constructor(text, x, y, color = '#00f0ff', size = 18) {
    this.text = text;
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
    this.life = 0.8;
    this.maxLife = 0.8;
  }
  update(dt) {
    this.y -= 35 * dt;
    this.life -= dt;
  }
  draw(ctx) {
    if (this.life <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life / this.maxLife);
    ctx.font = `900 ${this.size}px 'Orbitron', monospace`;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

// --- WARP GRID BACKGROUND (SYNTHWAVE WARP EFFECT) ---
class CyberGrid {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.offsetY = 0;
    this.gridSpacing = 50;
    this.points = [];
  }

  resize(w, h) {
    this.width = w;
    this.height = h;
  }

  update(dt, speed = 1) {
    this.offsetY = (this.offsetY + 40 * dt * speed) % this.gridSpacing;
  }

  draw(ctx, playerX, playerY) {
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= this.width; x += this.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }

    // Horizontal moving lines
    for (let y = this.offsetY; y <= this.height; y += this.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Subtle distortion field around player
    const grad = ctx.createRadialGradient(playerX, playerY, 10, playerX, playerY, 320);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.06)');
    grad.addColorStop(0.5, 'rgba(255, 0, 127, 0.03)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.restore();
  }
}

// --- ROSTER DEFINITIONS (CHARACTERS & PROGRESSION) ---
const CHARACTERS = [
  {
    id: 'vanguard',
    name: 'VANGUARD-01',
    subtitle: 'Standard Assault Strike-Craft',
    icon: '🚀',
    bossesRequired: 0,
    desc: 'Balanced quantum prototype equipped with dual rapid cannons and standard chrono-warp capacitor.',
    perk: 'STANDARD STATS • BALANCED SPEED',
    stats: {
      color: '#00f0ff',
      coreColor: '#ff007f',
      maxHp: 100,
      baseSpeed: 380,
      fireRateBonus: 0,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: false,
      warpCostMult: 1.0,
      shape: 'arrow'
    }
  },
  {
    id: 'chronos',
    name: 'CHRONO-WRAITH',
    subtitle: 'Temporal Dilation Interceptor',
    icon: '⏳',
    bossesRequired: 0,
    desc: 'Specialized chronomancer with 40% increased warp efficiency and hyper-speed thrusters, but reduced plating.',
    perk: '+35% SPEED • 40% TIME-WARP EFFICIENCY • 80 HP',
    stats: {
      color: '#00ffaa',
      coreColor: '#00f0ff',
      maxHp: 80,
      baseSpeed: 480,
      fireRateBonus: 0.15,
      bulletDamageBonus: -4,
      multishotBonus: 0,
      startingDrone: false,
      warpCostMult: 0.6,
      shape: 'wraith'
    }
  },
  {
    id: 'colossus',
    name: 'TITAN-AEGIS',
    subtitle: 'Heavy Dreadnought Platform',
    icon: '🛡️',
    bossesRequired: 0,
    desc: 'Heavily armored titan sporting reinforced armor nanites and built-in triple forward cannons at the cost of agility.',
    perk: '160 HP • +1 INHERENT MULTISHOT • -15% SPEED',
    stats: {
      color: '#ffb700',
      coreColor: '#ff0055',
      maxHp: 160,
      baseSpeed: 320,
      fireRateBonus: -0.1,
      bulletDamageBonus: 6,
      multishotBonus: 1,
      startingDrone: false,
      warpCostMult: 1.2,
      shape: 'titan'
    }
  },
  {
    id: 'swarm',
    name: 'HIVE-SENTINEL',
    subtitle: 'Drone Carrier Mastermind',
    icon: '🛸',
    bossesRequired: 1, // Unlocks by beating 1 Boss!
    desc: 'Deploys immediately onto the battlefield escorted by two automated Sentinel companion drones.',
    perk: 'STARTS WITH 2 SENTINEL DRONES • +15% CRIT',
    stats: {
      color: '#ff00ff',
      coreColor: '#ffe600',
      maxHp: 95,
      baseSpeed: 390,
      fireRateBonus: 0.05,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: 2,
      warpCostMult: 0.9,
      shape: 'hive'
    }
  },
  {
    id: 'phantom',
    name: 'VOID-PHANTOM',
    subtitle: 'Stealth Particle Shredder',
    icon: '⚡',
    bossesRequired: 2, // Unlocks by beating 2 Bosses!
    desc: 'Experimental dark-energy craft capable of devastating hyper-rapid piercing plasma volleys.',
    perk: '+45% FIRERATE • INHERENT +1 PIERCING • HIGH RECOIL',
    stats: {
      color: '#ff0055',
      coreColor: '#ffffff',
      maxHp: 90,
      baseSpeed: 420,
      fireRateBonus: 0.45,
      bulletDamageBonus: 2,
      multishotBonus: 0,
      startingDrone: false,
      warpCostMult: 0.8,
      shape: 'phantom'
    }
  }
];

// --- UPGRADE DEFINITIONS (ROGUELITE CHIPS) ---
const UPGRADE_POOL = [
  { id: 'multishot', name: 'SPLIT-STREAM COIL', desc: 'Adds +1 project shot angle per trigger, multiplying spread.', icon: '⚡' },
  { id: 'rapidfire', name: 'HYPER-CHRONO OVERCLOCK', desc: 'Decreases firing cooldown by 28%. Maximum firepower density.', icon: '🔥' },
  { id: 'piercing', name: 'PLASMA PENETRATION', desc: 'Bullets pierce through up to +2 additional enemy entities.', icon: '🗡️' },
  { id: 'ricochet', name: 'NANITE MATRIX REFLECTOR', desc: 'Projectiles bounce off screen borders with boosted velocity.', icon: '🌐' },
  { id: 'drone', name: 'SENTINEL ORBITER', desc: 'Deploys a permanent tactical drone auto-zapping hostile drones.', icon: '🛸' },
  { id: 'stimpack', name: 'NANO-STIM INJECTOR', desc: 'Instantly restores +45 HP & permanently raises Max HP by +25.', icon: '💖' },
  { id: 'regen', name: 'BIOMECHANIC REGEN', desc: 'Passive nanobot repair matrix continuously heals +2.5 HP per second.', icon: '🧬' },
  { id: 'leech', name: 'SIPHON CONVERTER', desc: 'Defeated hostiles have a 25% chance to drop repair nanites (+25 HP).', icon: '💉' },
  { id: 'emp_cooldown', name: 'ZERO-POINT FLUX', desc: 'EMP shockwave charges 35% faster and expands with larger radius.', icon: '💥' },
  { id: 'chrono_efficiency', name: 'QUANTUM CHRONO CAPACITOR', desc: 'Chrono-warp drains 40% less energy and replenishes much faster.', icon: '⏳' },
  { id: 'critical', name: 'DEATHBLOW PROTOCOL', desc: '25% critical strike chance dealing 2.5x devastation damage.', icon: '🎯' },
  { id: 'speed', name: 'MAG-LEV ENGINES', desc: 'Increases player thruster maneuvering speed by 25%.', icon: '🚀' }
];

// --- MAIN GAME CLASS ---
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.grid = new CyberGrid(window.innerWidth, window.innerHeight);

    // Progression / Boss Defeats Storage
    const savedBosses = parseInt(localStorage.getItem('cyber_bosses_defeated') || '0', 10);
    this.bossesDefeated = isNaN(savedBosses) ? 0 : savedBosses;

    // Selected Character Chassis
    this.selectedCharId = localStorage.getItem('cyber_selected_char') || 'vanguard';
    this.rosterContainer = document.getElementById('roster-container');
    this.initCharacterSelect();

    // Audio UI Toggle
    const audioBtn = document.getElementById('audio-toggle');
    audioBtn.addEventListener('click', () => {
      sounds.init();
      const isMuted = sounds.toggleMute();
      audioBtn.textContent = isMuted ? '🔇' : '🔊';
    });

    // Fullscreen Toggle
    const fsBtn = document.getElementById('fullscreen-toggle');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        this.toggleFullscreen();
      });
    }

    // Inputs
    this.keys = {};
    this.mouse = { x: 0, y: 0, isDown: false };
    this.setupInputs();

    // Game loop state
    this.lastTime = performance.now();
    this.state = 'TITLE'; // TITLE, PLAYING, UPGRADING, GAMEOVER
    this.score = 0;
    this.combo = 0;
    this.comboMultiplier = 1.0;
    this.comboTimer = 0;
    this.wave = 1;
    this.waveTimer = 0;
    this.enemiesToSpawn = 0;
    this.spawnInterval = 1.2;
    this.spawnTimer = 0;
    this.bossActive = false;
    this.timeElapsed = 0;

    // Time Dilation (Chrono-warp)
    this.timeScale = 1.0;
    this.isChronoWarping = false;
    this.chronoEnergy = 100;
    this.maxChronoEnergy = 100;

    // EXP / Level
    this.level = 1;
    this.exp = 0;
    this.expToNext = 100;

    // Entities
    this.player = null;
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.drones = [];

    // Screen Shake
    this.screenShake = 0;

    // Upgrades
    this.upgrades = {
      multishot: 0,
      rapidfire: 0,
      piercing: 0,
      ricochet: 0,
      drone: 0,
      stimpack: 0,
      regen: 0,
      leech: 0,
      emp_cooldown: 0,
      chrono_efficiency: 0,
      critical: 0,
      speed: 0
    };

    // UI elements
    this.hpBar = document.getElementById('hp-bar');
    this.hpText = document.getElementById('hp-text');
    this.energyBar = document.getElementById('energy-bar');
    this.scoreDisplay = document.getElementById('score-display');
    this.waveDisplay = document.getElementById('wave-display');
    this.bossDisplay = document.getElementById('stage-boss-display');
    this.multiplierDisplay = document.getElementById('multiplier-display');
    this.comboDisplay = document.getElementById('combo-display');
    this.levelDisplay = document.getElementById('level-display');
    this.expText = document.getElementById('exp-text');
    this.statusBanner = document.getElementById('status-banner');

    this.startScreen = document.getElementById('start-screen');
    this.upgradeScreen = document.getElementById('upgrade-screen');
    this.upgradeContainer = document.getElementById('upgrade-container');
    this.gameoverScreen = document.getElementById('gameover-screen');
    this.gameoverStats = document.getElementById('gameover-stats');

    document.getElementById('btn-start').addEventListener('click', () => {
      sounds.init();
      this.startGame();
    });

    document.getElementById('btn-restart').addEventListener('click', () => {
      this.startGame();
    });

    const toMenuBtn = document.getElementById('btn-to-menu');
    if (toMenuBtn) {
      toMenuBtn.addEventListener('click', () => {
        this.gameoverScreen.classList.add('hidden');
        this.startScreen.classList.remove('hidden');
        this.state = 'TITLE';
        this.initCharacterSelect();
      });
    }

    this.resize();
    window.addEventListener('resize', () => this.resize());

    requestAnimationFrame((t) => this.loop(t));
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }

  initCharacterSelect() {
    if (!this.rosterContainer) return;
    this.rosterContainer.innerHTML = '';

    CHARACTERS.forEach((char) => {
      const isLocked = this.bossesDefeated < char.bossesRequired;
      const isSelected = this.selectedCharId === char.id && !isLocked;

      const card = document.createElement('div');
      card.className = `char-card ${isSelected ? 'selected' : ''} ${isLocked ? 'locked' : ''}`;
      
      let lockHtml = '';
      if (isLocked) {
        lockHtml = `
          <div class="lock-overlay">
            <div class="lock-icon">🔒</div>
            <div>UNLOCKS AT</div>
            <div style="color: #ffe600; font-weight: bold; margin-top: 2px;">${char.bossesRequired} TITAN DEFEATS</div>
            <div style="font-size: 9px; color: #a0aec0; margin-top: 4px;">CURRENT: ${this.bossesDefeated}</div>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="char-icon">${char.icon}</div>
        <div class="char-name">${char.name}</div>
        <div class="char-desc">${char.desc}</div>
        <div class="char-perk">${char.perk}</div>
        ${lockHtml}
      `;

      if (!isLocked) {
        card.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          this.selectedCharId = char.id;
          localStorage.setItem('cyber_selected_char', char.id);
          sounds.playPowerup();
          this.initCharacterSelect();
        });
      }

      this.rosterContainer.appendChild(card);
    });

    // Fallback if currently selected char got locked
    const activeChar = CHARACTERS.find(c => c.id === this.selectedCharId);
    if (!activeChar || this.bossesDefeated < activeChar.bossesRequired) {
      this.selectedCharId = 'vanguard';
    }
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.grid.resize(this.canvas.width, this.canvas.height);
  }

  setupInputs() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
      if (e.code === 'Space') {
        e.preventDefault();
        if (this.state === 'PLAYING') {
          this.toggleChronoWarp(true);
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
      if (e.code === 'Space') {
        if (this.state === 'PLAYING') {
          this.toggleChronoWarp(false);
        }
      }
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mousedown', (e) => {
      if (this.state !== 'PLAYING') return;
      if (e.button === 0) {
        this.mouse.isDown = true;
      } else if (e.button === 2) {
        e.preventDefault();
        this.triggerEMP();
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouse.isDown = false;
      }
    });

    window.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  toggleChronoWarp(active) {
    if (active && this.chronoEnergy > 10 && !this.isChronoWarping) {
      this.isChronoWarping = true;
      sounds.playTimeWarp(true);
      this.statusBanner.style.opacity = '1';
      this.statusBanner.textContent = 'CHRONO-DILATION ACTIVE';
      this.statusBanner.style.color = '#00f0ff';
    } else if (!active && this.isChronoWarping) {
      this.isChronoWarping = false;
      sounds.playTimeWarp(false);
      this.statusBanner.style.opacity = '0';
    }
  }

  triggerEMP() {
    if (!this.player || this.player.empCooldown > 0) return;
    const cdReduction = 1 - (this.upgrades.emp_cooldown * 0.25);
    this.player.empCooldown = 12 * Math.max(0.4, cdReduction);

    sounds.playEmp();
    this.addScreenShake(15);

    // Shockwave particle ring
    const radius = 350 + (this.upgrades.emp_cooldown * 60);
    for (let a = 0; a < Math.PI * 2; a += 0.15) {
      this.particles.push(new Particle(
        this.player.x,
        this.player.y,
        Math.cos(a) * 14,
        Math.sin(a) * 14,
        '#00f0ff',
        4,
        0.5,
        'spark'
      ));
    }

    // Eliminate nearby enemy projectiles & freeze / stun enemies
    this.enemyBullets = [];
    this.enemies.forEach((enemy) => {
      const dist = Math.hypot(enemy.x - this.player.x, enemy.y - this.player.y);
      if (dist < radius) {
        enemy.takeDamage(120 + this.level * 25, true);
        enemy.stunTimer = 2.5;
        this.floatingTexts.push(new FloatingText('EMP STUNNED', enemy.x, enemy.y - 15, '#00f0ff', 16));
      }
    });
  }

  startGame() {
    this.score = 0;
    this.combo = 0;
    this.comboMultiplier = 1.0;
    this.comboTimer = 0;
    this.wave = 1;
    this.waveTimer = 0;
    this.timeElapsed = 0;
    this.bossActive = false;

    this.level = 1;
    this.exp = 0;
    this.expToNext = 80;

    this.chronoEnergy = 100;
    this.isChronoWarping = false;

    // Reset upgrades
    for (let k in this.upgrades) this.upgrades[k] = 0;

    // Retrieve active character data
    const charData = CHARACTERS.find(c => c.id === this.selectedCharId) || CHARACTERS[0];

    // Entities
    this.player = new Player(this.canvas.width / 2, this.canvas.height / 2, charData);
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.drones = [];

    // Character starting drone perks
    if (charData.stats.startingDrone) {
      const droneCount = typeof charData.stats.startingDrone === 'number' ? charData.stats.startingDrone : 1;
      for (let d = 0; d < droneCount; d++) {
        const angle = d * (Math.PI * 2 / droneCount);
        this.drones.push(new TacticalDrone(this.player, angle));
      }
    }

    this.startScreen.classList.add('hidden');
    this.upgradeScreen.classList.add('hidden');
    this.gameoverScreen.classList.add('hidden');

    this.state = 'PLAYING';
    this.lastTime = performance.now();
    this.startWave(1);
    this.updateHUD();
  }

  startWave(waveNum) {
    this.wave = waveNum;
    this.waveDisplay.textContent = this.wave;
    if (this.wave % 5 === 0) {
      this.bossDisplay.textContent = 'BOSS BATTLE ACTIVE!';
      this.bossDisplay.style.color = '#ff0055';
      this.spawnBoss();
    } else {
      const nextBoss = 5 - (this.wave % 5);
      this.bossDisplay.textContent = `${nextBoss} WAVES TO BOSS`;
      this.bossDisplay.style.color = '#a0aec0';
      this.enemiesToSpawn = 12 + waveNum * 5;
      this.spawnInterval = Math.max(0.35, 1.2 - waveNum * 0.08);
      this.spawnTimer = 0;
    }

    this.floatingTexts.push(new FloatingText(`WAVE ${this.wave} INITIALIZED`, this.canvas.width / 2 - 120, this.canvas.height / 2 - 80, '#00f0ff', 32));
  }

  spawnBoss() {
    this.bossActive = true;
    const boss = new CyberBoss(this.canvas.width / 2, -100, this.wave);
    this.enemies.push(boss);
    this.floatingTexts.push(new FloatingText('WARNING: CYBER-TITAN DETECTED', this.canvas.width / 2 - 190, 160, '#ff0055', 28));
    this.addScreenShake(20);
  }

  addScreenShake(amount) {
    this.screenShake = Math.min(30, this.screenShake + amount);
  }

  addScore(points) {
    const gained = Math.round(points * this.comboMultiplier);
    this.score += gained;
    this.scoreDisplay.textContent = this.score.toString().padStart(6, '0');
  }

  addCombo() {
    this.combo++;
    this.comboTimer = 3.5; // seconds to preserve combo
    this.comboMultiplier = Math.min(5.0, 1.0 + Math.floor(this.combo / 4) * 0.25);
    this.multiplierDisplay.textContent = this.comboMultiplier.toFixed(1);
    this.comboDisplay.textContent = `${this.combo} HIT`;
    this.comboDisplay.style.transform = 'scale(1.25)';
    setTimeout(() => {
      this.comboDisplay.style.transform = 'scale(1.0)';
    }, 150);
  }

  gainExp(amount) {
    this.exp += amount;
    if (this.exp >= this.expToNext) {
      this.exp -= this.expToNext;
      this.level++;
      this.expToNext = Math.round(this.expToNext * 1.35);
      this.triggerUpgrade();
    }
    this.updateHUD();
  }

  triggerUpgrade() {
    this.state = 'UPGRADING';
    sounds.playPowerup();

    // Select 3 random unique upgrades
    const shuffled = [...UPGRADE_POOL].sort(() => 0.5 - Math.random());
    const choices = shuffled.slice(0, 3);

    this.upgradeContainer.innerHTML = '';
    choices.forEach((upg) => {
      const card = document.createElement('div');
      card.className = 'upgrade-card';
      const currentRank = this.upgrades[upg.id] || 0;
      card.innerHTML = `
        <div class="upgrade-icon">${upg.icon}</div>
        <div class="upgrade-title">${upg.name}</div>
        <div class="upgrade-desc">${upg.desc}</div>
        <div class="upgrade-badge">CURRENT LVL: ${currentRank}</div>
      `;
      card.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        this.selectUpgrade(upg.id);
      });
      this.upgradeContainer.appendChild(card);
    });

    this.upgradeScreen.classList.remove('hidden');
  }

  selectUpgrade(upgradeId) {
    if (this.state !== 'UPGRADING') return;
    this.upgrades[upgradeId] = (this.upgrades[upgradeId] || 0) + 1;

    // Apply immediate effects if needed
    if (upgradeId === 'drone') {
      const angle = this.drones.length * (Math.PI * 2 / 3);
      this.drones.push(new TacticalDrone(this.player, angle));
    } else if (upgradeId === 'speed') {
      this.player.speedMultiplier += 0.25;
    } else if (upgradeId === 'stimpack') {
      this.player.maxHp += 25;
      this.player.heal(45, this);
    }

    this.upgradeScreen.classList.add('hidden');
    this.state = 'PLAYING';
    this.lastTime = performance.now(); // Reset timestamp to prevent dt spike
    this.mouse.isDown = false; // Prevent accidental instant fire on resume
    this.updateHUD();
    this.floatingTexts.push(new FloatingText('NEURAL MATRIX ENHANCED', this.player.x - 100, this.player.y - 40, '#00ffaa', 20));
  }

  gameOver() {
    this.state = 'GAMEOVER';
    sounds.playExplosion(true);
    const mins = Math.floor(this.timeElapsed / 60);
    const secs = Math.floor(this.timeElapsed % 60).toString().padStart(2, '0');
    this.gameoverStats.innerHTML = `
      Final Score: <strong style="color: #00f0ff;">${this.score}</strong> | 
      Highest Wave: <strong style="color: #ff007f;">${this.wave}</strong> | 
      Combat Time: <strong>${mins}:${secs}</strong>
    `;
    this.gameoverScreen.classList.remove('hidden');
  }

  updateHUD() {
    if (!this.player) return;
    const hpPct = Math.max(0, (this.player.hp / this.player.maxHp) * 100);
    this.hpBar.style.width = `${hpPct}%`;
    if (this.hpText) {
      this.hpText.textContent = `${Math.ceil(this.player.hp)} / ${this.player.maxHp}`;
    }

    const nrgPct = Math.max(0, (this.chronoEnergy / this.maxChronoEnergy) * 100);
    this.energyBar.style.width = `${nrgPct}%`;

    this.levelDisplay.textContent = this.level;
    this.expText.textContent = `${this.exp} / ${this.expToNext}`;
  }

  loop(currentTime) {
    const rawDt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    if (this.state === 'PLAYING') {
      // Chrono Warp Time Dilation Logic
      if (this.isChronoWarping) {
        const charWarpCostMult = (this.player && this.player.charData && this.player.charData.stats.warpCostMult) || 1.0;
        const drain = (24 * (1 - this.upgrades.chrono_efficiency * 0.2) * charWarpCostMult) * rawDt;
        this.chronoEnergy -= drain;
        if (this.chronoEnergy <= 0) {
          this.chronoEnergy = 0;
          this.toggleChronoWarp(false);
        }
        this.timeScale = 0.25; // Enemies & bullets slowed 4x
      } else {
        const rechargeRate = 14 + (this.upgrades.chrono_efficiency * 6);
        this.chronoEnergy = Math.min(this.maxChronoEnergy, this.chronoEnergy + rechargeRate * rawDt);
        this.timeScale = 1.0;
      }

      this.timeElapsed += rawDt;

      // Combo Decay
      if (this.combo > 0) {
        this.comboTimer -= rawDt;
        if (this.comboTimer <= 0) {
          this.combo = 0;
          this.comboMultiplier = 1.0;
          this.multiplierDisplay.textContent = '1.0';
          this.comboDisplay.textContent = '0 HIT';
        }
      }

      this.update(rawDt, this.timeScale);
      this.updateHUD();
    }

    this.render();
    requestAnimationFrame((t) => this.loop(t));
  }

  update(rawDt, dtScale) {
    const worldDt = rawDt * dtScale;

    // Update Player (Player moves at near full speed during bullet-time!)
    const playerDt = this.isChronoWarping ? rawDt * 0.8 : rawDt;
    this.player.update(playerDt, this);

    // Passive Biomechanic Regen Upgrade
    if (this.upgrades.regen > 0 && this.player.hp > 0 && this.player.hp < this.player.maxHp) {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + (2.5 * this.upgrades.regen) * rawDt);
    }

    // Update Drones
    this.drones.forEach(d => d.update(playerDt, this));

    // Player Shooting
    if (this.mouse.isDown && this.player.canShoot()) {
      this.player.shoot(this);
    }

    // Grid animation
    this.grid.update(worldDt, this.isChronoWarping ? 0.4 : 1.0);

    // Update Bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.update(rawDt); // Player bullets fly at standard speed
      if (b.ricochetLeft > 0 && (b.x <= 0 || b.x >= this.canvas.width || b.y <= 0 || b.y >= this.canvas.height)) {
        if (b.x <= 0 || b.x >= this.canvas.width) b.vx *= -1;
        if (b.y <= 0 || b.y >= this.canvas.height) b.vy *= -1;
        b.ricochetLeft--;
        this.particles.push(new Particle(b.x, b.y, 0, 0, '#00f0ff', 5, 0.2));
      } else if (b.isDead(this.canvas.width, this.canvas.height)) {
        this.bullets.splice(i, 1);
      }
    }

    // Update Enemy Bullets
    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const eb = this.enemyBullets[i];
      eb.update(worldDt);
      // Check collision with player
      const dist = Math.hypot(eb.x - this.player.x, eb.y - this.player.y);
      if (dist < eb.radius + this.player.radius) {
        this.player.takeDamage(eb.damage, this);
        this.enemyBullets.splice(i, 1);
        continue;
      }
      if (eb.isDead(this.canvas.width, this.canvas.height)) {
        this.enemyBullets.splice(i, 1);
      }
    }

    // Update Enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      enemy.update(worldDt, this);

      // Collision with player
      const distToPlayer = Math.hypot(enemy.x - this.player.x, enemy.y - this.player.y);
      if (distToPlayer < enemy.radius + this.player.radius) {
        this.player.takeDamage(enemy.collisionDamage, this);
        if (!enemy.isBoss) {
          enemy.takeDamage(100, false);
        }
      }

      // Check player bullet collisions
      for (let j = this.bullets.length - 1; j >= 0; j--) {
        const b = this.bullets[j];
        const d = Math.hypot(enemy.x - b.x, enemy.y - b.y);
        if (d < enemy.radius + b.radius) {
          enemy.takeDamage(b.damage, b.isCrit);
          b.pierceCount--;

          // Particle burst
          for (let p = 0; p < 4; p++) {
            this.particles.push(new Particle(
              b.x, b.y,
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 6,
              b.isCrit ? '#ffe600' : '#00f0ff',
              2, 0.25, 'spark'
            ));
          }

          if (b.pierceCount < 0) {
            this.bullets.splice(j, 1);
          }
          break;
        }
      }

      if (enemy.isDead()) {
        this.onEnemyDefeated(enemy);
        this.enemies.splice(i, 1);
      }
    }

    // Spawn Enemies
    if (!this.bossActive && this.enemiesToSpawn > 0) {
      this.spawnTimer += worldDt;
      if (this.spawnTimer >= this.spawnInterval) {
        this.spawnTimer = 0;
        this.spawnEnemy();
        this.enemiesToSpawn--;
      }
    } else if (!this.bossActive && this.enemiesToSpawn <= 0 && this.enemies.length === 0) {
      // Wave complete, start next
      this.startWave(this.wave + 1);
    }

    // Update Powerups
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pup = this.powerups[i];
      pup.update(worldDt);
      // Magnetize towards player if close
      const d = Math.hypot(pup.x - this.player.x, pup.y - this.player.y);
      if (d < 160) {
        pup.x += (this.player.x - pup.x) * 0.1;
        pup.y += (this.player.y - pup.y) * 0.1;
      }
      if (d < pup.radius + this.player.radius) {
        pup.apply(this);
        sounds.playPowerup();
        this.powerups.splice(i, 1);
      } else if (pup.isExpired()) {
        this.powerups.splice(i, 1);
      }
    }

    // Particles & Texts
    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update(rawDt);
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].update(rawDt);
      if (this.floatingTexts[i].life <= 0) this.floatingTexts.splice(i, 1);
    }

    // Screen Shake decay
    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - rawDt * 30);
    }
  }

  onEnemyDefeated(enemy) {
    sounds.playExplosion(enemy.isBoss);
    this.addScore(enemy.scoreValue);
    this.addCombo();
    this.gainExp(enemy.expValue);
    this.addScreenShake(enemy.isBoss ? 25 : 6);

    // Death explosion particles
    const particleCount = enemy.isBoss ? 80 : 18;
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * (enemy.isBoss ? 12 : 7) + 2;
      this.particles.push(new Particle(
        enemy.x, enemy.y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        enemy.color,
        Math.random() * 4 + 2,
        Math.random() * 0.4 + 0.3
      ));
    }

    // Siphon Nanites (Leech upgrade & base chance drops)
    const baseDropChance = 0.08; // 8% base drop chance from any enemy
    const leechBonus = this.upgrades.leech * 0.15;
    if (Math.random() < (baseDropChance + leechBonus)) {
      const healAmount = 20 + (this.upgrades.leech * 5);
      this.powerups.push(new NaniteRepair(enemy.x, enemy.y, healAmount));
    }

    // Boss defeat logic
    if (enemy.isBoss) {
      this.bossActive = false;
      this.bossesDefeated++;
      localStorage.setItem('cyber_bosses_defeated', this.bossesDefeated.toString());
      this.floatingTexts.push(new FloatingText('CYBER-TITAN PURGED', this.canvas.width / 2 - 130, this.canvas.height / 2, '#ffe600', 32));

      // Check if newly unlocked characters exist
      const justUnlocked = CHARACTERS.find(c => c.bossesRequired === this.bossesDefeated);
      if (justUnlocked) {
        sounds.playPowerup();
        this.floatingTexts.push(new FloatingText(`PROTOTYPE UNLOCKED: ${justUnlocked.name}`, this.canvas.width / 2 - 200, this.canvas.height / 2 + 50, '#ff007f', 24));
      }

      // Reward multiple repair drops & a Mega Core
      this.powerups.push(new MegaRepairCore(enemy.x, enemy.y));
      for (let k = 0; k < 2; k++) {
        this.powerups.push(new NaniteRepair(enemy.x + (k === 0 ? -45 : 45), enemy.y + 20, 30));
      }
      setTimeout(() => {
        this.startWave(this.wave + 1);
      }, 2000);
    }
  }

  spawnEnemy() {
    // Spawn outside viewport edges
    let x, y;
    const side = Math.floor(Math.random() * 4);
    if (side === 0) { x = Math.random() * this.canvas.width; y = -40; }
    else if (side === 1) { x = this.canvas.width + 40; y = Math.random() * this.canvas.height; }
    else if (side === 2) { x = Math.random() * this.canvas.width; y = this.canvas.height + 40; }
    else { x = -40; y = Math.random() * this.canvas.height; }

    const rand = Math.random();
    if (rand < 0.45) {
      // Swarm drone
      this.enemies.push(new DroneEnemy(x, y, this.wave));
    } else if (rand < 0.8) {
      // Pulsar Shooter
      this.enemies.push(new PulsarEnemy(x, y, this.wave));
    } else {
      // Void Phantom (cloaking dasher)
      this.enemies.push(new PhantomEnemy(x, y, this.wave));
    }
  }

  render() {
    this.ctx.save();
    // Screen shake offset
    if (this.screenShake > 0) {
      const ox = (Math.random() - 0.5) * this.screenShake;
      const oy = (Math.random() - 0.5) * this.screenShake;
      this.ctx.translate(ox, oy);
    }

    // Clear background
    this.ctx.fillStyle = '#030308';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw Cybernetic Grid
    if (this.player) {
      this.grid.draw(this.ctx, this.player.x, this.player.y);
    }

    // Draw Powerups
    this.powerups.forEach(p => p.draw(this.ctx));

    // Draw Enemies
    this.enemies.forEach(e => e.draw(this.ctx));

    // Draw Enemy Bullets
    this.enemyBullets.forEach(eb => eb.draw(this.ctx));

    // Draw Player Bullets
    this.bullets.forEach(b => b.draw(this.ctx));

    // Draw Drones
    this.drones.forEach(d => d.draw(this.ctx));

    // Draw Player
    if (this.player && this.player.hp > 0) {
      this.player.draw(this.ctx, this.mouse);
    }

    // Draw Particles
    this.particles.forEach(p => p.draw(this.ctx));

    // Draw Floating Texts
    this.floatingTexts.forEach(ft => ft.draw(this.ctx));

    // Chrono Warp Visual Distortion overlay
    if (this.isChronoWarping) {
      this.ctx.fillStyle = 'rgba(0, 240, 255, 0.07)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // Vignette edge pulsing
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.lineWidth = 4;
      this.ctx.strokeRect(4, 4, this.canvas.width - 8, this.canvas.height - 8);
    }

    this.ctx.restore();
  }
}

// --- PLAYER CLASS ---
class Player {
  constructor(x, y, charData = CHARACTERS[0]) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 16;
    this.charData = charData;
    this.maxHp = charData.stats.maxHp;
    this.hp = this.maxHp;
    this.baseSpeed = charData.stats.baseSpeed;
    this.speedMultiplier = 1.0;
    this.shootCooldown = 0;
    this.empCooldown = 0;
    this.invulnerableTimer = 0;
  }

  heal(amount, game) {
    if (this.hp <= 0) return;
    const oldHp = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    const restored = Math.round(this.hp - oldHp);
    if (restored > 0) {
      sounds.playHeal();
      game.floatingTexts.push(new FloatingText(`+${restored} HP`, this.x, this.y - 28, '#00ffaa', 22));
      // Healing pulse particles around ship
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 4 + 2;
        game.particles.push(new Particle(
          this.x, this.y,
          Math.cos(a) * spd,
          Math.sin(a) * spd,
          '#00ffaa', 3, 0.45, 'spark'
        ));
      }
    }
  }

  canShoot() {
    return this.shootCooldown <= 0;
  }

  shoot(game) {
    const charFireRateBonus = (this.charData.stats.fireRateBonus || 0);
    const rateMod = 1 / (1 + game.upgrades.rapidfire * 0.35 + charFireRateBonus);
    this.shootCooldown = 0.16 * rateMod;

    sounds.playLaser(850 + Math.random() * 80, 0.08);

    const angle = Math.atan2(game.mouse.y - this.y, game.mouse.x - this.x);
    const charMultishot = (this.charData.stats.multishotBonus || 0);
    const bulletsCount = 1 + game.upgrades.multishot + charMultishot;
    const spread = 0.16; // radians
    const startAngle = angle - (spread * (bulletsCount - 1)) / 2;

    const charCritBonus = this.charData.id === 'swarm' ? 0.15 : 0;
    const charDmgBonus = (this.charData.stats.bulletDamageBonus || 0);
    const charPierceBonus = this.charData.id === 'phantom' ? 1 : 0;

    for (let i = 0; i < bulletsCount; i++) {
      const curAngle = startAngle + i * spread;
      const vx = Math.cos(curAngle) * 920;
      const vy = Math.sin(curAngle) * 920;
      const isCrit = Math.random() < (game.upgrades.critical * 0.25 + charCritBonus);
      const dmg = Math.max(10, (32 + charDmgBonus + game.level * 4) * (isCrit ? 2.5 : 1.0));
      const pierce = game.upgrades.piercing + charPierceBonus;
      const ricochet = game.upgrades.ricochet > 0 ? 1 : 0;

      game.bullets.push(new PlayerBullet(this.x, this.y, vx, vy, dmg, isCrit, pierce, ricochet));
    }

    // Recoil particle
    game.particles.push(new Particle(
      this.x - Math.cos(angle) * 12,
      this.y - Math.sin(angle) * 12,
      -Math.cos(angle) * 3,
      -Math.sin(angle) * 3,
      this.charData.stats.color || '#00f0ff', 2.5, 0.15, 'spark'
    ));
  }

  takeDamage(amount, game) {
    if (this.invulnerableTimer > 0) return;
    this.hp -= amount;
    this.invulnerableTimer = 0.4;
    sounds.playHit();
    game.addScreenShake(12);

    game.floatingTexts.push(new FloatingText(`-${amount}`, this.x, this.y - 20, '#ff0055', 18));

    if (this.hp <= 0) {
      this.hp = 0;
      game.gameOver();
    }
  }

  update(dt, game) {
    // Movement input
    let moveX = 0;
    let moveY = 0;
    if (game.keys['w'] || game.keys['arrowup']) moveY -= 1;
    if (game.keys['s'] || game.keys['arrowdown']) moveY += 1;
    if (game.keys['a'] || game.keys['arrowleft']) moveX -= 1;
    if (game.keys['d'] || game.keys['arrowright']) moveX += 1;

    // Normalize diagonal
    if (moveX !== 0 && moveY !== 0) {
      moveX *= 0.7071;
      moveY *= 0.7071;
    }

    const currentSpeed = this.baseSpeed * this.speedMultiplier;
    this.vx += (moveX * currentSpeed - this.vx) * 14 * dt;
    this.vy += (moveY * currentSpeed - this.vy) * 14 * dt;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Viewport clamps
    this.x = Math.max(this.radius, Math.min(game.canvas.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(game.canvas.height - this.radius, this.y));

    // Timers
    if (this.shootCooldown > 0) this.shootCooldown -= dt;
    if (this.empCooldown > 0) this.empCooldown -= dt;
    if (this.invulnerableTimer > 0) this.invulnerableTimer -= dt;

    // Engine exhaust particles
    if (Math.hypot(this.vx, this.vy) > 30) {
      const angle = Math.atan2(this.vy, this.vx) + Math.PI;
      game.particles.push(new Particle(
        this.x + Math.cos(angle) * 12,
        this.y + Math.sin(angle) * 12,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        this.charData.stats.color || '#00f0ff',
        2.5,
        0.2
      ));
    }
  }

  draw(ctx, mouse) {
    ctx.save();
    ctx.translate(this.x, this.y);

    // Aim rotation
    const aimAngle = Math.atan2(mouse.y - this.y, mouse.x - this.x);
    ctx.rotate(aimAngle);

    // Invulnerability blink
    if (this.invulnerableTimer > 0 && Math.floor(Date.now() / 50) % 2 === 0) {
      ctx.globalAlpha = 0.3;
    }

    const color = this.charData.stats.color || '#00f0ff';
    const coreColor = this.charData.stats.coreColor || '#ff007f';
    const shape = this.charData.stats.shape || 'arrow';

    ctx.strokeStyle = color;
    ctx.fillStyle = '#06101e';
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 15;
    ctx.shadowColor = color;

    if (shape === 'titan') {
      // Bulky Dreadnought Wings
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(6, -18);
      ctx.lineTo(-15, -16);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-15, 16);
      ctx.lineTo(6, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wing Armor Plates
      ctx.strokeStyle = '#ffe600';
      ctx.strokeRect(-12, -14, 6, 6);
      ctx.strokeRect(-12, 8, 6, 6);
    } else if (shape === 'wraith') {
      // Sleek Forward Swept Interceptor
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(8, -10);
      ctx.lineTo(-12, -18);
      ctx.lineTo(-6, -6);
      ctx.lineTo(-12, 0);
      ctx.lineTo(-6, 6);
      ctx.lineTo(-12, 18);
      ctx.lineTo(8, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'hive') {
      // Hexagonal Carrier Core
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const hx = Math.cos(a) * 16;
        const hy = Math.sin(a) * 16;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Forward Pointers
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
    } else if (shape === 'phantom') {
      // Dark Needle Dart
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(-16, -11);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-16, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Standard Arrowhead (Vanguard)
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-14, -13);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Core Reactor
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fillStyle = coreColor;
    ctx.shadowColor = coreColor;
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.restore();
  }
}

// --- PLAYER BULLET ---
class PlayerBullet {
  constructor(x, y, vx, vy, damage, isCrit = false, pierce = 0, ricochet = 0) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = 4;
    this.damage = damage;
    this.isCrit = isCrit;
    this.pierceCount = pierce;
    this.ricochetLeft = ricochet;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }

  isDead(w, h) {
    return this.x < -20 || this.x > w + 20 || this.y < -20 || this.y > h + 20;
  }

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = this.isCrit ? '#ffe600' : '#00f0ff';
    ctx.shadowBlur = this.isCrit ? 16 : 8;
    ctx.shadowColor = this.isCrit ? '#ffe600' : '#00f0ff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// --- ENEMY BULLET ---
class EnemyBullet {
  constructor(x, y, vx, vy, damage = 14, color = '#ff0055') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = 4.5;
    this.damage = damage;
    this.color = color;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }

  isDead(w, h) {
    return this.x < -30 || this.x > w + 30 || this.y < -30 || this.y > h + 30;
  }

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// --- BASE ENEMY ---
class Enemy {
  constructor(x, y, radius, hp, color, scoreValue, expValue) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.maxHp = hp;
    this.hp = hp;
    this.color = color;
    this.scoreValue = scoreValue;
    this.expValue = expValue;
    this.collisionDamage = 20;
    this.stunTimer = 0;
    this.isBoss = false;
  }

  takeDamage(dmg, isCrit) {
    this.hp -= dmg;
    sounds.playHit();
  }

  isDead() {
    return this.hp <= 0;
  }
}

// --- ENEMY 1: SWARM DRONE (Fast Kamikaze) ---
class DroneEnemy extends Enemy {
  constructor(x, y, wave) {
    super(x, y, 12, 35 + wave * 8, '#ff0055', 75, 18);
    this.speed = 170 + Math.random() * 40 + wave * 5;
    this.collisionDamage = 18;
  }

  update(dt, game) {
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      return;
    }
    const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);
    this.x += Math.cos(angle) * this.speed * dt;
    this.y += Math.sin(angle) * this.speed * dt;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = this.color;
    ctx.fillStyle = '#220011';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;

    // Diamond shape
    ctx.beginPath();
    ctx.moveTo(0, -this.radius);
    ctx.lineTo(this.radius, 0);
    ctx.lineTo(0, this.radius);
    ctx.lineTo(-this.radius, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// --- ENEMY 2: PULSAR ENEMY (Ranged Shooter) ---
class PulsarEnemy extends Enemy {
  constructor(x, y, wave) {
    super(x, y, 18, 70 + wave * 16, '#9900ff', 140, 35);
    this.speed = 90 + wave * 4;
    this.shootTimer = 1.2 + Math.random() * 0.8;
  }

  update(dt, game) {
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      return;
    }
    // Maintain stand-off distance
    const dist = Math.hypot(game.player.x - this.x, game.player.y - this.y);
    const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);

    if (dist > 320) {
      this.x += Math.cos(angle) * this.speed * dt;
      this.y += Math.sin(angle) * this.speed * dt;
    } else if (dist < 200) {
      this.x -= Math.cos(angle) * this.speed * dt;
      this.y -= Math.sin(angle) * this.speed * dt;
    }

    // Shoot pulse rings
    this.shootTimer -= dt;
    if (this.shootTimer <= 0) {
      this.shootTimer = 2.0;
      sounds.playLaser(420, 0.1);
      const bulletSpeed = 240;
      game.enemyBullets.push(new EnemyBullet(
        this.x, this.y,
        Math.cos(angle) * bulletSpeed,
        Math.sin(angle) * bulletSpeed,
        18,
        '#9900ff'
      ));
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = this.color;
    ctx.fillStyle = '#18002a';
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;

    // Hexagonal crystal
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const hx = Math.cos(a) * this.radius;
      const hy = Math.sin(a) * this.radius;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// --- ENEMY 3: PHANTOM DASHER (Cloaks & Dashes) ---
class PhantomEnemy extends Enemy {
  constructor(x, y, wave) {
    super(x, y, 15, 60 + wave * 12, '#ffaa00', 160, 40);
    this.speed = 130;
    this.dashTimer = 2.2;
    this.isDashing = false;
    this.dashVx = 0;
    this.dashVy = 0;
  }

  update(dt, game) {
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      return;
    }

    this.dashTimer -= dt;
    if (this.dashTimer <= 0 && !this.isDashing) {
      // Initiate hyper dash
      this.isDashing = true;
      const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);
      this.dashVx = Math.cos(angle) * 580;
      this.dashVy = Math.sin(angle) * 580;
      this.dashTimer = 0.45; // Dash duration
    } else if (this.isDashing) {
      this.x += this.dashVx * dt;
      this.y += this.dashVy * dt;
      if (this.dashTimer <= 0) {
        this.isDashing = false;
        this.dashTimer = 2.5;
      }
    } else {
      const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);
      this.x += Math.cos(angle) * this.speed * dt;
      this.y += Math.sin(angle) * this.speed * dt;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.globalAlpha = this.isDashing ? 0.9 : 0.45;
    ctx.strokeStyle = this.color;
    ctx.fillStyle = '#2b1a00';
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = this.isDashing ? 20 : 6;
    ctx.shadowColor = this.color;

    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// --- MULTI-PHASE BOSS: CYBER-TITAN ---
class CyberBoss extends Enemy {
  constructor(x, y, wave) {
    super(x, y, 48, 1200 + wave * 600, '#ff0055', 2500, 300);
    this.isBoss = true;
    this.collisionDamage = 45;
    this.phase = 1;
    this.attackTimer = 1.0;
    this.spiralAngle = 0;
    this.targetY = 160;
  }

  update(dt, game) {
    // Entrance descent
    if (this.y < this.targetY) {
      this.y += 120 * dt;
      return;
    }

    // Hover side to side
    this.x += Math.sin(performance.now() * 0.0018) * 110 * dt;

    // Phase threshold
    if (this.hp < this.maxHp * 0.5 && this.phase === 1) {
      this.phase = 2;
      this.color = '#ffe600';
      game.floatingTexts.push(new FloatingText('PHASE 2: OVERDRIVE UNLEASHED', this.x - 140, this.y - 60, '#ffe600', 24));
      game.addScreenShake(20);
    }

    this.attackTimer -= dt;
    if (this.attackTimer <= 0) {
      this.executeAttack(game);
      this.attackTimer = this.phase === 1 ? 0.9 : 0.45;
    }
  }

  executeAttack(game) {
    sounds.playLaser(300, 0.12);
    if (this.phase === 1) {
      // Radial ring burst
      const count = 12;
      for (let i = 0; i < count; i++) {
        const a = (i * Math.PI * 2) / count + this.spiralAngle;
        const spd = 200;
        game.enemyBullets.push(new EnemyBullet(
          this.x, this.y,
          Math.cos(a) * spd,
          Math.sin(a) * spd,
          16,
          this.color
        ));
      }
      this.spiralAngle += 0.2;
    } else {
      // Phase 2: Double Spiral Barrage
      for (let offset = 0; offset < 2; offset++) {
        const a = this.spiralAngle + offset * Math.PI;
        const spd = 260;
        game.enemyBullets.push(new EnemyBullet(
          this.x, this.y,
          Math.cos(a) * spd,
          Math.sin(a) * spd,
          18,
          '#ffe600'
        ));
      }
      this.spiralAngle += 0.35;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = this.color;
    ctx.fillStyle = '#1c0512';
    ctx.lineWidth = 4;
    ctx.shadowBlur = 25;
    ctx.shadowColor = this.color;

    // Cyber Titan Core Frame
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orbiting wing segments
    const time = performance.now() * 0.003;
    for (let i = 0; i < 4; i++) {
      const a = time + (i * Math.PI) / 2;
      const wx = Math.cos(a) * (this.radius + 18);
      const wy = Math.sin(a) * (this.radius + 18);
      ctx.beginPath();
      ctx.arc(wx, wy, 8, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    // Boss HP bar above head
    ctx.restore();
    ctx.save();
    const barW = 160;
    const barH = 8;
    const hpPct = Math.max(0, this.hp / this.maxHp);
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(this.x - barW / 2, this.y - this.radius - 24, barW, barH);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.fillRect(this.x - barW / 2, this.y - this.radius - 24, barW * hpPct, barH);
    ctx.restore();
  }
}

// --- TACTICAL DRONE (COMPANION PET) ---
class TacticalDrone {
  constructor(player, baseAngle) {
    this.player = player;
    this.baseAngle = baseAngle;
    this.dist = 45;
    this.x = player.x;
    this.y = player.y;
    this.shootTimer = 0.5;
  }

  update(dt, game) {
    this.baseAngle += dt * 3.0;
    this.x = this.player.x + Math.cos(this.baseAngle) * this.dist;
    this.y = this.player.y + Math.sin(this.baseAngle) * this.dist;

    this.shootTimer -= dt;
    if (this.shootTimer <= 0 && game.enemies.length > 0) {
      this.shootTimer = 0.45;
      // Target nearest enemy
      let closest = null;
      let minD = 9999;
      game.enemies.forEach((e) => {
        const d = Math.hypot(e.x - this.x, e.y - this.y);
        if (d < minD) {
          minD = d;
          closest = e;
        }
      });

      if (closest && minD < 420) {
        sounds.playLaser(1100, 0.05);
        const a = Math.atan2(closest.y - this.y, closest.x - this.x);
        game.bullets.push(new PlayerBullet(this.x, this.y, Math.cos(a) * 950, Math.sin(a) * 950, 18, false, 0));
      }
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = '#00ffaa';
    ctx.fillStyle = '#003322';
    ctx.lineWidth = 1.8;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00ffaa';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// --- POWERUP: NANITE REPAIR DROP ---
class NaniteRepair {
  constructor(x, y, healAmount = 25) {
    this.x = x;
    this.y = y;
    this.radius = 9;
    this.healAmount = healAmount;
    this.life = 15; // lasts 15 seconds
    this.pulse = 0;
  }

  update(dt) {
    this.life -= dt;
    this.pulse += dt * 5;
  }

  isExpired() {
    return this.life <= 0;
  }

  apply(game) {
    game.player.heal(this.healAmount, game);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    const scale = 1 + Math.sin(this.pulse) * 0.15;
    ctx.scale(scale, scale);

    // Glowing outer aura
    ctx.strokeStyle = '#00ffaa';
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 14;
    ctx.shadowColor = '#00ffaa';
    ctx.beginPath();
    ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
    ctx.stroke();

    // Cross / Health symbol
    ctx.fillStyle = '#00ffaa';
    ctx.fillRect(-2.5, -7, 5, 14);
    ctx.fillRect(-7, -2.5, 14, 5);
    ctx.restore();
  }
}

// --- POWERUP: MEGA REPAIR CORE (HIGH VALUE DROP) ---
class MegaRepairCore {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 16;
    this.healAmount = 60;
    this.life = 20;
    this.rot = 0;
  }

  update(dt) {
    this.life -= dt;
    this.rot += dt * 3;
  }

  isExpired() {
    return this.life <= 0;
  }

  apply(game) {
    game.player.heal(this.healAmount, game);
    game.floatingTexts.push(new FloatingText('MEGA CORE ABSORBED!', this.x - 70, this.y - 45, '#ffe600', 22));
    game.addScreenShake(8);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);

    // Diamond rotating shield
    ctx.strokeStyle = '#ffe600';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#00ffaa';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-12, -12, 24, 24);

    // Inner bright medical heart/cross
    ctx.fillStyle = '#00ffaa';
    ctx.fillRect(-3, -9, 6, 18);
    ctx.fillRect(-9, -3, 18, 6);
    ctx.restore();
  }
}

// --- BOOTSTRAP INSTANCE ---
window.addEventListener('load', () => {
  new Game();
});