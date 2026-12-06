import { audio } from './audio';
import {
  AGENTS,
  AGENT_ORDER,
  BATTLE_PASS_TIERS,
  BP_MAX_TIER,
  BP_PREMIUM_PRICE,
  BP_XP_PER_TIER,
  getBattlePassTier,
  getXpForLevel,
  OUTFITS,
  OUTFIT_ORDER,
  RARITY_COLORS,
  RARITY_LABELS,
  WEAPONS,
  WEAPON_ORDER,
} from './config';
import {
  buyBattlePassPremium,
  claimAllAvailableBattlePass,
  claimBattlePassReward,
  countUnclaimedBattlePassRewards,
  getSave,
  persistSave,
  setCustomAgentImage,
} from './platform';
import {
  getAgentPreviewDataUrl,
  getOutfitPreviewDataUrl,
  loadAndResizeCustomImage,
} from './proceduralArt';
import { AgentId, OutfitId, WeaponId } from './types';

export type ShopTab = 'weapons' | 'outfits' | 'agents' | 'battlepass';

export interface ShopCallbacks {
  onEquipmentChanged?: () => void;
  onClose?: () => void;
}

class ShopUIController {
  private overlayEl: HTMLElement | null = null;
  private gridEl: HTMLElement | null = null;
  private coinsEl: HTMLElement | null = null;
  private levelPillEl: HTMLElement | null = null;
  private tabWeaponsEl: HTMLButtonElement | null = null;
  private tabOutfitsEl: HTMLButtonElement | null = null;
  private tabAgentsEl: HTMLButtonElement | null = null;
  private tabBattlePassEl: HTMLButtonElement | null = null;
  private closeBtnEl: HTMLButtonElement | null = null;
  private customFileInput: HTMLInputElement | null = null;

  private activeTab: ShopTab = 'weapons';
  private callbacks: ShopCallbacks = {};
  private isOpenFlag = false;
  private initialized = false;

  init(): void {
    if (this.initialized) return;
    this.initialized = true;

    this.overlayEl = document.getElementById('shop-overlay');
    this.gridEl = document.getElementById('shop-grid');
    this.coinsEl = document.getElementById('shop-coins-count');
    this.levelPillEl = document.getElementById('shop-level-pill');
    this.tabWeaponsEl = document.getElementById('tab-weapons') as HTMLButtonElement | null;
    this.tabOutfitsEl = document.getElementById('tab-outfits') as HTMLButtonElement | null;
    this.tabAgentsEl = document.getElementById('tab-agents') as HTMLButtonElement | null;
    this.tabBattlePassEl = document.getElementById('tab-battlepass') as HTMLButtonElement | null;
    this.closeBtnEl = document.getElementById('shop-close-btn') as HTMLButtonElement | null;
    this.customFileInput = document.getElementById('custom-agent-file') as HTMLInputElement | null;

    this.tabWeaponsEl?.addEventListener('click', () => {
      audio.unlockAndStartBgm();
      this.activeTab = 'weapons';
      this.render();
    });

    this.tabOutfitsEl?.addEventListener('click', () => {
      audio.unlockAndStartBgm();
      this.activeTab = 'outfits';
      this.render();
    });

    this.tabAgentsEl?.addEventListener('click', () => {
      audio.unlockAndStartBgm();
      this.activeTab = 'agents';
      this.render();
    });

    this.tabBattlePassEl?.addEventListener('click', () => {
      audio.unlockAndStartBgm();
      this.activeTab = 'battlepass';
      this.render();
    });

    this.closeBtnEl?.addEventListener('click', () => {
      audio.unlockAndStartBgm();
      this.close();
    });

    this.customFileInput?.addEventListener('change', async () => {
      const file = this.customFileInput?.files?.[0];
      if (!file) return;
      const resized = await loadAndResizeCustomImage(file);
      if (this.customFileInput) this.customFileInput.value = '';
      if (resized) {
        setCustomAgentImage(resized);
        audio.play('sfx_buy', 0.55);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      }
    });
  }

  isOpen(): boolean {
    return this.isOpenFlag;
  }

  clearCallbacks(): void {
    this.callbacks = {};
  }

  open(callbacks: ShopCallbacks = {}, initialTab?: ShopTab): void {
    this.init();
    this.callbacks = callbacks;
    if (initialTab) this.activeTab = initialTab;
    this.isOpenFlag = true;
    this.render();
    this.overlayEl?.classList.add('open');
  }

  close(): void {
    if (!this.isOpenFlag) return;
    this.isOpenFlag = false;
    this.overlayEl?.classList.remove('open');
    const cb = this.callbacks.onClose;
    this.callbacks = {};
    if (cb) cb();
  }

  private render(): void {
    const save = getSave();
    if (this.coinsEl) {
      this.coinsEl.textContent = String(save.coins);
    }
    if (this.levelPillEl) {
      const req = getXpForLevel(save.level);
      this.levelPillEl.textContent = `Уровень ${save.level} • ${save.xp}/${req} XP • Рекорд этажа: ${save.maxFloorReached}/40`;
    }

    this.tabWeaponsEl?.classList.toggle('active', this.activeTab === 'weapons');
    this.tabOutfitsEl?.classList.toggle('active', this.activeTab === 'outfits');
    this.tabAgentsEl?.classList.toggle('active', this.activeTab === 'agents');
    this.tabBattlePassEl?.classList.toggle('active', this.activeTab === 'battlepass');

    // Update Battle Pass unclaimed notification badge
    if (this.tabBattlePassEl) {
      const unclaimed = countUnclaimedBattlePassRewards();
      const existingBadge = this.tabBattlePassEl.querySelector('.tab-badge');
      if (unclaimed > 0) {
        if (existingBadge) {
          existingBadge.textContent = String(unclaimed);
        } else {
          const badge = document.createElement('span');
          badge.className = 'tab-badge';
          badge.textContent = String(unclaimed);
          this.tabBattlePassEl.appendChild(badge);
        }
      } else if (existingBadge) {
        existingBadge.remove();
      }
    }

    if (!this.gridEl) return;
    this.gridEl.innerHTML = '';
    this.gridEl.classList.toggle('bp-mode', this.activeTab === 'battlepass');

    if (this.activeTab === 'weapons') {
      for (const id of WEAPON_ORDER) {
        this.gridEl.appendChild(this.buildWeaponCard(id));
      }
    } else if (this.activeTab === 'outfits') {
      for (const id of OUTFIT_ORDER) {
        this.gridEl.appendChild(this.buildOutfitCard(id));
      }
    } else if (this.activeTab === 'agents') {
      for (const id of AGENT_ORDER) {
        this.gridEl.appendChild(this.buildAgentCard(id));
      }
    } else {
      this.renderBattlePass(this.gridEl);
    }
  }

  private buildWeaponCard(id: WeaponId): HTMLElement {
    const def = WEAPONS[id];
    const save = getSave();
    const owned = save.unlockedWeapons.includes(id);
    const equipped = save.equippedWeapon === id;

    const card = document.createElement('div');
    card.className = `shop-card${equipped ? ' equipped' : ''}`;

    const top = document.createElement('div');
    top.className = 'shop-card-top';

    const iconBox = document.createElement('div');
    iconBox.className = 'shop-icon-box';
    const badge = document.createElement('div');
    badge.className = 'shop-weapon-badge';
    badge.style.background = def.badgeBg;
    badge.textContent = def.symbol;
    iconBox.appendChild(badge);

    const info = document.createElement('div');
    info.className = 'shop-card-info';

    const headerRow = document.createElement('div');
    headerRow.className = 'shop-card-header-row';
    const rarityTag = document.createElement('span');
    rarityTag.className = 'rarity-tag';
    rarityTag.style.background = RARITY_COLORS[def.rarity];
    rarityTag.textContent = RARITY_LABELS[def.rarity];
    headerRow.appendChild(rarityTag);

    const nameEl = document.createElement('div');
    nameEl.className = 'shop-card-name';
    nameEl.textContent = def.name;
    const descEl = document.createElement('div');
    descEl.className = 'shop-card-desc';
    descEl.textContent = def.desc;

    info.appendChild(headerRow);
    info.appendChild(nameEl);
    info.appendChild(descEl);

    top.appendChild(iconBox);
    top.appendChild(info);
    card.appendChild(top);

    const statsEl = document.createElement('div');
    statsEl.className = 'shop-card-stats';
    const rate = (1000 / def.cooldownMs).toFixed(1);
    statsEl.textContent = `Урон: ${def.damage} • Скоростр.: ${rate}/с`;
    card.appendChild(statsEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    if (equipped) {
      btn.className = 'shop-action-btn equipped';
      btn.textContent = 'Выбрано';
      btn.disabled = true;
    } else if (owned) {
      btn.className = 'shop-action-btn equip';
      btn.textContent = 'Взять';
      btn.addEventListener('click', () => {
        save.equippedWeapon = id;
        persistSave();
        audio.play('sfx_coin', 0.4);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    } else if (def.bpOnly) {
      btn.className = 'shop-action-btn bp-locked';
      btn.textContent = 'Награда Баттл-пасса';
      btn.addEventListener('click', () => {
        this.activeTab = 'battlepass';
        this.render();
      });
    } else {
      btn.className = 'shop-action-btn buy';
      btn.textContent = `Купить — ${def.price} 🥕`;
      btn.disabled = save.coins < def.price;
      btn.addEventListener('click', () => {
        if (save.coins < def.price) return;
        save.coins -= def.price;
        save.unlockedWeapons.push(id);
        save.equippedWeapon = id;
        persistSave();
        audio.play('sfx_buy', 0.55);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    }

    card.appendChild(btn);
    return card;
  }

  private buildOutfitCard(id: OutfitId): HTMLElement {
    const def = OUTFITS[id];
    const save = getSave();
    const owned = save.unlockedOutfits.includes(id);
    const equipped = save.equippedOutfit === id;

    const card = document.createElement('div');
    card.className = `shop-card${equipped ? ' equipped' : ''}`;

    const top = document.createElement('div');
    top.className = 'shop-card-top';

    const iconBox = document.createElement('div');
    iconBox.className = 'shop-icon-box';
    const img = document.createElement('img');
    img.src = getOutfitPreviewDataUrl(def);
    img.alt = def.name;
    if (id === 'bird') {
      img.style.objectFit = 'cover';
      img.style.objectPosition = 'center bottom';
    }
    iconBox.appendChild(img);

    const info = document.createElement('div');
    info.className = 'shop-card-info';
    const headerRow = document.createElement('div');
    headerRow.className = 'shop-card-header-row';
    const rarityTag = document.createElement('span');
    rarityTag.className = 'rarity-tag';
    rarityTag.style.background = RARITY_COLORS[def.rarity];
    rarityTag.textContent = RARITY_LABELS[def.rarity];
    headerRow.appendChild(rarityTag);

    const nameEl = document.createElement('div');
    nameEl.className = 'shop-card-name';
    nameEl.textContent = def.name;
    const descEl = document.createElement('div');
    descEl.className = 'shop-card-desc';
    descEl.textContent = def.desc;
    info.appendChild(headerRow);
    info.appendChild(nameEl);
    info.appendChild(descEl);

    top.appendChild(iconBox);
    top.appendChild(info);
    card.appendChild(top);

    const btn = document.createElement('button');
    btn.type = 'button';
    if (equipped) {
      btn.className = 'shop-action-btn equipped';
      btn.textContent = 'Надето';
      btn.disabled = true;
    } else if (owned) {
      btn.className = 'shop-action-btn equip';
      btn.textContent = 'Надеть';
      btn.addEventListener('click', () => {
        save.equippedOutfit = id;
        persistSave();
        audio.play('sfx_coin', 0.4);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    } else if (def.bpOnly) {
      btn.className = 'shop-action-btn bp-locked';
      btn.textContent = 'Награда Баттл-пасса';
      btn.addEventListener('click', () => {
        this.activeTab = 'battlepass';
        this.render();
      });
    } else {
      btn.className = 'shop-action-btn buy';
      btn.textContent = `Купить — ${def.price} 🥕`;
      btn.disabled = save.coins < def.price;
      btn.addEventListener('click', () => {
        if (save.coins < def.price) return;
        save.coins -= def.price;
        save.unlockedOutfits.push(id);
        save.equippedOutfit = id;
        persistSave();
        audio.play('sfx_buy', 0.55);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    }

    card.appendChild(btn);
    return card;
  }

  private buildAgentCard(id: AgentId): HTMLElement {
    const def = AGENTS[id];
    const save = getSave();
    const owned = save.unlockedAgents.includes(id);
    const equipped = save.equippedAgent === id;

    const card = document.createElement('div');
    card.className = `shop-card${equipped ? ' equipped' : ''}${def.isCustom ? ' custom-card' : ''}`;

    const top = document.createElement('div');
    top.className = 'shop-card-top';

    const iconBox = document.createElement('div');
    iconBox.className = 'shop-icon-box';
    const img = document.createElement('img');
    img.src = getAgentPreviewDataUrl(def, save.customAgentImage);
    img.alt = def.name;
    iconBox.appendChild(img);

    const info = document.createElement('div');
    info.className = 'shop-card-info';
    const headerRow = document.createElement('div');
    headerRow.className = 'shop-card-header-row';
    const rarityTag = document.createElement('span');
    rarityTag.className = 'rarity-tag';
    rarityTag.style.background = RARITY_COLORS[def.rarity];
    rarityTag.textContent = def.isCustom ? 'СВОЙ СКИН' : RARITY_LABELS[def.rarity];
    headerRow.appendChild(rarityTag);

    const nameEl = document.createElement('div');
    nameEl.className = 'shop-card-name';
    nameEl.textContent = def.name;
    const descEl = document.createElement('div');
    descEl.className = 'shop-card-desc';
    descEl.textContent = def.desc;

    info.appendChild(headerRow);
    info.appendChild(nameEl);
    info.appendChild(descEl);

    top.appendChild(iconBox);
    top.appendChild(info);
    card.appendChild(top);

    const btnRow = document.createElement('div');
    btnRow.className = 'shop-btn-row';

    if (def.isCustom) {
      const uploadBtn = document.createElement('button');
      uploadBtn.type = 'button';
      uploadBtn.className = 'shop-action-btn upload';
      uploadBtn.textContent = save.customAgentImage ? 'Заменить фото' : 'Загрузить фото';
      uploadBtn.addEventListener('click', () => {
        this.customFileInput?.click();
      });
      btnRow.appendChild(uploadBtn);

      const selectBtn = document.createElement('button');
      selectBtn.type = 'button';
      if (equipped) {
        selectBtn.className = 'shop-action-btn equipped';
        selectBtn.textContent = 'Выбран';
        selectBtn.disabled = true;
      } else {
        selectBtn.className = 'shop-action-btn equip';
        selectBtn.textContent = 'Выбрать';
        selectBtn.addEventListener('click', () => {
          save.equippedAgent = id;
          persistSave();
          audio.play('sfx_coin', 0.4);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      }
      btnRow.appendChild(selectBtn);
      card.appendChild(btnRow);
      return card;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    if (equipped) {
      btn.className = 'shop-action-btn equipped';
      btn.textContent = 'Активен';
      btn.disabled = true;
    } else if (owned) {
      btn.className = 'shop-action-btn equip';
      btn.textContent = 'Выбрать';
      btn.addEventListener('click', () => {
        save.equippedAgent = id;
        persistSave();
        audio.play('sfx_coin', 0.4);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    } else if (def.bpOnly) {
      btn.className = 'shop-action-btn bp-locked';
      btn.textContent = 'Награда Баттл-пасса';
      btn.addEventListener('click', () => {
        this.activeTab = 'battlepass';
        this.render();
      });
    } else {
      btn.className = 'shop-action-btn buy';
      btn.textContent = `Нанять — ${def.price} 🥕`;
      btn.disabled = save.coins < def.price;
      btn.addEventListener('click', () => {
        if (save.coins < def.price) return;
        save.coins -= def.price;
        save.unlockedAgents.push(id);
        save.equippedAgent = id;
        persistSave();
        audio.play('sfx_buy', 0.55);
        this.callbacks.onEquipmentChanged?.();
        this.render();
      });
    }

    btnRow.appendChild(btn);
    card.appendChild(btnRow);
    return card;
  }

  private renderBattlePass(container: HTMLElement): void {
    const save = getSave();
    const currentTier = getBattlePassTier(save.bpXp);
    const xpIntoTier = save.bpXp % BP_XP_PER_TIER;
    const pct = currentTier >= BP_MAX_TIER ? 100 : Math.min(100, Math.round((xpIntoTier / BP_XP_PER_TIER) * 100));

    const summary = document.createElement('div');
    summary.className = 'bp-summary';

    const progWrap = document.createElement('div');
    progWrap.className = 'bp-progress-wrap';
    const title = document.createElement('div');
    title.className = 'bp-progress-title';
    title.textContent = `Баттл-пасс: Уровень ${currentTier}/${BP_MAX_TIER} (${xpIntoTier}/${BP_XP_PER_TIER} XP)`;
    const barBg = document.createElement('div');
    barBg.className = 'bp-bar-bg';
    const barFill = document.createElement('div');
    barFill.className = 'bp-bar-fill';
    barFill.style.width = `${pct}%`;
    barBg.appendChild(barFill);
    progWrap.appendChild(title);
    progWrap.appendChild(barBg);

    const controls = document.createElement('div');
    controls.className = 'bp-controls';

    const unclaimed = countUnclaimedBattlePassRewards();
    if (unclaimed > 0) {
      const claimAllBtn = document.createElement('button');
      claimAllBtn.type = 'button';
      claimAllBtn.className = 'shop-action-btn equip';
      claimAllBtn.style.width = 'auto';
      claimAllBtn.textContent = `Забрать всё (${unclaimed})`;
      claimAllBtn.addEventListener('click', () => {
        const claimed = claimAllAvailableBattlePass();
        if (claimed > 0) {
          audio.play('sfx_buy', 0.6);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        }
      });
      controls.appendChild(claimAllBtn);
    }

    if (!save.bpPremium) {
      const premBtn = document.createElement('button');
      premBtn.type = 'button';
      premBtn.className = 'shop-action-btn buy';
      premBtn.style.width = 'auto';
      premBtn.textContent = `Премиум — ${BP_PREMIUM_PRICE} 🥕`;
      premBtn.disabled = save.coins < BP_PREMIUM_PRICE;
      premBtn.addEventListener('click', () => {
        if (buyBattlePassPremium()) {
          audio.play('sfx_buy', 0.65);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        }
      });
      controls.appendChild(premBtn);
    } else {
      const activeTag = document.createElement('div');
      activeTag.className = 'shop-action-btn equipped';
      activeTag.style.width = 'auto';
      activeTag.textContent = '★ ПРЕМИУМ АКТИВЕН';
      controls.appendChild(activeTag);
    }

    summary.appendChild(progWrap);
    summary.appendChild(controls);
    container.appendChild(summary);

    for (const tierDef of BATTLE_PASS_TIERS) {
      const unlocked = tierDef.tier <= currentTier;
      const row = document.createElement('div');
      row.className = `bp-tier-row${unlocked ? ' unlocked' : ''}`;

      const num = document.createElement('div');
      num.className = 'bp-tier-num';
      num.innerHTML = `<span style="font-size:10px;opacity:0.8">УР.</span><span>${tierDef.tier}</span>`;
      row.appendChild(num);

      row.appendChild(this.buildBpCell(tierDef.tier, 'free', tierDef.free.label, unlocked, true));
      row.appendChild(
        this.buildBpCell(tierDef.tier, 'premium', tierDef.premium.label, unlocked, save.bpPremium),
      );

      container.appendChild(row);
    }
  }

  private buildBpCell(
    tier: number,
    track: 'free' | 'premium',
    label: string,
    tierUnlocked: boolean,
    trackUnlocked: boolean,
  ): HTMLElement {
    const save = getSave();
    const claimed =
      track === 'free'
        ? save.bpClaimedFree.includes(tier)
        : save.bpClaimedPremium.includes(tier);

    const cell = document.createElement('div');
    cell.className = `bp-track-cell${track === 'premium' ? ' premium' : ''}`;

    const tag = document.createElement('div');
    tag.className = 'bp-track-tag';
    tag.textContent = track === 'free' ? 'Бесплатно' : '★ Премиум';

    const name = document.createElement('div');
    name.className = 'bp-reward-label';
    name.textContent = label;

    const btn = document.createElement('button');
    btn.type = 'button';
    if (claimed) {
      btn.className = 'shop-action-btn equipped';
      btn.textContent = 'Получено ✓';
      btn.disabled = true;
    } else if (tierUnlocked && trackUnlocked) {
      btn.className = 'shop-action-btn buy';
      btn.textContent = 'Забрать';
      btn.addEventListener('click', () => {
        if (claimBattlePassReward(tier, track)) {
          audio.play('sfx_buy', 0.55);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        }
      });
    } else {
      btn.className = 'shop-action-btn buy';
      btn.textContent = trackUnlocked ? `Уровень ${tier}` : 'Нужен Премиум';
      btn.disabled = true;
    }

    cell.appendChild(tag);
    cell.appendChild(name);
    cell.appendChild(btn);
    return cell;
  }
}

export const shopUI = new ShopUIController();
