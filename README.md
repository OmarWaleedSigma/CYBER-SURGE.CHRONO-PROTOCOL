# ⚡ CYBER-SURGE: CHRONO PROTOCOL ⚡
> **Genre:** Cyberpunk Synthwave Bullet-Hell Rogue-lite  
> **Platform:** Any modern web browser (Zero dependencies, instant offline play)

---

### 🛠️ Tech Stack & Structure
* **React 19 + Vite**: Modern, high-speed build system utilizing **pure JavaScript (`.jsx`)** — zero TypeScript.
* **Component Architecture**:
  * [`src/App.jsx`](file:///d:/Omar/My Games With Antigravity/2/src/App.jsx): Master lifecycle and state coordinator
  * [`src/components/StartMenu.jsx`](file:///d:/Omar/My Games With Antigravity/2/src/components/StartMenu.jsx): Character selection carousel & boss unlocks
  * [`src/components/HUD.jsx`](file:///d:/Omar/My Games With Antigravity/2/src/components/HUD.jsx): Realtime Vital Integrity, Energy & Combo indicators
  * [`src/components/UpgradeModal.jsx`](file:///d:/Omar/My Games With Antigravity/2/src/components/UpgradeModal.jsx): Cyberware matrix chip selection
  * [`src/components/GameOverModal.jsx`](file:///d:/Omar/My Games With Antigravity/2/src/components/GameOverModal.jsx): Run report & chassis change actions
  * [`src/engine/gameEngine.js`](file:///d:/Omar/My Games With Antigravity/2/src/engine/gameEngine.js): 60-144 FPS arcade vector physics & bullet hell engine
  * [`src/engine/sound.js`](file:///d:/Omar/My Games With Antigravity/2/src/engine/sound.js): Algorithmic Web Audio synthesizer

---

### 🌐 Deploying to Vercel (1-Click Ready)
This project is configured with [`vercel.json`](file:///d:/Omar/My Games With Antigravity/2/vercel.json) for instantaneous deployment to Vercel:

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "CYBER-SURGE: CHRONO PROTOCOL"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
   - Import your GitHub repository.
   - Vercel automatically detects **Vite** with build command `npm run build` and output directory `dist`.
   - Click **Deploy** — your live link is ready in seconds!

### 🎮 Controls & Features
* **`W`, `A`, `S`, `D`** or **Arrow Keys**: Maneuver your ship
* **`Mouse Aim & Left Click`**: Hyper-plasma auto/manual fire
* **`SPACEBAR` (Hold)**: **Chrono-Warp (Bullet-Time Dilation)** — slows world time by 75% while you maneuver freely to weave through bullet hell patterns!
* **`Right Click`**: **EMP Shockwave Blast** — obliterates incoming enemy projectiles and stuns nearby targets in a massive shockwave ring.
* **`Fullscreen Toggle (⛶ Button)`**: One-click borderless immersive fullscreen mode.

---

### 🚀 Character Roster & Progression System
Select your chassis before deploying into the simulation. Defeating **Cyber-Titans (Bosses)** permanently saves your progress and unlocks advanced combat prototypes!

1. **🚀 VANGUARD-01 (Base 1)**:
   - Balanced assault chassis, dual rapid pulse lasers, standard chrono-warp capacitor.
2. **⏳ CHRONO-WRAITH (Base 2)**:
   - Hyper-speed interceptor (+35% maneuvering speed, 40% reduced chrono-dilation energy drain) with sleek forward-swept wings.
3. **🛡️ TITAN-AEGIS (Base 3)**:
   - Heavy armored platform boasting 160 HP, inherent +1 multishot bullet spread, and heavy plated dreadnought hull.
4. **🛸 HIVE-SENTINEL (Unlocked at 1 Titan Defeat)**:
   - Tactical drone carrier deploying with **2 Sentinel companion drones** orbiting right from the start + 15% inherent critical strike chance.
5. **⚡ VOID-PHANTOM (Unlocked at 2 Titan Defeats)**:
   - Dark energy particle shredder with **+45% attack speed** and **built-in armor penetration**.

---

### 🚀 Core Mechanics & Features
1. **Dynamic Web Audio Synthesizer**: Fully algorithmic retro synthwave basslines, arpeggios, laser zaps, heal chimes, and impact reverberations created dynamically via Web Audio API oscillators (no external MP3/WAV assets needed!).
2. **Complete Healing & Sustenance System**:
   - **Nanite Repair Packs**: Regular hostiles have a baseline chance to drop glowing medical nanite modules that magnetize towards your ship.
   - **Mega Repair Cores**: Vanquished Cyber-Titans drop massive repair cores restoring +60 HP with screen feedback.
   - **Nano-Stim Injector Chip**: Level-up upgrade that instantly restores +45 HP and permanently raises maximum ship hull integrity by +25 HP.
   - **Biomechanic Regen Chip**: Autonomous repair matrix continuously regenerates +2.5 HP every second.
   - **Siphon Converter Upgrade**: Dramatically increases heal pack drop rate from defeated enemies.
3. **Procedural Roguelite Matrix Upgrades**: Level up by collecting neon combat data to build wild synergy builds:
   - *Split-Stream Multishot*
   - *Nanite Matrix Ricochet*
   - *Sentinel Orbiting Combat Drones*
   - *Nano-Stim Injector & Biomechanic Regen*
   - *Siphon Health Nanites*
   - *Zero-Point EMP Accelerators*
   - *Deathblow Critical Strikes*
4. **Escalating Threat Waves & Multi-Phase Titan Bosses**: Face Kamikaze Swarms, Pulsar Beam Snipers, Cloaked Dash Phantoms, and multi-stage Cyber-Titans with spiraling bullet rings!
