import { sounds } from './sound.js';
import { CHARACTERS, UPGRADE_POOL } from '../data/gameData.js';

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

class CyberGrid {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.offsetY = 0;
    this.gridSpacing = 50;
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

    for (let x = 0; x <= this.width; x += this.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = this.offsetY; y <= this.height; y += this.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    const grad = ctx.createRadialGradient(playerX, playerY, 10, playerX, playerY, 320);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.06)');
    grad.addColorStop(0.5, 'rgba(255, 0, 127, 0.03)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.restore();
  }
}

export class PlayerBullet {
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

export class EnemyBullet {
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
  takeDamage(dmg) {
    this.hp -= dmg;
    sounds.playHit();
  }
  isDead() {
    return this.hp <= 0;
  }
}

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
    const dist = Math.hypot(game.player.x - this.x, game.player.y - this.y);
    const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);

    if (dist > 320) {
      this.x += Math.cos(angle) * this.speed * dt;
      this.y += Math.sin(angle) * this.speed * dt;
    } else if (dist < 200) {
      this.x -= Math.cos(angle) * this.speed * dt;
      this.y -= Math.sin(angle) * this.speed * dt;
    }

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
      this.isDashing = true;
      const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);
      this.dashVx = Math.cos(angle) * 580;
      this.dashVy = Math.sin(angle) * 580;
      this.dashTimer = 0.45;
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

class CyberBoss extends Enemy {
  constructor(x, y, wave) {
    const bossIndex = Math.floor(wave / 5);
    // Escalating Health & Damage: 1st boss ~ 1500, 2nd ~ 2800, 3rd ~ 4200, etc.
    const bossHp = 1400 + (bossIndex * 1300) + (wave * 120);
    const scoreVal = 3000 + (bossIndex * 1500);

    // Dynamic Boss Themes & Visual Aesthetics
    const bossStyles = [
      { color: '#ff0055', p2Color: '#ffe600', name: 'TITAN-ARES: THE SIEGE CORE', bulletColor: '#ff0055', p2Bullet: '#ffe600' },
      { color: '#a855f7', p2Color: '#38bdf8', name: 'VOID-CHIMERA: RIFT WEAVER', bulletColor: '#c084fc', p2Bullet: '#38bdf8' },
      { color: '#22c55e', p2Color: '#facc15', name: 'NANO-BEHEMOTH: PLAGUE ENGINE', bulletColor: '#4ade80', p2Bullet: '#facc15' },
      { color: '#f97316', p2Color: '#ef4444', name: 'SOLAR-DEVASTATOR: HELLFIRE ARCHON', bulletColor: '#fb923c', p2Bullet: '#ef4444' },
      { color: '#ec4899', p2Color: '#00f0ff', name: 'CYBER-VALKYRIE: APEX JUDGMENT', bulletColor: '#f472b6', p2Bullet: '#00f0ff' }
    ];
    const theme = bossStyles[(bossIndex - 1) % bossStyles.length] || bossStyles[0];

    super(x, y, 48 + Math.min(20, bossIndex * 3), bossHp, theme.color, scoreVal, 400 + bossIndex * 100);

    this.isBoss = true;
    this.bossIndex = bossIndex;
    this.bossName = theme.name;
    this.theme = theme;
    this.collisionDamage = 45 + bossIndex * 12;
    this.phase = 1;
    this.attackTimer = 1.0;
    this.spiralAngle = 0;
    this.targetY = 150;
    this.specialAttackTimer = 4.0;
  }

  update(dt, game) {
    if (this.y < this.targetY) {
      this.y += 120 * dt;
      return;
    }

    // Dynamic movement depending on boss index
    const hoverSpeed = 0.0016 + (this.bossIndex * 0.0004);
    const hoverAmplitude = 110 + (this.bossIndex * 20);
    this.x += Math.sin(performance.now() * hoverSpeed) * hoverAmplitude * dt;

    // Phase 2 Overdrive threshold (at 50% HP)
    if (this.hp < this.maxHp * 0.5 && this.phase === 1) {
      this.phase = 2;
      this.color = this.theme.p2Color;
      game.floatingTexts.push(new FloatingText(`PHASE 2: ${this.bossName} OVERDRIVE!`, this.x - 180, this.y - 60, '#ffe600', 22));
      game.addScreenShake(25);
      sounds.playEmp();
    }

    this.attackTimer -= dt;
    if (this.attackTimer <= 0) {
      this.executeAttack(game);
      // Harder bosses attack with higher frequency
      const baseCD = Math.max(0.4, 0.95 - (this.bossIndex * 0.08));
      this.attackTimer = this.phase === 1 ? baseCD : baseCD * 0.65;
    }

    // Advanced Boss Special Attacks (Spawns laser snipers or cross-barrages)
    this.specialAttackTimer -= dt;
    if (this.specialAttackTimer <= 0) {
      this.specialAttackTimer = Math.max(3.5, 7.0 - this.bossIndex * 0.5);
      this.executeSpecialAbility(game);
    }
  }

  executeAttack(game) {
    sounds.playLaser(280 - Math.min(100, this.bossIndex * 15), 0.12);
    const bulletSpeed = 200 + Math.min(160, this.bossIndex * 25);
    const bulletCount = 10 + Math.min(16, this.bossIndex * 2);

    if (this.phase === 1) {
      // Escalating radial ring pattern
      for (let i = 0; i < bulletCount; i++) {
        const a = (i * Math.PI * 2) / bulletCount + this.spiralAngle;
        game.enemyBullets.push(new EnemyBullet(
          this.x, this.y,
          Math.cos(a) * bulletSpeed,
          Math.sin(a) * bulletSpeed,
          16 + this.bossIndex * 3,
          this.theme.bulletColor
        ));
      }
      this.spiralAngle += 0.22 + (this.bossIndex * 0.04);
    } else {
      // Phase 2: Multi-stream spiral barrage (arms scale with boss tier)
      const arms = 2 + (this.bossIndex >= 3 ? 1 : 0) + (this.bossIndex >= 5 ? 1 : 0);
      for (let offset = 0; offset < arms; offset++) {
        const a = this.spiralAngle + (offset * (Math.PI * 2 / arms));
        game.enemyBullets.push(new EnemyBullet(
          this.x, this.y,
          Math.cos(a) * (bulletSpeed + 40),
          Math.sin(a) * (bulletSpeed + 40),
          18 + this.bossIndex * 4,
          this.theme.p2Bullet
        ));
      }
      this.spiralAngle += 0.35 + (this.bossIndex * 0.05);
    }
  }

  executeSpecialAbility(game) {
    // Boss index-specific signature specials
    if (this.bossIndex === 1) {
      // Targeted shotgun burst at player
      const angleToPlayer = Math.atan2(game.player.y - this.y, game.player.x - this.x);
      for (let i = -2; i <= 2; i++) {
        const a = angleToPlayer + i * 0.18;
        game.enemyBullets.push(new EnemyBullet(this.x, this.y, Math.cos(a) * 320, Math.sin(a) * 320, 20, '#ff0055'));
      }
    } else if (this.bossIndex === 2) {
      // Void Chimera: Cross laser grid
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        game.enemyBullets.push(new EnemyBullet(this.x, this.y, Math.cos(a) * 280, Math.sin(a) * 280, 22, '#c084fc'));
      }
    } else if (this.bossIndex >= 3) {
      // High Tier: Deploy escort drone anomalies + dense Nova cluster
      game.floatingTexts.push(new FloatingText('TITAN NOVA BLAST', this.x - 70, this.y + 40, '#ffe600', 16));
      for (let a = 0; a < Math.PI * 2; a += 0.35) {
        game.enemyBullets.push(new EnemyBullet(this.x, this.y, Math.cos(a) * 260, Math.sin(a) * 260, 24, '#ffe600'));
      }
      // Escort add
      if (game.enemies.length < 7) {
        game.enemies.push(new PulsarEnemy(this.x - 80, this.y, game.wave));
        game.enemies.push(new PulsarEnemy(this.x + 80, this.y, game.wave));
      }
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = this.color;
    ctx.fillStyle = '#100516';
    ctx.lineWidth = 4;
    ctx.shadowBlur = 28;
    ctx.shadowColor = this.color;

    // Boss Core
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orbiting kinetic satellites (satellite count scales with boss tier)
    const satCount = Math.min(8, 4 + this.bossIndex);
    const time = performance.now() * 0.003;
    for (let i = 0; i < satCount; i++) {
      const a = time + (i * Math.PI * 2) / satCount;
      const dist = this.radius + 18 + Math.sin(time * 2 + i) * 6;
      const wx = Math.cos(a) * dist;
      const wy = Math.sin(a) * dist;
      ctx.beginPath();
      ctx.arc(wx, wy, 7, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    ctx.restore();
    ctx.save();
    const barW = 200;
    const barH = 10;
    const hpPct = Math.max(0, this.hp / this.maxHp);
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(this.x - barW / 2, this.y - this.radius - 32, barW, barH);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.fillRect(this.x - barW / 2, this.y - this.radius - 32, barW * hpPct, barH);

    // Boss Name Tag
    ctx.font = 'bold 11px Orbitron';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(this.bossName, this.x, this.y - this.radius - 38);

    // Telegraph danger laser indicator right before special ability fires
    if (this.specialAttackTimer < 0.6 && this.specialAttackTimer > 0) {
      ctx.strokeStyle = 'rgba(255, 0, 85, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }
}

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

class NaniteRepair {
  constructor(x, y, healAmount = 25) {
    this.x = x;
    this.y = y;
    this.radius = 9;
    this.healAmount = healAmount;
    this.life = 15;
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
    ctx.strokeStyle = '#00ffaa';
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 14;
    ctx.shadowColor = '#00ffaa';
    ctx.beginPath();
    ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#00ffaa';
    ctx.fillRect(-2.5, -7, 5, 14);
    ctx.fillRect(-7, -2.5, 14, 5);
    ctx.restore();
  }
}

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
    ctx.strokeStyle = '#ffe600';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#00ffaa';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-12, -12, 24, 24);

    ctx.fillStyle = '#00ffaa';
    ctx.fillRect(-3, -9, 6, 18);
    ctx.fillRect(-9, -3, 18, 6);
    ctx.restore();
  }
}

class CyberCoinDrop {
  constructor(x, y, amount = 1) {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.amount = amount;
    this.life = 22;
    this.pulse = Math.random() * Math.PI * 2;
  }
  update(dt) {
    this.life -= dt;
    this.pulse += dt * 6;
  }
  isExpired() {
    return this.life <= 0;
  }
  apply(game) {
    game.addCoins(this.amount);
    sounds.playCoin();
    game.floatingTexts.push(new FloatingText(`+${this.amount} COIN${this.amount > 1 ? 'S' : ''}`, this.x - 20, this.y - 25, '#ffe600', 16));
  }
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    const scale = 1 + Math.sin(this.pulse) * 0.18;
    ctx.scale(scale, scale);
    ctx.fillStyle = '#ffe600';
    ctx.strokeStyle = '#fff';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#ffe600';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1a1000';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('¢', 0, 1);
    ctx.restore();
  }
}

class CyberGemDrop {
  constructor(x, y, amount = 1) {
    this.x = x;
    this.y = y;
    this.radius = 11;
    this.amount = amount;
    this.life = 25;
    this.rot = Math.random() * Math.PI;
  }
  update(dt) {
    this.life -= dt;
    this.rot += dt * 4;
  }
  isExpired() {
    return this.life <= 0;
  }
  apply(game) {
    game.addGems(this.amount);
    sounds.playGem();
    game.floatingTexts.push(new FloatingText(`+${this.amount} GEM${this.amount > 1 ? 'S' : ''}!`, this.x - 25, this.y - 30, '#00f0ff', 18));
  }
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
    ctx.strokeStyle = '#ffffff';
    ctx.shadowBlur = 18;
    ctx.shadowColor = '#00f0ff';
    ctx.lineWidth = 2;

    // Diamond shape
    ctx.beginPath();
    ctx.moveTo(0, -this.radius);
    ctx.lineTo(this.radius, 0);
    ctx.lineTo(0, this.radius);
    ctx.lineTo(-this.radius, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner facets
    ctx.strokeStyle = '#e0f7fa';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -this.radius * 0.5);
    ctx.lineTo(this.radius * 0.5, 0);
    ctx.lineTo(0, this.radius * 0.5);
    ctx.lineTo(-this.radius * 0.5, 0);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }
}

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
    const spread = 0.16;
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

    game.particles.push(new Particle(
      this.x - Math.cos(angle) * 12,
      this.y - Math.sin(angle) * 12,
      -Math.cos(angle) * 3,
      -Math.sin(angle) * 3,
      this.charData.stats.color || '#00f0ff', 2.5, 0.15, 'spark'
    ));
  }

  takeDamage(amount, game) {
    if (game.godMode) return;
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
    let moveX = 0;
    let moveY = 0;
    if (game.keys['w'] || game.keys['arrowup']) moveY -= 1;
    if (game.keys['s'] || game.keys['arrowdown']) moveY += 1;
    if (game.keys['a'] || game.keys['arrowleft']) moveX -= 1;
    if (game.keys['d'] || game.keys['arrowright']) moveX += 1;

    if (moveX !== 0 && moveY !== 0) {
      moveX *= 0.7071;
      moveY *= 0.7071;
    }

    const currentSpeed = this.baseSpeed * this.speedMultiplier;
    this.vx += (moveX * currentSpeed - this.vx) * 14 * dt;
    this.vy += (moveY * currentSpeed - this.vy) * 14 * dt;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.x = Math.max(this.radius, Math.min(game.canvas.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(game.canvas.height - this.radius, this.y));

    if (this.shootCooldown > 0) this.shootCooldown -= dt;
    if (this.empCooldown > 0) this.empCooldown -= dt;
    if (this.invulnerableTimer > 0) this.invulnerableTimer -= dt;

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

    const aimAngle = Math.atan2(mouse.y - this.y, mouse.x - this.x);
    ctx.rotate(aimAngle);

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

      ctx.strokeStyle = '#ffe600';
      ctx.strokeRect(-12, -14, 6, 6);
      ctx.strokeRect(-12, 8, 6, 6);
    } else if (shape === 'wraith') {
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
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
    } else if (shape === 'needle') {
      // Long Needle Dart
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.lineTo(-16, -6);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-16, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Side stabilizer fins
      ctx.strokeStyle = '#ffe600';
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.lineTo(-12, -14);
      ctx.moveTo(-4, 6);
      ctx.lineTo(-12, 14);
      ctx.stroke();
    } else if (shape === 'delta') {
      // Broad Heavy Delta Wing
      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(-16, -20);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-16, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Dual thruster exhausts
      ctx.strokeRect(-16, -14, 4, 8);
      ctx.strokeRect(-16, 6, 4, 8);
    } else if (shape === 'cross') {
      // Medical Cruiser Cross
      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(6, -6);
      ctx.lineTo(6, -16);
      ctx.lineTo(-6, -16);
      ctx.lineTo(-6, -6);
      ctx.lineTo(-18, 0);
      ctx.lineTo(-6, 6);
      ctx.lineTo(-6, 16);
      ctx.lineTo(6, 16);
      ctx.lineTo(6, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'shuriken') {
      // Ninja Shuriken 4-point Blade
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a1 = (i * Math.PI) / 2;
        const a2 = a1 + Math.PI / 4;
        const x1 = Math.cos(a1) * 22;
        const y1 = Math.sin(a1) * 22;
        const x2 = Math.cos(a2) * 8;
        const y2 = Math.sin(a2) * 8;
        if (i === 0) ctx.moveTo(x1, y1);
        else ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'cruiser') {
      // Twin-hulled Catamaran Cruiser
      ctx.beginPath();
      ctx.moveTo(22, -8);
      ctx.lineTo(-14, -14);
      ctx.lineTo(-8, -4);
      ctx.lineTo(-8, 4);
      ctx.lineTo(-14, 14);
      ctx.lineTo(22, 8);
      ctx.lineTo(10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'ring') {
      // Quantum Gyroscope Ring with central spar
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(-18, -10);
      ctx.lineTo(-12, 0);
      ctx.lineTo(-18, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'citadel') {
      // Hexagonal Armored Fortress
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(12, -18);
      ctx.lineTo(-14, -20);
      ctx.lineTo(-20, 0);
      ctx.lineTo(-14, 20);
      ctx.lineTo(12, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Armor bastion bolts
      ctx.fillStyle = '#ff0055';
      ctx.fillRect(-6, -14, 4, 4);
      ctx.fillRect(-6, 10, 4, 4);
      ctx.fillRect(8, -8, 4, 4);
      ctx.fillRect(8, 4, 4, 4);
    } else if (shape === 'valkyrie') {
      // Swept Back Valkyrie Fighter
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.lineTo(10, -12);
      ctx.lineTo(-16, -24);
      ctx.lineTo(-6, -6);
      ctx.lineTo(-18, 0);
      ctx.lineTo(-6, 6);
      ctx.lineTo(-16, 24);
      ctx.lineTo(10, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'reaper') {
      // Scythe Crescent Blade
      ctx.beginPath();
      ctx.arc(0, 0, 18, -Math.PI / 2, Math.PI / 2, false);
      ctx.lineTo(4, 8);
      ctx.lineTo(18, 0);
      ctx.lineTo(4, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'god') {
      // Crown Halo Architect
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
        ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 26);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(-14, -12);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'phantom') {
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(-16, -11);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-16, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-14, -13);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fillStyle = coreColor;
    ctx.shadowColor = coreColor;
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.restore();
  }
}

export class GameEngine {
  constructor(canvas, onStateChange, onTriggerUpgrade, onGameOver, onPause, onLevelClear) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.grid = new CyberGrid(window.innerWidth, window.innerHeight);
    this.onStateChange = onStateChange;
    this.onTriggerUpgrade = onTriggerUpgrade;
    this.onGameOver = onGameOver;
    this.onPause = onPause;
    this.onLevelClear = onLevelClear;

    this.keys = {};
    this.mouse = { x: 0, y: 0, isDown: false };
    this.setupInputs();

    this.lastTime = performance.now();
    this.state = 'TITLE';
    this.score = 0;
    this.combo = 0;
    this.comboMultiplier = 1.0;
    this.comboTimer = 0;
    this.wave = 1;
    this.enemiesToSpawn = 0;
    this.spawnInterval = 1.2;
    this.spawnTimer = 0;
    this.bossActive = false;
    this.timeElapsed = 0;

    this.timeScale = 1.0;
    this.isChronoWarping = false;
    this.chronoEnergy = 100;
    this.maxChronoEnergy = 100;

    this.level = 1;
    this.exp = 0;
    this.expToNext = 80;

    // Currency system
    this.coins = parseInt(sessionStorage.getItem('cyber_coins') || '0', 10);
    this.gems = parseInt(sessionStorage.getItem('cyber_gems') || '0', 10);
    this.isAdmin = sessionStorage.getItem('cyber_admin_mode') === 'true';
    this.godMode = false;

    this.player = null;
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.drones = [];
    this.screenShake = 0;
    this.enemiesPurgedRun = 0;
    this.coinsCollectedRun = 0;
    this.gemsCollectedRun = 0;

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

    this.resize();
    this.animationFrameId = requestAnimationFrame((t) => this.loop(t));
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.grid.resize(this.canvas.width, this.canvas.height);
  }

  setupInputs() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;

      // ESC Key: Pause Game
      if (e.key === 'Escape' || e.code === 'Escape') {
        e.preventDefault();
        if (this.state === 'PLAYING') {
          this.pauseGame();
        } else if (this.state === 'PAUSED') {
          this.resumeGame();
        }
      }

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

  pauseGame() {
    if (this.state !== 'PLAYING') return;
    this.state = 'PAUSED';
    this.mouse.isDown = false;
    if (this.isChronoWarping) {
      this.toggleChronoWarp(false);
    }
    if (this.onPause) {
      this.onPause();
    }
  }

  resumeGame() {
    if (this.state !== 'PAUSED') return;
    this.state = 'PLAYING';
    this.lastTime = performance.now();
    this.mouse.isDown = false;
  }

  // Admin In-Game Actions
  toggleGodMode() {
    this.godMode = !this.godMode;
    if (this.player) {
      const text = this.godMode ? 'GOD MODE: ACTIVE' : 'GOD MODE: DISABLED';
      const color = this.godMode ? '#00ffaa' : '#ff0055';
      this.floatingTexts.push(new FloatingText(text, this.player.x - 70, this.player.y - 40, color, 18));
    }
    return this.godMode;
  }

  adminNukeScreen() {
    let purged = 0;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.takeDamage(999999);
      purged++;
    }
    this.enemyBullets = [];
    this.addScreenShake(20);
    sounds.playExplosion(true);
    if (this.player) {
      this.floatingTexts.push(new FloatingText(`ADMIN NUKE: ${purged} DESTROYED`, this.player.x - 120, this.player.y - 50, '#ff007f', 22));
    }
  }

  adminAddCoins(amount = 500) {
    this.addCoins(amount);
    sounds.playPowerup();
    if (this.player) {
      this.floatingTexts.push(new FloatingText(`ADMIN: +${amount} COINS`, this.player.x - 70, this.player.y - 30, '#ffe600', 20));
    }
  }

  adminAddGems(amount = 100) {
    this.addGems(amount);
    sounds.playPowerup();
    if (this.player) {
      this.floatingTexts.push(new FloatingText(`ADMIN: +${amount} GEMS`, this.player.x - 70, this.player.y - 30, '#00f0ff', 20));
    }
  }

  adminSkipWave() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      this.enemies[i].takeDamage(999999);
    }
    this.enemiesToSpawn = 0;
    this.enemyBullets = [];
    this.state = 'LEVEL_CLEAR';
    if (this.onLevelClear) {
      this.onLevelClear(this.wave, this.score);
    }
  }

  saveCampaignProgress() {
    const saveData = {
      score: this.score,
      wave: this.wave,
      timeElapsed: this.timeElapsed,
      hp: this.player ? this.player.hp : 100,
      maxHp: this.player ? this.player.maxHp : 100,
      charId: this.player && this.player.charData ? this.player.charData.id : 'vanguard',
      level: this.level,
      exp: this.exp,
      expToNext: this.expToNext,
      upgrades: { ...this.upgrades },
      coins: this.coins,
      gems: this.gems
    };
    sessionStorage.setItem('cyber_saved_campaign', JSON.stringify(saveData));
    return saveData;
  }

  resumeFromSave(saveData) {
    const charData = CHARACTERS.find((c) => c.id === saveData.charId) || CHARACTERS[0];
    this.score = saveData.score || 0;
    this.combo = 0;
    this.comboMultiplier = 1.0;
    this.comboTimer = 0;
    this.wave = saveData.wave || 1;
    this.timeElapsed = saveData.timeElapsed || 0;
    this.bossActive = false;
    this.level = saveData.level || 1;
    this.exp = saveData.exp || 0;
    this.expToNext = saveData.expToNext || 80;
    this.chronoEnergy = 100;
    this.isChronoWarping = false;

    if (saveData.coins !== undefined) {
      this.coins = saveData.coins;
      sessionStorage.setItem('cyber_coins', this.coins.toString());
    }
    if (saveData.gems !== undefined) {
      this.gems = saveData.gems;
      sessionStorage.setItem('cyber_gems', this.gems.toString());
    }

    this.upgrades = saveData.upgrades ? { ...saveData.upgrades } : { ...this.upgrades };

    this.player = new Player(this.canvas.width / 2, this.canvas.height / 2, charData);
    this.player.maxHp = saveData.maxHp || charData.stats.maxHp;
    this.player.hp = saveData.hp || this.player.maxHp;

    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.drones = [];

    // Reconstruct drones
    const totalDrones = (charData.stats.startingDrone || 0) + (this.upgrades.drone || 0);
    for (let d = 0; d < totalDrones; d++) {
      const angle = d * (Math.PI * 2 / Math.max(1, totalDrones));
      this.drones.push(new TacticalDrone(this.player, angle));
    }

    this.state = 'PLAYING';
    this.lastTime = performance.now();
    this.startWave(this.wave);
  }

  toggleChronoWarp(active) {
    if (active && this.chronoEnergy > 10 && !this.isChronoWarping) {
      this.isChronoWarping = true;
      sounds.playTimeWarp(true);
    } else if (!active && this.isChronoWarping) {
      this.isChronoWarping = false;
      sounds.playTimeWarp(false);
    }
  }

  triggerEMP() {
    if (!this.player || this.player.empCooldown > 0) return;
    const cdReduction = 1 - (this.upgrades.emp_cooldown * 0.25);
    this.player.empCooldown = 12 * Math.max(0.4, cdReduction);

    sounds.playEmp();
    this.addScreenShake(15);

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

    this.enemyBullets = [];
    this.enemies.forEach((enemy) => {
      const dist = Math.hypot(enemy.x - this.player.x, enemy.y - this.player.y);
      if (dist < radius) {
        enemy.takeDamage(120 + this.level * 25);
        enemy.stunTimer = 2.5;
        this.floatingTexts.push(new FloatingText('EMP STUNNED', enemy.x, enemy.y - 15, '#00f0ff', 16));
      }
    });
  }

  start(charId) {
    const charData = CHARACTERS.find((c) => c.id === charId) || CHARACTERS[0];

    this.score = 0;
    this.combo = 0;
    this.comboMultiplier = 1.0;
    this.comboTimer = 0;
    this.wave = 1;
    this.timeElapsed = 0;
    this.bossActive = false;
    this.enemiesPurgedRun = 0;
    this.coinsCollectedRun = 0;
    this.gemsCollectedRun = 0;

    this.level = 1;
    this.exp = 0;
    this.expToNext = 80;

    // Currency system
    this.coins = parseInt(sessionStorage.getItem('cyber_coins') || '0', 10);
    this.gems = parseInt(sessionStorage.getItem('cyber_gems') || '0', 10);
    this.isAdmin = sessionStorage.getItem('cyber_admin_mode') === 'true';
    this.godMode = false;

    this.chronoEnergy = 100;
    this.isChronoWarping = false;

    for (let k in this.upgrades) this.upgrades[k] = 0;

    this.player = new Player(this.canvas.width / 2, this.canvas.height / 2, charData);
    this.bullets = [];
    this.enemyBullets = [];
    this.enemies = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.drones = [];

    if (charData.stats.startingDrone) {
      const droneCount = typeof charData.stats.startingDrone === 'number' ? charData.stats.startingDrone : 1;
      for (let d = 0; d < droneCount; d++) {
        const angle = d * (Math.PI * 2 / droneCount);
        this.drones.push(new TacticalDrone(this.player, angle));
      }
    }

    this.state = 'PLAYING';
    this.lastTime = performance.now();
    this.startWave(1);
  }

  startWave(waveNum) {
    this.wave = waveNum;
    if (this.wave % 5 === 0) {
      this.spawnBoss();
    } else {
      this.enemiesToSpawn = 12 + waveNum * 5;
      this.spawnInterval = Math.max(0.35, 1.2 - waveNum * 0.08);
      this.spawnTimer = 0;
    }

    this.floatingTexts.push(new FloatingText(`WAVE ${this.wave} INITIALIZED`, this.canvas.width / 2 - 120, this.canvas.height / 2 - 80, '#00f0ff', 32));
  }

  spawnBoss() {
    this.bossActive = true;
    sounds.playBossWarning();
    const boss = new CyberBoss(this.canvas.width / 2, -100, this.wave);
    this.enemies.push(boss);
    this.floatingTexts.push(new FloatingText('WARNING: CYBER-TITAN DETECTED', this.canvas.width / 2 - 190, 160, '#ff0055', 28));
    this.addScreenShake(24);
  }

  addScreenShake(amount) {
    this.screenShake = Math.min(30, this.screenShake + amount);
  }

  addScore(points) {
    const gained = Math.round(points * this.comboMultiplier);
    this.score += gained;
  }

  addCoins(amount) {
    this.coins += amount;
    this.coinsCollectedRun += amount;
    sessionStorage.setItem('cyber_coins', this.coins.toString());
  }

  addGems(amount) {
    this.gems += amount;
    this.gemsCollectedRun += amount;
    sessionStorage.setItem('cyber_gems', this.gems.toString());
  }

  syncCurrencies() {
    this.coins = parseInt(sessionStorage.getItem('cyber_coins') || '0', 10);
    this.gems = parseInt(sessionStorage.getItem('cyber_gems') || '0', 10);
    this.isAdmin = sessionStorage.getItem('cyber_admin_mode') === 'true';
  }

  addCombo() {
    this.combo++;
    this.comboTimer = 3.5;
    this.comboMultiplier = Math.min(5.0, 1.0 + Math.floor(this.combo / 4) * 0.25);
  }

  gainExp(amount) {
    this.exp += amount;
    if (this.exp >= this.expToNext) {
      this.exp -= this.expToNext;
      this.level++;
      this.expToNext = Math.round(this.expToNext * 1.35);

      this.state = 'UPGRADING';
      sounds.playPowerup();

      const shuffled = [...UPGRADE_POOL].sort(() => 0.5 - Math.random());
      const choices = shuffled.slice(0, 3);
      if (this.onTriggerUpgrade) {
        this.onTriggerUpgrade(choices, { ...this.upgrades });
      }
    }
  }

  applyUpgrade(upgradeId) {
    this.upgrades[upgradeId] = (this.upgrades[upgradeId] || 0) + 1;

    if (upgradeId === 'drone') {
      const angle = this.drones.length * (Math.PI * 2 / 3);
      this.drones.push(new TacticalDrone(this.player, angle));
    } else if (upgradeId === 'speed') {
      this.player.speedMultiplier += 0.25;
    } else if (upgradeId === 'stimpack') {
      this.player.maxHp += 25;
      this.player.heal(45, this);
    }

    this.state = 'PLAYING';
    this.lastTime = performance.now();
    this.mouse.isDown = false;
    this.floatingTexts.push(new FloatingText('NEURAL MATRIX ENHANCED', this.player.x - 100, this.player.y - 40, '#00ffaa', 20));
  }

  gameOver() {
    this.state = 'GAMEOVER';
    sounds.playExplosion(true);
    if (this.onGameOver) {
      this.onGameOver({
        score: this.score,
        wave: this.wave,
        timeElapsed: this.timeElapsed,
        enemiesPurged: this.enemiesPurgedRun,
        coinsCollected: this.coinsCollectedRun,
        gemsCollected: this.gemsCollectedRun
      });
    }
  }

  loop(currentTime) {
    const rawDt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    if (this.state === 'PLAYING') {
      if (this.isChronoWarping) {
        const charWarpCostMult = (this.player && this.player.charData && this.player.charData.stats.warpCostMult) || 1.0;
        const drain = (24 * (1 - this.upgrades.chrono_efficiency * 0.2) * charWarpCostMult) * rawDt;
        this.chronoEnergy -= drain;
        if (this.chronoEnergy <= 0) {
          this.chronoEnergy = 0;
          this.toggleChronoWarp(false);
        }
        this.timeScale = 0.25;
      } else {
        const rechargeRate = 14 + (this.upgrades.chrono_efficiency * 6);
        this.chronoEnergy = Math.min(this.maxChronoEnergy, this.chronoEnergy + rechargeRate * rawDt);
        this.timeScale = 1.0;
      }

      this.timeElapsed += rawDt;

      if (this.combo > 0) {
        this.comboTimer -= rawDt;
        if (this.comboTimer <= 0) {
          this.combo = 0;
          this.comboMultiplier = 1.0;
        }
      }

      this.update(rawDt, this.timeScale);

      if (this.onStateChange && this.player) {
        this.onStateChange({
          hp: this.player.hp,
          maxHp: this.player.maxHp,
          energy: this.chronoEnergy,
          maxEnergy: this.maxChronoEnergy,
          score: this.score,
          wave: this.wave,
          combo: this.combo,
          comboMult: this.comboMultiplier,
          level: this.level,
          exp: this.exp,
          expToNext: this.expToNext,
          isChronoWarping: this.isChronoWarping,
          coins: this.coins,
          gems: this.gems,
          godMode: this.godMode,
          isAdmin: this.isAdmin
        });
      }
    }

    this.render();
    this.animationFrameId = requestAnimationFrame((t) => this.loop(t));
  }

  update(rawDt, dtScale) {
    const worldDt = rawDt * dtScale;
    const playerDt = this.isChronoWarping ? rawDt * 0.8 : rawDt;

    this.player.update(playerDt, this);

    if (this.upgrades.regen > 0 && this.player.hp > 0 && this.player.hp < this.player.maxHp) {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + (2.5 * this.upgrades.regen) * rawDt);
    }

    this.drones.forEach((d) => d.update(playerDt, this));

    if (this.mouse.isDown && this.player.canShoot()) {
      this.player.shoot(this);
    }

    this.grid.update(worldDt, this.isChronoWarping ? 0.4 : 1.0);

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.update(rawDt);
      if (b.ricochetLeft > 0 && (b.x <= 0 || b.x >= this.canvas.width || b.y <= 0 || b.y >= this.canvas.height)) {
        if (b.x <= 0 || b.x >= this.canvas.width) b.vx *= -1;
        if (b.y <= 0 || b.y >= this.canvas.height) b.vy *= -1;
        b.ricochetLeft--;
        this.particles.push(new Particle(b.x, b.y, 0, 0, '#00f0ff', 5, 0.2));
      } else if (b.isDead(this.canvas.width, this.canvas.height)) {
        this.bullets.splice(i, 1);
      }
    }

    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const eb = this.enemyBullets[i];
      eb.update(worldDt);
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

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      enemy.update(worldDt, this);

      const distToPlayer = Math.hypot(enemy.x - this.player.x, enemy.y - this.player.y);
      if (distToPlayer < enemy.radius + this.player.radius) {
        this.player.takeDamage(enemy.collisionDamage, this);
        if (!enemy.isBoss) {
          enemy.takeDamage(100);
        }
      }

      for (let j = this.bullets.length - 1; j >= 0; j--) {
        const b = this.bullets[j];
        const d = Math.hypot(enemy.x - b.x, enemy.y - b.y);
        if (d < enemy.radius + b.radius) {
          enemy.takeDamage(b.damage);
          b.pierceCount--;

          // Floating damage number on critical or heavy hits
          if (b.isCrit || enemy.isBoss) {
            const dmgColor = b.isCrit ? '#ffe600' : '#ff007f';
            const dmgSize = b.isCrit ? 14 : 11;
            this.floatingTexts.push(new FloatingText(`${Math.round(b.damage)}`, enemy.x + (Math.random() * 24 - 12), enemy.y - 15 - Math.random() * 10, dmgColor, dmgSize));
          }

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

    if (!this.bossActive && this.enemiesToSpawn > 0) {
      this.spawnTimer += worldDt;
      if (this.spawnTimer >= this.spawnInterval) {
        this.spawnTimer = 0;
        this.spawnEnemy();
        this.enemiesToSpawn--;
      }
    } else if (!this.bossActive && this.enemiesToSpawn <= 0 && this.enemies.length === 0) {
      // Wave cleared! Trigger between-level intermission menu
      this.state = 'LEVEL_CLEAR';
      sounds.playPowerup();
      if (this.onLevelClear) {
        this.onLevelClear(this.wave, this.score, {
          enemiesPurged: this.enemiesPurgedRun,
          coinsCollected: this.coinsCollectedRun,
          gemsCollected: this.gemsCollectedRun
        });
      }
    }

    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pup = this.powerups[i];
      pup.update(worldDt);
      const d = Math.hypot(pup.x - this.player.x, pup.y - this.player.y);
      // Magnetic pull: Coins & Gems have wider, stronger magnet attraction
      const isValuable = pup instanceof CyberCoinDrop || pup instanceof CyberGemDrop;
      const magnetRadius = isValuable ? 220 : 160;
      if (d < magnetRadius && d > 0) {
        const pullFactor = isValuable ? Math.min(0.28, (1 - d / magnetRadius) * 0.35 + 0.08) : 0.1;
        pup.x += (this.player.x - pup.x) * pullFactor;
        pup.y += (this.player.y - pup.y) * pullFactor;
      }
      if (d < pup.radius + this.player.radius) {
        pup.apply(this);
        if (!isValuable) sounds.playPowerup();
        this.powerups.splice(i, 1);
      } else if (pup.isExpired()) {
        this.powerups.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update(rawDt);
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].update(rawDt);
      if (this.floatingTexts[i].life <= 0) this.floatingTexts.splice(i, 1);
    }

    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - rawDt * 30);
    }
  }

  onEnemyDefeated(enemy) {
    this.enemiesPurgedRun++;
    sounds.playExplosion(enemy.isBoss);
    this.addScore(enemy.scoreValue);
    this.addCombo();
    this.gainExp(enemy.expValue);
    this.addScreenShake(enemy.isBoss ? 25 : 6);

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

    const baseDropChance = 0.08;
    const leechBonus = this.upgrades.leech * 0.15;
    if (Math.random() < (baseDropChance + leechBonus)) {
      const healAmount = 20 + (this.upgrades.leech * 5);
      this.powerups.push(new NaniteRepair(enemy.x, enemy.y, healAmount));
    }

    // Normal enemies have a chance to drop coins/gems
    if (!enemy.isBoss) {
      // 35% chance to drop 1-2 coins
      if (Math.random() < 0.35) {
        const coinAmount = Math.random() < 0.25 ? 2 : 1;
        this.powerups.push(new CyberCoinDrop(enemy.x + (Math.random() * 20 - 10), enemy.y + (Math.random() * 20 - 10), coinAmount));
      }
      // 8% chance to drop 1 gem
      if (Math.random() < 0.08) {
        this.powerups.push(new CyberGemDrop(enemy.x, enemy.y, 1));
      }
    }

    if (enemy.isBoss) {
      this.bossActive = false;
      const prevBosses = parseInt(sessionStorage.getItem('cyber_bosses_defeated') || '0', 10);
      const newBosses = prevBosses + 1;
      sessionStorage.setItem('cyber_bosses_defeated', newBosses.toString());

      this.floatingTexts.push(new FloatingText('CYBER-TITAN PURGED', this.canvas.width / 2 - 130, this.canvas.height / 2, '#ffe600', 32));

      // Each titan defeat awards +10 coins and +3 gems
      this.addCoins(10);
      this.addGems(3);
      this.floatingTexts.push(new FloatingText('+10 COINS  +3 GEMS!', this.canvas.width / 2 - 120, this.canvas.height / 2 - 40, '#ffe600', 22));

      // Also spawn physical coin & gem drops around the boss wreck
      for (let c = 0; c < 5; c++) {
        const angle = (c / 5) * Math.PI * 2;
        this.powerups.push(new CyberCoinDrop(enemy.x + Math.cos(angle) * 35, enemy.y + Math.sin(angle) * 35, 1));
      }
      this.powerups.push(new CyberGemDrop(enemy.x + 30, enemy.y, 1));
      this.powerups.push(new CyberGemDrop(enemy.x - 30, enemy.y, 1));

      const justUnlocked = CHARACTERS.find((c) => c.bossesRequired === newBosses);
      if (justUnlocked) {
        sounds.playPowerup();
        this.floatingTexts.push(new FloatingText(`PROTOTYPE UNLOCKED: ${justUnlocked.name}`, this.canvas.width / 2 - 200, this.canvas.height / 2 + 50, '#ff007f', 24));
      }

      this.powerups.push(new MegaRepairCore(enemy.x, enemy.y));
      for (let k = 0; k < 2; k++) {
        this.powerups.push(new NaniteRepair(enemy.x + (k === 0 ? -45 : 45), enemy.y + 20, 30));
      }
      setTimeout(() => {
        this.state = 'LEVEL_CLEAR';
        if (this.onLevelClear) {
          this.onLevelClear(this.wave, this.score, {
            enemiesPurged: this.enemiesPurgedRun,
            coinsCollected: this.coinsCollectedRun,
            gemsCollected: this.gemsCollectedRun
          });
        }
      }, 2000);
    }
  }

  spawnEnemy() {
    let x, y;
    const side = Math.floor(Math.random() * 4);
    if (side === 0) { x = Math.random() * this.canvas.width; y = -40; }
    else if (side === 1) { x = this.canvas.width + 40; y = Math.random() * this.canvas.height; }
    else if (side === 2) { x = Math.random() * this.canvas.width; y = this.canvas.height + 40; }
    else { x = -40; y = Math.random() * this.canvas.height; }

    const rand = Math.random();
    if (rand < 0.45) {
      this.enemies.push(new DroneEnemy(x, y, this.wave));
    } else if (rand < 0.8) {
      this.enemies.push(new PulsarEnemy(x, y, this.wave));
    } else {
      this.enemies.push(new PhantomEnemy(x, y, this.wave));
    }
  }

  render() {
    this.ctx.save();
    if (this.screenShake > 0) {
      const ox = (Math.random() - 0.5) * this.screenShake;
      const oy = (Math.random() - 0.5) * this.screenShake;
      this.ctx.translate(ox, oy);
    }

    this.ctx.fillStyle = '#030308';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.player) {
      this.grid.draw(this.ctx, this.player.x, this.player.y);
    }

    this.powerups.forEach((p) => p.draw(this.ctx));
    this.enemies.forEach((e) => e.draw(this.ctx));
    this.enemyBullets.forEach((eb) => eb.draw(this.ctx));
    this.bullets.forEach((b) => b.draw(this.ctx));
    this.drones.forEach((d) => d.draw(this.ctx));

    if (this.player && this.player.hp > 0) {
      this.player.draw(this.ctx, this.mouse);
    }

    this.particles.forEach((p) => p.draw(this.ctx));
    this.floatingTexts.forEach((ft) => ft.draw(this.ctx));

    if (this.isChronoWarping) {
      this.ctx.fillStyle = 'rgba(0, 240, 255, 0.07)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.lineWidth = 4;
      this.ctx.strokeRect(4, 4, this.canvas.width - 8, this.canvas.height - 8);
    }

    this.ctx.restore();
  }
}
