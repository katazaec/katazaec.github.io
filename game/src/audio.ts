import Phaser from 'phaser';
import { getSave, setMutedState } from './platform';

export type SfxKey =
  | 'sfx_jump'
  | 'sfx_spring'
  | 'sfx_shoot'
  | 'sfx_laser'
  | 'sfx_coin'
  | 'sfx_hit'
  | 'sfx_boss_hit'
  | 'sfx_boss_laser'
  | 'sfx_break'
  | 'sfx_buy'
  | 'sfx_gameover';

class SoundManager {
  private soundMgr: Phaser.Sound.BaseSoundManager | null = null;
  private bgm: Phaser.Sound.BaseSound | null = null;
  private unlocked = false;

  attach(scene: Phaser.Scene): void {
    this.soundMgr = scene.sound;
    this.soundMgr.mute = getSave().muted;
  }

  unlockAndStartBgm(): void {
    this.unlocked = true;
    if (!this.soundMgr) return;
    if (this.soundMgr instanceof Phaser.Sound.WebAudioSoundManager) {
      if (this.soundMgr.context && this.soundMgr.context.state === 'suspended') {
        this.soundMgr.context.resume().catch(() => {});
      }
    }
    this.ensureBgm();
  }

  ensureBgm(): void {
    if (!this.unlocked || !this.soundMgr) return;
    if (this.bgm && this.bgm.isPlaying) return;
    if (!this.soundMgr.game.cache.audio.exists('bgm_sky_hop')) return;
    if (!this.bgm) {
      this.bgm = this.soundMgr.add('bgm_sky_hop', {
        loop: true,
        volume: 0.28,
      });
    }
    if (!this.bgm.isPlaying) {
      this.bgm.play();
    }
  }

  play(key: SfxKey, volume = 0.45, detune = 0): void {
    if (!this.soundMgr || getSave().muted) return;
    if (!this.soundMgr.game.cache.audio.exists(key)) return;
    try {
      this.soundMgr.play(key, { volume, detune });
    } catch {
      // Ignore autoplay lock errors prior to first gesture
    }
  }

  isMuted(): boolean {
    return getSave().muted;
  }

  toggleMute(): boolean {
    const next = !getSave().muted;
    setMutedState(next);
    if (this.soundMgr) {
      this.soundMgr.mute = next;
    }
    return next;
  }
}

export const audio = new SoundManager();
