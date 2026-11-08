// Comprehensive Character Roster (32+ Unique Combat Chassis)
// Grouped by Tech Archetypes with distinct visual shapes, weapon mechanics, and stat balances

export const CHARACTERS = [
  // --- BASE CHASSIS (UNLOCKED BY DEFAULT - 0 BOSSES REQUIRED) ---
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
      startingDrone: 0,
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
    desc: 'Specialized chronomancer with 40% increased warp efficiency and hyper-speed thrusters, but fragile hull.',
    perk: '+35% SPEED • 40% TIME-WARP EFFICIENCY • 80 HP',
    stats: {
      color: '#00ffaa',
      coreColor: '#00f0ff',
      maxHp: 80,
      baseSpeed: 480,
      fireRateBonus: 0.15,
      bulletDamageBonus: -4,
      multishotBonus: 0,
      startingDrone: 0,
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
      startingDrone: 0,
      warpCostMult: 1.2,
      shape: 'titan'
    }
  },
  {
    id: 'laser_scout',
    name: 'PHOTON-STALKER',
    subtitle: 'High-Frequency Beam Scout',
    icon: '⚡',
    bossesRequired: 0,
    desc: 'Rapid reconnaissance vessel optimized for sustained light plasma barrages and responsive steering.',
    perk: '+20% ATTACK SPEED • +10% MOVEMENT SPEED',
    stats: {
      color: '#00e1ff',
      coreColor: '#ffffff',
      maxHp: 90,
      baseSpeed: 420,
      fireRateBonus: 0.2,
      bulletDamageBonus: -2,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.95,
      shape: 'phantom'
    }
  },

  // --- EARLY BOSS UNLOCKS (1-3 BOSSES DEFEATED) ---
  {
    id: 'swarm',
    name: 'HIVE-SENTINEL',
    subtitle: 'Drone Carrier Mastermind',
    icon: '🛸',
    bossesRequired: 1,
    desc: 'Deploys onto the battlefield escorted by two automated Sentinel companion drones.',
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
    id: 'blaze_core',
    name: 'INFERNO-CORE',
    subtitle: 'Overclocked Thermal Burner',
    icon: '🔥',
    bossesRequired: 1,
    desc: 'Thermal reactors pump superheated matter into projectiles for devastating burst damage.',
    perk: '+10 BULLET DAMAGE • +15% BULLET VELOCITY',
    stats: {
      color: '#ff4400',
      coreColor: '#ffe600',
      maxHp: 105,
      baseSpeed: 370,
      fireRateBonus: -0.05,
      bulletDamageBonus: 10,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 1.05,
      shape: 'titan'
    }
  },
  {
    id: 'phantom',
    name: 'VOID-PHANTOM',
    subtitle: 'Stealth Particle Shredder',
    icon: '🗡️',
    bossesRequired: 2,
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
      startingDrone: 0,
      warpCostMult: 0.8,
      shape: 'phantom'
    }
  },
  {
    id: 'nanite_medic',
    name: 'MEDIC-SURGE',
    subtitle: 'Automated Repair Frigate',
    icon: '💉',
    bossesRequired: 2,
    desc: 'Equipped with synthetic bioreactors that automatically purify and stitch damaged hull plating.',
    perk: '+120 MAX HP • DROPS MORE FREQUENT REPAIR NANITES',
    stats: {
      color: '#00ff77',
      coreColor: '#ffffff',
      maxHp: 120,
      baseSpeed: 360,
      fireRateBonus: 0,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.9,
      shape: 'hive'
    }
  },
  {
    id: 'cyclone',
    name: 'CYCLONE-MK4',
    subtitle: 'Vortex Spread Cruiser',
    icon: '🌀',
    bossesRequired: 3,
    desc: 'Fires heavy radial twin spread bursts, obliterating encroaching swarm waves instantly.',
    perk: '+2 INHERENT MULTISHOT • WIDE CONE SPREAD',
    stats: {
      color: '#00bbff',
      coreColor: '#ff00aa',
      maxHp: 110,
      baseSpeed: 350,
      fireRateBonus: -0.15,
      bulletDamageBonus: 4,
      multishotBonus: 2,
      startingDrone: 0,
      warpCostMult: 1.1,
      shape: 'titan'
    }
  },
  {
    id: 'plasma_ninja',
    name: 'SHADOW-SPECTRE',
    subtitle: 'Covert Velocity Raider',
    icon: '🥷',
    bossesRequired: 3,
    desc: 'Aerodynamic carbon-composite airframe granting ultra-maneuverability and boosted critical strikes.',
    perk: '+40% SPEED • +30% CRITICAL HIT CHANCE',
    stats: {
      color: '#7000ff',
      coreColor: '#00f0ff',
      maxHp: 85,
      baseSpeed: 500,
      fireRateBonus: 0.1,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.7,
      shape: 'wraith'
    }
  },

  // --- MID-TIER BOSS UNLOCKS (4-7 BOSSES DEFEATED) ---
  {
    id: 'emp_overlord',
    name: 'PULSE-OVERLORD',
    subtitle: 'Electromagnetic Field Disruptor',
    icon: '💥',
    bossesRequired: 4,
    desc: 'Zero-point magnetic condenser cuts EMP blast cooldown in half and widens shockwave radius.',
    perk: '-50% EMP COOLDOWN • +40% EMP RADIUS',
    stats: {
      color: '#ffe600',
      coreColor: '#00f0ff',
      maxHp: 105,
      baseSpeed: 390,
      fireRateBonus: 0.05,
      bulletDamageBonus: 2,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.85,
      shape: 'arrow'
    }
  },
  {
    id: 'dread_bastion',
    name: 'IRON-FORTRESS',
    subtitle: 'Super-Heavy Citadel Cruiser',
    icon: '🏰',
    bossesRequired: 4,
    desc: 'Impenetrable tungsten plating absorbs immense punishment without compromising core reactor stability.',
    perk: '200 MAX HP • HIGH COLLISION RESISTANCE',
    stats: {
      color: '#94a3b8',
      coreColor: '#ff0055',
      maxHp: 200,
      baseSpeed: 300,
      fireRateBonus: -0.2,
      bulletDamageBonus: 12,
      multishotBonus: 1,
      startingDrone: 0,
      warpCostMult: 1.3,
      shape: 'titan'
    }
  },
  {
    id: 'warp_weaver',
    name: 'TEMPORAL-WEAVER',
    subtitle: 'Chrono Rift Controller',
    icon: '🌌',
    bossesRequired: 5,
    desc: 'Bends space-time continuum effortlessly; time-dilation warp consumes 60% less energy.',
    perk: '60% CHRONO-WARP EFFICIENCY • RAPID RECHARGE',
    stats: {
      color: '#38bdf8',
      coreColor: '#c084fc',
      maxHp: 95,
      baseSpeed: 410,
      fireRateBonus: 0.1,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.4,
      shape: 'wraith'
    }
  },
  {
    id: 'armada_lead',
    name: 'SWARM-FLEET',
    subtitle: 'Automated Drone Flagship',
    icon: '👑',
    bossesRequired: 5,
    desc: 'Deploys directly with 3 orbiting auto-targeting Sentinel defense drones.',
    perk: 'STARTS WITH 3 SENTINEL DRONES • 110 HP',
    stats: {
      color: '#ec4899',
      coreColor: '#facc15',
      maxHp: 110,
      baseSpeed: 370,
      fireRateBonus: 0,
      bulletDamageBonus: 0,
      multishotBonus: 0,
      startingDrone: 3,
      warpCostMult: 0.95,
      shape: 'hive'
    }
  },
  {
    id: 'plasma_reaper',
    name: 'PLASMA-REAPER',
    subtitle: 'Annihilation Rail-Fighter',
    icon: '☠️',
    bossesRequired: 6,
    desc: 'Fires high-caliber plasma bolts that natively pierce up to 2 targets in succession.',
    perk: 'INHERENT +2 PENETRATION • +8 BULLET DAMAGE',
    stats: {
      color: '#ef4444',
      coreColor: '#f59e0b',
      maxHp: 95,
      baseSpeed: 400,
      fireRateBonus: 0.15,
      bulletDamageBonus: 8,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.9,
      shape: 'phantom'
    }
  },
  {
    id: 'speed_demon',
    name: 'VELOCITY-EX',
    subtitle: 'Supersonic Kinetic Dart',
    icon: '🏎️',
    bossesRequired: 6,
    desc: 'The fastest chassis in existence, capable of breaking conventional barrier speeds.',
    perk: '+60% FLIGHT SPEED • INSTANT DIRECTION SHIFTS',
    stats: {
      color: '#22c55e',
      coreColor: '#06b6d4',
      maxHp: 75,
      baseSpeed: 580,
      fireRateBonus: 0.25,
      bulletDamageBonus: -3,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.65,
      shape: 'wraith'
    }
  },
  {
    id: 'scatter_king',
    name: 'GATLING-SURGE',
    subtitle: 'Rotary Rotary Vulcan Interceptor',
    icon: '💥',
    bossesRequired: 7,
    desc: 'Chamber rotary laser cannons emit high-rate wall-of-lead volleys.',
    perk: '+60% ATTACK SPEED • +1 MULTISHOT',
    stats: {
      color: '#fbbf24',
      coreColor: '#dc2626',
      maxHp: 100,
      baseSpeed: 380,
      fireRateBonus: 0.6,
      bulletDamageBonus: -2,
      multishotBonus: 1,
      startingDrone: 0,
      warpCostMult: 1.0,
      shape: 'arrow'
    }
  },
  {
    id: 'nano_vampire',
    name: 'BLOOD-SIPHON',
    subtitle: 'Organic Metal Harvester',
    icon: '🩸',
    bossesRequired: 7,
    desc: 'Harvests life energy from downed hostile targets, replenishing hull structural integrity.',
    perk: 'HIGH NANITE DROP RATE • +10 HP PER DROP',
    stats: {
      color: '#e11d48',
      coreColor: '#ffe4e6',
      maxHp: 105,
      baseSpeed: 390,
      fireRateBonus: 0.1,
      bulletDamageBonus: 3,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.9,
      shape: 'phantom'
    }
  },

  // --- ADVANCED VETERAN CHASSIS (8-12 BOSSES DEFEATED) ---
  {
    id: 'cyber_valkyrie',
    name: 'VALKYRIE-PRIME',
    subtitle: 'Elite Strike Superiority Craft',
    icon: '⚔️',
    bossesRequired: 8,
    desc: 'Balanced pinnacle of offensive aerospace engineering. Excels across all combat vectors.',
    perk: '+15% SPEED • +25% FIRE RATE • +1 MULTISHOT',
    stats: {
      color: '#60a5fa',
      coreColor: '#f43f5e',
      maxHp: 115,
      baseSpeed: 440,
      fireRateBonus: 0.25,
      bulletDamageBonus: 4,
      multishotBonus: 1,
      startingDrone: 0,
      warpCostMult: 0.8,
      shape: 'arrow'
    }
  },
  {
    id: 'supernova',
    name: 'SUPERNOVA-00',
    subtitle: 'Stellar Fusion Prototype',
    icon: '☀️',
    bossesRequired: 8,
    desc: 'Harnesses miniature fusion cores to unleash searing high-intensity sunburst bolts.',
    perk: '+15 BULLET DAMAGE • +20% CRIT CHANCE',
    stats: {
      color: '#f97316',
      coreColor: '#fef08a',
      maxHp: 110,
      baseSpeed: 390,
      fireRateBonus: 0.1,
      bulletDamageBonus: 15,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.9,
      shape: 'titan'
    }
  },
  {
    id: 'mirage_phantom',
    name: 'MIRAGE-DECOY',
    subtitle: 'Holographic Disruption Craft',
    icon: '👥',
    bossesRequired: 9,
    desc: 'Emits deceptive sensor signatures; enemies experience targeting inaccuracy.',
    perk: '+35% DODGE INVULNERABILITY • HIGH AGILITY',
    stats: {
      color: '#a855f7',
      coreColor: '#06b6d4',
      maxHp: 90,
      baseSpeed: 470,
      fireRateBonus: 0.2,
      bulletDamageBonus: 1,
      multishotBonus: 0,
      startingDrone: 1,
      warpCostMult: 0.7,
      shape: 'wraith'
    }
  },
  {
    id: 'arc_storm',
    name: 'ARC-THUNDER',
    subtitle: 'Tesla Storm Battery',
    icon: '🌩️',
    bossesRequired: 9,
    desc: 'Discharges crackling lightning sparks that electrocute surrounding drone formations.',
    perk: '+30% CRIT DAMAGE • FASTER PROJECTILE VELOCITY',
    stats: {
      color: '#38bdf8',
      coreColor: '#ffffff',
      maxHp: 100,
      baseSpeed: 410,
      fireRateBonus: 0.3,
      bulletDamageBonus: 5,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.8,
      shape: 'phantom'
    }
  },
  {
    id: 'omega_dread',
    name: 'LEVIATHAN-X',
    subtitle: 'Apex Behemoth Battleship',
    icon: '🐋',
    bossesRequired: 10,
    desc: 'A floating dreadnought monstrosity. Shrugs off boss ordnance with 220 Max HP.',
    perk: '220 MAX HP • +2 MULTISHOT • DENSE BULLET WALL',
    stats: {
      color: '#0284c7',
      coreColor: '#e11d48',
      maxHp: 220,
      baseSpeed: 290,
      fireRateBonus: -0.1,
      bulletDamageBonus: 8,
      multishotBonus: 2,
      startingDrone: 1,
      warpCostMult: 1.25,
      shape: 'titan'
    }
  },
  {
    id: 'singularity',
    name: 'SINGULARITY-9',
    subtitle: 'Gravitational Warp Core',
    icon: '🕳️',
    bossesRequired: 10,
    desc: 'Manipulates local gravitational wells to pull repair powerups from extreme distances.',
    perk: 'MASSIVE POWERUP MAGNET • 50% WARP EFFICIENCY',
    stats: {
      color: '#4f46e5',
      coreColor: '#ec4899',
      maxHp: 105,
      baseSpeed: 420,
      fireRateBonus: 0.2,
      bulletDamageBonus: 4,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.5,
      shape: 'hive'
    }
  },
  {
    id: 'chronos_prime',
    name: 'CHRONOS-INFINITE',
    subtitle: 'Master of Time Space',
    icon: '⌛',
    bossesRequired: 11,
    desc: 'Operates in perpetual pseudo-dilation; moves at light speed while world time creeps.',
    perk: '70% CHRONO EFFICIENCY • +40% BASE VELOCITY',
    stats: {
      color: '#10b981',
      coreColor: '#38bdf8',
      maxHp: 95,
      baseSpeed: 520,
      fireRateBonus: 0.25,
      bulletDamageBonus: 2,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.3,
      shape: 'wraith'
    }
  },
  {
    id: 'hyper_hive',
    name: 'SWARM-GOD',
    subtitle: 'Autonomous Legion Hivemind',
    icon: '🐝',
    bossesRequired: 12,
    desc: 'The apex carrier chassis. Controls a swarm of 4 orbiting Sentinel guardians.',
    perk: 'STARTS WITH 4 SENTINEL DRONES • 120 HP',
    stats: {
      color: '#fb7185',
      coreColor: '#facc15',
      maxHp: 120,
      baseSpeed: 380,
      fireRateBonus: 0.1,
      bulletDamageBonus: 2,
      multishotBonus: 0,
      startingDrone: 4,
      warpCostMult: 0.9,
      shape: 'hive'
    }
  },
  {
    id: 'quantum_ghost',
    name: 'QUANTUM-GHOST',
    subtitle: 'Phase-Shifting Disruptor',
    icon: '👻',
    bossesRequired: 12,
    desc: 'Phases partially out of physical reality, ignoring substantial projectile collisions.',
    perk: '+50% DODGE WINDOW • +35% FIRE RATE',
    stats: {
      color: '#93c5fd',
      coreColor: '#c084fc',
      maxHp: 90,
      baseSpeed: 460,
      fireRateBonus: 0.35,
      bulletDamageBonus: 3,
      multishotBonus: 0,
      startingDrone: 0,
      warpCostMult: 0.65,
      shape: 'wraith'
    }
  },

  // --- ENDGAME MASTER CHASSIS (13-20+ BOSSES DEFEATED) ---
  {
    id: 'zenith_striker',
    name: 'ZENITH-APEX',
    subtitle: 'Ultimate Generation Raider',
    icon: '⭐',
    bossesRequired: 14,
    desc: 'Synthesizes all known offensive matrices into one unified unstoppable chassis.',
    perk: '+2 MULTISHOT • +30% FIRERATE • 130 HP',
    stats: {
      color: '#fbbf24',
      coreColor: '#00f0ff',
      maxHp: 130,
      baseSpeed: 450,
      fireRateBonus: 0.3,
      bulletDamageBonus: 8,
      multishotBonus: 2,
      startingDrone: 1,
      warpCostMult: 0.75,
      shape: 'arrow'
    }
  },
  {
    id: 'black_hole_core',
    name: 'EVENT-HORIZON',
    subtitle: 'Dark Matter Devastator',
    icon: '🔮',
    bossesRequired: 16,
    desc: 'Harnesses black hole singularity physics to obliterate entire screen sectors.',
    perk: '+20 DAMAGE • INHERENT +2 PIERCE • HIGH IMPACT',
    stats: {
      color: '#8b5cf6',
      coreColor: '#f43f5e',
      maxHp: 125,
      baseSpeed: 410,
      fireRateBonus: 0.25,
      bulletDamageBonus: 20,
      multishotBonus: 1,
      startingDrone: 0,
      warpCostMult: 0.7,
      shape: 'phantom'
    }
  },
  {
    id: 'sol_invictus',
    name: 'SOL-INVICTUS',
    subtitle: 'Unconquered Solar Archon',
    icon: '🎖️',
    bossesRequired: 18,
    desc: 'Golden solar hull plating practically impervious to routine system disruptions.',
    perk: '250 MAX HP • AUTO-REGENERATION • +10 DAMAGE',
    stats: {
      color: '#facc15',
      coreColor: '#ea580c',
      maxHp: 250,
      baseSpeed: 360,
      fireRateBonus: 0.1,
      bulletDamageBonus: 10,
      multishotBonus: 1,
      startingDrone: 2,
      warpCostMult: 0.9,
      shape: 'titan'
    }
  },
  {
    id: 'cyber_god',
    name: 'ARCHITECT-OMEGA',
    subtitle: 'Matrix Simulation Divinity',
    icon: '👁️',
    bossesRequired: 20,
    desc: 'The crowning achievement of cybernetics. Rewrites simulation parameters at will.',
    perk: 'ALL STATS SUPER-CHARGED • 5 SENTINEL DRONES',
    stats: {
      color: '#ffffff',
      coreColor: '#00f0ff',
      maxHp: 200,
      baseSpeed: 520,
      fireRateBonus: 0.5,
      bulletDamageBonus: 18,
      multishotBonus: 2,
      startingDrone: 5,
      warpCostMult: 0.3,
      shape: 'phantom'
    }
  }
];

export const UPGRADE_POOL = [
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
