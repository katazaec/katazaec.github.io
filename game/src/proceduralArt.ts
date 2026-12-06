import Phaser from 'phaser';
import { AGENTS, OUTFITS } from './config';
import { AgentDef, BossDef, OutfitDef } from './types';

/**
 * Safely draws an HTMLImageElement or HTMLCanvasElement onto a 2D context.
 * Prevents `Cannot read properties of null (reading 'drawImage')` and broken-image exceptions.
 */
export function safeDrawImage(
  ctx: CanvasRenderingContext2D | null | undefined,
  source: HTMLImageElement | HTMLCanvasElement | null | undefined,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
): boolean {
  if (!ctx || !source) return false;
  if (source instanceof HTMLImageElement) {
    if (!source.complete || source.naturalWidth <= 0 || source.naturalHeight <= 0) {
      return false;
    }
  } else if (source instanceof HTMLCanvasElement) {
    if (source.width <= 0 || source.height <= 0) {
      return false;
    }
  }
  try {
    ctx.drawImage(source, dx, dy, dw, dh);
    return true;
  } catch {
    return false;
  }
}

/**
 * Resize an uploaded user image safely to a compact square PNG data URL for storage & Phaser.
 */
export function loadAndResizeCustomImage(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
          resolve(null);
          return;
        }
        const size = 192;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        // Preserve aspect ratio, bottom-center anchored
        const scale = Math.min((size - 16) / img.naturalWidth, (size - 16) / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        const x = (size - w) / 2;
        const y = size - h - 6;
        const ok = safeDrawImage(ctx, img, x, y, w, h);
        if (!ok) {
          resolve(null);
          return;
        }
        try {
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Draws a cute procedural fluffy cat-bunny with floppy ears, outfit, and agent accessory.
 */
export function drawCatBunnyToContext(
  ctx: CanvasRenderingContext2D | null,
  w: number,
  h: number,
  agent: AgentDef,
  outfit: OutfitDef | null,
): void {
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.62;
  const scale = Math.min(w, h) / 160;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const OUTLINE = '#4c2e1f';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Optional aura glow from epic/legendary/mythic outfit
  if (outfit?.auraColor) {
    const grad = ctx.createRadialGradient(0, -8, 14, 0, -8, 70);
    grad.addColorStop(0, outfit.auraColor + '70');
    grad.addColorStop(1, outfit.auraColor + '00');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -8, 70, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cape behind body if agent has cape
  if (agent.accessory === 'cape') {
    ctx.fillStyle = agent.accessoryColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-26, -6);
    ctx.quadraticCurveTo(-48, 22, -36, 46);
    ctx.lineTo(36, 46);
    ctx.quadraticCurveTo(48, 22, 26, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const bodyFill = outfit && outfit.id !== 'classic' ? outfit.suitColor : agent.furColor;
  const trimFill = outfit && outfit.id !== 'classic' ? outfit.trimColor : agent.bellyColor;

  // Long floppy cat-bunny ears with soft shading
  const drawEar = (dir: number) => {
    ctx.save();
    ctx.translate(dir * 26, -34);
    ctx.rotate(dir * 0.44);
    ctx.fillStyle = agent.furColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.ellipse(0, 18, 12.5, 29, 0, 0, Math.PI * 2);
    ctx.fill();
    // Soft highlight along outer ear curve
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-dir * 3, 12, 4.5, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = agent.earInnerColor;
    ctx.beginPath();
    ctx.ellipse(0, 20, 6.2, 18.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawEar(-1);
  drawEar(1);

  // Chubby plush body with soft 3D sheen
  ctx.fillStyle = bodyFill;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 18, 34, 33, 0, 0, Math.PI * 2);
  ctx.fill();
  const bodyShade = ctx.createRadialGradient(-10, 4, 6, 0, 18, 36);
  bodyShade.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
  bodyShade.addColorStop(0.65, 'rgba(255, 255, 255, 0)');
  bodyShade.addColorStop(1, 'rgba(76, 46, 31, 0.2)');
  ctx.fillStyle = bodyShade;
  ctx.fill();
  ctx.stroke();

  // Soft belly patch
  ctx.fillStyle = trimFill;
  ctx.beginPath();
  ctx.ellipse(0, 22, 20, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.ellipse(-4, 15, 9, 8, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Cute plush paws
  ctx.fillStyle = agent.furColor;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.2;
  // Feet
  ctx.beginPath();
  ctx.ellipse(-16, 47, 12, 8.5, -0.1, 0, Math.PI * 2);
  ctx.ellipse(16, 47, 12, 8.5, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Cute paw pads
  ctx.fillStyle = agent.earInnerColor;
  ctx.beginPath();
  ctx.ellipse(-16, 48, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(16, 48, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Arms
  ctx.fillStyle = agent.furColor;
  ctx.beginPath();
  ctx.ellipse(-30, 16, 9, 12, 0.35, 0, Math.PI * 2);
  ctx.ellipse(30, 16, 9, 12, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Fluffy rounded head with soft radial shading
  ctx.fillStyle = agent.furColor;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, -18, 33, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  const headShade = ctx.createRadialGradient(-10, -30, 5, 0, -18, 34);
  headShade.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
  headShade.addColorStop(0.65, 'rgba(255, 255, 255, 0)');
  headShade.addColorStop(1, 'rgba(76, 46, 31, 0.18)');
  ctx.fillStyle = headShade;
  ctx.fill();
  ctx.stroke();

  // Subtle cute tabby forehead marks
  ctx.strokeStyle = 'rgba(76, 46, 31, 0.25)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -43);
  ctx.lineTo(0, -35);
  ctx.moveTo(-7, -42);
  ctx.lineTo(-5, -36);
  ctx.moveTo(7, -42);
  ctx.lineTo(5, -36);
  ctx.stroke();

  // Soft rosy cheeks
  ctx.fillStyle = 'rgba(255, 126, 154, 0.48)';
  ctx.beginPath();
  ctx.ellipse(-19, -10, 7, 4.2, 0, 0, Math.PI * 2);
  ctx.ellipse(19, -10, 7, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Big glossy sparkling eyes
  const drawEye = (ex: number) => {
    ctx.fillStyle = agent.eyeColor;
    ctx.beginPath();
    ctx.arc(ex, -19, 6.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 2.2, -21.2, 2.6, 0, Math.PI * 2);
    ctx.arc(ex + 2.2, -16.8, 1.2, 0, Math.PI * 2);
    ctx.fill();
  };
  drawEye(-12.5);
  drawEye(12.5);

  // Cute cat-bunny nose & smile
  ctx.fillStyle = '#ff7b9c';
  ctx.beginPath();
  ctx.ellipse(0, -11, 4, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(-4, -7.2, 4, 0.12, Math.PI * 0.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, -7.2, 4, Math.PI * 0.15, Math.PI * 0.88);
  ctx.stroke();

  // Whiskers
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-22, -13);
  ctx.lineTo(-35, -15);
  ctx.moveTo(-22, -9);
  ctx.lineTo(-34, -8);
  ctx.moveTo(22, -13);
  ctx.lineTo(35, -15);
  ctx.moveTo(22, -9);
  ctx.lineTo(34, -8);
  ctx.stroke();

  // Agent accessory
  drawAgentAccessory(ctx, agent);

  // Outfit headgear
  if (outfit) {
    drawOutfitHat(ctx, outfit);
  }

  ctx.restore();
}

function drawAgentAccessory(ctx: CanvasRenderingContext2D, agent: AgentDef): void {
  ctx.save();
  ctx.strokeStyle = '#3b2016';
  ctx.lineWidth = 2.5;

  switch (agent.accessory) {
    case 'scarf':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.roundRect(-24, 2, 48, 11, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(8, 10, 11, 18, 4);
      ctx.fill();
      ctx.stroke();
      break;
    case 'bandana':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.roundRect(-30, -35, 60, 10, 4);
      ctx.fill();
      ctx.stroke();
      break;
    case 'bow':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.ellipse(-18, -42, 9, 6, -0.3, 0, Math.PI * 2);
      ctx.ellipse(-4, -42, 9, 6, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-11, -42, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'glasses':
      ctx.strokeStyle = agent.accessoryColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-12, -19, 9, 0, Math.PI * 2);
      ctx.arc(12, -19, 9, 0, Math.PI * 2);
      ctx.moveTo(-3, -19);
      ctx.lineTo(3, -19);
      ctx.stroke();
      break;
    case 'goggles':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.roundRect(-26, -42, 52, 14, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#90e0ef';
      ctx.beginPath();
      ctx.arc(-11, -35, 6, 0, Math.PI * 2);
      ctx.arc(11, -35, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'visor':
      ctx.fillStyle = agent.accessoryColor + 'cc';
      ctx.beginPath();
      ctx.roundRect(-24, -25, 48, 12, 6);
      ctx.fill();
      ctx.stroke();
      break;
    case 'monocle':
      ctx.strokeStyle = agent.accessoryColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(12, -19, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(21, -19);
      ctx.lineTo(24, 4);
      ctx.stroke();
      break;
    case 'star_pin':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.arc(16, -38, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'crown_mini':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.moveTo(-14, -42);
      ctx.lineTo(-10, -56);
      ctx.lineTo(-3, -46);
      ctx.lineTo(0, -58);
      ctx.lineTo(3, -46);
      ctx.lineTo(10, -56);
      ctx.lineTo(14, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'halo_mini':
      ctx.strokeStyle = agent.accessoryColor;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -54, 18, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'antenna':
      ctx.strokeStyle = agent.accessoryColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -45);
      ctx.lineTo(0, -60);
      ctx.stroke();
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.arc(0, -62, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'earrings':
      ctx.fillStyle = agent.accessoryColor;
      ctx.beginPath();
      ctx.arc(-32, -8, 4.5, 0, Math.PI * 2);
      ctx.arc(32, -8, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    default:
      break;
  }
  ctx.restore();
}

function drawOutfitHat(ctx: CanvasRenderingContext2D, outfit: OutfitDef): void {
  if (outfit.hatStyle === 'none') return;
  ctx.save();
  ctx.strokeStyle = '#3b2016';
  ctx.lineWidth = 3;

  switch (outfit.hatStyle) {
    case 'crown':
      ctx.fillStyle = outfit.trimColor;
      ctx.beginPath();
      ctx.moveTo(-20, -42);
      ctx.lineTo(-16, -62);
      ctx.lineTo(-6, -49);
      ctx.lineTo(0, -65);
      ctx.lineTo(6, -49);
      ctx.lineTo(16, -62);
      ctx.lineTo(20, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'wizard':
      ctx.fillStyle = outfit.suitColor;
      ctx.beginPath();
      ctx.ellipse(0, -42, 34, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-20, -43);
      ctx.lineTo(2, -74);
      ctx.lineTo(20, -43);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'helmet':
      ctx.strokeStyle = outfit.trimColor;
      ctx.lineWidth = 4;
      ctx.fillStyle = 'rgba(180, 240, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(0, -18, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'pirate':
      ctx.fillStyle = '#2b2d42';
      ctx.beginPath();
      ctx.moveTo(-34, -40);
      ctx.quadraticCurveTo(0, -68, 34, -40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = outfit.trimColor;
      ctx.beginPath();
      ctx.arc(0, -49, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'viking':
      ctx.fillStyle = '#adb5bd';
      ctx.beginPath();
      ctx.arc(0, -34, 28, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8f9fa';
      ctx.beginPath();
      ctx.moveTo(-25, -42);
      ctx.quadraticCurveTo(-40, -56, -28, -64);
      ctx.lineTo(-20, -48);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(25, -42);
      ctx.quadraticCurveTo(40, -56, 28, -64);
      ctx.lineTo(20, -48);
      ctx.fill();
      ctx.stroke();
      break;
    case 'halo':
      ctx.strokeStyle = outfit.trimColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, -56, 22, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'horns':
      ctx.fillStyle = outfit.trimColor;
      ctx.beginPath();
      ctx.moveTo(-18, -42);
      ctx.lineTo(-28, -62);
      ctx.lineTo(-8, -46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, -42);
      ctx.lineTo(28, -62);
      ctx.lineTo(8, -46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'chef':
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-12, -55, 12, 0, Math.PI * 2);
      ctx.arc(0, -60, 14, 0, Math.PI * 2);
      ctx.arc(12, -55, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(-18, -50, 36, 10);
      ctx.strokeRect(-18, -50, 36, 10);
      break;
    case 'samurai':
      ctx.fillStyle = outfit.suitColor;
      ctx.beginPath();
      ctx.arc(0, -34, 30, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = outfit.trimColor;
      ctx.beginPath();
      ctx.moveTo(0, -46);
      ctx.lineTo(-14, -64);
      ctx.lineTo(0, -54);
      ctx.lineTo(14, -64);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'headphones':
      ctx.strokeStyle = outfit.trimColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -22, 35, Math.PI * 1.1, -Math.PI * 0.1);
      ctx.stroke();
      ctx.fillStyle = outfit.trimColor;
      ctx.beginPath();
      ctx.roundRect(-40, -28, 10, 20, 5);
      ctx.roundRect(30, -28, 10, 20, 5);
      ctx.fill();
      ctx.stroke();
      break;
    case 'pharaoh':
      ctx.fillStyle = outfit.suitColor;
      ctx.beginPath();
      ctx.moveTo(-34, -4);
      ctx.lineTo(-26, -46);
      ctx.lineTo(26, -46);
      ctx.lineTo(34, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'shark':
      ctx.fillStyle = outfit.suitColor;
      ctx.beginPath();
      ctx.moveTo(-8, -44);
      ctx.quadraticCurveTo(4, -68, 12, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'bee':
      ctx.strokeStyle = '#2b2d42';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-10, -44);
      ctx.lineTo(-16, -60);
      ctx.moveTo(10, -44);
      ctx.lineTo(16, -60);
      ctx.stroke();
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(-16, -61, 4.5, 0, Math.PI * 2);
      ctx.arc(16, -61, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'dino':
      ctx.fillStyle = outfit.trimColor;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 12 - 5, -43);
        ctx.lineTo(i * 12, -57);
        ctx.lineTo(i * 12 + 5, -43);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    case 'unicorn':
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(-6, -44);
      ctx.lineTo(0, -68);
      ctx.lineTo(6, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'visor':
      ctx.fillStyle = outfit.trimColor + 'cc';
      ctx.beginPath();
      ctx.roundRect(-25, -26, 50, 12, 6);
      ctx.fill();
      ctx.stroke();
      break;
    default:
      break;
  }
  ctx.restore();
}

/**
 * Generates or updates a Phaser CanvasTexture for the currently equipped Agent + Outfit.
 * Returns the texture key to use on the player sprite, plus the scale multiplier.
 */
export function resolvePlayerTexture(
  scene: Phaser.Scene,
  agentId: string,
  outfitId: string,
  customImageUrl: string | null,
  onAsyncReady?: (key: string) => void,
): { key: string; scaleMult: number } {
  const agent = AGENTS[agentId] ?? AGENTS.classic_bunny;
  const outfit = OUTFITS[outfitId] ?? OUTFITS.classic;

  // 1. Custom uploaded cat-bunny image
  if (agent.isCustom && customImageUrl) {
    const customKey = 'player_custom_tex';
    if (scene.textures.exists(customKey)) {
      scene.textures.remove(customKey);
    }
    const canvasTex = scene.textures.createCanvas(customKey, 160, 160);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      // Draw immediate fallback silhouette while image decodes
      drawCatBunnyToContext(ctx, 160, 160, agent, outfit);
      canvasTex.refresh();

      const img = new Image();
      img.onload = () => {
        if (!scene.sys || !scene.sys.isActive()) return;
        if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const existing = scene.textures.get(customKey) as Phaser.Textures.CanvasTexture | undefined;
        const c = existing?.getContext?.();
        if (c && existing) {
          c.clearRect(0, 0, 160, 160);
          const s = Math.min(148 / img.naturalWidth, 148 / img.naturalHeight);
          const dw = img.naturalWidth * s;
          const dh = img.naturalHeight * s;
          if (safeDrawImage(c, img, (160 - dw) / 2, 160 - dh - 4, dw, dh)) {
            existing.refresh();
            onAsyncReady?.(customKey);
          }
        }
      };
      img.src = customImageUrl;
      return { key: customKey, scaleMult: 0.62 };
    }
  }

  // 2. Classic default agent + one of the 4 original raster outfits => use crisp original raster sprite!
  if (agent.id === 'classic_bunny' && outfit.textureKey && scene.textures.exists(outfit.textureKey)) {
    return { key: outfit.textureKey, scaleMult: 0.32 * outfit.scaleAdjust };
  }

  // 3. Procedural composite for all 26 agents × 28 outfits
  const compKey = `player_comp_${agent.id}_${outfit.id}`;
  if (!scene.textures.exists(compKey)) {
    const canvasTex = scene.textures.createCanvas(compKey, 160, 160);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      drawCatBunnyToContext(ctx, 160, 160, agent, outfit);
      canvasTex.refresh();
    }
  }
  return {
    key: scene.textures.exists(compKey) ? compKey : 'catbunny_classic',
    scaleMult: scene.textures.exists(compKey) ? 0.62 : 0.32,
  };
}

/**
 * Creates a stylized cute cartoon toy-mech boss texture matching boss_vacuum.png's soft painterly aesthetic.
 */
export function ensureBossTexture(scene: Phaser.Scene, boss: BossDef): { key: string; scale: number } {
  if (boss.useRasterKey && scene.textures.exists(boss.useRasterKey)) {
    return { key: boss.useRasterKey, scale: 0.36 };
  }

  const key = `boss_proc_${boss.id}`;
  if (scene.textures.exists(key)) {
    return { key, scale: 0.92 };
  }

  const size = 200;
  const canvasTex = scene.textures.createCanvas(key, size, size);
  if (!canvasTex) {
    return { key: 'boss_vacuum', scale: 0.36 };
  }
  const ctx = canvasTex.getContext();
  if (!ctx) {
    return { key: 'boss_vacuum', scale: 0.36 };
  }

  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2 + 12;
  const OUTLINE = '#4a281d';

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft pastel glow halo behind boss
  const glow = ctx.createRadialGradient(0, 0, 22, 0, 0, 88);
  glow.addColorStop(0, boss.accentColor + '55');
  glow.addColorStop(1, boss.accentColor + '00');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, Math.PI * 2);
  ctx.fill();

  // Cute rounded bottom hover-thrusters
  ctx.fillStyle = '#c4d2de';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.5;
  for (const tx of [-28, 0, 28]) {
    ctx.beginPath();
    ctx.ellipse(tx, 42, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9ef7ff';
    ctx.beginPath();
    ctx.ellipse(tx, 44, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c4d2de';
  }

  // Cute rounded side blasters / wings (no harsh boxy rectangles)
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * 66, 8);
    if (boss.bodyShape === 'diamond' || boss.bodyShape === 'dragon') {
      // Cute rounded cartoon wing pods
      ctx.fillStyle = boss.secondaryColor;
      ctx.beginPath();
      ctx.ellipse(dir * 6, -10, 20, 13, dir * -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.beginPath();
      ctx.ellipse(dir * 4, -14, 11, 5, dir * -0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    // Rounded laser barrel
    ctx.fillStyle = '#cfdbe6';
    ctx.beginPath();
    ctx.roundRect(-12, -8, 24, 16, 8);
    ctx.fill();
    ctx.stroke();
    // Nozzle tip
    ctx.fillStyle = boss.accentColor;
    ctx.beginPath();
    ctx.arc(dir * 12, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Top decorative ears / crown / horns (soft rounded cartoon curves)
  if (boss.bodyShape === 'crown' || boss.bodyShape === 'dragon') {
    ctx.fillStyle = boss.accentColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.8;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 26, -34);
      ctx.quadraticCurveTo(dir * 48, -62, dir * 32, -62);
      ctx.quadraticCurveTo(dir * 20, -56, dir * 14, -38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (boss.bodyShape === 'hex') {
    // Cute rounded crystal ears
    ctx.fillStyle = boss.accentColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.8;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(dir * 34, -36, 11, 16, dir * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Main bubbly toy-mech dome chassis
  ctx.fillStyle = boss.primaryColor;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  if (boss.bodyShape === 'saucer') {
    ctx.ellipse(0, -6, 62, 42, 0, 0, Math.PI * 2);
  } else if (boss.bodyShape === 'mech') {
    ctx.roundRect(-56, -46, 112, 84, 34);
  } else if (boss.bodyShape === 'hex') {
    ctx.roundRect(-55, -46, 110, 82, 38);
  } else {
    ctx.ellipse(0, -4, 58, 48, 0, 0, Math.PI * 2);
  }
  ctx.fill();

  // Painterly 3D cel-shading gradient over chassis
  const domeShade = ctx.createRadialGradient(-18, -26, 8, 0, -4, 62);
  domeShade.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  domeShade.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
  domeShade.addColorStop(1, 'rgba(74, 40, 29, 0.28)');
  ctx.fillStyle = domeShade;
  ctx.fill();
  ctx.stroke();

  // Glossy specular crescent highlight on upper-left dome (matches boss_vacuum.png)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.46)';
  ctx.beginPath();
  ctx.ellipse(-26, -24, 15, 7, -0.52, 0, Math.PI * 2);
  ctx.fill();

  // Iconic silver-blue metallic bumper ring around lower waist (echoes boss_vacuum.png!)
  const ringGrad = ctx.createLinearGradient(0, 8, 0, 38);
  ringGrad.addColorStop(0, '#eef5fc');
  ringGrad.addColorStop(0.5, '#c4d4e3');
  ringGrad.addColorStop(1, '#8ea3b8');
  ctx.fillStyle = ringGrad;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 22, 64, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute accent seam bolts on bumper
  ctx.fillStyle = boss.secondaryColor;
  for (const bx of [-42, -16, 16, 42]) {
    ctx.beginPath();
    ctx.arc(bx, 25, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark rounded glossy visor mask for eyes (matches boss_vacuum.png!)
  ctx.fillStyle = '#332938';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(-36, -18, 72, 26, 13);
  ctx.fill();
  ctx.stroke();

  // Expressive glowing cartoon eyes with cute angry slant & white shine
  const drawBossEye = (dir: number) => {
    ctx.save();
    ctx.translate(dir * 16, -5);
    ctx.fillStyle = boss.eyeColor;
    ctx.beginPath();
    ctx.ellipse(0, 1, 10.5, 7.5, dir * -0.18, 0, Math.PI * 2);
    ctx.fill();
    // Cute specular shine
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-3, -2, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawBossEye(-1);
  drawBossEye(1);

  // Iconic concentric yellow-and-coral stomp target button on top!
  ctx.fillStyle = '#ffe052';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, -49, 25, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ff6b4a';
  ctx.beginPath();
  ctx.ellipse(0, -51, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#fff39e';
  ctx.beginPath();
  ctx.ellipse(0, -52, 7.5, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  canvasTex.refresh();
  return { key, scale: 0.88 };
}

// Cached preview thumbnails for Shop UI cards
const previewCache = new Map<string, string>();

export function getAgentPreviewDataUrl(agent: AgentDef, customUrl?: string | null): string {
  if (agent.isCustom && customUrl) {
    return customUrl;
  }
  const cacheKey = `agent_${agent.id}`;
  const cached = previewCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  drawCatBunnyToContext(ctx, 96, 96, agent, null);
  try {
    const url = canvas.toDataURL('image/png');
    previewCache.set(cacheKey, url);
    return url;
  } catch {
    return '';
  }
}

export function getOutfitPreviewDataUrl(outfit: OutfitDef): string {
  if (outfit.imagePath) return outfit.imagePath;
  const cacheKey = `outfit_${outfit.id}`;
  const cached = previewCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  drawCatBunnyToContext(ctx, 96, 96, AGENTS.classic_bunny, outfit);
  try {
    const url = canvas.toDataURL('image/png');
    previewCache.set(cacheKey, url);
    return url;
  } catch {
    return '';
  }
}
