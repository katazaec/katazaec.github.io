(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-cgCxUO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-cgCxUO/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser5 = __toESM(require_phaser_global_shim());

  // src/data/agents.ts
  var AGENTS_LIST = [
    // Special Custom Upload Agent Slot
    {
      id: "custom",
      name: "\u0421\u0432\u043E\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446",
      title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0430\u0433\u0435\u043D\u0442",
      desc: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438 \u0441\u0432\u043E\u0451 \u0444\u043E\u0442\u043E \u043A\u043E\u0442\u043E\u0437\u0430\u0439\u0446\u0430! +10% \u043F\u0440\u044B\u0436\u043E\u043A, +10% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, +10% \u{1F955}.",
      rarity: "mythic",
      price: 0,
      isCustom: true,
      furColor: "#b8c0cc",
      bellyColor: "#ffffff",
      earInnerColor: "#ffb3c6",
      eyeColor: "#2b2d42",
      accessory: "star_pin",
      accessoryColor: "#ffd166",
      perks: { jumpMult: 0.1, speedMult: 0.1, coinMult: 0.1 }
    },
    // 26 Built-in Playable Cat-Bunny Agents (all procedural, zero external images)
    {
      id: "classic_bunny",
      name: "\u041F\u0443\u0448\u043E\u043A",
      title: "\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446",
      desc: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0441\u0435\u0440\u044B\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446. \u0421\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u043E\u0435\u0446.",
      rarity: "common",
      price: 0,
      furColor: "#9aa0a8",
      bellyColor: "#f1f3f5",
      earInnerColor: "#ffb3c6",
      eyeColor: "#22223b",
      accessory: "none",
      accessoryColor: "#ffffff",
      perks: {}
    },
    {
      id: "snowball",
      name: "\u0421\u043D\u0435\u0436\u043E\u043A",
      title: "\u0417\u0438\u043C\u043D\u0438\u0439 \u043F\u0440\u044B\u0433\u0443\u043D",
      desc: "\u0411\u0435\u043B\u043E\u0441\u043D\u0435\u0436\u043D\u044B\u0439 \u043F\u0443\u0448\u0438\u0441\u0442\u0438\u043A. +10% \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u0440\u044B\u0436\u043A\u0430.",
      rarity: "common",
      price: 60,
      furColor: "#f8f9fa",
      bellyColor: "#e0f7ff",
      earInnerColor: "#ffc8dd",
      eyeColor: "#0077b6",
      accessory: "scarf",
      accessoryColor: "#4cc9f0",
      perks: { jumpMult: 0.1 }
    },
    {
      id: "ginger",
      name: "\u0420\u044B\u0436\u0438\u043A",
      title: "\u041E\u0437\u043E\u0440\u043D\u043E\u0439 \u0431\u0435\u0433\u0443\u043D",
      desc: "\u0428\u0443\u0441\u0442\u0440\u044B\u0439 \u0440\u044B\u0436\u0438\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446. +14% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F.",
      rarity: "common",
      price: 80,
      furColor: "#f48c06",
      bellyColor: "#fff3b0",
      earInnerColor: "#ffccd5",
      eyeColor: "#38b000",
      accessory: "bandana",
      accessoryColor: "#e63946",
      perks: { speedMult: 0.14 }
    },
    {
      id: "peach",
      name: "\u041F\u0435\u0440\u0441\u0438\u043A",
      title: "\u0421\u043E\u0431\u0438\u0440\u0430\u0442\u0435\u043B\u044C \u043C\u043E\u0440\u043A\u043E\u0432\u043E\u043A",
      desc: "\u0427\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0440\u043A\u043E\u0432\u043A\u0438 \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430. \u041C\u0430\u0433\u043D\u0438\u0442 +70, +15% \u{1F955}.",
      rarity: "common",
      price: 100,
      furColor: "#ffbe98",
      bellyColor: "#fff5eb",
      earInnerColor: "#ff8fa3",
      eyeColor: "#5e503f",
      accessory: "bow",
      accessoryColor: "#ff5c8a",
      perks: { magnetBonus: 70, coinMult: 0.15 }
    },
    {
      id: "shadow_cat",
      name: "\u0422\u0435\u043D\u044C",
      title: "\u041D\u043E\u0447\u043D\u043E\u0439 \u043E\u0445\u043E\u0442\u043D\u0438\u043A",
      desc: "\u0423\u0433\u043E\u043B\u044C\u043D\u043E-\u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446. +15% \u0448\u0430\u043D\u0441 \u043A\u0440\u0438\u0442\u0430 (2\xD7 \u0443\u0440\u043E\u043D).",
      rarity: "common",
      price: 120,
      furColor: "#2b2d42",
      bellyColor: "#4a4e69",
      earInnerColor: "#c9184a",
      eyeColor: "#ffd166",
      accessory: "bandana",
      accessoryColor: "#d90429",
      perks: { critChance: 0.15, speedMult: 0.08 }
    },
    {
      id: "minty",
      name: "\u041C\u044F\u0442\u043A\u0430",
      title: "\u0421\u0432\u0435\u0436\u0438\u0439 \u0432\u0435\u0442\u0435\u0440",
      desc: "\u041C\u044F\u0442\u043D\u044B\u0439 \u043F\u0443\u0448\u0438\u0441\u0442\u0438\u043A. +12% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043E\u0440\u0443\u0436\u0438\u044F.",
      rarity: "rare",
      price: 150,
      furColor: "#80ed99",
      bellyColor: "#e9ffdb",
      earInnerColor: "#57cc99",
      eyeColor: "#1b4332",
      accessory: "glasses",
      accessoryColor: "#22577a",
      perks: { fireRateMult: 0.12, jumpMult: 0.06 }
    },
    {
      id: "caramel",
      name: "\u041A\u0430\u0440\u0430\u043C\u0435\u043B\u044C\u043A\u0430",
      title: "\u0421\u043B\u0430\u0434\u043A\u0438\u0439 \u0442\u0430\u043B\u0438\u0441\u043C\u0430\u043D",
      desc: "\u041F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u0443\u0434\u0430\u0447\u0443! +15% \u{1F955} \u0438 \u043C\u0430\u0433\u043D\u0438\u0442 +55.",
      rarity: "rare",
      price: 180,
      furColor: "#dda15e",
      bellyColor: "#fefae0",
      earInnerColor: "#ffb5a7",
      eyeColor: "#6c584c",
      accessory: "bow",
      accessoryColor: "#ff9f1c",
      perks: { coinMult: 0.15, magnetBonus: 55 }
    },
    {
      id: "sky_bolt",
      name: "\u041C\u043E\u043B\u043D\u0438\u044F",
      title: "\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0439 \u0441\u043F\u0440\u0438\u043D\u0442\u0435\u0440",
      desc: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E-\u0441\u0438\u043D\u0438\u0439 \u0430\u0433\u0435\u043D\u0442. +22% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0438 +10% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C.",
      rarity: "rare",
      price: 210,
      furColor: "#48cae4",
      bellyColor: "#caf0f8",
      earInnerColor: "#0096c7",
      eyeColor: "#ffe600",
      accessory: "goggles",
      accessoryColor: "#ffb703",
      perks: { speedMult: 0.22, fireRateMult: 0.1 }
    },
    {
      id: "sakura",
      name: "\u0421\u0430\u043A\u0443\u0440\u0430",
      title: "\u041B\u0435\u043F\u0435\u0441\u0442\u043E\u043A \u0432\u0435\u0442\u0440\u0430",
      desc: "\u0420\u043E\u0437\u043E\u0432\u044B\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446. +16% \u043F\u0440\u044B\u0436\u043E\u043A \u0438 +12% \u043A\u0440\u0438\u0442.",
      rarity: "rare",
      price: 240,
      furColor: "#ffafcc",
      bellyColor: "#fff0f5",
      earInnerColor: "#ff4d6d",
      eyeColor: "#9d4edd",
      accessory: "bow",
      accessoryColor: "#ff4d6d",
      perks: { jumpMult: 0.16, critChance: 0.12 }
    },
    {
      id: "moss_guard",
      name: "\u0411\u0440\u043E\u043D\u044F\u0448",
      title: "\u041B\u0435\u0441\u043D\u043E\u0439 \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A",
      desc: "\u041A\u0440\u0435\u043F\u043A\u0438\u0439 \u0430\u0433\u0435\u043D\u0442 \u0441 +1 \u2764\uFE0F \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0441\u0435\u0440\u0434\u0446\u0435\u043C!",
      rarity: "rare",
      price: 280,
      furColor: "#588157",
      bellyColor: "#dad7cd",
      earInnerColor: "#a3b18a",
      eyeColor: "#344e41",
      accessory: "scarf",
      accessoryColor: "#e9c46a",
      perks: { extraLives: 1 }
    },
    {
      id: "lavender",
      name: "\u041B\u0430\u0432\u0430\u043D\u0434\u0430",
      title: "\u041C\u0430\u0433 \u0441\u043D\u043E\u0432\u0438\u0434\u0435\u043D\u0438\u0439",
      desc: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0449\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 22 \u0441\u0435\u043A!",
      rarity: "epic",
      price: 330,
      furColor: "#b892ff",
      bellyColor: "#f3e8ff",
      earInnerColor: "#ff70a6",
      eyeColor: "#3c096c",
      accessory: "star_pin",
      accessoryColor: "#ffd166",
      perks: { shieldIntervalSec: 22, magnetBonus: 60 }
    },
    {
      id: "copper_mech",
      name: "\u0412\u0438\u043D\u0442\u0438\u043A",
      title: "\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u043C\u0435\u0445\u0430\u043D\u0438\u043A",
      desc: "\u041E\u0447\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0435\u0442\u0430\u0442\u0435\u043B\u044F. +22% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0438 +15% \u043A\u0440\u0438\u0442.",
      rarity: "epic",
      price: 380,
      furColor: "#bc6c25",
      bellyColor: "#faedcd",
      earInnerColor: "#d4a373",
      eyeColor: "#00b4d8",
      accessory: "goggles",
      accessoryColor: "#ffd166",
      perks: { fireRateMult: 0.22, critChance: 0.15 }
    },
    {
      id: "frostbite",
      name: "\u0418\u043D\u0435\u0439",
      title: "\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u043B\u044C\u0434\u0430",
      desc: "\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0430\u0433\u0435\u043D\u0442. \u0429\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u0441\u0435\u043A \u0438 +14% \u043F\u0440\u044B\u0436\u043E\u043A.",
      rarity: "epic",
      price: 430,
      furColor: "#90e0ef",
      bellyColor: "#f0faff",
      earInnerColor: "#00b4d8",
      eyeColor: "#03045e",
      accessory: "scarf",
      accessoryColor: "#0077b6",
      perks: { shieldIntervalSec: 20, jumpMult: 0.14 }
    },
    {
      id: "ember_paw",
      name: "\u0418\u0441\u043A\u0440\u0430",
      title: "\u0412\u0443\u043B\u043A\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0431\u043E\u0435\u0446",
      desc: "\u041F\u044B\u043B\u0430\u044E\u0449\u0438\u0439 \u043C\u0435\u0445! +25% \u043A\u0440\u0438\u0442 \u0438 +18% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C.",
      rarity: "epic",
      price: 490,
      furColor: "#e85d04",
      bellyColor: "#ffba08",
      earInnerColor: "#d00000",
      eyeColor: "#fff3b0",
      accessory: "bandana",
      accessoryColor: "#ffba08",
      perks: { critChance: 0.25, fireRateMult: 0.18 }
    },
    {
      id: "professor",
      name: "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u043E\u0440 \u041C\u0443\u0440",
      title: "\u0423\u0447\u0451\u043D\u044B\u0439-\u0444\u0438\u0437\u0438\u043A",
      desc: "\u041C\u043E\u043D\u043E\u043A\u043B\u044C \u0433\u0435\u043D\u0438\u044F. \u041C\u0430\u0433\u043D\u0438\u0442 +120 \u0438 +20% \u{1F955}!",
      rarity: "epic",
      price: 540,
      furColor: "#6c757d",
      bellyColor: "#e9ecef",
      earInnerColor: "#adb5bd",
      eyeColor: "#1d3557",
      accessory: "monocle",
      accessoryColor: "#ffd166",
      perks: { magnetBonus: 120, coinMult: 0.2 }
    },
    {
      id: "cyber_zero",
      name: "\u0410\u0433\u0435\u043D\u0442 \u0417\u0435\u0440\u043E",
      title: "\u041A\u0438\u0431\u0435\u0440-\u0440\u0430\u0437\u0432\u0435\u0434\u0447\u0438\u043A",
      desc: "\u041D\u0435\u043E\u043D\u043E\u0432\u044B\u0439 \u0432\u0438\u0437\u043E\u0440. +25% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, +20% \u043A\u0440\u0438\u0442.",
      rarity: "epic",
      price: 600,
      furColor: "#1d3557",
      bellyColor: "#457b9d",
      earInnerColor: "#00f5d4",
      eyeColor: "#00f5d4",
      accessory: "visor",
      accessoryColor: "#00f5d4",
      perks: { speedMult: 0.25, critChance: 0.2 }
    },
    {
      id: "astro_luna",
      name: "\u041B\u0443\u043D\u0430",
      title: "\u0417\u0432\u0451\u0437\u0434\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u043D\u0438\u0446\u0430",
      desc: "\u041B\u0443\u043D\u043D\u044B\u0439 \u043C\u0435\u0445. +22% \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \u0449\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 18 \u0441\u0435\u043A.",
      rarity: "legendary",
      price: 700,
      furColor: "#7209b7",
      bellyColor: "#e0aaff",
      earInnerColor: "#f72585",
      eyeColor: "#4cc9f0",
      accessory: "antenna",
      accessoryColor: "#4cc9f0",
      perks: { jumpMult: 0.22, shieldIntervalSec: 18 }
    },
    {
      id: "gold_baron",
      name: "\u0411\u0430\u0440\u043E\u043D \u041C\u043E\u0440\u043A\u043E\u0432\u044C",
      title: "\u041C\u0430\u0433\u043D\u0430\u0442 \u0443\u0440\u043E\u0436\u0430\u044F",
      desc: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446! +30% \u{1F955} \u0438 \u043C\u0430\u0433\u043D\u0438\u0442 +140.",
      rarity: "legendary",
      price: 780,
      furColor: "#ffb703",
      bellyColor: "#fff8d6",
      earInnerColor: "#fb8500",
      eyeColor: "#5c2c06",
      accessory: "monocle",
      accessoryColor: "#ffffff",
      perks: { coinMult: 0.3, magnetBonus: 140 }
    },
    {
      id: "valkyrie",
      name: "\u0412\u0430\u043B\u044C\u043A\u0438\u0440\u0438\u044F",
      title: "\u041A\u0440\u044B\u043B\u0430\u0442\u044B\u0439 \u0441\u0442\u0440\u0430\u0436",
      desc: "+1 \u2764\uFE0F \u0441\u0435\u0440\u0434\u0446\u0435, \u0449\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 18 \u0441\u0435\u043A, +15% \u043F\u0440\u044B\u0436\u043E\u043A!",
      rarity: "legendary",
      price: 880,
      furColor: "#edf6f9",
      bellyColor: "#ffddd2",
      earInnerColor: "#e29578",
      eyeColor: "#006d77",
      accessory: "halo_mini",
      accessoryColor: "#ffd166",
      perks: { extraLives: 1, shieldIntervalSec: 18, jumpMult: 0.15 }
    },
    {
      id: "phantom_x",
      name: "\u0424\u0430\u043D\u0442\u043E\u043C \u0418\u043A\u0441",
      title: "\u041F\u0440\u0438\u0437\u0440\u0430\u043A \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438",
      desc: "+30% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, +30% \u043A\u0440\u0438\u0442, +20% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C!",
      rarity: "legendary",
      price: 980,
      furColor: "#10002b",
      bellyColor: "#3c096c",
      earInnerColor: "#e0aaff",
      eyeColor: "#ff4df0",
      accessory: "cape",
      accessoryColor: "#ff4df0",
      perks: { speedMult: 0.3, critChance: 0.3, fireRateMult: 0.2 }
    },
    {
      id: "emerald_sage",
      name: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434",
      title: "\u041C\u0443\u0434\u0440\u0435\u0446 \u0434\u0436\u0443\u043D\u0433\u043B\u0435\u0439",
      desc: "+1 \u2764\uFE0F \u0441\u0435\u0440\u0434\u0446\u0435, +25% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, +15% \u{1F955}.",
      rarity: "legendary",
      price: 1100,
      furColor: "#06d6a0",
      bellyColor: "#d8f3dc",
      earInnerColor: "#118ab2",
      eyeColor: "#ffd166",
      accessory: "earrings",
      accessoryColor: "#ffd166",
      perks: { extraLives: 1, fireRateMult: 0.25, coinMult: 0.15 }
    },
    {
      id: "solar_flare",
      name: "\u0421\u043E\u043B\u044F\u0440\u0438\u0441",
      title: "\u0414\u0438\u0442\u044F \u0421\u043E\u043B\u043D\u0446\u0430",
      desc: "+35% \u043A\u0440\u0438\u0442, +22% \u043F\u0440\u044B\u0436\u043E\u043A, \u0449\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 16 \u0441\u0435\u043A!",
      rarity: "mythic",
      price: 1350,
      furColor: "#ff9f1c",
      bellyColor: "#fff5b8",
      earInnerColor: "#ff4d6d",
      eyeColor: "#ffffff",
      accessory: "crown_mini",
      accessoryColor: "#ffd700",
      perks: { critChance: 0.35, jumpMult: 0.22, shieldIntervalSec: 16 }
    },
    {
      id: "nebula_cat",
      name: "\u041D\u0435\u0431\u0443\u043B\u0430",
      title: "\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u0438",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! +28% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, +30% \u043A\u0440\u0438\u0442, \u043C\u0430\u0433\u043D\u0438\u0442 +130.",
      rarity: "mythic",
      price: 1500,
      bpOnly: true,
      furColor: "#480ca8",
      bellyColor: "#b5179e",
      earInnerColor: "#4cc9f0",
      eyeColor: "#72efdd",
      accessory: "halo_mini",
      accessoryColor: "#4cc9f0",
      perks: { fireRateMult: 0.28, critChance: 0.3, magnetBonus: 130 }
    },
    {
      id: "titan_bunny",
      name: "\u0422\u0438\u0442\u0430\u043D",
      title: "\u041D\u0435\u0441\u043E\u043A\u0440\u0443\u0448\u0438\u043C\u044B\u0439 \u0433\u0435\u0440\u043E\u0439",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! +2 \u2764\uFE0F \u0441\u0435\u0440\u0434\u0446\u0430, \u0449\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0435 14 \u0441\u0435\u043A!",
      rarity: "mythic",
      price: 1650,
      bpOnly: true,
      furColor: "#3a86ff",
      bellyColor: "#e0fbfc",
      earInnerColor: "#ffbe0b",
      eyeColor: "#ff006e",
      accessory: "cape",
      accessoryColor: "#ff006e",
      perks: { extraLives: 2, shieldIntervalSec: 14, jumpMult: 0.14 }
    },
    {
      id: "chrono_hare",
      name: "\u0425\u0440\u043E\u043D\u043E\u0441",
      title: "\u041C\u0430\u0441\u0442\u0435\u0440 \u0432\u0440\u0435\u043C\u0435\u043D\u0438",
      desc: "+30% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, +25% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, +20% \u043F\u0440\u044B\u0436\u043E\u043A!",
      rarity: "mythic",
      price: 1850,
      furColor: "#e0aaff",
      bellyColor: "#ffffff",
      earInnerColor: "#7b2cbf",
      eyeColor: "#ffd700",
      accessory: "visor",
      accessoryColor: "#ffd700",
      perks: { fireRateMult: 0.3, speedMult: 0.25, jumpMult: 0.2 }
    },
    {
      id: "absolute_emperor",
      name: "\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u041F\u0443\u0448\u0438\u0441\u0442\u0438\u043A",
      title: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 40 \u044D\u0442\u0430\u0436\u0435\u0439",
      desc: "+1 \u2764\uFE0F, \u0449\u0438\u0442 12\u0441, +40% \u043A\u0440\u0438\u0442, +25% \u043F\u0440\u044B\u0436\u043E\u043A, +35% \u{1F955}!",
      rarity: "mythic",
      price: 2500,
      furColor: "#ffd700",
      bellyColor: "#fffbe6",
      earInnerColor: "#ff5c8a",
      eyeColor: "#7209b7",
      accessory: "crown_mini",
      accessoryColor: "#ff3b5c",
      perks: {
        extraLives: 1,
        shieldIntervalSec: 12,
        critChance: 0.4,
        jumpMult: 0.25,
        coinMult: 0.35,
        magnetBonus: 150
      }
    }
  ];
  var AGENTS = Object.fromEntries(
    AGENTS_LIST.map((a) => [a.id, a])
  );
  var AGENT_ORDER = AGENTS_LIST.map((a) => a.id);

  // src/data/battlepass.ts
  var BP_PREMIUM_PRICE = 650;
  var BP_XP_PER_TIER = 320;
  var BP_MAX_TIER = 30;
  function getXpForLevel(level) {
    const lv = Math.max(1, level);
    return Math.floor(180 + (lv - 1) * 110 + Math.pow(lv - 1, 1.45) * 32);
  }
  function getBattlePassTier(bpXp) {
    return Math.min(BP_MAX_TIER, Math.floor(Math.max(0, bpXp) / BP_XP_PER_TIER) + 1);
  }
  var BATTLE_PASS_TIERS = [
    { tier: 1, free: { type: "coins", amount: 12, label: "12 \u{1F955}" }, premium: { type: "coins", amount: 25, label: "25 \u{1F955}" } },
    { tier: 2, free: { type: "coins", amount: 15, label: "15 \u{1F955}" }, premium: { type: "weapon", itemId: "carrot_twin", label: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u043E\u0440\u043A\u043E\u0432\u043A\u0438" } },
    { tier: 3, free: { type: "outfit", itemId: "bee_suit", label: "\u041F\u0447\u0435\u043B\u0430-\u0413\u0440\u043E\u0437\u0430" }, premium: { type: "coins", amount: 35, label: "35 \u{1F955}" } },
    { tier: 4, free: { type: "coins", amount: 18, label: "18 \u{1F955}" }, premium: { type: "agent", itemId: "peach", label: "\u0410\u0433\u0435\u043D\u0442 \u041F\u0435\u0440\u0441\u0438\u043A" } },
    { tier: 5, free: { type: "weapon", itemId: "ice_shard", label: "\u041B\u0435\u0434\u044F\u043D\u044B\u0435 \u0438\u0433\u043B\u044B" }, premium: { type: "outfit", itemId: "star_wizard", label: "\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u041C\u0430\u0433" } },
    { tier: 6, free: { type: "coins", amount: 22, label: "22 \u{1F955}" }, premium: { type: "coins", amount: 45, label: "45 \u{1F955}" } },
    { tier: 7, free: { type: "agent", itemId: "minty", label: "\u0410\u0433\u0435\u043D\u0442 \u041C\u044F\u0442\u043A\u0430" }, premium: { type: "weapon", itemId: "lightning_arc", label: "\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u043A\u0430\u0442\u0443\u0448\u043A\u0430" } },
    { tier: 8, free: { type: "coins", amount: 26, label: "26 \u{1F955}" }, premium: { type: "coins", amount: 55, label: "55 \u{1F955}" } },
    { tier: 9, free: { type: "outfit", itemId: "pirate_sky", label: "\u041F\u0438\u0440\u0430\u0442 \u041E\u0431\u043B\u0430\u043A\u043E\u0432" }, premium: { type: "agent", itemId: "lavender", label: "\u0410\u0433\u0435\u043D\u0442 \u041B\u0430\u0432\u0430\u043D\u0434\u0430" } },
    { tier: 10, free: { type: "weapon", itemId: "boomerang_blade", label: "\u0411\u0443\u043C\u0435\u0440\u0430\u043D\u0433-\u043B\u0438\u0441\u0442" }, premium: { type: "outfit", itemId: "astro_omega", label: "\u0410\u0441\u0442\u0440\u043E\u043D\u0430\u0432\u0442 \u041E\u043C\u0435\u0433\u0430" } },
    { tier: 11, free: { type: "coins", amount: 30, label: "30 \u{1F955}" }, premium: { type: "coins", amount: 65, label: "65 \u{1F955}" } },
    { tier: 12, free: { type: "coins", amount: 34, label: "34 \u{1F955}" }, premium: { type: "weapon", itemId: "dual_laser", label: "\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043B\u0430\u0437\u0435\u0440" } },
    { tier: 13, free: { type: "agent", itemId: "sky_bolt", label: "\u0410\u0433\u0435\u043D\u0442 \u041C\u043E\u043B\u043D\u0438\u044F" }, premium: { type: "coins", amount: 75, label: "75 \u{1F955}" } },
    { tier: 14, free: { type: "coins", amount: 38, label: "38 \u{1F955}" }, premium: { type: "outfit", itemId: "cyber_punk", label: "\u041A\u0438\u0431\u0435\u0440-\u041F\u0430\u043D\u043A" } },
    { tier: 15, free: { type: "weapon", itemId: "mini_rocket", label: "\u041C\u043E\u0440\u043A\u043E\u0432\u043D\u0430\u044F \u0440\u0430\u043A\u0435\u0442\u0430" }, premium: { type: "agent", itemId: "nebula_cat", label: "\u0410\u0433\u0435\u043D\u0442 \u041D\u0435\u0431\u0443\u043B\u0430" } },
    { tier: 16, free: { type: "coins", amount: 42, label: "42 \u{1F955}" }, premium: { type: "coins", amount: 85, label: "85 \u{1F955}" } },
    { tier: 17, free: { type: "outfit", itemId: "neon_dj", label: "\u041D\u0435\u043E\u043D\u043E\u0432\u044B\u0439 \u0414\u0438\u0434\u0436\u0435\u0439" }, premium: { type: "weapon", itemId: "bee_swarm", label: "\u0420\u043E\u0439 \u043C\u0438\u043D\u0438-\u0440\u0430\u043A\u0435\u0442" } },
    { tier: 18, free: { type: "coins", amount: 48, label: "48 \u{1F955}" }, premium: { type: "coins", amount: 95, label: "95 \u{1F955}" } },
    { tier: 19, free: { type: "agent", itemId: "frostbite", label: "\u0410\u0433\u0435\u043D\u0442 \u0418\u043D\u0435\u0439" }, premium: { type: "outfit", itemId: "dragon_fire", label: "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0414\u0440\u0430\u043A\u043E\u043D" } },
    { tier: 20, free: { type: "weapon", itemId: "orbit_chakram", label: "\u041E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0438\u0441\u043A\u0438" }, premium: { type: "weapon", itemId: "rainbow_prism", label: "\u0420\u0430\u0434\u0443\u0436\u043D\u0430\u044F \u043F\u0440\u0438\u0437\u043C\u0430" } },
    { tier: 21, free: { type: "coins", amount: 55, label: "55 \u{1F955}" }, premium: { type: "coins", amount: 110, label: "110 \u{1F955}" } },
    { tier: 22, free: { type: "outfit", itemId: "samurai_red", label: "\u0421\u0430\u043C\u0443\u0440\u0430\u0439 \u0417\u0430\u043A\u0430\u0442\u0430" }, premium: { type: "agent", itemId: "valkyrie", label: "\u0410\u0433\u0435\u043D\u0442 \u0412\u0430\u043B\u044C\u043A\u0438\u0440\u0438\u044F" } },
    { tier: 23, free: { type: "coins", amount: 62, label: "62 \u{1F955}" }, premium: { type: "coins", amount: 125, label: "125 \u{1F955}" } },
    { tier: 24, free: { type: "weapon", itemId: "tesla_storm", label: "\u0428\u0442\u043E\u0440\u043C \u0422\u0435\u0441\u043B\u044B" }, premium: { type: "outfit", itemId: "rainbow_slime", label: "\u0420\u0430\u0434\u0443\u0436\u043D\u044B\u0439 \u041F\u0440\u0438\u0437\u0440\u0430\u043A" } },
    { tier: 25, free: { type: "agent", itemId: "astro_luna", label: "\u0410\u0433\u0435\u043D\u0442 \u041B\u0443\u043D\u0430" }, premium: { type: "agent", itemId: "titan_bunny", label: "\u0410\u0433\u0435\u043D\u0442 \u0422\u0438\u0442\u0430\u043D" } },
    { tier: 26, free: { type: "coins", amount: 72, label: "72 \u{1F955}" }, premium: { type: "coins", amount: 140, label: "140 \u{1F955}" } },
    { tier: 27, free: { type: "outfit", itemId: "sky_angel", label: "\u0410\u043D\u0433\u0435\u043B \u041D\u0435\u0431\u0435\u0441" }, premium: { type: "weapon", itemId: "galaxy_swarm", label: "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u0439" } },
    { tier: 28, free: { type: "coins", amount: 85, label: "85 \u{1F955}" }, premium: { type: "coins", amount: 180, label: "180 \u{1F955}" } },
    { tier: 29, free: { type: "weapon", itemId: "quantum_sniper", label: "\u041A\u0432\u0430\u043D\u0442\u043E\u0432\u0430\u044F \u0432\u0438\u043D\u0442\u043E\u0432\u043A\u0430" }, premium: { type: "outfit", itemId: "golden_champ", label: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0427\u0435\u043C\u043F\u0438\u043E\u043D" } },
    { tier: 30, free: { type: "coins", amount: 120, label: "120 \u{1F955}" }, premium: { type: "weapon", itemId: "void_annihilator", label: "\u0410\u043D\u043D\u0438\u0433\u0438\u043B\u044F\u0442\u043E\u0440 \u0411\u0435\u0437\u0434\u043D\u044B" } }
  ];

  // src/data/bosses.ts
  var BOSSES = [
    {
      id: "boss_01_vacuum",
      index: 1,
      name: "\u0413\u0418\u0413\u0410\u041D\u0422\u0421\u041A\u0418\u0419 \u0420\u041E\u0411\u041E\u0422-\u041F\u042B\u041B\u0415\u0421\u041E\u0421",
      subtitle: "\u041F\u043E\u0433\u043B\u043E\u0442\u0438\u0442\u0435\u043B\u044C \u043B\u0443\u0433\u043E\u0432",
      floorMilestone: 2,
      primaryPattern: "laser",
      secondaryPattern: "spread",
      baseHp: 40,
      speed: 157,
      rewardCoins: 20,
      rewardXp: 75,
      useRasterKey: "boss_vacuum",
      bodyShape: "round",
      primaryColor: "#e63946",
      secondaryColor: "#457b9d",
      eyeColor: "#ffd166",
      accentColor: "#f1faee",
      weaponColor: 16726876
    },
    {
      id: "boss_02_blimp",
      index: 2,
      name: "\u0413\u0420\u041E\u0417\u041E\u0412\u041E\u0419 \u0414\u0418\u0420\u0418\u0416\u0410\u0411\u041B\u042C",
      subtitle: "\u0425\u043E\u0437\u044F\u0438\u043D \u0442\u0443\u0447",
      floorMilestone: 3,
      primaryPattern: "meteor",
      secondaryPattern: "spread",
      baseHp: 51,
      speed: 146,
      rewardCoins: 20,
      rewardXp: 75,
      bodyShape: "saucer",
      primaryColor: "#4a6fa5",
      secondaryColor: "#dbe9ee",
      eyeColor: "#ffe66d",
      accentColor: "#ff6b6b",
      weaponColor: 16770669
    },
    {
      id: "boss_03_hornet",
      index: 3,
      name: "\u041A\u041E\u0420\u041E\u041B\u0415\u0412\u0410 \u0428\u0415\u0420\u0428\u041D\u0415\u0419-\u0414\u0420\u041E\u041D\u041E\u0412",
      subtitle: "\u041C\u0435\u0445\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u0439",
      floorMilestone: 5,
      primaryPattern: "minions",
      secondaryPattern: "dash",
      baseHp: 62,
      speed: 185,
      rewardCoins: 21,
      rewardXp: 76,
      bodyShape: "diamond",
      primaryColor: "#ffb703",
      secondaryColor: "#2b2d42",
      eyeColor: "#ff006e",
      accentColor: "#fb8500",
      weaponColor: 16758531
    },
    {
      id: "boss_04_kraken",
      index: 4,
      name: "\u041C\u0415\u0425\u0410-\u041A\u0420\u0410\u041A\u0415\u041D",
      subtitle: "\u0429\u0443\u043F\u0430\u043B\u044C\u0446\u0430 \u0432\u043E\u0434\u043E\u043F\u0430\u0434\u0430",
      floorMilestone: 6,
      primaryPattern: "spread",
      secondaryPattern: "homing",
      baseHp: 74,
      speed: 162,
      rewardCoins: 24,
      rewardXp: 86,
      bodyShape: "round",
      primaryColor: "#0077b6",
      secondaryColor: "#90e0ef",
      eyeColor: "#ffbe0b",
      accentColor: "#00b4d8",
      weaponColor: 4770532
    },
    {
      id: "boss_05_golem",
      index: 5,
      name: "\u041A\u0420\u0418\u0421\u0422\u0410\u041B\u042C\u041D\u042B\u0419 \u0413\u041E\u041B\u0415\u041C",
      subtitle: "\u0421\u0442\u0440\u0430\u0436 \u0441\u043A\u0430\u043B",
      floorMilestone: 8,
      primaryPattern: "shield",
      secondaryPattern: "shockwave",
      baseHp: 86,
      speed: 134,
      rewardCoins: 27,
      rewardXp: 94,
      bodyShape: "hex",
      primaryColor: "#7209b7",
      secondaryColor: "#b5179e",
      eyeColor: "#4cc9f0",
      accentColor: "#f72585",
      weaponColor: 13073919
    },
    {
      id: "boss_06_cloud_titan",
      index: 6,
      name: "\u041E\u0411\u041B\u0410\u0427\u041D\u042B\u0419 \u0422\u0418\u0422\u0410\u041D",
      subtitle: "\u0412\u043B\u0430\u0434\u044B\u043A\u0430 \u0448\u0442\u043E\u0440\u043C\u043E\u0432",
      floorMilestone: 9,
      primaryPattern: "shockwave",
      secondaryPattern: "laser",
      baseHp: 98,
      speed: 168,
      rewardCoins: 30,
      rewardXp: 104,
      bodyShape: "crown",
      primaryColor: "#6c8ebf",
      secondaryColor: "#ffffff",
      eyeColor: "#ffd43b",
      accentColor: "#74c0fc",
      weaponColor: 7651580
    },
    {
      id: "boss_07_thunder_owl",
      index: 7,
      name: "\u041A\u0418\u0411\u0415\u0420-\u0421\u041E\u0412\u0410",
      subtitle: "\u041D\u043E\u0447\u043D\u043E\u0439 \u0445\u0438\u0449\u043D\u0438\u043A",
      floorMilestone: 11,
      primaryPattern: "dash",
      secondaryPattern: "homing",
      baseHp: 109,
      speed: 213,
      rewardCoins: 34,
      rewardXp: 112,
      bodyShape: "diamond",
      primaryColor: "#3d405b",
      secondaryColor: "#f2cc8f",
      eyeColor: "#e07a5f",
      accentColor: "#81b29a",
      weaponColor: 16769126
    },
    {
      id: "boss_08_steam_train",
      index: 8,
      name: "\u041D\u0415\u0411\u0415\u0421\u041D\u042B\u0419 \u041F\u0410\u0420\u041E\u0412\u041E\u0417",
      subtitle: "\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043B\u043E\u043A\u043E\u043C\u043E\u0442\u0438\u0432",
      floorMilestone: 12,
      primaryPattern: "dash",
      secondaryPattern: "meteor",
      baseHp: 121,
      speed: 207,
      rewardCoins: 37,
      rewardXp: 122,
      bodyShape: "mech",
      primaryColor: "#bc4749",
      secondaryColor: "#386641",
      eyeColor: "#f2e8cf",
      accentColor: "#e9c46a",
      weaponColor: 16747586
    },
    {
      id: "boss_09_phoenix",
      index: 9,
      name: "\u0421\u041E\u041B\u041D\u0415\u0427\u041D\u042B\u0419 \u0424\u0415\u041D\u0418\u041A\u0421-\u0414\u0420\u041E\u041D",
      subtitle: "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u043A\u0440\u044B\u043B\u044C\u044F",
      floorMilestone: 13,
      primaryPattern: "spread",
      secondaryPattern: "laser",
      baseHp: 133,
      speed: 196,
      rewardCoins: 40,
      rewardXp: 130,
      bodyShape: "dragon",
      primaryColor: "#f77f00",
      secondaryColor: "#fcbf49",
      eyeColor: "#ffffff",
      accentColor: "#d62828",
      weaponColor: 16743168
    },
    {
      id: "boss_10_sphinx",
      index: 10,
      name: "\u041F\u0415\u0421\u0427\u0410\u041D\u042B\u0419 \u0421\u0424\u0418\u041D\u041A\u0421-\u041C\u0415\u0425",
      subtitle: "\u0417\u0430\u0433\u0430\u0434\u043A\u0430 \u0434\u044E\u043D",
      floorMilestone: 14,
      primaryPattern: "shield",
      secondaryPattern: "laser",
      baseHp: 146,
      speed: 162,
      rewardCoins: 44,
      rewardXp: 140,
      bodyShape: "crown",
      primaryColor: "#e9c46a",
      secondaryColor: "#264653",
      eyeColor: "#2a9d8f",
      accentColor: "#f4a261",
      weaponColor: 16765286
    },
    {
      id: "boss_11_mammoth",
      index: 11,
      name: "\u041B\u0415\u0414\u042F\u041D\u041E\u0419 \u041C\u0410\u041C\u041E\u041D\u0422-\u0422\u0410\u041D\u041A",
      subtitle: "\u041C\u043E\u0440\u043E\u0437\u043D\u044B\u0439 \u0442\u0430\u0440\u0430\u043D",
      floorMilestone: 17,
      primaryPattern: "dash",
      secondaryPattern: "shockwave",
      baseHp: 160,
      speed: 174,
      rewardCoins: 48,
      rewardXp: 148,
      bodyShape: "mech",
      primaryColor: "#48cae4",
      secondaryColor: "#caf0f8",
      eyeColor: "#023e8a",
      accentColor: "#0096c7",
      weaponColor: 9494767
    },
    {
      id: "boss_12_aurora",
      index: 12,
      name: "\u041F\u0420\u0418\u0417\u0420\u0410\u041A \u0421\u0418\u042F\u041D\u0418\u042F",
      subtitle: "\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0438\u0445\u0440\u044C",
      floorMilestone: 18,
      primaryPattern: "homing",
      secondaryPattern: "shield",
      baseHp: 172,
      speed: 190,
      rewardCoins: 52,
      rewardXp: 158,
      bodyShape: "saucer",
      primaryColor: "#06d6a0",
      secondaryColor: "#118ab2",
      eyeColor: "#ffd166",
      accentColor: "#ef476f",
      weaponColor: 448160
    },
    {
      id: "boss_13_magma_drill",
      index: 13,
      name: "\u041C\u0410\u0413\u041C\u041E\u0412\u042B\u0419 \u0411\u0423\u0420",
      subtitle: "\u0420\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0435\u043B\u044C \u043A\u0440\u0430\u0442\u0435\u0440\u0430",
      floorMilestone: 20,
      primaryPattern: "meteor",
      secondaryPattern: "dash",
      baseHp: 187,
      speed: 202,
      rewardCoins: 57,
      rewardXp: 169,
      bodyShape: "diamond",
      primaryColor: "#d00000",
      secondaryColor: "#370617",
      eyeColor: "#ffba08",
      accentColor: "#f48c06",
      weaponColor: 16729344
    },
    {
      id: "boss_14_forge_crab",
      index: 14,
      name: "\u0410\u0422\u041E\u041C\u041D\u042B\u0419 \u041A\u0420\u0410\u0411-\u041A\u0423\u0417\u041D\u0415\u0426",
      subtitle: "\u041A\u043B\u0435\u0448\u043D\u0438 \u043F\u043B\u0430\u0437\u043C\u044B",
      floorMilestone: 22,
      primaryPattern: "spread",
      secondaryPattern: "shockwave",
      baseHp: 203,
      speed: 185,
      rewardCoins: 61,
      rewardXp: 180,
      bodyShape: "mech",
      primaryColor: "#e63946",
      secondaryColor: "#ff9f1c",
      eyeColor: "#70f8ff",
      accentColor: "#2b2d42",
      weaponColor: 16739125
    },
    {
      id: "boss_15_spore_king",
      index: 15,
      name: "\u0413\u0420\u0418\u0411\u041D\u041E\u0419 \u0421\u041F\u041E\u0420\u041E\u041C\u0401\u0422",
      subtitle: "\u041B\u0435\u0441\u043D\u043E\u0439 \u0430\u043B\u0445\u0438\u043C\u0438\u043A",
      floorMilestone: 24,
      primaryPattern: "minions",
      secondaryPattern: "spread",
      baseHp: 218,
      speed: 168,
      rewardCoins: 65,
      rewardXp: 191,
      bodyShape: "round",
      primaryColor: "#9b5de5",
      secondaryColor: "#f15bb5",
      eyeColor: "#fee440",
      accentColor: "#00f5d4",
      weaponColor: 15817653
    },
    {
      id: "boss_16_alchemist",
      index: 16,
      name: "\u0422\u041E\u041A\u0421\u0418\u0427\u041D\u042B\u0419 \u0410\u041B\u0425\u0418\u041C\u0418\u041A-\u0411\u041E\u0422",
      subtitle: "\u041A\u043E\u043B\u0431\u044B \u0445\u0430\u043E\u0441\u0430",
      floorMilestone: 25,
      primaryPattern: "meteor",
      secondaryPattern: "homing",
      baseHp: 234,
      speed: 185,
      rewardCoins: 69,
      rewardXp: 202,
      bodyShape: "hex",
      primaryColor: "#2ec4b6",
      secondaryColor: "#011627",
      eyeColor: "#80ffdb",
      accentColor: "#e71d36",
      weaponColor: 3735452
    },
    {
      id: "boss_17_chronometer",
      index: 17,
      name: "\u0427\u0410\u0421\u041E\u0412\u041E\u0419 \u0425\u0420\u041E\u041D\u041E\u041C\u0415\u0422\u0420",
      subtitle: "\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A",
      floorMilestone: 27,
      primaryPattern: "shield",
      secondaryPattern: "spread",
      baseHp: 250,
      speed: 179,
      rewardCoins: 74,
      rewardXp: 214,
      bodyShape: "round",
      primaryColor: "#c9a227",
      secondaryColor: "#5c4033",
      eyeColor: "#74c0fc",
      accentColor: "#ffe066",
      weaponColor: 16766011
    },
    {
      id: "boss_18_magnet_colossus",
      index: 18,
      name: "\u041C\u0410\u0413\u041D\u0418\u0422\u041D\u042B\u0419 \u041A\u041E\u041B\u041E\u0421\u0421",
      subtitle: "\u041F\u043E\u043B\u044F\u0440\u043D\u044B\u0439 \u0448\u0442\u043E\u0440\u043C",
      floorMilestone: 28,
      primaryPattern: "shockwave",
      secondaryPattern: "homing",
      baseHp: 265,
      speed: 190,
      rewardCoins: 78,
      rewardXp: 225,
      bodyShape: "mech",
      primaryColor: "#ef233c",
      secondaryColor: "#3a86ff",
      eyeColor: "#ffffff",
      accentColor: "#8d99ae",
      weaponColor: 3835647
    },
    {
      id: "boss_19_neon_samurai",
      index: 19,
      name: "\u041D\u0415\u041E\u041D\u041E\u0412\u042B\u0419 \u0421\u0410\u041C\u0423\u0420\u0410\u0419-\u041C\u0415\u0425",
      subtitle: "\u041A\u043B\u0438\u043D\u043E\u043A \u043A\u0438\u0431\u0435\u0440-\u043D\u043E\u0447\u0438",
      floorMilestone: 29,
      primaryPattern: "dash",
      secondaryPattern: "laser",
      baseHp: 283,
      speed: 241,
      rewardCoins: 84,
      rewardXp: 238,
      bodyShape: "diamond",
      primaryColor: "#ff006e",
      secondaryColor: "#1b1b3a",
      eyeColor: "#00f5d4",
      accentColor: "#8338ec",
      weaponColor: 16711790
    },
    {
      id: "boss_20_disco_chaos",
      index: 20,
      name: "\u0414\u0418\u0421\u041A\u041E-\u0428\u0410\u0420 \u0425\u0410\u041E\u0421\u0410",
      subtitle: "\u0420\u0438\u0442\u043C \u043B\u0430\u0437\u0435\u0440\u043E\u0432",
      floorMilestone: 30,
      primaryPattern: "laser",
      secondaryPattern: "spread",
      baseHp: 302,
      speed: 207,
      rewardCoins: 90,
      rewardXp: 252,
      bodyShape: "round",
      primaryColor: "#f72585",
      secondaryColor: "#4cc9f0",
      eyeColor: "#fee440",
      accentColor: "#7209b7",
      weaponColor: 5032432
    },
    {
      id: "boss_21_laser_dragon",
      index: 21,
      name: "\u041B\u0410\u0417\u0415\u0420\u041D\u042B\u0419 \u0414\u0420\u0410\u041A\u041E\u041D",
      subtitle: "\u041E\u0433\u043D\u0435\u0434\u044B\u0448\u0430\u0449\u0438\u0439 \u0442\u0438\u0442\u0430\u043D",
      floorMilestone: 31,
      primaryPattern: "laser",
      secondaryPattern: "meteor",
      baseHp: 322,
      speed: 218,
      rewardCoins: 97,
      rewardXp: 266,
      bodyShape: "dragon",
      primaryColor: "#9d4edd",
      secondaryColor: "#240046",
      eyeColor: "#ffbe0b",
      accentColor: "#ff006e",
      weaponColor: 14723839
    },
    {
      id: "boss_22_ghost_frigate",
      index: 22,
      name: "\u041F\u0420\u0418\u0417\u0420\u0410\u0427\u041D\u042B\u0419 \u0424\u0420\u0415\u0413\u0410\u0422",
      subtitle: "\u041A\u043E\u0440\u0441\u0430\u0440 \u043E\u0440\u0431\u0438\u0442\u044B",
      floorMilestone: 33,
      primaryPattern: "minions",
      secondaryPattern: "homing",
      baseHp: 341,
      speed: 196,
      rewardCoins: 103,
      rewardXp: 279,
      bodyShape: "saucer",
      primaryColor: "#48bfe3",
      secondaryColor: "#184e77",
      eyeColor: "#80ffdb",
      accentColor: "#56cfe1",
      weaponColor: 8454107
    },
    {
      id: "boss_23_plasma_octo",
      index: 23,
      name: "\u041F\u041B\u0410\u0417\u041C\u0415\u041D\u041D\u042B\u0419 \u041E\u0421\u042C\u041C\u0418\u041D\u041E\u0413",
      subtitle: "\u041E\u0445\u043E\u0442\u043D\u0438\u043A \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",
      floorMilestone: 35,
      primaryPattern: "spread",
      secondaryPattern: "shield",
      baseHp: 361,
      speed: 207,
      rewardCoins: 109,
      rewardXp: 292,
      bodyShape: "round",
      primaryColor: "#ff5c8a",
      secondaryColor: "#5a189a",
      eyeColor: "#ffe600",
      accentColor: "#ff9e00",
      weaponColor: 16735370
    },
    {
      id: "boss_24_rainbow_uni",
      index: 24,
      name: "\u0420\u0410\u0414\u0423\u0416\u041D\u042B\u0419 \u0415\u0414\u0418\u041D\u041E\u0420\u041E\u0413-\u041C\u0415\u0425",
      subtitle: "\u0421\u0438\u044F\u043D\u0438\u0435 \u0421\u0430\u0442\u0443\u0440\u043D\u0430",
      floorMilestone: 36,
      primaryPattern: "dash",
      secondaryPattern: "spread",
      baseHp: 380,
      speed: 246,
      rewardCoins: 118,
      rewardXp: 310,
      bodyShape: "crown",
      primaryColor: "#ff99c8",
      secondaryColor: "#a9def9",
      eyeColor: "#fcf6bd",
      accentColor: "#d0f4de",
      weaponColor: 16751048
    },
    {
      id: "boss_25_quantum_sphere",
      index: 25,
      name: "\u041A\u0412\u0410\u041D\u0422\u041E\u0412\u0410\u042F \u0421\u0424\u0415\u0420\u0410",
      subtitle: "\u0421\u0438\u043D\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0441\u0442\u044C \u041E\u0440\u0438\u043E\u043D\u0430",
      floorMilestone: 37,
      primaryPattern: "shield",
      secondaryPattern: "shockwave",
      baseHp: 410,
      speed: 218,
      rewardCoins: 126,
      rewardXp: 328,
      bodyShape: "hex",
      primaryColor: "#3a0ca3",
      secondaryColor: "#4cc9f0",
      eyeColor: "#ffffff",
      accentColor: "#f72585",
      weaponColor: 5032432
    },
    {
      id: "boss_26_star_eater",
      index: 26,
      name: "\u0417\u0412\u0401\u0417\u0414\u041D\u042B\u0419 \u041F\u041E\u0416\u0418\u0420\u0410\u0422\u0415\u041B\u042C",
      subtitle: "\u041A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043B\u0435\u0432\u0438\u0430\u0444\u0430\u043D",
      floorMilestone: 38,
      primaryPattern: "meteor",
      secondaryPattern: "homing",
      baseHp: 439,
      speed: 230,
      rewardCoins: 136,
      rewardXp: 351,
      bodyShape: "dragon",
      primaryColor: "#10002b",
      secondaryColor: "#7b2cbf",
      eyeColor: "#ffd700",
      accentColor: "#ff006e",
      weaponColor: 13073919
    },
    {
      id: "boss_27_hyper_vacuum",
      index: 27,
      name: "\u0413\u0418\u041F\u0415\u0420-\u041F\u042B\u041B\u0415\u0421\u041E\u0421 \u041E\u041C\u0415\u0413\u0410",
      subtitle: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043B\u0435\u0433\u0435\u043D\u0434\u044B",
      floorMilestone: 39,
      primaryPattern: "laser",
      secondaryPattern: "minions",
      baseHp: 478,
      speed: 241,
      rewardCoins: 151,
      rewardXp: 378,
      bodyShape: "mech",
      primaryColor: "#d90429",
      secondaryColor: "#14213d",
      eyeColor: "#ffd700",
      accentColor: "#00f5d4",
      weaponColor: 16723541
    },
    {
      id: "boss_28_emperor",
      index: 28,
      name: "\u0410\u0411\u0421\u041E\u041B\u042E\u0422\u041D\u042B\u0419 \u0418\u041C\u041F\u0415\u0420\u0410\u0422\u041E\u0420 \u041D\u0415\u0411\u0415\u0421",
      subtitle: "\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0442\u0440\u0430\u0436 40-\u0433\u043E \u044D\u0442\u0430\u0436\u0430",
      floorMilestone: 40,
      primaryPattern: "laser",
      secondaryPattern: "shockwave",
      baseHp: 546,
      speed: 252,
      rewardCoins: 210,
      rewardXp: 540,
      bodyShape: "crown",
      primaryColor: "#ffd700",
      secondaryColor: "#3c096c",
      eyeColor: "#ff006e",
      accentColor: "#ffffff",
      weaponColor: 16766720
    }
  ];
  function getBossForEncounter(encounterIndex) {
    return BOSSES[encounterIndex % BOSSES.length];
  }

  // src/data/floors.ts
  var FLOOR_HEIGHT_METERS = 700;
  var TOTAL_FLOORS = 40;
  var FLOORS = [
    { floor: 1, name: "\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u044B\u0439 \u043B\u0443\u0433", baseBiome: "meadow", skyTop: 6800895, skyBottom: 14677503, platTint: 16777215, ambientColor: 16774584, ambientKind: "petal" },
    { floor: 2, name: "\u041A\u043B\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0445\u043E\u043B\u043C\u044B", baseBiome: "meadow", skyTop: 5946872, skyBottom: 13957092, platTint: 15400938, ambientColor: 12124107, ambientKind: "petal" },
    { floor: 3, name: "\u0411\u0435\u0440\u0451\u0437\u043E\u0432\u0430\u044F \u0440\u043E\u0449\u0430", baseBiome: "meadow", skyTop: 7524607, skyBottom: 16056288, platTint: 16121832, ambientColor: 15138739, ambientKind: "petal" },
    { floor: 4, name: "\u042F\u0433\u043E\u0434\u043D\u0430\u044F \u043F\u043E\u043B\u044F\u043D\u0430", baseBiome: "meadow", skyTop: 8240639, skyBottom: 16770284, platTint: 16772852, ambientColor: 16754377, ambientKind: "petal" },
    { floor: 5, name: "\u0412\u0435\u0442\u0440\u044F\u043D\u044B\u0435 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u044B", baseBiome: "meadow", skyTop: 6075378, skyBottom: 16773580, platTint: 16774877, ambientColor: 16777215, ambientKind: "cloud" },
    { floor: 6, name: "\u0420\u0430\u0434\u0443\u0436\u043D\u044B\u0439 \u0432\u043E\u0434\u043E\u043F\u0430\u0434", baseBiome: "meadow", skyTop: 5032432, skyBottom: 13694207, platTint: 14219519, ambientColor: 8454122, ambientKind: "bubble" },
    { floor: 7, name: "\u0422\u0443\u043C\u0430\u043D\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044B", baseBiome: "clouds", skyTop: 8167090, skyBottom: 14477037, platTint: 14476522, ambientColor: 15266293, ambientKind: "cloud" },
    { floor: 8, name: "\u041B\u0430\u0432\u0430\u043D\u0434\u043E\u0432\u044B\u0439 \u043F\u0438\u043A", baseBiome: "clouds", skyTop: 9206502, skyBottom: 15785215, platTint: 15786239, ambientColor: 14661887, ambientKind: "petal" },
    { floor: 9, name: "\u041E\u0431\u043B\u0430\u0447\u043D\u043E\u0435 \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u0442\u0432\u043E", baseBiome: "clouds", skyTop: 7252222, skyBottom: 16777215, platTint: 16777215, ambientColor: 16777215, ambientKind: "cloud" },
    { floor: 10, name: "\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439 \u0444\u0440\u043E\u043D\u0442", baseBiome: "clouds", skyTop: 5071493, skyBottom: 10072527, platTint: 13688818, ambientColor: 16773240, ambientKind: "spark" },
    { floor: 11, name: "\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0439 \u0430\u0440\u0445\u0438\u043F\u0435\u043B\u0430\u0433", baseBiome: "clouds", skyTop: 4893183, skyBottom: 13430527, platTint: 14415103, ambientColor: 16777215, ambientKind: "cloud" },
    { floor: 12, name: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0433\u0430\u0432\u0430\u043D\u044C", baseBiome: "clouds", skyTop: 5669097, skyBottom: 12699876, platTint: 15133951, ambientColor: 16770723, ambientKind: "spark" },
    { floor: 13, name: "\u0417\u0430\u043A\u0430\u0442\u043D\u044B\u0435 \u0448\u043F\u0438\u043B\u0438", baseBiome: "clouds", skyTop: 13918603, skyBottom: 16760962, platTint: 16769992, ambientColor: 16765312, ambientKind: "ember" },
    { floor: 14, name: "\u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0434\u044E\u043D\u044B", baseBiome: "clouds", skyTop: 14715452, skyBottom: 16770728, platTint: 16772802, ambientColor: 16767093, ambientKind: "petal" },
    { floor: 15, name: "\u041A\u0430\u043D\u044C\u043E\u043D \u0432\u0435\u0442\u0440\u043E\u0432", baseBiome: "clouds", skyTop: 12871495, skyBottom: 16237972, platTint: 16373181, ambientColor: 16764835, ambientKind: "cloud" },
    { floor: 16, name: "\u0425\u0440\u0443\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0449\u0435\u0440\u044B", baseBiome: "clouds", skyTop: 3900077, skyBottom: 10409192, platTint: 12907519, ambientColor: 8452863, ambientKind: "spark" },
    { floor: 17, name: "\u041B\u0435\u0434\u044F\u043D\u044B\u0435 \u0432\u0435\u0440\u0448\u0438\u043D\u044B", baseBiome: "clouds", skyTop: 5155038, skyBottom: 15268351, platTint: 14087423, ambientColor: 16777215, ambientKind: "snow" },
    { floor: 18, name: "\u0421\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0441\u0438\u044F\u043D\u0438\u0435", baseBiome: "cosmos", skyTop: 2505323, skyBottom: 3713163, platTint: 12779503, ambientColor: 8060895, ambientKind: "snow" },
    { floor: 19, name: "\u041C\u043E\u0440\u043E\u0437\u043D\u0430\u044F \u0446\u0438\u0442\u0430\u0434\u0435\u043B\u044C", baseBiome: "clouds", skyTop: 3760240, skyBottom: 12117736, platTint: 13825529, ambientColor: 14744575, ambientKind: "snow" },
    { floor: 20, name: "\u0412\u0443\u043B\u043A\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0440\u0430\u0442\u0435\u0440", baseBiome: "cosmos", skyTop: 7022632, skyBottom: 14244664, platTint: 16762805, ambientColor: 16747597, ambientKind: "ember" },
    { floor: 21, name: "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u0440\u0435\u043A\u0438", baseBiome: "cosmos", skyTop: 8727330, skyBottom: 16087101, platTint: 16765872, ambientColor: 16758861, ambientKind: "ember" },
    { floor: 22, name: "\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u0430\u044F \u043A\u0443\u0437\u043D\u044F", baseBiome: "cosmos", skyTop: 5194563, skyBottom: 10904393, platTint: 14926515, ambientColor: 16752732, ambientKind: "ember" },
    { floor: 23, name: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u044B\u0435 \u0434\u0436\u0443\u043D\u0433\u043B\u0438", baseBiome: "meadow", skyTop: 2458189, skyBottom: 9427374, platTint: 12908497, ambientColor: 11927467, ambientKind: "petal" },
    { floor: 24, name: "\u0413\u0440\u0438\u0431\u043D\u043E\u0439 \u043B\u0435\u0441", baseBiome: "clouds", skyTop: 6764922, skyBottom: 13741535, platTint: 15785215, ambientColor: 16757751, ambientKind: "bubble" },
    { floor: 25, name: "\u0421\u0432\u0435\u0442\u044F\u0449\u0430\u044F\u0441\u044F \u0447\u0430\u0449\u0430", baseBiome: "cosmos", skyTop: 1724787, skyBottom: 2267558, platTint: 11598335, ambientColor: 8060895, ambientKind: "bubble" },
    { floor: 26, name: "\u0417\u0430\u0442\u0435\u0440\u044F\u043D\u043D\u044B\u0439 \u0445\u0440\u0430\u043C", baseBiome: "clouds", skyTop: 8547640, skyBottom: 15261363, platTint: 16248004, ambientColor: 16770168, ambientKind: "spark" },
    { floor: 27, name: "\u041F\u0430\u0440\u043E\u0432\u043E\u0439 \u043C\u0435\u0433\u0430\u043F\u043E\u043B\u0438\u0441", baseBiome: "clouds", skyTop: 7558213, skyBottom: 14069895, platTint: 15784125, ambientColor: 16769208, ambientKind: "cloud" },
    { floor: 28, name: "\u041C\u0435\u0434\u043D\u044B\u0439 \u0447\u0430\u0441\u043E\u0432\u043E\u0439 \u043C\u0438\u0440", baseBiome: "clouds", skyTop: 9394995, skyBottom: 15582350, platTint: 16375736, ambientColor: 16765286, ambientKind: "spark" },
    { floor: 29, name: "\u041D\u0435\u043E\u043D\u043E\u0432\u044B\u0439 \u043A\u0432\u0430\u0440\u0442\u0430\u043B", baseBiome: "cosmos", skyTop: 3021401, skyBottom: 8730805, platTint: 15972607, ambientColor: 16740595, ambientKind: "spark" },
    { floor: 30, name: "\u041A\u0438\u0431\u0435\u0440-\u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C", baseBiome: "cosmos", skyTop: 1717593, skyBottom: 2655423, platTint: 11594239, ambientColor: 6747135, ambientKind: "spark" },
    { floor: 31, name: "\u041B\u0430\u0437\u0435\u0440\u043D\u0430\u044F \u0430\u0440\u0435\u043D\u0430", baseBiome: "cosmos", skyTop: 3872870, skyBottom: 11363046, platTint: 15189247, ambientColor: 16737945, ambientKind: "spark" },
    { floor: 32, name: "\u0421\u0442\u0440\u0430\u0442\u043E\u0441\u0444\u0435\u0440\u0430", baseBiome: "cosmos", skyTop: 1845837, skyBottom: 5204618, platTint: 13426943, ambientColor: 16777215, ambientKind: "star" },
    { floor: 33, name: "\u041E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u043D\u0446\u0438\u044F", baseBiome: "cosmos", skyTop: 2174791, skyBottom: 4941184, platTint: 14215413, ambientColor: 9103103, ambientKind: "spark" },
    { floor: 34, name: "\u041B\u0443\u043D\u043D\u044B\u0435 \u043A\u0440\u0430\u0442\u0435\u0440\u044B", baseBiome: "cosmos", skyTop: 2765133, skyBottom: 7503265, platTint: 14738928, ambientColor: 15462394, ambientKind: "star" },
    { floor: 35, name: "\u041F\u043E\u044F\u0441 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432", baseBiome: "cosmos", skyTop: 3811909, skyBottom: 8742009, platTint: 15455968, ambientColor: 16761492, ambientKind: "star" },
    { floor: 36, name: "\u041A\u043E\u043B\u044C\u0446\u0430 \u0421\u0430\u0442\u0443\u0440\u043D\u0430", baseBiome: "cosmos", skyTop: 4206418, skyBottom: 13213035, platTint: 16771524, ambientColor: 16769674, ambientKind: "star" },
    { floor: 37, name: "\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041E\u0440\u0438\u043E\u043D\u0430", baseBiome: "cosmos", skyTop: 3217490, skyBottom: 12407697, platTint: 16764139, ambientColor: 16751070, ambientKind: "star" },
    { floor: 38, name: "\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u043A\u043E\u0441\u043C\u043E\u0441", baseBiome: "cosmos", skyTop: 1777741, skyBottom: 4149160, platTint: 13753087, ambientColor: 16774557, ambientKind: "star" },
    { floor: 39, name: "\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442 \u0441\u043E\u0431\u044B\u0442\u0438\u0439", baseBiome: "cosmos", skyTop: 2232896, skyBottom: 6761640, platTint: 14468351, ambientColor: 12754687, ambientKind: "spark" },
    { floor: 40, name: "\u0422\u0440\u043E\u043D \u0410\u0431\u0441\u043E\u043B\u044E\u0442\u0430", baseBiome: "cosmos", skyTop: 3480409, skyBottom: 14725428, platTint: 16774084, ambientColor: 16769126, ambientKind: "star" }
  ];
  function getFloorForAltitude(meters) {
    const rawIndex = Math.floor(Math.max(0, meters) / FLOOR_HEIGHT_METERS);
    const clamped = Math.min(TOTAL_FLOORS - 1, rawIndex);
    return FLOORS[clamped];
  }

  // src/data/outfits.ts
  var OUTFITS_LIST = [
    // 1-4: Original 4 outfits (exact IDs & raster sprites preserved)
    {
      id: "classic",
      name: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
      desc: "\u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0441\u0435\u0440\u044B\u0439 \u043A\u043E\u0442\u043E\u0437\u0430\u044F\u0446 \u0441 \u0434\u043B\u0438\u043D\u043D\u044B\u043C\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u043C\u0438 \u0443\u0448\u043A\u0430\u043C\u0438.",
      rarity: "common",
      price: 0,
      textureKey: "catbunny_classic",
      imagePath: "assets/sprites/catbunny_classic.png",
      scaleAdjust: 1,
      suitColor: "#9aa0a8",
      trimColor: "#e8ecf2",
      hatStyle: "none"
    },
    {
      id: "bird",
      name: "\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u0430\u044F \u041F\u0442\u0438\u0447\u043A\u0430",
      desc: "\u0423\u044E\u0442\u043D\u044B\u0439 \u043F\u043B\u044E\u0448\u0435\u0432\u044B\u0439 \u043A\u043E\u0441\u0442\u044E\u043C \u043F\u0442\u0438\u0447\u043A\u0438 \u0441 \u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u043C \u043A\u043B\u044E\u0432\u043E\u043C!",
      rarity: "common",
      price: 45,
      textureKey: "catbunny_bird",
      imagePath: "assets/sprites/catbunny_bird.png",
      scaleAdjust: 1,
      suitColor: "#ff8a3d",
      trimColor: "#ffd166",
      hatStyle: "hood"
    },
    {
      id: "space",
      name: "\u041A\u043E\u0441\u043C\u043E-\u041A\u043E\u0442",
      desc: "\u0421\u043A\u0430\u0444\u0430\u043D\u0434\u0440 \u043F\u043E\u043A\u043E\u0440\u0438\u0442\u0435\u043B\u044F \u0437\u0432\u0451\u0437\u0434\u043D\u043E\u0433\u043E \u043D\u0435\u0431\u0430 \u0438 \u043F\u043B\u0430\u043D\u0435\u0442!",
      rarity: "rare",
      price: 100,
      textureKey: "catbunny_space",
      imagePath: "assets/sprites/catbunny_space.png",
      scaleAdjust: 1,
      suitColor: "#eef5ff",
      trimColor: "#4cc9f0",
      hatStyle: "helmet"
    },
    {
      id: "ninja",
      name: "\u041D\u0438\u043D\u0434\u0437\u044F-\u0417\u0430\u044F\u0446",
      desc: "\u0422\u0451\u043C\u043D\u044B\u0439 \u043A\u0430\u043F\u044E\u0448\u043E\u043D \u0438 \u0430\u043B\u044B\u0439 \u0448\u0430\u0440\u0444 \u043C\u0430\u0441\u0442\u0435\u0440\u0430 \u043D\u0435\u0431\u0435\u0441\u043D\u044B\u0445 \u043F\u0440\u044B\u0436\u043A\u043E\u0432!",
      rarity: "rare",
      price: 150,
      textureKey: "catbunny_ninja",
      imagePath: "assets/sprites/catbunny_ninja.png",
      scaleAdjust: 1,
      suitColor: "#2d3142",
      trimColor: "#ef233c",
      hatStyle: "hood"
    },
    // 5-28: 24 brand-new procedural costumes (28 total!)
    {
      id: "bee_suit",
      name: "\u041F\u0447\u0435\u043B\u0430-\u0413\u0440\u043E\u0437\u0430",
      desc: "\u041F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u0439 \u0436\u0451\u043B\u0442\u043E-\u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043E\u043C\u0431\u0438\u043D\u0435\u0437\u043E\u043D \u0441 \u0443\u0441\u0438\u043A\u0430\u043C\u0438!",
      rarity: "common",
      price: 80,
      scaleAdjust: 1,
      suitColor: "#ffd43b",
      trimColor: "#2b2d42",
      hatStyle: "bee"
    },
    {
      id: "dino_onesie",
      name: "\u0414\u0438\u043D\u043E\u0437\u0430\u0432\u0440\u0438\u043A",
      desc: "\u041C\u0438\u043B\u044B\u0439 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u043E\u0441\u0442\u044E\u043C\u0447\u0438\u043A \u0434\u0438\u043D\u043E\u0437\u0430\u0432\u0440\u0430 \u0441 \u0448\u0438\u043F\u0430\u043C\u0438.",
      rarity: "common",
      price: 95,
      scaleAdjust: 1,
      suitColor: "#52b788",
      trimColor: "#b7e4c7",
      hatStyle: "dino"
    },
    {
      id: "shark_onesie",
      name: "\u041D\u0435\u0431\u0435\u0441\u043D\u0430\u044F \u0410\u043A\u0443\u043B\u0430",
      desc: "\u041F\u043B\u044E\u0448\u0435\u0432\u0430\u044F \u0430\u043A\u0443\u043B\u044C\u044F \u043F\u0438\u0436\u0430\u043C\u0430 \u0441 \u043E\u0441\u0442\u0440\u044B\u043C \u043F\u043B\u0430\u0432\u043D\u0438\u043A\u043E\u043C!",
      rarity: "common",
      price: 120,
      scaleAdjust: 1,
      suitColor: "#4ea8de",
      trimColor: "#f1faee",
      hatStyle: "shark"
    },
    {
      id: "chef_hat",
      name: "\u0428\u0435\u0444-\u041F\u043E\u0432\u0430\u0440",
      desc: "\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u043B\u043F\u0430\u043A \u0438 \u0444\u0430\u0440\u0442\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0430 \u043C\u043E\u0440\u043A\u043E\u0432\u043D\u044B\u0445 \u043F\u0438\u0440\u043E\u0433\u043E\u0432!",
      rarity: "common",
      price: 135,
      scaleAdjust: 1,
      suitColor: "#ffffff",
      trimColor: "#e63946",
      hatStyle: "chef"
    },
    {
      id: "panda_suit",
      name: "\u041F\u0430\u043D\u0434\u0430-\u041A\u0443\u043D\u0433-\u0424\u0443",
      desc: "\u0427\u0451\u0440\u043D\u043E-\u0431\u0435\u043B\u044B\u0439 \u043A\u043E\u0441\u0442\u044E\u043C \u043F\u0430\u043D\u0434\u044B \u0441 \u0431\u043E\u0435\u0432\u044B\u043C \u043F\u043E\u044F\u0441\u043E\u043C.",
      rarity: "rare",
      price: 175,
      scaleAdjust: 1,
      suitColor: "#f8f9fa",
      trimColor: "#212529",
      hatStyle: "hood"
    },
    {
      id: "fox_flame",
      name: "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u041B\u0438\u0441",
      desc: "\u042F\u0440\u043A\u0438\u0439 \u0440\u044B\u0436\u0438\u0439 \u043A\u043E\u0441\u0442\u044E\u043C \u0441 \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u043C \u0431\u0435\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C.",
      rarity: "rare",
      price: 210,
      scaleAdjust: 1,
      suitColor: "#f77f00",
      trimColor: "#fff3b0",
      hatStyle: "hood"
    },
    {
      id: "pirate_sky",
      name: "\u041F\u0438\u0440\u0430\u0442 \u041E\u0431\u043B\u0430\u043A\u043E\u0432",
      desc: "\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u043A\u0430 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430 \u0438 \u0430\u043B\u044B\u0439 \u043A\u0430\u043C\u0437\u043E\u043B \u043E\u0445\u043E\u0442\u043D\u0438\u043A\u0430 \u0437\u0430 \u043C\u043E\u0440\u043A\u043E\u0432\u043A\u0430\u043C\u0438!",
      rarity: "rare",
      price: 250,
      scaleAdjust: 1,
      suitColor: "#8d1c2e",
      trimColor: "#ffd166",
      hatStyle: "pirate"
    },
    {
      id: "viking_fur",
      name: "\u0412\u0438\u043A\u0438\u043D\u0433 \u0421\u0435\u0432\u0435\u0440\u0430",
      desc: "\u0420\u043E\u0433\u0430\u0442\u044B\u0439 \u0448\u043B\u0435\u043C \u0438 \u0442\u0451\u043F\u043B\u0430\u044F \u043C\u0435\u0445\u043E\u0432\u0430\u044F \u043D\u0430\u043A\u0438\u0434\u043A\u0430!",
      rarity: "rare",
      price: 280,
      scaleAdjust: 1,
      suitColor: "#5c6b73",
      trimColor: "#e09f3e",
      hatStyle: "viking"
    },
    {
      id: "star_wizard",
      name: "\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u041C\u0430\u0433",
      desc: "\u041E\u0441\u0442\u0440\u043E\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u0448\u043B\u044F\u043F\u0430 \u0432\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A\u0430 \u0432 \u0437\u0432\u0451\u0437\u0434\u0430\u0445 \u0438 \u043F\u043B\u0430\u0449.",
      rarity: "epic",
      price: 340,
      scaleAdjust: 1,
      suitColor: "#3c096c",
      trimColor: "#ffd60a",
      hatStyle: "wizard",
      auraColor: "#c77dff"
    },
    {
      id: "unicorn_dream",
      name: "\u0415\u0434\u0438\u043D\u043E\u0440\u043E\u0433 \u041C\u0435\u0447\u0442\u044B",
      desc: "\u041F\u0430\u0441\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u0441\u0442\u044E\u043C\u0447\u0438\u043A \u0441 \u0441\u0438\u044F\u044E\u0449\u0438\u043C \u0437\u043E\u043B\u043E\u0442\u044B\u043C \u0440\u043E\u0433\u043E\u043C!",
      rarity: "epic",
      price: 380,
      scaleAdjust: 1,
      suitColor: "#ffc8dd",
      trimColor: "#bde0fe",
      hatStyle: "unicorn",
      auraColor: "#ffafcc"
    },
    {
      id: "cyber_punk",
      name: "\u041A\u0438\u0431\u0435\u0440-\u041F\u0430\u043D\u043A",
      desc: "\u041D\u0435\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u0443\u0440\u0442\u043A\u0430 \u0438 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0439\u0441\u044F \u0432\u0438\u0437\u043E\u0440 \u0438\u0437 2099 \u0433\u043E\u0434\u0430.",
      rarity: "epic",
      price: 420,
      scaleAdjust: 1,
      suitColor: "#1b1b3a",
      trimColor: "#00f5d4",
      hatStyle: "visor",
      auraColor: "#00f5d4"
    },
    {
      id: "neon_dj",
      name: "\u041D\u0435\u043E\u043D\u043E\u0432\u044B\u0439 \u0414\u0438\u0434\u0436\u0435\u0439",
      desc: "\u0421\u0432\u0435\u0442\u044F\u0449\u0438\u0435\u0441\u044F \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438 \u0438 \u0440\u0438\u0442\u043C \u043D\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u0435\u0433\u0430\u043F\u043E\u043B\u0438\u0441\u0430!",
      rarity: "epic",
      price: 460,
      scaleAdjust: 1,
      suitColor: "#240046",
      trimColor: "#ff4df0",
      hatStyle: "headphones",
      auraColor: "#ff4df0"
    },
    {
      id: "samurai_red",
      name: "\u0421\u0430\u043C\u0443\u0440\u0430\u0439 \u0417\u0430\u043A\u0430\u0442\u0430",
      desc: "\u0411\u043E\u0435\u0432\u043E\u0439 \u0434\u043E\u0441\u043F\u0435\u0445 \u0438 \u0448\u043B\u0435\u043C \u0441 \u0437\u043E\u043B\u043E\u0442\u044B\u043C \u043F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446\u0435\u043C.",
      rarity: "epic",
      price: 510,
      scaleAdjust: 1,
      suitColor: "#9b2226",
      trimColor: "#ee9b00",
      hatStyle: "samurai"
    },
    {
      id: "pharaoh_gold",
      name: "\u0424\u0430\u0440\u0430\u043E\u043D \u041F\u0435\u0441\u043A\u043E\u0432",
      desc: "\u0414\u0440\u0435\u0432\u043D\u0438\u0439 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u0433\u043E\u043B\u043E\u0432\u043D\u043E\u0439 \u0443\u0431\u043E\u0440 \u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F \u0434\u044E\u043D!",
      rarity: "epic",
      price: 560,
      scaleAdjust: 1,
      suitColor: "#e9c46a",
      trimColor: "#264653",
      hatStyle: "pharaoh",
      auraColor: "#ffd166"
    },
    {
      id: "snow_leopard",
      name: "\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0411\u0430\u0440\u0441",
      desc: "\u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0430\u044F \u0437\u0438\u043C\u043D\u044F\u044F \u0448\u0443\u0431\u043A\u0430 \u043F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044F \u0432\u044C\u044E\u0433.",
      rarity: "epic",
      price: 600,
      scaleAdjust: 1,
      suitColor: "#d8f3ff",
      trimColor: "#48cae4",
      hatStyle: "hood",
      auraColor: "#90e0ef"
    },
    {
      id: "dragon_fire",
      name: "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0414\u0440\u0430\u043A\u043E\u043D",
      desc: "\u0427\u0435\u0448\u0443\u0439\u0447\u0430\u0442\u044B\u0439 \u043A\u043E\u0441\u0442\u044E\u043C \u0434\u0440\u0430\u043A\u043E\u043D\u0430 \u0441 \u043A\u0440\u044B\u043B\u044B\u0448\u043A\u0430\u043C\u0438 \u0438 \u0440\u043E\u0436\u043A\u0430\u043C\u0438!",
      rarity: "legendary",
      price: 700,
      scaleAdjust: 1,
      suitColor: "#d00000",
      trimColor: "#ffba08",
      hatStyle: "horns",
      auraColor: "#ff7b00"
    },
    {
      id: "light_knight",
      name: "\u0420\u044B\u0446\u0430\u0440\u044C \u0421\u0432\u0435\u0442\u0430",
      desc: "\u0421\u0438\u044F\u044E\u0449\u0438\u0435 \u043B\u0430\u0442\u044B \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u0430 \u043D\u0435\u0431\u0435\u0441\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u0442\u0432\u0430.",
      rarity: "legendary",
      price: 780,
      scaleAdjust: 1,
      suitColor: "#edf2f4",
      trimColor: "#ffd166",
      hatStyle: "crown",
      auraColor: "#fff3b0"
    },
    {
      id: "night_vamp",
      name: "\u0412\u0430\u043C\u043F\u0438\u0440 \u041D\u043E\u0447\u0438",
      desc: "\u0411\u0430\u0440\u0445\u0430\u0442\u043D\u044B\u0439 \u043F\u043B\u0430\u0449 \u0441 \u0432\u044B\u0441\u043E\u043A\u0438\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u0438 \u0430\u043B\u044B\u0439 \u043C\u0435\u0434\u0430\u043B\u044C\u043E\u043D.",
      rarity: "legendary",
      price: 850,
      scaleAdjust: 1,
      suitColor: "#2b102f",
      trimColor: "#d90429",
      hatStyle: "horns",
      auraColor: "#9d0208"
    },
    {
      id: "robot_x99",
      name: "\u0420\u043E\u0431\u043E\u0442 \u0425-99",
      desc: "\u0422\u0438\u0442\u0430\u043D\u043E\u0432\u044B\u0439 \u044D\u043A\u0437\u043E\u043A\u043E\u0441\u0442\u044E\u043C \u0441 \u043B\u0430\u0437\u0435\u0440\u043D\u044B\u043C \u0432\u0438\u0437\u043E\u0440\u043E\u043C!",
      rarity: "legendary",
      price: 940,
      scaleAdjust: 1,
      suitColor: "#8d99ae",
      trimColor: "#00bbf9",
      hatStyle: "visor",
      auraColor: "#00bbf9"
    },
    {
      id: "sky_angel",
      name: "\u0410\u043D\u0433\u0435\u043B \u041D\u0435\u0431\u0435\u0441",
      desc: "\u0411\u0435\u043B\u043E\u0441\u043D\u0435\u0436\u043D\u043E\u0435 \u043E\u0434\u0435\u044F\u043D\u0438\u0435 \u0438 \u0441\u0438\u044F\u044E\u0449\u0438\u0439 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u043D\u0438\u043C\u0431!",
      rarity: "legendary",
      price: 1050,
      scaleAdjust: 1,
      suitColor: "#ffffff",
      trimColor: "#ffe066",
      hatStyle: "halo",
      auraColor: "#fff5b8"
    },
    {
      id: "carrot_king",
      name: "\u041A\u043E\u0440\u043E\u043B\u044C \u041C\u043E\u0440\u043A\u043E\u0432\u043E\u043A",
      desc: "\u0426\u0430\u0440\u0441\u043A\u0430\u044F \u043C\u0430\u043D\u0442\u0438\u044F \u0438 \u043A\u043E\u0440\u043E\u043D\u0430 \u0438\u0437 \u0447\u0438\u0441\u0442\u043E\u0433\u043E \u0437\u043E\u043B\u043E\u0442\u0430!",
      rarity: "mythic",
      price: 1300,
      scaleAdjust: 1,
      suitColor: "#ff7b00",
      trimColor: "#ffd700",
      hatStyle: "crown",
      auraColor: "#ffd700"
    },
    {
      id: "astro_omega",
      name: "\u0410\u0441\u0442\u0440\u043E\u043D\u0430\u0432\u0442 \u041E\u043C\u0435\u0433\u0430",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! \u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u0441\u043A\u0430\u0444\u0430\u043D\u0434\u0440 \u043A\u043E\u0441\u043C\u043E\u043D\u0430\u0432\u0442\u0430.",
      rarity: "mythic",
      price: 1500,
      bpOnly: true,
      scaleAdjust: 1,
      suitColor: "#14213d",
      trimColor: "#fca311",
      hatStyle: "helmet",
      auraColor: "#4cc9f0"
    },
    {
      id: "rainbow_slime",
      name: "\u0420\u0430\u0434\u0443\u0436\u043D\u044B\u0439 \u041F\u0440\u0438\u0437\u0440\u0430\u043A",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! \u041F\u0435\u0440\u0435\u043B\u0438\u0432\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u043A\u043E\u0441\u0442\u044E\u043C \u0441\u0432\u0435\u0442\u0430.",
      rarity: "mythic",
      price: 1700,
      bpOnly: true,
      scaleAdjust: 1,
      suitColor: "#ff70a6",
      trimColor: "#70d6ff",
      hatStyle: "halo",
      auraColor: "#ff99c8"
    },
    {
      id: "golden_champ",
      name: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0427\u0435\u043C\u043F\u0438\u043E\u043D",
      desc: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u0435 \u0441\u0438\u044F\u043D\u0438\u0435 \u043F\u043E\u043A\u043E\u0440\u0438\u0442\u0435\u043B\u044F \u0432\u0441\u0435\u0445 40 \u044D\u0442\u0430\u0436\u0435\u0439!",
      rarity: "mythic",
      price: 2200,
      scaleAdjust: 1,
      suitColor: "#ffd700",
      trimColor: "#fff5b8",
      hatStyle: "crown",
      auraColor: "#ffe066"
    }
  ];
  var OUTFITS = Object.fromEntries(
    OUTFITS_LIST.map((o) => [o.id, o])
  );
  var OUTFIT_ORDER = OUTFITS_LIST.map((o) => o.id);

  // src/data/weapons.ts
  var WEAPONS_LIST = [
    // 1-4: Original 4 weapons (exact IDs preserved for backward compatibility)
    {
      id: "fluffy",
      name: "\u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B",
      desc: "\u041C\u044F\u0433\u043A\u0438\u0435 \u0437\u0430\u0440\u044F\u0434\u044B \u043F\u0443\u0445\u0430. \u041D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u0431\u0430\u0437\u043E\u0432\u043E\u0435 \u043E\u0440\u0443\u0436\u0438\u0435.",
      rarity: "common",
      price: 0,
      cooldownMs: 260,
      damage: 1,
      pattern: "single",
      projectileSpeed: 920,
      colorHex: "#fff3f8",
      colorInt: 16765416,
      badgeBg: "linear-gradient(135deg, #ff9ec4, #f06595)",
      symbol: "\u25CF",
      texture: "fx_puff"
    },
    {
      id: "triple",
      name: "\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0437\u0430\u043B\u043F",
      desc: "\u0412\u0435\u0435\u0440 \u0438\u0437 \u0442\u0440\u0451\u0445 \u0437\u043E\u043B\u043E\u0442\u044B\u0445 \u043C\u043E\u0440\u043A\u043E\u0432\u043E\u043A-\u0437\u0432\u0451\u0437\u0434!",
      rarity: "common",
      price: 55,
      cooldownMs: 310,
      damage: 1,
      pattern: "triple",
      projectileSpeed: 960,
      colorHex: "#ffd147",
      colorInt: 16762941,
      badgeBg: "linear-gradient(135deg, #ffd147, #f58b1f)",
      symbol: "\u2726",
      texture: "fx_star"
    },
    {
      id: "laser",
      name: "\u041B\u0430\u0437\u0435\u0440\u043D\u044B\u0439 \u043B\u0443\u0447",
      desc: "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u044B\u0435 \u043B\u0443\u0447\u0438 \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438!",
      rarity: "rare",
      price: 110,
      cooldownMs: 145,
      damage: 1,
      pattern: "laser",
      projectileSpeed: 1350,
      piercing: true,
      colorHex: "#4ef2ff",
      colorInt: 4124927,
      badgeBg: "linear-gradient(135deg, #4ef2ff, #2389ff)",
      symbol: "\u26A1",
      texture: "fx_laser"
    },
    {
      id: "homing",
      name: "\u0417\u0432\u0451\u0437\u0434\u044B-\u043D\u0430\u0432\u043E\u0434\u043A\u0438",
      desc: "\u0421\u0430\u043C\u043E\u043D\u0430\u0432\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u0437\u0432\u0451\u0437\u0434\u044B \u0441\u0430\u043C\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0431\u043E\u0441\u0441\u0430!",
      rarity: "rare",
      price: 165,
      cooldownMs: 280,
      damage: 2,
      pattern: "homing",
      projectileSpeed: 840,
      colorHex: "#d58cff",
      colorInt: 13204223,
      badgeBg: "linear-gradient(135deg, #c97aff, #7b4dff)",
      symbol: "\u2605",
      texture: "fx_star"
    },
    // 5-28: 24 brand-new AAA weapons (28 total!)
    {
      id: "carrot_twin",
      name: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u043E\u0440\u043A\u043E\u0432\u043A\u0438",
      desc: "\u0414\u0432\u0430 \u0431\u044B\u0441\u0442\u0440\u044B\u0445 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u0430 \u0437\u0430 \u0440\u0430\u0437.",
      rarity: "common",
      price: 75,
      cooldownMs: 230,
      damage: 1,
      pattern: "double",
      projectileSpeed: 1020,
      colorHex: "#ff9642",
      colorInt: 16747563,
      badgeBg: "linear-gradient(135deg, #ff9f43, #ee5253)",
      symbol: "\u21C8",
      texture: "fx_star"
    },
    {
      id: "berry_shotgun",
      name: "\u042F\u0433\u043E\u0434\u043D\u044B\u0439 \u0434\u0440\u043E\u0431\u043E\u0432\u0438\u043A",
      desc: "\u041F\u044F\u0442\u044C \u0441\u043E\u0447\u043D\u044B\u0445 \u0437\u0430\u0440\u044F\u0434\u043E\u0432 \u0448\u0438\u0440\u043E\u043A\u0438\u043C \u0432\u0435\u0435\u0440\u043E\u043C!",
      rarity: "rare",
      price: 190,
      cooldownMs: 390,
      damage: 1,
      pattern: "spread5",
      projectileSpeed: 880,
      colorHex: "#ff5c8a",
      colorInt: 16731517,
      badgeBg: "linear-gradient(135deg, #ff6b9d, #c44569)",
      symbol: "\u2756",
      texture: "fx_puff"
    },
    {
      id: "ice_shard",
      name: "\u041B\u0435\u0434\u044F\u043D\u044B\u0435 \u0438\u0433\u043B\u044B",
      desc: "\u0417\u0430\u043C\u043E\u0440\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u044E\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0431\u043E\u0441\u0441\u043E\u0432!",
      rarity: "rare",
      price: 220,
      cooldownMs: 220,
      damage: 2,
      pattern: "ice",
      projectileSpeed: 1120,
      slowFactor: 0.45,
      colorHex: "#8ef6ff",
      colorInt: 7400703,
      badgeBg: "linear-gradient(135deg, #74f2ce, #38a3d1)",
      symbol: "\u2744",
      texture: "fx_ice"
    },
    {
      id: "boomerang_blade",
      name: "\u0411\u0443\u043C\u0435\u0440\u0430\u043D\u0433-\u043B\u0438\u0441\u0442",
      desc: "\u0412\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F, \u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434!",
      rarity: "rare",
      price: 240,
      cooldownMs: 360,
      damage: 2,
      pattern: "boomerang",
      projectileSpeed: 820,
      piercing: true,
      colorHex: "#5ce67a",
      colorInt: 5036388,
      badgeBg: "linear-gradient(135deg, #55efc4, #00b894)",
      symbol: "\u21A9",
      texture: "fx_boomerang"
    },
    {
      id: "plasma_pulse",
      name: "\u041F\u043B\u0430\u0437\u043C\u043E-\u043F\u0443\u0448\u043A\u0430",
      desc: "\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u0441\u0433\u0443\u0441\u0442\u043A\u0438 \u0433\u043E\u0440\u044F\u0447\u0435\u0439 \u043F\u043B\u0430\u0437\u043C\u044B \u0441 \u0432\u044B\u0441\u043E\u043A\u0438\u043C \u0443\u0440\u043E\u043D\u043E\u043C.",
      rarity: "rare",
      price: 270,
      cooldownMs: 280,
      damage: 3,
      pattern: "single",
      projectileSpeed: 1050,
      colorHex: "#ff70e8",
      colorInt: 16735462,
      badgeBg: "linear-gradient(135deg, #ff79c6, #9b51e0)",
      symbol: "\u25C9",
      texture: "fx_orb"
    },
    {
      id: "lightning_arc",
      name: "\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u043A\u0430\u0442\u0443\u0448\u043A\u0430",
      desc: "\u041C\u043E\u043B\u043D\u0438\u0438 \u043F\u0435\u0440\u0435\u0441\u043A\u0430\u043A\u0438\u0432\u0430\u044E\u0442 \u043C\u0435\u0436\u0434\u0443 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u043C\u0438 \u0432\u0440\u0430\u0433\u0430\u043C\u0438!",
      rarity: "epic",
      price: 320,
      cooldownMs: 270,
      damage: 3,
      pattern: "lightning",
      projectileSpeed: 1400,
      colorHex: "#fff066",
      colorInt: 16771149,
      badgeBg: "linear-gradient(135deg, #ffe600, #ff8800)",
      symbol: "\u26A1",
      texture: "fx_laser"
    },
    {
      id: "mini_rocket",
      name: "\u041C\u043E\u0440\u043A\u043E\u0432\u043D\u0430\u044F \u0440\u0430\u043A\u0435\u0442\u0430",
      desc: "\u0412\u0437\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0443\u0434\u0430\u0440\u0435, \u0437\u0430\u0434\u0435\u0432\u0430\u044F \u0432\u0441\u0435\u0445 \u0432\u043E\u043A\u0440\u0443\u0433!",
      rarity: "epic",
      price: 360,
      cooldownMs: 420,
      damage: 4,
      pattern: "rocket",
      projectileSpeed: 860,
      splashRadius: 95,
      colorHex: "#ff6b4a",
      colorInt: 16734003,
      badgeBg: "linear-gradient(135deg, #ff7675, #d63031)",
      symbol: "\u{1F680}",
      texture: "fx_rocket"
    },
    {
      id: "wave_synth",
      name: "\u0412\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0441\u0438\u043D\u0442\u0435\u0437",
      desc: "\u0414\u0432\u0430 \u043F\u0435\u0440\u0435\u043F\u043B\u0435\u0442\u0430\u044E\u0449\u0438\u0445\u0441\u044F \u0441\u0438\u043D\u0443\u0441\u043E\u0438\u0434\u0430\u043B\u044C\u043D\u044B\u0445 \u043B\u0443\u0447\u0430 \u044D\u043D\u0435\u0440\u0433\u0438\u0438.",
      rarity: "epic",
      price: 390,
      cooldownMs: 210,
      damage: 2,
      pattern: "wave",
      projectileSpeed: 1040,
      piercing: true,
      colorHex: "#5ef2d6",
      colorInt: 4124876,
      badgeBg: "linear-gradient(135deg, #00d2d3, #54a0ff)",
      symbol: "\u223F",
      texture: "fx_star"
    },
    {
      id: "dual_laser",
      name: "\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043B\u0430\u0437\u0435\u0440",
      desc: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u044B\u0435 \u043B\u0443\u0447\u0438 \u0441 \u0431\u0435\u0437\u0443\u043C\u043D\u043E\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C\u044E!",
      rarity: "epic",
      price: 440,
      cooldownMs: 165,
      damage: 2,
      pattern: "dual_laser",
      projectileSpeed: 1450,
      piercing: true,
      colorHex: "#ff4d6d",
      colorInt: 16726876,
      badgeBg: "linear-gradient(135deg, #ff4d6d, #a4133c)",
      symbol: "\u2016",
      texture: "fx_laser"
    },
    {
      id: "shuriken_storm",
      name: "\u0411\u0443\u0440\u044F \u0441\u044E\u0440\u0438\u043A\u0435\u043D\u043E\u0432",
      desc: "\u0411\u0440\u043E\u0441\u0430\u0435\u0442 \u0442\u0440\u0438 \u043E\u0441\u0442\u0440\u044B\u0445 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u044B\u0445 \u0431\u0443\u043C\u0435\u0440\u0430\u043D\u0433\u0430-\u0441\u044E\u0440\u0438\u043A\u0435\u043D\u0430.",
      rarity: "epic",
      price: 480,
      cooldownMs: 340,
      damage: 2,
      pattern: "boomerang",
      projectileSpeed: 940,
      piercing: true,
      colorHex: "#b2bec3",
      colorInt: 14476520,
      badgeBg: "linear-gradient(135deg, #636e72, #2d3436)",
      symbol: "\u273A",
      texture: "fx_boomerang"
    },
    {
      id: "frost_nova",
      name: "\u0421\u043D\u0435\u0436\u043D\u0430\u044F \u043F\u0443\u0440\u0433\u0430",
      desc: "\u0412\u0435\u0435\u0440 \u0438\u0437 \u043F\u044F\u0442\u0438 \u043B\u0435\u0434\u044F\u043D\u044B\u0445 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432, \u0437\u0430\u043C\u043E\u0440\u0430\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u0445 \u0446\u0435\u043B\u0438.",
      rarity: "epic",
      price: 520,
      cooldownMs: 330,
      damage: 2,
      pattern: "spread5",
      projectileSpeed: 980,
      slowFactor: 0.4,
      colorHex: "#9be7ff",
      colorInt: 8445951,
      badgeBg: "linear-gradient(135deg, #74b9ff, #0984e3)",
      symbol: "\u2745",
      texture: "fx_ice"
    },
    {
      id: "bee_swarm",
      name: "\u0420\u043E\u0439 \u043C\u0438\u043D\u0438-\u0440\u0430\u043A\u0435\u0442",
      desc: "\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0441\u0440\u0430\u0437\u0443 3 \u0441\u0430\u043C\u043E\u043D\u0430\u0432\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u0437\u0432\u0451\u0437\u0434\u043D\u044B\u0435 \u0440\u0430\u043A\u0435\u0442\u044B!",
      rarity: "epic",
      price: 580,
      cooldownMs: 380,
      damage: 2,
      pattern: "homing_swarm",
      projectileSpeed: 880,
      colorHex: "#ffe066",
      colorInt: 16766011,
      badgeBg: "linear-gradient(135deg, #feca57, #ff9f43)",
      symbol: "\u2726",
      texture: "fx_star"
    },
    {
      id: "magma_mortar",
      name: "\u041C\u0430\u0433\u043C\u043E\u0432\u0430\u044F \u043C\u043E\u0440\u0442\u0438\u0440\u0430",
      desc: "\u041E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u043E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0441 \u043C\u043E\u0449\u043D\u043E\u0439 \u0432\u0437\u0440\u044B\u0432\u043D\u043E\u0439 \u0432\u043E\u043B\u043D\u043E\u0439!",
      rarity: "epic",
      price: 640,
      cooldownMs: 460,
      damage: 6,
      pattern: "rocket",
      projectileSpeed: 820,
      splashRadius: 130,
      colorHex: "#ff521b",
      colorInt: 16729344,
      badgeBg: "linear-gradient(135deg, #ff6348, #b33939)",
      symbol: "\u2604",
      texture: "fx_rocket"
    },
    {
      id: "orbit_chakram",
      name: "\u041E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0438\u0441\u043A\u0438",
      desc: "\u0421\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u043B\u043F \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0445\u0441\u044F \u0447\u0430\u043A\u0440\u0430\u043C\u043E\u0432 \u043F\u043E \u0448\u0438\u0440\u043E\u043A\u043E\u0439 \u0434\u0443\u0433\u0435.",
      rarity: "legendary",
      price: 720,
      cooldownMs: 280,
      damage: 3,
      pattern: "orbit",
      projectileSpeed: 940,
      piercing: true,
      colorHex: "#70f8ff",
      colorInt: 5174015,
      badgeBg: "linear-gradient(135deg, #18dcff, #7d5fff)",
      symbol: "\u25CE",
      texture: "fx_boomerang"
    },
    {
      id: "confetti_cannon",
      name: "\u041F\u0443\u0448\u043A\u0430-\u0444\u0435\u0439\u0435\u0440\u0432\u0435\u0440\u043A",
      desc: "\u0421\u0435\u043C\u044C \u0440\u0430\u0437\u043D\u043E\u0446\u0432\u0435\u0442\u043D\u044B\u0445 \u0437\u0430\u0440\u044F\u0434\u043E\u0432 \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D!",
      rarity: "legendary",
      price: 800,
      cooldownMs: 360,
      damage: 2,
      pattern: "spread7",
      projectileSpeed: 950,
      colorHex: "#ff9ff3",
      colorInt: 16743142,
      badgeBg: "linear-gradient(135deg, #ff9ff3, #feca57)",
      symbol: "\u2738",
      texture: "fx_star"
    },
    {
      id: "tesla_storm",
      name: "\u0428\u0442\u043E\u0440\u043C \u0422\u0435\u0441\u043B\u044B",
      desc: "\u041C\u043E\u0449\u043D\u0435\u0439\u0448\u0430\u044F \u0446\u0435\u043F\u043D\u0430\u044F \u043C\u043E\u043B\u043D\u0438\u044F \u0441 \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u044B\u043C \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435\u043C!",
      rarity: "legendary",
      price: 880,
      cooldownMs: 210,
      damage: 4,
      pattern: "lightning",
      projectileSpeed: 1550,
      piercing: true,
      colorHex: "#66f0ff",
      colorInt: 5041151,
      badgeBg: "linear-gradient(135deg, #48dbfb, #2e86de)",
      symbol: "\u{1F329}",
      texture: "fx_laser"
    },
    {
      id: "railgun_alpha",
      name: "\u0420\u0435\u043B\u044C\u0441\u043E\u0442\u0440\u043E\u043D \u0410\u043B\u044C\u0444\u0430",
      desc: "\u0421\u0432\u0435\u0440\u0445\u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u043E\u0439 \u0433\u0438\u043F\u0435\u0440\u043B\u0443\u0447 \u043A\u043E\u043B\u043E\u0441\u0441\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u043D\u0430.",
      rarity: "legendary",
      price: 960,
      cooldownMs: 240,
      damage: 6,
      pattern: "laser",
      projectileSpeed: 1750,
      piercing: true,
      colorHex: "#7dffb3",
      colorInt: 6225822,
      badgeBg: "linear-gradient(135deg, #1dd1a1, #10ac84)",
      symbol: "\u25B2",
      texture: "fx_laser"
    },
    {
      id: "dragon_breath",
      name: "\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u0414\u0440\u0430\u043A\u043E\u043D\u0430",
      desc: "\u0421\u0435\u043C\u044C \u043E\u0431\u0436\u0438\u0433\u0430\u044E\u0449\u0438\u0445 \u043F\u043B\u0430\u043C\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043B\u043F\u043E\u0432 \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u0438.",
      rarity: "legendary",
      price: 1050,
      cooldownMs: 300,
      damage: 3,
      pattern: "spread7",
      projectileSpeed: 1020,
      colorHex: "#ff7b00",
      colorInt: 16738816,
      badgeBg: "linear-gradient(135deg, #ff9f1a, #ff3838)",
      symbol: "\u{1F525}",
      texture: "fx_orb"
    },
    {
      id: "quantum_sniper",
      name: "\u041A\u0432\u0430\u043D\u0442\u043E\u0432\u0430\u044F \u0432\u0438\u043D\u0442\u043E\u0432\u043A\u0430",
      desc: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u044B\u0435 \u0444\u043E\u0442\u043E\u043D\u043D\u044B\u0435 \u043B\u0443\u0447\u0438 \u0432\u044B\u0441\u043E\u0447\u0430\u0439\u0448\u0435\u0439 \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u0438.",
      rarity: "legendary",
      price: 1180,
      cooldownMs: 140,
      damage: 4,
      pattern: "dual_laser",
      projectileSpeed: 1650,
      piercing: true,
      colorHex: "#b388ff",
      colorInt: 10907391,
      badgeBg: "linear-gradient(135deg, #a29bfe, #6c5ce7)",
      symbol: "\u2727",
      texture: "fx_laser"
    },
    {
      id: "galaxy_swarm",
      name: "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u0439",
      desc: "\u0412\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0448\u043A\u0432\u0430\u043B \u0441\u0430\u043C\u043E\u043D\u0430\u0432\u043E\u0434\u044F\u0449\u0438\u0445\u0441\u044F \u043A\u043E\u043C\u0435\u0442 \u043F\u043E \u0431\u043E\u0441\u0441\u0430\u043C!",
      rarity: "mythic",
      price: 1400,
      cooldownMs: 270,
      damage: 4,
      pattern: "homing_swarm",
      projectileSpeed: 1e3,
      colorHex: "#ff80e5",
      colorInt: 16738015,
      badgeBg: "linear-gradient(135deg, #fd79a8, #6c5ce7)",
      symbol: "\u2604",
      texture: "fx_star"
    },
    {
      id: "sun_supernova",
      name: "\u0421\u0432\u0435\u0440\u0445\u043D\u043E\u0432\u0430\u044F \u0421\u043E\u043B\u043D\u0446\u0430",
      desc: "\u0412\u0437\u0440\u044B\u0432\u043D\u044B\u0435 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u044B\u0435 \u0440\u0430\u043A\u0435\u0442\u044B \u043E\u0433\u0440\u043E\u043C\u043D\u043E\u0433\u043E \u0440\u0430\u0434\u0438\u0443\u0441\u0430 \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u044F!",
      rarity: "mythic",
      price: 1650,
      cooldownMs: 310,
      damage: 8,
      pattern: "rocket",
      projectileSpeed: 1040,
      splashRadius: 155,
      colorHex: "#ffe66d",
      colorInt: 16768330,
      badgeBg: "linear-gradient(135deg, #ffeaa7, #e17055)",
      symbol: "\u2600",
      texture: "fx_rocket"
    },
    {
      id: "rainbow_prism",
      name: "\u0420\u0430\u0434\u0443\u0436\u043D\u0430\u044F \u043F\u0440\u0438\u0437\u043C\u0430",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! \u0421\u0435\u043C\u044C \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u044B\u0445 \u043B\u0443\u0447\u0435\u0439 \u0441\u0432\u0435\u0442\u0430.",
      rarity: "mythic",
      price: 1800,
      bpOnly: true,
      cooldownMs: 210,
      damage: 5,
      pattern: "spread7",
      projectileSpeed: 1320,
      piercing: true,
      colorHex: "#7ef9ff",
      colorInt: 7271935,
      badgeBg: "linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3)",
      symbol: "\u{1F308}",
      texture: "fx_star"
    },
    {
      id: "void_annihilator",
      name: "\u0410\u043D\u043D\u0438\u0433\u0438\u043B\u044F\u0442\u043E\u0440 \u0411\u0435\u0437\u0434\u043D\u044B",
      desc: "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430! \u0414\u0432\u043E\u0439\u043D\u044B\u0435 \u043B\u0443\u0447\u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0438.",
      rarity: "mythic",
      price: 2e3,
      bpOnly: true,
      cooldownMs: 120,
      damage: 6,
      pattern: "dual_laser",
      projectileSpeed: 1800,
      piercing: true,
      colorHex: "#c77dff",
      colorInt: 12082431,
      badgeBg: "linear-gradient(135deg, #7209b7, #3a0ca3)",
      symbol: "\u2726",
      texture: "fx_laser"
    },
    {
      id: "omega_carrot",
      name: "\u041E\u043C\u0435\u0433\u0430-\u041C\u043E\u0440\u043A\u043E\u0432\u044C 9000",
      desc: "\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u043E\u0435 \u043E\u0440\u0443\u0436\u0438\u0435! \u0421\u0430\u043C\u043E\u043D\u0430\u0432\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u0437\u043E\u043B\u043E\u0442\u044B\u0435 \u0441\u0443\u043F\u0435\u0440-\u0437\u0432\u0451\u0437\u0434\u044B.",
      rarity: "mythic",
      price: 2500,
      cooldownMs: 185,
      damage: 7,
      pattern: "homing_swarm",
      projectileSpeed: 1180,
      piercing: true,
      colorHex: "#ffdf4d",
      colorInt: 16766720,
      badgeBg: "linear-gradient(135deg, #ffd700, #ff6b00)",
      symbol: "\u{1F451}",
      texture: "fx_star"
    }
  ];
  var WEAPONS = Object.fromEntries(
    WEAPONS_LIST.map((w) => [w.id, w])
  );
  var WEAPON_ORDER = WEAPONS_LIST.map((w) => w.id);

  // src/config.ts
  var WORLD_WIDTH = 500;
  var GRAVITY = 1520;
  var JUMP_VELOCITY = -760;
  var SPRING_VELOCITY = -1320;
  var STOMP_VELOCITY = -880;
  var BOSS_STOMP_VELOCITY = -1040;
  var MOVE_ACCEL = 2800;
  var MAX_MOVE_SPEED = 460;
  var MOVE_DRAG = 0.86;
  var PIXELS_PER_METER = 6;
  var FIRST_BOSS_ALTITUDE = 2100;
  var BOSS_INTERVAL_METERS = 2800;
  var MAX_LIVES = 3;
  var HARDCORE_BASE_LIVES = 1;
  var HARDCORE_REWARD_MULT = 1.6;
  var FONT_DISPLAY = "'GameDisplay', 'Trebuchet MS', serif";
  var FONT_BODY = "'GameBody', 'Trebuchet MS', sans-serif";
  var RARITY_LABELS = {
    common: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439",
    rare: "\u0420\u0435\u0434\u043A\u0438\u0439",
    epic: "\u042D\u043F\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
    legendary: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439",
    mythic: "\u041C\u0438\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0439"
  };
  var RARITY_COLORS = {
    common: "#7f8c8d",
    rare: "#2980b9",
    epic: "#8e44ad",
    legendary: "#e67e22",
    mythic: "#e84393"
  };
  var DEFAULT_SAVE = {
    schemaVersion: 2,
    coins: 0,
    bestAltitude: 0,
    maxFloorReached: 1,
    bossesDefeated: 0,
    xp: 0,
    level: 1,
    bpXp: 0,
    bpPremium: false,
    bpClaimedFree: [],
    bpClaimedPremium: [],
    unlockedWeapons: ["fluffy"],
    unlockedOutfits: ["classic"],
    unlockedAgents: ["classic_bunny", "custom"],
    equippedWeapon: "fluffy",
    equippedOutfit: "classic",
    equippedAgent: "classic_bunny",
    customAgentImage: null,
    hardcoreMode: false,
    muted: false
  };

  // src/platform.ts
  var STORAGE_KEY = "catbunny_save_v1";
  var memoryFallback = /* @__PURE__ */ new Map();
  var currentSave = structuredClone(DEFAULT_SAVE);
  var autoSaveUnsub = null;
  function sanitizeNumber(val, fallback = 0, min = 0) {
    if (typeof val === "number" && Number.isFinite(val) && val >= min) {
      return Math.floor(val);
    }
    return fallback;
  }
  function sanitizeSave(raw) {
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    const obj = raw;
    const validWeapons = Array.isArray(obj.unlockedWeapons) ? obj.unlockedWeapons.filter((w) => typeof w === "string" && w in WEAPONS) : ["fluffy"];
    if (!validWeapons.includes("fluffy")) validWeapons.unshift("fluffy");
    const validOutfits = Array.isArray(obj.unlockedOutfits) ? obj.unlockedOutfits.filter((o) => typeof o === "string" && o in OUTFITS) : ["classic"];
    if (!validOutfits.includes("classic")) validOutfits.unshift("classic");
    const validAgents = Array.isArray(obj.unlockedAgents) ? obj.unlockedAgents.filter((a) => typeof a === "string" && a in AGENTS) : ["classic_bunny", "custom"];
    if (!validAgents.includes("classic_bunny")) validAgents.unshift("classic_bunny");
    if (!validAgents.includes("custom")) validAgents.push("custom");
    const equippedWeapon = obj.equippedWeapon && validWeapons.includes(obj.equippedWeapon) ? obj.equippedWeapon : "fluffy";
    const equippedOutfit = obj.equippedOutfit && validOutfits.includes(obj.equippedOutfit) ? obj.equippedOutfit : "classic";
    const equippedAgent = obj.equippedAgent && validAgents.includes(obj.equippedAgent) ? obj.equippedAgent : "classic_bunny";
    const claimedFree = Array.isArray(obj.bpClaimedFree) ? obj.bpClaimedFree.filter((n) => typeof n === "number" && Number.isFinite(n)) : [];
    const claimedPrem = Array.isArray(obj.bpClaimedPremium) ? obj.bpClaimedPremium.filter((n) => typeof n === "number" && Number.isFinite(n)) : [];
    const customImg = typeof obj.customAgentImage === "string" && obj.customAgentImage.startsWith("data:image/") ? obj.customAgentImage : null;
    return {
      schemaVersion: 2,
      coins: sanitizeNumber(obj.coins, 0, 0),
      bestAltitude: sanitizeNumber(obj.bestAltitude, 0, 0),
      maxFloorReached: sanitizeNumber(obj.maxFloorReached, 1, 1),
      bossesDefeated: sanitizeNumber(obj.bossesDefeated, 0, 0),
      xp: sanitizeNumber(obj.xp, 0, 0),
      level: sanitizeNumber(obj.level, 1, 1),
      bpXp: sanitizeNumber(obj.bpXp, 0, 0),
      bpPremium: Boolean(obj.bpPremium),
      bpClaimedFree: claimedFree,
      bpClaimedPremium: claimedPrem,
      unlockedWeapons: validWeapons,
      unlockedOutfits: validOutfits,
      unlockedAgents: validAgents,
      equippedWeapon,
      equippedOutfit,
      equippedAgent,
      customAgentImage: customImg,
      hardcoreMode: Boolean(obj.hardcoreMode),
      muted: Boolean(obj.muted)
    };
  }
  function readLocalFallback() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      const mem = memoryFallback.get(STORAGE_KEY);
      if (mem) {
        try {
          return JSON.parse(mem);
        } catch {
          return null;
        }
      }
    }
    return null;
  }
  function writeLocalFallback(data) {
    const json = JSON.stringify(data);
    try {
      window.localStorage.setItem(STORAGE_KEY, json);
    } catch {
      memoryFallback.set(STORAGE_KEY, json);
    }
  }
  function getSave() {
    return currentSave;
  }
  async function hydrateSave() {
    const pfStorage = window.pillowfort?.storage;
    if (pfStorage) {
      try {
        const loaded = await Promise.race([
          pfStorage.get(STORAGE_KEY, void 0),
          new Promise((resolve) => setTimeout(() => resolve(null), 600))
        ]);
        if (loaded) {
          currentSave = sanitizeSave(loaded);
        }
      } catch {
        currentSave = sanitizeSave(readLocalFallback());
      }
      if (pfStorage.onAutoSave && !autoSaveUnsub) {
        autoSaveUnsub = pfStorage.onAutoSave(
          () => ({ [STORAGE_KEY]: currentSave }),
          { intervalMs: 1e4 }
        );
      }
    } else {
      currentSave = sanitizeSave(readLocalFallback());
    }
    return currentSave;
  }
  function persistSave() {
    const pfStorage = window.pillowfort?.storage;
    if (pfStorage) {
      pfStorage.set(STORAGE_KEY, currentSave).catch(() => {
        writeLocalFallback(currentSave);
      });
    } else {
      writeLocalFallback(currentSave);
    }
  }
  function addBankCoins(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    currentSave.coins += Math.floor(amount);
    persistSave();
  }
  function addPlayerXp(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      return { leveledUp: false, newLevel: currentSave.level, levelBonusCoins: 0 };
    }
    const gained = Math.floor(amount);
    currentSave.xp += gained;
    currentSave.bpXp += gained;
    let leveledUp = false;
    let levelBonusCoins = 0;
    while (currentSave.xp >= getXpForLevel(currentSave.level)) {
      currentSave.xp -= getXpForLevel(currentSave.level);
      currentSave.level += 1;
      const bonus = 10 + Math.min(40, currentSave.level * 2);
      currentSave.coins += bonus;
      levelBonusCoins += bonus;
      leveledUp = true;
    }
    persistSave();
    return { leveledUp, newLevel: currentSave.level, levelBonusCoins };
  }
  function updateBestAltitude(meters, floor = 1) {
    const m = Math.floor(meters);
    let changed = false;
    if (floor > currentSave.maxFloorReached) {
      currentSave.maxFloorReached = Math.floor(floor);
      changed = true;
    }
    let isNewRecord = false;
    if (m > currentSave.bestAltitude) {
      currentSave.bestAltitude = m;
      isNewRecord = true;
      changed = true;
    }
    if (changed) persistSave();
    return isNewRecord;
  }
  function incrementBossesDefeated() {
    currentSave.bossesDefeated += 1;
    persistSave();
  }
  function setHardcoreMode(enabled) {
    currentSave.hardcoreMode = Boolean(enabled);
    persistSave();
  }
  function setCustomAgentImage(dataUrl) {
    currentSave.customAgentImage = dataUrl;
    if (dataUrl) {
      if (!currentSave.unlockedAgents.includes("custom")) {
        currentSave.unlockedAgents.push("custom");
      }
      currentSave.equippedAgent = "custom";
    }
    persistSave();
  }
  function setMutedState(muted) {
    currentSave.muted = muted;
    persistSave();
  }
  function grantBattlePassReward(reward) {
    if (reward.type === "coins" && reward.amount) {
      currentSave.coins += reward.amount;
    } else if (reward.type === "weapon" && reward.itemId && reward.itemId in WEAPONS) {
      if (!currentSave.unlockedWeapons.includes(reward.itemId)) {
        currentSave.unlockedWeapons.push(reward.itemId);
      } else {
        currentSave.coins += 45;
      }
    } else if (reward.type === "outfit" && reward.itemId && reward.itemId in OUTFITS) {
      if (!currentSave.unlockedOutfits.includes(reward.itemId)) {
        currentSave.unlockedOutfits.push(reward.itemId);
      } else {
        currentSave.coins += 45;
      }
    } else if (reward.type === "agent" && reward.itemId && reward.itemId in AGENTS) {
      if (!currentSave.unlockedAgents.includes(reward.itemId)) {
        currentSave.unlockedAgents.push(reward.itemId);
      } else {
        currentSave.coins += 60;
      }
    }
  }
  function buyBattlePassPremium() {
    if (currentSave.bpPremium || currentSave.coins < BP_PREMIUM_PRICE) return false;
    currentSave.coins -= BP_PREMIUM_PRICE;
    currentSave.bpPremium = true;
    persistSave();
    return true;
  }
  function claimBattlePassReward(tier, track) {
    const currentTier = getBattlePassTier(currentSave.bpXp);
    if (tier > currentTier) return false;
    if (track === "premium" && !currentSave.bpPremium) return false;
    const claimedArr = track === "free" ? currentSave.bpClaimedFree : currentSave.bpClaimedPremium;
    if (claimedArr.includes(tier)) return false;
    const def = BATTLE_PASS_TIERS.find((t) => t.tier === tier);
    if (!def) return false;
    claimedArr.push(tier);
    grantBattlePassReward(track === "free" ? def.free : def.premium);
    persistSave();
    return true;
  }
  function claimAllAvailableBattlePass() {
    const currentTier = getBattlePassTier(currentSave.bpXp);
    let count = 0;
    for (const def of BATTLE_PASS_TIERS) {
      if (def.tier > currentTier) break;
      if (!currentSave.bpClaimedFree.includes(def.tier)) {
        currentSave.bpClaimedFree.push(def.tier);
        grantBattlePassReward(def.free);
        count++;
      }
      if (currentSave.bpPremium && !currentSave.bpClaimedPremium.includes(def.tier)) {
        currentSave.bpClaimedPremium.push(def.tier);
        grantBattlePassReward(def.premium);
        count++;
      }
    }
    if (count > 0) persistSave();
    return count;
  }
  function countUnclaimedBattlePassRewards() {
    const currentTier = getBattlePassTier(currentSave.bpXp);
    let count = 0;
    for (const def of BATTLE_PASS_TIERS) {
      if (def.tier > currentTier) break;
      if (!currentSave.bpClaimedFree.includes(def.tier)) count++;
      if (currentSave.bpPremium && !currentSave.bpClaimedPremium.includes(def.tier)) count++;
    }
    return count;
  }

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super("BootScene");
    }
    preload() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.cameras.main.setBackgroundColor("#8fd3ff");
      const title = this.add.text(w / 2, h / 2 - 44, "\u041F\u0440\u044B\u0433-\u0421\u043A\u043E\u043A \u041A\u043E\u0442\u043E\u0437\u0430\u044F\u0446", {
        fontFamily: FONT_DISPLAY,
        fontSize: "32px",
        color: "#ffffff",
        stroke: "#5a3118",
        strokeThickness: 6
      }).setOrigin(0.5);
      const barBg = this.add.rectangle(w / 2, h / 2 + 12, 260, 22, 5910808, 0.85);
      const barFill = this.add.rectangle(w / 2 - 126, h / 2 + 12, 4, 14, 16765255).setOrigin(0, 0.5);
      this.load.on("progress", (p) => {
        if (barFill && barFill.active) {
          barFill.width = Math.max(4, 252 * p);
        }
      });
      this.load.once("complete", () => {
        if (title.active) title.destroy();
        if (barBg.active) barBg.destroy();
        if (barFill.active) barFill.destroy();
      });
      this.load.image("bg_meadow", "assets/backgrounds/bg_meadow.png");
      this.load.image("bg_clouds", "assets/backgrounds/bg_clouds.png");
      this.load.image("bg_cosmos", "assets/backgrounds/bg_cosmos.png");
      this.load.image("catbunny_classic", "assets/sprites/catbunny_classic.png");
      this.load.image("catbunny_bird", "assets/sprites/catbunny_bird.png");
      this.load.image("catbunny_space", "assets/sprites/catbunny_space.png");
      this.load.image("catbunny_ninja", "assets/sprites/catbunny_ninja.png");
      this.load.image("plat_grass", "assets/sprites/plat_grass.png");
      this.load.image("plat_cloud", "assets/sprites/plat_cloud.png");
      this.load.image("plat_breakable", "assets/sprites/plat_breakable.png");
      this.load.image("plat_spring", "assets/sprites/plat_spring.png");
      this.load.image("plat_shop", "assets/sprites/plat_shop.png");
      this.load.image("coin_carrot", "assets/sprites/coin_carrot.png");
      this.load.image("enemy_drone", "assets/sprites/enemy_drone.png");
      this.load.image("enemy_cloud", "assets/sprites/enemy_cloud.png");
      this.load.image("boss_vacuum", "assets/sprites/boss_vacuum.png");
      this.load.audio("bgm_sky_hop", "assets/audio/bgm_sky_hop.wav");
      this.load.audio("sfx_jump", "assets/audio/sfx_jump.wav");
      this.load.audio("sfx_spring", "assets/audio/sfx_spring.wav");
      this.load.audio("sfx_shoot", "assets/audio/sfx_shoot.wav");
      this.load.audio("sfx_laser", "assets/audio/sfx_laser.wav");
      this.load.audio("sfx_coin", "assets/audio/sfx_coin.wav");
      this.load.audio("sfx_hit", "assets/audio/sfx_hit.wav");
      this.load.audio("sfx_boss_hit", "assets/audio/sfx_boss_hit.wav");
      this.load.audio("sfx_boss_laser", "assets/audio/sfx_boss_laser.wav");
      this.load.audio("sfx_break", "assets/audio/sfx_break.wav");
      this.load.audio("sfx_buy", "assets/audio/sfx_buy.wav");
      this.load.audio("sfx_gameover", "assets/audio/sfx_gameover.wav");
    }
    create() {
      this.createParticleTextures();
      const fontsReady = document.fonts ? document.fonts.ready.catch(() => {
      }) : Promise.resolve();
      Promise.all([hydrateSave(), fontsReady]).finally(() => {
        if (this.scene && this.scene.isActive("BootScene")) {
          this.scene.start("TitleScene");
        }
      });
    }
    createParticleTextures() {
      const outline = 5516827;
      if (!this.textures.exists("fx_puff")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 0.95);
        g.fillCircle(16, 16, 12);
        g.fillCircle(10, 15, 7);
        g.fillCircle(22, 15, 7);
        g.fillStyle(16773623, 0.9);
        g.fillCircle(14, 13, 6);
        g.generateTexture("fx_puff", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_star")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 1);
        g.lineStyle(2.5, outline, 0.65);
        const cx = 16;
        const cy = 16;
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 13 : 6.5;
          const a = Math.PI / 5 * i - Math.PI / 2;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.closePath();
        g.fillPath();
        g.strokePath();
        g.fillStyle(16777215, 0.95);
        g.fillCircle(14, 13, 3.2);
        g.generateTexture("fx_star", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_laser")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(7664383, 0.55);
        g.fillRoundedRect(1, 0, 14, 36, 7);
        g.fillStyle(16777215, 0.98);
        g.fillRoundedRect(4, 3, 8, 30, 4);
        g.lineStyle(2, 3894668, 0.55);
        g.strokeRoundedRect(2, 1, 12, 34, 6);
        g.generateTexture("fx_laser", 16, 36);
        g.destroy();
      }
      if (!this.textures.exists("fx_orb")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16739211, 0.35);
        g.fillCircle(16, 16, 15);
        g.fillStyle(16743074, 1);
        g.fillCircle(16, 16, 10.5);
        g.lineStyle(2.5, outline, 0.85);
        g.strokeCircle(16, 16, 10.5);
        g.fillStyle(16774850, 1);
        g.fillCircle(13, 13, 4.2);
        g.generateTexture("fx_orb", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_wood")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(13208146, 1);
        g.fillRoundedRect(2, 5, 28, 13, 5);
        g.fillStyle(14919787, 0.85);
        g.fillRoundedRect(5, 7, 22, 4, 2);
        g.lineStyle(2.5, outline, 1);
        g.strokeRoundedRect(2, 5, 28, 13, 5);
        g.generateTexture("fx_wood", 32, 24);
        g.destroy();
      }
      if (!this.textures.exists("fx_ice")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(11071487, 0.96);
        g.lineStyle(2.5, 3829647, 0.85);
        g.fillRoundedRect(6, 3, 12, 26, 6);
        g.strokeRoundedRect(6, 3, 12, 26, 6);
        g.fillStyle(16777215, 0.92);
        g.fillRoundedRect(9, 7, 4, 14, 2);
        g.generateTexture("fx_ice", 24, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_boomerang")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.lineStyle(9, outline, 0.8);
        g.beginPath();
        g.arc(16, 16, 10.5, -Math.PI * 0.85, Math.PI * 0.25);
        g.strokePath();
        g.lineStyle(5.5, 16777215, 1);
        g.beginPath();
        g.arc(16, 16, 10.5, -Math.PI * 0.85, Math.PI * 0.25);
        g.strokePath();
        g.generateTexture("fx_boomerang", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_rocket")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16745564, 1);
        g.fillRoundedRect(5, 5, 14, 22, 7);
        g.lineStyle(2.5, outline, 0.95);
        g.strokeRoundedRect(5, 5, 14, 22, 7);
        g.fillStyle(16769126, 1);
        g.fillCircle(12, 13, 4);
        g.fillStyle(16777215, 0.9);
        g.fillCircle(10.5, 11.5, 1.8);
        g.generateTexture("fx_rocket", 24, 32);
        g.destroy();
      }
      if (!this.textures.exists("fx_meteor")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16747079, 0.45);
        g.fillCircle(18, 19, 16);
        g.fillStyle(9196340, 1);
        g.fillCircle(18, 19, 11.5);
        g.lineStyle(2.5, outline, 1);
        g.strokeCircle(18, 19, 11.5);
        g.fillStyle(16765286, 0.95);
        g.fillCircle(14.5, 15.5, 4.5);
        g.generateTexture("fx_meteor", 36, 36);
        g.destroy();
      }
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/audio.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());
  var SoundManager = class {
    soundMgr = null;
    bgm = null;
    unlocked = false;
    attach(scene) {
      this.soundMgr = scene.sound;
      this.soundMgr.mute = getSave().muted;
    }
    unlockAndStartBgm() {
      this.unlocked = true;
      if (!this.soundMgr) return;
      if (this.soundMgr instanceof import_phaser2.default.Sound.WebAudioSoundManager) {
        if (this.soundMgr.context && this.soundMgr.context.state === "suspended") {
          this.soundMgr.context.resume().catch(() => {
          });
        }
      }
      this.ensureBgm();
    }
    ensureBgm() {
      if (!this.unlocked || !this.soundMgr) return;
      if (this.bgm && this.bgm.isPlaying) return;
      if (!this.soundMgr.game.cache.audio.exists("bgm_sky_hop")) return;
      if (!this.bgm) {
        this.bgm = this.soundMgr.add("bgm_sky_hop", {
          loop: true,
          volume: 0.28
        });
      }
      if (!this.bgm.isPlaying) {
        this.bgm.play();
      }
    }
    play(key, volume = 0.45, detune = 0) {
      if (!this.soundMgr || getSave().muted) return;
      if (!this.soundMgr.game.cache.audio.exists(key)) return;
      try {
        this.soundMgr.play(key, { volume, detune });
      } catch {
      }
    }
    isMuted() {
      return getSave().muted;
    }
    toggleMute() {
      const next = !getSave().muted;
      setMutedState(next);
      if (this.soundMgr) {
        this.soundMgr.mute = next;
      }
      return next;
    }
  };
  var audio = new SoundManager();

  // src/proceduralArt.ts
  function safeDrawImage(ctx, source, dx, dy, dw, dh) {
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
  function loadAndResizeCustomImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onerror = () => resolve(null);
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : null;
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
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(null);
            return;
          }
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
            resolve(canvas.toDataURL("image/png"));
          } catch {
            resolve(null);
          }
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    });
  }
  function drawCatBunnyToContext(ctx, w, h, agent, outfit) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.62;
    const scale = Math.min(w, h) / 160;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    const OUTLINE = "#4c2e1f";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (outfit?.auraColor) {
      const grad = ctx.createRadialGradient(0, -8, 14, 0, -8, 70);
      grad.addColorStop(0, outfit.auraColor + "70");
      grad.addColorStop(1, outfit.auraColor + "00");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, -8, 70, 0, Math.PI * 2);
      ctx.fill();
    }
    if (agent.accessory === "cape") {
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
    const bodyFill = outfit && outfit.id !== "classic" ? outfit.suitColor : agent.furColor;
    const trimFill = outfit && outfit.id !== "classic" ? outfit.trimColor : agent.bellyColor;
    const drawEar = (dir) => {
      ctx.save();
      ctx.translate(dir * 26, -34);
      ctx.rotate(dir * 0.44);
      ctx.fillStyle = agent.furColor;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.ellipse(0, 18, 12.5, 29, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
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
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 18, 34, 33, 0, 0, Math.PI * 2);
    ctx.fill();
    const bodyShade = ctx.createRadialGradient(-10, 4, 6, 0, 18, 36);
    bodyShade.addColorStop(0, "rgba(255, 255, 255, 0.28)");
    bodyShade.addColorStop(0.65, "rgba(255, 255, 255, 0)");
    bodyShade.addColorStop(1, "rgba(76, 46, 31, 0.2)");
    ctx.fillStyle = bodyShade;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = trimFill;
    ctx.beginPath();
    ctx.ellipse(0, 22, 20, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.beginPath();
    ctx.ellipse(-4, 15, 9, 8, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = agent.furColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(-16, 47, 12, 8.5, -0.1, 0, Math.PI * 2);
    ctx.ellipse(16, 47, 12, 8.5, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = agent.earInnerColor;
    ctx.beginPath();
    ctx.ellipse(-16, 48, 5, 3.5, 0, 0, Math.PI * 2);
    ctx.ellipse(16, 48, 5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = agent.furColor;
    ctx.beginPath();
    ctx.ellipse(-30, 16, 9, 12, 0.35, 0, Math.PI * 2);
    ctx.ellipse(30, 16, 9, 12, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = agent.furColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, -18, 33, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    const headShade = ctx.createRadialGradient(-10, -30, 5, 0, -18, 34);
    headShade.addColorStop(0, "rgba(255, 255, 255, 0.32)");
    headShade.addColorStop(0.65, "rgba(255, 255, 255, 0)");
    headShade.addColorStop(1, "rgba(76, 46, 31, 0.18)");
    ctx.fillStyle = headShade;
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(76, 46, 31, 0.25)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -43);
    ctx.lineTo(0, -35);
    ctx.moveTo(-7, -42);
    ctx.lineTo(-5, -36);
    ctx.moveTo(7, -42);
    ctx.lineTo(5, -36);
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 126, 154, 0.48)";
    ctx.beginPath();
    ctx.ellipse(-19, -10, 7, 4.2, 0, 0, Math.PI * 2);
    ctx.ellipse(19, -10, 7, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    const drawEye = (ex) => {
      ctx.fillStyle = agent.eyeColor;
      ctx.beginPath();
      ctx.arc(ex, -19, 6.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ex - 2.2, -21.2, 2.6, 0, Math.PI * 2);
      ctx.arc(ex + 2.2, -16.8, 1.2, 0, Math.PI * 2);
      ctx.fill();
    };
    drawEye(-12.5);
    drawEye(12.5);
    ctx.fillStyle = "#ff7b9c";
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
    drawAgentAccessory(ctx, agent);
    if (outfit) {
      drawOutfitHat(ctx, outfit);
    }
    ctx.restore();
  }
  function drawAgentAccessory(ctx, agent) {
    ctx.save();
    ctx.strokeStyle = "#3b2016";
    ctx.lineWidth = 2.5;
    switch (agent.accessory) {
      case "scarf":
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
      case "bandana":
        ctx.fillStyle = agent.accessoryColor;
        ctx.beginPath();
        ctx.roundRect(-30, -35, 60, 10, 4);
        ctx.fill();
        ctx.stroke();
        break;
      case "bow":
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
      case "glasses":
        ctx.strokeStyle = agent.accessoryColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-12, -19, 9, 0, Math.PI * 2);
        ctx.arc(12, -19, 9, 0, Math.PI * 2);
        ctx.moveTo(-3, -19);
        ctx.lineTo(3, -19);
        ctx.stroke();
        break;
      case "goggles":
        ctx.fillStyle = agent.accessoryColor;
        ctx.beginPath();
        ctx.roundRect(-26, -42, 52, 14, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#90e0ef";
        ctx.beginPath();
        ctx.arc(-11, -35, 6, 0, Math.PI * 2);
        ctx.arc(11, -35, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case "visor":
        ctx.fillStyle = agent.accessoryColor + "cc";
        ctx.beginPath();
        ctx.roundRect(-24, -25, 48, 12, 6);
        ctx.fill();
        ctx.stroke();
        break;
      case "monocle":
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
      case "star_pin":
        ctx.fillStyle = agent.accessoryColor;
        ctx.beginPath();
        ctx.arc(16, -38, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case "crown_mini":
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
      case "halo_mini":
        ctx.strokeStyle = agent.accessoryColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, -54, 18, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case "antenna":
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
      case "earrings":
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
  function drawOutfitHat(ctx, outfit) {
    if (outfit.hatStyle === "none") return;
    ctx.save();
    ctx.strokeStyle = "#3b2016";
    ctx.lineWidth = 3;
    switch (outfit.hatStyle) {
      case "crown":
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
      case "wizard":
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
      case "helmet":
        ctx.strokeStyle = outfit.trimColor;
        ctx.lineWidth = 4;
        ctx.fillStyle = "rgba(180, 240, 255, 0.25)";
        ctx.beginPath();
        ctx.arc(0, -18, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case "pirate":
        ctx.fillStyle = "#2b2d42";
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
      case "viking":
        ctx.fillStyle = "#adb5bd";
        ctx.beginPath();
        ctx.arc(0, -34, 28, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#f8f9fa";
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
      case "halo":
        ctx.strokeStyle = outfit.trimColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, -56, 22, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case "horns":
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
      case "chef":
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-12, -55, 12, 0, Math.PI * 2);
        ctx.arc(0, -60, 14, 0, Math.PI * 2);
        ctx.arc(12, -55, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(-18, -50, 36, 10);
        ctx.strokeRect(-18, -50, 36, 10);
        break;
      case "samurai":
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
      case "headphones":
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
      case "pharaoh":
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
      case "shark":
        ctx.fillStyle = outfit.suitColor;
        ctx.beginPath();
        ctx.moveTo(-8, -44);
        ctx.quadraticCurveTo(4, -68, 12, -44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case "bee":
        ctx.strokeStyle = "#2b2d42";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-10, -44);
        ctx.lineTo(-16, -60);
        ctx.moveTo(10, -44);
        ctx.lineTo(16, -60);
        ctx.stroke();
        ctx.fillStyle = "#ffd43b";
        ctx.beginPath();
        ctx.arc(-16, -61, 4.5, 0, Math.PI * 2);
        ctx.arc(16, -61, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case "dino":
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
      case "unicorn":
        ctx.fillStyle = "#ffd166";
        ctx.beginPath();
        ctx.moveTo(-6, -44);
        ctx.lineTo(0, -68);
        ctx.lineTo(6, -44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case "visor":
        ctx.fillStyle = outfit.trimColor + "cc";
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
  function resolvePlayerTexture(scene, agentId, outfitId, customImageUrl, onAsyncReady) {
    const agent = AGENTS[agentId] ?? AGENTS.classic_bunny;
    const outfit = OUTFITS[outfitId] ?? OUTFITS.classic;
    if (agent.isCustom && customImageUrl) {
      const customKey = "player_custom_tex";
      if (scene.textures.exists(customKey)) {
        scene.textures.remove(customKey);
      }
      const canvasTex = scene.textures.createCanvas(customKey, 160, 160);
      if (canvasTex) {
        const ctx = canvasTex.getContext();
        drawCatBunnyToContext(ctx, 160, 160, agent, outfit);
        canvasTex.refresh();
        const img = new Image();
        img.onload = () => {
          if (!scene.sys || !scene.sys.isActive()) return;
          if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
          const existing = scene.textures.get(customKey);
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
    if (agent.id === "classic_bunny" && outfit.textureKey && scene.textures.exists(outfit.textureKey)) {
      return { key: outfit.textureKey, scaleMult: 0.32 * outfit.scaleAdjust };
    }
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
      key: scene.textures.exists(compKey) ? compKey : "catbunny_classic",
      scaleMult: scene.textures.exists(compKey) ? 0.62 : 0.32
    };
  }
  function ensureBossTexture(scene, boss) {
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
      return { key: "boss_vacuum", scale: 0.36 };
    }
    const ctx = canvasTex.getContext();
    if (!ctx) {
      return { key: "boss_vacuum", scale: 0.36 };
    }
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2 + 12;
    const OUTLINE = "#4a281d";
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const glow = ctx.createRadialGradient(0, 0, 22, 0, 0, 88);
    glow.addColorStop(0, boss.accentColor + "55");
    glow.addColorStop(1, boss.accentColor + "00");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 88, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c4d2de";
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    for (const tx of [-28, 0, 28]) {
      ctx.beginPath();
      ctx.ellipse(tx, 42, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#9ef7ff";
      ctx.beginPath();
      ctx.ellipse(tx, 44, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c4d2de";
    }
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(dir * 66, 8);
      if (boss.bodyShape === "diamond" || boss.bodyShape === "dragon") {
        ctx.fillStyle = boss.secondaryColor;
        ctx.beginPath();
        ctx.ellipse(dir * 6, -10, 20, 13, dir * -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.32)";
        ctx.beginPath();
        ctx.ellipse(dir * 4, -14, 11, 5, dir * -0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#cfdbe6";
      ctx.beginPath();
      ctx.roundRect(-12, -8, 24, 16, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = boss.accentColor;
      ctx.beginPath();
      ctx.arc(dir * 12, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    if (boss.bodyShape === "crown" || boss.bodyShape === "dragon") {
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
    } else if (boss.bodyShape === "hex") {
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
    ctx.fillStyle = boss.primaryColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    if (boss.bodyShape === "saucer") {
      ctx.ellipse(0, -6, 62, 42, 0, 0, Math.PI * 2);
    } else if (boss.bodyShape === "mech") {
      ctx.roundRect(-56, -46, 112, 84, 34);
    } else if (boss.bodyShape === "hex") {
      ctx.roundRect(-55, -46, 110, 82, 38);
    } else {
      ctx.ellipse(0, -4, 58, 48, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    const domeShade = ctx.createRadialGradient(-18, -26, 8, 0, -4, 62);
    domeShade.addColorStop(0, "rgba(255, 255, 255, 0.42)");
    domeShade.addColorStop(0.55, "rgba(255, 255, 255, 0)");
    domeShade.addColorStop(1, "rgba(74, 40, 29, 0.28)");
    ctx.fillStyle = domeShade;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.46)";
    ctx.beginPath();
    ctx.ellipse(-26, -24, 15, 7, -0.52, 0, Math.PI * 2);
    ctx.fill();
    const ringGrad = ctx.createLinearGradient(0, 8, 0, 38);
    ringGrad.addColorStop(0, "#eef5fc");
    ringGrad.addColorStop(0.5, "#c4d4e3");
    ringGrad.addColorStop(1, "#8ea3b8");
    ctx.fillStyle = ringGrad;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 22, 64, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = boss.secondaryColor;
    for (const bx of [-42, -16, 16, 42]) {
      ctx.beginPath();
      ctx.arc(bx, 25, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#332938";
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(-36, -18, 72, 26, 13);
    ctx.fill();
    ctx.stroke();
    const drawBossEye = (dir) => {
      ctx.save();
      ctx.translate(dir * 16, -5);
      ctx.fillStyle = boss.eyeColor;
      ctx.beginPath();
      ctx.ellipse(0, 1, 10.5, 7.5, dir * -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-3, -2, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawBossEye(-1);
    drawBossEye(1);
    ctx.fillStyle = "#ffe052";
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, -49, 25, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ff6b4a";
    ctx.beginPath();
    ctx.ellipse(0, -51, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#fff39e";
    ctx.beginPath();
    ctx.ellipse(0, -52, 7.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    canvasTex.refresh();
    return { key, scale: 0.88 };
  }
  var previewCache = /* @__PURE__ */ new Map();
  function getAgentPreviewDataUrl(agent, customUrl) {
    if (agent.isCustom && customUrl) {
      return customUrl;
    }
    const cacheKey = `agent_${agent.id}`;
    const cached = previewCache.get(cacheKey);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    canvas.width = 96;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    drawCatBunnyToContext(ctx, 96, 96, agent, null);
    try {
      const url = canvas.toDataURL("image/png");
      previewCache.set(cacheKey, url);
      return url;
    } catch {
      return "";
    }
  }
  function getOutfitPreviewDataUrl(outfit) {
    if (outfit.imagePath) return outfit.imagePath;
    const cacheKey = `outfit_${outfit.id}`;
    const cached = previewCache.get(cacheKey);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    canvas.width = 96;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    drawCatBunnyToContext(ctx, 96, 96, AGENTS.classic_bunny, outfit);
    try {
      const url = canvas.toDataURL("image/png");
      previewCache.set(cacheKey, url);
      return url;
    } catch {
      return "";
    }
  }

  // src/shopUI.ts
  var ShopUIController = class {
    overlayEl = null;
    gridEl = null;
    coinsEl = null;
    levelPillEl = null;
    tabWeaponsEl = null;
    tabOutfitsEl = null;
    tabAgentsEl = null;
    tabBattlePassEl = null;
    closeBtnEl = null;
    customFileInput = null;
    activeTab = "weapons";
    callbacks = {};
    isOpenFlag = false;
    initialized = false;
    init() {
      if (this.initialized) return;
      this.initialized = true;
      this.overlayEl = document.getElementById("shop-overlay");
      this.gridEl = document.getElementById("shop-grid");
      this.coinsEl = document.getElementById("shop-coins-count");
      this.levelPillEl = document.getElementById("shop-level-pill");
      this.tabWeaponsEl = document.getElementById("tab-weapons");
      this.tabOutfitsEl = document.getElementById("tab-outfits");
      this.tabAgentsEl = document.getElementById("tab-agents");
      this.tabBattlePassEl = document.getElementById("tab-battlepass");
      this.closeBtnEl = document.getElementById("shop-close-btn");
      this.customFileInput = document.getElementById("custom-agent-file");
      this.tabWeaponsEl?.addEventListener("click", () => {
        audio.unlockAndStartBgm();
        this.activeTab = "weapons";
        this.render();
      });
      this.tabOutfitsEl?.addEventListener("click", () => {
        audio.unlockAndStartBgm();
        this.activeTab = "outfits";
        this.render();
      });
      this.tabAgentsEl?.addEventListener("click", () => {
        audio.unlockAndStartBgm();
        this.activeTab = "agents";
        this.render();
      });
      this.tabBattlePassEl?.addEventListener("click", () => {
        audio.unlockAndStartBgm();
        this.activeTab = "battlepass";
        this.render();
      });
      this.closeBtnEl?.addEventListener("click", () => {
        audio.unlockAndStartBgm();
        this.close();
      });
      this.customFileInput?.addEventListener("change", async () => {
        const file = this.customFileInput?.files?.[0];
        if (!file) return;
        const resized = await loadAndResizeCustomImage(file);
        if (this.customFileInput) this.customFileInput.value = "";
        if (resized) {
          setCustomAgentImage(resized);
          audio.play("sfx_buy", 0.55);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        }
      });
    }
    isOpen() {
      return this.isOpenFlag;
    }
    clearCallbacks() {
      this.callbacks = {};
    }
    open(callbacks = {}, initialTab) {
      this.init();
      this.callbacks = callbacks;
      if (initialTab) this.activeTab = initialTab;
      this.isOpenFlag = true;
      this.render();
      this.overlayEl?.classList.add("open");
    }
    close() {
      if (!this.isOpenFlag) return;
      this.isOpenFlag = false;
      this.overlayEl?.classList.remove("open");
      const cb = this.callbacks.onClose;
      this.callbacks = {};
      if (cb) cb();
    }
    render() {
      const save = getSave();
      if (this.coinsEl) {
        this.coinsEl.textContent = String(save.coins);
      }
      if (this.levelPillEl) {
        const req = getXpForLevel(save.level);
        this.levelPillEl.textContent = `\u0423\u0440\u043E\u0432\u0435\u043D\u044C ${save.level} \u2022 ${save.xp}/${req} XP \u2022 \u0420\u0435\u043A\u043E\u0440\u0434 \u044D\u0442\u0430\u0436\u0430: ${save.maxFloorReached}/40`;
      }
      this.tabWeaponsEl?.classList.toggle("active", this.activeTab === "weapons");
      this.tabOutfitsEl?.classList.toggle("active", this.activeTab === "outfits");
      this.tabAgentsEl?.classList.toggle("active", this.activeTab === "agents");
      this.tabBattlePassEl?.classList.toggle("active", this.activeTab === "battlepass");
      if (this.tabBattlePassEl) {
        const unclaimed = countUnclaimedBattlePassRewards();
        const existingBadge = this.tabBattlePassEl.querySelector(".tab-badge");
        if (unclaimed > 0) {
          if (existingBadge) {
            existingBadge.textContent = String(unclaimed);
          } else {
            const badge = document.createElement("span");
            badge.className = "tab-badge";
            badge.textContent = String(unclaimed);
            this.tabBattlePassEl.appendChild(badge);
          }
        } else if (existingBadge) {
          existingBadge.remove();
        }
      }
      if (!this.gridEl) return;
      this.gridEl.innerHTML = "";
      this.gridEl.classList.toggle("bp-mode", this.activeTab === "battlepass");
      if (this.activeTab === "weapons") {
        for (const id of WEAPON_ORDER) {
          this.gridEl.appendChild(this.buildWeaponCard(id));
        }
      } else if (this.activeTab === "outfits") {
        for (const id of OUTFIT_ORDER) {
          this.gridEl.appendChild(this.buildOutfitCard(id));
        }
      } else if (this.activeTab === "agents") {
        for (const id of AGENT_ORDER) {
          this.gridEl.appendChild(this.buildAgentCard(id));
        }
      } else {
        this.renderBattlePass(this.gridEl);
      }
    }
    buildWeaponCard(id) {
      const def = WEAPONS[id];
      const save = getSave();
      const owned = save.unlockedWeapons.includes(id);
      const equipped = save.equippedWeapon === id;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      const top = document.createElement("div");
      top.className = "shop-card-top";
      const iconBox = document.createElement("div");
      iconBox.className = "shop-icon-box";
      const badge = document.createElement("div");
      badge.className = "shop-weapon-badge";
      badge.style.background = def.badgeBg;
      badge.textContent = def.symbol;
      iconBox.appendChild(badge);
      const info = document.createElement("div");
      info.className = "shop-card-info";
      const headerRow = document.createElement("div");
      headerRow.className = "shop-card-header-row";
      const rarityTag = document.createElement("span");
      rarityTag.className = "rarity-tag";
      rarityTag.style.background = RARITY_COLORS[def.rarity];
      rarityTag.textContent = RARITY_LABELS[def.rarity];
      headerRow.appendChild(rarityTag);
      const nameEl = document.createElement("div");
      nameEl.className = "shop-card-name";
      nameEl.textContent = def.name;
      const descEl = document.createElement("div");
      descEl.className = "shop-card-desc";
      descEl.textContent = def.desc;
      info.appendChild(headerRow);
      info.appendChild(nameEl);
      info.appendChild(descEl);
      top.appendChild(iconBox);
      top.appendChild(info);
      card.appendChild(top);
      const statsEl = document.createElement("div");
      statsEl.className = "shop-card-stats";
      const rate = (1e3 / def.cooldownMs).toFixed(1);
      statsEl.textContent = `\u0423\u0440\u043E\u043D: ${def.damage} \u2022 \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u0440.: ${rate}/\u0441`;
      card.appendChild(statsEl);
      const btn = document.createElement("button");
      btn.type = "button";
      if (equipped) {
        btn.className = "shop-action-btn equipped";
        btn.textContent = "\u0412\u044B\u0431\u0440\u0430\u043D\u043E";
        btn.disabled = true;
      } else if (owned) {
        btn.className = "shop-action-btn equip";
        btn.textContent = "\u0412\u0437\u044F\u0442\u044C";
        btn.addEventListener("click", () => {
          save.equippedWeapon = id;
          persistSave();
          audio.play("sfx_coin", 0.4);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      } else if (def.bpOnly) {
        btn.className = "shop-action-btn bp-locked";
        btn.textContent = "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430";
        btn.addEventListener("click", () => {
          this.activeTab = "battlepass";
          this.render();
        });
      } else {
        btn.className = "shop-action-btn buy";
        btn.textContent = `\u041A\u0443\u043F\u0438\u0442\u044C \u2014 ${def.price} \u{1F955}`;
        btn.disabled = save.coins < def.price;
        btn.addEventListener("click", () => {
          if (save.coins < def.price) return;
          save.coins -= def.price;
          save.unlockedWeapons.push(id);
          save.equippedWeapon = id;
          persistSave();
          audio.play("sfx_buy", 0.55);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      }
      card.appendChild(btn);
      return card;
    }
    buildOutfitCard(id) {
      const def = OUTFITS[id];
      const save = getSave();
      const owned = save.unlockedOutfits.includes(id);
      const equipped = save.equippedOutfit === id;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      const top = document.createElement("div");
      top.className = "shop-card-top";
      const iconBox = document.createElement("div");
      iconBox.className = "shop-icon-box";
      const img = document.createElement("img");
      img.src = getOutfitPreviewDataUrl(def);
      img.alt = def.name;
      if (id === "bird") {
        img.style.objectFit = "cover";
        img.style.objectPosition = "center bottom";
      }
      iconBox.appendChild(img);
      const info = document.createElement("div");
      info.className = "shop-card-info";
      const headerRow = document.createElement("div");
      headerRow.className = "shop-card-header-row";
      const rarityTag = document.createElement("span");
      rarityTag.className = "rarity-tag";
      rarityTag.style.background = RARITY_COLORS[def.rarity];
      rarityTag.textContent = RARITY_LABELS[def.rarity];
      headerRow.appendChild(rarityTag);
      const nameEl = document.createElement("div");
      nameEl.className = "shop-card-name";
      nameEl.textContent = def.name;
      const descEl = document.createElement("div");
      descEl.className = "shop-card-desc";
      descEl.textContent = def.desc;
      info.appendChild(headerRow);
      info.appendChild(nameEl);
      info.appendChild(descEl);
      top.appendChild(iconBox);
      top.appendChild(info);
      card.appendChild(top);
      const btn = document.createElement("button");
      btn.type = "button";
      if (equipped) {
        btn.className = "shop-action-btn equipped";
        btn.textContent = "\u041D\u0430\u0434\u0435\u0442\u043E";
        btn.disabled = true;
      } else if (owned) {
        btn.className = "shop-action-btn equip";
        btn.textContent = "\u041D\u0430\u0434\u0435\u0442\u044C";
        btn.addEventListener("click", () => {
          save.equippedOutfit = id;
          persistSave();
          audio.play("sfx_coin", 0.4);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      } else if (def.bpOnly) {
        btn.className = "shop-action-btn bp-locked";
        btn.textContent = "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430";
        btn.addEventListener("click", () => {
          this.activeTab = "battlepass";
          this.render();
        });
      } else {
        btn.className = "shop-action-btn buy";
        btn.textContent = `\u041A\u0443\u043F\u0438\u0442\u044C \u2014 ${def.price} \u{1F955}`;
        btn.disabled = save.coins < def.price;
        btn.addEventListener("click", () => {
          if (save.coins < def.price) return;
          save.coins -= def.price;
          save.unlockedOutfits.push(id);
          save.equippedOutfit = id;
          persistSave();
          audio.play("sfx_buy", 0.55);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      }
      card.appendChild(btn);
      return card;
    }
    buildAgentCard(id) {
      const def = AGENTS[id];
      const save = getSave();
      const owned = save.unlockedAgents.includes(id);
      const equipped = save.equippedAgent === id;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}${def.isCustom ? " custom-card" : ""}`;
      const top = document.createElement("div");
      top.className = "shop-card-top";
      const iconBox = document.createElement("div");
      iconBox.className = "shop-icon-box";
      const img = document.createElement("img");
      img.src = getAgentPreviewDataUrl(def, save.customAgentImage);
      img.alt = def.name;
      iconBox.appendChild(img);
      const info = document.createElement("div");
      info.className = "shop-card-info";
      const headerRow = document.createElement("div");
      headerRow.className = "shop-card-header-row";
      const rarityTag = document.createElement("span");
      rarityTag.className = "rarity-tag";
      rarityTag.style.background = RARITY_COLORS[def.rarity];
      rarityTag.textContent = def.isCustom ? "\u0421\u0412\u041E\u0419 \u0421\u041A\u0418\u041D" : RARITY_LABELS[def.rarity];
      headerRow.appendChild(rarityTag);
      const nameEl = document.createElement("div");
      nameEl.className = "shop-card-name";
      nameEl.textContent = def.name;
      const descEl = document.createElement("div");
      descEl.className = "shop-card-desc";
      descEl.textContent = def.desc;
      info.appendChild(headerRow);
      info.appendChild(nameEl);
      info.appendChild(descEl);
      top.appendChild(iconBox);
      top.appendChild(info);
      card.appendChild(top);
      const btnRow = document.createElement("div");
      btnRow.className = "shop-btn-row";
      if (def.isCustom) {
        const uploadBtn = document.createElement("button");
        uploadBtn.type = "button";
        uploadBtn.className = "shop-action-btn upload";
        uploadBtn.textContent = save.customAgentImage ? "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u043E\u0442\u043E" : "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E";
        uploadBtn.addEventListener("click", () => {
          this.customFileInput?.click();
        });
        btnRow.appendChild(uploadBtn);
        const selectBtn = document.createElement("button");
        selectBtn.type = "button";
        if (equipped) {
          selectBtn.className = "shop-action-btn equipped";
          selectBtn.textContent = "\u0412\u044B\u0431\u0440\u0430\u043D";
          selectBtn.disabled = true;
        } else {
          selectBtn.className = "shop-action-btn equip";
          selectBtn.textContent = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C";
          selectBtn.addEventListener("click", () => {
            save.equippedAgent = id;
            persistSave();
            audio.play("sfx_coin", 0.4);
            this.callbacks.onEquipmentChanged?.();
            this.render();
          });
        }
        btnRow.appendChild(selectBtn);
        card.appendChild(btnRow);
        return card;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      if (equipped) {
        btn.className = "shop-action-btn equipped";
        btn.textContent = "\u0410\u043A\u0442\u0438\u0432\u0435\u043D";
        btn.disabled = true;
      } else if (owned) {
        btn.className = "shop-action-btn equip";
        btn.textContent = "\u0412\u044B\u0431\u0440\u0430\u0442\u044C";
        btn.addEventListener("click", () => {
          save.equippedAgent = id;
          persistSave();
          audio.play("sfx_coin", 0.4);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      } else if (def.bpOnly) {
        btn.className = "shop-action-btn bp-locked";
        btn.textContent = "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441\u0430";
        btn.addEventListener("click", () => {
          this.activeTab = "battlepass";
          this.render();
        });
      } else {
        btn.className = "shop-action-btn buy";
        btn.textContent = `\u041D\u0430\u043D\u044F\u0442\u044C \u2014 ${def.price} \u{1F955}`;
        btn.disabled = save.coins < def.price;
        btn.addEventListener("click", () => {
          if (save.coins < def.price) return;
          save.coins -= def.price;
          save.unlockedAgents.push(id);
          save.equippedAgent = id;
          persistSave();
          audio.play("sfx_buy", 0.55);
          this.callbacks.onEquipmentChanged?.();
          this.render();
        });
      }
      btnRow.appendChild(btn);
      card.appendChild(btnRow);
      return card;
    }
    renderBattlePass(container) {
      const save = getSave();
      const currentTier = getBattlePassTier(save.bpXp);
      const xpIntoTier = save.bpXp % BP_XP_PER_TIER;
      const pct = currentTier >= BP_MAX_TIER ? 100 : Math.min(100, Math.round(xpIntoTier / BP_XP_PER_TIER * 100));
      const summary = document.createElement("div");
      summary.className = "bp-summary";
      const progWrap = document.createElement("div");
      progWrap.className = "bp-progress-wrap";
      const title = document.createElement("div");
      title.className = "bp-progress-title";
      title.textContent = `\u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441: \u0423\u0440\u043E\u0432\u0435\u043D\u044C ${currentTier}/${BP_MAX_TIER} (${xpIntoTier}/${BP_XP_PER_TIER} XP)`;
      const barBg = document.createElement("div");
      barBg.className = "bp-bar-bg";
      const barFill = document.createElement("div");
      barFill.className = "bp-bar-fill";
      barFill.style.width = `${pct}%`;
      barBg.appendChild(barFill);
      progWrap.appendChild(title);
      progWrap.appendChild(barBg);
      const controls = document.createElement("div");
      controls.className = "bp-controls";
      const unclaimed = countUnclaimedBattlePassRewards();
      if (unclaimed > 0) {
        const claimAllBtn = document.createElement("button");
        claimAllBtn.type = "button";
        claimAllBtn.className = "shop-action-btn equip";
        claimAllBtn.style.width = "auto";
        claimAllBtn.textContent = `\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0451 (${unclaimed})`;
        claimAllBtn.addEventListener("click", () => {
          const claimed = claimAllAvailableBattlePass();
          if (claimed > 0) {
            audio.play("sfx_buy", 0.6);
            this.callbacks.onEquipmentChanged?.();
            this.render();
          }
        });
        controls.appendChild(claimAllBtn);
      }
      if (!save.bpPremium) {
        const premBtn = document.createElement("button");
        premBtn.type = "button";
        premBtn.className = "shop-action-btn buy";
        premBtn.style.width = "auto";
        premBtn.textContent = `\u041F\u0440\u0435\u043C\u0438\u0443\u043C \u2014 ${BP_PREMIUM_PRICE} \u{1F955}`;
        premBtn.disabled = save.coins < BP_PREMIUM_PRICE;
        premBtn.addEventListener("click", () => {
          if (buyBattlePassPremium()) {
            audio.play("sfx_buy", 0.65);
            this.callbacks.onEquipmentChanged?.();
            this.render();
          }
        });
        controls.appendChild(premBtn);
      } else {
        const activeTag = document.createElement("div");
        activeTag.className = "shop-action-btn equipped";
        activeTag.style.width = "auto";
        activeTag.textContent = "\u2605 \u041F\u0420\u0415\u041C\u0418\u0423\u041C \u0410\u041A\u0422\u0418\u0412\u0415\u041D";
        controls.appendChild(activeTag);
      }
      summary.appendChild(progWrap);
      summary.appendChild(controls);
      container.appendChild(summary);
      for (const tierDef of BATTLE_PASS_TIERS) {
        const unlocked = tierDef.tier <= currentTier;
        const row = document.createElement("div");
        row.className = `bp-tier-row${unlocked ? " unlocked" : ""}`;
        const num = document.createElement("div");
        num.className = "bp-tier-num";
        num.innerHTML = `<span style="font-size:10px;opacity:0.8">\u0423\u0420.</span><span>${tierDef.tier}</span>`;
        row.appendChild(num);
        row.appendChild(this.buildBpCell(tierDef.tier, "free", tierDef.free.label, unlocked, true));
        row.appendChild(
          this.buildBpCell(tierDef.tier, "premium", tierDef.premium.label, unlocked, save.bpPremium)
        );
        container.appendChild(row);
      }
    }
    buildBpCell(tier, track, label, tierUnlocked, trackUnlocked) {
      const save = getSave();
      const claimed = track === "free" ? save.bpClaimedFree.includes(tier) : save.bpClaimedPremium.includes(tier);
      const cell = document.createElement("div");
      cell.className = `bp-track-cell${track === "premium" ? " premium" : ""}`;
      const tag = document.createElement("div");
      tag.className = "bp-track-tag";
      tag.textContent = track === "free" ? "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E" : "\u2605 \u041F\u0440\u0435\u043C\u0438\u0443\u043C";
      const name = document.createElement("div");
      name.className = "bp-reward-label";
      name.textContent = label;
      const btn = document.createElement("button");
      btn.type = "button";
      if (claimed) {
        btn.className = "shop-action-btn equipped";
        btn.textContent = "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u043E \u2713";
        btn.disabled = true;
      } else if (tierUnlocked && trackUnlocked) {
        btn.className = "shop-action-btn buy";
        btn.textContent = "\u0417\u0430\u0431\u0440\u0430\u0442\u044C";
        btn.addEventListener("click", () => {
          if (claimBattlePassReward(tier, track)) {
            audio.play("sfx_buy", 0.55);
            this.callbacks.onEquipmentChanged?.();
            this.render();
          }
        });
      } else {
        btn.className = "shop-action-btn buy";
        btn.textContent = trackUnlocked ? `\u0423\u0440\u043E\u0432\u0435\u043D\u044C ${tier}` : "\u041D\u0443\u0436\u0435\u043D \u041F\u0440\u0435\u043C\u0438\u0443\u043C";
        btn.disabled = true;
      }
      cell.appendChild(tag);
      cell.appendChild(name);
      cell.appendChild(btn);
      return cell;
    }
  };
  var shopUI = new ShopUIController();

  // src/scenes/GameScene.ts
  var GameScene = class extends import_phaser3.default.Scene {
    // Background layers (screen-fixed)
    skyGfx;
    bgMeadow;
    bgClouds;
    bgCosmos;
    railLeft;
    railRight;
    // World container
    worldContainer;
    worldScale = 1;
    worldOffsetX = 0;
    // Player state
    playerSprite;
    playerShieldGfx;
    lightningGfx;
    playerBaseScale = 0.32;
    playerX = WORLD_WIDTH / 2;
    playerY = 0;
    playerVx = 0;
    playerVy = 0;
    playerSquashX = 1;
    playerSquashY = 1;
    invulnTimer = 0;
    fireCooldown = 0;
    spinTimer = 0;
    shieldReady = false;
    shieldTimer = 0;
    lightningFlashTimer = 0;
    // Camera & climb state
    cameraY = 0;
    startY = 0;
    highestY = 0;
    altitudeMeters = 0;
    lastXpAltitude = 0;
    runCoins = 0;
    runXp = 0;
    lives = MAX_LIVES;
    maxLives = MAX_LIVES;
    hardcore = false;
    currentFloor = FLOORS[0];
    currentBiome = "meadow";
    bossEncounterIndex = 0;
    nextBossAltitude = FIRST_BOSS_ALTITUDE;
    highestSpawnedY = 0;
    lastShopSpawnAltitude = 0;
    ambientTimer = 0;
    // Entities
    platforms = [];
    coins = [];
    enemies = [];
    projectiles = [];
    bossProjectiles = [];
    bossShockwaves = [];
    boss = null;
    // Input state
    keys;
    pointerDown = false;
    pointerTargetX = null;
    // HUD elements (screen-space)
    hudAltText;
    hudFloorText;
    hudHardcoreBadge;
    hudCoinsText;
    hudLivesText;
    hudWeaponText;
    muteBtn;
    muteLabel;
    // Boss HUD
    bossHudContainer;
    bossNameText;
    bossHpFill;
    bannerText;
    // Game Over overlay
    gameOverContainer = null;
    // Lifecycle flags
    screenState = "playing";
    paused = false;
    destroyed = false;
    elapsedSec = 0;
    shakeTimer = 0;
    shakeIntensity = 0;
    constructor() {
      super("GameScene");
    }
    getAgentPerks() {
      const save = getSave();
      return (AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny).perks;
    }
    init() {
      this.destroyed = false;
      this.platforms = [];
      this.coins = [];
      this.enemies = [];
      this.projectiles = [];
      this.bossProjectiles = [];
      this.bossShockwaves = [];
      this.boss = null;
      this.gameOverContainer = null;
      const save = getSave();
      const perks = this.getAgentPerks();
      this.hardcore = save.hardcoreMode;
      this.maxLives = this.hardcore ? HARDCORE_BASE_LIVES : MAX_LIVES + (perks.extraLives ?? 0);
      this.lives = this.maxLives;
      this.playerX = WORLD_WIDTH / 2;
      this.playerY = -60;
      this.playerVx = 0;
      this.playerVy = JUMP_VELOCITY * (1 + (perks.jumpMult ?? 0));
      this.playerSquashX = 1;
      this.playerSquashY = 1;
      this.invulnTimer = 0;
      this.fireCooldown = 0;
      this.spinTimer = 0;
      this.shieldReady = !this.hardcore && Boolean(perks.shieldIntervalSec);
      this.shieldTimer = 0;
      this.lightningFlashTimer = 0;
      this.startY = -60;
      this.highestY = -60;
      this.cameraY = -360;
      this.altitudeMeters = 0;
      this.lastXpAltitude = 0;
      this.runCoins = 0;
      this.runXp = 0;
      this.currentFloor = FLOORS[0];
      this.currentBiome = "meadow";
      this.bossEncounterIndex = 0;
      this.nextBossAltitude = FIRST_BOSS_ALTITUDE;
      this.highestSpawnedY = 0;
      this.lastShopSpawnAltitude = 0;
      this.ambientTimer = 0;
      this.screenState = "playing";
      this.paused = false;
      this.elapsedSec = 0;
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
      this.pointerDown = false;
      this.pointerTargetX = null;
    }
    create() {
      audio.attach(this);
      audio.unlockAndStartBgm();
      const w = this.scale.width;
      const h = this.scale.height;
      this.skyGfx = this.add.graphics().setDepth(0);
      this.bgMeadow = this.add.image(w / 2, h / 2, "bg_meadow").setDepth(1).setAlpha(0.75);
      this.bgClouds = this.add.image(w / 2, h / 2, "bg_clouds").setDepth(2).setAlpha(0);
      this.bgCosmos = this.add.image(w / 2, h / 2, "bg_cosmos").setDepth(3).setAlpha(0);
      this.railLeft = this.add.rectangle(0, h / 2, 4, h, 16777215, 0.25).setDepth(4);
      this.railRight = this.add.rectangle(w, h / 2, 4, h, 16777215, 0.25).setDepth(4);
      this.worldContainer = this.add.container(0, 0).setDepth(5);
      this.lightningGfx = this.add.graphics().setDepth(22);
      this.playerShieldGfx = this.add.graphics().setDepth(21);
      this.worldContainer.add([this.playerShieldGfx, this.lightningGfx]);
      this.playerSprite = this.add.image(this.playerX, this.playerY, "catbunny_classic").setOrigin(0.5, 1).setDepth(20);
      this.worldContainer.add(this.playerSprite);
      this.spawnPlatform(WORLD_WIDTH / 2, 20, "normal");
      this.highestSpawnedY = 20;
      for (let i = 0; i < 16; i++) {
        this.spawnNextPlatformRow();
      }
      this.createHud();
      this.redrawFloorSky(w, h);
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          left: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.LEFT),
          right: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.RIGHT),
          a: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.A),
          d: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.D),
          up: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.UP),
          w: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.W),
          space: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.SPACE)
        };
      }
      this.input.on("pointerdown", (ptr) => {
        audio.unlockAndStartBgm();
        if (this.screenState !== "playing" || this.paused) return;
        if (ptr.x > this.scale.width - 70 && ptr.y < 70) return;
        this.pointerDown = true;
        this.pointerTargetX = (ptr.x - this.worldOffsetX) / this.worldScale;
        this.tryShoot();
      });
      this.input.on("pointermove", (ptr) => {
        if (!this.pointerDown || this.screenState !== "playing" || this.paused) return;
        this.pointerTargetX = (ptr.x - this.worldOffsetX) / this.worldScale;
      });
      this.input.on("pointerup", () => {
        this.pointerDown = false;
        this.pointerTargetX = null;
      });
      this.layout(w, h);
      const onResize = (gameSize) => {
        if (!this.destroyed) {
          this.layout(gameSize.width, gameSize.height);
        }
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.destroyed = true;
        this.scale.off("resize", onResize);
        shopUI.clearCallbacks();
      });
    }
    redrawFloorSky(w, h) {
      if (!this.skyGfx || !this.skyGfx.active) return;
      this.skyGfx.clear();
      this.skyGfx.fillGradientStyle(
        this.currentFloor.skyTop,
        this.currentFloor.skyTop,
        this.currentFloor.skyBottom,
        this.currentFloor.skyBottom,
        1
      );
      this.skyGfx.fillRect(0, 0, w, h);
    }
    createHud() {
      const w = this.scale.width;
      this.hudAltText = this.add.text(16, 12, "0 \u043C", {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        color: "#fffef7",
        stroke: "#542a16",
        strokeThickness: 6
      }).setDepth(40);
      this.hudFloorText = this.add.text(16, 42, `\u042D\u0442\u0430\u0436 1/${TOTAL_FLOORS}: ${FLOORS[0].name}`, {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#fff9e6",
        backgroundColor: "rgba(84, 42, 22, 0.84)",
        padding: { x: 9, y: 3 }
      }).setDepth(40);
      this.hudHardcoreBadge = this.add.text(16, 68, "\u{1F480} \u0425\u0410\u0420\u0414\u041A\u041E\u0420 1.6\xD7", {
        fontFamily: FONT_DISPLAY,
        fontSize: "12px",
        color: "#fff3b0",
        backgroundColor: "rgba(217, 68, 60, 0.92)",
        padding: { x: 9, y: 2 }
      }).setDepth(40).setVisible(this.hardcore);
      this.muteBtn = this.add.container(w - 30, 32).setDepth(45);
      const muteBg = this.add.circle(0, 0, 20, 5515798, 0.88).setStrokeStyle(3, 16769146);
      this.muteLabel = this.add.text(0, 0, audio.isMuted() ? "\u{1F507}" : "\u{1F50A}", { fontSize: "18px" }).setOrigin(0.5);
      this.muteBtn.add([muteBg, this.muteLabel]);
      muteBg.setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        audio.unlockAndStartBgm();
        const muted = audio.toggleMute();
        if (this.muteLabel && this.muteLabel.active) {
          this.muteLabel.setText(muted ? "\u{1F507}" : "\u{1F50A}");
        }
      });
      this.hudCoinsText = this.add.text(w - 64, 14, "\u{1F955} 0", {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#ffe88a",
        stroke: "#542a16",
        strokeThickness: 5
      }).setOrigin(1, 0).setDepth(40);
      this.hudLivesText = this.add.text(w - 64, 42, "", {
        fontSize: "16px"
      }).setOrigin(1, 0).setDepth(40);
      this.hudWeaponText = this.add.text(16, this.scale.height - 38, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "14px",
        color: "#fffdf8",
        backgroundColor: "rgba(84, 42, 22, 0.86)",
        padding: { x: 11, y: 5 }
      }).setDepth(40);
      this.bossHudContainer = this.add.container(w / 2, 74).setDepth(42).setVisible(false);
      const barFrame = this.add.graphics();
      barFrame.fillStyle(5515798, 0.94);
      barFrame.fillRoundedRect(-128, 3, 256, 22, 11);
      barFrame.lineStyle(3, 16769146, 1);
      barFrame.strokeRoundedRect(-128, 3, 256, 22, 11);
      this.bossHpFill = this.add.rectangle(-121, 14, 242, 12, 16739164).setOrigin(0, 0.5);
      this.bossNameText = this.add.text(0, -10, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "14px",
        color: "#fff5b8",
        stroke: "#542a16",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.bossHudContainer.add([barFrame, this.bossHpFill, this.bossNameText]);
      this.bannerText = this.add.text(w / 2, this.scale.height * 0.42, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        align: "center",
        color: "#fff8c4",
        stroke: "#5a2818",
        strokeThickness: 7
      }).setOrigin(0.5).setDepth(44).setAlpha(0);
      this.updateLivesHud();
      this.refreshHudEquipment();
    }
    refreshHudEquipment() {
      if (this.destroyed) return;
      const save = getSave();
      const weapon = WEAPONS[save.equippedWeapon] ?? WEAPONS.fluffy;
      const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;
      const resolved = resolvePlayerTexture(
        this,
        save.equippedAgent,
        save.equippedOutfit,
        save.customAgentImage,
        (readyKey) => {
          if (!this.destroyed && this.playerSprite?.active && this.textures.exists(readyKey)) {
            this.playerSprite.setTexture(readyKey);
          }
        }
      );
      this.playerBaseScale = resolved.scaleMult;
      if (this.playerSprite && this.playerSprite.active && this.textures.exists(resolved.key)) {
        this.playerSprite.setTexture(resolved.key);
      }
      if (this.hudWeaponText && this.hudWeaponText.active) {
        this.hudWeaponText.setText(`\u0423\u0440.${save.level} \u2022 ${agent.name} \u2022 ${weapon.name}`);
      }
      if (this.hudCoinsText && this.hudCoinsText.active) {
        this.hudCoinsText.setText(`\u{1F955} ${save.coins}`);
      }
    }
    layout(w, h) {
      this.redrawFloorSky(w, h);
      const bgScale = Math.max(w / 1024, h / 2048);
      this.bgMeadow.setPosition(w / 2, h / 2).setScale(bgScale);
      this.bgClouds.setPosition(w / 2, h / 2).setScale(bgScale);
      this.bgCosmos.setPosition(w / 2, h / 2).setScale(bgScale);
      const maxPlayWidth = Math.min(w, Math.max(460, h * 0.72));
      this.worldScale = maxPlayWidth / WORLD_WIDTH;
      this.worldOffsetX = (w - WORLD_WIDTH * this.worldScale) / 2;
      this.worldContainer.setScale(this.worldScale);
      this.syncWorldPosition();
      const hasMargins = this.worldOffsetX > 8;
      this.railLeft.setVisible(hasMargins).setPosition(this.worldOffsetX, h / 2).setSize(4, h);
      this.railRight.setVisible(hasMargins).setPosition(w - this.worldOffsetX, h / 2).setSize(4, h);
      this.hudAltText.setPosition(16, 12);
      this.hudFloorText.setPosition(16, 42);
      this.hudHardcoreBadge.setPosition(16, 68);
      this.muteBtn.setPosition(w - 30, 32);
      this.hudCoinsText.setPosition(w - 64, 14);
      this.hudLivesText.setPosition(w - 64, 42);
      this.hudWeaponText.setPosition(16, h - 40);
      this.bossHudContainer.setPosition(w / 2, w < 640 ? 96 : 34);
      this.bannerText.setPosition(w / 2, h * 0.42);
      if (this.gameOverContainer && this.gameOverContainer.active) {
        this.gameOverContainer.setPosition(w / 2, h / 2);
      }
    }
    getLogicalViewHeight() {
      return this.scale.height / this.worldScale;
    }
    syncWorldPosition() {
      let shakeX = 0;
      let shakeY = 0;
      if (this.shakeTimer > 0) {
        shakeX = (Math.random() - 0.5) * this.shakeIntensity;
        shakeY = (Math.random() - 0.5) * this.shakeIntensity;
      }
      this.worldContainer.setPosition(
        this.worldOffsetX + shakeX,
        -this.cameraY * this.worldScale + shakeY
      );
    }
    stepSimulation(dt) {
      if (this.screenState !== "playing" || this.paused) return;
      this.elapsedSec += dt;
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
      if (this.spinTimer > 0) this.spinTimer = Math.max(0, this.spinTimer - dt);
      if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      if (this.lightningFlashTimer > 0) {
        this.lightningFlashTimer = Math.max(0, this.lightningFlashTimer - dt);
        if (this.lightningFlashTimer <= 0 && this.lightningGfx.active) {
          this.lightningGfx.clear();
        }
      }
      const perks = this.getAgentPerks();
      if (perks.shieldIntervalSec && !this.shieldReady) {
        const interval = perks.shieldIntervalSec * (this.hardcore ? 2 : 1);
        this.shieldTimer += dt;
        if (this.shieldTimer >= interval) {
          this.shieldReady = true;
          this.shieldTimer = 0;
          this.spawnFloatingText(this.playerX, this.playerY - 70, "\u{1F6E1}\uFE0F \u0429\u0418\u0422 \u0413\u041E\u0422\u041E\u0412!", "#70f8ff");
        }
      }
      this.handleInput(dt);
      this.updatePlayerPhysics(dt);
      this.updatePlatforms(dt);
      this.updateCoins(dt);
      this.updateEnemies(dt);
      this.updateProjectiles(dt);
      this.updateBoss(dt);
      this.updateCameraAndGeneration();
      this.updateFloorAndBiome(dt);
      this.updatePlayerVisuals(dt);
      this.syncWorldPosition();
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.stepSimulation(dt);
    }
    handleInput(dt) {
      let moveDir = 0;
      if (this.keys) {
        if (this.keys.left.isDown || this.keys.a.isDown) moveDir -= 1;
        if (this.keys.right.isDown || this.keys.d.isDown) moveDir += 1;
        if (this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown) {
          this.tryShoot();
        }
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        const ax = pad.axes[0] ?? 0;
        if (Math.abs(ax) > 0.2) moveDir = import_phaser3.default.Math.Clamp(ax, -1, 1);
        if (pad.buttons[14]?.pressed) moveDir = -1;
        if (pad.buttons[15]?.pressed) moveDir = 1;
        if (pad.buttons[0]?.pressed || pad.buttons[7]?.pressed) {
          this.tryShoot();
        }
        break;
      }
      if (this.pointerDown && this.pointerTargetX !== null && moveDir === 0) {
        const diff = this.pointerTargetX - this.playerX;
        if (Math.abs(diff) > 10) {
          moveDir = import_phaser3.default.Math.Clamp(diff / 70, -1, 1);
        }
      }
      const speedBonus = 1 + (this.getAgentPerks().speedMult ?? 0);
      const maxSpd = MAX_MOVE_SPEED * speedBonus;
      if (moveDir !== 0) {
        this.playerVx += moveDir * MOVE_ACCEL * speedBonus * dt;
        this.playerVx = import_phaser3.default.Math.Clamp(this.playerVx, -maxSpd, maxSpd);
      } else {
        this.playerVx *= Math.pow(MOVE_DRAG, dt * 60);
        if (Math.abs(this.playerVx) < 4) this.playerVx = 0;
      }
    }
    updatePlayerPhysics(dt) {
      const prevY = this.playerY;
      const grav = GRAVITY * (this.hardcore ? 1.06 : 1);
      this.playerVy += grav * dt;
      this.playerX += this.playerVx * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerX < -16) this.playerX = WORLD_WIDTH + 16;
      if (this.playerX > WORLD_WIDTH + 16) this.playerX = -16;
      if (this.playerVy > 0) {
        for (const plat of this.platforms) {
          if (plat.broken) continue;
          const halfW = plat.width * 0.5 + (this.hardcore ? 12 : 16);
          const platTop = plat.y - 12;
          if (Math.abs(this.playerX - plat.x) <= halfW && prevY <= platTop + 14 && this.playerY >= platTop - 4) {
            this.playerY = platTop;
            this.onLandOnPlatform(plat);
            break;
          }
        }
      }
      if (this.playerY < this.highestY) {
        this.highestY = this.playerY;
        this.altitudeMeters = Math.max(
          this.altitudeMeters,
          Math.floor((this.startY - this.highestY) / PIXELS_PER_METER)
        );
        if (this.hudAltText && this.hudAltText.active) {
          this.hudAltText.setText(`${this.altitudeMeters} \u043C`);
        }
        if (this.altitudeMeters - this.lastXpAltitude >= 50) {
          const chunks = Math.floor((this.altitudeMeters - this.lastXpAltitude) / 50);
          this.lastXpAltitude += chunks * 50;
          this.awardXp(chunks * 4);
        }
      }
      if (!this.boss && this.altitudeMeters >= this.nextBossAltitude) {
        this.spawnBoss();
      }
      const viewH = this.getLogicalViewHeight();
      if (this.playerY > this.cameraY + viewH + 90) {
        this.triggerGameOver();
      }
    }
    onLandOnPlatform(plat) {
      const jumpBonus = 1 + (this.getAgentPerks().jumpMult ?? 0);
      if (plat.kind === "breakable") {
        plat.broken = true;
        audio.play("sfx_break", 0.45);
        this.spawnBurst(plat.x, plat.y, 13208651, 8, "fx_wood");
        plat.sprite.destroy();
        this.playerVy = JUMP_VELOCITY * 0.86 * jumpBonus;
        this.triggerSquash(1.22, 0.8);
        return;
      }
      if (plat.kind === "spring") {
        this.playerVy = SPRING_VELOCITY * jumpBonus;
        this.spinTimer = 0.55;
        audio.play("sfx_spring", 0.5);
        this.triggerSquash(0.75, 1.38);
        this.spawnBurst(plat.x, plat.y - 16, 16769126, 14, "fx_star");
        if (plat.springSprite && plat.springSprite.active) {
          this.tweens.add({
            targets: plat.springSprite,
            scaleY: 0.34,
            duration: 110,
            yoyo: true,
            ease: "Back.easeOut"
          });
        }
        return;
      }
      if (plat.kind === "shop" && !plat.shopUsed) {
        plat.shopUsed = true;
        this.playerVy = SPRING_VELOCITY * 0.78 * jumpBonus;
        this.triggerSquash(1.25, 0.78);
        audio.play("sfx_coin", 0.5);
        this.openMidAirShop();
        return;
      }
      this.playerVy = JUMP_VELOCITY * jumpBonus;
      audio.play("sfx_jump", 0.38, import_phaser3.default.Math.Between(-60, 60));
      this.triggerSquash(1.26, 0.76);
      this.spawnBurst(this.playerX, this.playerY, 16777215, 5, "fx_puff");
    }
    triggerSquash(sx, sy) {
      this.playerSquashX = sx;
      this.playerSquashY = sy;
    }
    updatePlayerVisuals(dt) {
      if (!this.playerSprite || !this.playerSprite.active) return;
      this.playerSquashX = import_phaser3.default.Math.Linear(this.playerSquashX, 1, Math.min(1, dt * 12));
      this.playerSquashY = import_phaser3.default.Math.Linear(this.playerSquashY, 1, Math.min(1, dt * 12));
      const velStretch = import_phaser3.default.Math.Clamp(-this.playerVy / 2400, -0.1, 0.14);
      const sx = this.playerBaseScale * (this.playerSquashX - velStretch * 0.5);
      const sy = this.playerBaseScale * (this.playerSquashY + velStretch);
      this.playerSprite.setPosition(this.playerX, this.playerY);
      this.playerSprite.setScale(sx, sy);
      if (this.playerVx < -25) this.playerSprite.setFlipX(true);
      else if (this.playerVx > 25) this.playerSprite.setFlipX(false);
      if (this.spinTimer > 0) {
        this.playerSprite.rotation += dt * 14;
      } else {
        const targetRot = import_phaser3.default.Math.Clamp(this.playerVx / 1600, -0.22, 0.22);
        this.playerSprite.rotation = import_phaser3.default.Math.Linear(
          this.playerSprite.rotation,
          targetRot,
          Math.min(1, dt * 14)
        );
      }
      if (this.invulnTimer > 0) {
        this.playerSprite.setAlpha(Math.sin(this.elapsedSec * 28) > 0 ? 1 : 0.35);
      } else {
        this.playerSprite.setAlpha(1);
      }
      if (this.playerShieldGfx && this.playerShieldGfx.active) {
        this.playerShieldGfx.clear();
        if (this.shieldReady) {
          const pulse = 0.55 + Math.sin(this.elapsedSec * 6) * 0.2;
          this.playerShieldGfx.lineStyle(3, 7403775, pulse);
          this.playerShieldGfx.fillStyle(7403775, 0.14);
          this.playerShieldGfx.fillCircle(this.playerX, this.playerY - 36, 42);
          this.playerShieldGfx.strokeCircle(this.playerX, this.playerY - 36, 42);
        }
      }
    }
    // ==================== 28 WEAPONS SYSTEM ====================
    tryShoot() {
      if (this.fireCooldown > 0 || this.screenState !== "playing" || this.paused) return;
      const weaponId = getSave().equippedWeapon;
      const def = WEAPONS[weaponId] ?? WEAPONS.fluffy;
      const perks = this.getAgentPerks();
      const rateMult = Math.max(0.45, 1 - (perks.fireRateMult ?? 0));
      this.fireCooldown = def.cooldownMs / 1e3 * rateMult;
      const isCrit = Math.random() < (perks.critChance ?? 0);
      const dmg = isCrit ? def.damage * 2 : def.damage;
      const spd = def.projectileSpeed;
      const muzzleX = this.playerX;
      const muzzleY = this.playerY - 62;
      const tex = this.textures.exists(def.texture) ? def.texture : "fx_star";
      const pierce = Boolean(def.piercing);
      const splash = def.splashRadius ?? 0;
      const slow = def.slowFactor ?? 0;
      if (def.pattern === "laser" || def.pattern === "dual_laser" || def.pattern === "lightning") {
        audio.play("sfx_laser", 0.32, import_phaser3.default.Math.Between(-60, 60));
      } else {
        audio.play("sfx_shoot", 0.38, import_phaser3.default.Math.Between(-50, 120));
      }
      switch (def.pattern) {
        case "single":
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.85, {
            piercing: pierce,
            splashRadius: splash,
            slowFactor: slow
          });
          break;
        case "double":
          this.createProjectile(muzzleX - 14, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.78, { piercing: pierce });
          this.createProjectile(muzzleX + 14, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.78, { piercing: pierce });
          break;
        case "triple":
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.8, { piercing: pierce });
          this.createProjectile(muzzleX - 10, muzzleY + 4, -220, -spd * 0.94, dmg, def.colorInt, tex, 0.72, { piercing: pierce });
          this.createProjectile(muzzleX + 10, muzzleY + 4, 220, -spd * 0.94, dmg, def.colorInt, tex, 0.72, { piercing: pierce });
          break;
        case "spread5":
          for (let k = -2; k <= 2; k++) {
            const ang = -Math.PI / 2 + k * 0.16;
            this.createProjectile(
              muzzleX,
              muzzleY,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              dmg,
              def.colorInt,
              tex,
              0.72,
              { piercing: pierce, slowFactor: slow }
            );
          }
          break;
        case "spread7":
          for (let k = -3; k <= 3; k++) {
            const ang = -Math.PI / 2 + k * 0.13;
            this.createProjectile(
              muzzleX,
              muzzleY,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              dmg,
              def.colorInt,
              tex,
              0.74,
              { piercing: pierce, slowFactor: slow }
            );
          }
          break;
        case "laser":
          this.createProjectile(muzzleX, muzzleY - 8, 0, -spd, dmg, def.colorInt, tex, 1.05, { piercing: true });
          break;
        case "dual_laser":
          this.createProjectile(muzzleX - 15, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 0.96, { piercing: true });
          this.createProjectile(muzzleX + 15, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 0.96, { piercing: true });
          break;
        case "homing":
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.92, {
            homing: true,
            piercing: pierce
          });
          break;
        case "homing_swarm":
          for (let k = -1; k <= 1; k++) {
            this.createProjectile(muzzleX + k * 16, muzzleY, k * 190, -spd * 0.85, dmg, def.colorInt, tex, 0.82, {
              homing: true,
              piercing: pierce
            });
          }
          break;
        case "boomerang":
          if (def.id === "shuriken_storm") {
            for (let k = -1; k <= 1; k++) {
              this.createProjectile(muzzleX + k * 14, muzzleY, k * 170, -spd, dmg, def.colorInt, tex, 0.88, {
                piercing: true,
                boomerang: true
              });
            }
          } else {
            this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.96, {
              piercing: true,
              boomerang: true
            });
          }
          break;
        case "lightning":
          this.createProjectile(muzzleX, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 1, {
            piercing: pierce,
            lightning: true
          });
          break;
        case "ice":
          this.createProjectile(muzzleX - 10, muzzleY, -60, -spd, dmg, def.colorInt, tex, 0.86, { slowFactor: slow || 0.45 });
          this.createProjectile(muzzleX + 10, muzzleY, 60, -spd, dmg, def.colorInt, tex, 0.86, { slowFactor: slow || 0.45 });
          break;
        case "rocket":
          this.createProjectile(muzzleX, muzzleY - 4, 0, -spd, dmg, def.colorInt, tex, 1.05, {
            splashRadius: splash || 100
          });
          break;
        case "wave":
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.82, {
            piercing: true,
            waveAmp: 46,
            wavePhase: 0
          });
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.82, {
            piercing: true,
            waveAmp: 46,
            wavePhase: Math.PI
          });
          break;
        case "orbit":
          for (let k = 0; k < 4; k++) {
            const ang = -Math.PI / 2 + (k - 1.5) * 0.22;
            this.createProjectile(
              muzzleX,
              muzzleY,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              dmg,
              def.colorInt,
              tex,
              0.85,
              { piercing: true, waveAmp: 24, wavePhase: k * 1.5 }
            );
          }
          break;
      }
      if (isCrit) {
        this.spawnFloatingText(muzzleX, muzzleY - 14, "\u041A\u0420\u0418\u0422!", "#ffdf4d");
      }
      this.spawnBurst(muzzleX, muzzleY, def.colorInt, 4, "fx_puff");
      this.triggerSquash(1.1, 0.92);
    }
    createProjectile(x, y, vx, vy, damage, color, texture, scale, opts = {}) {
      const sprite = this.add.image(x, y, texture).setScale(scale).setTint(color).setDepth(18);
      this.worldContainer.add(sprite);
      const maxLife = opts.boomerang ? 1.85 : 1.55;
      this.projectiles.push({
        sprite,
        x,
        y,
        vx,
        vy,
        damage,
        homing: Boolean(opts.homing),
        piercing: Boolean(opts.piercing),
        boomerang: Boolean(opts.boomerang),
        wavePhase: opts.wavePhase ?? 0,
        waveAmp: opts.waveAmp ?? 0,
        waveOriginX: x,
        splashRadius: opts.splashRadius ?? 0,
        slowFactor: opts.slowFactor ?? 0,
        lightning: Boolean(opts.lightning),
        color,
        life: maxLife,
        maxLife,
        hitIds: /* @__PURE__ */ new Set()
      });
    }
    updateProjectiles(dt) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.life -= dt;
        if (p.homing) {
          let bestTarget = null;
          let bestDist = 460;
          if (this.boss) {
            const d = Math.hypot(this.boss.x - p.x, this.boss.y - p.y);
            if (d < bestDist) {
              bestDist = d;
              bestTarget = { x: this.boss.x, y: this.boss.y };
            }
          }
          for (const e of this.enemies) {
            const d = Math.hypot(e.x - p.x, e.y - p.y);
            if (d < bestDist) {
              bestDist = d;
              bestTarget = { x: e.x, y: e.y };
            }
          }
          if (bestTarget) {
            const desiredAngle = Math.atan2(bestTarget.y - p.y, bestTarget.x - p.x);
            const speed = 920;
            p.vx = import_phaser3.default.Math.Linear(p.vx, Math.cos(desiredAngle) * speed, Math.min(1, dt * 11));
            p.vy = import_phaser3.default.Math.Linear(p.vy, Math.sin(desiredAngle) * speed, Math.min(1, dt * 11));
          }
          p.sprite.rotation += dt * 10;
        } else if (p.boomerang) {
          p.vy += 1550 * dt;
          p.sprite.rotation += dt * 18;
          if (p.vy > 0 && p.hitIds.size > 0 && p.life < p.maxLife * 0.55) {
            p.hitIds.clear();
          }
        }
        if (p.waveAmp > 0) {
          p.wavePhase += dt * 18;
          p.waveOriginX += p.vx * dt;
          p.x = p.waveOriginX + Math.sin(p.wavePhase) * p.waveAmp;
          p.y += p.vy * dt;
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        p.sprite.setPosition(p.x, p.y);
        let remove = p.life <= 0 || p.y < this.cameraY - 140 || p.y > this.cameraY + this.getLogicalViewHeight() + 120;
        if (!remove) {
          for (let j = this.enemies.length - 1; j >= 0; j--) {
            const e = this.enemies[j];
            if (p.hitIds.has(e)) continue;
            if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + 16) {
              p.hitIds.add(e);
              this.hitEnemyWithProjectile(e, j, p);
              if (!p.piercing) {
                remove = true;
                break;
              }
            }
          }
        }
        if (!remove && this.boss && !p.hitIds.has(this.boss)) {
          const b = this.boss;
          let blockedByShield = false;
          if (b.shieldOrbs > 0) {
            for (let s = 0; s < b.shieldOrbs; s++) {
              const ang = b.shieldAngle + Math.PI * 2 * s / b.shieldOrbs;
              const sx = b.x + Math.cos(ang) * 86;
              const sy = b.y + Math.sin(ang) * 72;
              if (Math.hypot(p.x - sx, p.y - sy) < 22) {
                b.shieldOrbs = Math.max(0, b.shieldOrbs - 1);
                this.spawnBurst(sx, sy, 7403775, 8, "fx_star");
                audio.play("sfx_hit", 0.35, 200);
                blockedByShield = true;
                remove = true;
                break;
              }
            }
          }
          if (!blockedByShield && Math.hypot(p.x - b.x, p.y - b.y) <= 78) {
            p.hitIds.add(b);
            if (p.slowFactor > 0) b.slowTimer = Math.max(b.slowTimer, 2.2);
            this.damageBoss(p.damage, false);
            if (p.splashRadius > 0) this.triggerSplashDamage(p.x, p.y, p.splashRadius, p.damage, p.color);
            this.spawnBurst(p.x, p.y, p.color, 8, "fx_star");
            if (!p.piercing) remove = true;
          }
        }
        if (remove) {
          p.sprite.destroy();
          this.projectiles.splice(i, 1);
        }
      }
    }
    hitEnemyWithProjectile(e, index, p) {
      e.hp -= p.damage;
      if (p.slowFactor > 0) e.slowTimer = Math.max(e.slowTimer, 2.5);
      this.spawnBurst(p.x, p.y, p.color, 6, "fx_star");
      if (p.splashRadius > 0) {
        this.triggerSplashDamage(p.x, p.y, p.splashRadius, Math.ceil(p.damage * 0.7), p.color, e);
      }
      if (p.lightning) {
        this.triggerChainLightning(e.x, e.y, p.damage, p.color, e);
      }
      if (e.hp <= 0) {
        this.defeatEnemy(index);
      } else {
        audio.play("sfx_hit", 0.35);
        e.sprite.setTint(16777215).setTintMode(import_phaser3.default.TintModes.FILL);
        this.time.delayedCall(80, () => {
          if (this.sys?.isActive() && e.sprite && e.sprite.active) {
            e.sprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
          }
        });
      }
    }
    triggerSplashDamage(x, y, radius, damage, color, skipEnemy) {
      this.spawnBurst(x, y, color, 14, "fx_puff");
      this.triggerShake(0.14, 4);
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const other = this.enemies[j];
        if (other === skipEnemy) continue;
        if (Math.hypot(other.x - x, other.y - y) <= radius) {
          other.hp -= damage;
          if (other.hp <= 0) this.defeatEnemy(j);
        }
      }
    }
    triggerChainLightning(x, y, damage, color, skipEnemy) {
      if (!this.lightningGfx || !this.lightningGfx.active) return;
      this.lightningGfx.lineStyle(3, color, 0.95);
      let jumps = 0;
      for (let j = this.enemies.length - 1; j >= 0 && jumps < 2; j--) {
        const other = this.enemies[j];
        if (other === skipEnemy) continue;
        if (Math.hypot(other.x - x, other.y - y) <= 190) {
          this.lightningGfx.lineBetween(x, y, other.x, other.y);
          this.lightningFlashTimer = 0.12;
          other.hp -= Math.max(1, Math.ceil(damage * 0.75));
          if (other.hp <= 0) this.defeatEnemy(j);
          jumps++;
        }
      }
    }
    // ==================== PLATFORMS, COINS, ENEMIES ====================
    updatePlatforms(dt) {
      const viewH = this.getLogicalViewHeight();
      for (let i = this.platforms.length - 1; i >= 0; i--) {
        const plat = this.platforms[i];
        if (!plat.broken && plat.kind === "moving") {
          plat.x += plat.vx * dt;
          if (plat.x < 64) {
            plat.x = 64;
            plat.vx = Math.abs(plat.vx);
          } else if (plat.x > WORLD_WIDTH - 64) {
            plat.x = WORLD_WIDTH - 64;
            plat.vx = -Math.abs(plat.vx);
          }
          plat.sprite.setPosition(plat.x, plat.y);
        }
        if (plat.y > this.cameraY + viewH + 140) {
          plat.sprite.destroy();
          plat.springSprite?.destroy();
          this.platforms.splice(i, 1);
        }
      }
    }
    updateCoins(dt) {
      const viewH = this.getLogicalViewHeight();
      const magnetRange = 90 + (this.getAgentPerks().magnetBonus ?? 0);
      for (let i = this.coins.length - 1; i >= 0; i--) {
        const c = this.coins[i];
        c.phase += dt * 4;
        c.y = c.baseY + Math.sin(c.phase) * 6;
        const dx = this.playerX - c.x;
        const dy = this.playerY - 36 - c.y;
        const dist = Math.hypot(dx, dy);
        if (dist < magnetRange && dist > 1) {
          c.x += dx / dist * 320 * dt;
          c.baseY += dy / dist * 320 * dt;
        }
        c.sprite.setPosition(c.x, c.y);
        if (dist < 38) {
          this.collectCoin(c);
          c.sprite.destroy();
          this.coins.splice(i, 1);
          continue;
        }
        if (c.y > this.cameraY + viewH + 120) {
          c.sprite.destroy();
          this.coins.splice(i, 1);
        }
      }
    }
    getCoinRewardMultiplier() {
      const hcMult = this.hardcore ? HARDCORE_REWARD_MULT : 1;
      const agentMult = 1 + (this.getAgentPerks().coinMult ?? 0);
      return hcMult * agentMult;
    }
    awardCoins(baseAmount, x, y) {
      const amount = Math.max(1, Math.round(baseAmount * this.getCoinRewardMultiplier()));
      this.runCoins += amount;
      addBankCoins(amount);
      if (this.hudCoinsText && this.hudCoinsText.active) {
        this.hudCoinsText.setText(`\u{1F955} ${getSave().coins}`);
      }
      if (x !== void 0 && y !== void 0) {
        this.spawnFloatingText(x, y, `+${amount} \u{1F955}`, "#ffe57f");
      }
      return amount;
    }
    awardXp(baseXp) {
      const amount = Math.max(1, Math.round(baseXp * (this.hardcore ? HARDCORE_REWARD_MULT : 1)));
      this.runXp += amount;
      const res = addPlayerXp(amount);
      if (res.leveledUp) {
        audio.play("sfx_buy", 0.6);
        this.showBanner(`\u0423\u0420\u041E\u0412\u0415\u041D\u042C \u041F\u041E\u0412\u042B\u0428\u0415\u041D!
\u0423\u0440. ${res.newLevel} (+${res.levelBonusCoins} \u{1F955})`);
        this.refreshHudEquipment();
      }
    }
    collectCoin(c) {
      this.awardCoins(1, c.x, c.y - 12);
      this.awardXp(1);
      audio.play("sfx_coin", 0.35, import_phaser3.default.Math.Between(-40, 80));
      this.spawnBurst(c.x, c.y, 16769126, 6, "fx_star");
    }
    updateEnemies(dt) {
      const viewH = this.getLogicalViewHeight();
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
        const speedScale = e.slowTimer > 0 ? 0.45 : 1;
        e.phase += dt * 3.8 * speedScale;
        if (e.trackPlayer && Math.abs(e.y - this.playerY) < 300) {
          const trackPull = (this.hardcore ? 110 : 72) * speedScale;
          const dir = Math.sign(this.playerX - e.x);
          e.vx = import_phaser3.default.Math.Linear(e.vx, dir * trackPull, Math.min(1, dt * 2.4));
        }
        e.x += e.vx * dt * speedScale;
        if (e.x < 44) {
          e.x = 44;
          e.vx = Math.abs(e.vx);
        } else if (e.x > WORLD_WIDTH - 44) {
          e.x = WORLD_WIDTH - 44;
          e.vx = -Math.abs(e.vx);
        }
        e.y = e.baseY + Math.sin(e.phase) * 12;
        e.sprite.setPosition(e.x, e.y);
        if (e.canShoot && e.y > this.cameraY + 20 && e.y < this.cameraY + viewH - 60) {
          e.shootTimer -= dt * speedScale;
          if (e.shootTimer <= 0) {
            e.shootTimer = this.hardcore ? 1.85 : 2.55;
            const ang = Math.atan2(this.playerY - 30 - e.y, this.playerX - e.x);
            const spd = this.hardcore ? 310 : 235;
            this.spawnBossProj(
              e.x,
              e.y + 12,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              16755021,
              false,
              "fx_orb",
              10
            );
            audio.play("sfx_shoot", 0.22, -160);
          }
        }
        const dx = this.playerX - e.x;
        const dy = this.playerY - 32 - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist < e.radius + 24) {
          if (this.playerVy > 0 && this.playerY - 12 < e.y + 8) {
            this.playerVy = STOMP_VELOCITY * (1 + (this.getAgentPerks().jumpMult ?? 0));
            this.triggerSquash(1.3, 0.72);
            this.defeatEnemy(i);
            continue;
          } else if (this.invulnTimer <= 0) {
            this.damagePlayer();
          }
        }
        if (e.y > this.cameraY + viewH + 140) {
          e.sprite.destroy();
          this.enemies.splice(i, 1);
        }
      }
    }
    defeatEnemy(index) {
      const e = this.enemies[index];
      audio.play("sfx_hit", 0.5);
      this.spawnBurst(e.x, e.y, 16765255, 12, "fx_star");
      this.spawnBurst(e.x, e.y, 16777215, 8, "fx_puff");
      this.awardCoins(1, e.x, e.y - 16);
      this.awardXp(8);
      e.sprite.destroy();
      this.enemies.splice(index, 1);
    }
    // ==================== 28 UNIQUE BOSSES ENGINE ====================
    spawnBoss(explicitIndex) {
      if (this.boss) return;
      const idx = explicitIndex !== void 0 ? Math.max(0, explicitIndex) : this.bossEncounterIndex;
      const def = getBossForEncounter(idx);
      const loopCount = Math.floor(idx / 28);
      const hcHpMult = this.hardcore ? 1.55 : 1;
      const maxHp = Math.round((def.baseHp + loopCount * 140) * hcHpMult);
      const spawnY = this.cameraY - 140;
      const targetY = this.cameraY + 135;
      const tex = ensureBossTexture(this, def);
      const sprite = this.add.image(WORLD_WIDTH / 2, spawnY, tex.key).setScale(tex.scale).setDepth(16);
      const fxGfx = this.add.graphics().setDepth(15);
      this.worldContainer.add([fxGfx, sprite]);
      const hcSpd = this.hardcore ? 1.38 : 1;
      this.boss = {
        def,
        sprite,
        fxGfx,
        x: WORLD_WIDTH / 2,
        y: spawnY,
        targetY,
        vx: def.speed * hcSpd,
        hp: maxHp,
        maxHp,
        encounterIndex: idx,
        state: "enter",
        activePattern: def.primaryPattern,
        useSecondaryNext: false,
        stateTimer: 1.15,
        orbTimer: 0.95,
        dashTargetX: WORLD_WIDTH / 2,
        dashTargetY: targetY,
        dashBurstDone: false,
        laserSweepOffset: 0,
        enraged: false,
        shieldAngle: 0,
        shieldOrbs: def.primaryPattern === "shield" ? this.hardcore ? 5 : 4 : 0,
        stompCooldown: 0,
        hurtFlash: 0,
        slowTimer: 0
      };
      this.ensureBossArenaPlatforms();
      this.bossHudContainer.setVisible(true);
      const mkSuffix = loopCount > 0 ? ` \u041C\u041A-${loopCount + 1}` : "";
      if (this.bossNameText && this.bossNameText.active) {
        this.bossNameText.setText(`#${def.index} ${def.name}${mkSuffix}`);
      }
      this.updateBossHpBar();
      this.showBanner(`\u0411\u041E\u0421\u0421 #${def.index}/28!
${def.name}
${def.subtitle}`);
      audio.play("sfx_boss_laser", 0.45);
      this.triggerShake(0.35, 7);
    }
    ensureBossArenaPlatforms() {
      const viewH = this.getLogicalViewHeight();
      const rows = [this.cameraY + viewH * 0.5, this.cameraY + viewH * 0.72, this.cameraY + viewH * 0.88];
      for (let r = 0; r < rows.length; r++) {
        const ry = rows[r];
        const hasNear = this.platforms.some((p) => !p.broken && Math.abs(p.y - ry) < 70);
        if (!hasNear) {
          const kind = this.hardcore && r === 0 ? "moving" : "normal";
          this.spawnPlatform(import_phaser3.default.Math.Between(95, 205), ry, kind);
          this.spawnPlatform(import_phaser3.default.Math.Between(295, WORLD_WIDTH - 95), ry + 18, "normal");
        }
      }
    }
    updateBoss(dt) {
      const viewH = this.getLogicalViewHeight();
      for (let i = this.bossProjectiles.length - 1; i >= 0; i--) {
        const bp = this.bossProjectiles[i];
        bp.life -= dt;
        if (bp.homing) {
          const ang = Math.atan2(this.playerY - 32 - bp.y, this.playerX - bp.x);
          const spd = this.hardcore ? 315 : 255;
          bp.vx = import_phaser3.default.Math.Linear(bp.vx, Math.cos(ang) * spd, Math.min(1, dt * 4.2));
          bp.vy = import_phaser3.default.Math.Linear(bp.vy, Math.sin(ang) * spd, Math.min(1, dt * 4.2));
        }
        bp.x += bp.vx * dt;
        bp.y += bp.vy * dt;
        bp.sprite.setPosition(bp.x, bp.y);
        if (this.invulnTimer <= 0 && Math.hypot(bp.x - this.playerX, bp.y - (this.playerY - 32)) < bp.radius + 14) {
          this.damagePlayer();
          bp.sprite.destroy();
          this.bossProjectiles.splice(i, 1);
          continue;
        }
        if (bp.life <= 0 || bp.y > this.cameraY + viewH + 90 || bp.x < -50 || bp.x > WORLD_WIDTH + 50) {
          bp.sprite.destroy();
          this.bossProjectiles.splice(i, 1);
        }
      }
      const b = this.boss;
      if (!b) return;
      if (!b.enraged && b.hp <= b.maxHp * 0.4) {
        b.enraged = true;
        b.vx *= 1.25;
        this.spawnFloatingText(b.x, b.y - 68, "\u042F\u0420\u041E\u0421\u0422\u042C!", "#ff7066");
        this.spawnBurst(b.x, b.y, 16739164, 16, "fx_star");
        this.triggerShake(0.3, 7);
      }
      b.fxGfx.clear();
      if (b.stompCooldown > 0) b.stompCooldown = Math.max(0, b.stompCooldown - dt);
      if (b.slowTimer > 0) b.slowTimer = Math.max(0, b.slowTimer - dt);
      if (b.hurtFlash > 0) {
        b.hurtFlash -= dt;
        if (b.hurtFlash <= 0 && b.sprite.active) {
          if (b.enraged) {
            b.sprite.setTint(16761528).setTintMode(import_phaser3.default.TintModes.MULTIPLY);
          } else {
            b.sprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
          }
        }
      }
      for (let i = this.bossShockwaves.length - 1; i >= 0; i--) {
        const sw = this.bossShockwaves[i];
        sw.radius += sw.speed * dt;
        const alpha = import_phaser3.default.Math.Clamp(1 - sw.radius / sw.maxRadius, 0, 1);
        b.fxGfx.lineStyle(7, sw.color, alpha);
        b.fxGfx.strokeCircle(sw.x, sw.y, sw.radius);
        const d = Math.hypot(this.playerX - sw.x, this.playerY - 32 - sw.y);
        if (!sw.hitPlayer && this.invulnTimer <= 0 && Math.abs(d - sw.radius) < 19) {
          sw.hitPlayer = true;
          this.damagePlayer();
        }
        if (sw.radius >= sw.maxRadius) {
          this.bossShockwaves.splice(i, 1);
        }
      }
      if (b.shieldOrbs > 0) {
        b.shieldAngle += dt * (b.enraged ? 3.5 : 2.8);
        for (let s = 0; s < b.shieldOrbs; s++) {
          const ang = b.shieldAngle + Math.PI * 2 * s / b.shieldOrbs;
          const sx = b.x + Math.cos(ang) * 86;
          const sy = b.y + Math.sin(ang) * 72;
          b.fxGfx.fillStyle(7403775, 0.85);
          b.fxGfx.fillCircle(sx, sy, 13);
          b.fxGfx.lineStyle(2.5, 16777215, 1);
          b.fxGfx.strokeCircle(sx, sy, 13);
        }
      }
      const slowScale = b.slowTimer > 0 ? 0.58 : 1;
      const rageRate = b.enraged ? 1.28 : 1;
      const hcRate = (this.hardcore ? 1.32 : 1) * rageRate;
      b.targetY = this.cameraY + 135;
      b.stateTimer -= dt * hcRate;
      if (b.state === "enter") {
        b.y = import_phaser3.default.Math.Linear(b.y, b.targetY, Math.min(1, dt * 4.5));
        if (b.stateTimer <= 0) {
          b.state = "patrol";
          b.stateTimer = this.hardcore ? 1.15 : 1.5;
        }
      } else if (b.state === "patrol") {
        b.y = import_phaser3.default.Math.Linear(b.y, b.targetY + Math.sin(this.elapsedSec * 3.4) * 16, Math.min(1, dt * 6));
        b.x += b.vx * dt * slowScale;
        if (b.x < 86) {
          b.x = 86;
          b.vx = Math.abs(b.vx);
        } else if (b.x > WORLD_WIDTH - 86) {
          b.x = WORLD_WIDTH - 86;
          b.vx = -Math.abs(b.vx);
        }
        b.orbTimer -= dt * hcRate;
        if (b.orbTimer <= 0) {
          b.orbTimer = this.hardcore ? 0.72 : 0.96;
          this.fireBossOrb(b.x - 48, b.y + 20, b.def.weaponColor, false);
          this.fireBossOrb(b.x + 48, b.y + 20, b.def.weaponColor, false);
          if (b.enraged) {
            this.fireBossOrb(b.x, b.y + 26, 16769126, false);
          }
        }
        if (b.stateTimer <= 0) {
          b.activePattern = b.useSecondaryNext ? b.def.secondaryPattern : b.def.primaryPattern;
          b.useSecondaryNext = !b.useSecondaryNext;
          b.state = "telegraph";
          b.stateTimer = this.hardcore ? 0.56 : 0.74;
          b.dashTargetX = import_phaser3.default.Math.Clamp(this.playerX, 75, WORLD_WIDTH - 75);
          b.dashTargetY = b.targetY + (this.hardcore ? 160 : 135);
          b.dashBurstDone = false;
          b.laserSweepOffset = 0;
          audio.play("sfx_boss_laser", 0.35);
        }
      } else if (b.state === "telegraph") {
        b.y = b.targetY + Math.sin(this.elapsedSec * 28) * 3;
        const pulse = 0.38 + 0.48 * Math.abs(Math.sin(this.elapsedSec * 20));
        if (b.activePattern === "laser") {
          b.fxGfx.lineStyle(6, b.def.weaponColor, pulse);
          b.fxGfx.lineBetween(b.x - 50, b.y + 24, b.x - 50, this.cameraY + viewH + 40);
          b.fxGfx.lineBetween(b.x + 50, b.y + 24, b.x + 50, this.cameraY + viewH + 40);
        } else if (b.activePattern === "dash") {
          b.fxGfx.lineStyle(5, 16765286, pulse);
          b.fxGfx.lineBetween(b.x, b.y, b.dashTargetX, b.dashTargetY);
          b.fxGfx.strokeCircle(b.dashTargetX, b.dashTargetY, 34);
        } else {
          b.fxGfx.lineStyle(5, b.def.weaponColor, pulse);
          b.fxGfx.strokeCircle(b.x, b.y, 72 + pulse * 14);
        }
        if (b.stateTimer <= 0) {
          b.state = "attack";
          b.stateTimer = b.activePattern === "laser" || b.activePattern === "dash" ? 0.92 : 0.42;
          this.executeBossInstantAttack(b);
        }
      } else if (b.state === "attack") {
        if (b.activePattern === "laser") {
          const sweepSpd = (this.hardcore ? 115 : 75) * slowScale * rageRate;
          b.x += Math.sign(this.playerX - b.x) * sweepSpd * dt;
          b.x = import_phaser3.default.Math.Clamp(b.x, 86, WORLD_WIDTH - 86);
          const beamTop = b.y + 24;
          const beamBot = this.cameraY + viewH + 40;
          const leftX = b.x - 50;
          const rightX = b.x + 50;
          b.fxGfx.fillStyle(b.def.weaponColor, 0.46);
          b.fxGfx.fillRect(leftX - 18, beamTop, 36, beamBot - beamTop);
          b.fxGfx.fillRect(rightX - 18, beamTop, 36, beamBot - beamTop);
          b.fxGfx.fillStyle(16774584, 0.96);
          b.fxGfx.fillRect(leftX - 7, beamTop, 14, beamBot - beamTop);
          b.fxGfx.fillRect(rightX - 7, beamTop, 14, beamBot - beamTop);
          if (this.invulnTimer <= 0 && this.playerY > beamTop) {
            if (Math.abs(this.playerX - leftX) < 26 || Math.abs(this.playerX - rightX) < 26) {
              this.damagePlayer();
            }
          }
        } else if (b.activePattern === "dash") {
          b.x = import_phaser3.default.Math.Linear(b.x, b.dashTargetX, Math.min(1, dt * 10 * slowScale));
          b.y = import_phaser3.default.Math.Linear(b.y, b.dashTargetY, Math.min(1, dt * 10 * slowScale));
          if (!b.dashBurstDone && Math.hypot(b.x - b.dashTargetX, b.y - b.dashTargetY) < 26) {
            b.dashBurstDone = true;
            const burstCount = this.hardcore ? 6 : 4;
            for (let k = 0; k < burstCount; k++) {
              const ang = Math.PI * 2 * k / burstCount;
              this.spawnBossProj(b.x, b.y, Math.cos(ang) * 235, Math.sin(ang) * 235, b.def.weaponColor, false, "fx_orb", 11);
            }
          }
        }
        if (b.stateTimer <= 0) {
          b.state = "patrol";
          b.stateTimer = this.hardcore ? 1.05 : 1.45;
        }
      }
      b.sprite.setPosition(b.x, b.y);
      const dx = this.playerX - b.x;
      const dy = this.playerY - 26 - b.y;
      if (Math.abs(dx) < 76 && Math.abs(dy) < 64) {
        if (this.playerVy > 0 && this.playerY < b.y + 8 && b.stompCooldown <= 0) {
          b.stompCooldown = 0.35;
          this.playerVy = BOSS_STOMP_VELOCITY * (1 + (this.getAgentPerks().jumpMult ?? 0));
          this.triggerSquash(1.35, 0.7);
          this.damageBoss(5, true);
        } else if (this.invulnTimer <= 0 && b.stompCooldown <= 0 && this.playerY >= b.y + 8) {
          this.damagePlayer();
        }
      }
    }
    executeBossInstantAttack(b) {
      const spdMult = (this.hardcore ? 1.32 : 1.08) * (b.enraged ? 1.15 : 1);
      switch (b.activePattern) {
        case "spread": {
          const count = this.hardcore ? 9 : 7;
          for (let k = 0; k < count; k++) {
            const ang = Math.PI * 0.16 + Math.PI * 0.68 * k / (count - 1);
            this.spawnBossProj(b.x, b.y + 24, Math.cos(ang) * 275 * spdMult, Math.sin(ang) * 275 * spdMult, b.def.weaponColor, false, "fx_orb", 12);
          }
          this.triggerShake(0.2, 4);
          break;
        }
        case "homing": {
          const hCount = this.hardcore ? 4 : 3;
          for (let k = 0; k < hCount; k++) {
            const off = (k - (hCount - 1) / 2) * 38;
            this.spawnBossProj(b.x + off, b.y + 18, off * 2.4, 155 * spdMult, b.def.weaponColor, true, "fx_orb", 13);
          }
          break;
        }
        case "minions": {
          const cap = this.hardcore ? 6 : 5;
          if (this.enemies.length < cap) {
            this.spawnEnemy(import_phaser3.default.Math.Clamp(b.x - 85, 55, WORLD_WIDTH - 55), b.y + 80, "drone");
            this.spawnEnemy(import_phaser3.default.Math.Clamp(b.x + 85, 55, WORLD_WIDTH - 55), b.y + 80, "cloud");
            if (this.hardcore || b.enraged) {
              this.spawnEnemy(WORLD_WIDTH / 2, b.y + 105, "drone");
            }
          }
          break;
        }
        case "shield": {
          b.shieldOrbs = this.hardcore ? 6 : 4;
          this.spawnBurst(b.x, b.y, 7403775, 12, "fx_star");
          break;
        }
        case "meteor": {
          const meteors = this.hardcore ? 8 : 6;
          for (let m = 0; m < meteors; m++) {
            const mx = import_phaser3.default.Math.Between(48, WORLD_WIDTH - 48);
            this.spawnBossProj(mx, this.cameraY - 30 - m * 42, 0, (325 + m * 22) * spdMult, 16743168, false, "fx_meteor", 15);
          }
          this.triggerShake(0.25, 5);
          break;
        }
        case "shockwave": {
          const rings = this.hardcore ? 3 : 2;
          for (let r = 0; r < rings; r++) {
            this.time.delayedCall(r * 240, () => {
              if (!this.destroyed && this.boss) {
                this.bossShockwaves.push({
                  x: this.boss.x,
                  y: this.boss.y,
                  radius: 34,
                  maxRadius: 360,
                  speed: 280 * spdMult,
                  color: b.def.weaponColor,
                  hitPlayer: false
                });
              }
            });
          }
          this.triggerShake(0.24, 6);
          break;
        }
        case "laser":
        case "dash":
          this.triggerShake(0.22, 5);
          break;
      }
    }
    fireBossOrb(x, y, color, homing) {
      const angle = Math.atan2(this.playerY - 30 - y, this.playerX - x);
      const speed = this.hardcore ? 375 : 305;
      this.spawnBossProj(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, color, homing, "fx_orb", 12);
    }
    spawnBossProj(x, y, vx, vy, tint, homing, texture, radius) {
      const tex = this.textures.exists(texture) ? texture : "fx_orb";
      const sprite = this.add.image(x, y, tex).setScale(0.78).setTint(tint).setDepth(17);
      this.worldContainer.add(sprite);
      this.bossProjectiles.push({ sprite, x, y, vx, vy, homing, life: 4, radius });
    }
    damageBoss(amount, isStomp) {
      const b = this.boss;
      if (!b) return;
      b.hp = Math.max(0, b.hp - amount);
      b.hurtFlash = 0.12;
      b.sprite.setTint(16777215).setTintMode(import_phaser3.default.TintModes.FILL);
      this.updateBossHpBar();
      audio.play("sfx_boss_hit", isStomp ? 0.6 : 0.4);
      if (isStomp) {
        this.triggerShake(0.26, 9);
        this.spawnBurst(b.x, b.y - 45, 16769126, 16, "fx_star");
        this.spawnFloatingText(b.x, b.y - 68, `\u0411\u0423\u041C! -${amount}`, "#ffdf4d");
      }
      if (b.hp <= 0) {
        this.defeatBoss();
      }
    }
    updateBossHpBar() {
      if (!this.boss || !this.bossHpFill || !this.bossHpFill.active) return;
      const ratio = import_phaser3.default.Math.Clamp(this.boss.hp / this.boss.maxHp, 0, 1);
      this.bossHpFill.width = Math.max(0, 242 * ratio);
    }
    defeatBoss() {
      const b = this.boss;
      if (!b) return;
      const bx = b.x;
      const by = b.y;
      const def = b.def;
      b.fxGfx.destroy();
      b.sprite.destroy();
      this.boss = null;
      this.bossShockwaves = [];
      this.bossHudContainer.setVisible(false);
      for (const bp of this.bossProjectiles) bp.sprite.destroy();
      this.bossProjectiles = [];
      this.triggerShake(0.5, 12);
      audio.play("sfx_buy", 0.65);
      this.spawnBurst(bx, by, 16769126, 28, "fx_star");
      this.spawnBurst(bx, by, 16743074, 20, "fx_puff");
      const gainedCoins = this.awardCoins(def.rewardCoins);
      this.awardXp(def.rewardXp);
      incrementBossesDefeated();
      if (!this.hardcore) {
        this.lives = Math.min(this.maxLives, this.lives + 1);
        this.updateLivesHud();
      }
      const jumpBonus = 1 + (this.getAgentPerks().jumpMult ?? 0);
      this.playerVy = SPRING_VELOCITY * 1.15 * jumpBonus;
      this.invulnTimer = 2;
      this.spinTimer = 0.7;
      this.bossEncounterIndex += 1;
      this.nextBossAltitude += BOSS_INTERVAL_METERS;
      this.showBanner(`\u0411\u041E\u0421\u0421 #${def.index} \u041F\u041E\u0412\u0415\u0420\u0416\u0415\u041D!
+${gainedCoins} \u{1F955} \u2022 +${def.rewardXp} XP`);
    }
    damagePlayer() {
      if (this.shieldReady) {
        this.shieldReady = false;
        this.shieldTimer = 0;
        this.invulnTimer = this.hardcore ? 0.7 : 1;
        audio.play("sfx_spring", 0.45, 250);
        this.spawnBurst(this.playerX, this.playerY - 34, 7403775, 14, "fx_star");
        this.spawnFloatingText(this.playerX, this.playerY - 62, "\u{1F6E1}\uFE0F \u0411\u041B\u041E\u041A!", "#70f8ff");
        return;
      }
      this.lives -= 1;
      this.invulnTimer = this.hardcore ? 0.7 : 1.1;
      this.updateLivesHud();
      audio.play("sfx_hit", 0.55, -200);
      this.triggerShake(0.26, 8);
      this.spawnBurst(this.playerX, this.playerY - 30, 16733296, 12, "fx_puff");
      if (this.lives <= 0) {
        this.triggerGameOver();
      } else {
        this.playerVy = Math.min(this.playerVy, JUMP_VELOCITY * 0.65);
      }
    }
    updateLivesHud() {
      if (!this.hudLivesText || !this.hudLivesText.active) return;
      const full = Math.max(0, this.lives);
      const empty = Math.max(0, this.maxLives - full);
      this.hudLivesText.setText("\u2764\uFE0F".repeat(full) + "\u{1F90D}".repeat(empty));
    }
    // ==================== CAMERA, GENERATION & 40 FLOORS ====================
    updateCameraAndGeneration() {
      const viewH = this.getLogicalViewHeight();
      const desiredCamY = this.playerY - viewH * 0.44;
      if (desiredCamY < this.cameraY) {
        if (this.boss) {
          const capY = this.boss.targetY - 155;
          this.cameraY = Math.max(capY, desiredCamY);
        } else {
          this.cameraY = desiredCamY;
        }
      }
      while (this.highestSpawnedY > this.cameraY - 320) {
        this.spawnNextPlatformRow();
      }
    }
    spawnNextPlatformRow() {
      const rowAltitude = Math.max(0, Math.floor((this.startY - this.highestSpawnedY) / PIXELS_PER_METER));
      const difficulty = import_phaser3.default.Math.Clamp(rowAltitude / 9500 + (this.currentFloor.floor - 1) / 26, 0, 1);
      const minGap = Math.floor(76 + difficulty * 26 + (this.hardcore ? 12 : 0));
      const maxGap = Math.min(176, Math.floor(118 + difficulty * 46 + (this.hardcore ? 18 : 0)));
      const gap = import_phaser3.default.Math.Between(minGap, Math.max(minGap + 8, maxGap));
      const y = this.highestSpawnedY - gap;
      this.highestSpawnedY = y;
      const x = import_phaser3.default.Math.Between(64, WORLD_WIDTH - 64);
      if (!this.boss && rowAltitude >= 900 && rowAltitude - this.lastShopSpawnAltitude >= 1300 && Math.abs(rowAltitude - this.nextBossAltitude) > 220) {
        this.lastShopSpawnAltitude = rowAltitude;
        this.spawnPlatform(WORLD_WIDTH / 2, y, "shop");
        return;
      }
      const roll = Math.random();
      let kind = "normal";
      const springChance = this.hardcore ? 0.035 : 0.06;
      const movingThreshold = springChance + 0.2 + difficulty * 0.28 + (this.hardcore ? 0.12 : 0);
      const breakableThreshold = movingThreshold + 0.18 + difficulty * 0.22 + (this.hardcore ? 0.12 : 0);
      if (roll < springChance) {
        kind = "spring";
      } else if (roll < movingThreshold) {
        kind = "moving";
      } else if (roll < breakableThreshold) {
        kind = "breakable";
      }
      this.spawnPlatform(x, y, kind);
      if (kind === "breakable") {
        const backupChance = this.hardcore ? 0 : Math.max(0.18, 0.52 - difficulty * 0.36);
        if (Math.random() < backupChance) {
          const backupX = x < WORLD_WIDTH / 2 ? import_phaser3.default.Math.Between(WORLD_WIDTH / 2 + 45, WORLD_WIDTH - 64) : import_phaser3.default.Math.Between(64, WORLD_WIDTH / 2 - 45);
          this.spawnPlatform(backupX, y - import_phaser3.default.Math.Between(-14, 18), "normal");
        }
      }
      if (Math.random() < 0.22) {
        const count = Math.random() < 0.15 ? 3 : 1;
        for (let c = 0; c < count; c++) {
          const cx = import_phaser3.default.Math.Clamp(x + (c - (count - 1) / 2) * 34, 42, WORLD_WIDTH - 42);
          const cy = y - 42 - (count === 3 && c === 1 ? 16 : 0);
          this.spawnCoin(cx, cy);
        }
      }
      const enemyChance = (0.17 + difficulty * 0.19) * (this.hardcore ? 1.55 : 1);
      if (!this.boss && rowAltitude > 60 && Math.random() < enemyChance) {
        const ex = import_phaser3.default.Math.Between(65, WORLD_WIDTH - 65);
        const ey = y - 55;
        const eKind = Math.random() < 0.58 ? "drone" : "cloud";
        this.spawnEnemy(ex, ey, eKind);
        const multiFloor = this.hardcore ? 2 : 4;
        if (this.currentFloor.floor >= multiFloor && Math.random() < (this.hardcore ? 0.45 : 0.32)) {
          const ex2 = ex < WORLD_WIDTH / 2 ? import_phaser3.default.Math.Between(WORLD_WIDTH / 2 + 40, WORLD_WIDTH - 60) : import_phaser3.default.Math.Between(60, WORLD_WIDTH / 2 - 40);
          this.spawnEnemy(ex2, ey - 28, eKind === "drone" ? "cloud" : "drone");
        }
      }
    }
    spawnPlatform(x, y, kind) {
      const difficulty = import_phaser3.default.Math.Clamp(this.altitudeMeters / 9500 + (this.currentFloor.floor - 1) / 26, 0, 1);
      const widthShrink = kind === "shop" ? 1 : import_phaser3.default.Math.Clamp(1 - difficulty * 0.2 - (this.hardcore ? 0.08 : 0), 0.72, 1);
      let key = this.currentBiome === "meadow" ? "plat_grass" : "plat_cloud";
      let scale = 0.28 * widthShrink;
      let width = Math.round(104 * widthShrink);
      if (kind === "breakable") {
        key = "plat_breakable";
        scale = 0.27 * widthShrink;
        width = Math.round(100 * widthShrink);
      } else if (kind === "shop") {
        key = "plat_shop";
        scale = 0.38;
        width = 144;
      } else if (kind === "moving") {
        key = "plat_cloud";
        scale = 0.28 * widthShrink;
        width = Math.round(104 * widthShrink);
      }
      const sprite = this.add.image(x, y, key).setScale(scale, Math.max(0.24, scale)).setDepth(8);
      if (kind === "moving") {
        sprite.setTint(12119295);
      } else if (kind === "normal" || kind === "spring") {
        sprite.setTint(this.currentFloor.platTint);
      }
      this.worldContainer.add(sprite);
      let springSprite;
      if (kind === "spring") {
        springSprite = this.add.image(x, y - 22, "plat_spring").setOrigin(0.5, 1).setScale(0.22).setDepth(9);
        this.worldContainer.add(springSprite);
      }
      const baseMoveSpd = 115 + difficulty * 95;
      const moveSpd = this.hardcore ? baseMoveSpd * 1.42 : baseMoveSpd;
      this.platforms.push({
        sprite,
        springSprite,
        kind,
        x,
        y,
        width,
        vx: kind === "moving" ? Math.random() < 0.5 ? moveSpd : -moveSpd : 0,
        broken: false,
        shopUsed: false
      });
    }
    spawnCoin(x, y) {
      const sprite = this.add.image(x, y, "coin_carrot").setScale(0.18).setDepth(10);
      this.worldContainer.add(sprite);
      this.coins.push({
        sprite,
        x,
        y,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        collected: false
      });
    }
    spawnEnemy(x, y, kind) {
      const key = kind === "drone" ? "enemy_drone" : "enemy_cloud";
      const sprite = this.add.image(x, y, key).setScale(0.28).setDepth(12);
      this.worldContainer.add(sprite);
      const floor = this.currentFloor.floor;
      const hcSpd = this.hardcore ? 1.45 : 1;
      const baseVx = kind === "drone" ? 122 + floor * 4 : 66 + floor * 2.5;
      const floorBonusHp = Math.floor(floor / 5) + (this.hardcore ? 1 : 0);
      const canShoot = kind === "drone" && (this.hardcore || floor >= 2);
      const trackPlayer = kind === "cloud" && (this.hardcore || floor >= 3);
      this.enemies.push({
        sprite,
        kind,
        x,
        y,
        baseY: y,
        vx: (Math.random() < 0.5 ? baseVx : -baseVx) * hcSpd,
        hp: (kind === "cloud" ? 3 : 2) + floorBonusHp,
        phase: Math.random() * Math.PI * 2,
        radius: 28,
        slowTimer: 0,
        shootTimer: import_phaser3.default.Math.FloatBetween(0.9, 1.9),
        canShoot,
        trackPlayer
      });
    }
    updateFloorAndBiome(dt) {
      const nextFloor = getFloorForAltitude(this.altitudeMeters);
      if (nextFloor.floor !== this.currentFloor.floor) {
        this.currentFloor = nextFloor;
        this.currentBiome = nextFloor.baseBiome;
        this.redrawFloorSky(this.scale.width, this.scale.height);
        if (this.hudFloorText && this.hudFloorText.active) {
          this.hudFloorText.setText(`\u042D\u0442\u0430\u0436 ${nextFloor.floor}/${TOTAL_FLOORS}: ${nextFloor.name}`);
        }
        this.showBanner(`\u042D\u0442\u0430\u0436 ${nextFloor.floor}/${TOTAL_FLOORS}
${nextFloor.name}`);
        updateBestAltitude(this.altitudeMeters, nextFloor.floor);
      }
      const targetMeadow = this.currentBiome === "meadow" ? 0.65 : 0;
      const targetClouds = this.currentBiome === "clouds" ? 0.55 : 0;
      const targetCosmos = this.currentBiome === "cosmos" ? 0.55 : 0;
      this.bgMeadow.setAlpha(import_phaser3.default.Math.Linear(this.bgMeadow.alpha, targetMeadow, Math.min(1, dt * 1.5)));
      this.bgClouds.setAlpha(import_phaser3.default.Math.Linear(this.bgClouds.alpha, targetClouds, Math.min(1, dt * 1.5)));
      this.bgCosmos.setAlpha(import_phaser3.default.Math.Linear(this.bgCosmos.alpha, targetCosmos, Math.min(1, dt * 1.5)));
      this.ambientTimer -= dt;
      if (this.ambientTimer <= 0) {
        this.ambientTimer = 0.42;
        const px = import_phaser3.default.Math.Between(20, WORLD_WIDTH - 20);
        const py = this.cameraY - 10;
        const tex = this.currentFloor.ambientKind === "star" || this.currentFloor.ambientKind === "spark" ? "fx_star" : "fx_puff";
        const p = this.add.image(px, py, tex).setScale(import_phaser3.default.Math.FloatBetween(0.22, 0.45)).setTint(this.currentFloor.ambientColor).setAlpha(0.65).setDepth(6);
        this.worldContainer.add(p);
        this.tweens.add({
          targets: p,
          x: px + import_phaser3.default.Math.Between(-50, 50),
          y: py + 260,
          alpha: 0,
          duration: 1800,
          onComplete: () => {
            if (p.active) p.destroy();
          }
        });
      }
    }
    // ==================== VFX & FEEDBACK ====================
    spawnBurst(x, y, color, count, texture) {
      const tex = this.textures.exists(texture) ? texture : "fx_puff";
      for (let i = 0; i < count; i++) {
        const p = this.add.image(x, y, tex).setScale(import_phaser3.default.Math.FloatBetween(0.35, 0.7)).setTint(color).setDepth(25);
        this.worldContainer.add(p);
        const angle = Math.random() * Math.PI * 2;
        const dist = import_phaser3.default.Math.Between(24, 72);
        this.tweens.add({
          targets: p,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist + 16,
          alpha: 0,
          scale: 0.08,
          rotation: import_phaser3.default.Math.FloatBetween(-3, 3),
          duration: import_phaser3.default.Math.Between(260, 480),
          ease: "Quad.easeOut",
          onComplete: () => {
            if (p.active) p.destroy();
          }
        });
      }
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color,
        stroke: "#4b2414",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(30);
      this.worldContainer.add(t);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 680,
        ease: "Quad.easeOut",
        onComplete: () => {
          if (t.active) t.destroy();
        }
      });
    }
    showBanner(text) {
      if (!this.bannerText || !this.bannerText.active) return;
      this.tweens.killTweensOf(this.bannerText);
      this.bannerText.setText(text).setAlpha(0).setScale(0.85);
      this.tweens.add({
        targets: this.bannerText,
        alpha: 1,
        scale: 1,
        duration: 240,
        ease: "Back.easeOut",
        hold: 1500,
        yoyo: true
      });
    }
    triggerShake(duration, intensity) {
      this.shakeTimer = Math.max(this.shakeTimer, duration);
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    }
    // ==================== SHOP & GAME OVER ====================
    openMidAirShop() {
      if (this.screenState !== "playing") return;
      this.screenState = "shop";
      this.paused = true;
      shopUI.open({
        onEquipmentChanged: () => this.refreshHudEquipment(),
        onClose: () => {
          if (!this.sys || !this.sys.isActive()) return;
          this.refreshHudEquipment();
          this.paused = false;
          this.screenState = "playing";
          this.invulnTimer = 1.4;
        }
      });
    }
    triggerGameOver() {
      if (this.screenState === "gameover") return;
      this.screenState = "gameover";
      this.paused = true;
      audio.play("sfx_gameover", 0.5);
      const isNewRecord = updateBestAltitude(this.altitudeMeters, this.currentFloor.floor);
      const save = getSave();
      const w = this.scale.width;
      const h = this.scale.height;
      const container = this.add.container(w / 2, h / 2).setDepth(60);
      const backdrop = this.add.rectangle(0, 0, Math.max(w, 2e3), Math.max(h, 2e3), 3679256, 0.6);
      const panelW = Math.min(356, w - 28);
      const panelH = 408;
      const panel = this.add.graphics();
      panel.fillStyle(5515798, 0.35);
      panel.fillRoundedRect(-panelW / 2, -panelH / 2 + 8, panelW, panelH, 26);
      panel.fillStyle(16776176, 1);
      panel.fillRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 26);
      panel.lineStyle(5, 7028262, 1);
      panel.strokeRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 26);
      const title = this.add.text(0, -162, this.hardcore ? "\u041A\u041E\u041D\u0415\u0426 \u0425\u0410\u0420\u0414\u041A\u041E\u0420\u0410" : "\u041A\u041E\u041D\u0415\u0426 \u0418\u0413\u0420\u042B", {
        fontFamily: FONT_DISPLAY,
        fontSize: "28px",
        color: "#ef5c43",
        stroke: "#542a16",
        strokeThickness: 5
      }).setOrigin(0.5);
      const recordBadge = isNewRecord ? " \u2605 \u0420\u0415\u041A\u041E\u0420\u0414!" : "";
      const formatStats = () => {
        const s = getSave();
        return `\u042D\u0442\u0430\u0436: ${this.currentFloor.floor}/${TOTAL_FLOORS} (${this.currentFloor.name})
\u0412\u044B\u0441\u043E\u0442\u0430: ${this.altitudeMeters} \u043C${recordBadge}
\u0417\u0430 \u043F\u043E\u043B\u0451\u0442: +${this.runCoins} \u{1F955} \u2022 +${this.runXp} XP
\u0423\u0440\u043E\u0432\u0435\u043D\u044C: ${s.level} \u2022 \u0412 \u0431\u0430\u043D\u043A\u0435: ${s.coins} \u{1F955}`;
      };
      const stats = this.add.text(0, -76, formatStats(), {
        fontFamily: FONT_BODY,
        fontSize: "15.5px",
        align: "center",
        lineSpacing: 6,
        color: "#4c2a16"
      }).setOrigin(0.5);
      const retryBtn = this.createOverlayBtn(0, 26, 236, 46, "\u0417\u0410\u041D\u041E\u0412\u041E", 5430382, 2521656, () => {
        audio.unlockAndStartBgm();
        this.scene.restart();
      });
      const shopBtn = this.createOverlayBtn(0, 82, 236, 42, "\u041C\u0410\u0413\u0410\u0417\u0418\u041D / \u0425\u0410\u0411", 16762437, 9391628, () => {
        audio.unlockAndStartBgm();
        shopUI.open(
          {
            onEquipmentChanged: () => {
              this.refreshHudEquipment();
              if (stats && stats.active && this.sys?.isActive()) {
                stats.setText(formatStats());
              }
            }
          },
          "weapons"
        );
      });
      const bpBtn = this.createOverlayBtn(0, 132, 236, 38, "\u0411\u0410\u0422\u0422\u041B-\u041F\u0410\u0421\u0421", 10382312, 5712783, () => {
        audio.unlockAndStartBgm();
        shopUI.open(
          {
            onEquipmentChanged: () => {
              this.refreshHudEquipment();
              if (stats && stats.active && this.sys?.isActive()) {
                stats.setText(formatStats());
              }
            }
          },
          "battlepass"
        );
      });
      const menuBtn = this.createOverlayBtn(0, 176, 156, 34, "\u041C\u0415\u041D\u042E", 7653887, 2518694, () => {
        this.scene.start("TitleScene");
      });
      container.add([backdrop, panel, title, stats, retryBtn, shopBtn, bpBtn, menuBtn]);
      this.gameOverContainer = container;
    }
    createOverlayBtn(x, y, width, height, label, fillColor, strokeColor, onClick) {
      const c = this.add.container(x, y);
      const g = this.add.graphics();
      g.fillStyle(strokeColor, 1);
      g.fillRoundedRect(-width / 2, -height / 2 + 4, width, height, 15);
      g.fillStyle(fillColor, 1);
      g.fillRoundedRect(-width / 2, -height / 2, width, height, 15);
      g.fillStyle(16777215, 0.26);
      g.fillRoundedRect(-width / 2 + 7, -height / 2 + 3, width - 14, Math.max(7, height * 0.32), 7);
      g.lineStyle(3.5, strokeColor, 1);
      g.strokeRoundedRect(-width / 2, -height / 2, width, height, 15);
      const txt = this.add.text(0, 0, label, {
        fontFamily: FONT_DISPLAY,
        fontSize: height >= 42 ? "18px" : "15px",
        color: "#ffffff",
        stroke: "#4b2414",
        strokeThickness: 4
      }).setOrigin(0.5);
      const hit = this.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
      hit.on("pointerdown", onClick);
      c.add([g, txt, hit]);
      return c;
    }
    setPaused(val) {
      this.paused = val;
    }
    getStateSnapshot() {
      const save = getSave();
      return {
        screen: shopUI.isOpen() ? "shop" : this.screenState,
        score: this.altitudeMeters,
        altitude: this.altitudeMeters,
        bestAltitude: save.bestAltitude,
        floor: this.currentFloor.floor,
        floorName: this.currentFloor.name,
        coins: save.coins,
        runCoins: this.runCoins,
        lives: this.lives,
        maxLives: this.maxLives,
        level: save.level,
        xp: save.xp,
        hardcoreMode: this.hardcore,
        biome: this.currentBiome,
        equippedWeapon: save.equippedWeapon,
        equippedOutfit: save.equippedOutfit,
        equippedAgent: save.equippedAgent,
        bossActive: Boolean(this.boss),
        bossName: this.boss?.def.name ?? "",
        bossHp: this.boss?.hp ?? 0,
        bossMaxHp: this.boss?.maxHp ?? 0,
        player: {
          x: Math.round(this.playerX),
          y: Math.round(this.playerY),
          vx: Math.round(this.playerVx),
          vy: Math.round(this.playerVy)
        }
      };
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());
  var TitleScene = class extends import_phaser4.default.Scene {
    bgImage;
    heroSprite;
    heroPlatform;
    decoPlatforms = [];
    titleText;
    subtitleText;
    levelPill;
    statsPill;
    statsLabel;
    playBtn;
    hardcoreBtn;
    hardcoreBg;
    hardcoreText;
    shopBtn;
    bpBtn;
    bpBadgeText;
    muteBtn;
    muteLabel;
    hintText;
    heroBaseScale = 0.42;
    bounceTime = 0;
    starting = false;
    destroyed = false;
    constructor() {
      super("TitleScene");
    }
    init() {
      this.starting = false;
      this.destroyed = false;
      this.bounceTime = 0;
      this.decoPlatforms = [];
    }
    create() {
      audio.attach(this);
      const w = this.scale.width;
      const h = this.scale.height;
      this.bgImage = this.add.image(w / 2, h / 2, "bg_meadow").setDepth(0);
      const p1 = this.add.image(w * 0.2, h * 0.36, "plat_cloud").setScale(0.32).setAlpha(0.9).setDepth(2);
      const p2 = this.add.image(w * 0.82, h * 0.28, "plat_grass").setScale(0.3).setAlpha(0.9).setDepth(2);
      const p3 = this.add.image(w * 0.78, h * 0.74, "plat_cloud").setScale(0.28).setAlpha(0.85).setDepth(2);
      this.decoPlatforms = [p1, p2, p3];
      this.heroPlatform = this.add.image(w / 2, h * 0.51, "plat_grass").setScale(0.38).setDepth(4);
      this.heroSprite = this.add.image(w / 2, h * 0.47, "catbunny_classic").setOrigin(0.5, 1).setDepth(5);
      this.levelPill = this.add.text(16, 16, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "14.5px",
        color: "#ffe88a",
        backgroundColor: "rgba(84, 42, 22, 0.88)",
        padding: { x: 12, y: 6 }
      }).setDepth(20);
      this.titleText = this.add.text(w / 2, h * 0.14, "\u041F\u0440\u044B\u0433-\u0421\u043A\u043E\u043A\n\u041A\u043E\u0442\u043E\u0437\u0430\u044F\u0446", {
        fontFamily: FONT_DISPLAY,
        fontSize: "46px",
        align: "center",
        color: "#fffef7",
        stroke: "#5e2e14",
        strokeThickness: 9,
        shadow: { offsetX: 0, offsetY: 5, color: "rgba(65, 28, 10, 0.4)", blur: 8, fill: true }
      }).setOrigin(0.5).setDepth(10);
      this.subtitleText = this.add.text(w / 2, h * 0.25, "40 \u044D\u0442\u0430\u0436\u0435\u0439 \u2022 28 \u0431\u043E\u0441\u0441\u043E\u0432 \u2022 28 \u043F\u0443\u0448\u0435\u043A \u2022 \u0410\u0433\u0435\u043D\u0442\u044B \u0438 \u0411\u0430\u0442\u0442\u043B-\u043F\u0430\u0441\u0441!", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        align: "center",
        color: "#542a16",
        backgroundColor: "rgba(255, 250, 236, 0.9)",
        padding: { x: 13, y: 5 }
      }).setOrigin(0.5).setDepth(10);
      this.statsPill = this.add.container(w / 2, h * 0.59).setDepth(10);
      const pillBg = this.add.graphics();
      pillBg.fillStyle(5515798, 0.92);
      pillBg.fillRoundedRect(-176, -21, 352, 42, 21);
      pillBg.lineStyle(3.5, 16769146, 1);
      pillBg.strokeRoundedRect(-176, -21, 352, 42, 21);
      this.statsLabel = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15px",
        color: "#ffe88a"
      }).setOrigin(0.5);
      this.statsPill.add([pillBg, this.statsLabel]);
      this.playBtn = this.createButton(w / 2, h * 0.68, 254, 56, "\u0418\u0413\u0420\u0410\u0422\u042C", 5430382, 2521656, 25, () => {
        this.startGame();
      });
      this.hardcoreBtn = this.add.container(w / 2, h * 0.77).setDepth(12);
      this.hardcoreBg = this.add.graphics();
      this.hardcoreText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "14.5px",
        color: "#fffdf8",
        stroke: "#4f2214",
        strokeThickness: 4
      }).setOrigin(0.5);
      const hcHit = this.add.zone(0, 0, 296, 42).setInteractive({ useHandCursor: true });
      hcHit.on("pointerdown", () => {
        audio.unlockAndStartBgm();
        const next = !getSave().hardcoreMode;
        setHardcoreMode(next);
        audio.play(next ? "sfx_boss_laser" : "sfx_coin", 0.35);
        this.refreshHardcoreVisual();
      });
      this.hardcoreBtn.add([this.hardcoreBg, this.hardcoreText, hcHit]);
      this.shopBtn = this.createButton(w / 2 - 96, h * 0.86, 178, 46, "\u041C\u0410\u0413\u0410\u0417\u0418\u041D", 16762437, 9391628, 18, () => {
        audio.unlockAndStartBgm();
        shopUI.open(
          {
            onEquipmentChanged: () => this.refreshStatsAndHero(),
            onClose: () => this.refreshStatsAndHero()
          },
          "weapons"
        );
      });
      this.bpBtn = this.createButton(w / 2 + 96, h * 0.86, 178, 46, "\u0411\u0410\u0422\u0422\u041B-\u041F\u0410\u0421\u0421", 10382312, 5712783, 17, () => {
        audio.unlockAndStartBgm();
        shopUI.open(
          {
            onEquipmentChanged: () => this.refreshStatsAndHero(),
            onClose: () => this.refreshStatsAndHero()
          },
          "battlepass"
        );
      });
      this.bpBadgeText = this.add.text(74, -20, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "12px",
        color: "#ffffff",
        backgroundColor: "#ef5350",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5);
      this.bpBtn.add(this.bpBadgeText);
      this.muteBtn = this.add.container(w - 34, 34).setDepth(20);
      const muteBg = this.add.circle(0, 0, 22, 5515798, 0.88).setStrokeStyle(3, 16769146);
      this.muteLabel = this.add.text(0, 0, audio.isMuted() ? "\u{1F507}" : "\u{1F50A}", { fontSize: "20px" }).setOrigin(0.5);
      this.muteBtn.add([muteBg, this.muteLabel]);
      muteBg.setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        audio.unlockAndStartBgm();
        const muted = audio.toggleMute();
        if (this.muteLabel && this.muteLabel.active) {
          this.muteLabel.setText(muted ? "\u{1F507}" : "\u{1F50A}");
        }
      });
      this.hintText = this.add.text(w / 2, h - 18, "A/D \u0438\u043B\u0438 \u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u2014 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u2022 \u041F\u0440\u043E\u0431\u0435\u043B/\u041A\u043B\u0438\u043A \u2014 \u0432\u044B\u0441\u0442\u0440\u0435\u043B", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        color: "#542a16",
        backgroundColor: "rgba(255, 250, 236, 0.86)",
        padding: { x: 11, y: 3 }
      }).setOrigin(0.5).setDepth(10);
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (!shopUI.isOpen()) this.startGame();
      });
      this.input.keyboard?.on("keydown-SPACE", () => {
        if (!shopUI.isOpen()) this.startGame();
      });
      this.refreshStatsAndHero();
      this.refreshHardcoreVisual();
      this.layout(w, h);
      const onResize = (gameSize) => {
        if (!this.destroyed) {
          this.layout(gameSize.width, gameSize.height);
        }
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.destroyed = true;
        this.scale.off("resize", onResize);
        shopUI.clearCallbacks();
      });
    }
    createButton(x, y, width, height, label, fillColor, strokeColor, fontSize, onClick) {
      const container = this.add.container(x, y).setDepth(12);
      const shadow = this.add.graphics();
      shadow.fillStyle(strokeColor, 1);
      shadow.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, 18);
      const bg = this.add.graphics();
      bg.fillStyle(fillColor, 1);
      bg.fillRoundedRect(-width / 2, -height / 2, width, height, 18);
      bg.fillStyle(16777215, 0.28);
      bg.fillRoundedRect(-width / 2 + 8, -height / 2 + 4, width - 16, Math.max(8, height * 0.34), 9);
      bg.lineStyle(4, strokeColor, 1);
      bg.strokeRoundedRect(-width / 2, -height / 2, width, height, 18);
      const text = this.add.text(0, -1, label, {
        fontFamily: FONT_DISPLAY,
        fontSize: `${fontSize}px`,
        color: "#ffffff",
        stroke: "#4b2414",
        strokeThickness: 5
      }).setOrigin(0.5);
      const hit = this.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
      hit.on("pointerover", () => container.setScale(1.04));
      hit.on("pointerout", () => container.setScale(1));
      hit.on("pointerdown", () => {
        container.setScale(0.96);
        onClick();
      });
      container.add([shadow, bg, text, hit]);
      return container;
    }
    refreshHardcoreVisual() {
      if (this.destroyed) return;
      const hc = getSave().hardcoreMode;
      if (this.hardcoreBg && this.hardcoreBg.active) {
        this.hardcoreBg.clear();
        this.hardcoreBg.fillStyle(hc ? 10036770 : 6046520, 1);
        this.hardcoreBg.fillRoundedRect(-150, -17, 300, 41, 18);
        this.hardcoreBg.fillStyle(hc ? 15883348 : 9532776, 1);
        this.hardcoreBg.fillRoundedRect(-150, -21, 300, 40, 18);
        this.hardcoreBg.fillStyle(16777215, 0.22);
        this.hardcoreBg.fillRoundedRect(-142, -17, 284, 12, 8);
        this.hardcoreBg.lineStyle(3.5, hc ? 16769146 : 5515798, 1);
        this.hardcoreBg.strokeRoundedRect(-150, -21, 300, 40, 18);
      }
      if (this.hardcoreText && this.hardcoreText.active) {
        this.hardcoreText.setText(
          hc ? "\u{1F480} \u0425\u0410\u0420\u0414\u041A\u041E\u0420: \u0412\u041A\u041B (1 \u2764\uFE0F \u2022 1.6\xD7 \u{1F955}/XP)" : "\u0425\u0410\u0420\u0414\u041A\u041E\u0420: \u0412\u042B\u041A\u041B (1 \u2764\uFE0F \u2022 1.6\xD7 \u{1F955}/XP)"
        );
      }
    }
    refreshStatsAndHero() {
      if (this.destroyed) return;
      const save = getSave();
      const resolved = resolvePlayerTexture(
        this,
        save.equippedAgent,
        save.equippedOutfit,
        save.customAgentImage,
        (readyKey) => {
          if (!this.destroyed && this.heroSprite?.active && this.textures.exists(readyKey)) {
            this.heroSprite.setTexture(readyKey);
          }
        }
      );
      this.heroBaseScale = resolved.scaleMult * 1.24;
      if (this.heroSprite && this.heroSprite.active && this.textures.exists(resolved.key)) {
        this.heroSprite.setTexture(resolved.key);
        this.heroSprite.setScale(this.heroBaseScale);
      }
      if (this.statsLabel && this.statsLabel.active) {
        this.statsLabel.setText(
          `\u042D\u0442\u0430\u0436 ${save.maxFloorReached}/40 \u2022 ${save.bestAltitude} \u043C \u2022 \u{1F955} ${save.coins}`
        );
      }
      if (this.levelPill && this.levelPill.active) {
        const req = getXpForLevel(save.level);
        const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;
        this.levelPill.setText(`\u0423\u0440. ${save.level} (${save.xp}/${req} XP) \u2022 ${agent.name}`);
      }
      if (this.bpBadgeText && this.bpBadgeText.active) {
        const unclaimed = countUnclaimedBattlePassRewards();
        this.bpBadgeText.setVisible(unclaimed > 0);
        if (unclaimed > 0) this.bpBadgeText.setText(`+${unclaimed}`);
      }
    }
    startGame() {
      if (this.starting || shopUI.isOpen()) return;
      this.starting = true;
      audio.unlockAndStartBgm();
      audio.play("sfx_jump", 0.45);
      this.scene.start("GameScene");
    }
    layout(w, h) {
      const bgScale = Math.max(w / 1024, h / 2048);
      this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);
      const compact = w < 520;
      this.levelPill.setPosition(14, 14).setFontSize(compact ? "12px" : "14px");
      this.titleText.setPosition(w / 2, Math.max(74, h * 0.125)).setFontSize(compact ? "34px" : "44px");
      this.subtitleText.setPosition(w / 2, Math.max(134, h * 0.225)).setFontSize(compact ? "11.5px" : "14.5px");
      this.heroPlatform.setPosition(w / 2, h * 0.525);
      this.statsPill.setPosition(w / 2, h * 0.6);
      this.playBtn.setPosition(w / 2, h * 0.69);
      this.hardcoreBtn.setPosition(w / 2, h * 0.775);
      const btnOffset = compact ? 88 : 98;
      const btnScale = compact ? 0.9 : 1;
      this.shopBtn.setPosition(w / 2 - btnOffset, h * 0.865).setScale(btnScale);
      this.bpBtn.setPosition(w / 2 + btnOffset, h * 0.865).setScale(btnScale);
      this.hintText.setPosition(w / 2, h - 18).setFontSize(compact ? "11px" : "13px");
      this.muteBtn.setPosition(w - 34, 34);
      if (this.decoPlatforms.length >= 3) {
        this.decoPlatforms[0].setPosition(w * 0.18, h * 0.4);
        this.decoPlatforms[1].setPosition(w * 0.82, h * 0.34);
        this.decoPlatforms[2].setPosition(w * 0.78, h * 0.7);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.bounceTime += dt * 4.2;
      const w = this.scale.width;
      const h = this.scale.height;
      const baseY = h * 0.52;
      const jumpArc = Math.abs(Math.sin(this.bounceTime));
      if (this.heroSprite && this.heroSprite.active) {
        this.heroSprite.setPosition(w / 2, baseY - jumpArc * 72);
        const squash = jumpArc < 0.12 ? 1 + (0.12 - jumpArc) * 1.4 : 1 - jumpArc * 0.08;
        const stretch = jumpArc < 0.12 ? 1 - (0.12 - jumpArc) * 1.2 : 1 + jumpArc * 0.09;
        this.heroSprite.setScale(this.heroBaseScale * squash, this.heroBaseScale * stretch);
      }
      for (let i = 0; i < this.decoPlatforms.length; i++) {
        this.decoPlatforms[i].y += Math.sin(this.bounceTime * 0.5 + i * 2) * 0.18;
      }
    }
    getStateSnapshot() {
      const save = getSave();
      const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;
      const maxLives = (save.hardcoreMode ? HARDCORE_BASE_LIVES : MAX_LIVES) + (agent.perks.extraLives ?? 0);
      return {
        screen: shopUI.isOpen() ? "shop" : "title",
        score: 0,
        altitude: 0,
        bestAltitude: save.bestAltitude,
        floor: 1,
        floorName: FLOORS[0].name,
        coins: save.coins,
        runCoins: 0,
        lives: maxLives,
        maxLives,
        level: save.level,
        xp: save.xp,
        hardcoreMode: save.hardcoreMode,
        biome: "meadow",
        equippedWeapon: save.equippedWeapon,
        equippedOutfit: save.equippedOutfit,
        equippedAgent: save.equippedAgent,
        bossActive: false,
        bossName: "",
        bossHp: 0,
        bossMaxHp: 0,
        player: null
      };
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser5.default.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: "#8fd3ff",
    scale: {
      mode: import_phaser5.default.Scale.RESIZE,
      autoCenter: import_phaser5.default.Scale.CENTER_BOTH
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    scene: [BootScene, TitleScene, GameScene]
  };
  var phaserGame = new import_phaser5.default.Game(config);
  phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  function getActiveGameScene() {
    if (phaserGame.scene.isActive("GameScene")) {
      return phaserGame.scene.getScene("GameScene");
    }
    return null;
  }
  function getActiveTitleScene() {
    if (phaserGame.scene.isActive("TitleScene")) {
      return phaserGame.scene.getScene("TitleScene");
    }
    return null;
  }
  function getState() {
    const gs = getActiveGameScene();
    if (gs) return gs.getStateSnapshot();
    const ts = getActiveTitleScene();
    if (ts) return ts.getStateSnapshot();
    const save = getSave();
    return {
      screen: "title",
      score: 0,
      altitude: 0,
      bestAltitude: save.bestAltitude,
      floor: 1,
      floorName: FLOORS[0].name,
      coins: save.coins,
      runCoins: 0,
      lives: save.hardcoreMode ? 1 : 3,
      maxLives: save.hardcoreMode ? 1 : 3,
      level: save.level,
      xp: save.xp,
      hardcoreMode: save.hardcoreMode,
      biome: "meadow",
      equippedWeapon: save.equippedWeapon,
      equippedOutfit: save.equippedOutfit,
      equippedAgent: save.equippedAgent,
      bossActive: false,
      bossName: "",
      bossHp: 0,
      bossMaxHp: 0,
      player: null
    };
  }
  window.game = {
    get state() {
      return getState();
    },
    sim(seconds) {
      const gs = getActiveGameScene();
      if (!gs) return;
      const step = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / step));
      for (let i = 0; i < steps; i++) {
        gs.stepSimulation(step);
      }
    },
    pause() {
      getActiveGameScene()?.setPaused(true);
    },
    resume() {
      getActiveGameScene()?.setPaused(false);
    },
    openShop(fromMidAir = false) {
      const gs = getActiveGameScene();
      if (gs && fromMidAir) {
        gs.openMidAirShop();
      } else {
        shopUI.open();
      }
    },
    closeShop() {
      shopUI.close();
    },
    addCoins(amount) {
      addBankCoins(amount);
    },
    addXp(amount) {
      addPlayerXp(amount);
    },
    spawnBossNow(bossIndex) {
      getActiveGameScene()?.spawnBoss(bossIndex);
    },
    setHardcore(enabled) {
      setHardcoreMode(enabled);
    }
  };
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWNnQ3hVTy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9kYXRhL2FnZW50cy50cyIsICIuLi9zcmMvZGF0YS9iYXR0bGVwYXNzLnRzIiwgIi4uL3NyYy9kYXRhL2Jvc3Nlcy50cyIsICIuLi9zcmMvZGF0YS9mbG9vcnMudHMiLCAiLi4vc3JjL2RhdGEvb3V0Zml0cy50cyIsICIuLi9zcmMvZGF0YS93ZWFwb25zLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvcHJvY2VkdXJhbEFydC50cyIsICIuLi9zcmMvc2hvcFVJLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGl0bGVTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBGTE9PUlMgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBhZGRCYW5rQ29pbnMsIGFkZFBsYXllclhwLCBnZXRTYXZlLCBzZXRIYXJkY29yZU1vZGUgfSBmcm9tICcuL3BsYXRmb3JtJztcbmltcG9ydCB7IEJvb3RTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Jvb3RTY2VuZSc7XG5pbXBvcnQgeyBHYW1lU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9HYW1lU2NlbmUnO1xuaW1wb3J0IHsgVGl0bGVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1RpdGxlU2NlbmUnO1xuaW1wb3J0IHsgc2hvcFVJIH0gZnJvbSAnLi9zaG9wVUknO1xuaW1wb3J0IHsgR2FtZVN0YXRlU25hcHNob3QgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICBiYWNrZ3JvdW5kQ29sb3I6ICcjOGZkM2ZmJyxcbiAgc2NhbGU6IHtcbiAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5DRU5URVJfQk9USCxcbiAgfSxcbiAgcmVuZGVyOiB7XG4gICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgfSxcbiAgc2NlbmU6IFtCb290U2NlbmUsIFRpdGxlU2NlbmUsIEdhbWVTY2VuZV0sXG59O1xuXG5jb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbi8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxucGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG59KTtcblxuZnVuY3Rpb24gZ2V0QWN0aXZlR2FtZVNjZW5lKCk6IEdhbWVTY2VuZSB8IG51bGwge1xuICBpZiAocGhhc2VyR2FtZS5zY2VuZS5pc0FjdGl2ZSgnR2FtZVNjZW5lJykpIHtcbiAgICByZXR1cm4gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZSgnR2FtZVNjZW5lJykgYXMgR2FtZVNjZW5lO1xuICB9XG4gIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBnZXRBY3RpdmVUaXRsZVNjZW5lKCk6IFRpdGxlU2NlbmUgfCBudWxsIHtcbiAgaWYgKHBoYXNlckdhbWUuc2NlbmUuaXNBY3RpdmUoJ1RpdGxlU2NlbmUnKSkge1xuICAgIHJldHVybiBwaGFzZXJHYW1lLnNjZW5lLmdldFNjZW5lKCdUaXRsZVNjZW5lJykgYXMgVGl0bGVTY2VuZTtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZnVuY3Rpb24gZ2V0U3RhdGUoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICBjb25zdCBncyA9IGdldEFjdGl2ZUdhbWVTY2VuZSgpO1xuICBpZiAoZ3MpIHJldHVybiBncy5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gIGNvbnN0IHRzID0gZ2V0QWN0aXZlVGl0bGVTY2VuZSgpO1xuICBpZiAodHMpIHJldHVybiB0cy5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gIGNvbnN0IHNhdmUgPSBnZXRTYXZlKCk7XG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHNjb3JlOiAwLFxuICAgIGFsdGl0dWRlOiAwLFxuICAgIGJlc3RBbHRpdHVkZTogc2F2ZS5iZXN0QWx0aXR1ZGUsXG4gICAgZmxvb3I6IDEsXG4gICAgZmxvb3JOYW1lOiBGTE9PUlNbMF0ubmFtZSxcbiAgICBjb2luczogc2F2ZS5jb2lucyxcbiAgICBydW5Db2luczogMCxcbiAgICBsaXZlczogc2F2ZS5oYXJkY29yZU1vZGUgPyAxIDogMyxcbiAgICBtYXhMaXZlczogc2F2ZS5oYXJkY29yZU1vZGUgPyAxIDogMyxcbiAgICBsZXZlbDogc2F2ZS5sZXZlbCxcbiAgICB4cDogc2F2ZS54cCxcbiAgICBoYXJkY29yZU1vZGU6IHNhdmUuaGFyZGNvcmVNb2RlLFxuICAgIGJpb21lOiAnbWVhZG93JyxcbiAgICBlcXVpcHBlZFdlYXBvbjogc2F2ZS5lcXVpcHBlZFdlYXBvbixcbiAgICBlcXVpcHBlZE91dGZpdDogc2F2ZS5lcXVpcHBlZE91dGZpdCxcbiAgICBlcXVpcHBlZEFnZW50OiBzYXZlLmVxdWlwcGVkQWdlbnQsXG4gICAgYm9zc0FjdGl2ZTogZmFsc2UsXG4gICAgYm9zc05hbWU6ICcnLFxuICAgIGJvc3NIcDogMCxcbiAgICBib3NzTWF4SHA6IDAsXG4gICAgcGxheWVyOiBudWxsLFxuICB9O1xufVxuXG53aW5kb3cuZ2FtZSA9IHtcbiAgZ2V0IHN0YXRlKCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICByZXR1cm4gZ2V0U3RhdGUoKTtcbiAgfSxcbiAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGdzID0gZ2V0QWN0aXZlR2FtZVNjZW5lKCk7XG4gICAgaWYgKCFncykgcmV0dXJuO1xuICAgIGNvbnN0IHN0ZXAgPSAxIC8gNjA7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyBzdGVwKSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBncy5zdGVwU2ltdWxhdGlvbihzdGVwKTtcbiAgICB9XG4gIH0sXG4gIHBhdXNlKCk6IHZvaWQge1xuICAgIGdldEFjdGl2ZUdhbWVTY2VuZSgpPy5zZXRQYXVzZWQodHJ1ZSk7XG4gIH0sXG4gIHJlc3VtZSgpOiB2b2lkIHtcbiAgICBnZXRBY3RpdmVHYW1lU2NlbmUoKT8uc2V0UGF1c2VkKGZhbHNlKTtcbiAgfSxcbiAgb3BlblNob3AoZnJvbU1pZEFpciA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgZ3MgPSBnZXRBY3RpdmVHYW1lU2NlbmUoKTtcbiAgICBpZiAoZ3MgJiYgZnJvbU1pZEFpcikge1xuICAgICAgZ3Mub3Blbk1pZEFpclNob3AoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc2hvcFVJLm9wZW4oKTtcbiAgICB9XG4gIH0sXG4gIGNsb3NlU2hvcCgpOiB2b2lkIHtcbiAgICBzaG9wVUkuY2xvc2UoKTtcbiAgfSxcbiAgYWRkQ29pbnMoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBhZGRCYW5rQ29pbnMoYW1vdW50KTtcbiAgfSxcbiAgYWRkWHAoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBhZGRQbGF5ZXJYcChhbW91bnQpO1xuICB9LFxuICBzcGF3bkJvc3NOb3coYm9zc0luZGV4PzogbnVtYmVyKTogdm9pZCB7XG4gICAgZ2V0QWN0aXZlR2FtZVNjZW5lKCk/LnNwYXduQm9zcyhib3NzSW5kZXgpO1xuICB9LFxuICBzZXRIYXJkY29yZShlbmFibGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgc2V0SGFyZGNvcmVNb2RlKGVuYWJsZWQpO1xuICB9LFxufTtcbiIsICJpbXBvcnQgeyBBZ2VudERlZiwgQWdlbnRJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEFHRU5UU19MSVNUOiBBZ2VudERlZltdID0gW1xuICAvLyBTcGVjaWFsIEN1c3RvbSBVcGxvYWQgQWdlbnQgU2xvdFxuICB7XG4gICAgaWQ6ICdjdXN0b20nLFxuICAgIG5hbWU6ICdcdTA0MjFcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM3XHUwNDMwXHUwNDRGXHUwNDQ2JyxcbiAgICB0aXRsZTogJ1x1MDQxRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDInLFxuICAgIGRlc2M6ICdcdTA0MTdcdTA0MzBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0MzggXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDUxIFx1MDQ0NFx1MDQzRVx1MDQ0Mlx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzdcdTA0MzBcdTA0MzlcdTA0NDZcdTA0MzAhICsxMCUgXHUwNDNGXHUwNDQwXHUwNDRCXHUwNDM2XHUwNDNFXHUwNDNBLCArMTAlIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QywgKzEwJSBcdUQ4M0VcdURENTUuJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAwLFxuICAgIGlzQ3VzdG9tOiB0cnVlLFxuICAgIGZ1ckNvbG9yOiAnI2I4YzBjYycsXG4gICAgYmVsbHlDb2xvcjogJyNmZmZmZmYnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjZmZiM2M2JyxcbiAgICBleWVDb2xvcjogJyMyYjJkNDInLFxuICAgIGFjY2Vzc29yeTogJ3N0YXJfcGluJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZmQxNjYnLFxuICAgIHBlcmtzOiB7IGp1bXBNdWx0OiAwLjEsIHNwZWVkTXVsdDogMC4xLCBjb2luTXVsdDogMC4xIH0sXG4gIH0sXG5cbiAgLy8gMjYgQnVpbHQtaW4gUGxheWFibGUgQ2F0LUJ1bm55IEFnZW50cyAoYWxsIHByb2NlZHVyYWwsIHplcm8gZXh0ZXJuYWwgaW1hZ2VzKVxuICB7XG4gICAgaWQ6ICdjbGFzc2ljX2J1bm55JyxcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDQzXHUwNDQ4XHUwNDNFXHUwNDNBJyxcbiAgICB0aXRsZTogJ1x1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzdcdTA0MzBcdTA0NEZcdTA0NDYnLFxuICAgIGRlc2M6ICdcdTA0MTRcdTA0M0VcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzN1x1MDQzMFx1MDQ0Rlx1MDQ0Ni4gXHUwNDIxXHUwNDMxXHUwNDMwXHUwNDNCXHUwNDMwXHUwNDNEXHUwNDQxXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMVx1MDQzRVx1MDQzNVx1MDQ0Ni4nLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDAsXG4gICAgZnVyQ29sb3I6ICcjOWFhMGE4JyxcbiAgICBiZWxseUNvbG9yOiAnI2YxZjNmNScsXG4gICAgZWFySW5uZXJDb2xvcjogJyNmZmIzYzYnLFxuICAgIGV5ZUNvbG9yOiAnIzIyMjIzYicsXG4gICAgYWNjZXNzb3J5OiAnbm9uZScsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmZmZmZmJyxcbiAgICBwZXJrczoge30sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Nub3diYWxsJyxcbiAgICBuYW1lOiAnXHUwNDIxXHUwNDNEXHUwNDM1XHUwNDM2XHUwNDNFXHUwNDNBJyxcbiAgICB0aXRsZTogJ1x1MDQxN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQzOFx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzNcdTA0NDNcdTA0M0QnLFxuICAgIGRlc2M6ICdcdTA0MTFcdTA0MzVcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0RcdTA0MzVcdTA0MzZcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDQzXHUwNDQ4XHUwNDM4XHUwNDQxXHUwNDQyXHUwNDM4XHUwNDNBLiArMTAlIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0FcdTA0MzAuJyxcbiAgICByYXJpdHk6ICdjb21tb24nLFxuICAgIHByaWNlOiA2MCxcbiAgICBmdXJDb2xvcjogJyNmOGY5ZmEnLFxuICAgIGJlbGx5Q29sb3I6ICcjZTBmN2ZmJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2ZmYzhkZCcsXG4gICAgZXllQ29sb3I6ICcjMDA3N2I2JyxcbiAgICBhY2Nlc3Nvcnk6ICdzY2FyZicsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjNGNjOWYwJyxcbiAgICBwZXJrczogeyBqdW1wTXVsdDogMC4xIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dpbmdlcicsXG4gICAgbmFtZTogJ1x1MDQyMFx1MDQ0Qlx1MDQzNlx1MDQzOFx1MDQzQScsXG4gICAgdGl0bGU6ICdcdTA0MUVcdTA0MzdcdTA0M0VcdTA0NDBcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDMxXHUwNDM1XHUwNDMzXHUwNDQzXHUwNDNEJyxcbiAgICBkZXNjOiAnXHUwNDI4XHUwNDQzXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDRCXHUwNDM5IFx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzdcdTA0MzBcdTA0NEZcdTA0NDYuICsxNCUgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQzNFx1MDQzMlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri4nLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDgwLFxuICAgIGZ1ckNvbG9yOiAnI2Y0OGMwNicsXG4gICAgYmVsbHlDb2xvcjogJyNmZmYzYjAnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjZmZjY2Q1JyxcbiAgICBleWVDb2xvcjogJyMzOGIwMDAnLFxuICAgIGFjY2Vzc29yeTogJ2JhbmRhbmEnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnI2U2Mzk0NicsXG4gICAgcGVya3M6IHsgc3BlZWRNdWx0OiAwLjE0IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BlYWNoJyxcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDM4XHUwNDNBJyxcbiAgICB0aXRsZTogJ1x1MDQyMVx1MDQzRVx1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0M0VcdTA0M0EnLFxuICAgIGRlc2M6ICdcdTA0MjdcdTA0NDNcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzVcdTA0NDIgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDM4IFx1MDQzOFx1MDQzN1x1MDQzNFx1MDQzMFx1MDQzQlx1MDQzNVx1MDQzQVx1MDQzMC4gXHUwNDFDXHUwNDMwXHUwNDMzXHUwNDNEXHUwNDM4XHUwNDQyICs3MCwgKzE1JSBcdUQ4M0VcdURENTUuJyxcbiAgICByYXJpdHk6ICdjb21tb24nLFxuICAgIHByaWNlOiAxMDAsXG4gICAgZnVyQ29sb3I6ICcjZmZiZTk4JyxcbiAgICBiZWxseUNvbG9yOiAnI2ZmZjVlYicsXG4gICAgZWFySW5uZXJDb2xvcjogJyNmZjhmYTMnLFxuICAgIGV5ZUNvbG9yOiAnIzVlNTAzZicsXG4gICAgYWNjZXNzb3J5OiAnYm93JyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZjVjOGEnLFxuICAgIHBlcmtzOiB7IG1hZ25ldEJvbnVzOiA3MCwgY29pbk11bHQ6IDAuMTUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hhZG93X2NhdCcsXG4gICAgbmFtZTogJ1x1MDQyMlx1MDQzNVx1MDQzRFx1MDQ0QycsXG4gICAgdGl0bGU6ICdcdTA0MURcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDQ1XHUwNDNFXHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBJyxcbiAgICBkZXNjOiAnXHUwNDIzXHUwNDMzXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFLVx1MDQ0N1x1MDQ1MVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzdcdTA0MzBcdTA0NEZcdTA0NDYuICsxNSUgXHUwNDQ4XHUwNDMwXHUwNDNEXHUwNDQxIFx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzMCAoMlx1MDBENyBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QpLicsXG4gICAgcmFyaXR5OiAnY29tbW9uJyxcbiAgICBwcmljZTogMTIwLFxuICAgIGZ1ckNvbG9yOiAnIzJiMmQ0MicsXG4gICAgYmVsbHlDb2xvcjogJyM0YTRlNjknLFxuICAgIGVhcklubmVyQ29sb3I6ICcjYzkxODRhJyxcbiAgICBleWVDb2xvcjogJyNmZmQxNjYnLFxuICAgIGFjY2Vzc29yeTogJ2JhbmRhbmEnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnI2Q5MDQyOScsXG4gICAgcGVya3M6IHsgY3JpdENoYW5jZTogMC4xNSwgc3BlZWRNdWx0OiAwLjA4IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21pbnR5JyxcbiAgICBuYW1lOiAnXHUwNDFDXHUwNDRGXHUwNDQyXHUwNDNBXHUwNDMwJyxcbiAgICB0aXRsZTogJ1x1MDQyMVx1MDQzMlx1MDQzNVx1MDQzNlx1MDQzOFx1MDQzOSBcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDAnLFxuICAgIGRlc2M6ICdcdTA0MUNcdTA0NEZcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDQzXHUwNDQ4XHUwNDM4XHUwNDQxXHUwNDQyXHUwNDM4XHUwNDNBLiArMTIlIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0M0VcdTA0NDBcdTA0NDNcdTA0MzZcdTA0MzhcdTA0NEYuJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMTUwLFxuICAgIGZ1ckNvbG9yOiAnIzgwZWQ5OScsXG4gICAgYmVsbHlDb2xvcjogJyNlOWZmZGInLFxuICAgIGVhcklubmVyQ29sb3I6ICcjNTdjYzk5JyxcbiAgICBleWVDb2xvcjogJyMxYjQzMzInLFxuICAgIGFjY2Vzc29yeTogJ2dsYXNzZXMnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnIzIyNTc3YScsXG4gICAgcGVya3M6IHsgZmlyZVJhdGVNdWx0OiAwLjEyLCBqdW1wTXVsdDogMC4wNiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJhbWVsJyxcbiAgICBuYW1lOiAnXHUwNDFBXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNDXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNBXHUwNDMwJyxcbiAgICB0aXRsZTogJ1x1MDQyMVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0M0NcdTA0MzBcdTA0M0QnLFxuICAgIGRlc2M6ICdcdTA0MUZcdTA0NDBcdTA0MzhcdTA0M0RcdTA0M0VcdTA0NDFcdTA0MzhcdTA0NDIgXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDQ3XHUwNDQzISArMTUlIFx1RDgzRVx1REQ1NSBcdTA0MzggXHUwNDNDXHUwNDMwXHUwNDMzXHUwNDNEXHUwNDM4XHUwNDQyICs1NS4nLFxuICAgIHJhcml0eTogJ3JhcmUnLFxuICAgIHByaWNlOiAxODAsXG4gICAgZnVyQ29sb3I6ICcjZGRhMTVlJyxcbiAgICBiZWxseUNvbG9yOiAnI2ZlZmFlMCcsXG4gICAgZWFySW5uZXJDb2xvcjogJyNmZmI1YTcnLFxuICAgIGV5ZUNvbG9yOiAnIzZjNTg0YycsXG4gICAgYWNjZXNzb3J5OiAnYm93JyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZjlmMWMnLFxuICAgIHBlcmtzOiB7IGNvaW5NdWx0OiAwLjE1LCBtYWduZXRCb251czogNTUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2t5X2JvbHQnLFxuICAgIG5hbWU6ICdcdTA0MUNcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzhcdTA0NEYnLFxuICAgIHRpdGxlOiAnXHUwNDFEXHUwNDM1XHUwNDMxXHUwNDM1XHUwNDQxXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MCcsXG4gICAgZGVzYzogJ1x1MDQyRFx1MDQzQlx1MDQzNVx1MDQzQVx1MDQ0Mlx1MDQ0MFx1MDQzRS1cdTA0NDFcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDMwXHUwNDMzXHUwNDM1XHUwNDNEXHUwNDQyLiArMjIlIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0MzggKzEwJSBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMuJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMjEwLFxuICAgIGZ1ckNvbG9yOiAnIzQ4Y2FlNCcsXG4gICAgYmVsbHlDb2xvcjogJyNjYWYwZjgnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjMDA5NmM3JyxcbiAgICBleWVDb2xvcjogJyNmZmU2MDAnLFxuICAgIGFjY2Vzc29yeTogJ2dvZ2dsZXMnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnI2ZmYjcwMycsXG4gICAgcGVya3M6IHsgc3BlZWRNdWx0OiAwLjIyLCBmaXJlUmF0ZU11bHQ6IDAuMSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYWt1cmEnLFxuICAgIG5hbWU6ICdcdTA0MjFcdTA0MzBcdTA0M0FcdTA0NDNcdTA0NDBcdTA0MzAnLFxuICAgIHRpdGxlOiAnXHUwNDFCXHUwNDM1XHUwNDNGXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQyMFx1MDQzRVx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzdcdTA0MzBcdTA0NEZcdTA0NDYuICsxNiUgXHUwNDNGXHUwNDQwXHUwNDRCXHUwNDM2XHUwNDNFXHUwNDNBIFx1MDQzOCArMTIlIFx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ0Mi4nLFxuICAgIHJhcml0eTogJ3JhcmUnLFxuICAgIHByaWNlOiAyNDAsXG4gICAgZnVyQ29sb3I6ICcjZmZhZmNjJyxcbiAgICBiZWxseUNvbG9yOiAnI2ZmZjBmNScsXG4gICAgZWFySW5uZXJDb2xvcjogJyNmZjRkNmQnLFxuICAgIGV5ZUNvbG9yOiAnIzlkNGVkZCcsXG4gICAgYWNjZXNzb3J5OiAnYm93JyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZjRkNmQnLFxuICAgIHBlcmtzOiB7IGp1bXBNdWx0OiAwLjE2LCBjcml0Q2hhbmNlOiAwLjEyIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21vc3NfZ3VhcmQnLFxuICAgIG5hbWU6ICdcdTA0MTFcdTA0NDBcdTA0M0VcdTA0M0RcdTA0NEZcdTA0NDgnLFxuICAgIHRpdGxlOiAnXHUwNDFCXHUwNDM1XHUwNDQxXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzRFx1MDQzOFx1MDQzQScsXG4gICAgZGVzYzogJ1x1MDQxQVx1MDQ0MFx1MDQzNVx1MDQzRlx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDQxICsxIFx1Mjc2NFx1RkUwRiBcdTA0MzRcdTA0M0VcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0M0MgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDM0XHUwNDQ2XHUwNDM1XHUwNDNDIScsXG4gICAgcmFyaXR5OiAncmFyZScsXG4gICAgcHJpY2U6IDI4MCxcbiAgICBmdXJDb2xvcjogJyM1ODgxNTcnLFxuICAgIGJlbGx5Q29sb3I6ICcjZGFkN2NkJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2EzYjE4YScsXG4gICAgZXllQ29sb3I6ICcjMzQ0ZTQxJyxcbiAgICBhY2Nlc3Nvcnk6ICdzY2FyZicsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZTljNDZhJyxcbiAgICBwZXJrczogeyBleHRyYUxpdmVzOiAxIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhdmVuZGVyJyxcbiAgICBuYW1lOiAnXHUwNDFCXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwJyxcbiAgICB0aXRsZTogJ1x1MDQxQ1x1MDQzMFx1MDQzMyBcdTA0NDFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzknLFxuICAgIGRlc2M6ICdcdTA0MTJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDREXHUwNDNEXHUwNDM1XHUwNDQwXHUwNDMzXHUwNDM1XHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQ0OVx1MDQzOFx1MDQ0MiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzUgMjIgXHUwNDQxXHUwNDM1XHUwNDNBIScsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDMzMCxcbiAgICBmdXJDb2xvcjogJyNiODkyZmYnLFxuICAgIGJlbGx5Q29sb3I6ICcjZjNlOGZmJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2ZmNzBhNicsXG4gICAgZXllQ29sb3I6ICcjM2MwOTZjJyxcbiAgICBhY2Nlc3Nvcnk6ICdzdGFyX3BpbicsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmZkMTY2JyxcbiAgICBwZXJrczogeyBzaGllbGRJbnRlcnZhbFNlYzogMjIsIG1hZ25ldEJvbnVzOiA2MCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb3BwZXJfbWVjaCcsXG4gICAgbmFtZTogJ1x1MDQxMlx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzOFx1MDQzQScsXG4gICAgdGl0bGU6ICdcdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDAtXHUwNDNDXHUwNDM1XHUwNDQ1XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNBJyxcbiAgICBkZXNjOiAnXHUwNDFFXHUwNDQ3XHUwNDNBXHUwNDM4IFx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Ri4gKzIyJSBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgXHUwNDM4ICsxNSUgXHUwNDNBXHUwNDQwXHUwNDM4XHUwNDQyLicsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDM4MCxcbiAgICBmdXJDb2xvcjogJyNiYzZjMjUnLFxuICAgIGJlbGx5Q29sb3I6ICcjZmFlZGNkJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2Q0YTM3MycsXG4gICAgZXllQ29sb3I6ICcjMDBiNGQ4JyxcbiAgICBhY2Nlc3Nvcnk6ICdnb2dnbGVzJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZmQxNjYnLFxuICAgIHBlcmtzOiB7IGZpcmVSYXRlTXVsdDogMC4yMiwgY3JpdENoYW5jZTogMC4xNSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdmcm9zdGJpdGUnLFxuICAgIG5hbWU6ICdcdTA0MThcdTA0M0RcdTA0MzVcdTA0MzknLFxuICAgIHRpdGxlOiAnXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzQlx1MDQ0Q1x1MDQzNFx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQxQlx1MDQzNVx1MDQzNFx1MDQ0Rlx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0MzBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIuIFx1MDQyOVx1MDQzOFx1MDQ0MiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzUgMjAgXHUwNDQxXHUwNDM1XHUwNDNBIFx1MDQzOCArMTQlIFx1MDQzRlx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzRVx1MDQzQS4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA0MzAsXG4gICAgZnVyQ29sb3I6ICcjOTBlMGVmJyxcbiAgICBiZWxseUNvbG9yOiAnI2YwZmFmZicsXG4gICAgZWFySW5uZXJDb2xvcjogJyMwMGI0ZDgnLFxuICAgIGV5ZUNvbG9yOiAnIzAzMDQ1ZScsXG4gICAgYWNjZXNzb3J5OiAnc2NhcmYnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnIzAwNzdiNicsXG4gICAgcGVya3M6IHsgc2hpZWxkSW50ZXJ2YWxTZWM6IDIwLCBqdW1wTXVsdDogMC4xNCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbWJlcl9wYXcnLFxuICAgIG5hbWU6ICdcdTA0MThcdTA0NDFcdTA0M0FcdTA0NDBcdTA0MzAnLFxuICAgIHRpdGxlOiAnXHUwNDEyXHUwNDQzXHUwNDNCXHUwNDNBXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQzMVx1MDQzRVx1MDQzNVx1MDQ0NicsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQ0Qlx1MDQzQlx1MDQzMFx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzOSBcdTA0M0NcdTA0MzVcdTA0NDUhICsyNSUgXHUwNDNBXHUwNDQwXHUwNDM4XHUwNDQyIFx1MDQzOCArMTglIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA0OTAsXG4gICAgZnVyQ29sb3I6ICcjZTg1ZDA0JyxcbiAgICBiZWxseUNvbG9yOiAnI2ZmYmEwOCcsXG4gICAgZWFySW5uZXJDb2xvcjogJyNkMDAwMDAnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZjNiMCcsXG4gICAgYWNjZXNzb3J5OiAnYmFuZGFuYScsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmZiYTA4JyxcbiAgICBwZXJrczogeyBjcml0Q2hhbmNlOiAwLjI1LCBmaXJlUmF0ZU11bHQ6IDAuMTggfSxcbiAgfSxcbiAge1xuICAgIGlkOiAncHJvZmVzc29yJyxcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDQ0XHUwNDM1XHUwNDQxXHUwNDQxXHUwNDNFXHUwNDQwIFx1MDQxQ1x1MDQ0M1x1MDQ0MCcsXG4gICAgdGl0bGU6ICdcdTA0MjNcdTA0NDdcdTA0NTFcdTA0M0RcdTA0NEJcdTA0MzktXHUwNDQ0XHUwNDM4XHUwNDM3XHUwNDM4XHUwNDNBJyxcbiAgICBkZXNjOiAnXHUwNDFDXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNBXHUwNDNCXHUwNDRDIFx1MDQzM1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0Ri4gXHUwNDFDXHUwNDMwXHUwNDMzXHUwNDNEXHUwNDM4XHUwNDQyICsxMjAgXHUwNDM4ICsyMCUgXHVEODNFXHVERDU1IScsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDU0MCxcbiAgICBmdXJDb2xvcjogJyM2Yzc1N2QnLFxuICAgIGJlbGx5Q29sb3I6ICcjZTllY2VmJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2FkYjViZCcsXG4gICAgZXllQ29sb3I6ICcjMWQzNTU3JyxcbiAgICBhY2Nlc3Nvcnk6ICdtb25vY2xlJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZmQxNjYnLFxuICAgIHBlcmtzOiB7IG1hZ25ldEJvbnVzOiAxMjAsIGNvaW5NdWx0OiAwLjIgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY3liZXJfemVybycsXG4gICAgbmFtZTogJ1x1MDQxMFx1MDQzM1x1MDQzNVx1MDQzRFx1MDQ0MiBcdTA0MTdcdTA0MzVcdTA0NDBcdTA0M0UnLFxuICAgIHRpdGxlOiAnXHUwNDFBXHUwNDM4XHUwNDMxXHUwNDM1XHUwNDQwLVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQzNVx1MDQzNFx1MDQ0N1x1MDQzOFx1MDQzQScsXG4gICAgZGVzYzogJ1x1MDQxRFx1MDQzNVx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0MzJcdTA0MzhcdTA0MzdcdTA0M0VcdTA0NDAuICsyNSUgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLCArMjAlIFx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ0Mi4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA2MDAsXG4gICAgZnVyQ29sb3I6ICcjMWQzNTU3JyxcbiAgICBiZWxseUNvbG9yOiAnIzQ1N2I5ZCcsXG4gICAgZWFySW5uZXJDb2xvcjogJyMwMGY1ZDQnLFxuICAgIGV5ZUNvbG9yOiAnIzAwZjVkNCcsXG4gICAgYWNjZXNzb3J5OiAndmlzb3InLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnIzAwZjVkNCcsXG4gICAgcGVya3M6IHsgc3BlZWRNdWx0OiAwLjI1LCBjcml0Q2hhbmNlOiAwLjIgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXN0cm9fbHVuYScsXG4gICAgbmFtZTogJ1x1MDQxQlx1MDQ0M1x1MDQzRFx1MDQzMCcsXG4gICAgdGl0bGU6ICdcdTA0MTdcdTA0MzJcdTA0NTFcdTA0MzdcdTA0MzRcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQ1x1MDQzNVx1MDQ0NS4gKzIyJSBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0VcdTA0M0EgXHUwNDM4IFx1MDQ0OVx1MDQzOFx1MDQ0MiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzUgMTggXHUwNDQxXHUwNDM1XHUwNDNBLicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogNzAwLFxuICAgIGZ1ckNvbG9yOiAnIzcyMDliNycsXG4gICAgYmVsbHlDb2xvcjogJyNlMGFhZmYnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjZjcyNTg1JyxcbiAgICBleWVDb2xvcjogJyM0Y2M5ZjAnLFxuICAgIGFjY2Vzc29yeTogJ2FudGVubmEnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnIzRjYzlmMCcsXG4gICAgcGVya3M6IHsganVtcE11bHQ6IDAuMjIsIHNoaWVsZEludGVydmFsU2VjOiAxOCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdnb2xkX2Jhcm9uJyxcbiAgICBuYW1lOiAnXHUwNDExXHUwNDMwXHUwNDQwXHUwNDNFXHUwNDNEIFx1MDQxQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQ0QycsXG4gICAgdGl0bGU6ICdcdTA0MUNcdTA0MzBcdTA0MzNcdTA0M0RcdTA0MzBcdTA0NDIgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDRGJyxcbiAgICBkZXNjOiAnXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzN1x1MDQzMFx1MDQ0Rlx1MDQ0NiEgKzMwJSBcdUQ4M0VcdURENTUgXHUwNDM4IFx1MDQzQ1x1MDQzMFx1MDQzM1x1MDQzRFx1MDQzOFx1MDQ0MiArMTQwLicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogNzgwLFxuICAgIGZ1ckNvbG9yOiAnI2ZmYjcwMycsXG4gICAgYmVsbHlDb2xvcjogJyNmZmY4ZDYnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjZmI4NTAwJyxcbiAgICBleWVDb2xvcjogJyM1YzJjMDYnLFxuICAgIGFjY2Vzc29yeTogJ21vbm9jbGUnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnI2ZmZmZmZicsXG4gICAgcGVya3M6IHsgY29pbk11bHQ6IDAuMywgbWFnbmV0Qm9udXM6IDE0MCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICd2YWxreXJpZScsXG4gICAgbmFtZTogJ1x1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzOFx1MDQ0MFx1MDQzOFx1MDQ0RicsXG4gICAgdGl0bGU6ICdcdTA0MUFcdTA0NDBcdTA0NEJcdTA0M0JcdTA0MzBcdTA0NDJcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDM2JyxcbiAgICBkZXNjOiAnKzEgXHUyNzY0XHVGRTBGIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzNFx1MDQ0Nlx1MDQzNSwgXHUwNDQ5XHUwNDM4XHUwNDQyIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQ0Qlx1MDQzNSAxOCBcdTA0NDFcdTA0MzVcdTA0M0EsICsxNSUgXHUwNDNGXHUwNDQwXHUwNDRCXHUwNDM2XHUwNDNFXHUwNDNBIScsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogODgwLFxuICAgIGZ1ckNvbG9yOiAnI2VkZjZmOScsXG4gICAgYmVsbHlDb2xvcjogJyNmZmRkZDInLFxuICAgIGVhcklubmVyQ29sb3I6ICcjZTI5NTc4JyxcbiAgICBleWVDb2xvcjogJyMwMDZkNzcnLFxuICAgIGFjY2Vzc29yeTogJ2hhbG9fbWluaScsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmZkMTY2JyxcbiAgICBwZXJrczogeyBleHRyYUxpdmVzOiAxLCBzaGllbGRJbnRlcnZhbFNlYzogMTgsIGp1bXBNdWx0OiAwLjE1IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BoYW50b21feCcsXG4gICAgbmFtZTogJ1x1MDQyNFx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0MThcdTA0M0FcdTA0NDEnLFxuICAgIHRpdGxlOiAnXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDQwXHUwNDMwXHUwNDNBIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCcsXG4gICAgZGVzYzogJyszMCUgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLCArMzAlIFx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ0MiwgKzIwJSBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMhJyxcbiAgICByYXJpdHk6ICdsZWdlbmRhcnknLFxuICAgIHByaWNlOiA5ODAsXG4gICAgZnVyQ29sb3I6ICcjMTAwMDJiJyxcbiAgICBiZWxseUNvbG9yOiAnIzNjMDk2YycsXG4gICAgZWFySW5uZXJDb2xvcjogJyNlMGFhZmYnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmNGRmMCcsXG4gICAgYWNjZXNzb3J5OiAnY2FwZScsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmY0ZGYwJyxcbiAgICBwZXJrczogeyBzcGVlZE11bHQ6IDAuMywgY3JpdENoYW5jZTogMC4zLCBmaXJlUmF0ZU11bHQ6IDAuMiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbWVyYWxkX3NhZ2UnLFxuICAgIG5hbWU6ICdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzQnLFxuICAgIHRpdGxlOiAnXHUwNDFDXHUwNDQzXHUwNDM0XHUwNDQwXHUwNDM1XHUwNDQ2IFx1MDQzNFx1MDQzNlx1MDQ0M1x1MDQzRFx1MDQzM1x1MDQzQlx1MDQzNVx1MDQzOScsXG4gICAgZGVzYzogJysxIFx1Mjc2NFx1RkUwRiBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzRcdTA0NDZcdTA0MzUsICsyNSUgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLCArMTUlIFx1RDgzRVx1REQ1NS4nLFxuICAgIHJhcml0eTogJ2xlZ2VuZGFyeScsXG4gICAgcHJpY2U6IDExMDAsXG4gICAgZnVyQ29sb3I6ICcjMDZkNmEwJyxcbiAgICBiZWxseUNvbG9yOiAnI2Q4ZjNkYycsXG4gICAgZWFySW5uZXJDb2xvcjogJyMxMThhYjInLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZDE2NicsXG4gICAgYWNjZXNzb3J5OiAnZWFycmluZ3MnLFxuICAgIGFjY2Vzc29yeUNvbG9yOiAnI2ZmZDE2NicsXG4gICAgcGVya3M6IHsgZXh0cmFMaXZlczogMSwgZmlyZVJhdGVNdWx0OiAwLjI1LCBjb2luTXVsdDogMC4xNSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzb2xhcl9mbGFyZScsXG4gICAgbmFtZTogJ1x1MDQyMVx1MDQzRVx1MDQzQlx1MDQ0Rlx1MDQ0MFx1MDQzOFx1MDQ0MScsXG4gICAgdGl0bGU6ICdcdTA0MTRcdTA0MzhcdTA0NDJcdTA0NEYgXHUwNDIxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQ2XHUwNDMwJyxcbiAgICBkZXNjOiAnKzM1JSBcdTA0M0FcdTA0NDBcdTA0MzhcdTA0NDIsICsyMiUgXHUwNDNGXHUwNDQwXHUwNDRCXHUwNDM2XHUwNDNFXHUwNDNBLCBcdTA0NDlcdTA0MzhcdTA0NDIgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDRCXHUwNDM1IDE2IFx1MDQ0MVx1MDQzNVx1MDQzQSEnLFxuICAgIHJhcml0eTogJ215dGhpYycsXG4gICAgcHJpY2U6IDEzNTAsXG4gICAgZnVyQ29sb3I6ICcjZmY5ZjFjJyxcbiAgICBiZWxseUNvbG9yOiAnI2ZmZjViOCcsXG4gICAgZWFySW5uZXJDb2xvcjogJyNmZjRkNmQnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZmZmZicsXG4gICAgYWNjZXNzb3J5OiAnY3Jvd25fbWluaScsXG4gICAgYWNjZXNzb3J5Q29sb3I6ICcjZmZkNzAwJyxcbiAgICBwZXJrczogeyBjcml0Q2hhbmNlOiAwLjM1LCBqdW1wTXVsdDogMC4yMiwgc2hpZWxkSW50ZXJ2YWxTZWM6IDE2IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25lYnVsYV9jYXQnLFxuICAgIG5hbWU6ICdcdTA0MURcdTA0MzVcdTA0MzFcdTA0NDNcdTA0M0JcdTA0MzAnLFxuICAgIHRpdGxlOiAnXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQ0Mlx1MDQ0M1x1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCcsXG4gICAgZGVzYzogJ1x1MDQyRFx1MDQzQVx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQzN1x1MDQzOFx1MDQzMiBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwISArMjglIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QywgKzMwJSBcdTA0M0FcdTA0NDBcdTA0MzhcdTA0NDIsIFx1MDQzQ1x1MDQzMFx1MDQzM1x1MDQzRFx1MDQzOFx1MDQ0MiArMTMwLicsXG4gICAgcmFyaXR5OiAnbXl0aGljJyxcbiAgICBwcmljZTogMTUwMCxcbiAgICBicE9ubHk6IHRydWUsXG4gICAgZnVyQ29sb3I6ICcjNDgwY2E4JyxcbiAgICBiZWxseUNvbG9yOiAnI2I1MTc5ZScsXG4gICAgZWFySW5uZXJDb2xvcjogJyM0Y2M5ZjAnLFxuICAgIGV5ZUNvbG9yOiAnIzcyZWZkZCcsXG4gICAgYWNjZXNzb3J5OiAnaGFsb19taW5pJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyM0Y2M5ZjAnLFxuICAgIHBlcmtzOiB7IGZpcmVSYXRlTXVsdDogMC4yOCwgY3JpdENoYW5jZTogMC4zLCBtYWduZXRCb251czogMTMwIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RpdGFuX2J1bm55JyxcbiAgICBuYW1lOiAnXHUwNDIyXHUwNDM4XHUwNDQyXHUwNDMwXHUwNDNEJyxcbiAgICB0aXRsZTogJ1x1MDQxRFx1MDQzNVx1MDQ0MVx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQ0OFx1MDQzOFx1MDQzQ1x1MDQ0Qlx1MDQzOSBcdTA0MzNcdTA0MzVcdTA0NDBcdTA0M0VcdTA0MzknLFxuICAgIGRlc2M6ICdcdTA0MkRcdTA0M0FcdTA0NDFcdTA0M0FcdTA0M0JcdTA0NEVcdTA0MzdcdTA0MzhcdTA0MzIgXHUwNDExXHUwNDMwXHUwNDQyXHUwNDQyXHUwNDNCLVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMCEgKzIgXHUyNzY0XHVGRTBGIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzNFx1MDQ0Nlx1MDQzMCwgXHUwNDQ5XHUwNDM4XHUwNDQyIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQ0Qlx1MDQzNSAxNCBcdTA0NDFcdTA0MzVcdTA0M0EhJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAxNjUwLFxuICAgIGJwT25seTogdHJ1ZSxcbiAgICBmdXJDb2xvcjogJyMzYTg2ZmYnLFxuICAgIGJlbGx5Q29sb3I6ICcjZTBmYmZjJyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2ZmYmUwYicsXG4gICAgZXllQ29sb3I6ICcjZmYwMDZlJyxcbiAgICBhY2Nlc3Nvcnk6ICdjYXBlJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZjAwNmUnLFxuICAgIHBlcmtzOiB7IGV4dHJhTGl2ZXM6IDIsIHNoaWVsZEludGVydmFsU2VjOiAxNCwganVtcE11bHQ6IDAuMTQgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2hyb25vX2hhcmUnLFxuICAgIG5hbWU6ICdcdTA0MjVcdTA0NDBcdTA0M0VcdTA0M0RcdTA0M0VcdTA0NDEnLFxuICAgIHRpdGxlOiAnXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwIFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQzOCcsXG4gICAgZGVzYzogJyszMCUgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLCArMjUlIFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QywgKzIwJSBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0VcdTA0M0EhJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAxODUwLFxuICAgIGZ1ckNvbG9yOiAnI2UwYWFmZicsXG4gICAgYmVsbHlDb2xvcjogJyNmZmZmZmYnLFxuICAgIGVhcklubmVyQ29sb3I6ICcjN2IyY2JmJyxcbiAgICBleWVDb2xvcjogJyNmZmQ3MDAnLFxuICAgIGFjY2Vzc29yeTogJ3Zpc29yJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZmQ3MDAnLFxuICAgIHBlcmtzOiB7IGZpcmVSYXRlTXVsdDogMC4zLCBzcGVlZE11bHQ6IDAuMjUsIGp1bXBNdWx0OiAwLjIgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYWJzb2x1dGVfZW1wZXJvcicsXG4gICAgbmFtZTogJ1x1MDQxOFx1MDQzQ1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQzRVx1MDQ0MCBcdTA0MUZcdTA0NDNcdTA0NDhcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzhcdTA0M0EnLFxuICAgIHRpdGxlOiAnXHUwNDFCXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDMwIDQwIFx1MDQ0RFx1MDQ0Mlx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzOScsXG4gICAgZGVzYzogJysxIFx1Mjc2NFx1RkUwRiwgXHUwNDQ5XHUwNDM4XHUwNDQyIDEyXHUwNDQxLCArNDAlIFx1MDQzQVx1MDQ0MFx1MDQzOFx1MDQ0MiwgKzI1JSBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0VcdTA0M0EsICszNSUgXHVEODNFXHVERDU1IScsXG4gICAgcmFyaXR5OiAnbXl0aGljJyxcbiAgICBwcmljZTogMjUwMCxcbiAgICBmdXJDb2xvcjogJyNmZmQ3MDAnLFxuICAgIGJlbGx5Q29sb3I6ICcjZmZmYmU2JyxcbiAgICBlYXJJbm5lckNvbG9yOiAnI2ZmNWM4YScsXG4gICAgZXllQ29sb3I6ICcjNzIwOWI3JyxcbiAgICBhY2Nlc3Nvcnk6ICdjcm93bl9taW5pJyxcbiAgICBhY2Nlc3NvcnlDb2xvcjogJyNmZjNiNWMnLFxuICAgIHBlcmtzOiB7XG4gICAgICBleHRyYUxpdmVzOiAxLFxuICAgICAgc2hpZWxkSW50ZXJ2YWxTZWM6IDEyLFxuICAgICAgY3JpdENoYW5jZTogMC40LFxuICAgICAganVtcE11bHQ6IDAuMjUsXG4gICAgICBjb2luTXVsdDogMC4zNSxcbiAgICAgIG1hZ25ldEJvbnVzOiAxNTAsXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBR0VOVFM6IFJlY29yZDxBZ2VudElkLCBBZ2VudERlZj4gPSBPYmplY3QuZnJvbUVudHJpZXMoXG4gIEFHRU5UU19MSVNULm1hcCgoYSkgPT4gW2EuaWQsIGFdKSxcbik7XG5cbmV4cG9ydCBjb25zdCBBR0VOVF9PUkRFUjogQWdlbnRJZFtdID0gQUdFTlRTX0xJU1QubWFwKChhKSA9PiBhLmlkKTtcbiIsICJpbXBvcnQgeyBCYXR0bGVQYXNzVGllciB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEJQX1BSRU1JVU1fUFJJQ0UgPSA2NTA7XG5leHBvcnQgY29uc3QgQlBfWFBfUEVSX1RJRVIgPSAzMjA7XG5leHBvcnQgY29uc3QgQlBfTUFYX1RJRVIgPSAzMDtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFhwRm9yTGV2ZWwobGV2ZWw6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGx2ID0gTWF0aC5tYXgoMSwgbGV2ZWwpO1xuICByZXR1cm4gTWF0aC5mbG9vcigxODAgKyAobHYgLSAxKSAqIDExMCArIE1hdGgucG93KGx2IC0gMSwgMS40NSkgKiAzMik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCYXR0bGVQYXNzVGllcihicFhwOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5taW4oQlBfTUFYX1RJRVIsIE1hdGguZmxvb3IoTWF0aC5tYXgoMCwgYnBYcCkgLyBCUF9YUF9QRVJfVElFUikgKyAxKTtcbn1cblxuZXhwb3J0IGNvbnN0IEJBVFRMRV9QQVNTX1RJRVJTOiBCYXR0bGVQYXNzVGllcltdID0gW1xuICB7IHRpZXI6IDEsIGZyZWU6IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiAxMiwgbGFiZWw6ICcxMiBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiAyNSwgbGFiZWw6ICcyNSBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiAyLCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMTUsIGxhYmVsOiAnMTUgXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICd3ZWFwb24nLCBpdGVtSWQ6ICdjYXJyb3RfdHdpbicsIGxhYmVsOiAnXHUwNDFGXHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzOCcgfSB9LFxuICB7IHRpZXI6IDMsIGZyZWU6IHsgdHlwZTogJ291dGZpdCcsIGl0ZW1JZDogJ2JlZV9zdWl0JywgbGFiZWw6ICdcdTA0MUZcdTA0NDdcdTA0MzVcdTA0M0JcdTA0MzAtXHUwNDEzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDMwJyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMzUsIGxhYmVsOiAnMzUgXHVEODNFXHVERDU1JyB9IH0sXG4gIHsgdGllcjogNCwgZnJlZTogeyB0eXBlOiAnY29pbnMnLCBhbW91bnQ6IDE4LCBsYWJlbDogJzE4IFx1RDgzRVx1REQ1NScgfSwgcHJlbWl1bTogeyB0eXBlOiAnYWdlbnQnLCBpdGVtSWQ6ICdwZWFjaCcsIGxhYmVsOiAnXHUwNDEwXHUwNDMzXHUwNDM1XHUwNDNEXHUwNDQyIFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzQScgfSB9LFxuICB7IHRpZXI6IDUsIGZyZWU6IHsgdHlwZTogJ3dlYXBvbicsIGl0ZW1JZDogJ2ljZV9zaGFyZCcsIGxhYmVsOiAnXHUwNDFCXHUwNDM1XHUwNDM0XHUwNDRGXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzOFx1MDQzM1x1MDQzQlx1MDQ0QicgfSwgcHJlbWl1bTogeyB0eXBlOiAnb3V0Zml0JywgaXRlbUlkOiAnc3Rhcl93aXphcmQnLCBsYWJlbDogJ1x1MDQxN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MUNcdTA0MzBcdTA0MzMnIH0gfSxcbiAgeyB0aWVyOiA2LCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMjIsIGxhYmVsOiAnMjIgXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogNDUsIGxhYmVsOiAnNDUgXHVEODNFXHVERDU1JyB9IH0sXG4gIHsgdGllcjogNywgZnJlZTogeyB0eXBlOiAnYWdlbnQnLCBpdGVtSWQ6ICdtaW50eScsIGxhYmVsOiAnXHUwNDEwXHUwNDMzXHUwNDM1XHUwNDNEXHUwNDQyIFx1MDQxQ1x1MDQ0Rlx1MDQ0Mlx1MDQzQVx1MDQzMCcgfSwgcHJlbWl1bTogeyB0eXBlOiAnd2VhcG9uJywgaXRlbUlkOiAnbGlnaHRuaW5nX2FyYycsIGxhYmVsOiAnXHUwNDEzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzMCcgfSB9LFxuICB7IHRpZXI6IDgsIGZyZWU6IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiAyNiwgbGFiZWw6ICcyNiBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA1NSwgbGFiZWw6ICc1NSBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiA5LCBmcmVlOiB7IHR5cGU6ICdvdXRmaXQnLCBpdGVtSWQ6ICdwaXJhdGVfc2t5JywgbGFiZWw6ICdcdTA0MUZcdTA0MzhcdTA0NDBcdTA0MzBcdTA0NDIgXHUwNDFFXHUwNDMxXHUwNDNCXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyJyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdhZ2VudCcsIGl0ZW1JZDogJ2xhdmVuZGVyJywgbGFiZWw6ICdcdTA0MTBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDFCXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwJyB9IH0sXG4gIHsgdGllcjogMTAsIGZyZWU6IHsgdHlwZTogJ3dlYXBvbicsIGl0ZW1JZDogJ2Jvb21lcmFuZ19ibGFkZScsIGxhYmVsOiAnXHUwNDExXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDMzLVx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MicgfSwgcHJlbWl1bTogeyB0eXBlOiAnb3V0Zml0JywgaXRlbUlkOiAnYXN0cm9fb21lZ2EnLCBsYWJlbDogJ1x1MDQxMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzMFx1MDQzMlx1MDQ0MiBcdTA0MUVcdTA0M0NcdTA0MzVcdTA0MzNcdTA0MzAnIH0gfSxcbiAgeyB0aWVyOiAxMSwgZnJlZTogeyB0eXBlOiAnY29pbnMnLCBhbW91bnQ6IDMwLCBsYWJlbDogJzMwIFx1RDgzRVx1REQ1NScgfSwgcHJlbWl1bTogeyB0eXBlOiAnY29pbnMnLCBhbW91bnQ6IDY1LCBsYWJlbDogJzY1IFx1RDgzRVx1REQ1NScgfSB9LFxuICB7IHRpZXI6IDEyLCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMzQsIGxhYmVsOiAnMzQgXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICd3ZWFwb24nLCBpdGVtSWQ6ICdkdWFsX2xhc2VyJywgbGFiZWw6ICdcdTA0MTRcdTA0MzJcdTA0M0VcdTA0MzlcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwJyB9IH0sXG4gIHsgdGllcjogMTMsIGZyZWU6IHsgdHlwZTogJ2FnZW50JywgaXRlbUlkOiAnc2t5X2JvbHQnLCBsYWJlbDogJ1x1MDQxMFx1MDQzM1x1MDQzNVx1MDQzRFx1MDQ0MiBcdTA0MUNcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzhcdTA0NEYnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA3NSwgbGFiZWw6ICc3NSBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiAxNCwgZnJlZTogeyB0eXBlOiAnY29pbnMnLCBhbW91bnQ6IDM4LCBsYWJlbDogJzM4IFx1RDgzRVx1REQ1NScgfSwgcHJlbWl1bTogeyB0eXBlOiAnb3V0Zml0JywgaXRlbUlkOiAnY3liZXJfcHVuaycsIGxhYmVsOiAnXHUwNDFBXHUwNDM4XHUwNDMxXHUwNDM1XHUwNDQwLVx1MDQxRlx1MDQzMFx1MDQzRFx1MDQzQScgfSB9LFxuICB7IHRpZXI6IDE1LCBmcmVlOiB7IHR5cGU6ICd3ZWFwb24nLCBpdGVtSWQ6ICdtaW5pX3JvY2tldCcsIGxhYmVsOiAnXHUwNDFDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQzMCcgfSwgcHJlbWl1bTogeyB0eXBlOiAnYWdlbnQnLCBpdGVtSWQ6ICduZWJ1bGFfY2F0JywgbGFiZWw6ICdcdTA0MTBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDFEXHUwNDM1XHUwNDMxXHUwNDQzXHUwNDNCXHUwNDMwJyB9IH0sXG4gIHsgdGllcjogMTYsIGZyZWU6IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA0MiwgbGFiZWw6ICc0MiBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA4NSwgbGFiZWw6ICc4NSBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiAxNywgZnJlZTogeyB0eXBlOiAnb3V0Zml0JywgaXRlbUlkOiAnbmVvbl9kaicsIGxhYmVsOiAnXHUwNDFEXHUwNDM1XHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQxNFx1MDQzOFx1MDQzNFx1MDQzNlx1MDQzNVx1MDQzOScgfSwgcHJlbWl1bTogeyB0eXBlOiAnd2VhcG9uJywgaXRlbUlkOiAnYmVlX3N3YXJtJywgbGFiZWw6ICdcdTA0MjBcdTA0M0VcdTA0MzkgXHUwNDNDXHUwNDM4XHUwNDNEXHUwNDM4LVx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0MicgfSB9LFxuICB7IHRpZXI6IDE4LCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogNDgsIGxhYmVsOiAnNDggXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogOTUsIGxhYmVsOiAnOTUgXHVEODNFXHVERDU1JyB9IH0sXG4gIHsgdGllcjogMTksIGZyZWU6IHsgdHlwZTogJ2FnZW50JywgaXRlbUlkOiAnZnJvc3RiaXRlJywgbGFiZWw6ICdcdTA0MTBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDE4XHUwNDNEXHUwNDM1XHUwNDM5JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdvdXRmaXQnLCBpdGVtSWQ6ICdkcmFnb25fZmlyZScsIGxhYmVsOiAnXHUwNDFFXHUwNDMzXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQxNFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzRCcgfSB9LFxuICB7IHRpZXI6IDIwLCBmcmVlOiB7IHR5cGU6ICd3ZWFwb24nLCBpdGVtSWQ6ICdvcmJpdF9jaGFrcmFtJywgbGFiZWw6ICdcdTA0MUVcdTA0NDBcdTA0MzFcdTA0MzhcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDNBXHUwNDM4JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICd3ZWFwb24nLCBpdGVtSWQ6ICdyYWluYm93X3ByaXNtJywgbGFiZWw6ICdcdTA0MjBcdTA0MzBcdTA0MzRcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDNDXHUwNDMwJyB9IH0sXG4gIHsgdGllcjogMjEsIGZyZWU6IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA1NSwgbGFiZWw6ICc1NSBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiAxMTAsIGxhYmVsOiAnMTEwIFx1RDgzRVx1REQ1NScgfSB9LFxuICB7IHRpZXI6IDIyLCBmcmVlOiB7IHR5cGU6ICdvdXRmaXQnLCBpdGVtSWQ6ICdzYW11cmFpX3JlZCcsIGxhYmVsOiAnXHUwNDIxXHUwNDMwXHUwNDNDXHUwNDQzXHUwNDQwXHUwNDMwXHUwNDM5IFx1MDQxN1x1MDQzMFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzMCcgfSwgcHJlbWl1bTogeyB0eXBlOiAnYWdlbnQnLCBpdGVtSWQ6ICd2YWxreXJpZScsIGxhYmVsOiAnXHUwNDEwXHUwNDMzXHUwNDM1XHUwNDNEXHUwNDQyIFx1MDQxMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzOFx1MDQ0MFx1MDQzOFx1MDQ0RicgfSB9LFxuICB7IHRpZXI6IDIzLCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogNjIsIGxhYmVsOiAnNjIgXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMTI1LCBsYWJlbDogJzEyNSBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiAyNCwgZnJlZTogeyB0eXBlOiAnd2VhcG9uJywgaXRlbUlkOiAndGVzbGFfc3Rvcm0nLCBsYWJlbDogJ1x1MDQyOFx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzQyBcdTA0MjJcdTA0MzVcdTA0NDFcdTA0M0JcdTA0NEInIH0sIHByZW1pdW06IHsgdHlwZTogJ291dGZpdCcsIGl0ZW1JZDogJ3JhaW5ib3dfc2xpbWUnLCBsYWJlbDogJ1x1MDQyMFx1MDQzMFx1MDQzNFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MUZcdTA0NDBcdTA0MzhcdTA0MzdcdTA0NDBcdTA0MzBcdTA0M0EnIH0gfSxcbiAgeyB0aWVyOiAyNSwgZnJlZTogeyB0eXBlOiAnYWdlbnQnLCBpdGVtSWQ6ICdhc3Ryb19sdW5hJywgbGFiZWw6ICdcdTA0MTBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDFCXHUwNDQzXHUwNDNEXHUwNDMwJyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdhZ2VudCcsIGl0ZW1JZDogJ3RpdGFuX2J1bm55JywgbGFiZWw6ICdcdTA0MTBcdTA0MzNcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDIyXHUwNDM4XHUwNDQyXHUwNDMwXHUwNDNEJyB9IH0sXG4gIHsgdGllcjogMjYsIGZyZWU6IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiA3MiwgbGFiZWw6ICc3MiBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ2NvaW5zJywgYW1vdW50OiAxNDAsIGxhYmVsOiAnMTQwIFx1RDgzRVx1REQ1NScgfSB9LFxuICB7IHRpZXI6IDI3LCBmcmVlOiB7IHR5cGU6ICdvdXRmaXQnLCBpdGVtSWQ6ICdza3lfYW5nZWwnLCBsYWJlbDogJ1x1MDQxMFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQzQiBcdTA0MURcdTA0MzVcdTA0MzFcdTA0MzVcdTA0NDEnIH0sIHByZW1pdW06IHsgdHlwZTogJ3dlYXBvbicsIGl0ZW1JZDogJ2dhbGF4eV9zd2FybScsIGxhYmVsOiAnXHUwNDEzXHUwNDMwXHUwNDNCXHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQzRVx1MDQzOScgfSB9LFxuICB7IHRpZXI6IDI4LCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogODUsIGxhYmVsOiAnODUgXHVEODNFXHVERDU1JyB9LCBwcmVtaXVtOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMTgwLCBsYWJlbDogJzE4MCBcdUQ4M0VcdURENTUnIH0gfSxcbiAgeyB0aWVyOiAyOSwgZnJlZTogeyB0eXBlOiAnd2VhcG9uJywgaXRlbUlkOiAncXVhbnR1bV9zbmlwZXInLCBsYWJlbDogJ1x1MDQxQVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0FcdTA0MzAnIH0sIHByZW1pdW06IHsgdHlwZTogJ291dGZpdCcsIGl0ZW1JZDogJ2dvbGRlbl9jaGFtcCcsIGxhYmVsOiAnXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQyN1x1MDQzNVx1MDQzQ1x1MDQzRlx1MDQzOFx1MDQzRVx1MDQzRCcgfSB9LFxuICB7IHRpZXI6IDMwLCBmcmVlOiB7IHR5cGU6ICdjb2lucycsIGFtb3VudDogMTIwLCBsYWJlbDogJzEyMCBcdUQ4M0VcdURENTUnIH0sIHByZW1pdW06IHsgdHlwZTogJ3dlYXBvbicsIGl0ZW1JZDogJ3ZvaWRfYW5uaWhpbGF0b3InLCBsYWJlbDogJ1x1MDQxMFx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzOFx1MDQzQlx1MDQ0Rlx1MDQ0Mlx1MDQzRVx1MDQ0MCBcdTA0MTFcdTA0MzVcdTA0MzdcdTA0MzRcdTA0M0RcdTA0NEInIH0gfSxcbl07XG4iLCAiaW1wb3J0IHsgQm9zc0RlZiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEJPU1NFUzogQm9zc0RlZltdID0gW1xuICB7XG4gICAgaWQ6ICdib3NzXzAxX3ZhY3V1bScsXG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ1x1MDQxM1x1MDQxOFx1MDQxM1x1MDQxMFx1MDQxRFx1MDQyMlx1MDQyMVx1MDQxQVx1MDQxOFx1MDQxOSBcdTA0MjBcdTA0MUVcdTA0MTFcdTA0MUVcdTA0MjItXHUwNDFGXHUwNDJCXHUwNDFCXHUwNDE1XHUwNDIxXHUwNDFFXHUwNDIxJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxRlx1MDQzRVx1MDQzM1x1MDQzQlx1MDQzRVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0JcdTA0NDNcdTA0MzNcdTA0M0VcdTA0MzInLFxuICAgIGZsb29yTWlsZXN0b25lOiAyLFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnbGFzZXInLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdzcHJlYWQnLFxuICAgIGJhc2VIcDogNDAsXG4gICAgc3BlZWQ6IDE1NyxcbiAgICByZXdhcmRDb2luczogMjAsXG4gICAgcmV3YXJkWHA6IDc1LFxuICAgIHVzZVJhc3RlcktleTogJ2Jvc3NfdmFjdXVtJyxcbiAgICBib2R5U2hhcGU6ICdyb3VuZCcsXG4gICAgcHJpbWFyeUNvbG9yOiAnI2U2Mzk0NicsXG4gICAgc2Vjb25kYXJ5Q29sb3I6ICcjNDU3YjlkJyxcbiAgICBleWVDb2xvcjogJyNmZmQxNjYnLFxuICAgIGFjY2VudENvbG9yOiAnI2YxZmFlZScsXG4gICAgd2VhcG9uQ29sb3I6IDB4ZmYzYjVjLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3NzXzAyX2JsaW1wJyxcbiAgICBpbmRleDogMixcbiAgICBuYW1lOiAnXHUwNDEzXHUwNDIwXHUwNDFFXHUwNDE3XHUwNDFFXHUwNDEyXHUwNDFFXHUwNDE5IFx1MDQxNFx1MDQxOFx1MDQyMFx1MDQxOFx1MDQxNlx1MDQxMFx1MDQxMVx1MDQxQlx1MDQyQycsXG4gICAgc3VidGl0bGU6ICdcdTA0MjVcdTA0M0VcdTA0MzdcdTA0NEZcdTA0MzhcdTA0M0QgXHUwNDQyXHUwNDQzXHUwNDQ3JyxcbiAgICBmbG9vck1pbGVzdG9uZTogMyxcbiAgICBwcmltYXJ5UGF0dGVybjogJ21ldGVvcicsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ3NwcmVhZCcsXG4gICAgYmFzZUhwOiA1MSxcbiAgICBzcGVlZDogMTQ2LFxuICAgIHJld2FyZENvaW5zOiAyMCxcbiAgICByZXdhcmRYcDogNzUsXG4gICAgYm9keVNoYXBlOiAnc2F1Y2VyJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjNGE2ZmE1JyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyNkYmU5ZWUnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZTY2ZCcsXG4gICAgYWNjZW50Q29sb3I6ICcjZmY2YjZiJyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZmU2NmQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMDNfaG9ybmV0JyxcbiAgICBpbmRleDogMyxcbiAgICBuYW1lOiAnXHUwNDFBXHUwNDFFXHUwNDIwXHUwNDFFXHUwNDFCXHUwNDE1XHUwNDEyXHUwNDEwIFx1MDQyOFx1MDQxNVx1MDQyMFx1MDQyOFx1MDQxRFx1MDQxNVx1MDQxOS1cdTA0MTRcdTA0MjBcdTA0MUVcdTA0MURcdTA0MUVcdTA0MTInLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFDXHUwNDM1XHUwNDQ1XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQzRVx1MDQzOScsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDUsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdtaW5pb25zJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnZGFzaCcsXG4gICAgYmFzZUhwOiA2MixcbiAgICBzcGVlZDogMTg1LFxuICAgIHJld2FyZENvaW5zOiAyMSxcbiAgICByZXdhcmRYcDogNzYsXG4gICAgYm9keVNoYXBlOiAnZGlhbW9uZCcsXG4gICAgcHJpbWFyeUNvbG9yOiAnI2ZmYjcwMycsXG4gICAgc2Vjb25kYXJ5Q29sb3I6ICcjMmIyZDQyJyxcbiAgICBleWVDb2xvcjogJyNmZjAwNmUnLFxuICAgIGFjY2VudENvbG9yOiAnI2ZiODUwMCcsXG4gICAgd2VhcG9uQ29sb3I6IDB4ZmZiNzAzLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3NzXzA0X2tyYWtlbicsXG4gICAgaW5kZXg6IDQsXG4gICAgbmFtZTogJ1x1MDQxQ1x1MDQxNVx1MDQyNVx1MDQxMC1cdTA0MUFcdTA0MjBcdTA0MTBcdTA0MUFcdTA0MTVcdTA0MUQnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDI5XHUwNDQzXHUwNDNGXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQ2XHUwNDMwIFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzMCcsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDYsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdzcHJlYWQnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdob21pbmcnLFxuICAgIGJhc2VIcDogNzQsXG4gICAgc3BlZWQ6IDE2MixcbiAgICByZXdhcmRDb2luczogMjQsXG4gICAgcmV3YXJkWHA6IDg2LFxuICAgIGJvZHlTaGFwZTogJ3JvdW5kJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjMDA3N2I2JyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyM5MGUwZWYnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmYmUwYicsXG4gICAgYWNjZW50Q29sb3I6ICcjMDBiNGQ4JyxcbiAgICB3ZWFwb25Db2xvcjogMHg0OGNhZTQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMDVfZ29sZW0nLFxuICAgIGluZGV4OiA1LFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0MjBcdTA0MThcdTA0MjFcdTA0MjJcdTA0MTBcdTA0MUJcdTA0MkNcdTA0MURcdTA0MkJcdTA0MTkgXHUwNDEzXHUwNDFFXHUwNDFCXHUwNDE1XHUwNDFDJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQyMVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzNiBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0M0InLFxuICAgIGZsb29yTWlsZXN0b25lOiA4LFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnc2hpZWxkJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnc2hvY2t3YXZlJyxcbiAgICBiYXNlSHA6IDg2LFxuICAgIHNwZWVkOiAxMzQsXG4gICAgcmV3YXJkQ29pbnM6IDI3LFxuICAgIHJld2FyZFhwOiA5NCxcbiAgICBib2R5U2hhcGU6ICdoZXgnLFxuICAgIHByaW1hcnlDb2xvcjogJyM3MjA5YjcnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnI2I1MTc5ZScsXG4gICAgZXllQ29sb3I6ICcjNGNjOWYwJyxcbiAgICBhY2NlbnRDb2xvcjogJyNmNzI1ODUnLFxuICAgIHdlYXBvbkNvbG9yOiAweGM3N2RmZixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18wNl9jbG91ZF90aXRhbicsXG4gICAgaW5kZXg6IDYsXG4gICAgbmFtZTogJ1x1MDQxRVx1MDQxMVx1MDQxQlx1MDQxMFx1MDQyN1x1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MjJcdTA0MThcdTA0MjJcdTA0MTBcdTA0MUQnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDEyXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDRCXHUwNDNBXHUwNDMwIFx1MDQ0OFx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzRVx1MDQzMicsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDksXG4gICAgcHJpbWFyeVBhdHRlcm46ICdzaG9ja3dhdmUnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdsYXNlcicsXG4gICAgYmFzZUhwOiA5OCxcbiAgICBzcGVlZDogMTY4LFxuICAgIHJld2FyZENvaW5zOiAzMCxcbiAgICByZXdhcmRYcDogMTA0LFxuICAgIGJvZHlTaGFwZTogJ2Nyb3duJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjNmM4ZWJmJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyNmZmZmZmYnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZDQzYicsXG4gICAgYWNjZW50Q29sb3I6ICcjNzRjMGZjJyxcbiAgICB3ZWFwb25Db2xvcjogMHg3NGMwZmMsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMDdfdGh1bmRlcl9vd2wnLFxuICAgIGluZGV4OiA3LFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0MThcdTA0MTFcdTA0MTVcdTA0MjAtXHUwNDIxXHUwNDFFXHUwNDEyXHUwNDEwJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxRFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzOSBcdTA0NDVcdTA0MzhcdTA0NDlcdTA0M0RcdTA0MzhcdTA0M0EnLFxuICAgIGZsb29yTWlsZXN0b25lOiAxMSxcbiAgICBwcmltYXJ5UGF0dGVybjogJ2Rhc2gnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdob21pbmcnLFxuICAgIGJhc2VIcDogMTA5LFxuICAgIHNwZWVkOiAyMTMsXG4gICAgcmV3YXJkQ29pbnM6IDM0LFxuICAgIHJld2FyZFhwOiAxMTIsXG4gICAgYm9keVNoYXBlOiAnZGlhbW9uZCcsXG4gICAgcHJpbWFyeUNvbG9yOiAnIzNkNDA1YicsXG4gICAgc2Vjb25kYXJ5Q29sb3I6ICcjZjJjYzhmJyxcbiAgICBleWVDb2xvcjogJyNlMDdhNWYnLFxuICAgIGFjY2VudENvbG9yOiAnIzgxYjI5YScsXG4gICAgd2VhcG9uQ29sb3I6IDB4ZmZlMDY2LFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3NzXzA4X3N0ZWFtX3RyYWluJyxcbiAgICBpbmRleDogOCxcbiAgICBuYW1lOiAnXHUwNDFEXHUwNDE1XHUwNDExXHUwNDE1XHUwNDIxXHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxRlx1MDQxMFx1MDQyMFx1MDQxRVx1MDQxMlx1MDQxRVx1MDQxNycsXG4gICAgc3VidGl0bGU6ICdcdTA0MjFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDM4XHUwNDMyJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMTIsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdkYXNoJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnbWV0ZW9yJyxcbiAgICBiYXNlSHA6IDEyMSxcbiAgICBzcGVlZDogMjA3LFxuICAgIHJld2FyZENvaW5zOiAzNyxcbiAgICByZXdhcmRYcDogMTIyLFxuICAgIGJvZHlTaGFwZTogJ21lY2gnLFxuICAgIHByaW1hcnlDb2xvcjogJyNiYzQ3NDknLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzM4NjY0MScsXG4gICAgZXllQ29sb3I6ICcjZjJlOGNmJyxcbiAgICBhY2NlbnRDb2xvcjogJyNlOWM0NmEnLFxuICAgIHdlYXBvbkNvbG9yOiAweGZmOGM0MixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18wOV9waG9lbml4JyxcbiAgICBpbmRleDogOSxcbiAgICBuYW1lOiAnXHUwNDIxXHUwNDFFXHUwNDFCXHUwNDFEXHUwNDE1XHUwNDI3XHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQyNFx1MDQxNVx1MDQxRFx1MDQxOFx1MDQxQVx1MDQyMS1cdTA0MTRcdTA0MjBcdTA0MUVcdTA0MUQnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFFXHUwNDMzXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQzQlx1MDQ0Q1x1MDQ0RicsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDEzLFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnc3ByZWFkJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnbGFzZXInLFxuICAgIGJhc2VIcDogMTMzLFxuICAgIHNwZWVkOiAxOTYsXG4gICAgcmV3YXJkQ29pbnM6IDQwLFxuICAgIHJld2FyZFhwOiAxMzAsXG4gICAgYm9keVNoYXBlOiAnZHJhZ29uJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjZjc3ZjAwJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyNmY2JmNDknLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZmZmZicsXG4gICAgYWNjZW50Q29sb3I6ICcjZDYyODI4JyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZjdiMDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMTBfc3BoaW54JyxcbiAgICBpbmRleDogMTAsXG4gICAgbmFtZTogJ1x1MDQxRlx1MDQxNVx1MDQyMVx1MDQyN1x1MDQxMFx1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MjFcdTA0MjRcdTA0MThcdTA0MURcdTA0MUFcdTA0MjEtXHUwNDFDXHUwNDE1XHUwNDI1JyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxN1x1MDQzMFx1MDQzM1x1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMCBcdTA0MzRcdTA0NEVcdTA0M0QnLFxuICAgIGZsb29yTWlsZXN0b25lOiAxNCxcbiAgICBwcmltYXJ5UGF0dGVybjogJ3NoaWVsZCcsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ2xhc2VyJyxcbiAgICBiYXNlSHA6IDE0NixcbiAgICBzcGVlZDogMTYyLFxuICAgIHJld2FyZENvaW5zOiA0NCxcbiAgICByZXdhcmRYcDogMTQwLFxuICAgIGJvZHlTaGFwZTogJ2Nyb3duJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjZTljNDZhJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyMyNjQ2NTMnLFxuICAgIGV5ZUNvbG9yOiAnIzJhOWQ4ZicsXG4gICAgYWNjZW50Q29sb3I6ICcjZjRhMjYxJyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZmQxNjYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMTFfbWFtbW90aCcsXG4gICAgaW5kZXg6IDExLFxuICAgIG5hbWU6ICdcdTA0MUJcdTA0MTVcdTA0MTRcdTA0MkZcdTA0MURcdTA0MUVcdTA0MTkgXHUwNDFDXHUwNDEwXHUwNDFDXHUwNDFFXHUwNDFEXHUwNDIyLVx1MDQyMlx1MDQxMFx1MDQxRFx1MDQxQScsXG4gICAgc3VidGl0bGU6ICdcdTA0MUNcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNEJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMTcsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdkYXNoJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnc2hvY2t3YXZlJyxcbiAgICBiYXNlSHA6IDE2MCxcbiAgICBzcGVlZDogMTc0LFxuICAgIHJld2FyZENvaW5zOiA0OCxcbiAgICByZXdhcmRYcDogMTQ4LFxuICAgIGJvZHlTaGFwZTogJ21lY2gnLFxuICAgIHByaW1hcnlDb2xvcjogJyM0OGNhZTQnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnI2NhZjBmOCcsXG4gICAgZXllQ29sb3I6ICcjMDIzZThhJyxcbiAgICBhY2NlbnRDb2xvcjogJyMwMDk2YzcnLFxuICAgIHdlYXBvbkNvbG9yOiAweDkwZTBlZixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18xMl9hdXJvcmEnLFxuICAgIGluZGV4OiAxMixcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDIwXHUwNDE4XHUwNDE3XHUwNDIwXHUwNDEwXHUwNDFBIFx1MDQyMVx1MDQxOFx1MDQyRlx1MDQxRFx1MDQxOFx1MDQyRicsXG4gICAgc3VidGl0bGU6ICdcdTA0MjFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMyXHUwNDM4XHUwNDQ1XHUwNDQwXHUwNDRDJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMTgsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdob21pbmcnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdzaGllbGQnLFxuICAgIGJhc2VIcDogMTcyLFxuICAgIHNwZWVkOiAxOTAsXG4gICAgcmV3YXJkQ29pbnM6IDUyLFxuICAgIHJld2FyZFhwOiAxNTgsXG4gICAgYm9keVNoYXBlOiAnc2F1Y2VyJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjMDZkNmEwJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyMxMThhYjInLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZDE2NicsXG4gICAgYWNjZW50Q29sb3I6ICcjZWY0NzZmJyxcbiAgICB3ZWFwb25Db2xvcjogMHgwNmQ2YTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMTNfbWFnbWFfZHJpbGwnLFxuICAgIGluZGV4OiAxMyxcbiAgICBuYW1lOiAnXHUwNDFDXHUwNDEwXHUwNDEzXHUwNDFDXHUwNDFFXHUwNDEyXHUwNDJCXHUwNDE5IFx1MDQxMVx1MDQyM1x1MDQyMCcsXG4gICAgc3VidGl0bGU6ICdcdTA0MjBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0NDNcdTA0NDhcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDMwJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMjAsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdtZXRlb3InLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdkYXNoJyxcbiAgICBiYXNlSHA6IDE4NyxcbiAgICBzcGVlZDogMjAyLFxuICAgIHJld2FyZENvaW5zOiA1NyxcbiAgICByZXdhcmRYcDogMTY5LFxuICAgIGJvZHlTaGFwZTogJ2RpYW1vbmQnLFxuICAgIHByaW1hcnlDb2xvcjogJyNkMDAwMDAnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzM3MDYxNycsXG4gICAgZXllQ29sb3I6ICcjZmZiYTA4JyxcbiAgICBhY2NlbnRDb2xvcjogJyNmNDhjMDYnLFxuICAgIHdlYXBvbkNvbG9yOiAweGZmNDUwMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18xNF9mb3JnZV9jcmFiJyxcbiAgICBpbmRleDogMTQsXG4gICAgbmFtZTogJ1x1MDQxMFx1MDQyMlx1MDQxRVx1MDQxQ1x1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MUFcdTA0MjBcdTA0MTBcdTA0MTEtXHUwNDFBXHUwNDIzXHUwNDE3XHUwNDFEXHUwNDE1XHUwNDI2JyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxQVx1MDQzQlx1MDQzNVx1MDQ0OFx1MDQzRFx1MDQzOCBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0MzdcdTA0M0NcdTA0NEInLFxuICAgIGZsb29yTWlsZXN0b25lOiAyMixcbiAgICBwcmltYXJ5UGF0dGVybjogJ3NwcmVhZCcsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ3Nob2Nrd2F2ZScsXG4gICAgYmFzZUhwOiAyMDMsXG4gICAgc3BlZWQ6IDE4NSxcbiAgICByZXdhcmRDb2luczogNjEsXG4gICAgcmV3YXJkWHA6IDE4MCxcbiAgICBib2R5U2hhcGU6ICdtZWNoJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjZTYzOTQ2JyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyNmZjlmMWMnLFxuICAgIGV5ZUNvbG9yOiAnIzcwZjhmZicsXG4gICAgYWNjZW50Q29sb3I6ICcjMmIyZDQyJyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZjZiMzUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMTVfc3BvcmVfa2luZycsXG4gICAgaW5kZXg6IDE1LFxuICAgIG5hbWU6ICdcdTA0MTNcdTA0MjBcdTA0MThcdTA0MTFcdTA0MURcdTA0MUVcdTA0MTkgXHUwNDIxXHUwNDFGXHUwNDFFXHUwNDIwXHUwNDFFXHUwNDFDXHUwNDAxXHUwNDIyJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxQlx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0MzBcdTA0M0JcdTA0NDVcdTA0MzhcdTA0M0NcdTA0MzhcdTA0M0EnLFxuICAgIGZsb29yTWlsZXN0b25lOiAyNCxcbiAgICBwcmltYXJ5UGF0dGVybjogJ21pbmlvbnMnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdzcHJlYWQnLFxuICAgIGJhc2VIcDogMjE4LFxuICAgIHNwZWVkOiAxNjgsXG4gICAgcmV3YXJkQ29pbnM6IDY1LFxuICAgIHJld2FyZFhwOiAxOTEsXG4gICAgYm9keVNoYXBlOiAncm91bmQnLFxuICAgIHByaW1hcnlDb2xvcjogJyM5YjVkZTUnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnI2YxNWJiNScsXG4gICAgZXllQ29sb3I6ICcjZmVlNDQwJyxcbiAgICBhY2NlbnRDb2xvcjogJyMwMGY1ZDQnLFxuICAgIHdlYXBvbkNvbG9yOiAweGYxNWJiNSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18xNl9hbGNoZW1pc3QnLFxuICAgIGluZGV4OiAxNixcbiAgICBuYW1lOiAnXHUwNDIyXHUwNDFFXHUwNDFBXHUwNDIxXHUwNDE4XHUwNDI3XHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxMFx1MDQxQlx1MDQyNVx1MDQxOFx1MDQxQ1x1MDQxOFx1MDQxQS1cdTA0MTFcdTA0MUVcdTA0MjInLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFBXHUwNDNFXHUwNDNCXHUwNDMxXHUwNDRCIFx1MDQ0NVx1MDQzMFx1MDQzRVx1MDQ0MVx1MDQzMCcsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDI1LFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnbWV0ZW9yJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnaG9taW5nJyxcbiAgICBiYXNlSHA6IDIzNCxcbiAgICBzcGVlZDogMTg1LFxuICAgIHJld2FyZENvaW5zOiA2OSxcbiAgICByZXdhcmRYcDogMjAyLFxuICAgIGJvZHlTaGFwZTogJ2hleCcsXG4gICAgcHJpbWFyeUNvbG9yOiAnIzJlYzRiNicsXG4gICAgc2Vjb25kYXJ5Q29sb3I6ICcjMDExNjI3JyxcbiAgICBleWVDb2xvcjogJyM4MGZmZGInLFxuICAgIGFjY2VudENvbG9yOiAnI2U3MWQzNicsXG4gICAgd2VhcG9uQ29sb3I6IDB4MzhmZjljLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3NzXzE3X2Nocm9ub21ldGVyJyxcbiAgICBpbmRleDogMTcsXG4gICAgbmFtZTogJ1x1MDQyN1x1MDQxMFx1MDQyMVx1MDQxRVx1MDQxMlx1MDQxRVx1MDQxOSBcdTA0MjVcdTA0MjBcdTA0MUVcdTA0MURcdTA0MUVcdTA0MUNcdTA0MTVcdTA0MjJcdTA0MjAnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQ0OFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ1MVx1MDQzRFx1MDQzRVx1MDQzQScsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDI3LFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnc2hpZWxkJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnc3ByZWFkJyxcbiAgICBiYXNlSHA6IDI1MCxcbiAgICBzcGVlZDogMTc5LFxuICAgIHJld2FyZENvaW5zOiA3NCxcbiAgICByZXdhcmRYcDogMjE0LFxuICAgIGJvZHlTaGFwZTogJ3JvdW5kJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjYzlhMjI3JyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyM1YzQwMzMnLFxuICAgIGV5ZUNvbG9yOiAnIzc0YzBmYycsXG4gICAgYWNjZW50Q29sb3I6ICcjZmZlMDY2JyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZmQ0M2IsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMThfbWFnbmV0X2NvbG9zc3VzJyxcbiAgICBpbmRleDogMTgsXG4gICAgbmFtZTogJ1x1MDQxQ1x1MDQxMFx1MDQxM1x1MDQxRFx1MDQxOFx1MDQyMlx1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MUFcdTA0MUVcdTA0MUJcdTA0MUVcdTA0MjFcdTA0MjEnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDRGXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0OFx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzQycsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDI4LFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnc2hvY2t3YXZlJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnaG9taW5nJyxcbiAgICBiYXNlSHA6IDI2NSxcbiAgICBzcGVlZDogMTkwLFxuICAgIHJld2FyZENvaW5zOiA3OCxcbiAgICByZXdhcmRYcDogMjI1LFxuICAgIGJvZHlTaGFwZTogJ21lY2gnLFxuICAgIHByaW1hcnlDb2xvcjogJyNlZjIzM2MnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzNhODZmZicsXG4gICAgZXllQ29sb3I6ICcjZmZmZmZmJyxcbiAgICBhY2NlbnRDb2xvcjogJyM4ZDk5YWUnLFxuICAgIHdlYXBvbkNvbG9yOiAweDNhODZmZixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18xOV9uZW9uX3NhbXVyYWknLFxuICAgIGluZGV4OiAxOSxcbiAgICBuYW1lOiAnXHUwNDFEXHUwNDE1XHUwNDFFXHUwNDFEXHUwNDFFXHUwNDEyXHUwNDJCXHUwNDE5IFx1MDQyMVx1MDQxMFx1MDQxQ1x1MDQyM1x1MDQyMFx1MDQxMFx1MDQxOS1cdTA0MUNcdTA0MTVcdTA0MjUnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDNFXHUwNDNBIFx1MDQzQVx1MDQzOFx1MDQzMVx1MDQzNVx1MDQ0MC1cdTA0M0RcdTA0M0VcdTA0NDdcdTA0MzgnLFxuICAgIGZsb29yTWlsZXN0b25lOiAyOSxcbiAgICBwcmltYXJ5UGF0dGVybjogJ2Rhc2gnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdsYXNlcicsXG4gICAgYmFzZUhwOiAyODMsXG4gICAgc3BlZWQ6IDI0MSxcbiAgICByZXdhcmRDb2luczogODQsXG4gICAgcmV3YXJkWHA6IDIzOCxcbiAgICBib2R5U2hhcGU6ICdkaWFtb25kJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjZmYwMDZlJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyMxYjFiM2EnLFxuICAgIGV5ZUNvbG9yOiAnIzAwZjVkNCcsXG4gICAgYWNjZW50Q29sb3I6ICcjODMzOGVjJyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZjAwNmUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMjBfZGlzY29fY2hhb3MnLFxuICAgIGluZGV4OiAyMCxcbiAgICBuYW1lOiAnXHUwNDE0XHUwNDE4XHUwNDIxXHUwNDFBXHUwNDFFLVx1MDQyOFx1MDQxMFx1MDQyMCBcdTA0MjVcdTA0MTBcdTA0MUVcdTA0MjFcdTA0MTAnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDIwXHUwNDM4XHUwNDQyXHUwNDNDIFx1MDQzQlx1MDQzMFx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzRVx1MDQzMicsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDMwLFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnbGFzZXInLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdzcHJlYWQnLFxuICAgIGJhc2VIcDogMzAyLFxuICAgIHNwZWVkOiAyMDcsXG4gICAgcmV3YXJkQ29pbnM6IDkwLFxuICAgIHJld2FyZFhwOiAyNTIsXG4gICAgYm9keVNoYXBlOiAncm91bmQnLFxuICAgIHByaW1hcnlDb2xvcjogJyNmNzI1ODUnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzRjYzlmMCcsXG4gICAgZXllQ29sb3I6ICcjZmVlNDQwJyxcbiAgICBhY2NlbnRDb2xvcjogJyM3MjA5YjcnLFxuICAgIHdlYXBvbkNvbG9yOiAweDRjYzlmMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18yMV9sYXNlcl9kcmFnb24nLFxuICAgIGluZGV4OiAyMSxcbiAgICBuYW1lOiAnXHUwNDFCXHUwNDEwXHUwNDE3XHUwNDE1XHUwNDIwXHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxNFx1MDQyMFx1MDQxMFx1MDQxQVx1MDQxRVx1MDQxRCcsXG4gICAgc3VidGl0bGU6ICdcdTA0MUVcdTA0MzNcdTA0M0RcdTA0MzVcdTA0MzRcdTA0NEJcdTA0NDhcdTA0MzBcdTA0NDlcdTA0MzhcdTA0MzkgXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDMwXHUwNDNEJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMzEsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdsYXNlcicsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ21ldGVvcicsXG4gICAgYmFzZUhwOiAzMjIsXG4gICAgc3BlZWQ6IDIxOCxcbiAgICByZXdhcmRDb2luczogOTcsXG4gICAgcmV3YXJkWHA6IDI2NixcbiAgICBib2R5U2hhcGU6ICdkcmFnb24nLFxuICAgIHByaW1hcnlDb2xvcjogJyM5ZDRlZGQnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzI0MDA0NicsXG4gICAgZXllQ29sb3I6ICcjZmZiZTBiJyxcbiAgICBhY2NlbnRDb2xvcjogJyNmZjAwNmUnLFxuICAgIHdlYXBvbkNvbG9yOiAweGUwYWFmZixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18yMl9naG9zdF9mcmlnYXRlJyxcbiAgICBpbmRleDogMjIsXG4gICAgbmFtZTogJ1x1MDQxRlx1MDQyMFx1MDQxOFx1MDQxN1x1MDQyMFx1MDQxMFx1MDQyN1x1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MjRcdTA0MjBcdTA0MTVcdTA0MTNcdTA0MTBcdTA0MjInLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDQxXHUwNDMwXHUwNDQwIFx1MDQzRVx1MDQ0MFx1MDQzMVx1MDQzOFx1MDQ0Mlx1MDQ0QicsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDMzLFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnbWluaW9ucycsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ2hvbWluZycsXG4gICAgYmFzZUhwOiAzNDEsXG4gICAgc3BlZWQ6IDE5NixcbiAgICByZXdhcmRDb2luczogMTAzLFxuICAgIHJld2FyZFhwOiAyNzksXG4gICAgYm9keVNoYXBlOiAnc2F1Y2VyJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjNDhiZmUzJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyMxODRlNzcnLFxuICAgIGV5ZUNvbG9yOiAnIzgwZmZkYicsXG4gICAgYWNjZW50Q29sb3I6ICcjNTZjZmUxJyxcbiAgICB3ZWFwb25Db2xvcjogMHg4MGZmZGIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMjNfcGxhc21hX29jdG8nLFxuICAgIGluZGV4OiAyMyxcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDFCXHUwNDEwXHUwNDE3XHUwNDFDXHUwNDE1XHUwNDFEXHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxRVx1MDQyMVx1MDQyQ1x1MDQxQ1x1MDQxOFx1MDQxRFx1MDQxRVx1MDQxMycsXG4gICAgc3VidGl0bGU6ICdcdTA0MUVcdTA0NDVcdTA0M0VcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EgXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDMyJyxcbiAgICBmbG9vck1pbGVzdG9uZTogMzUsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdzcHJlYWQnLFxuICAgIHNlY29uZGFyeVBhdHRlcm46ICdzaGllbGQnLFxuICAgIGJhc2VIcDogMzYxLFxuICAgIHNwZWVkOiAyMDcsXG4gICAgcmV3YXJkQ29pbnM6IDEwOSxcbiAgICByZXdhcmRYcDogMjkyLFxuICAgIGJvZHlTaGFwZTogJ3JvdW5kJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjZmY1YzhhJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyM1YTE4OWEnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZTYwMCcsXG4gICAgYWNjZW50Q29sb3I6ICcjZmY5ZTAwJyxcbiAgICB3ZWFwb25Db2xvcjogMHhmZjVjOGEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMjRfcmFpbmJvd191bmknLFxuICAgIGluZGV4OiAyNCxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDEwXHUwNDE0XHUwNDIzXHUwNDE2XHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxNVx1MDQxNFx1MDQxOFx1MDQxRFx1MDQxRVx1MDQyMFx1MDQxRVx1MDQxMy1cdTA0MUNcdTA0MTVcdTA0MjUnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDIxXHUwNDM4XHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQyMVx1MDQzMFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzRFx1MDQzMCcsXG4gICAgZmxvb3JNaWxlc3RvbmU6IDM2LFxuICAgIHByaW1hcnlQYXR0ZXJuOiAnZGFzaCcsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ3NwcmVhZCcsXG4gICAgYmFzZUhwOiAzODAsXG4gICAgc3BlZWQ6IDI0NixcbiAgICByZXdhcmRDb2luczogMTE4LFxuICAgIHJld2FyZFhwOiAzMTAsXG4gICAgYm9keVNoYXBlOiAnY3Jvd24nLFxuICAgIHByaW1hcnlDb2xvcjogJyNmZjk5YzgnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnI2E5ZGVmOScsXG4gICAgZXllQ29sb3I6ICcjZmNmNmJkJyxcbiAgICBhY2NlbnRDb2xvcjogJyNkMGY0ZGUnLFxuICAgIHdlYXBvbkNvbG9yOiAweGZmOTljOCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9zc18yNV9xdWFudHVtX3NwaGVyZScsXG4gICAgaW5kZXg6IDI1LFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0MTJcdTA0MTBcdTA0MURcdTA0MjJcdTA0MUVcdTA0MTJcdTA0MTBcdTA0MkYgXHUwNDIxXHUwNDI0XHUwNDE1XHUwNDIwXHUwNDEwJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQyMVx1MDQzOFx1MDQzRFx1MDQzM1x1MDQ0M1x1MDQzQlx1MDQ0Rlx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0MUVcdTA0NDBcdTA0MzhcdTA0M0VcdTA0M0RcdTA0MzAnLFxuICAgIGZsb29yTWlsZXN0b25lOiAzNyxcbiAgICBwcmltYXJ5UGF0dGVybjogJ3NoaWVsZCcsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ3Nob2Nrd2F2ZScsXG4gICAgYmFzZUhwOiA0MTAsXG4gICAgc3BlZWQ6IDIxOCxcbiAgICByZXdhcmRDb2luczogMTI2LFxuICAgIHJld2FyZFhwOiAzMjgsXG4gICAgYm9keVNoYXBlOiAnaGV4JyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjM2EwY2EzJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyM0Y2M5ZjAnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZmZmZicsXG4gICAgYWNjZW50Q29sb3I6ICcjZjcyNTg1JyxcbiAgICB3ZWFwb25Db2xvcjogMHg0Y2M5ZjAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMjZfc3Rhcl9lYXRlcicsXG4gICAgaW5kZXg6IDI2LFxuICAgIG5hbWU6ICdcdTA0MTdcdTA0MTJcdTA0MDFcdTA0MTdcdTA0MTRcdTA0MURcdTA0MkJcdTA0MTkgXHUwNDFGXHUwNDFFXHUwNDE2XHUwNDE4XHUwNDIwXHUwNDEwXHUwNDIyXHUwNDE1XHUwNDFCXHUwNDJDJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxQVx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzhcdTA0MzBcdTA0NDRcdTA0MzBcdTA0M0QnLFxuICAgIGZsb29yTWlsZXN0b25lOiAzOCxcbiAgICBwcmltYXJ5UGF0dGVybjogJ21ldGVvcicsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ2hvbWluZycsXG4gICAgYmFzZUhwOiA0MzksXG4gICAgc3BlZWQ6IDIzMCxcbiAgICByZXdhcmRDb2luczogMTM2LFxuICAgIHJld2FyZFhwOiAzNTEsXG4gICAgYm9keVNoYXBlOiAnZHJhZ29uJyxcbiAgICBwcmltYXJ5Q29sb3I6ICcjMTAwMDJiJyxcbiAgICBzZWNvbmRhcnlDb2xvcjogJyM3YjJjYmYnLFxuICAgIGV5ZUNvbG9yOiAnI2ZmZDcwMCcsXG4gICAgYWNjZW50Q29sb3I6ICcjZmYwMDZlJyxcbiAgICB3ZWFwb25Db2xvcjogMHhjNzdkZmYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvc3NfMjdfaHlwZXJfdmFjdXVtJyxcbiAgICBpbmRleDogMjcsXG4gICAgbmFtZTogJ1x1MDQxM1x1MDQxOFx1MDQxRlx1MDQxNVx1MDQyMC1cdTA0MUZcdTA0MkJcdTA0MUJcdTA0MTVcdTA0MjFcdTA0MUVcdTA0MjEgXHUwNDFFXHUwNDFDXHUwNDE1XHUwNDEzXHUwNDEwJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzVcdTA0M0RcdTA0MzRcdTA0NEInLFxuICAgIGZsb29yTWlsZXN0b25lOiAzOSxcbiAgICBwcmltYXJ5UGF0dGVybjogJ2xhc2VyJyxcbiAgICBzZWNvbmRhcnlQYXR0ZXJuOiAnbWluaW9ucycsXG4gICAgYmFzZUhwOiA0NzgsXG4gICAgc3BlZWQ6IDI0MSxcbiAgICByZXdhcmRDb2luczogMTUxLFxuICAgIHJld2FyZFhwOiAzNzgsXG4gICAgYm9keVNoYXBlOiAnbWVjaCcsXG4gICAgcHJpbWFyeUNvbG9yOiAnI2Q5MDQyOScsXG4gICAgc2Vjb25kYXJ5Q29sb3I6ICcjMTQyMTNkJyxcbiAgICBleWVDb2xvcjogJyNmZmQ3MDAnLFxuICAgIGFjY2VudENvbG9yOiAnIzAwZjVkNCcsXG4gICAgd2VhcG9uQ29sb3I6IDB4ZmYyZTU1LFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3NzXzI4X2VtcGVyb3InLFxuICAgIGluZGV4OiAyOCxcbiAgICBuYW1lOiAnXHUwNDEwXHUwNDExXHUwNDIxXHUwNDFFXHUwNDFCXHUwNDJFXHUwNDIyXHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxOFx1MDQxQ1x1MDQxRlx1MDQxNVx1MDQyMFx1MDQxMFx1MDQyMlx1MDQxRVx1MDQyMCBcdTA0MURcdTA0MTVcdTA0MTFcdTA0MTVcdTA0MjEnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDI0XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzNiA0MC1cdTA0MzNcdTA0M0UgXHUwNDREXHUwNDQyXHUwNDMwXHUwNDM2XHUwNDMwJyxcbiAgICBmbG9vck1pbGVzdG9uZTogNDAsXG4gICAgcHJpbWFyeVBhdHRlcm46ICdsYXNlcicsXG4gICAgc2Vjb25kYXJ5UGF0dGVybjogJ3Nob2Nrd2F2ZScsXG4gICAgYmFzZUhwOiA1NDYsXG4gICAgc3BlZWQ6IDI1MixcbiAgICByZXdhcmRDb2luczogMjEwLFxuICAgIHJld2FyZFhwOiA1NDAsXG4gICAgYm9keVNoYXBlOiAnY3Jvd24nLFxuICAgIHByaW1hcnlDb2xvcjogJyNmZmQ3MDAnLFxuICAgIHNlY29uZGFyeUNvbG9yOiAnIzNjMDk2YycsXG4gICAgZXllQ29sb3I6ICcjZmYwMDZlJyxcbiAgICBhY2NlbnRDb2xvcjogJyNmZmZmZmYnLFxuICAgIHdlYXBvbkNvbG9yOiAweGZmZDcwMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCb3NzRm9yRW5jb3VudGVyKGVuY291bnRlckluZGV4OiBudW1iZXIpOiBCb3NzRGVmIHtcbiAgcmV0dXJuIEJPU1NFU1tlbmNvdW50ZXJJbmRleCAlIEJPU1NFUy5sZW5ndGhdO1xufVxuIiwgImltcG9ydCB7IEZsb29yRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgRkxPT1JfSEVJR0hUX01FVEVSUyA9IDcwMDtcbmV4cG9ydCBjb25zdCBUT1RBTF9GTE9PUlMgPSA0MDtcblxuZXhwb3J0IGNvbnN0IEZMT09SUzogRmxvb3JEZWZbXSA9IFtcbiAgeyBmbG9vcjogMSwgbmFtZTogJ1x1MDQyMVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0JcdTA0NDNcdTA0MzMnLCBiYXNlQmlvbWU6ICdtZWFkb3cnLCBza3lUb3A6IDB4NjdjNWZmLCBza3lCb3R0b206IDB4ZGZmNWZmLCBwbGF0VGludDogMHhmZmZmZmYsIGFtYmllbnRDb2xvcjogMHhmZmY1YjgsIGFtYmllbnRLaW5kOiAncGV0YWwnIH0sXG4gIHsgZmxvb3I6IDIsIG5hbWU6ICdcdTA0MUFcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ1XHUwNDNFXHUwNDNCXHUwNDNDXHUwNDRCJywgYmFzZUJpb21lOiAnbWVhZG93Jywgc2t5VG9wOiAweDVhYmRmOCwgc2t5Qm90dG9tOiAweGQ0ZjdlNCwgcGxhdFRpbnQ6IDB4ZWFmZmVhLCBhbWJpZW50Q29sb3I6IDB4YjhmZmNiLCBhbWJpZW50S2luZDogJ3BldGFsJyB9LFxuICB7IGZsb29yOiAzLCBuYW1lOiAnXHUwNDExXHUwNDM1XHUwNDQwXHUwNDUxXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzRVx1MDQ0OVx1MDQzMCcsIGJhc2VCaW9tZTogJ21lYWRvdycsIHNreVRvcDogMHg3MmQwZmYsIHNreUJvdHRvbTogMHhmNGZmZTAsIHBsYXRUaW50OiAweGY1ZmZlOCwgYW1iaWVudENvbG9yOiAweGU2ZmZiMywgYW1iaWVudEtpbmQ6ICdwZXRhbCcgfSxcbiAgeyBmbG9vcjogNCwgbmFtZTogJ1x1MDQyRlx1MDQzM1x1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NEZcdTA0M0RcdTA0MzAnLCBiYXNlQmlvbWU6ICdtZWFkb3cnLCBza3lUb3A6IDB4N2RiZGZmLCBza3lCb3R0b206IDB4ZmZlNGVjLCBwbGF0VGludDogMHhmZmVlZjQsIGFtYmllbnRDb2xvcjogMHhmZmE2YzksIGFtYmllbnRLaW5kOiAncGV0YWwnIH0sXG4gIHsgZmxvb3I6IDUsIG5hbWU6ICdcdTA0MTJcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NEZcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDRCJywgYmFzZUJpb21lOiAnbWVhZG93Jywgc2t5VG9wOiAweDVjYjNmMiwgc2t5Qm90dG9tOiAweGZmZjFjYywgcGxhdFRpbnQ6IDB4ZmZmNmRkLCBhbWJpZW50Q29sb3I6IDB4ZmZmZmZmLCBhbWJpZW50S2luZDogJ2Nsb3VkJyB9LFxuICB7IGZsb29yOiA2LCBuYW1lOiAnXHUwNDIwXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDM2XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzRVx1MDQzRlx1MDQzMFx1MDQzNCcsIGJhc2VCaW9tZTogJ21lYWRvdycsIHNreVRvcDogMHg0Y2M5ZjAsIHNreUJvdHRvbTogMHhkMGY0ZmYsIHBsYXRUaW50OiAweGQ4ZjhmZiwgYW1iaWVudENvbG9yOiAweDgwZmZlYSwgYW1iaWVudEtpbmQ6ICdidWJibGUnIH0sXG4gIHsgZmxvb3I6IDcsIG5hbWU6ICdcdTA0MjJcdTA0NDNcdTA0M0NcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDNCXHUwNDRCJywgYmFzZUJpb21lOiAnY2xvdWRzJywgc2t5VG9wOiAweDdjOWViMiwgc2t5Qm90dG9tOiAweGRjZTZlZCwgcGxhdFRpbnQ6IDB4ZGNlNGVhLCBhbWJpZW50Q29sb3I6IDB4ZThmMWY1LCBhbWJpZW50S2luZDogJ2Nsb3VkJyB9LFxuICB7IGZsb29yOiA4LCBuYW1lOiAnXHUwNDFCXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQzOFx1MDQzQScsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHg4YzdhZTYsIHNreUJvdHRvbTogMHhmMGRjZmYsIHBsYXRUaW50OiAweGYwZTBmZiwgYW1iaWVudENvbG9yOiAweGRmYjhmZiwgYW1iaWVudEtpbmQ6ICdwZXRhbCcgfSxcbiAgeyBmbG9vcjogOSwgbmFtZTogJ1x1MDQxRVx1MDQzMVx1MDQzQlx1MDQzMFx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0M0UnLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4NmVhOGZlLCBza3lCb3R0b206IDB4ZmZmZmZmLCBwbGF0VGludDogMHhmZmZmZmYsIGFtYmllbnRDb2xvcjogMHhmZmZmZmYsIGFtYmllbnRLaW5kOiAnY2xvdWQnIH0sXG4gIHsgZmxvb3I6IDEwLCBuYW1lOiAnXHUwNDEzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQ0NFx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQ0MicsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHg0ZDYyODUsIHNreUJvdHRvbTogMHg5OWIxY2YsIHBsYXRUaW50OiAweGQwZGZmMiwgYW1iaWVudENvbG9yOiAweGZmZjA3OCwgYW1iaWVudEtpbmQ6ICdzcGFyaycgfSxcbiAgeyBmbG9vcjogMTEsIG5hbWU6ICdcdTA0MURcdTA0MzVcdTA0MzFcdTA0MzVcdTA0NDFcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMwXHUwNDQwXHUwNDQ1XHUwNDM4XHUwNDNGXHUwNDM1XHUwNDNCXHUwNDMwXHUwNDMzJywgYmFzZUJpb21lOiAnY2xvdWRzJywgc2t5VG9wOiAweDRhYTlmZiwgc2t5Qm90dG9tOiAweGNjZWVmZiwgcGxhdFRpbnQ6IDB4ZGJmNGZmLCBhbWJpZW50Q29sb3I6IDB4ZmZmZmZmLCBhbWJpZW50S2luZDogJ2Nsb3VkJyB9LFxuICB7IGZsb29yOiAxMiwgbmFtZTogJ1x1MDQxMlx1MDQzRVx1MDQzN1x1MDQzNFx1MDQ0M1x1MDQ0OFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzNcdTA0MzBcdTA0MzJcdTA0MzBcdTA0M0RcdTA0NEMnLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4NTY4MGU5LCBza3lCb3R0b206IDB4YzFjOGU0LCBwbGF0VGludDogMHhlNmVjZmYsIGFtYmllbnRDb2xvcjogMHhmZmU2YTMsIGFtYmllbnRLaW5kOiAnc3BhcmsnIH0sXG4gIHsgZmxvb3I6IDEzLCBuYW1lOiAnXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0OFx1MDQzRlx1MDQzOFx1MDQzQlx1MDQzOCcsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHhkNDYxOGIsIHNreUJvdHRvbTogMHhmZmMwODIsIHBsYXRUaW50OiAweGZmZTNjOCwgYW1iaWVudENvbG9yOiAweGZmZDE4MCwgYW1iaWVudEtpbmQ6ICdlbWJlcicgfSxcbiAgeyBmbG9vcjogMTQsIG5hbWU6ICdcdTA0MkZcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDRFXHUwNDNEXHUwNDRCJywgYmFzZUJpb21lOiAnY2xvdWRzJywgc2t5VG9wOiAweGUwOGEzYywgc2t5Qm90dG9tOiAweGZmZTZhOCwgcGxhdFRpbnQ6IDB4ZmZlZUMyLCBhbWJpZW50Q29sb3I6IDB4ZmZkODc1LCBhbWJpZW50S2luZDogJ3BldGFsJyB9LFxuICB7IGZsb29yOiAxNSwgbmFtZTogJ1x1MDQxQVx1MDQzMFx1MDQzRFx1MDQ0Q1x1MDQzRVx1MDQzRCBcdTA0MzJcdTA0MzVcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzInLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4YzQ2NzQ3LCBza3lCb3R0b206IDB4ZjdjNTk0LCBwbGF0VGludDogMHhmOWQ1YmQsIGFtYmllbnRDb2xvcjogMHhmZmNmYTMsIGFtYmllbnRLaW5kOiAnY2xvdWQnIH0sXG4gIHsgZmxvb3I6IDE2LCBuYW1lOiAnXHUwNDI1XHUwNDQwXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzNVx1MDQ0OVx1MDQzNVx1MDQ0MFx1MDQ0QicsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHgzYjgyYWQsIHNreUJvdHRvbTogMHg5ZWQ0ZTgsIHBsYXRUaW50OiAweGM0ZjNmZiwgYW1iaWVudENvbG9yOiAweDgwZmFmZiwgYW1iaWVudEtpbmQ6ICdzcGFyaycgfSxcbiAgeyBmbG9vcjogMTcsIG5hbWU6ICdcdTA0MUJcdTA0MzVcdTA0MzRcdTA0NEZcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ4XHUwNDM4XHUwNDNEXHUwNDRCJywgYmFzZUJpb21lOiAnY2xvdWRzJywgc2t5VG9wOiAweDRlYThkZSwgc2t5Qm90dG9tOiAweGU4ZjlmZiwgcGxhdFRpbnQ6IDB4ZDZmNGZmLCBhbWJpZW50Q29sb3I6IDB4ZmZmZmZmLCBhbWJpZW50S2luZDogJ3Nub3cnIH0sXG4gIHsgZmxvb3I6IDE4LCBuYW1lOiAnXHUwNDIxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0MVx1MDQzOFx1MDQ0Rlx1MDQzRFx1MDQzOFx1MDQzNScsIGJhc2VCaW9tZTogJ2Nvc21vcycsIHNreVRvcDogMHgyNjNhNmIsIHNreUJvdHRvbTogMHgzOGE4OGIsIHBsYXRUaW50OiAweGMyZmZlZiwgYW1iaWVudENvbG9yOiAweDdhZmZkZiwgYW1iaWVudEtpbmQ6ICdzbm93JyB9LFxuICB7IGZsb29yOiAxOSwgbmFtZTogJ1x1MDQxQ1x1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMnLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4Mzk2MDcwLCBza3lCb3R0b206IDB4YjhlNmU4LCBwbGF0VGludDogMHhkMmY1ZjksIGFtYmllbnRDb2xvcjogMHhlMGZiZmYsIGFtYmllbnRLaW5kOiAnc25vdycgfSxcbiAgeyBmbG9vcjogMjAsIG5hbWU6ICdcdTA0MTJcdTA0NDNcdTA0M0JcdTA0M0FcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDZiMjgyOCwgc2t5Qm90dG9tOiAweGQ5NWIzOCwgcGxhdFRpbnQ6IDB4ZmZjN2I1LCBhbWJpZW50Q29sb3I6IDB4ZmY4YzRkLCBhbWJpZW50S2luZDogJ2VtYmVyJyB9LFxuICB7IGZsb29yOiAyMSwgbmFtZTogJ1x1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDBcdTA0MzVcdTA0M0FcdTA0MzgnLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4ODUyYjIyLCBza3lCb3R0b206IDB4ZjU3ODNkLCBwbGF0VGludDogMHhmZmQzYjAsIGFtYmllbnRDb2xvcjogMHhmZmI4NGQsIGFtYmllbnRLaW5kOiAnZW1iZXInIH0sXG4gIHsgZmxvb3I6IDIyLCBuYW1lOiAnXHUwNDFGXHUwNDM1XHUwNDNGXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQ0M1x1MDQzN1x1MDQzRFx1MDQ0RicsIGJhc2VCaW9tZTogJ2Nvc21vcycsIHNreVRvcDogMHg0ZjQzNDMsIHNreUJvdHRvbTogMHhhNjYzNDksIHBsYXRUaW50OiAweGUzYzJiMywgYW1iaWVudENvbG9yOiAweGZmYTA1YywgYW1iaWVudEtpbmQ6ICdlbWJlcicgfSxcbiAgeyBmbG9vcjogMjMsIG5hbWU6ICdcdTA0MThcdTA0MzdcdTA0NDNcdTA0M0NcdTA0NDBcdTA0NDNcdTA0MzRcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDM2XHUwNDQzXHUwNDNEXHUwNDMzXHUwNDNCXHUwNDM4JywgYmFzZUJpb21lOiAnbWVhZG93Jywgc2t5VG9wOiAweDI1ODI0ZCwgc2t5Qm90dG9tOiAweDhmZDlhZSwgcGxhdFRpbnQ6IDB4YzRmN2QxLCBhbWJpZW50Q29sb3I6IDB4YjVmZmFiLCBhbWJpZW50S2luZDogJ3BldGFsJyB9LFxuICB7IGZsb29yOiAyNCwgbmFtZTogJ1x1MDQxM1x1MDQ0MFx1MDQzOFx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzVcdTA0NDEnLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4NjczOTdhLCBza3lCb3R0b206IDB4ZDFhZGRmLCBwbGF0VGludDogMHhmMGRjZmYsIGFtYmllbnRDb2xvcjogMHhmZmIzZjcsIGFtYmllbnRLaW5kOiAnYnViYmxlJyB9LFxuICB7IGZsb29yOiAyNSwgbmFtZTogJ1x1MDQyMVx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQ0Rlx1MDQ0OVx1MDQzMFx1MDQ0Rlx1MDQ0MVx1MDQ0RiBcdTA0NDdcdTA0MzBcdTA0NDlcdTA0MzAnLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4MWE1MTczLCBza3lCb3R0b206IDB4MjI5OWE2LCBwbGF0VGludDogMHhiMGY5ZmYsIGFtYmllbnRDb2xvcjogMHg3YWZmZGYsIGFtYmllbnRLaW5kOiAnYnViYmxlJyB9LFxuICB7IGZsb29yOiAyNiwgbmFtZTogJ1x1MDQxN1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0MnLCBiYXNlQmlvbWU6ICdjbG91ZHMnLCBza3lUb3A6IDB4ODI2ZDM4LCBza3lCb3R0b206IDB4ZThkZWIzLCBwbGF0VGludDogMHhmN2VjYzQsIGFtYmllbnRDb2xvcjogMHhmZmU0NzgsIGFtYmllbnRLaW5kOiAnc3BhcmsnIH0sXG4gIHsgZmxvb3I6IDI3LCBuYW1lOiAnXHUwNDFGXHUwNDMwXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzQ1x1MDQzNVx1MDQzM1x1MDQzMFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzOFx1MDQ0MScsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHg3MzU0NDUsIHNreUJvdHRvbTogMHhkNmIwODcsIHBsYXRUaW50OiAweGYwZDhiZCwgYW1iaWVudENvbG9yOiAweGZmZTBiOCwgYW1iaWVudEtpbmQ6ICdjbG91ZCcgfSxcbiAgeyBmbG9vcjogMjgsIG5hbWU6ICdcdTA0MUNcdTA0MzVcdTA0MzRcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQ0MCcsIGJhc2VCaW9tZTogJ2Nsb3VkcycsIHNreVRvcDogMHg4ZjViMzMsIHNreUJvdHRvbTogMHhlZGM0OGUsIHBsYXRUaW50OiAweGY5ZGZiOCwgYW1iaWVudENvbG9yOiAweGZmZDE2NiwgYW1iaWVudEtpbmQ6ICdzcGFyaycgfSxcbiAgeyBmbG9vcjogMjksIG5hbWU6ICdcdTA0MURcdTA0MzVcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDQyXHUwNDMwXHUwNDNCJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDJlMWE1OSwgc2t5Qm90dG9tOiAweDg1MzhiNSwgcGxhdFRpbnQ6IDB4ZjNiOGZmLCBhbWJpZW50Q29sb3I6IDB4ZmY3MGYzLCBhbWJpZW50S2luZDogJ3NwYXJrJyB9LFxuICB7IGZsb29yOiAzMCwgbmFtZTogJ1x1MDQxQVx1MDQzOFx1MDQzMVx1MDQzNVx1MDQ0MC1cdTA0M0NcdTA0MzBcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0JcdTA0NEMnLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4MWEzNTU5LCBza3lCb3R0b206IDB4Mjg4NGJmLCBwbGF0VGludDogMHhiMGU5ZmYsIGFtYmllbnRDb2xvcjogMHg2NmYzZmYsIGFtYmllbnRLaW5kOiAnc3BhcmsnIH0sXG4gIHsgZmxvb3I6IDMxLCBuYW1lOiAnXHUwNDFCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMFx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzMCcsIGJhc2VCaW9tZTogJ2Nvc21vcycsIHNreVRvcDogMHgzYjE4NjYsIHNreUJvdHRvbTogMHhhZDYyZTYsIHBsYXRUaW50OiAweGU3YzRmZiwgYW1iaWVudENvbG9yOiAweGZmNjY5OSwgYW1iaWVudEtpbmQ6ICdzcGFyaycgfSxcbiAgeyBmbG9vcjogMzIsIG5hbWU6ICdcdTA0MjFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDFcdTA0NDRcdTA0MzVcdTA0NDBcdTA0MzAnLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4MWMyYTRkLCBza3lCb3R0b206IDB4NGY2YThhLCBwbGF0VGludDogMHhjY2UwZmYsIGFtYmllbnRDb2xvcjogMHhmZmZmZmYsIGFtYmllbnRLaW5kOiAnc3RhcicgfSxcbiAgeyBmbG9vcjogMzMsIG5hbWU6ICdcdTA0MUVcdTA0NDBcdTA0MzFcdTA0MzhcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDQ2XHUwNDM4XHUwNDRGJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDIxMmY0Nywgc2t5Qm90dG9tOiAweDRiNjU4MCwgcGxhdFRpbnQ6IDB4ZDhlOGY1LCBhbWJpZW50Q29sb3I6IDB4OGFlNmZmLCBhbWJpZW50S2luZDogJ3NwYXJrJyB9LFxuICB7IGZsb29yOiAzNCwgbmFtZTogJ1x1MDQxQlx1MDQ0M1x1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0FcdTA0NDBcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NEInLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4MmEzMTRkLCBza3lCb3R0b206IDB4NzI3ZGExLCBwbGF0VGludDogMHhlMGU1ZjAsIGFtYmllbnRDb2xvcjogMHhlYmVmZmEsIGFtYmllbnRLaW5kOiAnc3RhcicgfSxcbiAgeyBmbG9vcjogMzUsIG5hbWU6ICdcdTA0MUZcdTA0M0VcdTA0NEZcdTA0NDEgXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDMyJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDNhMmE0NSwgc2t5Qm90dG9tOiAweDg1NjQ3OSwgcGxhdFRpbnQ6IDB4ZWJkNmUwLCBhbWJpZW50Q29sb3I6IDB4ZmZjMjk0LCBhbWJpZW50S2luZDogJ3N0YXInIH0sXG4gIHsgZmxvb3I6IDM2LCBuYW1lOiAnXHUwNDFBXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ2XHUwNDMwIFx1MDQyMVx1MDQzMFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzRFx1MDQzMCcsIGJhc2VCaW9tZTogJ2Nvc21vcycsIHNreVRvcDogMHg0MDJmNTIsIHNreUJvdHRvbTogMHhjOTlkNmIsIHBsYXRUaW50OiAweGZmZTljNCwgYW1iaWVudENvbG9yOiAweGZmZTI4YSwgYW1iaWVudEtpbmQ6ICdzdGFyJyB9LFxuICB7IGZsb29yOiAzNywgbmFtZTogJ1x1MDQyMlx1MDQ0M1x1MDQzQ1x1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0MUVcdTA0NDBcdTA0MzhcdTA0M0VcdTA0M0RcdTA0MzAnLCBiYXNlQmlvbWU6ICdjb3Ntb3MnLCBza3lUb3A6IDB4MzExODUyLCBza3lCb3R0b206IDB4YmQ1MzkxLCBwbGF0VGludDogMHhmZmNjZWIsIGFtYmllbnRDb2xvcjogMHhmZjk5ZGUsIGFtYmllbnRLaW5kOiAnc3RhcicgfSxcbiAgeyBmbG9vcjogMzgsIG5hbWU6ICdcdTA0MTdcdTA0MzJcdTA0NTFcdTA0MzdcdTA0MzRcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQxJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDFiMjA0ZCwgc2t5Qm90dG9tOiAweDNmNGZhOCwgcGxhdFRpbnQ6IDB4ZDFkYWZmLCBhbWJpZW50Q29sb3I6IDB4ZmZmNTlkLCBhbWJpZW50S2luZDogJ3N0YXInIH0sXG4gIHsgZmxvb3I6IDM5LCBuYW1lOiAnXHUwNDEzXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDNEXHUwNDQyIFx1MDQ0MVx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0Mlx1MDQzOFx1MDQzOScsIGJhc2VCaW9tZTogJ2Nvc21vcycsIHNreVRvcDogMHgyMjEyNDAsIHNreUJvdHRvbTogMHg2NzJjYTgsIHBsYXRUaW50OiAweGRjYzRmZiwgYW1iaWVudENvbG9yOiAweGMyOWVmZiwgYW1iaWVudEtpbmQ6ICdzcGFyaycgfSxcbiAgeyBmbG9vcjogNDAsIG5hbWU6ICdcdTA0MjJcdTA0NDBcdTA0M0VcdTA0M0QgXHUwNDEwXHUwNDMxXHUwNDQxXHUwNDNFXHUwNDNCXHUwNDRFXHUwNDQyXHUwNDMwJywgYmFzZUJpb21lOiAnY29zbW9zJywgc2t5VG9wOiAweDM1MWI1OSwgc2t5Qm90dG9tOiAweGUwYjEzNCwgcGxhdFRpbnQ6IDB4ZmZmM2M0LCBhbWJpZW50Q29sb3I6IDB4ZmZlMDY2LCBhbWJpZW50S2luZDogJ3N0YXInIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Rmxvb3JGb3JBbHRpdHVkZShtZXRlcnM6IG51bWJlcik6IEZsb29yRGVmIHtcbiAgY29uc3QgcmF3SW5kZXggPSBNYXRoLmZsb29yKE1hdGgubWF4KDAsIG1ldGVycykgLyBGTE9PUl9IRUlHSFRfTUVURVJTKTtcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWluKFRPVEFMX0ZMT09SUyAtIDEsIHJhd0luZGV4KTtcbiAgcmV0dXJuIEZMT09SU1tjbGFtcGVkXTtcbn1cbiIsICJpbXBvcnQgeyBPdXRmaXREZWYsIE91dGZpdElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgT1VURklUU19MSVNUOiBPdXRmaXREZWZbXSA9IFtcbiAgLy8gMS00OiBPcmlnaW5hbCA0IG91dGZpdHMgKGV4YWN0IElEcyAmIHJhc3RlciBzcHJpdGVzIHByZXNlcnZlZClcbiAge1xuICAgIGlkOiAnY2xhc3NpYycsXG4gICAgbmFtZTogJ1x1MDQxQVx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOScsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQ0M1x1MDQ0OFx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM3XHUwNDMwXHUwNDRGXHUwNDQ2IFx1MDQ0MSBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0M0RcdTA0NEJcdTA0M0NcdTA0MzggXHUwNDMyXHUwNDM4XHUwNDQxXHUwNDRGXHUwNDQ3XHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzMFx1MDQzQ1x1MDQzOC4nLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDAsXG4gICAgdGV4dHVyZUtleTogJ2NhdGJ1bm55X2NsYXNzaWMnLFxuICAgIGltYWdlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X2NsYXNzaWMucG5nJyxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyM5YWEwYTgnLFxuICAgIHRyaW1Db2xvcjogJyNlOGVjZjInLFxuICAgIGhhdFN0eWxlOiAnbm9uZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JpcmQnLFxuICAgIG5hbWU6ICdcdTA0MUVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzZcdTA0MzVcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDFGXHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDIzXHUwNDRFXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQzQlx1MDQ0RVx1MDQ0OFx1MDQzNVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEVcdTA0M0MgXHUwNDNGXHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDNBXHUwNDM4IFx1MDQ0MSBcdTA0M0VcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzZcdTA0MzVcdTA0MzJcdTA0NEJcdTA0M0MgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDMyXHUwNDNFXHUwNDNDIScsXG4gICAgcmFyaXR5OiAnY29tbW9uJyxcbiAgICBwcmljZTogNDUsXG4gICAgdGV4dHVyZUtleTogJ2NhdGJ1bm55X2JpcmQnLFxuICAgIGltYWdlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X2JpcmQucG5nJyxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyNmZjhhM2QnLFxuICAgIHRyaW1Db2xvcjogJyNmZmQxNjYnLFxuICAgIGhhdFN0eWxlOiAnaG9vZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NwYWNlJyxcbiAgICBuYW1lOiAnXHUwNDFBXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFLVx1MDQxQVx1MDQzRVx1MDQ0MicsXG4gICAgZGVzYzogJ1x1MDQyMVx1MDQzQVx1MDQzMFx1MDQ0NFx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0MCBcdTA0M0ZcdTA0M0VcdTA0M0FcdTA0M0VcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEYgXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDM3XHUwNDM0XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQzMVx1MDQzMCBcdTA0MzggXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDQyIScsXG4gICAgcmFyaXR5OiAncmFyZScsXG4gICAgcHJpY2U6IDEwMCxcbiAgICB0ZXh0dXJlS2V5OiAnY2F0YnVubnlfc3BhY2UnLFxuICAgIGltYWdlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X3NwYWNlLnBuZycsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZWVmNWZmJyxcbiAgICB0cmltQ29sb3I6ICcjNGNjOWYwJyxcbiAgICBoYXRTdHlsZTogJ2hlbG1ldCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25pbmphJyxcbiAgICBuYW1lOiAnXHUwNDFEXHUwNDM4XHUwNDNEXHUwNDM0XHUwNDM3XHUwNDRGLVx1MDQxN1x1MDQzMFx1MDQ0Rlx1MDQ0NicsXG4gICAgZGVzYzogJ1x1MDQyMlx1MDQ1MVx1MDQzQ1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0MzBcdTA0M0ZcdTA0NEVcdTA0NDhcdTA0M0VcdTA0M0QgXHUwNDM4IFx1MDQzMFx1MDQzQlx1MDQ0Qlx1MDQzOSBcdTA0NDhcdTA0MzBcdTA0NDBcdTA0NDQgXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDMwIFx1MDQzRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0NDBcdTA0NEJcdTA0MzZcdTA0M0FcdTA0M0VcdTA0MzIhJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMTUwLFxuICAgIHRleHR1cmVLZXk6ICdjYXRidW5ueV9uaW5qYScsXG4gICAgaW1hZ2VQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY2F0YnVubnlfbmluamEucG5nJyxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyMyZDMxNDInLFxuICAgIHRyaW1Db2xvcjogJyNlZjIzM2MnLFxuICAgIGhhdFN0eWxlOiAnaG9vZCcsXG4gIH0sXG5cbiAgLy8gNS0yODogMjQgYnJhbmQtbmV3IHByb2NlZHVyYWwgY29zdHVtZXMgKDI4IHRvdGFsISlcbiAge1xuICAgIGlkOiAnYmVlX3N1aXQnLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0NDdcdTA0MzVcdTA0M0JcdTA0MzAtXHUwNDEzXHUwNDQwXHUwNDNFXHUwNDM3XHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDFGXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDMwXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQzNlx1MDQ1MVx1MDQzQlx1MDQ0Mlx1MDQzRS1cdTA0NDdcdTA0NTFcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNDXHUwNDMxXHUwNDM4XHUwNDNEXHUwNDM1XHUwNDM3XHUwNDNFXHUwNDNEIFx1MDQ0MSBcdTA0NDNcdTA0NDFcdTA0MzhcdTA0M0FcdTA0MzBcdTA0M0NcdTA0MzghJyxcbiAgICByYXJpdHk6ICdjb21tb24nLFxuICAgIHByaWNlOiA4MCxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyNmZmQ0M2InLFxuICAgIHRyaW1Db2xvcjogJyMyYjJkNDInLFxuICAgIGhhdFN0eWxlOiAnYmVlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGlub19vbmVzaWUnLFxuICAgIG5hbWU6ICdcdTA0MTRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0MzdcdTA0MzBcdTA0MzJcdTA0NDBcdTA0MzhcdTA0M0EnLFxuICAgIGRlc2M6ICdcdTA0MUNcdTA0MzhcdTA0M0JcdTA0NEJcdTA0MzkgXHUwNDM3XHUwNDM1XHUwNDNCXHUwNDUxXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0RVx1MDQzQ1x1MDQ0N1x1MDQzOFx1MDQzQSBcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0MzdcdTA0MzBcdTA0MzJcdTA0NDBcdTA0MzAgXHUwNDQxIFx1MDQ0OFx1MDQzOFx1MDQzRlx1MDQzMFx1MDQzQ1x1MDQzOC4nLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDk1LFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzUyYjc4OCcsXG4gICAgdHJpbUNvbG9yOiAnI2I3ZTRjNycsXG4gICAgaGF0U3R5bGU6ICdkaW5vJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hhcmtfb25lc2llJyxcbiAgICBuYW1lOiAnXHUwNDFEXHUwNDM1XHUwNDMxXHUwNDM1XHUwNDQxXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQxMFx1MDQzQVx1MDQ0M1x1MDQzQlx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQzQlx1MDQ0RVx1MDQ0OFx1MDQzNVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0MzBcdTA0M0FcdTA0NDNcdTA0M0JcdTA0NENcdTA0NEYgXHUwNDNGXHUwNDM4XHUwNDM2XHUwNDMwXHUwNDNDXHUwNDMwIFx1MDQ0MSBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NEJcdTA0M0MgXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDIScsXG4gICAgcmFyaXR5OiAnY29tbW9uJyxcbiAgICBwcmljZTogMTIwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzRlYThkZScsXG4gICAgdHJpbUNvbG9yOiAnI2YxZmFlZScsXG4gICAgaGF0U3R5bGU6ICdzaGFyaycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NoZWZfaGF0JyxcbiAgICBuYW1lOiAnXHUwNDI4XHUwNDM1XHUwNDQ0LVx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0MCcsXG4gICAgZGVzYzogJ1x1MDQxMVx1MDQzNVx1MDQzQlx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0ZcdTA0MzBcdTA0M0EgXHUwNDM4IFx1MDQ0NFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQ0M1x1MDQzQSBcdTA0M0NcdTA0MzBcdTA0NDFcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzAgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzRlx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzMiEnLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDEzNSxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyNmZmZmZmYnLFxuICAgIHRyaW1Db2xvcjogJyNlNjM5NDYnLFxuICAgIGhhdFN0eWxlOiAnY2hlZicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BhbmRhX3N1aXQnLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzAtXHUwNDFBXHUwNDQzXHUwNDNEXHUwNDMzLVx1MDQyNFx1MDQ0MycsXG4gICAgZGVzYzogJ1x1MDQyN1x1MDQ1MVx1MDQ0MFx1MDQzRFx1MDQzRS1cdTA0MzFcdTA0MzVcdTA0M0JcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRFXHUwNDNDIFx1MDQzRlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQ0QiBcdTA0NDEgXHUwNDMxXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDRCXHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQ0MVx1MDQzRVx1MDQzQy4nLFxuICAgIHJhcml0eTogJ3JhcmUnLFxuICAgIHByaWNlOiAxNzUsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZjhmOWZhJyxcbiAgICB0cmltQ29sb3I6ICcjMjEyNTI5JyxcbiAgICBoYXRTdHlsZTogJ2hvb2QnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb3hfZmxhbWUnLFxuICAgIG5hbWU6ICdcdTA0MUVcdTA0MzNcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDFCXHUwNDM4XHUwNDQxJyxcbiAgICBkZXNjOiAnXHUwNDJGXHUwNDQwXHUwNDNBXHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQ0Qlx1MDQzNlx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEVcdTA0M0MgXHUwNDQxIFx1MDQzRlx1MDQ0M1x1MDQ0OFx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQ0Qlx1MDQzQyBcdTA0MzFcdTA0MzVcdTA0M0JcdTA0NEJcdTA0M0MgXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDLicsXG4gICAgcmFyaXR5OiAncmFyZScsXG4gICAgcHJpY2U6IDIxMCxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyNmNzdmMDAnLFxuICAgIHRyaW1Db2xvcjogJyNmZmYzYjAnLFxuICAgIGhhdFN0eWxlOiAnaG9vZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BpcmF0ZV9za3knLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0MzhcdTA0NDBcdTA0MzBcdTA0NDIgXHUwNDFFXHUwNDMxXHUwNDNCXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyJyxcbiAgICBkZXNjOiAnXHUwNDIyXHUwNDQwXHUwNDM1XHUwNDQzXHUwNDMzXHUwNDNFXHUwNDNCXHUwNDNBXHUwNDMwIFx1MDQzQVx1MDQzMFx1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDMwXHUwNDNCXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzMFx1MDQzQ1x1MDQzN1x1MDQzRVx1MDQzQiBcdTA0M0VcdTA0NDVcdTA0M0VcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM3XHUwNDMwIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMFx1MDQzQ1x1MDQzOCEnLFxuICAgIHJhcml0eTogJ3JhcmUnLFxuICAgIHByaWNlOiAyNTAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjOGQxYzJlJyxcbiAgICB0cmltQ29sb3I6ICcjZmZkMTY2JyxcbiAgICBoYXRTdHlsZTogJ3BpcmF0ZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Zpa2luZ19mdXInLFxuICAgIG5hbWU6ICdcdTA0MTJcdTA0MzhcdTA0M0FcdTA0MzhcdTA0M0RcdTA0MzMgXHUwNDIxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDIwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQ0OFx1MDQzQlx1MDQzNVx1MDQzQyBcdTA0MzggXHUwNDQyXHUwNDUxXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0M0RcdTA0MzBcdTA0M0FcdTA0MzhcdTA0MzRcdTA0M0FcdTA0MzAhJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMjgwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzVjNmI3MycsXG4gICAgdHJpbUNvbG9yOiAnI2UwOWYzZScsXG4gICAgaGF0U3R5bGU6ICd2aWtpbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdGFyX3dpemFyZCcsXG4gICAgbmFtZTogJ1x1MDQxN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MUNcdTA0MzBcdTA0MzMnLFxuICAgIGRlc2M6ICdcdTA0MUVcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQ4XHUwNDNCXHUwNDRGXHUwNDNGXHUwNDMwIFx1MDQzMlx1MDQzRVx1MDQzQlx1MDQ0OFx1MDQzNVx1MDQzMVx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMCBcdTA0MzIgXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDM3XHUwNDM0XHUwNDMwXHUwNDQ1IFx1MDQzOCBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0NDkuJyxcbiAgICByYXJpdHk6ICdlcGljJyxcbiAgICBwcmljZTogMzQwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzNjMDk2YycsXG4gICAgdHJpbUNvbG9yOiAnI2ZmZDYwYScsXG4gICAgaGF0U3R5bGU6ICd3aXphcmQnLFxuICAgIGF1cmFDb2xvcjogJyNjNzdkZmYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICd1bmljb3JuX2RyZWFtJyxcbiAgICBuYW1lOiAnXHUwNDE1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzIFx1MDQxQ1x1MDQzNVx1MDQ0N1x1MDQ0Mlx1MDQ0QicsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEVcdTA0M0NcdTA0NDdcdTA0MzhcdTA0M0EgXHUwNDQxIFx1MDQ0MVx1MDQzOFx1MDQ0Rlx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzQyBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDNDIScsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDM4MCxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyNmZmM4ZGQnLFxuICAgIHRyaW1Db2xvcjogJyNiZGUwZmUnLFxuICAgIGhhdFN0eWxlOiAndW5pY29ybicsXG4gICAgYXVyYUNvbG9yOiAnI2ZmYWZjYycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2N5YmVyX3B1bmsnLFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0MzhcdTA0MzFcdTA0MzVcdTA0NDAtXHUwNDFGXHUwNDMwXHUwNDNEXHUwNDNBJyxcbiAgICBkZXNjOiAnXHUwNDFEXHUwNDM1XHUwNDNFXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQVx1MDQ0M1x1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzMCBcdTA0MzggXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRGXHUwNDQ5XHUwNDM4XHUwNDM5XHUwNDQxXHUwNDRGIFx1MDQzMlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQ0MCBcdTA0MzhcdTA0MzcgMjA5OSBcdTA0MzNcdTA0M0VcdTA0MzRcdTA0MzAuJyxcbiAgICByYXJpdHk6ICdlcGljJyxcbiAgICBwcmljZTogNDIwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzFiMWIzYScsXG4gICAgdHJpbUNvbG9yOiAnIzAwZjVkNCcsXG4gICAgaGF0U3R5bGU6ICd2aXNvcicsXG4gICAgYXVyYUNvbG9yOiAnIzAwZjVkNCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25lb25fZGonLFxuICAgIG5hbWU6ICdcdTA0MURcdTA0MzVcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDE0XHUwNDM4XHUwNDM0XHUwNDM2XHUwNDM1XHUwNDM5JyxcbiAgICBkZXNjOiAnXHUwNDIxXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRGXHUwNDQ5XHUwNDM4XHUwNDM1XHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMFx1MDQ0M1x1MDQ0OFx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzOCBcdTA0MzggXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDNDIFx1MDQzRFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzVcdTA0MzNcdTA0MzBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0MzhcdTA0NDFcdTA0MzAhJyxcbiAgICByYXJpdHk6ICdlcGljJyxcbiAgICBwcmljZTogNDYwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzI0MDA0NicsXG4gICAgdHJpbUNvbG9yOiAnI2ZmNGRmMCcsXG4gICAgaGF0U3R5bGU6ICdoZWFkcGhvbmVzJyxcbiAgICBhdXJhQ29sb3I6ICcjZmY0ZGYwJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FtdXJhaV9yZWQnLFxuICAgIG5hbWU6ICdcdTA0MjFcdTA0MzBcdTA0M0NcdTA0NDNcdTA0NDBcdTA0MzBcdTA0MzkgXHUwNDE3XHUwNDMwXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDExXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQzRlx1MDQzNVx1MDQ0NSBcdTA0MzggXHUwNDQ4XHUwNDNCXHUwNDM1XHUwNDNDIFx1MDQ0MSBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0NEJcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDRGXHUwNDQ2XHUwNDM1XHUwNDNDLicsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDUxMCxcbiAgICBzY2FsZUFkanVzdDogMS4wLFxuICAgIHN1aXRDb2xvcjogJyM5YjIyMjYnLFxuICAgIHRyaW1Db2xvcjogJyNlZTliMDAnLFxuICAgIGhhdFN0eWxlOiAnc2FtdXJhaScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BoYXJhb2hfZ29sZCcsXG4gICAgbmFtZTogJ1x1MDQyNFx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzRVx1MDQzRCBcdTA0MUZcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzInLFxuICAgIGRlc2M6ICdcdTA0MTRcdTA0NDBcdTA0MzVcdTA0MzJcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzM1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0NDNcdTA0MzFcdTA0M0VcdTA0NDAgXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGIFx1MDQzNFx1MDQ0RVx1MDQzRCEnLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA1NjAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZTljNDZhJyxcbiAgICB0cmltQ29sb3I6ICcjMjY0NjUzJyxcbiAgICBoYXRTdHlsZTogJ3BoYXJhb2gnLFxuICAgIGF1cmFDb2xvcjogJyNmZmQxNjYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzbm93X2xlb3BhcmQnLFxuICAgIG5hbWU6ICdcdTA0MjFcdTA0M0RcdTA0MzVcdTA0MzZcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDExXHUwNDMwXHUwNDQwXHUwNDQxJyxcbiAgICBkZXNjOiAnXHUwNDIxXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDMxXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDRGIFx1MDQzN1x1MDQzOFx1MDQzQ1x1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0NDhcdTA0NDNcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0Q1x1MDQ0RVx1MDQzMy4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA2MDAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZDhmM2ZmJyxcbiAgICB0cmltQ29sb3I6ICcjNDhjYWU0JyxcbiAgICBoYXRTdHlsZTogJ2hvb2QnLFxuICAgIGF1cmFDb2xvcjogJyM5MGUwZWYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkcmFnb25fZmlyZScsXG4gICAgbmFtZTogJ1x1MDQxRVx1MDQzM1x1MDQzRFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MTRcdTA0NDBcdTA0MzBcdTA0M0FcdTA0M0VcdTA0M0QnLFxuICAgIGRlc2M6ICdcdTA0MjdcdTA0MzVcdTA0NDhcdTA0NDNcdTA0MzlcdTA0NDdcdTA0MzBcdTA0NDJcdTA0NEJcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRFXHUwNDNDIFx1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzMCBcdTA0NDEgXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDNCXHUwNDRCXHUwNDQ4XHUwNDNBXHUwNDMwXHUwNDNDXHUwNDM4IFx1MDQzOCBcdTA0NDBcdTA0M0VcdTA0MzZcdTA0M0FcdTA0MzBcdTA0M0NcdTA0MzghJyxcbiAgICByYXJpdHk6ICdsZWdlbmRhcnknLFxuICAgIHByaWNlOiA3MDAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZDAwMDAwJyxcbiAgICB0cmltQ29sb3I6ICcjZmZiYTA4JyxcbiAgICBoYXRTdHlsZTogJ2hvcm5zJyxcbiAgICBhdXJhQ29sb3I6ICcjZmY3YjAwJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGlnaHRfa25pZ2h0JyxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDRCXHUwNDQ2XHUwNDMwXHUwNDQwXHUwNDRDIFx1MDQyMVx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQyMVx1MDQzOFx1MDQ0Rlx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0M0JcdTA0MzBcdTA0NDJcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzRFx1MDQzNVx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzAuJyxcbiAgICByYXJpdHk6ICdsZWdlbmRhcnknLFxuICAgIHByaWNlOiA3ODAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZWRmMmY0JyxcbiAgICB0cmltQ29sb3I6ICcjZmZkMTY2JyxcbiAgICBoYXRTdHlsZTogJ2Nyb3duJyxcbiAgICBhdXJhQ29sb3I6ICcjZmZmM2IwJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmlnaHRfdmFtcCcsXG4gICAgbmFtZTogJ1x1MDQxMlx1MDQzMFx1MDQzQ1x1MDQzRlx1MDQzOFx1MDQ0MCBcdTA0MURcdTA0M0VcdTA0NDdcdTA0MzgnLFxuICAgIGRlc2M6ICdcdTA0MTFcdTA0MzBcdTA0NDBcdTA0NDVcdTA0MzBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDQ5IFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0M0FcdTA0MzhcdTA0M0MgXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0MzBcdTA0M0JcdTA0NEJcdTA0MzkgXHUwNDNDXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNFXHUwNDNELicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogODUwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzJiMTAyZicsXG4gICAgdHJpbUNvbG9yOiAnI2Q5MDQyOScsXG4gICAgaGF0U3R5bGU6ICdob3JucycsXG4gICAgYXVyYUNvbG9yOiAnIzlkMDIwOCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JvYm90X3g5OScsXG4gICAgbmFtZTogJ1x1MDQyMFx1MDQzRVx1MDQzMVx1MDQzRVx1MDQ0MiBcdTA0MjUtOTknLFxuICAgIGRlc2M6ICdcdTA0MjJcdTA0MzhcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDREXHUwNDNBXHUwNDM3XHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRFXHUwNDNDIFx1MDQ0MSBcdTA0M0JcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NEJcdTA0M0MgXHUwNDMyXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNDIScsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogOTQwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzhkOTlhZScsXG4gICAgdHJpbUNvbG9yOiAnIzAwYmJmOScsXG4gICAgaGF0U3R5bGU6ICd2aXNvcicsXG4gICAgYXVyYUNvbG9yOiAnIzAwYmJmOScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NreV9hbmdlbCcsXG4gICAgbmFtZTogJ1x1MDQxMFx1MDQzRFx1MDQzM1x1MDQzNVx1MDQzQiBcdTA0MURcdTA0MzVcdTA0MzFcdTA0MzVcdTA0NDEnLFxuICAgIGRlc2M6ICdcdTA0MTFcdTA0MzVcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0RcdTA0MzVcdTA0MzZcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzOCBcdTA0NDFcdTA0MzhcdTA0NEZcdTA0NEVcdTA0NDlcdTA0MzhcdTA0MzkgXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQzMSEnLFxuICAgIHJhcml0eTogJ2xlZ2VuZGFyeScsXG4gICAgcHJpY2U6IDEwNTAsXG4gICAgc2NhbGVBZGp1c3Q6IDEuMCxcbiAgICBzdWl0Q29sb3I6ICcjZmZmZmZmJyxcbiAgICB0cmltQ29sb3I6ICcjZmZlMDY2JyxcbiAgICBoYXRTdHlsZTogJ2hhbG8nLFxuICAgIGF1cmFDb2xvcjogJyNmZmY1YjgnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJyb3Rfa2luZycsXG4gICAgbmFtZTogJ1x1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzQlx1MDQ0QyBcdTA0MUNcdTA0M0VcdTA0NDBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0M0VcdTA0M0EnLFxuICAgIGRlc2M6ICdcdTA0MjZcdTA0MzBcdTA0NDBcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDNDXHUwNDMwXHUwNDNEXHUwNDQyXHUwNDM4XHUwNDRGIFx1MDQzOCBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzdcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDJcdTA0MzAhJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAxMzAwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnI2ZmN2IwMCcsXG4gICAgdHJpbUNvbG9yOiAnI2ZmZDcwMCcsXG4gICAgaGF0U3R5bGU6ICdjcm93bicsXG4gICAgYXVyYUNvbG9yOiAnI2ZmZDcwMCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FzdHJvX29tZWdhJyxcbiAgICBuYW1lOiAnXHUwNDEwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDMwXHUwNDMyXHUwNDQyIFx1MDQxRVx1MDQzQ1x1MDQzNVx1MDQzM1x1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQyRFx1MDQzQVx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQzN1x1MDQzOFx1MDQzMiBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwISBcdTA0MTdcdTA0MzJcdTA0NTFcdTA0MzdcdTA0MzRcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDQ0XHUwNDMwXHUwNDNEXHUwNDM0XHUwNDQwIFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQzRFx1MDQzMFx1MDQzMlx1MDQ0Mlx1MDQzMC4nLFxuICAgIHJhcml0eTogJ215dGhpYycsXG4gICAgcHJpY2U6IDE1MDAsXG4gICAgYnBPbmx5OiB0cnVlLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnIzE0MjEzZCcsXG4gICAgdHJpbUNvbG9yOiAnI2ZjYTMxMScsXG4gICAgaGF0U3R5bGU6ICdoZWxtZXQnLFxuICAgIGF1cmFDb2xvcjogJyM0Y2M5ZjAnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyYWluYm93X3NsaW1lJyxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDM2XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQ0MFx1MDQzMFx1MDQzQScsXG4gICAgZGVzYzogJ1x1MDQyRFx1MDQzQVx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQzN1x1MDQzOFx1MDQzMiBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwISBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEVcdTA0NDlcdTA0MzhcdTA0MzlcdTA0NDFcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRFXHUwNDNDIFx1MDQ0MVx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMC4nLFxuICAgIHJhcml0eTogJ215dGhpYycsXG4gICAgcHJpY2U6IDE3MDAsXG4gICAgYnBPbmx5OiB0cnVlLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnI2ZmNzBhNicsXG4gICAgdHJpbUNvbG9yOiAnIzcwZDZmZicsXG4gICAgaGF0U3R5bGU6ICdoYWxvJyxcbiAgICBhdXJhQ29sb3I6ICcjZmY5OWM4JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ29sZGVuX2NoYW1wJyxcbiAgICBuYW1lOiAnXHUwNDE3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQyN1x1MDQzNVx1MDQzQ1x1MDQzRlx1MDQzOFx1MDQzRVx1MDQzRCcsXG4gICAgZGVzYzogJ1x1MDQxQlx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0MzhcdTA0NEZcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSA0MCBcdTA0NERcdTA0NDJcdTA0MzBcdTA0MzZcdTA0MzVcdTA0MzkhJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAyMjAwLFxuICAgIHNjYWxlQWRqdXN0OiAxLjAsXG4gICAgc3VpdENvbG9yOiAnI2ZmZDcwMCcsXG4gICAgdHJpbUNvbG9yOiAnI2ZmZjViOCcsXG4gICAgaGF0U3R5bGU6ICdjcm93bicsXG4gICAgYXVyYUNvbG9yOiAnI2ZmZTA2NicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgT1VURklUUzogUmVjb3JkPE91dGZpdElkLCBPdXRmaXREZWY+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBPVVRGSVRTX0xJU1QubWFwKChvKSA9PiBbby5pZCwgb10pLFxuKTtcblxuZXhwb3J0IGNvbnN0IE9VVEZJVF9PUkRFUjogT3V0Zml0SWRbXSA9IE9VVEZJVFNfTElTVC5tYXAoKG8pID0+IG8uaWQpO1xuIiwgImltcG9ydCB7IFdlYXBvbkRlZiwgV2VhcG9uSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXRUFQT05TX0xJU1Q6IFdlYXBvbkRlZltdID0gW1xuICAvLyAxLTQ6IE9yaWdpbmFsIDQgd2VhcG9ucyAoZXhhY3QgSURzIHByZXNlcnZlZCBmb3IgYmFja3dhcmQgY29tcGF0aWJpbGl0eSlcbiAge1xuICAgIGlkOiAnZmx1ZmZ5JyxcbiAgICBuYW1lOiAnXHUwNDFGXHUwNDQzXHUwNDQ4XHUwNDM4XHUwNDQxXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQicsXG4gICAgZGVzYzogJ1x1MDQxQ1x1MDQ0Rlx1MDQzM1x1MDQzQVx1MDQzOFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0NEIgXHUwNDNGXHUwNDQzXHUwNDQ1XHUwNDMwLiBcdTA0MURcdTA0MzBcdTA0MzRcdTA0NTFcdTA0MzZcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzOFx1MDQzNS4nLFxuICAgIHJhcml0eTogJ2NvbW1vbicsXG4gICAgcHJpY2U6IDAsXG4gICAgY29vbGRvd25NczogMjYwLFxuICAgIGRhbWFnZTogMSxcbiAgICBwYXR0ZXJuOiAnc2luZ2xlJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDkyMCxcbiAgICBjb2xvckhleDogJyNmZmYzZjgnLFxuICAgIGNvbG9ySW50OiAweGZmZDFlOCxcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmOWVjNCwgI2YwNjU5NSknLFxuICAgIHN5bWJvbDogJ1x1MjVDRicsXG4gICAgdGV4dHVyZTogJ2Z4X3B1ZmYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0cmlwbGUnLFxuICAgIG5hbWU6ICdcdTA0MjJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDNCXHUwNDNGJyxcbiAgICBkZXNjOiAnXHUwNDEyXHUwNDM1XHUwNDM1XHUwNDQwIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0NDBcdTA0NTFcdTA0NDUgXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDRCXHUwNDQ1IFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzQS1cdTA0MzdcdTA0MzJcdTA0NTFcdTA0MzdcdTA0MzQhJyxcbiAgICByYXJpdHk6ICdjb21tb24nLFxuICAgIHByaWNlOiA1NSxcbiAgICBjb29sZG93bk1zOiAzMTAsXG4gICAgZGFtYWdlOiAxLFxuICAgIHBhdHRlcm46ICd0cmlwbGUnLFxuICAgIHByb2plY3RpbGVTcGVlZDogOTYwLFxuICAgIGNvbG9ySGV4OiAnI2ZmZDE0NycsXG4gICAgY29sb3JJbnQ6IDB4ZmZjODNkLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZkMTQ3LCAjZjU4YjFmKScsXG4gICAgc3ltYm9sOiAnXHUyNzI2JyxcbiAgICB0ZXh0dXJlOiAnZnhfc3RhcicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhc2VyJyxcbiAgICBuYW1lOiAnXHUwNDFCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQ0M1x1MDQ0NycsXG4gICAgZGVzYzogJ1x1MDQyMVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNCXHUwNDQzXHUwNDQ3XHUwNDM4IFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0M0NcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzghJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMTEwLFxuICAgIGNvb2xkb3duTXM6IDE0NSxcbiAgICBkYW1hZ2U6IDEsXG4gICAgcGF0dGVybjogJ2xhc2VyJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDEzNTAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjNGVmMmZmJyxcbiAgICBjb2xvckludDogMHgzZWYwZmYsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICM0ZWYyZmYsICMyMzg5ZmYpJyxcbiAgICBzeW1ib2w6ICdcdTI2QTEnLFxuICAgIHRleHR1cmU6ICdmeF9sYXNlcicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hvbWluZycsXG4gICAgbmFtZTogJ1x1MDQxN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNFx1MDQ0Qi1cdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0M0FcdTA0MzgnLFxuICAgIGRlc2M6ICdcdTA0MjFcdTA0MzBcdTA0M0NcdTA0M0VcdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDlcdTA0MzhcdTA0MzVcdTA0NDFcdTA0NEYgXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDM3XHUwNDM0XHUwNDRCIFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzBcdTA0NDVcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDIgXHUwNDMyXHUwNDQwXHUwNDMwXHUwNDMzXHUwNDNFXHUwNDMyIFx1MDQzOCBcdTA0MzFcdTA0M0VcdTA0NDFcdTA0NDFcdTA0MzAhJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMTY1LFxuICAgIGNvb2xkb3duTXM6IDI4MCxcbiAgICBkYW1hZ2U6IDIsXG4gICAgcGF0dGVybjogJ2hvbWluZycsXG4gICAgcHJvamVjdGlsZVNwZWVkOiA4NDAsXG4gICAgY29sb3JIZXg6ICcjZDU4Y2ZmJyxcbiAgICBjb2xvckludDogMHhjOTdhZmYsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNjOTdhZmYsICM3YjRkZmYpJyxcbiAgICBzeW1ib2w6ICdcdTI2MDUnLFxuICAgIHRleHR1cmU6ICdmeF9zdGFyJyxcbiAgfSxcblxuICAvLyA1LTI4OiAyNCBicmFuZC1uZXcgQUFBIHdlYXBvbnMgKDI4IHRvdGFsISlcbiAge1xuICAgIGlkOiAnY2Fycm90X3R3aW4nLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDM4JyxcbiAgICBkZXNjOiAnXHUwNDE0XHUwNDMyXHUwNDMwIFx1MDQzMVx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDMyXHUwNDRCXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDMwIFx1MDQzN1x1MDQzMCBcdTA0NDBcdTA0MzBcdTA0MzcuJyxcbiAgICByYXJpdHk6ICdjb21tb24nLFxuICAgIHByaWNlOiA3NSxcbiAgICBjb29sZG93bk1zOiAyMzAsXG4gICAgZGFtYWdlOiAxLFxuICAgIHBhdHRlcm46ICdkb3VibGUnLFxuICAgIHByb2plY3RpbGVTcGVlZDogMTAyMCxcbiAgICBjb2xvckhleDogJyNmZjk2NDInLFxuICAgIGNvbG9ySW50OiAweGZmOGMyYixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmOWY0MywgI2VlNTI1MyknLFxuICAgIHN5bWJvbDogJ1x1MjFDOCcsXG4gICAgdGV4dHVyZTogJ2Z4X3N0YXInLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiZXJyeV9zaG90Z3VuJyxcbiAgICBuYW1lOiAnXHUwNDJGXHUwNDMzXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzNFx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzMlx1MDQzOFx1MDQzQScsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0NDFcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDM3XHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQ0OFx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOFx1MDQzQyBcdTA0MzJcdTA0MzVcdTA0MzVcdTA0NDBcdTA0M0VcdTA0M0MhJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMTkwLFxuICAgIGNvb2xkb3duTXM6IDM5MCxcbiAgICBkYW1hZ2U6IDEsXG4gICAgcGF0dGVybjogJ3NwcmVhZDUnLFxuICAgIHByb2plY3RpbGVTcGVlZDogODgwLFxuICAgIGNvbG9ySGV4OiAnI2ZmNWM4YScsXG4gICAgY29sb3JJbnQ6IDB4ZmY0ZDdkLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmY2YjlkLCAjYzQ0NTY5KScsXG4gICAgc3ltYm9sOiAnXHUyNzU2JyxcbiAgICB0ZXh0dXJlOiAnZnhfcHVmZicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ljZV9zaGFyZCcsXG4gICAgbmFtZTogJ1x1MDQxQlx1MDQzNVx1MDQzNFx1MDQ0Rlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzhcdTA0MzNcdTA0M0JcdTA0NEInLFxuICAgIGRlc2M6ICdcdTA0MTdcdTA0MzBcdTA0M0NcdTA0M0VcdTA0NDBcdTA0MzBcdTA0MzZcdTA0MzhcdTA0MzJcdTA0MzBcdTA0NEVcdTA0NDIgXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzNVx1MDQzNFx1MDQzQlx1MDQ0Rlx1MDQ0RVx1MDQ0MiBcdTA0MzJcdTA0NDBcdTA0MzBcdTA0MzNcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzMVx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQzRVx1MDQzMiEnLFxuICAgIHJhcml0eTogJ3JhcmUnLFxuICAgIHByaWNlOiAyMjAsXG4gICAgY29vbGRvd25NczogMjIwLFxuICAgIGRhbWFnZTogMixcbiAgICBwYXR0ZXJuOiAnaWNlJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDExMjAsXG4gICAgc2xvd0ZhY3RvcjogMC40NSxcbiAgICBjb2xvckhleDogJyM4ZWY2ZmYnLFxuICAgIGNvbG9ySW50OiAweDcwZWNmZixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzc0ZjJjZSwgIzM4YTNkMSknLFxuICAgIHN5bWJvbDogJ1x1Mjc0NCcsXG4gICAgdGV4dHVyZTogJ2Z4X2ljZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jvb21lcmFuZ19ibGFkZScsXG4gICAgbmFtZTogJ1x1MDQxMVx1MDQ0M1x1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzMy1cdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDInLFxuICAgIGRlc2M6ICdcdTA0MTJcdTA0NDBcdTA0MzBcdTA0NDlcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYsIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0NDBcdTA0MzBcdTA0MzNcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0RcdTA0MzBcdTA0MzdcdTA0MzBcdTA0MzQhJyxcbiAgICByYXJpdHk6ICdyYXJlJyxcbiAgICBwcmljZTogMjQwLFxuICAgIGNvb2xkb3duTXM6IDM2MCxcbiAgICBkYW1hZ2U6IDIsXG4gICAgcGF0dGVybjogJ2Jvb21lcmFuZycsXG4gICAgcHJvamVjdGlsZVNwZWVkOiA4MjAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjNWNlNjdhJyxcbiAgICBjb2xvckludDogMHg0Y2Q5NjQsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICM1NWVmYzQsICMwMGI4OTQpJyxcbiAgICBzeW1ib2w6ICdcdTIxQTknLFxuICAgIHRleHR1cmU6ICdmeF9ib29tZXJhbmcnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwbGFzbWFfcHVsc2UnLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0M0JcdTA0MzBcdTA0MzdcdTA0M0NcdTA0M0UtXHUwNDNGXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDIyXHUwNDRGXHUwNDM2XHUwNDUxXHUwNDNCXHUwNDRCXHUwNDM1IFx1MDQ0MVx1MDQzM1x1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzQVx1MDQzOCBcdTA0MzNcdTA0M0VcdTA0NDBcdTA0NEZcdTA0NDdcdTA0MzVcdTA0MzkgXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDRCIFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0M0FcdTA0MzhcdTA0M0MgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNDLicsXG4gICAgcmFyaXR5OiAncmFyZScsXG4gICAgcHJpY2U6IDI3MCxcbiAgICBjb29sZG93bk1zOiAyODAsXG4gICAgZGFtYWdlOiAzLFxuICAgIHBhdHRlcm46ICdzaW5nbGUnLFxuICAgIHByb2plY3RpbGVTcGVlZDogMTA1MCxcbiAgICBjb2xvckhleDogJyNmZjcwZTgnLFxuICAgIGNvbG9ySW50OiAweGZmNWNlNixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmNzljNiwgIzliNTFlMCknLFxuICAgIHN5bWJvbDogJ1x1MjVDOScsXG4gICAgdGV4dHVyZTogJ2Z4X29yYicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xpZ2h0bmluZ19hcmMnLFxuICAgIG5hbWU6ICdcdTA0MTNcdTA0NDBcdTA0M0VcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDQzXHUwNDQ4XHUwNDNBXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDFDXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzOFx1MDQzMlx1MDQzMFx1MDQ0RVx1MDQ0MiBcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDMgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDMwXHUwNDM5XHUwNDQ4XHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQzMlx1MDQ0MFx1MDQzMFx1MDQzM1x1MDQzMFx1MDQzQ1x1MDQzOCEnLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiAzMjAsXG4gICAgY29vbGRvd25NczogMjcwLFxuICAgIGRhbWFnZTogMyxcbiAgICBwYXR0ZXJuOiAnbGlnaHRuaW5nJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDE0MDAsXG4gICAgY29sb3JIZXg6ICcjZmZmMDY2JyxcbiAgICBjb2xvckludDogMHhmZmU4NGQsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmU2MDAsICNmZjg4MDApJyxcbiAgICBzeW1ib2w6ICdcdTI2QTEnLFxuICAgIHRleHR1cmU6ICdmeF9sYXNlcicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21pbmlfcm9ja2V0JyxcbiAgICBuYW1lOiAnXHUwNDFDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQxMlx1MDQzN1x1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDM1LCBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzVcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDQ1IFx1MDQzMlx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzMyEnLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiAzNjAsXG4gICAgY29vbGRvd25NczogNDIwLFxuICAgIGRhbWFnZTogNCxcbiAgICBwYXR0ZXJuOiAncm9ja2V0JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDg2MCxcbiAgICBzcGxhc2hSYWRpdXM6IDk1LFxuICAgIGNvbG9ySGV4OiAnI2ZmNmI0YScsXG4gICAgY29sb3JJbnQ6IDB4ZmY1NzMzLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmY3Njc1LCAjZDYzMDMxKScsXG4gICAgc3ltYm9sOiAnXHVEODNEXHVERTgwJyxcbiAgICB0ZXh0dXJlOiAnZnhfcm9ja2V0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2F2ZV9zeW50aCcsXG4gICAgbmFtZTogJ1x1MDQxMlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0MzcnLFxuICAgIGRlc2M6ICdcdTA0MTRcdTA0MzJcdTA0MzAgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNGXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDRFXHUwNDQ5XHUwNDM4XHUwNDQ1XHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQzOFx1MDQzRFx1MDQ0M1x1MDQ0MVx1MDQzRVx1MDQzOFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzAgXHUwNDREXHUwNDNEXHUwNDM1XHUwNDQwXHUwNDMzXHUwNDM4XHUwNDM4LicsXG4gICAgcmFyaXR5OiAnZXBpYycsXG4gICAgcHJpY2U6IDM5MCxcbiAgICBjb29sZG93bk1zOiAyMTAsXG4gICAgZGFtYWdlOiAyLFxuICAgIHBhdHRlcm46ICd3YXZlJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDEwNDAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjNWVmMmQ2JyxcbiAgICBjb2xvckludDogMHgzZWYwY2MsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwMGQyZDMsICM1NGEwZmYpJyxcbiAgICBzeW1ib2w6ICdcdTIyM0YnLFxuICAgIHRleHR1cmU6ICdmeF9zdGFyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVhbF9sYXNlcicsXG4gICAgbmFtZTogJ1x1MDQxNFx1MDQzMlx1MDQzRVx1MDQzOVx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0JcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDAnLFxuICAgIGRlc2M6ICdcdTA0MUZcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0NDEgXHUwNDMxXHUwNDM1XHUwNDM3XHUwNDQzXHUwNDNDXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1x1MDQ0RSEnLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA0NDAsXG4gICAgY29vbGRvd25NczogMTY1LFxuICAgIGRhbWFnZTogMixcbiAgICBwYXR0ZXJuOiAnZHVhbF9sYXNlcicsXG4gICAgcHJvamVjdGlsZVNwZWVkOiAxNDUwLFxuICAgIHBpZXJjaW5nOiB0cnVlLFxuICAgIGNvbG9ySGV4OiAnI2ZmNGQ2ZCcsXG4gICAgY29sb3JJbnQ6IDB4ZmYzYjVjLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmY0ZDZkLCAjYTQxMzNjKScsXG4gICAgc3ltYm9sOiAnXHUyMDE2JyxcbiAgICB0ZXh0dXJlOiAnZnhfbGFzZXInLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzaHVyaWtlbl9zdG9ybScsXG4gICAgbmFtZTogJ1x1MDQxMVx1MDQ0M1x1MDQ0MFx1MDQ0RiBcdTA0NDFcdTA0NEVcdTA0NDBcdTA0MzhcdTA0M0FcdTA0MzVcdTA0M0RcdTA0M0VcdTA0MzInLFxuICAgIGRlc2M6ICdcdTA0MTFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDMxXHUwNDQzXHUwNDNDXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDMzXHUwNDMwLVx1MDQ0MVx1MDQ0RVx1MDQ0MFx1MDQzOFx1MDQzQVx1MDQzNVx1MDQzRFx1MDQzMC4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA0ODAsXG4gICAgY29vbGRvd25NczogMzQwLFxuICAgIGRhbWFnZTogMixcbiAgICBwYXR0ZXJuOiAnYm9vbWVyYW5nJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDk0MCxcbiAgICBwaWVyY2luZzogdHJ1ZSxcbiAgICBjb2xvckhleDogJyNiMmJlYzMnLFxuICAgIGNvbG9ySW50OiAweGRjZTRlOCxcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzYzNmU3MiwgIzJkMzQzNiknLFxuICAgIHN5bWJvbDogJ1x1MjczQScsXG4gICAgdGV4dHVyZTogJ2Z4X2Jvb21lcmFuZycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zyb3N0X25vdmEnLFxuICAgIG5hbWU6ICdcdTA0MjFcdTA0M0RcdTA0MzVcdTA0MzZcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDQzXHUwNDQwXHUwNDMzXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDEyXHUwNDM1XHUwNDM1XHUwNDQwIFx1MDQzOFx1MDQzNyBcdTA0M0ZcdTA0NEZcdTA0NDJcdTA0MzggXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDRGXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzQVx1MDQzRVx1MDQzMiwgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDNFXHUwNDQwXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDMyXHUwNDMwXHUwNDRFXHUwNDQ5XHUwNDM4XHUwNDQ1IFx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzOC4nLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA1MjAsXG4gICAgY29vbGRvd25NczogMzMwLFxuICAgIGRhbWFnZTogMixcbiAgICBwYXR0ZXJuOiAnc3ByZWFkNScsXG4gICAgcHJvamVjdGlsZVNwZWVkOiA5ODAsXG4gICAgc2xvd0ZhY3RvcjogMC40LFxuICAgIGNvbG9ySGV4OiAnIzliZTdmZicsXG4gICAgY29sb3JJbnQ6IDB4ODBkZmZmLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNzRiOWZmLCAjMDk4NGUzKScsXG4gICAgc3ltYm9sOiAnXHUyNzQ1JyxcbiAgICB0ZXh0dXJlOiAnZnhfaWNlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmVlX3N3YXJtJyxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDNFXHUwNDM5IFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOC1cdTA0NDBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDInLFxuICAgIGRlc2M6ICdcdTA0MTdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzIDMgXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDNFXHUwNDNEXHUwNDMwXHUwNDMyXHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQ5XHUwNDM4XHUwNDM1XHUwNDQxXHUwNDRGIFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQzN1x1MDQzNFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NEIhJyxcbiAgICByYXJpdHk6ICdlcGljJyxcbiAgICBwcmljZTogNTgwLFxuICAgIGNvb2xkb3duTXM6IDM4MCxcbiAgICBkYW1hZ2U6IDIsXG4gICAgcGF0dGVybjogJ2hvbWluZ19zd2FybScsXG4gICAgcHJvamVjdGlsZVNwZWVkOiA4ODAsXG4gICAgY29sb3JIZXg6ICcjZmZlMDY2JyxcbiAgICBjb2xvckludDogMHhmZmQ0M2IsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZWNhNTcsICNmZjlmNDMpJyxcbiAgICBzeW1ib2w6ICdcdTI3MjYnLFxuICAgIHRleHR1cmU6ICdmeF9zdGFyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFnbWFfbW9ydGFyJyxcbiAgICBuYW1lOiAnXHUwNDFDXHUwNDMwXHUwNDMzXHUwNDNDXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQxRVx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQ1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0VcdTA0MzNcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0IFx1MDQ0MSBcdTA0M0NcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDMyXHUwNDM3XHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzMlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzRVx1MDQzOSEnLFxuICAgIHJhcml0eTogJ2VwaWMnLFxuICAgIHByaWNlOiA2NDAsXG4gICAgY29vbGRvd25NczogNDYwLFxuICAgIGRhbWFnZTogNixcbiAgICBwYXR0ZXJuOiAncm9ja2V0JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDgyMCxcbiAgICBzcGxhc2hSYWRpdXM6IDEzMCxcbiAgICBjb2xvckhleDogJyNmZjUyMWInLFxuICAgIGNvbG9ySW50OiAweGZmNDUwMCxcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmNjM0OCwgI2IzMzkzOSknLFxuICAgIHN5bWJvbDogJ1x1MjYwNCcsXG4gICAgdGV4dHVyZTogJ2Z4X3JvY2tldCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ29yYml0X2NoYWtyYW0nLFxuICAgIG5hbWU6ICdcdTA0MUVcdTA0NDBcdTA0MzFcdTA0MzhcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDNBXHUwNDM4JyxcbiAgICBkZXNjOiAnXHUwNDIxXHUwNDNGXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzN1x1MDQzMFx1MDQzQlx1MDQzRiBcdTA0NDFcdTA0MzJcdTA0MzVcdTA0NDJcdTA0NEZcdTA0NDlcdTA0MzhcdTA0NDVcdTA0NDFcdTA0NEYgXHUwNDQ3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDNDXHUwNDNFXHUwNDMyIFx1MDQzRlx1MDQzRSBcdTA0NDhcdTA0MzhcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDM0XHUwNDQzXHUwNDMzXHUwNDM1LicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogNzIwLFxuICAgIGNvb2xkb3duTXM6IDI4MCxcbiAgICBkYW1hZ2U6IDMsXG4gICAgcGF0dGVybjogJ29yYml0JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDk0MCxcbiAgICBwaWVyY2luZzogdHJ1ZSxcbiAgICBjb2xvckhleDogJyM3MGY4ZmYnLFxuICAgIGNvbG9ySW50OiAweDRlZjJmZixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzE4ZGNmZiwgIzdkNWZmZiknLFxuICAgIHN5bWJvbDogJ1x1MjVDRScsXG4gICAgdGV4dHVyZTogJ2Z4X2Jvb21lcmFuZycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbmZldHRpX2Nhbm5vbicsXG4gICAgbmFtZTogJ1x1MDQxRlx1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzMC1cdTA0NDRcdTA0MzVcdTA0MzlcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0EnLFxuICAgIGRlc2M6ICdcdTA0MjFcdTA0MzVcdTA0M0NcdTA0NEMgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDNFXHUwNDQ2XHUwNDMyXHUwNDM1XHUwNDQyXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzN1x1MDQzMFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzAgXHUwNDMyXHUwNDM1XHUwNDQxXHUwNDRDIFx1MDQ0RFx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQzRCEnLFxuICAgIHJhcml0eTogJ2xlZ2VuZGFyeScsXG4gICAgcHJpY2U6IDgwMCxcbiAgICBjb29sZG93bk1zOiAzNjAsXG4gICAgZGFtYWdlOiAyLFxuICAgIHBhdHRlcm46ICdzcHJlYWQ3JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDk1MCxcbiAgICBjb2xvckhleDogJyNmZjlmZjMnLFxuICAgIGNvbG9ySW50OiAweGZmN2FlNixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmOWZmMywgI2ZlY2E1NyknLFxuICAgIHN5bWJvbDogJ1x1MjczOCcsXG4gICAgdGV4dHVyZTogJ2Z4X3N0YXInLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0ZXNsYV9zdG9ybScsXG4gICAgbmFtZTogJ1x1MDQyOFx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzQyBcdTA0MjJcdTA0MzVcdTA0NDFcdTA0M0JcdTA0NEInLFxuICAgIGRlc2M6ICdcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0MzVcdTA0MzlcdTA0NDhcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQzQlx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0NDEgXHUwNDNDXHUwNDMzXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDQzQyEnLFxuICAgIHJhcml0eTogJ2xlZ2VuZGFyeScsXG4gICAgcHJpY2U6IDg4MCxcbiAgICBjb29sZG93bk1zOiAyMTAsXG4gICAgZGFtYWdlOiA0LFxuICAgIHBhdHRlcm46ICdsaWdodG5pbmcnLFxuICAgIHByb2plY3RpbGVTcGVlZDogMTU1MCxcbiAgICBwaWVyY2luZzogdHJ1ZSxcbiAgICBjb2xvckhleDogJyM2NmYwZmYnLFxuICAgIGNvbG9ySW50OiAweDRjZWJmZixcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzQ4ZGJmYiwgIzJlODZkZSknLFxuICAgIHN5bWJvbDogJ1x1RDgzQ1x1REYyOScsXG4gICAgdGV4dHVyZTogJ2Z4X2xhc2VyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncmFpbGd1bl9hbHBoYScsXG4gICAgbmFtZTogJ1x1MDQyMFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzRCBcdTA0MTBcdTA0M0JcdTA0NENcdTA0NDRcdTA0MzAnLFxuICAgIGRlc2M6ICdcdTA0MjFcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcdTA0MzFcdTA0NEJcdTA0NDFcdTA0NDJcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzM1x1MDQzOFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzQlx1MDQ0M1x1MDQ0NyBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NDFcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDMwLicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogOTYwLFxuICAgIGNvb2xkb3duTXM6IDI0MCxcbiAgICBkYW1hZ2U6IDYsXG4gICAgcGF0dGVybjogJ2xhc2VyJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDE3NTAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjN2RmZmIzJyxcbiAgICBjb2xvckludDogMHg1ZWZmOWUsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZGQxYTEsICMxMGFjODQpJyxcbiAgICBzeW1ib2w6ICdcdTI1QjInLFxuICAgIHRleHR1cmU6ICdmeF9sYXNlcicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RyYWdvbl9icmVhdGgnLFxuICAgIG5hbWU6ICdcdTA0MTRcdTA0NEJcdTA0NDVcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDE0XHUwNDQwXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDMwJyxcbiAgICBkZXNjOiAnXHUwNDIxXHUwNDM1XHUwNDNDXHUwNDRDIFx1MDQzRVx1MDQzMVx1MDQzNlx1MDQzOFx1MDQzM1x1MDQzMFx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQ0NSBcdTA0M0ZcdTA0M0JcdTA0MzBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDM3XHUwNDMwXHUwNDNCXHUwNDNGXHUwNDNFXHUwNDMyIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzguJyxcbiAgICByYXJpdHk6ICdsZWdlbmRhcnknLFxuICAgIHByaWNlOiAxMDUwLFxuICAgIGNvb2xkb3duTXM6IDMwMCxcbiAgICBkYW1hZ2U6IDMsXG4gICAgcGF0dGVybjogJ3NwcmVhZDcnLFxuICAgIHByb2plY3RpbGVTcGVlZDogMTAyMCxcbiAgICBjb2xvckhleDogJyNmZjdiMDAnLFxuICAgIGNvbG9ySW50OiAweGZmNmEwMCxcbiAgICBiYWRnZUJnOiAnbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmOWYxYSwgI2ZmMzgzOCknLFxuICAgIHN5bWJvbDogJ1x1RDgzRFx1REQyNScsXG4gICAgdGV4dHVyZTogJ2Z4X29yYicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3F1YW50dW1fc25pcGVyJyxcbiAgICBuYW1lOiAnXHUwNDFBXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQxRlx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ0XHUwNDNFXHUwNDQyXHUwNDNFXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0NDdcdTA0MzBcdTA0MzlcdTA0NDhcdTA0MzVcdTA0MzkgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4LicsXG4gICAgcmFyaXR5OiAnbGVnZW5kYXJ5JyxcbiAgICBwcmljZTogMTE4MCxcbiAgICBjb29sZG93bk1zOiAxNDAsXG4gICAgZGFtYWdlOiA0LFxuICAgIHBhdHRlcm46ICdkdWFsX2xhc2VyJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDE2NTAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjYjM4OGZmJyxcbiAgICBjb2xvckludDogMHhhNjZlZmYsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNhMjliZmUsICM2YzVjZTcpJyxcbiAgICBzeW1ib2w6ICdcdTI3MjcnLFxuICAgIHRleHR1cmU6ICdmeF9sYXNlcicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dhbGF4eV9zd2FybScsXG4gICAgbmFtZTogJ1x1MDQxM1x1MDQzMFx1MDQzQlx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0NDBcdTA0M0VcdTA0MzknLFxuICAgIGRlc2M6ICdcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQ4XHUwNDNBXHUwNDMyXHUwNDMwXHUwNDNCIFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzRVx1MDQzRFx1MDQzMFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0OVx1MDQzOFx1MDQ0NVx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0NcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNFIFx1MDQzMVx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQzMFx1MDQzQyEnLFxuICAgIHJhcml0eTogJ215dGhpYycsXG4gICAgcHJpY2U6IDE0MDAsXG4gICAgY29vbGRvd25NczogMjcwLFxuICAgIGRhbWFnZTogNCxcbiAgICBwYXR0ZXJuOiAnaG9taW5nX3N3YXJtJyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDEwMDAsXG4gICAgY29sb3JIZXg6ICcjZmY4MGU1JyxcbiAgICBjb2xvckludDogMHhmZjY2ZGYsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZDc5YTgsICM2YzVjZTcpJyxcbiAgICBzeW1ib2w6ICdcdTI2MDQnLFxuICAgIHRleHR1cmU6ICdmeF9zdGFyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3VuX3N1cGVybm92YScsXG4gICAgbmFtZTogJ1x1MDQyMVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0MjFcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDZcdTA0MzAnLFxuICAgIGRlc2M6ICdcdTA0MTJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQxXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM1XHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0MFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0NcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQzXHUwNDQxXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiEnLFxuICAgIHJhcml0eTogJ215dGhpYycsXG4gICAgcHJpY2U6IDE2NTAsXG4gICAgY29vbGRvd25NczogMzEwLFxuICAgIGRhbWFnZTogOCxcbiAgICBwYXR0ZXJuOiAncm9ja2V0JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDEwNDAsXG4gICAgc3BsYXNoUmFkaXVzOiAxNTUsXG4gICAgY29sb3JIZXg6ICcjZmZlNjZkJyxcbiAgICBjb2xvckludDogMHhmZmRkNGEsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmVhYTcsICNlMTcwNTUpJyxcbiAgICBzeW1ib2w6ICdcdTI2MDAnLFxuICAgIHRleHR1cmU6ICdmeF9yb2NrZXQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyYWluYm93X3ByaXNtJyxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDMwXHUwNDM0XHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzN1x1MDQzQ1x1MDQzMCcsXG4gICAgZGVzYzogJ1x1MDQyRFx1MDQzQVx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQzN1x1MDQzOFx1MDQzMiBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwISBcdTA0MjFcdTA0MzVcdTA0M0NcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzNVx1MDQzOSBcdTA0NDFcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAuJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAxODAwLFxuICAgIGJwT25seTogdHJ1ZSxcbiAgICBjb29sZG93bk1zOiAyMTAsXG4gICAgZGFtYWdlOiA1LFxuICAgIHBhdHRlcm46ICdzcHJlYWQ3JyxcbiAgICBwcm9qZWN0aWxlU3BlZWQ6IDEzMjAsXG4gICAgcGllcmNpbmc6IHRydWUsXG4gICAgY29sb3JIZXg6ICcjN2VmOWZmJyxcbiAgICBjb2xvckludDogMHg2ZWY1ZmYsXG4gICAgYmFkZ2VCZzogJ2xpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZjZiNmIsICNmZWNhNTcsICM0OGRiZmIsICNmZjlmZjMpJyxcbiAgICBzeW1ib2w6ICdcdUQ4M0NcdURGMDgnLFxuICAgIHRleHR1cmU6ICdmeF9zdGFyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndm9pZF9hbm5paGlsYXRvcicsXG4gICAgbmFtZTogJ1x1MDQxMFx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzOFx1MDQzQlx1MDQ0Rlx1MDQ0Mlx1MDQzRVx1MDQ0MCBcdTA0MTFcdTA0MzVcdTA0MzdcdTA0MzRcdTA0M0RcdTA0NEInLFxuICAgIGRlc2M6ICdcdTA0MkRcdTA0M0FcdTA0NDFcdTA0M0FcdTA0M0JcdTA0NEVcdTA0MzdcdTA0MzhcdTA0MzIgXHUwNDExXHUwNDMwXHUwNDQyXHUwNDQyXHUwNDNCLVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMCEgXHUwNDE0XHUwNDMyXHUwNDNFXHUwNDM5XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzOCBcdTA0NDJcdTA0NTFcdTA0M0NcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDM4LicsXG4gICAgcmFyaXR5OiAnbXl0aGljJyxcbiAgICBwcmljZTogMjAwMCxcbiAgICBicE9ubHk6IHRydWUsXG4gICAgY29vbGRvd25NczogMTIwLFxuICAgIGRhbWFnZTogNixcbiAgICBwYXR0ZXJuOiAnZHVhbF9sYXNlcicsXG4gICAgcHJvamVjdGlsZVNwZWVkOiAxODAwLFxuICAgIHBpZXJjaW5nOiB0cnVlLFxuICAgIGNvbG9ySGV4OiAnI2M3N2RmZicsXG4gICAgY29sb3JJbnQ6IDB4Yjg1Y2ZmLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNzIwOWI3LCAjM2EwY2EzKScsXG4gICAgc3ltYm9sOiAnXHUyNzI2JyxcbiAgICB0ZXh0dXJlOiAnZnhfbGFzZXInLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvbWVnYV9jYXJyb3QnLFxuICAgIG5hbWU6ICdcdTA0MUVcdTA0M0NcdTA0MzVcdTA0MzNcdTA0MzAtXHUwNDFDXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRDIDkwMDAnLFxuICAgIGRlc2M6ICdcdTA0MTBcdTA0MzFcdTA0NDFcdTA0M0VcdTA0M0JcdTA0NEVcdTA0NDJcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDM4XHUwNDM1ISBcdTA0MjFcdTA0MzBcdTA0M0NcdTA0M0VcdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDlcdTA0MzhcdTA0MzVcdTA0NDFcdTA0NEYgXHUwNDM3XHUwNDNFXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDRCXHUwNDM1IFx1MDQ0MVx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MC1cdTA0MzdcdTA0MzJcdTA0NTFcdTA0MzdcdTA0MzRcdTA0NEIuJyxcbiAgICByYXJpdHk6ICdteXRoaWMnLFxuICAgIHByaWNlOiAyNTAwLFxuICAgIGNvb2xkb3duTXM6IDE4NSxcbiAgICBkYW1hZ2U6IDcsXG4gICAgcGF0dGVybjogJ2hvbWluZ19zd2FybScsXG4gICAgcHJvamVjdGlsZVNwZWVkOiAxMTgwLFxuICAgIHBpZXJjaW5nOiB0cnVlLFxuICAgIGNvbG9ySGV4OiAnI2ZmZGY0ZCcsXG4gICAgY29sb3JJbnQ6IDB4ZmZkNzAwLFxuICAgIGJhZGdlQmc6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZkNzAwLCAjZmY2YjAwKScsXG4gICAgc3ltYm9sOiAnXHVEODNEXHVEQzUxJyxcbiAgICB0ZXh0dXJlOiAnZnhfc3RhcicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgV0VBUE9OUzogUmVjb3JkPFdlYXBvbklkLCBXZWFwb25EZWY+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBXRUFQT05TX0xJU1QubWFwKCh3KSA9PiBbdy5pZCwgd10pLFxuKTtcblxuZXhwb3J0IGNvbnN0IFdFQVBPTl9PUkRFUjogV2VhcG9uSWRbXSA9IFdFQVBPTlNfTElTVC5tYXAoKHcpID0+IHcuaWQpO1xuIiwgImltcG9ydCB7IEJpb21lSWQsIFJhcml0eSwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IHsgQUdFTlRTLCBBR0VOVFNfTElTVCwgQUdFTlRfT1JERVIgfSBmcm9tICcuL2RhdGEvYWdlbnRzJztcbmV4cG9ydCB7XG4gIEJBVFRMRV9QQVNTX1RJRVJTLFxuICBCUF9NQVhfVElFUixcbiAgQlBfUFJFTUlVTV9QUklDRSxcbiAgQlBfWFBfUEVSX1RJRVIsXG4gIGdldEJhdHRsZVBhc3NUaWVyLFxuICBnZXRYcEZvckxldmVsLFxufSBmcm9tICcuL2RhdGEvYmF0dGxlcGFzcyc7XG5leHBvcnQgeyBCT1NTRVMsIGdldEJvc3NGb3JFbmNvdW50ZXIgfSBmcm9tICcuL2RhdGEvYm9zc2VzJztcbmV4cG9ydCB7IEZMT09SUywgRkxPT1JfSEVJR0hUX01FVEVSUywgZ2V0Rmxvb3JGb3JBbHRpdHVkZSwgVE9UQUxfRkxPT1JTIH0gZnJvbSAnLi9kYXRhL2Zsb29ycyc7XG5leHBvcnQgeyBPVVRGSVRTLCBPVVRGSVRTX0xJU1QsIE9VVEZJVF9PUkRFUiB9IGZyb20gJy4vZGF0YS9vdXRmaXRzJztcbmV4cG9ydCB7IFdFQVBPTlMsIFdFQVBPTlNfTElTVCwgV0VBUE9OX09SREVSIH0gZnJvbSAnLi9kYXRhL3dlYXBvbnMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSA1MDA7XG5leHBvcnQgY29uc3QgR1JBVklUWSA9IDE1MjA7XG5leHBvcnQgY29uc3QgSlVNUF9WRUxPQ0lUWSA9IC03NjA7XG5leHBvcnQgY29uc3QgU1BSSU5HX1ZFTE9DSVRZID0gLTEzMjA7XG5leHBvcnQgY29uc3QgU1RPTVBfVkVMT0NJVFkgPSAtODgwO1xuZXhwb3J0IGNvbnN0IEJPU1NfU1RPTVBfVkVMT0NJVFkgPSAtMTA0MDtcbmV4cG9ydCBjb25zdCBNT1ZFX0FDQ0VMID0gMjgwMDtcbmV4cG9ydCBjb25zdCBNQVhfTU9WRV9TUEVFRCA9IDQ2MDtcbmV4cG9ydCBjb25zdCBNT1ZFX0RSQUcgPSAwLjg2O1xuZXhwb3J0IGNvbnN0IFBJWEVMU19QRVJfTUVURVIgPSA2O1xuZXhwb3J0IGNvbnN0IEZJUlNUX0JPU1NfQUxUSVRVREUgPSAyMTAwO1xuZXhwb3J0IGNvbnN0IEJPU1NfSU5URVJWQUxfTUVURVJTID0gMjgwMDtcbmV4cG9ydCBjb25zdCBNQVhfTElWRVMgPSAzO1xuZXhwb3J0IGNvbnN0IEhBUkRDT1JFX0JBU0VfTElWRVMgPSAxO1xuZXhwb3J0IGNvbnN0IEhBUkRDT1JFX1JFV0FSRF9NVUxUID0gMS42O1xuXG5leHBvcnQgY29uc3QgRk9OVF9ESVNQTEFZID0gXCInR2FtZURpc3BsYXknLCAnVHJlYnVjaGV0IE1TJywgc2VyaWZcIjtcbmV4cG9ydCBjb25zdCBGT05UX0JPRFkgPSBcIidHYW1lQm9keScsICdUcmVidWNoZXQgTVMnLCBzYW5zLXNlcmlmXCI7XG5cbmV4cG9ydCBjb25zdCBSQVJJVFlfTEFCRUxTOiBSZWNvcmQ8UmFyaXR5LCBzdHJpbmc+ID0ge1xuICBjb21tb246ICdcdTA0MUVcdTA0MzFcdTA0NEJcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzknLFxuICByYXJlOiAnXHUwNDIwXHUwNDM1XHUwNDM0XHUwNDNBXHUwNDM4XHUwNDM5JyxcbiAgZXBpYzogJ1x1MDQyRFx1MDQzRlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOScsXG4gIGxlZ2VuZGFyeTogJ1x1MDQxQlx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOScsXG4gIG15dGhpYzogJ1x1MDQxQ1x1MDQzOFx1MDQ0NFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOScsXG59O1xuXG5leHBvcnQgY29uc3QgUkFSSVRZX0NPTE9SUzogUmVjb3JkPFJhcml0eSwgc3RyaW5nPiA9IHtcbiAgY29tbW9uOiAnIzdmOGM4ZCcsXG4gIHJhcmU6ICcjMjk4MGI5JyxcbiAgZXBpYzogJyM4ZTQ0YWQnLFxuICBsZWdlbmRhcnk6ICcjZTY3ZTIyJyxcbiAgbXl0aGljOiAnI2U4NDM5MycsXG59O1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9TQVZFOiBTYXZlRGF0YSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMixcbiAgY29pbnM6IDAsXG4gIGJlc3RBbHRpdHVkZTogMCxcbiAgbWF4Rmxvb3JSZWFjaGVkOiAxLFxuICBib3NzZXNEZWZlYXRlZDogMCxcbiAgeHA6IDAsXG4gIGxldmVsOiAxLFxuICBicFhwOiAwLFxuICBicFByZW1pdW06IGZhbHNlLFxuICBicENsYWltZWRGcmVlOiBbXSxcbiAgYnBDbGFpbWVkUHJlbWl1bTogW10sXG4gIHVubG9ja2VkV2VhcG9uczogWydmbHVmZnknXSxcbiAgdW5sb2NrZWRPdXRmaXRzOiBbJ2NsYXNzaWMnXSxcbiAgdW5sb2NrZWRBZ2VudHM6IFsnY2xhc3NpY19idW5ueScsICdjdXN0b20nXSxcbiAgZXF1aXBwZWRXZWFwb246ICdmbHVmZnknLFxuICBlcXVpcHBlZE91dGZpdDogJ2NsYXNzaWMnLFxuICBlcXVpcHBlZEFnZW50OiAnY2xhc3NpY19idW5ueScsXG4gIGN1c3RvbUFnZW50SW1hZ2U6IG51bGwsXG4gIGhhcmRjb3JlTW9kZTogZmFsc2UsXG4gIG11dGVkOiBmYWxzZSxcbn07XG5cbmV4cG9ydCBjb25zdCBCSU9NRV9OQU1FUzogUmVjb3JkPEJpb21lSWQsIHN0cmluZz4gPSB7XG4gIG1lYWRvdzogJ1x1MDQyMVx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzNVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0JcdTA0NDNcdTA0MzMnLFxuICBjbG91ZHM6ICdcdTA0MUVcdTA0MzFcdTA0M0JcdTA0MzBcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNBXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDNFJyxcbiAgY29zbW9zOiAnXHUwNDE3XHUwNDMyXHUwNDUxXHUwNDM3XHUwNDM0XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0MScsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QmlvbWVGb3JBbHRpdHVkZShtZXRlcnM6IG51bWJlcik6IEJpb21lSWQge1xuICBpZiAobWV0ZXJzID49IDExOTAwKSByZXR1cm4gJ2Nvc21vcyc7XG4gIGlmIChtZXRlcnMgPj0gNDIwMCkgcmV0dXJuICdjbG91ZHMnO1xuICByZXR1cm4gJ21lYWRvdyc7XG59XG4iLCAiaW1wb3J0IHtcbiAgQUdFTlRTLFxuICBCQVRUTEVfUEFTU19USUVSUyxcbiAgQlBfUFJFTUlVTV9QUklDRSxcbiAgREVGQVVMVF9TQVZFLFxuICBnZXRCYXR0bGVQYXNzVGllcixcbiAgZ2V0WHBGb3JMZXZlbCxcbiAgT1VURklUUyxcbiAgV0VBUE9OUyxcbn0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgQWdlbnRJZCwgQmF0dGxlUGFzc1Jld2FyZCwgT3V0Zml0SWQsIFNhdmVEYXRhLCBXZWFwb25JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9ICdjYXRidW5ueV9zYXZlX3YxJztcbmNvbnN0IG1lbW9yeUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxubGV0IGN1cnJlbnRTYXZlOiBTYXZlRGF0YSA9IHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xubGV0IGF1dG9TYXZlVW5zdWI6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG5mdW5jdGlvbiBzYW5pdGl6ZU51bWJlcih2YWw6IHVua25vd24sIGZhbGxiYWNrID0gMCwgbWluID0gMCk6IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdmFsID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUodmFsKSAmJiB2YWwgPj0gbWluKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IodmFsKTtcbiAgfVxuICByZXR1cm4gZmFsbGJhY2s7XG59XG5cbmZ1bmN0aW9uIHNhbml0aXplU2F2ZShyYXc6IHVua25vd24pOiBTYXZlRGF0YSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICB9XG4gIGNvbnN0IG9iaiA9IHJhdyBhcyBQYXJ0aWFsPFNhdmVEYXRhPjtcblxuICBjb25zdCB2YWxpZFdlYXBvbnM6IFdlYXBvbklkW10gPSBBcnJheS5pc0FycmF5KG9iai51bmxvY2tlZFdlYXBvbnMpXG4gICAgPyBvYmoudW5sb2NrZWRXZWFwb25zLmZpbHRlcigodyk6IHcgaXMgV2VhcG9uSWQgPT4gdHlwZW9mIHcgPT09ICdzdHJpbmcnICYmIHcgaW4gV0VBUE9OUylcbiAgICA6IFsnZmx1ZmZ5J107XG4gIGlmICghdmFsaWRXZWFwb25zLmluY2x1ZGVzKCdmbHVmZnknKSkgdmFsaWRXZWFwb25zLnVuc2hpZnQoJ2ZsdWZmeScpO1xuXG4gIGNvbnN0IHZhbGlkT3V0Zml0czogT3V0Zml0SWRbXSA9IEFycmF5LmlzQXJyYXkob2JqLnVubG9ja2VkT3V0Zml0cylcbiAgICA/IG9iai51bmxvY2tlZE91dGZpdHMuZmlsdGVyKChvKTogbyBpcyBPdXRmaXRJZCA9PiB0eXBlb2YgbyA9PT0gJ3N0cmluZycgJiYgbyBpbiBPVVRGSVRTKVxuICAgIDogWydjbGFzc2ljJ107XG4gIGlmICghdmFsaWRPdXRmaXRzLmluY2x1ZGVzKCdjbGFzc2ljJykpIHZhbGlkT3V0Zml0cy51bnNoaWZ0KCdjbGFzc2ljJyk7XG5cbiAgY29uc3QgdmFsaWRBZ2VudHM6IEFnZW50SWRbXSA9IEFycmF5LmlzQXJyYXkob2JqLnVubG9ja2VkQWdlbnRzKVxuICAgID8gb2JqLnVubG9ja2VkQWdlbnRzLmZpbHRlcigoYSk6IGEgaXMgQWdlbnRJZCA9PiB0eXBlb2YgYSA9PT0gJ3N0cmluZycgJiYgYSBpbiBBR0VOVFMpXG4gICAgOiBbJ2NsYXNzaWNfYnVubnknLCAnY3VzdG9tJ107XG4gIGlmICghdmFsaWRBZ2VudHMuaW5jbHVkZXMoJ2NsYXNzaWNfYnVubnknKSkgdmFsaWRBZ2VudHMudW5zaGlmdCgnY2xhc3NpY19idW5ueScpO1xuICBpZiAoIXZhbGlkQWdlbnRzLmluY2x1ZGVzKCdjdXN0b20nKSkgdmFsaWRBZ2VudHMucHVzaCgnY3VzdG9tJyk7XG5cbiAgY29uc3QgZXF1aXBwZWRXZWFwb246IFdlYXBvbklkID1cbiAgICBvYmouZXF1aXBwZWRXZWFwb24gJiYgdmFsaWRXZWFwb25zLmluY2x1ZGVzKG9iai5lcXVpcHBlZFdlYXBvbilcbiAgICAgID8gb2JqLmVxdWlwcGVkV2VhcG9uXG4gICAgICA6ICdmbHVmZnknO1xuXG4gIGNvbnN0IGVxdWlwcGVkT3V0Zml0OiBPdXRmaXRJZCA9XG4gICAgb2JqLmVxdWlwcGVkT3V0Zml0ICYmIHZhbGlkT3V0Zml0cy5pbmNsdWRlcyhvYmouZXF1aXBwZWRPdXRmaXQpXG4gICAgICA/IG9iai5lcXVpcHBlZE91dGZpdFxuICAgICAgOiAnY2xhc3NpYyc7XG5cbiAgY29uc3QgZXF1aXBwZWRBZ2VudDogQWdlbnRJZCA9XG4gICAgb2JqLmVxdWlwcGVkQWdlbnQgJiYgdmFsaWRBZ2VudHMuaW5jbHVkZXMob2JqLmVxdWlwcGVkQWdlbnQpXG4gICAgICA/IG9iai5lcXVpcHBlZEFnZW50XG4gICAgICA6ICdjbGFzc2ljX2J1bm55JztcblxuICBjb25zdCBjbGFpbWVkRnJlZSA9IEFycmF5LmlzQXJyYXkob2JqLmJwQ2xhaW1lZEZyZWUpXG4gICAgPyBvYmouYnBDbGFpbWVkRnJlZS5maWx0ZXIoKG4pOiBuIGlzIG51bWJlciA9PiB0eXBlb2YgbiA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKG4pKVxuICAgIDogW107XG5cbiAgY29uc3QgY2xhaW1lZFByZW0gPSBBcnJheS5pc0FycmF5KG9iai5icENsYWltZWRQcmVtaXVtKVxuICAgID8gb2JqLmJwQ2xhaW1lZFByZW1pdW0uZmlsdGVyKChuKTogbiBpcyBudW1iZXIgPT4gdHlwZW9mIG4gPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShuKSlcbiAgICA6IFtdO1xuXG4gIGNvbnN0IGN1c3RvbUltZyA9XG4gICAgdHlwZW9mIG9iai5jdXN0b21BZ2VudEltYWdlID09PSAnc3RyaW5nJyAmJiBvYmouY3VzdG9tQWdlbnRJbWFnZS5zdGFydHNXaXRoKCdkYXRhOmltYWdlLycpXG4gICAgICA/IG9iai5jdXN0b21BZ2VudEltYWdlXG4gICAgICA6IG51bGw7XG5cbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAyLFxuICAgIGNvaW5zOiBzYW5pdGl6ZU51bWJlcihvYmouY29pbnMsIDAsIDApLFxuICAgIGJlc3RBbHRpdHVkZTogc2FuaXRpemVOdW1iZXIob2JqLmJlc3RBbHRpdHVkZSwgMCwgMCksXG4gICAgbWF4Rmxvb3JSZWFjaGVkOiBzYW5pdGl6ZU51bWJlcihvYmoubWF4Rmxvb3JSZWFjaGVkLCAxLCAxKSxcbiAgICBib3NzZXNEZWZlYXRlZDogc2FuaXRpemVOdW1iZXIob2JqLmJvc3Nlc0RlZmVhdGVkLCAwLCAwKSxcbiAgICB4cDogc2FuaXRpemVOdW1iZXIob2JqLnhwLCAwLCAwKSxcbiAgICBsZXZlbDogc2FuaXRpemVOdW1iZXIob2JqLmxldmVsLCAxLCAxKSxcbiAgICBicFhwOiBzYW5pdGl6ZU51bWJlcihvYmouYnBYcCwgMCwgMCksXG4gICAgYnBQcmVtaXVtOiBCb29sZWFuKG9iai5icFByZW1pdW0pLFxuICAgIGJwQ2xhaW1lZEZyZWU6IGNsYWltZWRGcmVlLFxuICAgIGJwQ2xhaW1lZFByZW1pdW06IGNsYWltZWRQcmVtLFxuICAgIHVubG9ja2VkV2VhcG9uczogdmFsaWRXZWFwb25zLFxuICAgIHVubG9ja2VkT3V0Zml0czogdmFsaWRPdXRmaXRzLFxuICAgIHVubG9ja2VkQWdlbnRzOiB2YWxpZEFnZW50cyxcbiAgICBlcXVpcHBlZFdlYXBvbixcbiAgICBlcXVpcHBlZE91dGZpdCxcbiAgICBlcXVpcHBlZEFnZW50LFxuICAgIGN1c3RvbUFnZW50SW1hZ2U6IGN1c3RvbUltZyxcbiAgICBoYXJkY29yZU1vZGU6IEJvb2xlYW4ob2JqLmhhcmRjb3JlTW9kZSksXG4gICAgbXV0ZWQ6IEJvb2xlYW4ob2JqLm11dGVkKSxcbiAgfTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsRmFsbGJhY2soKTogdW5rbm93biB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKFNUT1JBR0VfS0VZKTtcbiAgICBpZiAocmF3KSByZXR1cm4gSlNPTi5wYXJzZShyYXcpO1xuICB9IGNhdGNoIHtcbiAgICBjb25zdCBtZW0gPSBtZW1vcnlGYWxsYmFjay5nZXQoU1RPUkFHRV9LRVkpO1xuICAgIGlmIChtZW0pIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBKU09OLnBhcnNlKG1lbSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsRmFsbGJhY2soZGF0YTogU2F2ZURhdGEpOiB2b2lkIHtcbiAgY29uc3QganNvbiA9IEpTT04uc3RyaW5naWZ5KGRhdGEpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX0tFWSwganNvbik7XG4gIH0gY2F0Y2gge1xuICAgIG1lbW9yeUZhbGxiYWNrLnNldChTVE9SQUdFX0tFWSwganNvbik7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNhdmUoKTogU2F2ZURhdGEge1xuICByZXR1cm4gY3VycmVudFNhdmU7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBoeWRyYXRlU2F2ZSgpOiBQcm9taXNlPFNhdmVEYXRhPiB7XG4gIGNvbnN0IHBmU3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAocGZTdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHBmU3RvcmFnZS5nZXQ8U2F2ZURhdGE+KFNUT1JBR0VfS0VZLCB1bmRlZmluZWQpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA2MDApKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKGxvYWRlZCkge1xuICAgICAgICBjdXJyZW50U2F2ZSA9IHNhbml0aXplU2F2ZShsb2FkZWQpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgY3VycmVudFNhdmUgPSBzYW5pdGl6ZVNhdmUocmVhZExvY2FsRmFsbGJhY2soKSk7XG4gICAgfVxuXG4gICAgaWYgKHBmU3RvcmFnZS5vbkF1dG9TYXZlICYmICFhdXRvU2F2ZVVuc3ViKSB7XG4gICAgICBhdXRvU2F2ZVVuc3ViID0gcGZTdG9yYWdlLm9uQXV0b1NhdmUoXG4gICAgICAgICgpID0+ICh7IFtTVE9SQUdFX0tFWV06IGN1cnJlbnRTYXZlIH0pLFxuICAgICAgICB7IGludGVydmFsTXM6IDEwMDAwIH0sXG4gICAgICApO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBjdXJyZW50U2F2ZSA9IHNhbml0aXplU2F2ZShyZWFkTG9jYWxGYWxsYmFjaygpKTtcbiAgfVxuICByZXR1cm4gY3VycmVudFNhdmU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwZXJzaXN0U2F2ZSgpOiB2b2lkIHtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2UpIHtcbiAgICBwZlN0b3JhZ2Uuc2V0KFNUT1JBR0VfS0VZLCBjdXJyZW50U2F2ZSkuY2F0Y2goKCkgPT4ge1xuICAgICAgd3JpdGVMb2NhbEZhbGxiYWNrKGN1cnJlbnRTYXZlKTtcbiAgICB9KTtcbiAgfSBlbHNlIHtcbiAgICB3cml0ZUxvY2FsRmFsbGJhY2soY3VycmVudFNhdmUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRCYW5rQ29pbnMoYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoYW1vdW50KSB8fCBhbW91bnQgPD0gMCkgcmV0dXJuO1xuICBjdXJyZW50U2F2ZS5jb2lucyArPSBNYXRoLmZsb29yKGFtb3VudCk7XG4gIHBlcnNpc3RTYXZlKCk7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgWHBHYWluUmVzdWx0IHtcbiAgbGV2ZWxlZFVwOiBib29sZWFuO1xuICBuZXdMZXZlbDogbnVtYmVyO1xuICBsZXZlbEJvbnVzQ29pbnM6IG51bWJlcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFBsYXllclhwKGFtb3VudDogbnVtYmVyKTogWHBHYWluUmVzdWx0IHtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoYW1vdW50KSB8fCBhbW91bnQgPD0gMCkge1xuICAgIHJldHVybiB7IGxldmVsZWRVcDogZmFsc2UsIG5ld0xldmVsOiBjdXJyZW50U2F2ZS5sZXZlbCwgbGV2ZWxCb251c0NvaW5zOiAwIH07XG4gIH1cbiAgY29uc3QgZ2FpbmVkID0gTWF0aC5mbG9vcihhbW91bnQpO1xuICBjdXJyZW50U2F2ZS54cCArPSBnYWluZWQ7XG4gIGN1cnJlbnRTYXZlLmJwWHAgKz0gZ2FpbmVkO1xuXG4gIGxldCBsZXZlbGVkVXAgPSBmYWxzZTtcbiAgbGV0IGxldmVsQm9udXNDb2lucyA9IDA7XG5cbiAgd2hpbGUgKGN1cnJlbnRTYXZlLnhwID49IGdldFhwRm9yTGV2ZWwoY3VycmVudFNhdmUubGV2ZWwpKSB7XG4gICAgY3VycmVudFNhdmUueHAgLT0gZ2V0WHBGb3JMZXZlbChjdXJyZW50U2F2ZS5sZXZlbCk7XG4gICAgY3VycmVudFNhdmUubGV2ZWwgKz0gMTtcbiAgICBjb25zdCBib251cyA9IDEwICsgTWF0aC5taW4oNDAsIGN1cnJlbnRTYXZlLmxldmVsICogMik7XG4gICAgY3VycmVudFNhdmUuY29pbnMgKz0gYm9udXM7XG4gICAgbGV2ZWxCb251c0NvaW5zICs9IGJvbnVzO1xuICAgIGxldmVsZWRVcCA9IHRydWU7XG4gIH1cblxuICBwZXJzaXN0U2F2ZSgpO1xuICByZXR1cm4geyBsZXZlbGVkVXAsIG5ld0xldmVsOiBjdXJyZW50U2F2ZS5sZXZlbCwgbGV2ZWxCb251c0NvaW5zIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVCZXN0QWx0aXR1ZGUobWV0ZXJzOiBudW1iZXIsIGZsb29yID0gMSk6IGJvb2xlYW4ge1xuICBjb25zdCBtID0gTWF0aC5mbG9vcihtZXRlcnMpO1xuICBsZXQgY2hhbmdlZCA9IGZhbHNlO1xuICBpZiAoZmxvb3IgPiBjdXJyZW50U2F2ZS5tYXhGbG9vclJlYWNoZWQpIHtcbiAgICBjdXJyZW50U2F2ZS5tYXhGbG9vclJlYWNoZWQgPSBNYXRoLmZsb29yKGZsb29yKTtcbiAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgfVxuICBsZXQgaXNOZXdSZWNvcmQgPSBmYWxzZTtcbiAgaWYgKG0gPiBjdXJyZW50U2F2ZS5iZXN0QWx0aXR1ZGUpIHtcbiAgICBjdXJyZW50U2F2ZS5iZXN0QWx0aXR1ZGUgPSBtO1xuICAgIGlzTmV3UmVjb3JkID0gdHJ1ZTtcbiAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgfVxuICBpZiAoY2hhbmdlZCkgcGVyc2lzdFNhdmUoKTtcbiAgcmV0dXJuIGlzTmV3UmVjb3JkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5jcmVtZW50Qm9zc2VzRGVmZWF0ZWQoKTogdm9pZCB7XG4gIGN1cnJlbnRTYXZlLmJvc3Nlc0RlZmVhdGVkICs9IDE7XG4gIHBlcnNpc3RTYXZlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRIYXJkY29yZU1vZGUoZW5hYmxlZDogYm9vbGVhbik6IHZvaWQge1xuICBjdXJyZW50U2F2ZS5oYXJkY29yZU1vZGUgPSBCb29sZWFuKGVuYWJsZWQpO1xuICBwZXJzaXN0U2F2ZSgpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0Q3VzdG9tQWdlbnRJbWFnZShkYXRhVXJsOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gIGN1cnJlbnRTYXZlLmN1c3RvbUFnZW50SW1hZ2UgPSBkYXRhVXJsO1xuICBpZiAoZGF0YVVybCkge1xuICAgIGlmICghY3VycmVudFNhdmUudW5sb2NrZWRBZ2VudHMuaW5jbHVkZXMoJ2N1c3RvbScpKSB7XG4gICAgICBjdXJyZW50U2F2ZS51bmxvY2tlZEFnZW50cy5wdXNoKCdjdXN0b20nKTtcbiAgICB9XG4gICAgY3VycmVudFNhdmUuZXF1aXBwZWRBZ2VudCA9ICdjdXN0b20nO1xuICB9XG4gIHBlcnNpc3RTYXZlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRNdXRlZFN0YXRlKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIGN1cnJlbnRTYXZlLm11dGVkID0gbXV0ZWQ7XG4gIHBlcnNpc3RTYXZlKCk7XG59XG5cbmZ1bmN0aW9uIGdyYW50QmF0dGxlUGFzc1Jld2FyZChyZXdhcmQ6IEJhdHRsZVBhc3NSZXdhcmQpOiB2b2lkIHtcbiAgaWYgKHJld2FyZC50eXBlID09PSAnY29pbnMnICYmIHJld2FyZC5hbW91bnQpIHtcbiAgICBjdXJyZW50U2F2ZS5jb2lucyArPSByZXdhcmQuYW1vdW50O1xuICB9IGVsc2UgaWYgKHJld2FyZC50eXBlID09PSAnd2VhcG9uJyAmJiByZXdhcmQuaXRlbUlkICYmIHJld2FyZC5pdGVtSWQgaW4gV0VBUE9OUykge1xuICAgIGlmICghY3VycmVudFNhdmUudW5sb2NrZWRXZWFwb25zLmluY2x1ZGVzKHJld2FyZC5pdGVtSWQpKSB7XG4gICAgICBjdXJyZW50U2F2ZS51bmxvY2tlZFdlYXBvbnMucHVzaChyZXdhcmQuaXRlbUlkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3VycmVudFNhdmUuY29pbnMgKz0gNDU7XG4gICAgfVxuICB9IGVsc2UgaWYgKHJld2FyZC50eXBlID09PSAnb3V0Zml0JyAmJiByZXdhcmQuaXRlbUlkICYmIHJld2FyZC5pdGVtSWQgaW4gT1VURklUUykge1xuICAgIGlmICghY3VycmVudFNhdmUudW5sb2NrZWRPdXRmaXRzLmluY2x1ZGVzKHJld2FyZC5pdGVtSWQpKSB7XG4gICAgICBjdXJyZW50U2F2ZS51bmxvY2tlZE91dGZpdHMucHVzaChyZXdhcmQuaXRlbUlkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3VycmVudFNhdmUuY29pbnMgKz0gNDU7XG4gICAgfVxuICB9IGVsc2UgaWYgKHJld2FyZC50eXBlID09PSAnYWdlbnQnICYmIHJld2FyZC5pdGVtSWQgJiYgcmV3YXJkLml0ZW1JZCBpbiBBR0VOVFMpIHtcbiAgICBpZiAoIWN1cnJlbnRTYXZlLnVubG9ja2VkQWdlbnRzLmluY2x1ZGVzKHJld2FyZC5pdGVtSWQpKSB7XG4gICAgICBjdXJyZW50U2F2ZS51bmxvY2tlZEFnZW50cy5wdXNoKHJld2FyZC5pdGVtSWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdXJyZW50U2F2ZS5jb2lucyArPSA2MDtcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1eUJhdHRsZVBhc3NQcmVtaXVtKCk6IGJvb2xlYW4ge1xuICBpZiAoY3VycmVudFNhdmUuYnBQcmVtaXVtIHx8IGN1cnJlbnRTYXZlLmNvaW5zIDwgQlBfUFJFTUlVTV9QUklDRSkgcmV0dXJuIGZhbHNlO1xuICBjdXJyZW50U2F2ZS5jb2lucyAtPSBCUF9QUkVNSVVNX1BSSUNFO1xuICBjdXJyZW50U2F2ZS5icFByZW1pdW0gPSB0cnVlO1xuICBwZXJzaXN0U2F2ZSgpO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsYWltQmF0dGxlUGFzc1Jld2FyZCh0aWVyOiBudW1iZXIsIHRyYWNrOiAnZnJlZScgfCAncHJlbWl1bScpOiBib29sZWFuIHtcbiAgY29uc3QgY3VycmVudFRpZXIgPSBnZXRCYXR0bGVQYXNzVGllcihjdXJyZW50U2F2ZS5icFhwKTtcbiAgaWYgKHRpZXIgPiBjdXJyZW50VGllcikgcmV0dXJuIGZhbHNlO1xuICBpZiAodHJhY2sgPT09ICdwcmVtaXVtJyAmJiAhY3VycmVudFNhdmUuYnBQcmVtaXVtKSByZXR1cm4gZmFsc2U7XG5cbiAgY29uc3QgY2xhaW1lZEFyciA9IHRyYWNrID09PSAnZnJlZScgPyBjdXJyZW50U2F2ZS5icENsYWltZWRGcmVlIDogY3VycmVudFNhdmUuYnBDbGFpbWVkUHJlbWl1bTtcbiAgaWYgKGNsYWltZWRBcnIuaW5jbHVkZXModGllcikpIHJldHVybiBmYWxzZTtcblxuICBjb25zdCBkZWYgPSBCQVRUTEVfUEFTU19USUVSUy5maW5kKCh0KSA9PiB0LnRpZXIgPT09IHRpZXIpO1xuICBpZiAoIWRlZikgcmV0dXJuIGZhbHNlO1xuXG4gIGNsYWltZWRBcnIucHVzaCh0aWVyKTtcbiAgZ3JhbnRCYXR0bGVQYXNzUmV3YXJkKHRyYWNrID09PSAnZnJlZScgPyBkZWYuZnJlZSA6IGRlZi5wcmVtaXVtKTtcbiAgcGVyc2lzdFNhdmUoKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbGFpbUFsbEF2YWlsYWJsZUJhdHRsZVBhc3MoKTogbnVtYmVyIHtcbiAgY29uc3QgY3VycmVudFRpZXIgPSBnZXRCYXR0bGVQYXNzVGllcihjdXJyZW50U2F2ZS5icFhwKTtcbiAgbGV0IGNvdW50ID0gMDtcbiAgZm9yIChjb25zdCBkZWYgb2YgQkFUVExFX1BBU1NfVElFUlMpIHtcbiAgICBpZiAoZGVmLnRpZXIgPiBjdXJyZW50VGllcikgYnJlYWs7XG4gICAgaWYgKCFjdXJyZW50U2F2ZS5icENsYWltZWRGcmVlLmluY2x1ZGVzKGRlZi50aWVyKSkge1xuICAgICAgY3VycmVudFNhdmUuYnBDbGFpbWVkRnJlZS5wdXNoKGRlZi50aWVyKTtcbiAgICAgIGdyYW50QmF0dGxlUGFzc1Jld2FyZChkZWYuZnJlZSk7XG4gICAgICBjb3VudCsrO1xuICAgIH1cbiAgICBpZiAoY3VycmVudFNhdmUuYnBQcmVtaXVtICYmICFjdXJyZW50U2F2ZS5icENsYWltZWRQcmVtaXVtLmluY2x1ZGVzKGRlZi50aWVyKSkge1xuICAgICAgY3VycmVudFNhdmUuYnBDbGFpbWVkUHJlbWl1bS5wdXNoKGRlZi50aWVyKTtcbiAgICAgIGdyYW50QmF0dGxlUGFzc1Jld2FyZChkZWYucHJlbWl1bSk7XG4gICAgICBjb3VudCsrO1xuICAgIH1cbiAgfVxuICBpZiAoY291bnQgPiAwKSBwZXJzaXN0U2F2ZSgpO1xuICByZXR1cm4gY291bnQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudFVuY2xhaW1lZEJhdHRsZVBhc3NSZXdhcmRzKCk6IG51bWJlciB7XG4gIGNvbnN0IGN1cnJlbnRUaWVyID0gZ2V0QmF0dGxlUGFzc1RpZXIoY3VycmVudFNhdmUuYnBYcCk7XG4gIGxldCBjb3VudCA9IDA7XG4gIGZvciAoY29uc3QgZGVmIG9mIEJBVFRMRV9QQVNTX1RJRVJTKSB7XG4gICAgaWYgKGRlZi50aWVyID4gY3VycmVudFRpZXIpIGJyZWFrO1xuICAgIGlmICghY3VycmVudFNhdmUuYnBDbGFpbWVkRnJlZS5pbmNsdWRlcyhkZWYudGllcikpIGNvdW50Kys7XG4gICAgaWYgKGN1cnJlbnRTYXZlLmJwUHJlbWl1bSAmJiAhY3VycmVudFNhdmUuYnBDbGFpbWVkUHJlbWl1bS5pbmNsdWRlcyhkZWYudGllcikpIGNvdW50Kys7XG4gIH1cbiAgcmV0dXJuIGNvdW50O1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZPTlRfRElTUExBWSB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgeyBoeWRyYXRlU2F2ZSB9IGZyb20gJy4uL3BsYXRmb3JtJztcblxuZXhwb3J0IGNsYXNzIEJvb3RTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdCb290U2NlbmUnKTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjOGZkM2ZmJyk7XG5cbiAgICBjb25zdCB0aXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgaCAvIDIgLSA0NCwgJ1x1MDQxRlx1MDQ0MFx1MDQ0Qlx1MDQzMy1cdTA0MjFcdTA0M0FcdTA0M0VcdTA0M0EgXHUwNDFBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM3XHUwNDMwXHUwNDRGXHUwNDQ2Jywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMzJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyM1YTMxMTgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgYmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUodyAvIDIsIGggLyAyICsgMTIsIDI2MCwgMjIsIDB4NWEzMTE4LCAwLjg1KTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKHcgLyAyIC0gMTI2LCBoIC8gMiArIDEyLCA0LCAxNCwgMHhmZmQxNDcpLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdwcm9ncmVzcycsIChwOiBudW1iZXIpID0+IHtcbiAgICAgIGlmIChiYXJGaWxsICYmIGJhckZpbGwuYWN0aXZlKSB7XG4gICAgICAgIGJhckZpbGwud2lkdGggPSBNYXRoLm1heCg0LCAyNTIgKiBwKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmxvYWQub25jZSgnY29tcGxldGUnLCAoKSA9PiB7XG4gICAgICBpZiAodGl0bGUuYWN0aXZlKSB0aXRsZS5kZXN0cm95KCk7XG4gICAgICBpZiAoYmFyQmcuYWN0aXZlKSBiYXJCZy5kZXN0cm95KCk7XG4gICAgICBpZiAoYmFyRmlsbC5hY3RpdmUpIGJhckZpbGwuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gQmFja2dyb3VuZHNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX21lYWRvdycsICdhc3NldHMvYmFja2dyb3VuZHMvYmdfbWVhZG93LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfY2xvdWRzJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ19jbG91ZHMucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19jb3Ntb3MnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX2Nvc21vcy5wbmcnKTtcblxuICAgIC8vIFBsYXllciBvdXRmaXRzICg0IGNsYXNzaWMgcmFzdGVyIHNwcml0ZXMpXG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXRidW5ueV9jbGFzc2ljJywgJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X2NsYXNzaWMucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXRidW5ueV9iaXJkJywgJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X2JpcmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXRidW5ueV9zcGFjZScsICdhc3NldHMvc3ByaXRlcy9jYXRidW5ueV9zcGFjZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhdGJ1bm55X25pbmphJywgJ2Fzc2V0cy9zcHJpdGVzL2NhdGJ1bm55X25pbmphLnBuZycpO1xuXG4gICAgLy8gUGxhdGZvcm1zICYgY29sbGVjdGlibGVzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbGF0X2dyYXNzJywgJ2Fzc2V0cy9zcHJpdGVzL3BsYXRfZ3Jhc3MucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbGF0X2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL3BsYXRfY2xvdWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbGF0X2JyZWFrYWJsZScsICdhc3NldHMvc3ByaXRlcy9wbGF0X2JyZWFrYWJsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BsYXRfc3ByaW5nJywgJ2Fzc2V0cy9zcHJpdGVzL3BsYXRfc3ByaW5nLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGxhdF9zaG9wJywgJ2Fzc2V0cy9zcHJpdGVzL3BsYXRfc2hvcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvaW5fY2Fycm90JywgJ2Fzc2V0cy9zcHJpdGVzL2NvaW5fY2Fycm90LnBuZycpO1xuXG4gICAgLy8gRW5lbWllcyAmIEJvc3MgIzFcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X2Ryb25lJywgJ2Fzc2V0cy9zcHJpdGVzL2VuZW15X2Ryb25lLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW5lbXlfY2xvdWQnLCAnYXNzZXRzL3Nwcml0ZXMvZW5lbXlfY2xvdWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdib3NzX3ZhY3V1bScsICdhc3NldHMvc3ByaXRlcy9ib3NzX3ZhY3V1bS5wbmcnKTtcblxuICAgIC8vIEF1ZGlvXG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdiZ21fc2t5X2hvcCcsICdhc3NldHMvYXVkaW8vYmdtX3NreV9ob3Aud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfanVtcCcsICdhc3NldHMvYXVkaW8vc2Z4X2p1bXAud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfc3ByaW5nJywgJ2Fzc2V0cy9hdWRpby9zZnhfc3ByaW5nLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X3Nob290JywgJ2Fzc2V0cy9hdWRpby9zZnhfc2hvb3Qud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfbGFzZXInLCAnYXNzZXRzL2F1ZGlvL3NmeF9sYXNlci53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9jb2luJywgJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9oaXQnLCAnYXNzZXRzL2F1ZGlvL3NmeF9oaXQud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfYm9zc19oaXQnLCAnYXNzZXRzL2F1ZGlvL3NmeF9ib3NzX2hpdC53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9ib3NzX2xhc2VyJywgJ2Fzc2V0cy9hdWRpby9zZnhfYm9zc19sYXNlci53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9icmVhaycsICdhc3NldHMvYXVkaW8vc2Z4X2JyZWFrLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2J1eScsICdhc3NldHMvYXVkaW8vc2Z4X2J1eS53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9nYW1lb3ZlcicsICdhc3NldHMvYXVkaW8vc2Z4X2dhbWVvdmVyLndhdicpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY3JlYXRlUGFydGljbGVUZXh0dXJlcygpO1xuXG4gICAgY29uc3QgZm9udHNSZWFkeSA9IGRvY3VtZW50LmZvbnRzID8gZG9jdW1lbnQuZm9udHMucmVhZHkuY2F0Y2goKCkgPT4ge30pIDogUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgUHJvbWlzZS5hbGwoW2h5ZHJhdGVTYXZlKCksIGZvbnRzUmVhZHldKS5maW5hbGx5KCgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjZW5lICYmIHRoaXMuc2NlbmUuaXNBY3RpdmUoJ0Jvb3RTY2VuZScpKSB7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUGFydGljbGVUZXh0dXJlcygpOiB2b2lkIHtcbiAgICBjb25zdCBvdXRsaW5lID0gMHg1NDJlMWI7XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdmeF9wdWZmJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOTUpO1xuICAgICAgZy5maWxsQ2lyY2xlKDE2LCAxNiwgMTIpO1xuICAgICAgZy5maWxsQ2lyY2xlKDEwLCAxNSwgNyk7XG4gICAgICBnLmZpbGxDaXJjbGUoMjIsIDE1LCA3KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmMWY3LCAwLjkpO1xuICAgICAgZy5maWxsQ2lyY2xlKDE0LCAxMywgNik7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZnhfcHVmZicsIDMyLCAzMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdmeF9zdGFyJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDEpO1xuICAgICAgZy5saW5lU3R5bGUoMi41LCBvdXRsaW5lLCAwLjY1KTtcbiAgICAgIGNvbnN0IGN4ID0gMTY7XG4gICAgICBjb25zdCBjeSA9IDE2O1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgICBjb25zdCByID0gaSAlIDIgPT09IDAgPyAxMyA6IDYuNTtcbiAgICAgICAgY29uc3QgYSA9IChNYXRoLlBJIC8gNSkgKiBpIC0gTWF0aC5QSSAvIDI7XG4gICAgICAgIGNvbnN0IHB4ID0gY3ggKyBNYXRoLmNvcyhhKSAqIHI7XG4gICAgICAgIGNvbnN0IHB5ID0gY3kgKyBNYXRoLnNpbihhKSAqIHI7XG4gICAgICAgIGlmIChpID09PSAwKSBnLm1vdmVUbyhweCwgcHkpO1xuICAgICAgICBlbHNlIGcubGluZVRvKHB4LCBweSk7XG4gICAgICB9XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5maWxsUGF0aCgpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTQsIDEzLCAzLjIpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X3N0YXInLCAzMiwgMzIpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZnhfbGFzZXInKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweDc0ZjJmZiwgMC41NSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdCgxLCAwLCAxNCwgMzYsIDcpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOTgpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoNCwgMywgOCwgMzAsIDQpO1xuICAgICAgZy5saW5lU3R5bGUoMiwgMHgzYjZkOGMsIDAuNTUpO1xuICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdCgyLCAxLCAxMiwgMzQsIDYpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X2xhc2VyJywgMTYsIDM2KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2Z4X29yYicpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmY2YjhiLCAwLjM1KTtcbiAgICAgIGcuZmlsbENpcmNsZSgxNiwgMTYsIDE1KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmY3YWEyLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSgxNiwgMTYsIDEwLjUpO1xuICAgICAgZy5saW5lU3R5bGUoMi41LCBvdXRsaW5lLCAwLjg1KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDE2LCAxNiwgMTAuNSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZjZjMiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTMsIDEzLCA0LjIpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X29yYicsIDMyLCAzMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdmeF93b29kJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhjOThhNTIsIDEpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoMiwgNSwgMjgsIDEzLCA1KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZTNhODZiLCAwLjg1KTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KDUsIDcsIDIyLCA0LCAyKTtcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgb3V0bGluZSwgMSk7XG4gICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KDIsIDUsIDI4LCAxMywgNSk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZnhfd29vZCcsIDMyLCAyNCk7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdmeF9pY2UnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGE4ZWZmZiwgMC45Nik7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4M2E2ZjhmLCAwLjg1KTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KDYsIDMsIDEyLCAyNiwgNik7XG4gICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KDYsIDMsIDEyLCAyNiwgNik7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45Mik7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdCg5LCA3LCA0LCAxNCwgMik7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZnhfaWNlJywgMjQsIDMyKTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2Z4X2Jvb21lcmFuZycpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcubGluZVN0eWxlKDksIG91dGxpbmUsIDAuOCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5hcmMoMTYsIDE2LCAxMC41LCAtTWF0aC5QSSAqIDAuODUsIE1hdGguUEkgKiAwLjI1KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgZy5saW5lU3R5bGUoNS41LCAweGZmZmZmZiwgMSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5hcmMoMTYsIDE2LCAxMC41LCAtTWF0aC5QSSAqIDAuODUsIE1hdGguUEkgKiAwLjI1KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X2Jvb21lcmFuZycsIDMyLCAzMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdmeF9yb2NrZXQnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmODQ1YywgMSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdCg1LCA1LCAxNCwgMjIsIDcpO1xuICAgICAgZy5saW5lU3R5bGUoMi41LCBvdXRsaW5lLCAwLjk1KTtcbiAgICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoNSwgNSwgMTQsIDIyLCA3KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZlMDY2LCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSgxMiwgMTMsIDQpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTAuNSwgMTEuNSwgMS44KTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdmeF9yb2NrZXQnLCAyNCwgMzIpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZnhfbWV0ZW9yJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZjhhNDcsIDAuNDUpO1xuICAgICAgZy5maWxsQ2lyY2xlKDE4LCAxOSwgMTYpO1xuICAgICAgZy5maWxsU3R5bGUoMHg4YzUzMzQsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKDE4LCAxOSwgMTEuNSk7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIG91dGxpbmUsIDEpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoMTgsIDE5LCAxMS41KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZkMTY2LCAwLjk1KTtcbiAgICAgIGcuZmlsbENpcmNsZSgxNC41LCAxNS41LCA0LjUpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X21ldGVvcicsIDM2LCAzNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBhdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7XG4gIEFHRU5UUyxcbiAgQk9TU19JTlRFUlZBTF9NRVRFUlMsXG4gIEJPU1NfU1RPTVBfVkVMT0NJVFksXG4gIEZJUlNUX0JPU1NfQUxUSVRVREUsXG4gIEZMT09SUyxcbiAgRk9OVF9CT0RZLFxuICBGT05UX0RJU1BMQVksXG4gIGdldEJvc3NGb3JFbmNvdW50ZXIsXG4gIGdldEZsb29yRm9yQWx0aXR1ZGUsXG4gIEdSQVZJVFksXG4gIEhBUkRDT1JFX0JBU0VfTElWRVMsXG4gIEhBUkRDT1JFX1JFV0FSRF9NVUxULFxuICBKVU1QX1ZFTE9DSVRZLFxuICBNQVhfTElWRVMsXG4gIE1BWF9NT1ZFX1NQRUVELFxuICBNT1ZFX0FDQ0VMLFxuICBNT1ZFX0RSQUcsXG4gIFBJWEVMU19QRVJfTUVURVIsXG4gIFNQUklOR19WRUxPQ0lUWSxcbiAgU1RPTVBfVkVMT0NJVFksXG4gIFRPVEFMX0ZMT09SUyxcbiAgV0VBUE9OUyxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQge1xuICBhZGRCYW5rQ29pbnMsXG4gIGFkZFBsYXllclhwLFxuICBnZXRTYXZlLFxuICBpbmNyZW1lbnRCb3NzZXNEZWZlYXRlZCxcbiAgdXBkYXRlQmVzdEFsdGl0dWRlLFxufSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBlbnN1cmVCb3NzVGV4dHVyZSwgcmVzb2x2ZVBsYXllclRleHR1cmUgfSBmcm9tICcuLi9wcm9jZWR1cmFsQXJ0JztcbmltcG9ydCB7IHNob3BVSSB9IGZyb20gJy4uL3Nob3BVSSc7XG5pbXBvcnQge1xuICBBZ2VudFBlcmtzLFxuICBCaW9tZUlkLFxuICBCb3NzRGVmLFxuICBCb3NzUGF0dGVybixcbiAgRmxvb3JEZWYsXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbnR5cGUgUGxhdGZvcm1LaW5kID0gJ25vcm1hbCcgfCAnbW92aW5nJyB8ICdicmVha2FibGUnIHwgJ3NwcmluZycgfCAnc2hvcCc7XG5cbmludGVyZmFjZSBQbGF0Zm9ybUl0ZW0ge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc3ByaW5nU3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBraW5kOiBQbGF0Zm9ybUtpbmQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB3aWR0aDogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICBicm9rZW46IGJvb2xlYW47XG4gIHNob3BVc2VkOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgQ29pbkl0ZW0ge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIGNvbGxlY3RlZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEVuZW15SXRlbSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBraW5kOiAnZHJvbmUnIHwgJ2Nsb3VkJztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIGhwOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBzbG93VGltZXI6IG51bWJlcjtcbiAgc2hvb3RUaW1lcjogbnVtYmVyO1xuICBjYW5TaG9vdDogYm9vbGVhbjtcbiAgdHJhY2tQbGF5ZXI6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBQcm9qZWN0aWxlSXRlbSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgZGFtYWdlOiBudW1iZXI7XG4gIGhvbWluZzogYm9vbGVhbjtcbiAgcGllcmNpbmc6IGJvb2xlYW47XG4gIGJvb21lcmFuZzogYm9vbGVhbjtcbiAgd2F2ZVBoYXNlOiBudW1iZXI7XG4gIHdhdmVBbXA6IG51bWJlcjtcbiAgd2F2ZU9yaWdpblg6IG51bWJlcjtcbiAgc3BsYXNoUmFkaXVzOiBudW1iZXI7XG4gIHNsb3dGYWN0b3I6IG51bWJlcjtcbiAgbGlnaHRuaW5nOiBib29sZWFuO1xuICBjb2xvcjogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgaGl0SWRzOiBTZXQ8b2JqZWN0Pjtcbn1cblxuaW50ZXJmYWNlIEJvc3NQcm9qZWN0aWxlIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBob21pbmc6IGJvb2xlYW47XG4gIGxpZmU6IG51bWJlcjtcbiAgcmFkaXVzOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBCb3NzU2hvY2t3YXZlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBtYXhSYWRpdXM6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgaGl0UGxheWVyOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgQm9zc1N0YXRlIHtcbiAgZGVmOiBCb3NzRGVmO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZnhHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHRhcmdldFk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgaHA6IG51bWJlcjtcbiAgbWF4SHA6IG51bWJlcjtcbiAgZW5jb3VudGVySW5kZXg6IG51bWJlcjtcbiAgc3RhdGU6ICdlbnRlcicgfCAncGF0cm9sJyB8ICd0ZWxlZ3JhcGgnIHwgJ2F0dGFjayc7XG4gIGFjdGl2ZVBhdHRlcm46IEJvc3NQYXR0ZXJuO1xuICB1c2VTZWNvbmRhcnlOZXh0OiBib29sZWFuO1xuICBzdGF0ZVRpbWVyOiBudW1iZXI7XG4gIG9yYlRpbWVyOiBudW1iZXI7XG4gIGRhc2hUYXJnZXRYOiBudW1iZXI7XG4gIGRhc2hUYXJnZXRZOiBudW1iZXI7XG4gIGRhc2hCdXJzdERvbmU6IGJvb2xlYW47XG4gIGxhc2VyU3dlZXBPZmZzZXQ6IG51bWJlcjtcbiAgZW5yYWdlZDogYm9vbGVhbjtcbiAgc2hpZWxkQW5nbGU6IG51bWJlcjtcbiAgc2hpZWxkT3JiczogbnVtYmVyO1xuICBzdG9tcENvb2xkb3duOiBudW1iZXI7XG4gIGh1cnRGbGFzaDogbnVtYmVyO1xuICBzbG93VGltZXI6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIC8vIEJhY2tncm91bmQgbGF5ZXJzIChzY3JlZW4tZml4ZWQpXG4gIHByaXZhdGUgc2t5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJnTWVhZG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGJnQ2xvdWRzITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGJnQ29zbW9zITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJhaWxMZWZ0ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSByYWlsUmlnaHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuXG4gIC8vIFdvcmxkIGNvbnRhaW5lclxuICBwcml2YXRlIHdvcmxkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB3b3JsZFNjYWxlID0gMTtcbiAgcHJpdmF0ZSB3b3JsZE9mZnNldFggPSAwO1xuXG4gIC8vIFBsYXllciBzdGF0ZVxuICBwcml2YXRlIHBsYXllclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwbGF5ZXJTaGllbGRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbGlnaHRuaW5nR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBsYXllckJhc2VTY2FsZSA9IDAuMzI7XG4gIHByaXZhdGUgcGxheWVyWCA9IFdPUkxEX1dJRFRIIC8gMjtcbiAgcHJpdmF0ZSBwbGF5ZXJZID0gMDtcbiAgcHJpdmF0ZSBwbGF5ZXJWeCA9IDA7XG4gIHByaXZhdGUgcGxheWVyVnkgPSAwO1xuICBwcml2YXRlIHBsYXllclNxdWFzaFggPSAxO1xuICBwcml2YXRlIHBsYXllclNxdWFzaFkgPSAxO1xuICBwcml2YXRlIGludnVsblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBmaXJlQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHNwaW5UaW1lciA9IDA7XG4gIHByaXZhdGUgc2hpZWxkUmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzaGllbGRUaW1lciA9IDA7XG4gIHByaXZhdGUgbGlnaHRuaW5nRmxhc2hUaW1lciA9IDA7XG5cbiAgLy8gQ2FtZXJhICYgY2xpbWIgc3RhdGVcbiAgcHJpdmF0ZSBjYW1lcmFZID0gMDtcbiAgcHJpdmF0ZSBzdGFydFkgPSAwO1xuICBwcml2YXRlIGhpZ2hlc3RZID0gMDtcbiAgcHJpdmF0ZSBhbHRpdHVkZU1ldGVycyA9IDA7XG4gIHByaXZhdGUgbGFzdFhwQWx0aXR1ZGUgPSAwO1xuICBwcml2YXRlIHJ1bkNvaW5zID0gMDtcbiAgcHJpdmF0ZSBydW5YcCA9IDA7XG4gIHByaXZhdGUgbGl2ZXMgPSBNQVhfTElWRVM7XG4gIHByaXZhdGUgbWF4TGl2ZXMgPSBNQVhfTElWRVM7XG4gIHByaXZhdGUgaGFyZGNvcmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjdXJyZW50Rmxvb3I6IEZsb29yRGVmID0gRkxPT1JTWzBdO1xuICBwcml2YXRlIGN1cnJlbnRCaW9tZTogQmlvbWVJZCA9ICdtZWFkb3cnO1xuICBwcml2YXRlIGJvc3NFbmNvdW50ZXJJbmRleCA9IDA7XG4gIHByaXZhdGUgbmV4dEJvc3NBbHRpdHVkZSA9IEZJUlNUX0JPU1NfQUxUSVRVREU7XG4gIHByaXZhdGUgaGlnaGVzdFNwYXduZWRZID0gMDtcbiAgcHJpdmF0ZSBsYXN0U2hvcFNwYXduQWx0aXR1ZGUgPSAwO1xuICBwcml2YXRlIGFtYmllbnRUaW1lciA9IDA7XG5cbiAgLy8gRW50aXRpZXNcbiAgcHJpdmF0ZSBwbGF0Zm9ybXM6IFBsYXRmb3JtSXRlbVtdID0gW107XG4gIHByaXZhdGUgY29pbnM6IENvaW5JdGVtW10gPSBbXTtcbiAgcHJpdmF0ZSBlbmVtaWVzOiBFbmVteUl0ZW1bXSA9IFtdO1xuICBwcml2YXRlIHByb2plY3RpbGVzOiBQcm9qZWN0aWxlSXRlbVtdID0gW107XG4gIHByaXZhdGUgYm9zc1Byb2plY3RpbGVzOiBCb3NzUHJvamVjdGlsZVtdID0gW107XG4gIHByaXZhdGUgYm9zc1Nob2Nrd2F2ZXM6IEJvc3NTaG9ja3dhdmVbXSA9IFtdO1xuICBwcml2YXRlIGJvc3M6IEJvc3NTdGF0ZSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIElucHV0IHN0YXRlXG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICBsZWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHJpZ2h0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB1cDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB3OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHBvaW50ZXJEb3duID0gZmFsc2U7XG4gIHByaXZhdGUgcG9pbnRlclRhcmdldFg6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIEhVRCBlbGVtZW50cyAoc2NyZWVuLXNwYWNlKVxuICBwcml2YXRlIGh1ZEFsdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBodWRGbG9vclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBodWRIYXJkY29yZUJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkQ29pbnNUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkTGl2ZXNUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkV2VhcG9uVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG11dGVCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG11dGVMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEJvc3MgSFVEXG4gIHByaXZhdGUgYm9zc0h1ZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYm9zc05hbWVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYm9zc0hwRmlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgYmFubmVyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEdhbWUgT3ZlciBvdmVybGF5XG4gIHByaXZhdGUgZ2FtZU92ZXJDb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyBMaWZlY3ljbGUgZmxhZ3NcbiAgcHJpdmF0ZSBzY3JlZW5TdGF0ZTogR2FtZVNjcmVlbiA9ICdwbGF5aW5nJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkZXN0cm95ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbGFwc2VkU2VjID0gMDtcbiAgcHJpdmF0ZSBzaGFrZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBzaGFrZUludGVuc2l0eSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ0dhbWVTY2VuZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRBZ2VudFBlcmtzKCk6IEFnZW50UGVya3Mge1xuICAgIGNvbnN0IHNhdmUgPSBnZXRTYXZlKCk7XG4gICAgcmV0dXJuIChBR0VOVFNbc2F2ZS5lcXVpcHBlZEFnZW50XSA/PyBBR0VOVFMuY2xhc3NpY19idW5ueSkucGVya3M7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuZGVzdHJveWVkID0gZmFsc2U7XG4gICAgdGhpcy5wbGF0Zm9ybXMgPSBbXTtcbiAgICB0aGlzLmNvaW5zID0gW107XG4gICAgdGhpcy5lbmVtaWVzID0gW107XG4gICAgdGhpcy5wcm9qZWN0aWxlcyA9IFtdO1xuICAgIHRoaXMuYm9zc1Byb2plY3RpbGVzID0gW107XG4gICAgdGhpcy5ib3NzU2hvY2t3YXZlcyA9IFtdO1xuICAgIHRoaXMuYm9zcyA9IG51bGw7XG4gICAgdGhpcy5nYW1lT3ZlckNvbnRhaW5lciA9IG51bGw7XG5cbiAgICBjb25zdCBzYXZlID0gZ2V0U2F2ZSgpO1xuICAgIGNvbnN0IHBlcmtzID0gdGhpcy5nZXRBZ2VudFBlcmtzKCk7XG4gICAgdGhpcy5oYXJkY29yZSA9IHNhdmUuaGFyZGNvcmVNb2RlO1xuICAgIC8vIEhhcmRjb3JlIGlzIHN0cmljdGx5IDEgbGlmZSByZWdhcmRsZXNzIG9mIGFnZW50IGV4dHJhTGl2ZXNcbiAgICB0aGlzLm1heExpdmVzID0gdGhpcy5oYXJkY29yZSA/IEhBUkRDT1JFX0JBU0VfTElWRVMgOiBNQVhfTElWRVMgKyAocGVya3MuZXh0cmFMaXZlcyA/PyAwKTtcbiAgICB0aGlzLmxpdmVzID0gdGhpcy5tYXhMaXZlcztcblxuICAgIHRoaXMucGxheWVyWCA9IFdPUkxEX1dJRFRIIC8gMjtcbiAgICB0aGlzLnBsYXllclkgPSAtNjA7XG4gICAgdGhpcy5wbGF5ZXJWeCA9IDA7XG4gICAgdGhpcy5wbGF5ZXJWeSA9IEpVTVBfVkVMT0NJVFkgKiAoMSArIChwZXJrcy5qdW1wTXVsdCA/PyAwKSk7XG4gICAgdGhpcy5wbGF5ZXJTcXVhc2hYID0gMTtcbiAgICB0aGlzLnBsYXllclNxdWFzaFkgPSAxO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAwO1xuICAgIHRoaXMuZmlyZUNvb2xkb3duID0gMDtcbiAgICB0aGlzLnNwaW5UaW1lciA9IDA7XG4gICAgdGhpcy5zaGllbGRSZWFkeSA9ICF0aGlzLmhhcmRjb3JlICYmIEJvb2xlYW4ocGVya3Muc2hpZWxkSW50ZXJ2YWxTZWMpO1xuICAgIHRoaXMuc2hpZWxkVGltZXIgPSAwO1xuICAgIHRoaXMubGlnaHRuaW5nRmxhc2hUaW1lciA9IDA7XG5cbiAgICB0aGlzLnN0YXJ0WSA9IC02MDtcbiAgICB0aGlzLmhpZ2hlc3RZID0gLTYwO1xuICAgIHRoaXMuY2FtZXJhWSA9IC0zNjA7XG4gICAgdGhpcy5hbHRpdHVkZU1ldGVycyA9IDA7XG4gICAgdGhpcy5sYXN0WHBBbHRpdHVkZSA9IDA7XG4gICAgdGhpcy5ydW5Db2lucyA9IDA7XG4gICAgdGhpcy5ydW5YcCA9IDA7XG4gICAgdGhpcy5jdXJyZW50Rmxvb3IgPSBGTE9PUlNbMF07XG4gICAgdGhpcy5jdXJyZW50QmlvbWUgPSAnbWVhZG93JztcbiAgICB0aGlzLmJvc3NFbmNvdW50ZXJJbmRleCA9IDA7XG4gICAgdGhpcy5uZXh0Qm9zc0FsdGl0dWRlID0gRklSU1RfQk9TU19BTFRJVFVERTtcbiAgICB0aGlzLmhpZ2hlc3RTcGF3bmVkWSA9IDA7XG4gICAgdGhpcy5sYXN0U2hvcFNwYXduQWx0aXR1ZGUgPSAwO1xuICAgIHRoaXMuYW1iaWVudFRpbWVyID0gMDtcblxuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVsYXBzZWRTZWMgPSAwO1xuICAgIHRoaXMuc2hha2VUaW1lciA9IDA7XG4gICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IDA7XG4gICAgdGhpcy5wb2ludGVyRG93biA9IGZhbHNlO1xuICAgIHRoaXMucG9pbnRlclRhcmdldFggPSBudWxsO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIGF1ZGlvLmF0dGFjaCh0aGlzKTtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gMS4gRHluYW1pYyA0MC1mbG9vciBza3kgZ3JhZGllbnQgKyBjcm9zcy1mYWRpbmcgYmlvbWUgYXJ0IHBsYXRlc1xuICAgIHRoaXMuc2t5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJnTWVhZG93ID0gdGhpcy5hZGQuaW1hZ2UodyAvIDIsIGggLyAyLCAnYmdfbWVhZG93Jykuc2V0RGVwdGgoMSkuc2V0QWxwaGEoMC43NSk7XG4gICAgdGhpcy5iZ0Nsb3VkcyA9IHRoaXMuYWRkLmltYWdlKHcgLyAyLCBoIC8gMiwgJ2JnX2Nsb3VkcycpLnNldERlcHRoKDIpLnNldEFscGhhKDApO1xuICAgIHRoaXMuYmdDb3Ntb3MgPSB0aGlzLmFkZC5pbWFnZSh3IC8gMiwgaCAvIDIsICdiZ19jb3Ntb3MnKS5zZXREZXB0aCgzKS5zZXRBbHBoYSgwKTtcblxuICAgIC8vIEVkZ2UgcmFpbHMgb24gd2lkZXIgc2NyZWVuc1xuICAgIHRoaXMucmFpbExlZnQgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgaCAvIDIsIDQsIGgsIDB4ZmZmZmZmLCAwLjI1KS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLnJhaWxSaWdodCA9IHRoaXMuYWRkLnJlY3RhbmdsZSh3LCBoIC8gMiwgNCwgaCwgMHhmZmZmZmYsIDAuMjUpLnNldERlcHRoKDQpO1xuXG4gICAgLy8gMi4gV29ybGQgY29udGFpbmVyXG4gICAgdGhpcy53b3JsZENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmxpZ2h0bmluZ0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjIpO1xuICAgIHRoaXMucGxheWVyU2hpZWxkR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMSk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3RoaXMucGxheWVyU2hpZWxkR2Z4LCB0aGlzLmxpZ2h0bmluZ0dmeF0pO1xuXG4gICAgLy8gMy4gUGxheWVyIHNwcml0ZVxuICAgIHRoaXMucGxheWVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSwgJ2NhdGJ1bm55X2NsYXNzaWMnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHRoaXMucGxheWVyU3ByaXRlKTtcblxuICAgIC8vIDQuIEluaXRpYWwgc3RhcnRlciBwbGF0Zm9ybXNcbiAgICB0aGlzLnNwYXduUGxhdGZvcm0oV09STERfV0lEVEggLyAyLCAyMCwgJ25vcm1hbCcpO1xuICAgIHRoaXMuaGlnaGVzdFNwYXduZWRZID0gMjA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNjsgaSsrKSB7XG4gICAgICB0aGlzLnNwYXduTmV4dFBsYXRmb3JtUm93KCk7XG4gICAgfVxuXG4gICAgLy8gNS4gU2V0dXAgSFVEXG4gICAgdGhpcy5jcmVhdGVIdWQoKTtcbiAgICB0aGlzLnJlZHJhd0Zsb29yU2t5KHcsIGgpO1xuXG4gICAgLy8gNi4gU2V0dXAgSW5wdXRcbiAgICBjb25zdCBrYiA9IHRoaXMuaW5wdXQua2V5Ym9hcmQ7XG4gICAgaWYgKGtiKSB7XG4gICAgICB0aGlzLmtleXMgPSB7XG4gICAgICAgIGxlZnQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTEVGVCksXG4gICAgICAgIHJpZ2h0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlJJR0hUKSxcbiAgICAgICAgYToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgICAgZDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgICB3OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBzcGFjZToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSksXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHB0cjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgICBpZiAocHRyLnggPiB0aGlzLnNjYWxlLndpZHRoIC0gNzAgJiYgcHRyLnkgPCA3MCkgcmV0dXJuO1xuXG4gICAgICB0aGlzLnBvaW50ZXJEb3duID0gdHJ1ZTtcbiAgICAgIHRoaXMucG9pbnRlclRhcmdldFggPSAocHRyLnggLSB0aGlzLndvcmxkT2Zmc2V0WCkgLyB0aGlzLndvcmxkU2NhbGU7XG4gICAgICB0aGlzLnRyeVNob290KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMucG9pbnRlckRvd24gfHwgdGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgICB0aGlzLnBvaW50ZXJUYXJnZXRYID0gKHB0ci54IC0gdGhpcy53b3JsZE9mZnNldFgpIC8gdGhpcy53b3JsZFNjYWxlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5wb2ludGVyRG93biA9IGZhbHNlO1xuICAgICAgdGhpcy5wb2ludGVyVGFyZ2V0WCA9IG51bGw7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dCh3LCBoKTtcbiAgICBjb25zdCBvblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmRlc3Ryb3llZCkge1xuICAgICAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuZGVzdHJveWVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBzaG9wVUkuY2xlYXJDYWxsYmFja3MoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3Rmxvb3JTa3kodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2t5R2Z4IHx8ICF0aGlzLnNreUdmeC5hY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLnNreUdmeC5jbGVhcigpO1xuICAgIHRoaXMuc2t5R2Z4LmZpbGxHcmFkaWVudFN0eWxlKFxuICAgICAgdGhpcy5jdXJyZW50Rmxvb3Iuc2t5VG9wLFxuICAgICAgdGhpcy5jdXJyZW50Rmxvb3Iuc2t5VG9wLFxuICAgICAgdGhpcy5jdXJyZW50Rmxvb3Iuc2t5Qm90dG9tLFxuICAgICAgdGhpcy5jdXJyZW50Rmxvb3Iuc2t5Qm90dG9tLFxuICAgICAgMSxcbiAgICApO1xuICAgIHRoaXMuc2t5R2Z4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIdWQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG5cbiAgICAvLyBUb3AtbGVmdDogQWx0aXR1ZGUgKyBGbG9vciAxLzQwICsgSGFyZGNvcmUgYmFkZ2VcbiAgICB0aGlzLmh1ZEFsdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMTYsIDEyLCAnMCBcdTA0M0MnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZWY3JyxcbiAgICAgICAgc3Ryb2tlOiAnIzU0MmExNicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy5odWRGbG9vclRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMTYsIDQyLCBgXHUwNDJEXHUwNDQyXHUwNDMwXHUwNDM2IDEvJHtUT1RBTF9GTE9PUlN9OiAke0ZMT09SU1swXS5uYW1lfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9CT0RZLFxuICAgICAgICBmb250U2l6ZTogJzEzLjVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjllNicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoODQsIDQyLCAyMiwgMC44NCknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDksIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0RGVwdGgoNDApO1xuXG4gICAgdGhpcy5odWRIYXJkY29yZUJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDE2LCA2OCwgJ1x1RDgzRFx1REM4MCBcdTA0MjVcdTA0MTBcdTA0MjBcdTA0MTRcdTA0MUFcdTA0MUVcdTA0MjAgMS42XHUwMEQ3Jywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjNiMCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjE3LCA2OCwgNjAsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA5LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldERlcHRoKDQwKVxuICAgICAgLnNldFZpc2libGUodGhpcy5oYXJkY29yZSk7XG5cbiAgICAvLyBUb3AtcmlnaHQ6IENvaW5zICsgSGVhcnRzICsgTXV0ZSBidXR0b25cbiAgICB0aGlzLm11dGVCdG4gPSB0aGlzLmFkZC5jb250YWluZXIodyAtIDMwLCAzMikuc2V0RGVwdGgoNDUpO1xuICAgIGNvbnN0IG11dGVCZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMCwgMHg1NDJhMTYsIDAuODgpLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZlMDdhKTtcbiAgICB0aGlzLm11dGVMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBhdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnLCB7IGZvbnRTaXplOiAnMThweCcgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLm11dGVCdG4uYWRkKFttdXRlQmcsIHRoaXMubXV0ZUxhYmVsXSk7XG4gICAgbXV0ZUJnLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBpZiAodGhpcy5tdXRlTGFiZWwgJiYgdGhpcy5tdXRlTGFiZWwuYWN0aXZlKSB7XG4gICAgICAgIHRoaXMubXV0ZUxhYmVsLnNldFRleHQobXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaHVkQ29pbnNUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgLSA2NCwgMTQsICdcdUQ4M0VcdURENTUgMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzIxcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmU4OGEnLFxuICAgICAgICBzdHJva2U6ICcjNTQyYTE2JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMSwgMClcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLmh1ZExpdmVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC0gNjQsIDQyLCAnJywge1xuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMSwgMClcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICAvLyBCb3R0b20tbGVmdDogRXF1aXBwZWQgd2VhcG9uICsgYWdlbnQgKyBsZXZlbFxuICAgIHRoaXMuaHVkV2VhcG9uVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgxNiwgdGhpcy5zY2FsZS5oZWlnaHQgLSAzOCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZkZjgnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDg0LCA0MiwgMjIsIDAuODYpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMSwgeTogNSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICAvLyBDb3p5IHJvdW5kZWQgQm9zcyBIUCBiYXJcbiAgICB0aGlzLmJvc3NIdWRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIodyAvIDIsIDc0KS5zZXREZXB0aCg0Mikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29uc3QgYmFyRnJhbWUgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGJhckZyYW1lLmZpbGxTdHlsZSgweDU0MmExNiwgMC45NCk7XG4gICAgYmFyRnJhbWUuZmlsbFJvdW5kZWRSZWN0KC0xMjgsIDMsIDI1NiwgMjIsIDExKTtcbiAgICBiYXJGcmFtZS5saW5lU3R5bGUoMywgMHhmZmUwN2EsIDEpO1xuICAgIGJhckZyYW1lLnN0cm9rZVJvdW5kZWRSZWN0KC0xMjgsIDMsIDI1NiwgMjIsIDExKTtcbiAgICB0aGlzLmJvc3NIcEZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoLTEyMSwgMTQsIDI0MiwgMTIsIDB4ZmY2YjVjKS5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICB0aGlzLmJvc3NOYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMTAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmNWI4JyxcbiAgICAgICAgc3Ryb2tlOiAnIzU0MmExNicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5ib3NzSHVkQ29udGFpbmVyLmFkZChbYmFyRnJhbWUsIHRoaXMuYm9zc0hwRmlsbCwgdGhpcy5ib3NzTmFtZVRleHRdKTtcblxuICAgIC8vIERyYW1hdGljIG1pbGVzdG9uZS9ib3NzL2xldmVsLXVwIGJhbm5lclxuICAgIHRoaXMuYmFubmVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjQyLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMjRweCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGM0JyxcbiAgICAgICAgc3Ryb2tlOiAnIzVhMjgxOCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0NClcbiAgICAgIC5zZXRBbHBoYSgwKTtcblxuICAgIHRoaXMudXBkYXRlTGl2ZXNIdWQoKTtcbiAgICB0aGlzLnJlZnJlc2hIdWRFcXVpcG1lbnQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEh1ZEVxdWlwbWVudCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kZXN0cm95ZWQpIHJldHVybjtcbiAgICBjb25zdCBzYXZlID0gZ2V0U2F2ZSgpO1xuICAgIGNvbnN0IHdlYXBvbiA9IFdFQVBPTlNbc2F2ZS5lcXVpcHBlZFdlYXBvbl0gPz8gV0VBUE9OUy5mbHVmZnk7XG4gICAgY29uc3QgYWdlbnQgPSBBR0VOVFNbc2F2ZS5lcXVpcHBlZEFnZW50XSA/PyBBR0VOVFMuY2xhc3NpY19idW5ueTtcblxuICAgIGNvbnN0IHJlc29sdmVkID0gcmVzb2x2ZVBsYXllclRleHR1cmUoXG4gICAgICB0aGlzLFxuICAgICAgc2F2ZS5lcXVpcHBlZEFnZW50LFxuICAgICAgc2F2ZS5lcXVpcHBlZE91dGZpdCxcbiAgICAgIHNhdmUuY3VzdG9tQWdlbnRJbWFnZSxcbiAgICAgIChyZWFkeUtleSkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuZGVzdHJveWVkICYmIHRoaXMucGxheWVyU3ByaXRlPy5hY3RpdmUgJiYgdGhpcy50ZXh0dXJlcy5leGlzdHMocmVhZHlLZXkpKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0VGV4dHVyZShyZWFkeUtleSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgKTtcbiAgICB0aGlzLnBsYXllckJhc2VTY2FsZSA9IHJlc29sdmVkLnNjYWxlTXVsdDtcbiAgICBpZiAodGhpcy5wbGF5ZXJTcHJpdGUgJiYgdGhpcy5wbGF5ZXJTcHJpdGUuYWN0aXZlICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKHJlc29sdmVkLmtleSkpIHtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnNldFRleHR1cmUocmVzb2x2ZWQua2V5KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5odWRXZWFwb25UZXh0ICYmIHRoaXMuaHVkV2VhcG9uVGV4dC5hY3RpdmUpIHtcbiAgICAgIHRoaXMuaHVkV2VhcG9uVGV4dC5zZXRUZXh0KGBcdTA0MjNcdTA0NDAuJHtzYXZlLmxldmVsfSBcdTIwMjIgJHthZ2VudC5uYW1lfSBcdTIwMjIgJHt3ZWFwb24ubmFtZX1gKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuaHVkQ29pbnNUZXh0ICYmIHRoaXMuaHVkQ29pbnNUZXh0LmFjdGl2ZSkge1xuICAgICAgdGhpcy5odWRDb2luc1RleHQuc2V0VGV4dChgXHVEODNFXHVERDU1ICR7c2F2ZS5jb2luc31gKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGxheW91dCh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucmVkcmF3Rmxvb3JTa3kodywgaCk7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAxMDI0LCBoIC8gMjA0OCk7XG4gICAgdGhpcy5iZ01lYWRvdy5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpLnNldFNjYWxlKGJnU2NhbGUpO1xuICAgIHRoaXMuYmdDbG91ZHMuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKS5zZXRTY2FsZShiZ1NjYWxlKTtcbiAgICB0aGlzLmJnQ29zbW9zLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICBjb25zdCBtYXhQbGF5V2lkdGggPSBNYXRoLm1pbih3LCBNYXRoLm1heCg0NjAsIGggKiAwLjcyKSk7XG4gICAgdGhpcy53b3JsZFNjYWxlID0gbWF4UGxheVdpZHRoIC8gV09STERfV0lEVEg7XG4gICAgdGhpcy53b3JsZE9mZnNldFggPSAodyAtIFdPUkxEX1dJRFRIICogdGhpcy53b3JsZFNjYWxlKSAvIDI7XG5cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLnNldFNjYWxlKHRoaXMud29ybGRTY2FsZSk7XG4gICAgdGhpcy5zeW5jV29ybGRQb3NpdGlvbigpO1xuXG4gICAgY29uc3QgaGFzTWFyZ2lucyA9IHRoaXMud29ybGRPZmZzZXRYID4gODtcbiAgICB0aGlzLnJhaWxMZWZ0LnNldFZpc2libGUoaGFzTWFyZ2lucykuc2V0UG9zaXRpb24odGhpcy53b3JsZE9mZnNldFgsIGggLyAyKS5zZXRTaXplKDQsIGgpO1xuICAgIHRoaXMucmFpbFJpZ2h0LnNldFZpc2libGUoaGFzTWFyZ2lucykuc2V0UG9zaXRpb24odyAtIHRoaXMud29ybGRPZmZzZXRYLCBoIC8gMikuc2V0U2l6ZSg0LCBoKTtcblxuICAgIHRoaXMuaHVkQWx0VGV4dC5zZXRQb3NpdGlvbigxNiwgMTIpO1xuICAgIHRoaXMuaHVkRmxvb3JUZXh0LnNldFBvc2l0aW9uKDE2LCA0Mik7XG4gICAgdGhpcy5odWRIYXJkY29yZUJhZGdlLnNldFBvc2l0aW9uKDE2LCA2OCk7XG4gICAgdGhpcy5tdXRlQnRuLnNldFBvc2l0aW9uKHcgLSAzMCwgMzIpO1xuICAgIHRoaXMuaHVkQ29pbnNUZXh0LnNldFBvc2l0aW9uKHcgLSA2NCwgMTQpO1xuICAgIHRoaXMuaHVkTGl2ZXNUZXh0LnNldFBvc2l0aW9uKHcgLSA2NCwgNDIpO1xuICAgIHRoaXMuaHVkV2VhcG9uVGV4dC5zZXRQb3NpdGlvbigxNiwgaCAtIDQwKTtcbiAgICB0aGlzLmJvc3NIdWRDb250YWluZXIuc2V0UG9zaXRpb24odyAvIDIsIHcgPCA2NDAgPyA5NiA6IDM0KTtcbiAgICB0aGlzLmJhbm5lclRleHQuc2V0UG9zaXRpb24odyAvIDIsIGggKiAwLjQyKTtcblxuICAgIGlmICh0aGlzLmdhbWVPdmVyQ29udGFpbmVyICYmIHRoaXMuZ2FtZU92ZXJDb250YWluZXIuYWN0aXZlKSB7XG4gICAgICB0aGlzLmdhbWVPdmVyQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRMb2dpY2FsVmlld0hlaWdodCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnNjYWxlLmhlaWdodCAvIHRoaXMud29ybGRTY2FsZTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dvcmxkUG9zaXRpb24oKTogdm9pZCB7XG4gICAgbGV0IHNoYWtlWCA9IDA7XG4gICAgbGV0IHNoYWtlWSA9IDA7XG4gICAgaWYgKHRoaXMuc2hha2VUaW1lciA+IDApIHtcbiAgICAgIHNoYWtlWCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRoaXMuc2hha2VJbnRlbnNpdHk7XG4gICAgICBzaGFrZVkgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiB0aGlzLnNoYWtlSW50ZW5zaXR5O1xuICAgIH1cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLnNldFBvc2l0aW9uKFxuICAgICAgdGhpcy53b3JsZE9mZnNldFggKyBzaGFrZVgsXG4gICAgICAtdGhpcy5jYW1lcmFZICogdGhpcy53b3JsZFNjYWxlICsgc2hha2VZLFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIHRoaXMuZWxhcHNlZFNlYyArPSBkdDtcbiAgICBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDApIHRoaXMuaW52dWxuVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmludnVsblRpbWVyIC0gZHQpO1xuICAgIGlmICh0aGlzLmZpcmVDb29sZG93biA+IDApIHRoaXMuZmlyZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5maXJlQ29vbGRvd24gLSBkdCk7XG4gICAgaWYgKHRoaXMuc3BpblRpbWVyID4gMCkgdGhpcy5zcGluVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnNwaW5UaW1lciAtIGR0KTtcbiAgICBpZiAodGhpcy5zaGFrZVRpbWVyID4gMCkgdGhpcy5zaGFrZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5zaGFrZVRpbWVyIC0gZHQpO1xuXG4gICAgaWYgKHRoaXMubGlnaHRuaW5nRmxhc2hUaW1lciA+IDApIHtcbiAgICAgIHRoaXMubGlnaHRuaW5nRmxhc2hUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMubGlnaHRuaW5nRmxhc2hUaW1lciAtIGR0KTtcbiAgICAgIGlmICh0aGlzLmxpZ2h0bmluZ0ZsYXNoVGltZXIgPD0gMCAmJiB0aGlzLmxpZ2h0bmluZ0dmeC5hY3RpdmUpIHtcbiAgICAgICAgdGhpcy5saWdodG5pbmdHZnguY2xlYXIoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZ2VudCByZWdlbmVyYXRpbmcgZW5lcmd5IHNoaWVsZCAoMnggc2xvd2VyIGluIEhhcmRjb3JlKVxuICAgIGNvbnN0IHBlcmtzID0gdGhpcy5nZXRBZ2VudFBlcmtzKCk7XG4gICAgaWYgKHBlcmtzLnNoaWVsZEludGVydmFsU2VjICYmICF0aGlzLnNoaWVsZFJlYWR5KSB7XG4gICAgICBjb25zdCBpbnRlcnZhbCA9IHBlcmtzLnNoaWVsZEludGVydmFsU2VjICogKHRoaXMuaGFyZGNvcmUgPyAyIDogMSk7XG4gICAgICB0aGlzLnNoaWVsZFRpbWVyICs9IGR0O1xuICAgICAgaWYgKHRoaXMuc2hpZWxkVGltZXIgPj0gaW50ZXJ2YWwpIHtcbiAgICAgICAgdGhpcy5zaGllbGRSZWFkeSA9IHRydWU7XG4gICAgICAgIHRoaXMuc2hpZWxkVGltZXIgPSAwO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZIC0gNzAsICdcdUQ4M0RcdURFRTFcdUZFMEYgXHUwNDI5XHUwNDE4XHUwNDIyIFx1MDQxM1x1MDQxRVx1MDQyMlx1MDQxRVx1MDQxMiEnLCAnIzcwZjhmZicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaGFuZGxlSW5wdXQoZHQpO1xuICAgIHRoaXMudXBkYXRlUGxheWVyUGh5c2ljcyhkdCk7XG4gICAgdGhpcy51cGRhdGVQbGF0Zm9ybXMoZHQpO1xuICAgIHRoaXMudXBkYXRlQ29pbnMoZHQpO1xuICAgIHRoaXMudXBkYXRlRW5lbWllcyhkdCk7XG4gICAgdGhpcy51cGRhdGVQcm9qZWN0aWxlcyhkdCk7XG4gICAgdGhpcy51cGRhdGVCb3NzKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUFuZEdlbmVyYXRpb24oKTtcbiAgICB0aGlzLnVwZGF0ZUZsb29yQW5kQmlvbWUoZHQpO1xuICAgIHRoaXMudXBkYXRlUGxheWVyVmlzdWFscyhkdCk7XG4gICAgdGhpcy5zeW5jV29ybGRQb3NpdGlvbigpO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVJbnB1dChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgbGV0IG1vdmVEaXIgPSAwO1xuICAgIGlmICh0aGlzLmtleXMpIHtcbiAgICAgIGlmICh0aGlzLmtleXMubGVmdC5pc0Rvd24gfHwgdGhpcy5rZXlzLmEuaXNEb3duKSBtb3ZlRGlyIC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLnJpZ2h0LmlzRG93biB8fCB0aGlzLmtleXMuZC5pc0Rvd24pIG1vdmVEaXIgKz0gMTtcbiAgICAgIGlmICh0aGlzLmtleXMuc3BhY2UuaXNEb3duIHx8IHRoaXMua2V5cy51cC5pc0Rvd24gfHwgdGhpcy5rZXlzLncuaXNEb3duKSB7XG4gICAgICAgIHRoaXMudHJ5U2hvb3QoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBmb3IgKGNvbnN0IHBhZCBvZiBwYWRzKSB7XG4gICAgICBpZiAoIXBhZCkgY29udGludWU7XG4gICAgICBjb25zdCBheCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgICBpZiAoTWF0aC5hYnMoYXgpID4gMC4yKSBtb3ZlRGlyID0gUGhhc2VyLk1hdGguQ2xhbXAoYXgsIC0xLCAxKTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1sxNF0/LnByZXNzZWQpIG1vdmVEaXIgPSAtMTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQpIG1vdmVEaXIgPSAxO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkIHx8IHBhZC5idXR0b25zWzddPy5wcmVzc2VkKSB7XG4gICAgICAgIHRoaXMudHJ5U2hvb3QoKTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBvaW50ZXJEb3duICYmIHRoaXMucG9pbnRlclRhcmdldFggIT09IG51bGwgJiYgbW92ZURpciA9PT0gMCkge1xuICAgICAgY29uc3QgZGlmZiA9IHRoaXMucG9pbnRlclRhcmdldFggLSB0aGlzLnBsYXllclg7XG4gICAgICBpZiAoTWF0aC5hYnMoZGlmZikgPiAxMCkge1xuICAgICAgICBtb3ZlRGlyID0gUGhhc2VyLk1hdGguQ2xhbXAoZGlmZiAvIDcwLCAtMSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc3BlZWRCb251cyA9IDEgKyAodGhpcy5nZXRBZ2VudFBlcmtzKCkuc3BlZWRNdWx0ID8/IDApO1xuICAgIGNvbnN0IG1heFNwZCA9IE1BWF9NT1ZFX1NQRUVEICogc3BlZWRCb251cztcbiAgICBpZiAobW92ZURpciAhPT0gMCkge1xuICAgICAgdGhpcy5wbGF5ZXJWeCArPSBtb3ZlRGlyICogTU9WRV9BQ0NFTCAqIHNwZWVkQm9udXMgKiBkdDtcbiAgICAgIHRoaXMucGxheWVyVnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnBsYXllclZ4LCAtbWF4U3BkLCBtYXhTcGQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBsYXllclZ4ICo9IE1hdGgucG93KE1PVkVfRFJBRywgZHQgKiA2MCk7XG4gICAgICBpZiAoTWF0aC5hYnModGhpcy5wbGF5ZXJWeCkgPCA0KSB0aGlzLnBsYXllclZ4ID0gMDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllclBoeXNpY3MoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByZXZZID0gdGhpcy5wbGF5ZXJZO1xuICAgIGNvbnN0IGdyYXYgPSBHUkFWSVRZICogKHRoaXMuaGFyZGNvcmUgPyAxLjA2IDogMSk7XG4gICAgdGhpcy5wbGF5ZXJWeSArPSBncmF2ICogZHQ7XG4gICAgdGhpcy5wbGF5ZXJYICs9IHRoaXMucGxheWVyVnggKiBkdDtcbiAgICB0aGlzLnBsYXllclkgKz0gdGhpcy5wbGF5ZXJWeSAqIGR0O1xuXG4gICAgaWYgKHRoaXMucGxheWVyWCA8IC0xNikgdGhpcy5wbGF5ZXJYID0gV09STERfV0lEVEggKyAxNjtcbiAgICBpZiAodGhpcy5wbGF5ZXJYID4gV09STERfV0lEVEggKyAxNikgdGhpcy5wbGF5ZXJYID0gLTE2O1xuXG4gICAgaWYgKHRoaXMucGxheWVyVnkgPiAwKSB7XG4gICAgICBmb3IgKGNvbnN0IHBsYXQgb2YgdGhpcy5wbGF0Zm9ybXMpIHtcbiAgICAgICAgaWYgKHBsYXQuYnJva2VuKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgaGFsZlcgPSBwbGF0LndpZHRoICogMC41ICsgKHRoaXMuaGFyZGNvcmUgPyAxMiA6IDE2KTtcbiAgICAgICAgY29uc3QgcGxhdFRvcCA9IHBsYXQueSAtIDEyO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgTWF0aC5hYnModGhpcy5wbGF5ZXJYIC0gcGxhdC54KSA8PSBoYWxmVyAmJlxuICAgICAgICAgIHByZXZZIDw9IHBsYXRUb3AgKyAxNCAmJlxuICAgICAgICAgIHRoaXMucGxheWVyWSA+PSBwbGF0VG9wIC0gNFxuICAgICAgICApIHtcbiAgICAgICAgICB0aGlzLnBsYXllclkgPSBwbGF0VG9wO1xuICAgICAgICAgIHRoaXMub25MYW5kT25QbGF0Zm9ybShwbGF0KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyYWNrIGFsdGl0dWRlICYgYXdhcmQgY2xpbWIgWFAgZXZlcnkgNTBtXG4gICAgaWYgKHRoaXMucGxheWVyWSA8IHRoaXMuaGlnaGVzdFkpIHtcbiAgICAgIHRoaXMuaGlnaGVzdFkgPSB0aGlzLnBsYXllclk7XG4gICAgICB0aGlzLmFsdGl0dWRlTWV0ZXJzID0gTWF0aC5tYXgoXG4gICAgICAgIHRoaXMuYWx0aXR1ZGVNZXRlcnMsXG4gICAgICAgIE1hdGguZmxvb3IoKHRoaXMuc3RhcnRZIC0gdGhpcy5oaWdoZXN0WSkgLyBQSVhFTFNfUEVSX01FVEVSKSxcbiAgICAgICk7XG4gICAgICBpZiAodGhpcy5odWRBbHRUZXh0ICYmIHRoaXMuaHVkQWx0VGV4dC5hY3RpdmUpIHtcbiAgICAgICAgdGhpcy5odWRBbHRUZXh0LnNldFRleHQoYCR7dGhpcy5hbHRpdHVkZU1ldGVyc30gXHUwNDNDYCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5hbHRpdHVkZU1ldGVycyAtIHRoaXMubGFzdFhwQWx0aXR1ZGUgPj0gNTApIHtcbiAgICAgICAgY29uc3QgY2h1bmtzID0gTWF0aC5mbG9vcigodGhpcy5hbHRpdHVkZU1ldGVycyAtIHRoaXMubGFzdFhwQWx0aXR1ZGUpIC8gNTApO1xuICAgICAgICB0aGlzLmxhc3RYcEFsdGl0dWRlICs9IGNodW5rcyAqIDUwO1xuICAgICAgICB0aGlzLmF3YXJkWHAoY2h1bmtzICogNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBCb3NzIEJhdHRsZSBhdCBtaWxlc3RvbmUgYWx0aXR1ZGVcbiAgICBpZiAoIXRoaXMuYm9zcyAmJiB0aGlzLmFsdGl0dWRlTWV0ZXJzID49IHRoaXMubmV4dEJvc3NBbHRpdHVkZSkge1xuICAgICAgdGhpcy5zcGF3bkJvc3MoKTtcbiAgICB9XG5cbiAgICBjb25zdCB2aWV3SCA9IHRoaXMuZ2V0TG9naWNhbFZpZXdIZWlnaHQoKTtcbiAgICBpZiAodGhpcy5wbGF5ZXJZID4gdGhpcy5jYW1lcmFZICsgdmlld0ggKyA5MCkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uTGFuZE9uUGxhdGZvcm0ocGxhdDogUGxhdGZvcm1JdGVtKTogdm9pZCB7XG4gICAgY29uc3QganVtcEJvbnVzID0gMSArICh0aGlzLmdldEFnZW50UGVya3MoKS5qdW1wTXVsdCA/PyAwKTtcblxuICAgIGlmIChwbGF0LmtpbmQgPT09ICdicmVha2FibGUnKSB7XG4gICAgICBwbGF0LmJyb2tlbiA9IHRydWU7XG4gICAgICBhdWRpby5wbGF5KCdzZnhfYnJlYWsnLCAwLjQ1KTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdChwbGF0LngsIHBsYXQueSwgMHhjOThjNGIsIDgsICdmeF93b29kJyk7XG4gICAgICBwbGF0LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICB0aGlzLnBsYXllclZ5ID0gSlVNUF9WRUxPQ0lUWSAqIDAuODYgKiBqdW1wQm9udXM7XG4gICAgICB0aGlzLnRyaWdnZXJTcXVhc2goMS4yMiwgMC44KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGxhdC5raW5kID09PSAnc3ByaW5nJykge1xuICAgICAgdGhpcy5wbGF5ZXJWeSA9IFNQUklOR19WRUxPQ0lUWSAqIGp1bXBCb251cztcbiAgICAgIHRoaXMuc3BpblRpbWVyID0gMC41NTtcbiAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9zcHJpbmcnLCAwLjUpO1xuICAgICAgdGhpcy50cmlnZ2VyU3F1YXNoKDAuNzUsIDEuMzgpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHBsYXQueCwgcGxhdC55IC0gMTYsIDB4ZmZlMDY2LCAxNCwgJ2Z4X3N0YXInKTtcbiAgICAgIGlmIChwbGF0LnNwcmluZ1Nwcml0ZSAmJiBwbGF0LnNwcmluZ1Nwcml0ZS5hY3RpdmUpIHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBwbGF0LnNwcmluZ1Nwcml0ZSxcbiAgICAgICAgICBzY2FsZVk6IDAuMzQsXG4gICAgICAgICAgZHVyYXRpb246IDExMCxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGxhdC5raW5kID09PSAnc2hvcCcgJiYgIXBsYXQuc2hvcFVzZWQpIHtcbiAgICAgIHBsYXQuc2hvcFVzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5wbGF5ZXJWeSA9IFNQUklOR19WRUxPQ0lUWSAqIDAuNzggKiBqdW1wQm9udXM7XG4gICAgICB0aGlzLnRyaWdnZXJTcXVhc2goMS4yNSwgMC43OCk7XG4gICAgICBhdWRpby5wbGF5KCdzZnhfY29pbicsIDAuNSk7XG4gICAgICB0aGlzLm9wZW5NaWRBaXJTaG9wKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5wbGF5ZXJWeSA9IEpVTVBfVkVMT0NJVFkgKiBqdW1wQm9udXM7XG4gICAgYXVkaW8ucGxheSgnc2Z4X2p1bXAnLCAwLjM4LCBQaGFzZXIuTWF0aC5CZXR3ZWVuKC02MCwgNjApKTtcbiAgICB0aGlzLnRyaWdnZXJTcXVhc2goMS4yNiwgMC43Nik7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZLCAweGZmZmZmZiwgNSwgJ2Z4X3B1ZmYnKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclNxdWFzaChzeDogbnVtYmVyLCBzeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5ZXJTcXVhc2hYID0gc3g7XG4gICAgdGhpcy5wbGF5ZXJTcXVhc2hZID0gc3k7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllclZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5wbGF5ZXJTcHJpdGUgfHwgIXRoaXMucGxheWVyU3ByaXRlLmFjdGl2ZSkgcmV0dXJuO1xuXG4gICAgdGhpcy5wbGF5ZXJTcXVhc2hYID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMucGxheWVyU3F1YXNoWCwgMSwgTWF0aC5taW4oMSwgZHQgKiAxMikpO1xuICAgIHRoaXMucGxheWVyU3F1YXNoWSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnBsYXllclNxdWFzaFksIDEsIE1hdGgubWluKDEsIGR0ICogMTIpKTtcblxuICAgIGNvbnN0IHZlbFN0cmV0Y2ggPSBQaGFzZXIuTWF0aC5DbGFtcCgtdGhpcy5wbGF5ZXJWeSAvIDI0MDAsIC0wLjEsIDAuMTQpO1xuICAgIGNvbnN0IHN4ID0gdGhpcy5wbGF5ZXJCYXNlU2NhbGUgKiAodGhpcy5wbGF5ZXJTcXVhc2hYIC0gdmVsU3RyZXRjaCAqIDAuNSk7XG4gICAgY29uc3Qgc3kgPSB0aGlzLnBsYXllckJhc2VTY2FsZSAqICh0aGlzLnBsYXllclNxdWFzaFkgKyB2ZWxTdHJldGNoKTtcblxuICAgIHRoaXMucGxheWVyU3ByaXRlLnNldFBvc2l0aW9uKHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZKTtcbiAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRTY2FsZShzeCwgc3kpO1xuXG4gICAgaWYgKHRoaXMucGxheWVyVnggPCAtMjUpIHRoaXMucGxheWVyU3ByaXRlLnNldEZsaXBYKHRydWUpO1xuICAgIGVsc2UgaWYgKHRoaXMucGxheWVyVnggPiAyNSkgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0RmxpcFgoZmFsc2UpO1xuXG4gICAgaWYgKHRoaXMuc3BpblRpbWVyID4gMCkge1xuICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUucm90YXRpb24gKz0gZHQgKiAxNDtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgdGFyZ2V0Um90ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wbGF5ZXJWeCAvIDE2MDAsIC0wLjIyLCAwLjIyKTtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnJvdGF0aW9uID0gUGhhc2VyLk1hdGguTGluZWFyKFxuICAgICAgICB0aGlzLnBsYXllclNwcml0ZS5yb3RhdGlvbixcbiAgICAgICAgdGFyZ2V0Um90LFxuICAgICAgICBNYXRoLm1pbigxLCBkdCAqIDE0KSxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaW52dWxuVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRBbHBoYShNYXRoLnNpbih0aGlzLmVsYXBzZWRTZWMgKiAyOCkgPiAwID8gMSA6IDAuMzUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRBbHBoYSgxKTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGFnZW50IGVuZXJneSBzaGllbGQgYnViYmxlIGlmIHJlYWR5XG4gICAgaWYgKHRoaXMucGxheWVyU2hpZWxkR2Z4ICYmIHRoaXMucGxheWVyU2hpZWxkR2Z4LmFjdGl2ZSkge1xuICAgICAgdGhpcy5wbGF5ZXJTaGllbGRHZnguY2xlYXIoKTtcbiAgICAgIGlmICh0aGlzLnNoaWVsZFJlYWR5KSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC41NSArIE1hdGguc2luKHRoaXMuZWxhcHNlZFNlYyAqIDYpICogMC4yO1xuICAgICAgICB0aGlzLnBsYXllclNoaWVsZEdmeC5saW5lU3R5bGUoMywgMHg3MGY4ZmYsIHB1bHNlKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJTaGllbGRHZnguZmlsbFN0eWxlKDB4NzBmOGZmLCAwLjE0KTtcbiAgICAgICAgdGhpcy5wbGF5ZXJTaGllbGRHZnguZmlsbENpcmNsZSh0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSAtIDM2LCA0Mik7XG4gICAgICAgIHRoaXMucGxheWVyU2hpZWxkR2Z4LnN0cm9rZUNpcmNsZSh0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSAtIDM2LCA0Mik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gMjggV0VBUE9OUyBTWVNURU0gPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIHRyeVNob290KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmZpcmVDb29sZG93biA+IDAgfHwgdGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICBjb25zdCB3ZWFwb25JZCA9IGdldFNhdmUoKS5lcXVpcHBlZFdlYXBvbjtcbiAgICBjb25zdCBkZWYgPSBXRUFQT05TW3dlYXBvbklkXSA/PyBXRUFQT05TLmZsdWZmeTtcbiAgICBjb25zdCBwZXJrcyA9IHRoaXMuZ2V0QWdlbnRQZXJrcygpO1xuICAgIGNvbnN0IHJhdGVNdWx0ID0gTWF0aC5tYXgoMC40NSwgMSAtIChwZXJrcy5maXJlUmF0ZU11bHQgPz8gMCkpO1xuICAgIHRoaXMuZmlyZUNvb2xkb3duID0gKGRlZi5jb29sZG93bk1zIC8gMTAwMCkgKiByYXRlTXVsdDtcblxuICAgIGNvbnN0IGlzQ3JpdCA9IE1hdGgucmFuZG9tKCkgPCAocGVya3MuY3JpdENoYW5jZSA/PyAwKTtcbiAgICBjb25zdCBkbWcgPSBpc0NyaXQgPyBkZWYuZGFtYWdlICogMiA6IGRlZi5kYW1hZ2U7XG4gICAgY29uc3Qgc3BkID0gZGVmLnByb2plY3RpbGVTcGVlZDtcbiAgICBjb25zdCBtdXp6bGVYID0gdGhpcy5wbGF5ZXJYO1xuICAgIGNvbnN0IG11enpsZVkgPSB0aGlzLnBsYXllclkgLSA2MjtcbiAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVzLmV4aXN0cyhkZWYudGV4dHVyZSkgPyBkZWYudGV4dHVyZSA6ICdmeF9zdGFyJztcbiAgICBjb25zdCBwaWVyY2UgPSBCb29sZWFuKGRlZi5waWVyY2luZyk7XG4gICAgY29uc3Qgc3BsYXNoID0gZGVmLnNwbGFzaFJhZGl1cyA/PyAwO1xuICAgIGNvbnN0IHNsb3cgPSBkZWYuc2xvd0ZhY3RvciA/PyAwO1xuXG4gICAgaWYgKGRlZi5wYXR0ZXJuID09PSAnbGFzZXInIHx8IGRlZi5wYXR0ZXJuID09PSAnZHVhbF9sYXNlcicgfHwgZGVmLnBhdHRlcm4gPT09ICdsaWdodG5pbmcnKSB7XG4gICAgICBhdWRpby5wbGF5KCdzZnhfbGFzZXInLCAwLjMyLCBQaGFzZXIuTWF0aC5CZXR3ZWVuKC02MCwgNjApKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXVkaW8ucGxheSgnc2Z4X3Nob290JywgMC4zOCwgUGhhc2VyLk1hdGguQmV0d2VlbigtNTAsIDEyMCkpO1xuICAgIH1cblxuICAgIHN3aXRjaCAoZGVmLnBhdHRlcm4pIHtcbiAgICAgIGNhc2UgJ3NpbmdsZSc6XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYLCBtdXp6bGVZLCAwLCAtc3BkLCBkbWcsIGRlZi5jb2xvckludCwgdGV4LCAwLjg1LCB7XG4gICAgICAgICAgcGllcmNpbmc6IHBpZXJjZSxcbiAgICAgICAgICBzcGxhc2hSYWRpdXM6IHNwbGFzaCxcbiAgICAgICAgICBzbG93RmFjdG9yOiBzbG93LFxuICAgICAgICB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdkb3VibGUnOlxuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCAtIDE0LCBtdXp6bGVZLCAwLCAtc3BkLCBkbWcsIGRlZi5jb2xvckludCwgdGV4LCAwLjc4LCB7IHBpZXJjaW5nOiBwaWVyY2UgfSk7XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYICsgMTQsIG11enpsZVksIDAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuNzgsIHsgcGllcmNpbmc6IHBpZXJjZSB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd0cmlwbGUnOlxuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCwgbXV6emxlWSwgMCwgLXNwZCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC44LCB7IHBpZXJjaW5nOiBwaWVyY2UgfSk7XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYIC0gMTAsIG11enpsZVkgKyA0LCAtMjIwLCAtc3BkICogMC45NCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC43MiwgeyBwaWVyY2luZzogcGllcmNlIH0pO1xuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCArIDEwLCBtdXp6bGVZICsgNCwgMjIwLCAtc3BkICogMC45NCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC43MiwgeyBwaWVyY2luZzogcGllcmNlIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3NwcmVhZDUnOlxuICAgICAgICBmb3IgKGxldCBrID0gLTI7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgY29uc3QgYW5nID0gLU1hdGguUEkgLyAyICsgayAqIDAuMTY7XG4gICAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKFxuICAgICAgICAgICAgbXV6emxlWCxcbiAgICAgICAgICAgIG11enpsZVksXG4gICAgICAgICAgICBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICAgICAgTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgICAgIGRtZyxcbiAgICAgICAgICAgIGRlZi5jb2xvckludCxcbiAgICAgICAgICAgIHRleCxcbiAgICAgICAgICAgIDAuNzIsXG4gICAgICAgICAgICB7IHBpZXJjaW5nOiBwaWVyY2UsIHNsb3dGYWN0b3I6IHNsb3cgfSxcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc3ByZWFkNyc6XG4gICAgICAgIGZvciAobGV0IGsgPSAtMzsgayA8PSAzOyBrKyspIHtcbiAgICAgICAgICBjb25zdCBhbmcgPSAtTWF0aC5QSSAvIDIgKyBrICogMC4xMztcbiAgICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUoXG4gICAgICAgICAgICBtdXp6bGVYLFxuICAgICAgICAgICAgbXV6emxlWSxcbiAgICAgICAgICAgIE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgICAgICBNYXRoLnNpbihhbmcpICogc3BkLFxuICAgICAgICAgICAgZG1nLFxuICAgICAgICAgICAgZGVmLmNvbG9ySW50LFxuICAgICAgICAgICAgdGV4LFxuICAgICAgICAgICAgMC43NCxcbiAgICAgICAgICAgIHsgcGllcmNpbmc6IHBpZXJjZSwgc2xvd0ZhY3Rvcjogc2xvdyB9LFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdsYXNlcic6XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYLCBtdXp6bGVZIC0gOCwgMCwgLXNwZCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMS4wNSwgeyBwaWVyY2luZzogdHJ1ZSB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdkdWFsX2xhc2VyJzpcbiAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKG11enpsZVggLSAxNSwgbXV6emxlWSAtIDYsIDAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuOTYsIHsgcGllcmNpbmc6IHRydWUgfSk7XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYICsgMTUsIG11enpsZVkgLSA2LCAwLCAtc3BkLCBkbWcsIGRlZi5jb2xvckludCwgdGV4LCAwLjk2LCB7IHBpZXJjaW5nOiB0cnVlIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2hvbWluZyc6XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvamVjdGlsZShtdXp6bGVYLCBtdXp6bGVZLCAwLCAtc3BkLCBkbWcsIGRlZi5jb2xvckludCwgdGV4LCAwLjkyLCB7XG4gICAgICAgICAgaG9taW5nOiB0cnVlLFxuICAgICAgICAgIHBpZXJjaW5nOiBwaWVyY2UsXG4gICAgICAgIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2hvbWluZ19zd2FybSc6XG4gICAgICAgIGZvciAobGV0IGsgPSAtMTsgayA8PSAxOyBrKyspIHtcbiAgICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCArIGsgKiAxNiwgbXV6emxlWSwgayAqIDE5MCwgLXNwZCAqIDAuODUsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuODIsIHtcbiAgICAgICAgICAgIGhvbWluZzogdHJ1ZSxcbiAgICAgICAgICAgIHBpZXJjaW5nOiBwaWVyY2UsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdib29tZXJhbmcnOlxuICAgICAgICBpZiAoZGVmLmlkID09PSAnc2h1cmlrZW5fc3Rvcm0nKSB7XG4gICAgICAgICAgZm9yIChsZXQgayA9IC0xOyBrIDw9IDE7IGsrKykge1xuICAgICAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKG11enpsZVggKyBrICogMTQsIG11enpsZVksIGsgKiAxNzAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuODgsIHtcbiAgICAgICAgICAgICAgcGllcmNpbmc6IHRydWUsXG4gICAgICAgICAgICAgIGJvb21lcmFuZzogdHJ1ZSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCwgbXV6emxlWSwgMCwgLXNwZCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC45Niwge1xuICAgICAgICAgICAgcGllcmNpbmc6IHRydWUsXG4gICAgICAgICAgICBib29tZXJhbmc6IHRydWUsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdsaWdodG5pbmcnOlxuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCwgbXV6emxlWSAtIDYsIDAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDEuMCwge1xuICAgICAgICAgIHBpZXJjaW5nOiBwaWVyY2UsXG4gICAgICAgICAgbGlnaHRuaW5nOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdpY2UnOlxuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCAtIDEwLCBtdXp6bGVZLCAtNjAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuODYsIHsgc2xvd0ZhY3Rvcjogc2xvdyB8fCAwLjQ1IH0pO1xuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCArIDEwLCBtdXp6bGVZLCA2MCwgLXNwZCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC44NiwgeyBzbG93RmFjdG9yOiBzbG93IHx8IDAuNDUgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncm9ja2V0JzpcbiAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKG11enpsZVgsIG11enpsZVkgLSA0LCAwLCAtc3BkLCBkbWcsIGRlZi5jb2xvckludCwgdGV4LCAxLjA1LCB7XG4gICAgICAgICAgc3BsYXNoUmFkaXVzOiBzcGxhc2ggfHwgMTAwLFxuICAgICAgICB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd3YXZlJzpcbiAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKG11enpsZVgsIG11enpsZVksIDAsIC1zcGQsIGRtZywgZGVmLmNvbG9ySW50LCB0ZXgsIDAuODIsIHtcbiAgICAgICAgICBwaWVyY2luZzogdHJ1ZSxcbiAgICAgICAgICB3YXZlQW1wOiA0NixcbiAgICAgICAgICB3YXZlUGhhc2U6IDAsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmNyZWF0ZVByb2plY3RpbGUobXV6emxlWCwgbXV6emxlWSwgMCwgLXNwZCwgZG1nLCBkZWYuY29sb3JJbnQsIHRleCwgMC44Miwge1xuICAgICAgICAgIHBpZXJjaW5nOiB0cnVlLFxuICAgICAgICAgIHdhdmVBbXA6IDQ2LFxuICAgICAgICAgIHdhdmVQaGFzZTogTWF0aC5QSSxcbiAgICAgICAgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnb3JiaXQnOlxuICAgICAgICBmb3IgKGxldCBrID0gMDsgayA8IDQ7IGsrKykge1xuICAgICAgICAgIGNvbnN0IGFuZyA9IC1NYXRoLlBJIC8gMiArIChrIC0gMS41KSAqIDAuMjI7XG4gICAgICAgICAgdGhpcy5jcmVhdGVQcm9qZWN0aWxlKFxuICAgICAgICAgICAgbXV6emxlWCxcbiAgICAgICAgICAgIG11enpsZVksXG4gICAgICAgICAgICBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICAgICAgTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgICAgIGRtZyxcbiAgICAgICAgICAgIGRlZi5jb2xvckludCxcbiAgICAgICAgICAgIHRleCxcbiAgICAgICAgICAgIDAuODUsXG4gICAgICAgICAgICB7IHBpZXJjaW5nOiB0cnVlLCB3YXZlQW1wOiAyNCwgd2F2ZVBoYXNlOiBrICogMS41IH0sXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICBpZiAoaXNDcml0KSB7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG11enpsZVgsIG11enpsZVkgLSAxNCwgJ1x1MDQxQVx1MDQyMFx1MDQxOFx1MDQyMiEnLCAnI2ZmZGY0ZCcpO1xuICAgIH1cbiAgICB0aGlzLnNwYXduQnVyc3QobXV6emxlWCwgbXV6emxlWSwgZGVmLmNvbG9ySW50LCA0LCAnZnhfcHVmZicpO1xuICAgIHRoaXMudHJpZ2dlclNxdWFzaCgxLjEsIDAuOTIpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQcm9qZWN0aWxlKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdng6IG51bWJlcixcbiAgICB2eTogbnVtYmVyLFxuICAgIGRhbWFnZTogbnVtYmVyLFxuICAgIGNvbG9yOiBudW1iZXIsXG4gICAgdGV4dHVyZTogc3RyaW5nLFxuICAgIHNjYWxlOiBudW1iZXIsXG4gICAgb3B0czoge1xuICAgICAgaG9taW5nPzogYm9vbGVhbjtcbiAgICAgIHBpZXJjaW5nPzogYm9vbGVhbjtcbiAgICAgIGJvb21lcmFuZz86IGJvb2xlYW47XG4gICAgICB3YXZlQW1wPzogbnVtYmVyO1xuICAgICAgd2F2ZVBoYXNlPzogbnVtYmVyO1xuICAgICAgc3BsYXNoUmFkaXVzPzogbnVtYmVyO1xuICAgICAgc2xvd0ZhY3Rvcj86IG51bWJlcjtcbiAgICAgIGxpZ2h0bmluZz86IGJvb2xlYW47XG4gICAgfSA9IHt9LFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCB0ZXh0dXJlKS5zZXRTY2FsZShzY2FsZSkuc2V0VGludChjb2xvcikuc2V0RGVwdGgoMTgpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHNwcml0ZSk7XG4gICAgY29uc3QgbWF4TGlmZSA9IG9wdHMuYm9vbWVyYW5nID8gMS44NSA6IDEuNTU7XG4gICAgdGhpcy5wcm9qZWN0aWxlcy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgdngsXG4gICAgICB2eSxcbiAgICAgIGRhbWFnZSxcbiAgICAgIGhvbWluZzogQm9vbGVhbihvcHRzLmhvbWluZyksXG4gICAgICBwaWVyY2luZzogQm9vbGVhbihvcHRzLnBpZXJjaW5nKSxcbiAgICAgIGJvb21lcmFuZzogQm9vbGVhbihvcHRzLmJvb21lcmFuZyksXG4gICAgICB3YXZlUGhhc2U6IG9wdHMud2F2ZVBoYXNlID8/IDAsXG4gICAgICB3YXZlQW1wOiBvcHRzLndhdmVBbXAgPz8gMCxcbiAgICAgIHdhdmVPcmlnaW5YOiB4LFxuICAgICAgc3BsYXNoUmFkaXVzOiBvcHRzLnNwbGFzaFJhZGl1cyA/PyAwLFxuICAgICAgc2xvd0ZhY3Rvcjogb3B0cy5zbG93RmFjdG9yID8/IDAsXG4gICAgICBsaWdodG5pbmc6IEJvb2xlYW4ob3B0cy5saWdodG5pbmcpLFxuICAgICAgY29sb3IsXG4gICAgICBsaWZlOiBtYXhMaWZlLFxuICAgICAgbWF4TGlmZSxcbiAgICAgIGhpdElkczogbmV3IFNldCgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQcm9qZWN0aWxlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucHJvamVjdGlsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnByb2plY3RpbGVzW2ldO1xuICAgICAgcC5saWZlIC09IGR0O1xuXG4gICAgICBpZiAocC5ob21pbmcpIHtcbiAgICAgICAgbGV0IGJlc3RUYXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgICBsZXQgYmVzdERpc3QgPSA0NjA7XG4gICAgICAgIGlmICh0aGlzLmJvc3MpIHtcbiAgICAgICAgICBjb25zdCBkID0gTWF0aC5oeXBvdCh0aGlzLmJvc3MueCAtIHAueCwgdGhpcy5ib3NzLnkgLSBwLnkpO1xuICAgICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICAgIGJlc3RUYXJnZXQgPSB7IHg6IHRoaXMuYm9zcy54LCB5OiB0aGlzLmJvc3MueSB9O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoZS54IC0gcC54LCBlLnkgLSBwLnkpO1xuICAgICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICAgIGJlc3RUYXJnZXQgPSB7IHg6IGUueCwgeTogZS55IH07XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChiZXN0VGFyZ2V0KSB7XG4gICAgICAgICAgY29uc3QgZGVzaXJlZEFuZ2xlID0gTWF0aC5hdGFuMihiZXN0VGFyZ2V0LnkgLSBwLnksIGJlc3RUYXJnZXQueCAtIHAueCk7XG4gICAgICAgICAgY29uc3Qgc3BlZWQgPSA5MjA7XG4gICAgICAgICAgcC52eCA9IFBoYXNlci5NYXRoLkxpbmVhcihwLnZ4LCBNYXRoLmNvcyhkZXNpcmVkQW5nbGUpICogc3BlZWQsIE1hdGgubWluKDEsIGR0ICogMTEpKTtcbiAgICAgICAgICBwLnZ5ID0gUGhhc2VyLk1hdGguTGluZWFyKHAudnksIE1hdGguc2luKGRlc2lyZWRBbmdsZSkgKiBzcGVlZCwgTWF0aC5taW4oMSwgZHQgKiAxMSkpO1xuICAgICAgICB9XG4gICAgICAgIHAuc3ByaXRlLnJvdGF0aW9uICs9IGR0ICogMTA7XG4gICAgICB9IGVsc2UgaWYgKHAuYm9vbWVyYW5nKSB7XG4gICAgICAgIHAudnkgKz0gMTU1MCAqIGR0O1xuICAgICAgICBwLnNwcml0ZS5yb3RhdGlvbiArPSBkdCAqIDE4O1xuICAgICAgICBpZiAocC52eSA+IDAgJiYgcC5oaXRJZHMuc2l6ZSA+IDAgJiYgcC5saWZlIDwgcC5tYXhMaWZlICogMC41NSkge1xuICAgICAgICAgIHAuaGl0SWRzLmNsZWFyKCk7IC8vIEFsbG93IGhpdHRpbmcgYWdhaW4gb24gcmV0dXJuIVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChwLndhdmVBbXAgPiAwKSB7XG4gICAgICAgIHAud2F2ZVBoYXNlICs9IGR0ICogMTg7XG4gICAgICAgIHAud2F2ZU9yaWdpblggKz0gcC52eCAqIGR0O1xuICAgICAgICBwLnggPSBwLndhdmVPcmlnaW5YICsgTWF0aC5zaW4ocC53YXZlUGhhc2UpICogcC53YXZlQW1wO1xuICAgICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIH1cbiAgICAgIHAuc3ByaXRlLnNldFBvc2l0aW9uKHAueCwgcC55KTtcblxuICAgICAgbGV0IHJlbW92ZSA9IHAubGlmZSA8PSAwIHx8IHAueSA8IHRoaXMuY2FtZXJhWSAtIDE0MCB8fCBwLnkgPiB0aGlzLmNhbWVyYVkgKyB0aGlzLmdldExvZ2ljYWxWaWV3SGVpZ2h0KCkgKyAxMjA7XG5cbiAgICAgIC8vIEVuZW15IGhpdHNcbiAgICAgIGlmICghcmVtb3ZlKSB7XG4gICAgICAgIGZvciAobGV0IGogPSB0aGlzLmVuZW1pZXMubGVuZ3RoIC0gMTsgaiA+PSAwOyBqLS0pIHtcbiAgICAgICAgICBjb25zdCBlID0gdGhpcy5lbmVtaWVzW2pdO1xuICAgICAgICAgIGlmIChwLmhpdElkcy5oYXMoZSkpIGNvbnRpbnVlO1xuICAgICAgICAgIGlmIChNYXRoLmh5cG90KHAueCAtIGUueCwgcC55IC0gZS55KSA8PSBlLnJhZGl1cyArIDE2KSB7XG4gICAgICAgICAgICBwLmhpdElkcy5hZGQoZSk7XG4gICAgICAgICAgICB0aGlzLmhpdEVuZW15V2l0aFByb2plY3RpbGUoZSwgaiwgcCk7XG4gICAgICAgICAgICBpZiAoIXAucGllcmNpbmcpIHtcbiAgICAgICAgICAgICAgcmVtb3ZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEJvc3Mgb3JiaXRhbCBzaGllbGQgaW50ZXJjZXB0aW9uICsgYm9zcyBoaXRcbiAgICAgIGlmICghcmVtb3ZlICYmIHRoaXMuYm9zcyAmJiAhcC5oaXRJZHMuaGFzKHRoaXMuYm9zcykpIHtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMuYm9zcztcbiAgICAgICAgbGV0IGJsb2NrZWRCeVNoaWVsZCA9IGZhbHNlO1xuICAgICAgICBpZiAoYi5zaGllbGRPcmJzID4gMCkge1xuICAgICAgICAgIGZvciAobGV0IHMgPSAwOyBzIDwgYi5zaGllbGRPcmJzOyBzKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGFuZyA9IGIuc2hpZWxkQW5nbGUgKyAoTWF0aC5QSSAqIDIgKiBzKSAvIGIuc2hpZWxkT3JicztcbiAgICAgICAgICAgIGNvbnN0IHN4ID0gYi54ICsgTWF0aC5jb3MoYW5nKSAqIDg2O1xuICAgICAgICAgICAgY29uc3Qgc3kgPSBiLnkgKyBNYXRoLnNpbihhbmcpICogNzI7XG4gICAgICAgICAgICBpZiAoTWF0aC5oeXBvdChwLnggLSBzeCwgcC55IC0gc3kpIDwgMjIpIHtcbiAgICAgICAgICAgICAgYi5zaGllbGRPcmJzID0gTWF0aC5tYXgoMCwgYi5zaGllbGRPcmJzIC0gMSk7XG4gICAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChzeCwgc3ksIDB4NzBmOGZmLCA4LCAnZnhfc3RhcicpO1xuICAgICAgICAgICAgICBhdWRpby5wbGF5KCdzZnhfaGl0JywgMC4zNSwgMjAwKTtcbiAgICAgICAgICAgICAgYmxvY2tlZEJ5U2hpZWxkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgcmVtb3ZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFibG9ja2VkQnlTaGllbGQgJiYgTWF0aC5oeXBvdChwLnggLSBiLngsIHAueSAtIGIueSkgPD0gNzgpIHtcbiAgICAgICAgICBwLmhpdElkcy5hZGQoYik7XG4gICAgICAgICAgaWYgKHAuc2xvd0ZhY3RvciA+IDApIGIuc2xvd1RpbWVyID0gTWF0aC5tYXgoYi5zbG93VGltZXIsIDIuMik7XG4gICAgICAgICAgdGhpcy5kYW1hZ2VCb3NzKHAuZGFtYWdlLCBmYWxzZSk7XG4gICAgICAgICAgaWYgKHAuc3BsYXNoUmFkaXVzID4gMCkgdGhpcy50cmlnZ2VyU3BsYXNoRGFtYWdlKHAueCwgcC55LCBwLnNwbGFzaFJhZGl1cywgcC5kYW1hZ2UsIHAuY29sb3IpO1xuICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChwLngsIHAueSwgcC5jb2xvciwgOCwgJ2Z4X3N0YXInKTtcbiAgICAgICAgICBpZiAoIXAucGllcmNpbmcpIHJlbW92ZSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHJlbW92ZSkge1xuICAgICAgICBwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucHJvamVjdGlsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGl0RW5lbXlXaXRoUHJvamVjdGlsZShlOiBFbmVteUl0ZW0sIGluZGV4OiBudW1iZXIsIHA6IFByb2plY3RpbGVJdGVtKTogdm9pZCB7XG4gICAgZS5ocCAtPSBwLmRhbWFnZTtcbiAgICBpZiAocC5zbG93RmFjdG9yID4gMCkgZS5zbG93VGltZXIgPSBNYXRoLm1heChlLnNsb3dUaW1lciwgMi41KTtcbiAgICB0aGlzLnNwYXduQnVyc3QocC54LCBwLnksIHAuY29sb3IsIDYsICdmeF9zdGFyJyk7XG5cbiAgICBpZiAocC5zcGxhc2hSYWRpdXMgPiAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJTcGxhc2hEYW1hZ2UocC54LCBwLnksIHAuc3BsYXNoUmFkaXVzLCBNYXRoLmNlaWwocC5kYW1hZ2UgKiAwLjcpLCBwLmNvbG9yLCBlKTtcbiAgICB9XG5cbiAgICBpZiAocC5saWdodG5pbmcpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNoYWluTGlnaHRuaW5nKGUueCwgZS55LCBwLmRhbWFnZSwgcC5jb2xvciwgZSk7XG4gICAgfVxuXG4gICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgdGhpcy5kZWZlYXRFbmVteShpbmRleCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9oaXQnLCAwLjM1KTtcbiAgICAgIGUuc3ByaXRlLnNldFRpbnQoMHhmZmZmZmYpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoODAsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc3lzPy5pc0FjdGl2ZSgpICYmIGUuc3ByaXRlICYmIGUuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICAgIGUuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTcGxhc2hEYW1hZ2UoXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgICBkYW1hZ2U6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIHNraXBFbmVteT86IEVuZW15SXRlbSxcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHgsIHksIGNvbG9yLCAxNCwgJ2Z4X3B1ZmYnKTtcbiAgICB0aGlzLnRyaWdnZXJTaGFrZSgwLjE0LCA0KTtcbiAgICBmb3IgKGxldCBqID0gdGhpcy5lbmVtaWVzLmxlbmd0aCAtIDE7IGogPj0gMDsgai0tKSB7XG4gICAgICBjb25zdCBvdGhlciA9IHRoaXMuZW5lbWllc1tqXTtcbiAgICAgIGlmIChvdGhlciA9PT0gc2tpcEVuZW15KSBjb250aW51ZTtcbiAgICAgIGlmIChNYXRoLmh5cG90KG90aGVyLnggLSB4LCBvdGhlci55IC0geSkgPD0gcmFkaXVzKSB7XG4gICAgICAgIG90aGVyLmhwIC09IGRhbWFnZTtcbiAgICAgICAgaWYgKG90aGVyLmhwIDw9IDApIHRoaXMuZGVmZWF0RW5lbXkoaik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ2hhaW5MaWdodG5pbmcoXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBkYW1hZ2U6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIHNraXBFbmVteTogRW5lbXlJdGVtLFxuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubGlnaHRuaW5nR2Z4IHx8ICF0aGlzLmxpZ2h0bmluZ0dmeC5hY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLmxpZ2h0bmluZ0dmeC5saW5lU3R5bGUoMywgY29sb3IsIDAuOTUpO1xuICAgIGxldCBqdW1wcyA9IDA7XG4gICAgZm9yIChsZXQgaiA9IHRoaXMuZW5lbWllcy5sZW5ndGggLSAxOyBqID49IDAgJiYganVtcHMgPCAyOyBqLS0pIHtcbiAgICAgIGNvbnN0IG90aGVyID0gdGhpcy5lbmVtaWVzW2pdO1xuICAgICAgaWYgKG90aGVyID09PSBza2lwRW5lbXkpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGguaHlwb3Qob3RoZXIueCAtIHgsIG90aGVyLnkgLSB5KSA8PSAxOTApIHtcbiAgICAgICAgdGhpcy5saWdodG5pbmdHZngubGluZUJldHdlZW4oeCwgeSwgb3RoZXIueCwgb3RoZXIueSk7XG4gICAgICAgIHRoaXMubGlnaHRuaW5nRmxhc2hUaW1lciA9IDAuMTI7XG4gICAgICAgIG90aGVyLmhwIC09IE1hdGgubWF4KDEsIE1hdGguY2VpbChkYW1hZ2UgKiAwLjc1KSk7XG4gICAgICAgIGlmIChvdGhlci5ocCA8PSAwKSB0aGlzLmRlZmVhdEVuZW15KGopO1xuICAgICAgICBqdW1wcysrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFBMQVRGT1JNUywgQ09JTlMsIEVORU1JRVMgPT09PT09PT09PT09PT09PT09PT1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXRmb3JtcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgdmlld0ggPSB0aGlzLmdldExvZ2ljYWxWaWV3SGVpZ2h0KCk7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGxhdGZvcm1zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwbGF0ID0gdGhpcy5wbGF0Zm9ybXNbaV07XG4gICAgICBpZiAoIXBsYXQuYnJva2VuICYmIHBsYXQua2luZCA9PT0gJ21vdmluZycpIHtcbiAgICAgICAgcGxhdC54ICs9IHBsYXQudnggKiBkdDtcbiAgICAgICAgaWYgKHBsYXQueCA8IDY0KSB7XG4gICAgICAgICAgcGxhdC54ID0gNjQ7XG4gICAgICAgICAgcGxhdC52eCA9IE1hdGguYWJzKHBsYXQudngpO1xuICAgICAgICB9IGVsc2UgaWYgKHBsYXQueCA+IFdPUkxEX1dJRFRIIC0gNjQpIHtcbiAgICAgICAgICBwbGF0LnggPSBXT1JMRF9XSURUSCAtIDY0O1xuICAgICAgICAgIHBsYXQudnggPSAtTWF0aC5hYnMocGxhdC52eCk7XG4gICAgICAgIH1cbiAgICAgICAgcGxhdC5zcHJpdGUuc2V0UG9zaXRpb24ocGxhdC54LCBwbGF0LnkpO1xuICAgICAgfVxuXG4gICAgICBpZiAocGxhdC55ID4gdGhpcy5jYW1lcmFZICsgdmlld0ggKyAxNDApIHtcbiAgICAgICAgcGxhdC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBwbGF0LnNwcmluZ1Nwcml0ZT8uZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnBsYXRmb3Jtcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb2lucyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgdmlld0ggPSB0aGlzLmdldExvZ2ljYWxWaWV3SGVpZ2h0KCk7XG4gICAgY29uc3QgbWFnbmV0UmFuZ2UgPSA5MCArICh0aGlzLmdldEFnZW50UGVya3MoKS5tYWduZXRCb251cyA/PyAwKTtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLmNvaW5zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jb2luc1tpXTtcbiAgICAgIGMucGhhc2UgKz0gZHQgKiA0O1xuICAgICAgYy55ID0gYy5iYXNlWSArIE1hdGguc2luKGMucGhhc2UpICogNjtcblxuICAgICAgY29uc3QgZHggPSB0aGlzLnBsYXllclggLSBjLng7XG4gICAgICBjb25zdCBkeSA9IHRoaXMucGxheWVyWSAtIDM2IC0gYy55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIGlmIChkaXN0IDwgbWFnbmV0UmFuZ2UgJiYgZGlzdCA+IDEpIHtcbiAgICAgICAgYy54ICs9IChkeCAvIGRpc3QpICogMzIwICogZHQ7XG4gICAgICAgIGMuYmFzZVkgKz0gKGR5IC8gZGlzdCkgKiAzMjAgKiBkdDtcbiAgICAgIH1cblxuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24oYy54LCBjLnkpO1xuXG4gICAgICBpZiAoZGlzdCA8IDM4KSB7XG4gICAgICAgIHRoaXMuY29sbGVjdENvaW4oYyk7XG4gICAgICAgIGMuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jb2lucy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoYy55ID4gdGhpcy5jYW1lcmFZICsgdmlld0ggKyAxMjApIHtcbiAgICAgICAgYy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNvaW5zLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldENvaW5SZXdhcmRNdWx0aXBsaWVyKCk6IG51bWJlciB7XG4gICAgY29uc3QgaGNNdWx0ID0gdGhpcy5oYXJkY29yZSA/IEhBUkRDT1JFX1JFV0FSRF9NVUxUIDogMTtcbiAgICBjb25zdCBhZ2VudE11bHQgPSAxICsgKHRoaXMuZ2V0QWdlbnRQZXJrcygpLmNvaW5NdWx0ID8/IDApO1xuICAgIHJldHVybiBoY011bHQgKiBhZ2VudE11bHQ7XG4gIH1cblxuICBwcml2YXRlIGF3YXJkQ29pbnMoYmFzZUFtb3VudDogbnVtYmVyLCB4PzogbnVtYmVyLCB5PzogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBjb25zdCBhbW91bnQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKGJhc2VBbW91bnQgKiB0aGlzLmdldENvaW5SZXdhcmRNdWx0aXBsaWVyKCkpKTtcbiAgICB0aGlzLnJ1bkNvaW5zICs9IGFtb3VudDtcbiAgICBhZGRCYW5rQ29pbnMoYW1vdW50KTtcbiAgICBpZiAodGhpcy5odWRDb2luc1RleHQgJiYgdGhpcy5odWRDb2luc1RleHQuYWN0aXZlKSB7XG4gICAgICB0aGlzLmh1ZENvaW5zVGV4dC5zZXRUZXh0KGBcdUQ4M0VcdURENTUgJHtnZXRTYXZlKCkuY29pbnN9YCk7XG4gICAgfVxuICAgIGlmICh4ICE9PSB1bmRlZmluZWQgJiYgeSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHgsIHksIGArJHthbW91bnR9IFx1RDgzRVx1REQ1NWAsICcjZmZlNTdmJyk7XG4gICAgfVxuICAgIHJldHVybiBhbW91bnQ7XG4gIH1cblxuICBwcml2YXRlIGF3YXJkWHAoYmFzZVhwOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBhbW91bnQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKGJhc2VYcCAqICh0aGlzLmhhcmRjb3JlID8gSEFSRENPUkVfUkVXQVJEX01VTFQgOiAxKSkpO1xuICAgIHRoaXMucnVuWHAgKz0gYW1vdW50O1xuICAgIGNvbnN0IHJlcyA9IGFkZFBsYXllclhwKGFtb3VudCk7XG4gICAgaWYgKHJlcy5sZXZlbGVkVXApIHtcbiAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9idXknLCAwLjYpO1xuICAgICAgdGhpcy5zaG93QmFubmVyKGBcdTA0MjNcdTA0MjBcdTA0MUVcdTA0MTJcdTA0MTVcdTA0MURcdTA0MkMgXHUwNDFGXHUwNDFFXHUwNDEyXHUwNDJCXHUwNDI4XHUwNDE1XHUwNDFEIVxcblx1MDQyM1x1MDQ0MC4gJHtyZXMubmV3TGV2ZWx9ICgrJHtyZXMubGV2ZWxCb251c0NvaW5zfSBcdUQ4M0VcdURENTUpYCk7XG4gICAgICB0aGlzLnJlZnJlc2hIdWRFcXVpcG1lbnQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbGxlY3RDb2luKGM6IENvaW5JdGVtKTogdm9pZCB7XG4gICAgdGhpcy5hd2FyZENvaW5zKDEsIGMueCwgYy55IC0gMTIpO1xuICAgIHRoaXMuYXdhcmRYcCgxKTtcbiAgICBhdWRpby5wbGF5KCdzZnhfY29pbicsIDAuMzUsIFBoYXNlci5NYXRoLkJldHdlZW4oLTQwLCA4MCkpO1xuICAgIHRoaXMuc3Bhd25CdXJzdChjLngsIGMueSwgMHhmZmUwNjYsIDYsICdmeF9zdGFyJyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUVuZW1pZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5nZXRMb2dpY2FsVmlld0hlaWdodCgpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmVuZW1pZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGUgPSB0aGlzLmVuZW1pZXNbaV07XG4gICAgICBpZiAoZS5zbG93VGltZXIgPiAwKSBlLnNsb3dUaW1lciA9IE1hdGgubWF4KDAsIGUuc2xvd1RpbWVyIC0gZHQpO1xuICAgICAgY29uc3Qgc3BlZWRTY2FsZSA9IGUuc2xvd1RpbWVyID4gMCA/IDAuNDUgOiAxO1xuXG4gICAgICBlLnBoYXNlICs9IGR0ICogMy44ICogc3BlZWRTY2FsZTtcbiAgICAgIGlmIChlLnRyYWNrUGxheWVyICYmIE1hdGguYWJzKGUueSAtIHRoaXMucGxheWVyWSkgPCAzMDApIHtcbiAgICAgICAgY29uc3QgdHJhY2tQdWxsID0gKHRoaXMuaGFyZGNvcmUgPyAxMTAgOiA3MikgKiBzcGVlZFNjYWxlO1xuICAgICAgICBjb25zdCBkaXIgPSBNYXRoLnNpZ24odGhpcy5wbGF5ZXJYIC0gZS54KTtcbiAgICAgICAgZS52eCA9IFBoYXNlci5NYXRoLkxpbmVhcihlLnZ4LCBkaXIgKiB0cmFja1B1bGwsIE1hdGgubWluKDEsIGR0ICogMi40KSk7XG4gICAgICB9XG5cbiAgICAgIGUueCArPSBlLnZ4ICogZHQgKiBzcGVlZFNjYWxlO1xuICAgICAgaWYgKGUueCA8IDQ0KSB7XG4gICAgICAgIGUueCA9IDQ0O1xuICAgICAgICBlLnZ4ID0gTWF0aC5hYnMoZS52eCk7XG4gICAgICB9IGVsc2UgaWYgKGUueCA+IFdPUkxEX1dJRFRIIC0gNDQpIHtcbiAgICAgICAgZS54ID0gV09STERfV0lEVEggLSA0NDtcbiAgICAgICAgZS52eCA9IC1NYXRoLmFicyhlLnZ4KTtcbiAgICAgIH1cbiAgICAgIGUueSA9IGUuYmFzZVkgKyBNYXRoLnNpbihlLnBoYXNlKSAqIDEyO1xuICAgICAgZS5zcHJpdGUuc2V0UG9zaXRpb24oZS54LCBlLnkpO1xuXG4gICAgICAvLyBTaG9vdGVyIGRyb25lcyBmaXJlIGFpbWVkIHNwYXJrIG9yYnMgd2hlbiB2aXNpYmxlIGFib3ZlIHRoZSBwbGF5ZXJcbiAgICAgIGlmIChlLmNhblNob290ICYmIGUueSA+IHRoaXMuY2FtZXJhWSArIDIwICYmIGUueSA8IHRoaXMuY2FtZXJhWSArIHZpZXdIIC0gNjApIHtcbiAgICAgICAgZS5zaG9vdFRpbWVyIC09IGR0ICogc3BlZWRTY2FsZTtcbiAgICAgICAgaWYgKGUuc2hvb3RUaW1lciA8PSAwKSB7XG4gICAgICAgICAgZS5zaG9vdFRpbWVyID0gdGhpcy5oYXJkY29yZSA/IDEuODUgOiAyLjU1O1xuICAgICAgICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIodGhpcy5wbGF5ZXJZIC0gMzAgLSBlLnksIHRoaXMucGxheWVyWCAtIGUueCk7XG4gICAgICAgICAgY29uc3Qgc3BkID0gdGhpcy5oYXJkY29yZSA/IDMxMCA6IDIzNTtcbiAgICAgICAgICB0aGlzLnNwYXduQm9zc1Byb2ooXG4gICAgICAgICAgICBlLngsXG4gICAgICAgICAgICBlLnkgKyAxMixcbiAgICAgICAgICAgIE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgICAgICBNYXRoLnNpbihhbmcpICogc3BkLFxuICAgICAgICAgICAgMHhmZmE5NGQsXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICdmeF9vcmInLFxuICAgICAgICAgICAgMTAsXG4gICAgICAgICAgKTtcbiAgICAgICAgICBhdWRpby5wbGF5KCdzZnhfc2hvb3QnLCAwLjIyLCAtMTYwKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBkeCA9IHRoaXMucGxheWVyWCAtIGUueDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5wbGF5ZXJZIC0gMzIgLSBlLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPCBlLnJhZGl1cyArIDI0KSB7XG4gICAgICAgIGlmICh0aGlzLnBsYXllclZ5ID4gMCAmJiB0aGlzLnBsYXllclkgLSAxMiA8IGUueSArIDgpIHtcbiAgICAgICAgICB0aGlzLnBsYXllclZ5ID0gU1RPTVBfVkVMT0NJVFkgKiAoMSArICh0aGlzLmdldEFnZW50UGVya3MoKS5qdW1wTXVsdCA/PyAwKSk7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyU3F1YXNoKDEuMywgMC43Mik7XG4gICAgICAgICAgdGhpcy5kZWZlYXRFbmVteShpKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmludnVsblRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmRhbWFnZVBsYXllcigpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChlLnkgPiB0aGlzLmNhbWVyYVkgKyB2aWV3SCArIDE0MCkge1xuICAgICAgICBlLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZW5lbWllcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkZWZlYXRFbmVteShpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZSA9IHRoaXMuZW5lbWllc1tpbmRleF07XG4gICAgYXVkaW8ucGxheSgnc2Z4X2hpdCcsIDAuNSk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KGUueCwgZS55LCAweGZmZDE0NywgMTIsICdmeF9zdGFyJyk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KGUueCwgZS55LCAweGZmZmZmZiwgOCwgJ2Z4X3B1ZmYnKTtcbiAgICB0aGlzLmF3YXJkQ29pbnMoMSwgZS54LCBlLnkgLSAxNik7XG4gICAgdGhpcy5hd2FyZFhwKDgpO1xuICAgIGUuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLmVuZW1pZXMuc3BsaWNlKGluZGV4LCAxKTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IDI4IFVOSVFVRSBCT1NTRVMgRU5HSU5FID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHVibGljIHNwYXduQm9zcyhleHBsaWNpdEluZGV4PzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYm9zcykgcmV0dXJuO1xuXG4gICAgY29uc3QgaWR4ID0gZXhwbGljaXRJbmRleCAhPT0gdW5kZWZpbmVkID8gTWF0aC5tYXgoMCwgZXhwbGljaXRJbmRleCkgOiB0aGlzLmJvc3NFbmNvdW50ZXJJbmRleDtcbiAgICBjb25zdCBkZWYgPSBnZXRCb3NzRm9yRW5jb3VudGVyKGlkeCk7XG4gICAgY29uc3QgbG9vcENvdW50ID0gTWF0aC5mbG9vcihpZHggLyAyOCk7XG4gICAgY29uc3QgaGNIcE11bHQgPSB0aGlzLmhhcmRjb3JlID8gMS41NSA6IDE7XG4gICAgY29uc3QgbWF4SHAgPSBNYXRoLnJvdW5kKChkZWYuYmFzZUhwICsgbG9vcENvdW50ICogMTQwKSAqIGhjSHBNdWx0KTtcblxuICAgIGNvbnN0IHNwYXduWSA9IHRoaXMuY2FtZXJhWSAtIDE0MDtcbiAgICBjb25zdCB0YXJnZXRZID0gdGhpcy5jYW1lcmFZICsgMTM1O1xuXG4gICAgY29uc3QgdGV4ID0gZW5zdXJlQm9zc1RleHR1cmUodGhpcywgZGVmKTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAvIDIsIHNwYXduWSwgdGV4LmtleSkuc2V0U2NhbGUodGV4LnNjYWxlKS5zZXREZXB0aCgxNik7XG4gICAgY29uc3QgZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE1KTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChbZnhHZngsIHNwcml0ZV0pO1xuXG4gICAgY29uc3QgaGNTcGQgPSB0aGlzLmhhcmRjb3JlID8gMS4zOCA6IDE7XG5cbiAgICB0aGlzLmJvc3MgPSB7XG4gICAgICBkZWYsXG4gICAgICBzcHJpdGUsXG4gICAgICBmeEdmeCxcbiAgICAgIHg6IFdPUkxEX1dJRFRIIC8gMixcbiAgICAgIHk6IHNwYXduWSxcbiAgICAgIHRhcmdldFksXG4gICAgICB2eDogZGVmLnNwZWVkICogaGNTcGQsXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIGVuY291bnRlckluZGV4OiBpZHgsXG4gICAgICBzdGF0ZTogJ2VudGVyJyxcbiAgICAgIGFjdGl2ZVBhdHRlcm46IGRlZi5wcmltYXJ5UGF0dGVybixcbiAgICAgIHVzZVNlY29uZGFyeU5leHQ6IGZhbHNlLFxuICAgICAgc3RhdGVUaW1lcjogMS4xNSxcbiAgICAgIG9yYlRpbWVyOiAwLjk1LFxuICAgICAgZGFzaFRhcmdldFg6IFdPUkxEX1dJRFRIIC8gMixcbiAgICAgIGRhc2hUYXJnZXRZOiB0YXJnZXRZLFxuICAgICAgZGFzaEJ1cnN0RG9uZTogZmFsc2UsXG4gICAgICBsYXNlclN3ZWVwT2Zmc2V0OiAwLFxuICAgICAgZW5yYWdlZDogZmFsc2UsXG4gICAgICBzaGllbGRBbmdsZTogMCxcbiAgICAgIHNoaWVsZE9yYnM6IGRlZi5wcmltYXJ5UGF0dGVybiA9PT0gJ3NoaWVsZCcgPyAodGhpcy5oYXJkY29yZSA/IDUgOiA0KSA6IDAsXG4gICAgICBzdG9tcENvb2xkb3duOiAwLFxuICAgICAgaHVydEZsYXNoOiAwLFxuICAgICAgc2xvd1RpbWVyOiAwLFxuICAgIH07XG5cbiAgICB0aGlzLmVuc3VyZUJvc3NBcmVuYVBsYXRmb3JtcygpO1xuXG4gICAgdGhpcy5ib3NzSHVkQ29udGFpbmVyLnNldFZpc2libGUodHJ1ZSk7XG4gICAgY29uc3QgbWtTdWZmaXggPSBsb29wQ291bnQgPiAwID8gYCBcdTA0MUNcdTA0MUEtJHtsb29wQ291bnQgKyAxfWAgOiAnJztcbiAgICBpZiAodGhpcy5ib3NzTmFtZVRleHQgJiYgdGhpcy5ib3NzTmFtZVRleHQuYWN0aXZlKSB7XG4gICAgICB0aGlzLmJvc3NOYW1lVGV4dC5zZXRUZXh0KGAjJHtkZWYuaW5kZXh9ICR7ZGVmLm5hbWV9JHtta1N1ZmZpeH1gKTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVCb3NzSHBCYXIoKTtcbiAgICB0aGlzLnNob3dCYW5uZXIoYFx1MDQxMVx1MDQxRVx1MDQyMVx1MDQyMSAjJHtkZWYuaW5kZXh9LzI4IVxcbiR7ZGVmLm5hbWV9XFxuJHtkZWYuc3VidGl0bGV9YCk7XG4gICAgYXVkaW8ucGxheSgnc2Z4X2Jvc3NfbGFzZXInLCAwLjQ1KTtcbiAgICB0aGlzLnRyaWdnZXJTaGFrZSgwLjM1LCA3KTtcbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlQm9zc0FyZW5hUGxhdGZvcm1zKCk6IHZvaWQge1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5nZXRMb2dpY2FsVmlld0hlaWdodCgpO1xuICAgIGNvbnN0IHJvd3MgPSBbdGhpcy5jYW1lcmFZICsgdmlld0ggKiAwLjUsIHRoaXMuY2FtZXJhWSArIHZpZXdIICogMC43MiwgdGhpcy5jYW1lcmFZICsgdmlld0ggKiAwLjg4XTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IHJvd3MubGVuZ3RoOyByKyspIHtcbiAgICAgIGNvbnN0IHJ5ID0gcm93c1tyXTtcbiAgICAgIGNvbnN0IGhhc05lYXIgPSB0aGlzLnBsYXRmb3Jtcy5zb21lKChwKSA9PiAhcC5icm9rZW4gJiYgTWF0aC5hYnMocC55IC0gcnkpIDwgNzApO1xuICAgICAgaWYgKCFoYXNOZWFyKSB7XG4gICAgICAgIGNvbnN0IGtpbmQ6IFBsYXRmb3JtS2luZCA9IHRoaXMuaGFyZGNvcmUgJiYgciA9PT0gMCA/ICdtb3ZpbmcnIDogJ25vcm1hbCc7XG4gICAgICAgIHRoaXMuc3Bhd25QbGF0Zm9ybShQaGFzZXIuTWF0aC5CZXR3ZWVuKDk1LCAyMDUpLCByeSwga2luZCk7XG4gICAgICAgIHRoaXMuc3Bhd25QbGF0Zm9ybShQaGFzZXIuTWF0aC5CZXR3ZWVuKDI5NSwgV09STERfV0lEVEggLSA5NSksIHJ5ICsgMTgsICdub3JtYWwnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJvc3MoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5nZXRMb2dpY2FsVmlld0hlaWdodCgpO1xuXG4gICAgLy8gVXBkYXRlIGJvc3MgJiBlbmVteSBwcm9qZWN0aWxlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmJvc3NQcm9qZWN0aWxlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYnAgPSB0aGlzLmJvc3NQcm9qZWN0aWxlc1tpXTtcbiAgICAgIGJwLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAoYnAuaG9taW5nKSB7XG4gICAgICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIodGhpcy5wbGF5ZXJZIC0gMzIgLSBicC55LCB0aGlzLnBsYXllclggLSBicC54KTtcbiAgICAgICAgY29uc3Qgc3BkID0gdGhpcy5oYXJkY29yZSA/IDMxNSA6IDI1NTtcbiAgICAgICAgYnAudnggPSBQaGFzZXIuTWF0aC5MaW5lYXIoYnAudngsIE1hdGguY29zKGFuZykgKiBzcGQsIE1hdGgubWluKDEsIGR0ICogNC4yKSk7XG4gICAgICAgIGJwLnZ5ID0gUGhhc2VyLk1hdGguTGluZWFyKGJwLnZ5LCBNYXRoLnNpbihhbmcpICogc3BkLCBNYXRoLm1pbigxLCBkdCAqIDQuMikpO1xuICAgICAgfVxuICAgICAgYnAueCArPSBicC52eCAqIGR0O1xuICAgICAgYnAueSArPSBicC52eSAqIGR0O1xuICAgICAgYnAuc3ByaXRlLnNldFBvc2l0aW9uKGJwLngsIGJwLnkpO1xuXG4gICAgICBpZiAoXG4gICAgICAgIHRoaXMuaW52dWxuVGltZXIgPD0gMCAmJlxuICAgICAgICBNYXRoLmh5cG90KGJwLnggLSB0aGlzLnBsYXllclgsIGJwLnkgLSAodGhpcy5wbGF5ZXJZIC0gMzIpKSA8IGJwLnJhZGl1cyArIDE0XG4gICAgICApIHtcbiAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoKTtcbiAgICAgICAgYnAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5ib3NzUHJvamVjdGlsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKGJwLmxpZmUgPD0gMCB8fCBicC55ID4gdGhpcy5jYW1lcmFZICsgdmlld0ggKyA5MCB8fCBicC54IDwgLTUwIHx8IGJwLnggPiBXT1JMRF9XSURUSCArIDUwKSB7XG4gICAgICAgIGJwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYm9zc1Byb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBiID0gdGhpcy5ib3NzO1xuICAgIGlmICghYikgcmV0dXJuO1xuXG4gICAgLy8gVHJpZ2dlciBFbnJhZ2UgcGhhc2UgYmVsb3cgNDAlIEhQXG4gICAgaWYgKCFiLmVucmFnZWQgJiYgYi5ocCA8PSBiLm1heEhwICogMC40KSB7XG4gICAgICBiLmVucmFnZWQgPSB0cnVlO1xuICAgICAgYi52eCAqPSAxLjI1O1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChiLngsIGIueSAtIDY4LCAnXHUwNDJGXHUwNDIwXHUwNDFFXHUwNDIxXHUwNDIyXHUwNDJDIScsICcjZmY3MDY2Jyk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoYi54LCBiLnksIDB4ZmY2YjVjLCAxNiwgJ2Z4X3N0YXInKTtcbiAgICAgIHRoaXMudHJpZ2dlclNoYWtlKDAuMywgNyk7XG4gICAgfVxuXG4gICAgYi5meEdmeC5jbGVhcigpO1xuICAgIGlmIChiLnN0b21wQ29vbGRvd24gPiAwKSBiLnN0b21wQ29vbGRvd24gPSBNYXRoLm1heCgwLCBiLnN0b21wQ29vbGRvd24gLSBkdCk7XG4gICAgaWYgKGIuc2xvd1RpbWVyID4gMCkgYi5zbG93VGltZXIgPSBNYXRoLm1heCgwLCBiLnNsb3dUaW1lciAtIGR0KTtcbiAgICBpZiAoYi5odXJ0Rmxhc2ggPiAwKSB7XG4gICAgICBiLmh1cnRGbGFzaCAtPSBkdDtcbiAgICAgIGlmIChiLmh1cnRGbGFzaCA8PSAwICYmIGIuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICBpZiAoYi5lbnJhZ2VkKSB7XG4gICAgICAgICAgYi5zcHJpdGUuc2V0VGludCgweGZmYzJiOCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYi5zcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgJiByZW5kZXIgZXhwYW5kaW5nIHNob2Nrd2F2ZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5ib3NzU2hvY2t3YXZlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3Qgc3cgPSB0aGlzLmJvc3NTaG9ja3dhdmVzW2ldO1xuICAgICAgc3cucmFkaXVzICs9IHN3LnNwZWVkICogZHQ7XG4gICAgICBjb25zdCBhbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKDEgLSBzdy5yYWRpdXMgLyBzdy5tYXhSYWRpdXMsIDAsIDEpO1xuICAgICAgYi5meEdmeC5saW5lU3R5bGUoNywgc3cuY29sb3IsIGFscGhhKTtcbiAgICAgIGIuZnhHZnguc3Ryb2tlQ2lyY2xlKHN3LngsIHN3LnksIHN3LnJhZGl1cyk7XG5cbiAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHRoaXMucGxheWVyWCAtIHN3LngsIHRoaXMucGxheWVyWSAtIDMyIC0gc3cueSk7XG4gICAgICBpZiAoIXN3LmhpdFBsYXllciAmJiB0aGlzLmludnVsblRpbWVyIDw9IDAgJiYgTWF0aC5hYnMoZCAtIHN3LnJhZGl1cykgPCAxOSkge1xuICAgICAgICBzdy5oaXRQbGF5ZXIgPSB0cnVlO1xuICAgICAgICB0aGlzLmRhbWFnZVBsYXllcigpO1xuICAgICAgfVxuICAgICAgaWYgKHN3LnJhZGl1cyA+PSBzdy5tYXhSYWRpdXMpIHtcbiAgICAgICAgdGhpcy5ib3NzU2hvY2t3YXZlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmVuZGVyIHJvdGF0aW5nIG9yYml0YWwgc2hpZWxkcyBpZiBhY3RpdmVcbiAgICBpZiAoYi5zaGllbGRPcmJzID4gMCkge1xuICAgICAgYi5zaGllbGRBbmdsZSArPSBkdCAqIChiLmVucmFnZWQgPyAzLjUgOiAyLjgpO1xuICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCBiLnNoaWVsZE9yYnM7IHMrKykge1xuICAgICAgICBjb25zdCBhbmcgPSBiLnNoaWVsZEFuZ2xlICsgKE1hdGguUEkgKiAyICogcykgLyBiLnNoaWVsZE9yYnM7XG4gICAgICAgIGNvbnN0IHN4ID0gYi54ICsgTWF0aC5jb3MoYW5nKSAqIDg2O1xuICAgICAgICBjb25zdCBzeSA9IGIueSArIE1hdGguc2luKGFuZykgKiA3MjtcbiAgICAgICAgYi5meEdmeC5maWxsU3R5bGUoMHg3MGY4ZmYsIDAuODUpO1xuICAgICAgICBiLmZ4R2Z4LmZpbGxDaXJjbGUoc3gsIHN5LCAxMyk7XG4gICAgICAgIGIuZnhHZngubGluZVN0eWxlKDIuNSwgMHhmZmZmZmYsIDEpO1xuICAgICAgICBiLmZ4R2Z4LnN0cm9rZUNpcmNsZShzeCwgc3ksIDEzKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzbG93U2NhbGUgPSBiLnNsb3dUaW1lciA+IDAgPyAwLjU4IDogMTtcbiAgICBjb25zdCByYWdlUmF0ZSA9IGIuZW5yYWdlZCA/IDEuMjggOiAxO1xuICAgIGNvbnN0IGhjUmF0ZSA9ICh0aGlzLmhhcmRjb3JlID8gMS4zMiA6IDEpICogcmFnZVJhdGU7XG4gICAgYi50YXJnZXRZID0gdGhpcy5jYW1lcmFZICsgMTM1O1xuICAgIGIuc3RhdGVUaW1lciAtPSBkdCAqIGhjUmF0ZTtcblxuICAgIGlmIChiLnN0YXRlID09PSAnZW50ZXInKSB7XG4gICAgICBiLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYi55LCBiLnRhcmdldFksIE1hdGgubWluKDEsIGR0ICogNC41KSk7XG4gICAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYi5zdGF0ZSA9ICdwYXRyb2wnO1xuICAgICAgICBiLnN0YXRlVGltZXIgPSB0aGlzLmhhcmRjb3JlID8gMS4xNSA6IDEuNTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGIuc3RhdGUgPT09ICdwYXRyb2wnKSB7XG4gICAgICBiLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYi55LCBiLnRhcmdldFkgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRTZWMgKiAzLjQpICogMTYsIE1hdGgubWluKDEsIGR0ICogNikpO1xuICAgICAgYi54ICs9IGIudnggKiBkdCAqIHNsb3dTY2FsZTtcbiAgICAgIGlmIChiLnggPCA4Nikge1xuICAgICAgICBiLnggPSA4NjtcbiAgICAgICAgYi52eCA9IE1hdGguYWJzKGIudngpO1xuICAgICAgfSBlbHNlIGlmIChiLnggPiBXT1JMRF9XSURUSCAtIDg2KSB7XG4gICAgICAgIGIueCA9IFdPUkxEX1dJRFRIIC0gODY7XG4gICAgICAgIGIudnggPSAtTWF0aC5hYnMoYi52eCk7XG4gICAgICB9XG5cbiAgICAgIGIub3JiVGltZXIgLT0gZHQgKiBoY1JhdGU7XG4gICAgICBpZiAoYi5vcmJUaW1lciA8PSAwKSB7XG4gICAgICAgIGIub3JiVGltZXIgPSB0aGlzLmhhcmRjb3JlID8gMC43MiA6IDAuOTY7XG4gICAgICAgIHRoaXMuZmlyZUJvc3NPcmIoYi54IC0gNDgsIGIueSArIDIwLCBiLmRlZi53ZWFwb25Db2xvciwgZmFsc2UpO1xuICAgICAgICB0aGlzLmZpcmVCb3NzT3JiKGIueCArIDQ4LCBiLnkgKyAyMCwgYi5kZWYud2VhcG9uQ29sb3IsIGZhbHNlKTtcbiAgICAgICAgaWYgKGIuZW5yYWdlZCkge1xuICAgICAgICAgIHRoaXMuZmlyZUJvc3NPcmIoYi54LCBiLnkgKyAyNiwgMHhmZmUwNjYsIGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYi5hY3RpdmVQYXR0ZXJuID0gYi51c2VTZWNvbmRhcnlOZXh0ID8gYi5kZWYuc2Vjb25kYXJ5UGF0dGVybiA6IGIuZGVmLnByaW1hcnlQYXR0ZXJuO1xuICAgICAgICBiLnVzZVNlY29uZGFyeU5leHQgPSAhYi51c2VTZWNvbmRhcnlOZXh0O1xuICAgICAgICBiLnN0YXRlID0gJ3RlbGVncmFwaCc7XG4gICAgICAgIGIuc3RhdGVUaW1lciA9IHRoaXMuaGFyZGNvcmUgPyAwLjU2IDogMC43NDtcbiAgICAgICAgYi5kYXNoVGFyZ2V0WCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucGxheWVyWCwgNzUsIFdPUkxEX1dJRFRIIC0gNzUpO1xuICAgICAgICBiLmRhc2hUYXJnZXRZID0gYi50YXJnZXRZICsgKHRoaXMuaGFyZGNvcmUgPyAxNjAgOiAxMzUpO1xuICAgICAgICBiLmRhc2hCdXJzdERvbmUgPSBmYWxzZTtcbiAgICAgICAgYi5sYXNlclN3ZWVwT2Zmc2V0ID0gMDtcbiAgICAgICAgYXVkaW8ucGxheSgnc2Z4X2Jvc3NfbGFzZXInLCAwLjM1KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGIuc3RhdGUgPT09ICd0ZWxlZ3JhcGgnKSB7XG4gICAgICBiLnkgPSBiLnRhcmdldFkgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRTZWMgKiAyOCkgKiAzO1xuICAgICAgY29uc3QgcHVsc2UgPSAwLjM4ICsgMC40OCAqIE1hdGguYWJzKE1hdGguc2luKHRoaXMuZWxhcHNlZFNlYyAqIDIwKSk7XG5cbiAgICAgIGlmIChiLmFjdGl2ZVBhdHRlcm4gPT09ICdsYXNlcicpIHtcbiAgICAgICAgYi5meEdmeC5saW5lU3R5bGUoNiwgYi5kZWYud2VhcG9uQ29sb3IsIHB1bHNlKTtcbiAgICAgICAgYi5meEdmeC5saW5lQmV0d2VlbihiLnggLSA1MCwgYi55ICsgMjQsIGIueCAtIDUwLCB0aGlzLmNhbWVyYVkgKyB2aWV3SCArIDQwKTtcbiAgICAgICAgYi5meEdmeC5saW5lQmV0d2VlbihiLnggKyA1MCwgYi55ICsgMjQsIGIueCArIDUwLCB0aGlzLmNhbWVyYVkgKyB2aWV3SCArIDQwKTtcbiAgICAgIH0gZWxzZSBpZiAoYi5hY3RpdmVQYXR0ZXJuID09PSAnZGFzaCcpIHtcbiAgICAgICAgYi5meEdmeC5saW5lU3R5bGUoNSwgMHhmZmQxNjYsIHB1bHNlKTtcbiAgICAgICAgYi5meEdmeC5saW5lQmV0d2VlbihiLngsIGIueSwgYi5kYXNoVGFyZ2V0WCwgYi5kYXNoVGFyZ2V0WSk7XG4gICAgICAgIGIuZnhHZnguc3Ryb2tlQ2lyY2xlKGIuZGFzaFRhcmdldFgsIGIuZGFzaFRhcmdldFksIDM0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGIuZnhHZngubGluZVN0eWxlKDUsIGIuZGVmLndlYXBvbkNvbG9yLCBwdWxzZSk7XG4gICAgICAgIGIuZnhHZnguc3Ryb2tlQ2lyY2xlKGIueCwgYi55LCA3MiArIHB1bHNlICogMTQpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYi5zdGF0ZSA9ICdhdHRhY2snO1xuICAgICAgICBiLnN0YXRlVGltZXIgPSBiLmFjdGl2ZVBhdHRlcm4gPT09ICdsYXNlcicgfHwgYi5hY3RpdmVQYXR0ZXJuID09PSAnZGFzaCcgPyAwLjkyIDogMC40MjtcbiAgICAgICAgdGhpcy5leGVjdXRlQm9zc0luc3RhbnRBdHRhY2soYik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChiLnN0YXRlID09PSAnYXR0YWNrJykge1xuICAgICAgaWYgKGIuYWN0aXZlUGF0dGVybiA9PT0gJ2xhc2VyJykge1xuICAgICAgICAvLyBTd2VlcCBib3NzIHNtb290aGx5IHRvd2FyZCBwbGF5ZXIgZHVyaW5nIGxhc2VyIHNvIHRoZXJlIGFyZSBubyBzdGF0aWMgc2FmZSB6b25lc1xuICAgICAgICBjb25zdCBzd2VlcFNwZCA9ICh0aGlzLmhhcmRjb3JlID8gMTE1IDogNzUpICogc2xvd1NjYWxlICogcmFnZVJhdGU7XG4gICAgICAgIGIueCArPSBNYXRoLnNpZ24odGhpcy5wbGF5ZXJYIC0gYi54KSAqIHN3ZWVwU3BkICogZHQ7XG4gICAgICAgIGIueCA9IFBoYXNlci5NYXRoLkNsYW1wKGIueCwgODYsIFdPUkxEX1dJRFRIIC0gODYpO1xuXG4gICAgICAgIGNvbnN0IGJlYW1Ub3AgPSBiLnkgKyAyNDtcbiAgICAgICAgY29uc3QgYmVhbUJvdCA9IHRoaXMuY2FtZXJhWSArIHZpZXdIICsgNDA7XG4gICAgICAgIGNvbnN0IGxlZnRYID0gYi54IC0gNTA7XG4gICAgICAgIGNvbnN0IHJpZ2h0WCA9IGIueCArIDUwO1xuXG4gICAgICAgIGIuZnhHZnguZmlsbFN0eWxlKGIuZGVmLndlYXBvbkNvbG9yLCAwLjQ2KTtcbiAgICAgICAgYi5meEdmeC5maWxsUmVjdChsZWZ0WCAtIDE4LCBiZWFtVG9wLCAzNiwgYmVhbUJvdCAtIGJlYW1Ub3ApO1xuICAgICAgICBiLmZ4R2Z4LmZpbGxSZWN0KHJpZ2h0WCAtIDE4LCBiZWFtVG9wLCAzNiwgYmVhbUJvdCAtIGJlYW1Ub3ApO1xuICAgICAgICBiLmZ4R2Z4LmZpbGxTdHlsZSgweGZmZjViOCwgMC45Nik7XG4gICAgICAgIGIuZnhHZnguZmlsbFJlY3QobGVmdFggLSA3LCBiZWFtVG9wLCAxNCwgYmVhbUJvdCAtIGJlYW1Ub3ApO1xuICAgICAgICBiLmZ4R2Z4LmZpbGxSZWN0KHJpZ2h0WCAtIDcsIGJlYW1Ub3AsIDE0LCBiZWFtQm90IC0gYmVhbVRvcCk7XG5cbiAgICAgICAgaWYgKHRoaXMuaW52dWxuVGltZXIgPD0gMCAmJiB0aGlzLnBsYXllclkgPiBiZWFtVG9wKSB7XG4gICAgICAgICAgaWYgKE1hdGguYWJzKHRoaXMucGxheWVyWCAtIGxlZnRYKSA8IDI2IHx8IE1hdGguYWJzKHRoaXMucGxheWVyWCAtIHJpZ2h0WCkgPCAyNikge1xuICAgICAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYi5hY3RpdmVQYXR0ZXJuID09PSAnZGFzaCcpIHtcbiAgICAgICAgYi54ID0gUGhhc2VyLk1hdGguTGluZWFyKGIueCwgYi5kYXNoVGFyZ2V0WCwgTWF0aC5taW4oMSwgZHQgKiAxMCAqIHNsb3dTY2FsZSkpO1xuICAgICAgICBiLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYi55LCBiLmRhc2hUYXJnZXRZLCBNYXRoLm1pbigxLCBkdCAqIDEwICogc2xvd1NjYWxlKSk7XG4gICAgICAgIGlmICghYi5kYXNoQnVyc3REb25lICYmIE1hdGguaHlwb3QoYi54IC0gYi5kYXNoVGFyZ2V0WCwgYi55IC0gYi5kYXNoVGFyZ2V0WSkgPCAyNikge1xuICAgICAgICAgIGIuZGFzaEJ1cnN0RG9uZSA9IHRydWU7XG4gICAgICAgICAgY29uc3QgYnVyc3RDb3VudCA9IHRoaXMuaGFyZGNvcmUgPyA2IDogNDtcbiAgICAgICAgICBmb3IgKGxldCBrID0gMDsgayA8IGJ1cnN0Q291bnQ7IGsrKykge1xuICAgICAgICAgICAgY29uc3QgYW5nID0gKE1hdGguUEkgKiAyICogaykgLyBidXJzdENvdW50O1xuICAgICAgICAgICAgdGhpcy5zcGF3bkJvc3NQcm9qKGIueCwgYi55LCBNYXRoLmNvcyhhbmcpICogMjM1LCBNYXRoLnNpbihhbmcpICogMjM1LCBiLmRlZi53ZWFwb25Db2xvciwgZmFsc2UsICdmeF9vcmInLCAxMSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChiLnN0YXRlVGltZXIgPD0gMCkge1xuICAgICAgICBiLnN0YXRlID0gJ3BhdHJvbCc7XG4gICAgICAgIGIuc3RhdGVUaW1lciA9IHRoaXMuaGFyZGNvcmUgPyAxLjA1IDogMS40NTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBiLnNwcml0ZS5zZXRQb3NpdGlvbihiLngsIGIueSk7XG5cbiAgICAvLyBTdG9tcCBvbiB0b3AgYnV0dG9uIHZzIGJvZHkgaGl0XG4gICAgY29uc3QgZHggPSB0aGlzLnBsYXllclggLSBiLng7XG4gICAgY29uc3QgZHkgPSB0aGlzLnBsYXllclkgLSAyNiAtIGIueTtcbiAgICBpZiAoTWF0aC5hYnMoZHgpIDwgNzYgJiYgTWF0aC5hYnMoZHkpIDwgNjQpIHtcbiAgICAgIGlmICh0aGlzLnBsYXllclZ5ID4gMCAmJiB0aGlzLnBsYXllclkgPCBiLnkgKyA4ICYmIGIuc3RvbXBDb29sZG93biA8PSAwKSB7XG4gICAgICAgIGIuc3RvbXBDb29sZG93biA9IDAuMzU7XG4gICAgICAgIHRoaXMucGxheWVyVnkgPSBCT1NTX1NUT01QX1ZFTE9DSVRZICogKDEgKyAodGhpcy5nZXRBZ2VudFBlcmtzKCkuanVtcE11bHQgPz8gMCkpO1xuICAgICAgICB0aGlzLnRyaWdnZXJTcXVhc2goMS4zNSwgMC43KTtcbiAgICAgICAgdGhpcy5kYW1hZ2VCb3NzKDUsIHRydWUpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmludnVsblRpbWVyIDw9IDAgJiYgYi5zdG9tcENvb2xkb3duIDw9IDAgJiYgdGhpcy5wbGF5ZXJZID49IGIueSArIDgpIHtcbiAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV4ZWN1dGVCb3NzSW5zdGFudEF0dGFjayhiOiBCb3NzU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBzcGRNdWx0ID0gKHRoaXMuaGFyZGNvcmUgPyAxLjMyIDogMS4wOCkgKiAoYi5lbnJhZ2VkID8gMS4xNSA6IDEpO1xuICAgIHN3aXRjaCAoYi5hY3RpdmVQYXR0ZXJuKSB7XG4gICAgICBjYXNlICdzcHJlYWQnOiB7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gdGhpcy5oYXJkY29yZSA/IDkgOiA3O1xuICAgICAgICBmb3IgKGxldCBrID0gMDsgayA8IGNvdW50OyBrKyspIHtcbiAgICAgICAgICBjb25zdCBhbmcgPSBNYXRoLlBJICogMC4xNiArIChNYXRoLlBJICogMC42OCAqIGspIC8gKGNvdW50IC0gMSk7XG4gICAgICAgICAgdGhpcy5zcGF3bkJvc3NQcm9qKGIueCwgYi55ICsgMjQsIE1hdGguY29zKGFuZykgKiAyNzUgKiBzcGRNdWx0LCBNYXRoLnNpbihhbmcpICogMjc1ICogc3BkTXVsdCwgYi5kZWYud2VhcG9uQ29sb3IsIGZhbHNlLCAnZnhfb3JiJywgMTIpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudHJpZ2dlclNoYWtlKDAuMiwgNCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnaG9taW5nJzoge1xuICAgICAgICBjb25zdCBoQ291bnQgPSB0aGlzLmhhcmRjb3JlID8gNCA6IDM7XG4gICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgaENvdW50OyBrKyspIHtcbiAgICAgICAgICBjb25zdCBvZmYgPSAoayAtIChoQ291bnQgLSAxKSAvIDIpICogMzg7XG4gICAgICAgICAgdGhpcy5zcGF3bkJvc3NQcm9qKGIueCArIG9mZiwgYi55ICsgMTgsIG9mZiAqIDIuNCwgMTU1ICogc3BkTXVsdCwgYi5kZWYud2VhcG9uQ29sb3IsIHRydWUsICdmeF9vcmInLCAxMyk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdtaW5pb25zJzoge1xuICAgICAgICBjb25zdCBjYXAgPSB0aGlzLmhhcmRjb3JlID8gNiA6IDU7XG4gICAgICAgIGlmICh0aGlzLmVuZW1pZXMubGVuZ3RoIDwgY2FwKSB7XG4gICAgICAgICAgdGhpcy5zcGF3bkVuZW15KFBoYXNlci5NYXRoLkNsYW1wKGIueCAtIDg1LCA1NSwgV09STERfV0lEVEggLSA1NSksIGIueSArIDgwLCAnZHJvbmUnKTtcbiAgICAgICAgICB0aGlzLnNwYXduRW5lbXkoUGhhc2VyLk1hdGguQ2xhbXAoYi54ICsgODUsIDU1LCBXT1JMRF9XSURUSCAtIDU1KSwgYi55ICsgODAsICdjbG91ZCcpO1xuICAgICAgICAgIGlmICh0aGlzLmhhcmRjb3JlIHx8IGIuZW5yYWdlZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkVuZW15KFdPUkxEX1dJRFRIIC8gMiwgYi55ICsgMTA1LCAnZHJvbmUnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzaGllbGQnOiB7XG4gICAgICAgIGIuc2hpZWxkT3JicyA9IHRoaXMuaGFyZGNvcmUgPyA2IDogNDtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGIueCwgYi55LCAweDcwZjhmZiwgMTIsICdmeF9zdGFyJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbWV0ZW9yJzoge1xuICAgICAgICBjb25zdCBtZXRlb3JzID0gdGhpcy5oYXJkY29yZSA/IDggOiA2O1xuICAgICAgICBmb3IgKGxldCBtID0gMDsgbSA8IG1ldGVvcnM7IG0rKykge1xuICAgICAgICAgIGNvbnN0IG14ID0gUGhhc2VyLk1hdGguQmV0d2Vlbig0OCwgV09STERfV0lEVEggLSA0OCk7XG4gICAgICAgICAgdGhpcy5zcGF3bkJvc3NQcm9qKG14LCB0aGlzLmNhbWVyYVkgLSAzMCAtIG0gKiA0MiwgMCwgKDMyNSArIG0gKiAyMikgKiBzcGRNdWx0LCAweGZmN2IwMCwgZmFsc2UsICdmeF9tZXRlb3InLCAxNSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy50cmlnZ2VyU2hha2UoMC4yNSwgNSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnc2hvY2t3YXZlJzoge1xuICAgICAgICBjb25zdCByaW5ncyA9IHRoaXMuaGFyZGNvcmUgPyAzIDogMjtcbiAgICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCByaW5nczsgcisrKSB7XG4gICAgICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKHIgKiAyNDAsICgpID0+IHtcbiAgICAgICAgICAgIGlmICghdGhpcy5kZXN0cm95ZWQgJiYgdGhpcy5ib3NzKSB7XG4gICAgICAgICAgICAgIHRoaXMuYm9zc1Nob2Nrd2F2ZXMucHVzaCh7XG4gICAgICAgICAgICAgICAgeDogdGhpcy5ib3NzLngsXG4gICAgICAgICAgICAgICAgeTogdGhpcy5ib3NzLnksXG4gICAgICAgICAgICAgICAgcmFkaXVzOiAzNCxcbiAgICAgICAgICAgICAgICBtYXhSYWRpdXM6IDM2MCxcbiAgICAgICAgICAgICAgICBzcGVlZDogMjgwICogc3BkTXVsdCxcbiAgICAgICAgICAgICAgICBjb2xvcjogYi5kZWYud2VhcG9uQ29sb3IsXG4gICAgICAgICAgICAgICAgaGl0UGxheWVyOiBmYWxzZSxcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy50cmlnZ2VyU2hha2UoMC4yNCwgNik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbGFzZXInOlxuICAgICAgY2FzZSAnZGFzaCc6XG4gICAgICAgIHRoaXMudHJpZ2dlclNoYWtlKDAuMjIsIDUpO1xuICAgICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpcmVCb3NzT3JiKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBob21pbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIodGhpcy5wbGF5ZXJZIC0gMzAgLSB5LCB0aGlzLnBsYXllclggLSB4KTtcbiAgICBjb25zdCBzcGVlZCA9IHRoaXMuaGFyZGNvcmUgPyAzNzUgOiAzMDU7XG4gICAgdGhpcy5zcGF3bkJvc3NQcm9qKHgsIHksIE1hdGguY29zKGFuZ2xlKSAqIHNwZWVkLCBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCwgY29sb3IsIGhvbWluZywgJ2Z4X29yYicsIDEyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Cb3NzUHJvaihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHZ4OiBudW1iZXIsXG4gICAgdnk6IG51bWJlcixcbiAgICB0aW50OiBudW1iZXIsXG4gICAgaG9taW5nOiBib29sZWFuLFxuICAgIHRleHR1cmU6IHN0cmluZyxcbiAgICByYWRpdXM6IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgdGV4ID0gdGhpcy50ZXh0dXJlcy5leGlzdHModGV4dHVyZSkgPyB0ZXh0dXJlIDogJ2Z4X29yYic7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgdGV4KS5zZXRTY2FsZSgwLjc4KS5zZXRUaW50KHRpbnQpLnNldERlcHRoKDE3KTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChzcHJpdGUpO1xuICAgIHRoaXMuYm9zc1Byb2plY3RpbGVzLnB1c2goeyBzcHJpdGUsIHgsIHksIHZ4LCB2eSwgaG9taW5nLCBsaWZlOiA0LjAsIHJhZGl1cyB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZGFtYWdlQm9zcyhhbW91bnQ6IG51bWJlciwgaXNTdG9tcDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGIgPSB0aGlzLmJvc3M7XG4gICAgaWYgKCFiKSByZXR1cm47XG4gICAgYi5ocCA9IE1hdGgubWF4KDAsIGIuaHAgLSBhbW91bnQpO1xuICAgIGIuaHVydEZsYXNoID0gMC4xMjtcbiAgICBiLnNwcml0ZS5zZXRUaW50KDB4ZmZmZmZmKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgIHRoaXMudXBkYXRlQm9zc0hwQmFyKCk7XG5cbiAgICBhdWRpby5wbGF5KCdzZnhfYm9zc19oaXQnLCBpc1N0b21wID8gMC42IDogMC40KTtcbiAgICBpZiAoaXNTdG9tcCkge1xuICAgICAgdGhpcy50cmlnZ2VyU2hha2UoMC4yNiwgOSk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoYi54LCBiLnkgLSA0NSwgMHhmZmUwNjYsIDE2LCAnZnhfc3RhcicpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChiLngsIGIueSAtIDY4LCBgXHUwNDExXHUwNDIzXHUwNDFDISAtJHthbW91bnR9YCwgJyNmZmRmNGQnKTtcbiAgICB9XG5cbiAgICBpZiAoYi5ocCA8PSAwKSB7XG4gICAgICB0aGlzLmRlZmVhdEJvc3MoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJvc3NIcEJhcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYm9zcyB8fCAhdGhpcy5ib3NzSHBGaWxsIHx8ICF0aGlzLmJvc3NIcEZpbGwuYWN0aXZlKSByZXR1cm47XG4gICAgY29uc3QgcmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmJvc3MuaHAgLyB0aGlzLmJvc3MubWF4SHAsIDAsIDEpO1xuICAgIHRoaXMuYm9zc0hwRmlsbC53aWR0aCA9IE1hdGgubWF4KDAsIDI0MiAqIHJhdGlvKTtcbiAgfVxuXG4gIHByaXZhdGUgZGVmZWF0Qm9zcygpOiB2b2lkIHtcbiAgICBjb25zdCBiID0gdGhpcy5ib3NzO1xuICAgIGlmICghYikgcmV0dXJuO1xuXG4gICAgY29uc3QgYnggPSBiLng7XG4gICAgY29uc3QgYnkgPSBiLnk7XG4gICAgY29uc3QgZGVmID0gYi5kZWY7XG5cbiAgICBiLmZ4R2Z4LmRlc3Ryb3koKTtcbiAgICBiLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgdGhpcy5ib3NzID0gbnVsbDtcbiAgICB0aGlzLmJvc3NTaG9ja3dhdmVzID0gW107XG4gICAgdGhpcy5ib3NzSHVkQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgZm9yIChjb25zdCBicCBvZiB0aGlzLmJvc3NQcm9qZWN0aWxlcykgYnAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLmJvc3NQcm9qZWN0aWxlcyA9IFtdO1xuXG4gICAgdGhpcy50cmlnZ2VyU2hha2UoMC41LCAxMik7XG4gICAgYXVkaW8ucGxheSgnc2Z4X2J1eScsIDAuNjUpO1xuICAgIHRoaXMuc3Bhd25CdXJzdChieCwgYnksIDB4ZmZlMDY2LCAyOCwgJ2Z4X3N0YXInKTtcbiAgICB0aGlzLnNwYXduQnVyc3QoYngsIGJ5LCAweGZmN2FhMiwgMjAsICdmeF9wdWZmJyk7XG5cbiAgICBjb25zdCBnYWluZWRDb2lucyA9IHRoaXMuYXdhcmRDb2lucyhkZWYucmV3YXJkQ29pbnMpO1xuICAgIHRoaXMuYXdhcmRYcChkZWYucmV3YXJkWHApO1xuICAgIGluY3JlbWVudEJvc3Nlc0RlZmVhdGVkKCk7XG5cbiAgICBpZiAoIXRoaXMuaGFyZGNvcmUpIHtcbiAgICAgIHRoaXMubGl2ZXMgPSBNYXRoLm1pbih0aGlzLm1heExpdmVzLCB0aGlzLmxpdmVzICsgMSk7XG4gICAgICB0aGlzLnVwZGF0ZUxpdmVzSHVkKCk7XG4gICAgfVxuXG4gICAgY29uc3QganVtcEJvbnVzID0gMSArICh0aGlzLmdldEFnZW50UGVya3MoKS5qdW1wTXVsdCA/PyAwKTtcbiAgICB0aGlzLnBsYXllclZ5ID0gU1BSSU5HX1ZFTE9DSVRZICogMS4xNSAqIGp1bXBCb251cztcbiAgICB0aGlzLmludnVsblRpbWVyID0gMi4wO1xuICAgIHRoaXMuc3BpblRpbWVyID0gMC43O1xuXG4gICAgdGhpcy5ib3NzRW5jb3VudGVySW5kZXggKz0gMTtcbiAgICB0aGlzLm5leHRCb3NzQWx0aXR1ZGUgKz0gQk9TU19JTlRFUlZBTF9NRVRFUlM7XG4gICAgdGhpcy5zaG93QmFubmVyKGBcdTA0MTFcdTA0MUVcdTA0MjFcdTA0MjEgIyR7ZGVmLmluZGV4fSBcdTA0MUZcdTA0MUVcdTA0MTJcdTA0MTVcdTA0MjBcdTA0MTZcdTA0MTVcdTA0MUQhXFxuKyR7Z2FpbmVkQ29pbnN9IFx1RDgzRVx1REQ1NSBcdTIwMjIgKyR7ZGVmLnJld2FyZFhwfSBYUGApO1xuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VQbGF5ZXIoKTogdm9pZCB7XG4gICAgLy8gRW5lcmd5IHNoaWVsZCBhYnNvcmJzIGhpdCFcbiAgICBpZiAodGhpcy5zaGllbGRSZWFkeSkge1xuICAgICAgdGhpcy5zaGllbGRSZWFkeSA9IGZhbHNlO1xuICAgICAgdGhpcy5zaGllbGRUaW1lciA9IDA7XG4gICAgICB0aGlzLmludnVsblRpbWVyID0gdGhpcy5oYXJkY29yZSA/IDAuNyA6IDEuMDtcbiAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9zcHJpbmcnLCAwLjQ1LCAyNTApO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZIC0gMzQsIDB4NzBmOGZmLCAxNCwgJ2Z4X3N0YXInKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclkgLSA2MiwgJ1x1RDgzRFx1REVFMVx1RkUwRiBcdTA0MTFcdTA0MUJcdTA0MUVcdTA0MUEhJywgJyM3MGY4ZmYnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmxpdmVzIC09IDE7XG4gICAgdGhpcy5pbnZ1bG5UaW1lciA9IHRoaXMuaGFyZGNvcmUgPyAwLjcgOiAxLjE7XG4gICAgdGhpcy51cGRhdGVMaXZlc0h1ZCgpO1xuICAgIGF1ZGlvLnBsYXkoJ3NmeF9oaXQnLCAwLjU1LCAtMjAwKTtcbiAgICB0aGlzLnRyaWdnZXJTaGFrZSgwLjI2LCA4KTtcbiAgICB0aGlzLnNwYXduQnVyc3QodGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclkgLSAzMCwgMHhmZjU0NzAsIDEyLCAnZnhfcHVmZicpO1xuXG4gICAgaWYgKHRoaXMubGl2ZXMgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wbGF5ZXJWeSA9IE1hdGgubWluKHRoaXMucGxheWVyVnksIEpVTVBfVkVMT0NJVFkgKiAwLjY1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxpdmVzSHVkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5odWRMaXZlc1RleHQgfHwgIXRoaXMuaHVkTGl2ZXNUZXh0LmFjdGl2ZSkgcmV0dXJuO1xuICAgIGNvbnN0IGZ1bGwgPSBNYXRoLm1heCgwLCB0aGlzLmxpdmVzKTtcbiAgICBjb25zdCBlbXB0eSA9IE1hdGgubWF4KDAsIHRoaXMubWF4TGl2ZXMgLSBmdWxsKTtcbiAgICB0aGlzLmh1ZExpdmVzVGV4dC5zZXRUZXh0KCdcdTI3NjRcdUZFMEYnLnJlcGVhdChmdWxsKSArICdcdUQ4M0VcdUREMEQnLnJlcGVhdChlbXB0eSkpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gQ0FNRVJBLCBHRU5FUkFUSU9OICYgNDAgRkxPT1JTID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFBbmRHZW5lcmF0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5nZXRMb2dpY2FsVmlld0hlaWdodCgpO1xuICAgIGNvbnN0IGRlc2lyZWRDYW1ZID0gdGhpcy5wbGF5ZXJZIC0gdmlld0ggKiAwLjQ0O1xuICAgIGlmIChkZXNpcmVkQ2FtWSA8IHRoaXMuY2FtZXJhWSkge1xuICAgICAgaWYgKHRoaXMuYm9zcykge1xuICAgICAgICBjb25zdCBjYXBZID0gdGhpcy5ib3NzLnRhcmdldFkgLSAxNTU7XG4gICAgICAgIHRoaXMuY2FtZXJhWSA9IE1hdGgubWF4KGNhcFksIGRlc2lyZWRDYW1ZKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY2FtZXJhWSA9IGRlc2lyZWRDYW1ZO1xuICAgICAgfVxuICAgIH1cblxuICAgIHdoaWxlICh0aGlzLmhpZ2hlc3RTcGF3bmVkWSA+IHRoaXMuY2FtZXJhWSAtIDMyMCkge1xuICAgICAgdGhpcy5zcGF3bk5leHRQbGF0Zm9ybVJvdygpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25OZXh0UGxhdGZvcm1Sb3coKTogdm9pZCB7XG4gICAgY29uc3Qgcm93QWx0aXR1ZGUgPSBNYXRoLm1heCgwLCBNYXRoLmZsb29yKCh0aGlzLnN0YXJ0WSAtIHRoaXMuaGlnaGVzdFNwYXduZWRZKSAvIFBJWEVMU19QRVJfTUVURVIpKTtcbiAgICBjb25zdCBkaWZmaWN1bHR5ID0gUGhhc2VyLk1hdGguQ2xhbXAocm93QWx0aXR1ZGUgLyA5NTAwICsgKHRoaXMuY3VycmVudEZsb29yLmZsb29yIC0gMSkgLyAyNiwgMCwgMSk7XG5cbiAgICBjb25zdCBtaW5HYXAgPSBNYXRoLmZsb29yKDc2ICsgZGlmZmljdWx0eSAqIDI2ICsgKHRoaXMuaGFyZGNvcmUgPyAxMiA6IDApKTtcbiAgICBjb25zdCBtYXhHYXAgPSBNYXRoLm1pbigxNzYsIE1hdGguZmxvb3IoMTE4ICsgZGlmZmljdWx0eSAqIDQ2ICsgKHRoaXMuaGFyZGNvcmUgPyAxOCA6IDApKSk7XG4gICAgY29uc3QgZ2FwID0gUGhhc2VyLk1hdGguQmV0d2VlbihtaW5HYXAsIE1hdGgubWF4KG1pbkdhcCArIDgsIG1heEdhcCkpO1xuICAgIGNvbnN0IHkgPSB0aGlzLmhpZ2hlc3RTcGF3bmVkWSAtIGdhcDtcbiAgICB0aGlzLmhpZ2hlc3RTcGF3bmVkWSA9IHk7XG5cbiAgICBjb25zdCB4ID0gUGhhc2VyLk1hdGguQmV0d2Vlbig2NCwgV09STERfV0lEVEggLSA2NCk7XG5cbiAgICBpZiAoXG4gICAgICAhdGhpcy5ib3NzICYmXG4gICAgICByb3dBbHRpdHVkZSA+PSA5MDAgJiZcbiAgICAgIHJvd0FsdGl0dWRlIC0gdGhpcy5sYXN0U2hvcFNwYXduQWx0aXR1ZGUgPj0gMTMwMCAmJlxuICAgICAgTWF0aC5hYnMocm93QWx0aXR1ZGUgLSB0aGlzLm5leHRCb3NzQWx0aXR1ZGUpID4gMjIwXG4gICAgKSB7XG4gICAgICB0aGlzLmxhc3RTaG9wU3Bhd25BbHRpdHVkZSA9IHJvd0FsdGl0dWRlO1xuICAgICAgdGhpcy5zcGF3blBsYXRmb3JtKFdPUkxEX1dJRFRIIC8gMiwgeSwgJ3Nob3AnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICBsZXQga2luZDogUGxhdGZvcm1LaW5kID0gJ25vcm1hbCc7XG4gICAgY29uc3Qgc3ByaW5nQ2hhbmNlID0gdGhpcy5oYXJkY29yZSA/IDAuMDM1IDogMC4wNjtcbiAgICBjb25zdCBtb3ZpbmdUaHJlc2hvbGQgPSBzcHJpbmdDaGFuY2UgKyAwLjIgKyBkaWZmaWN1bHR5ICogMC4yOCArICh0aGlzLmhhcmRjb3JlID8gMC4xMiA6IDApO1xuICAgIGNvbnN0IGJyZWFrYWJsZVRocmVzaG9sZCA9IG1vdmluZ1RocmVzaG9sZCArIDAuMTggKyBkaWZmaWN1bHR5ICogMC4yMiArICh0aGlzLmhhcmRjb3JlID8gMC4xMiA6IDApO1xuXG4gICAgaWYgKHJvbGwgPCBzcHJpbmdDaGFuY2UpIHtcbiAgICAgIGtpbmQgPSAnc3ByaW5nJztcbiAgICB9IGVsc2UgaWYgKHJvbGwgPCBtb3ZpbmdUaHJlc2hvbGQpIHtcbiAgICAgIGtpbmQgPSAnbW92aW5nJztcbiAgICB9IGVsc2UgaWYgKHJvbGwgPCBicmVha2FibGVUaHJlc2hvbGQpIHtcbiAgICAgIGtpbmQgPSAnYnJlYWthYmxlJztcbiAgICB9XG5cbiAgICB0aGlzLnNwYXduUGxhdGZvcm0oeCwgeSwga2luZCk7XG5cbiAgICAvLyBGZXdlciBiYWNrdXAgc2FmZXR5IHBsYXRmb3JtcyBvbiBicmVha2FibGVzICgwJSBpbiBIYXJkY29yZSEpXG4gICAgaWYgKGtpbmQgPT09ICdicmVha2FibGUnKSB7XG4gICAgICBjb25zdCBiYWNrdXBDaGFuY2UgPSB0aGlzLmhhcmRjb3JlID8gMCA6IE1hdGgubWF4KDAuMTgsIDAuNTIgLSBkaWZmaWN1bHR5ICogMC4zNik7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IGJhY2t1cENoYW5jZSkge1xuICAgICAgICBjb25zdCBiYWNrdXBYID1cbiAgICAgICAgICB4IDwgV09STERfV0lEVEggLyAyXG4gICAgICAgICAgICA/IFBoYXNlci5NYXRoLkJldHdlZW4oV09STERfV0lEVEggLyAyICsgNDUsIFdPUkxEX1dJRFRIIC0gNjQpXG4gICAgICAgICAgICA6IFBoYXNlci5NYXRoLkJldHdlZW4oNjQsIFdPUkxEX1dJRFRIIC8gMiAtIDQ1KTtcbiAgICAgICAgdGhpcy5zcGF3blBsYXRmb3JtKGJhY2t1cFgsIHkgLSBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xNCwgMTgpLCAnbm9ybWFsJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTXVjaCB0aWdodGVyIGNhcnJvdCBzcGF3biByYXRlXG4gICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjIyKSB7XG4gICAgICBjb25zdCBjb3VudCA9IE1hdGgucmFuZG9tKCkgPCAwLjE1ID8gMyA6IDE7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IGNvdW50OyBjKyspIHtcbiAgICAgICAgY29uc3QgY3ggPSBQaGFzZXIuTWF0aC5DbGFtcCh4ICsgKGMgLSAoY291bnQgLSAxKSAvIDIpICogMzQsIDQyLCBXT1JMRF9XSURUSCAtIDQyKTtcbiAgICAgICAgY29uc3QgY3kgPSB5IC0gNDIgLSAoY291bnQgPT09IDMgJiYgYyA9PT0gMSA/IDE2IDogMCk7XG4gICAgICAgIHRoaXMuc3Bhd25Db2luKGN4LCBjeSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRGVuc2VyLCBtb3JlIGFnZ3Jlc3NpdmUgZW5lbXkgc3Bhd25zIChpbmNsdWRpbmcgZHVhbCBoYXphcmRzIG9uIGhpZ2hlciBmbG9vcnMpXG4gICAgY29uc3QgZW5lbXlDaGFuY2UgPSAoMC4xNyArIGRpZmZpY3VsdHkgKiAwLjE5KSAqICh0aGlzLmhhcmRjb3JlID8gMS41NSA6IDEpO1xuICAgIGlmICghdGhpcy5ib3NzICYmIHJvd0FsdGl0dWRlID4gNjAgJiYgTWF0aC5yYW5kb20oKSA8IGVuZW15Q2hhbmNlKSB7XG4gICAgICBjb25zdCBleCA9IFBoYXNlci5NYXRoLkJldHdlZW4oNjUsIFdPUkxEX1dJRFRIIC0gNjUpO1xuICAgICAgY29uc3QgZXkgPSB5IC0gNTU7XG4gICAgICBjb25zdCBlS2luZCA9IE1hdGgucmFuZG9tKCkgPCAwLjU4ID8gJ2Ryb25lJyA6ICdjbG91ZCc7XG4gICAgICB0aGlzLnNwYXduRW5lbXkoZXgsIGV5LCBlS2luZCk7XG5cbiAgICAgIGNvbnN0IG11bHRpRmxvb3IgPSB0aGlzLmhhcmRjb3JlID8gMiA6IDQ7XG4gICAgICBpZiAodGhpcy5jdXJyZW50Rmxvb3IuZmxvb3IgPj0gbXVsdGlGbG9vciAmJiBNYXRoLnJhbmRvbSgpIDwgKHRoaXMuaGFyZGNvcmUgPyAwLjQ1IDogMC4zMikpIHtcbiAgICAgICAgY29uc3QgZXgyID0gZXggPCBXT1JMRF9XSURUSCAvIDIgPyBQaGFzZXIuTWF0aC5CZXR3ZWVuKFdPUkxEX1dJRFRIIC8gMiArIDQwLCBXT1JMRF9XSURUSCAtIDYwKSA6IFBoYXNlci5NYXRoLkJldHdlZW4oNjAsIFdPUkxEX1dJRFRIIC8gMiAtIDQwKTtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KGV4MiwgZXkgLSAyOCwgZUtpbmQgPT09ICdkcm9uZScgPyAnY2xvdWQnIDogJ2Ryb25lJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blBsYXRmb3JtKHg6IG51bWJlciwgeTogbnVtYmVyLCBraW5kOiBQbGF0Zm9ybUtpbmQpOiB2b2lkIHtcbiAgICBjb25zdCBkaWZmaWN1bHR5ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5hbHRpdHVkZU1ldGVycyAvIDk1MDAgKyAodGhpcy5jdXJyZW50Rmxvb3IuZmxvb3IgLSAxKSAvIDI2LCAwLCAxKTtcbiAgICBjb25zdCB3aWR0aFNocmluayA9IGtpbmQgPT09ICdzaG9wJyA/IDEgOiBQaGFzZXIuTWF0aC5DbGFtcCgxIC0gZGlmZmljdWx0eSAqIDAuMiAtICh0aGlzLmhhcmRjb3JlID8gMC4wOCA6IDApLCAwLjcyLCAxKTtcblxuICAgIGxldCBrZXkgPSB0aGlzLmN1cnJlbnRCaW9tZSA9PT0gJ21lYWRvdycgPyAncGxhdF9ncmFzcycgOiAncGxhdF9jbG91ZCc7XG4gICAgbGV0IHNjYWxlID0gMC4yOCAqIHdpZHRoU2hyaW5rO1xuICAgIGxldCB3aWR0aCA9IE1hdGgucm91bmQoMTA0ICogd2lkdGhTaHJpbmspO1xuXG4gICAgaWYgKGtpbmQgPT09ICdicmVha2FibGUnKSB7XG4gICAgICBrZXkgPSAncGxhdF9icmVha2FibGUnO1xuICAgICAgc2NhbGUgPSAwLjI3ICogd2lkdGhTaHJpbms7XG4gICAgICB3aWR0aCA9IE1hdGgucm91bmQoMTAwICogd2lkdGhTaHJpbmspO1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ3Nob3AnKSB7XG4gICAgICBrZXkgPSAncGxhdF9zaG9wJztcbiAgICAgIHNjYWxlID0gMC4zODtcbiAgICAgIHdpZHRoID0gMTQ0O1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ21vdmluZycpIHtcbiAgICAgIGtleSA9ICdwbGF0X2Nsb3VkJztcbiAgICAgIHNjYWxlID0gMC4yOCAqIHdpZHRoU2hyaW5rO1xuICAgICAgd2lkdGggPSBNYXRoLnJvdW5kKDEwNCAqIHdpZHRoU2hyaW5rKTtcbiAgICB9XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCBrZXkpLnNldFNjYWxlKHNjYWxlLCBNYXRoLm1heCgwLjI0LCBzY2FsZSkpLnNldERlcHRoKDgpO1xuICAgIGlmIChraW5kID09PSAnbW92aW5nJykge1xuICAgICAgc3ByaXRlLnNldFRpbnQoMHhiOGVjZmYpO1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ25vcm1hbCcgfHwga2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgIHNwcml0ZS5zZXRUaW50KHRoaXMuY3VycmVudEZsb29yLnBsYXRUaW50KTtcbiAgICB9XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoc3ByaXRlKTtcblxuICAgIGxldCBzcHJpbmdTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IHVuZGVmaW5lZDtcbiAgICBpZiAoa2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgIHNwcmluZ1Nwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCB5IC0gMjIsICdwbGF0X3NwcmluZycpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0U2NhbGUoMC4yMilcbiAgICAgICAgLnNldERlcHRoKDkpO1xuICAgICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoc3ByaW5nU3ByaXRlKTtcbiAgICB9XG5cbiAgICBjb25zdCBiYXNlTW92ZVNwZCA9IDExNSArIGRpZmZpY3VsdHkgKiA5NTtcbiAgICBjb25zdCBtb3ZlU3BkID0gdGhpcy5oYXJkY29yZSA/IGJhc2VNb3ZlU3BkICogMS40MiA6IGJhc2VNb3ZlU3BkO1xuICAgIHRoaXMucGxhdGZvcm1zLnB1c2goe1xuICAgICAgc3ByaXRlLFxuICAgICAgc3ByaW5nU3ByaXRlLFxuICAgICAga2luZCxcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgd2lkdGgsXG4gICAgICB2eDoga2luZCA9PT0gJ21vdmluZycgPyAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IG1vdmVTcGQgOiAtbW92ZVNwZCkgOiAwLFxuICAgICAgYnJva2VuOiBmYWxzZSxcbiAgICAgIHNob3BVc2VkOiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Db2luKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgJ2NvaW5fY2Fycm90Jykuc2V0U2NhbGUoMC4xOCkuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHNwcml0ZSk7XG4gICAgdGhpcy5jb2lucy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgYmFzZVk6IHksXG4gICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25FbmVteSh4OiBudW1iZXIsIHk6IG51bWJlciwga2luZDogJ2Ryb25lJyB8ICdjbG91ZCcpOiB2b2lkIHtcbiAgICBjb25zdCBrZXkgPSBraW5kID09PSAnZHJvbmUnID8gJ2VuZW15X2Ryb25lJyA6ICdlbmVteV9jbG91ZCc7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwga2V5KS5zZXRTY2FsZSgwLjI4KS5zZXREZXB0aCgxMik7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoc3ByaXRlKTtcbiAgICBjb25zdCBmbG9vciA9IHRoaXMuY3VycmVudEZsb29yLmZsb29yO1xuICAgIGNvbnN0IGhjU3BkID0gdGhpcy5oYXJkY29yZSA/IDEuNDUgOiAxO1xuICAgIGNvbnN0IGJhc2VWeCA9IGtpbmQgPT09ICdkcm9uZScgPyAxMjIgKyBmbG9vciAqIDQgOiA2NiArIGZsb29yICogMi41O1xuICAgIGNvbnN0IGZsb29yQm9udXNIcCA9IE1hdGguZmxvb3IoZmxvb3IgLyA1KSArICh0aGlzLmhhcmRjb3JlID8gMSA6IDApO1xuICAgIGNvbnN0IGNhblNob290ID0ga2luZCA9PT0gJ2Ryb25lJyAmJiAodGhpcy5oYXJkY29yZSB8fCBmbG9vciA+PSAyKTtcbiAgICBjb25zdCB0cmFja1BsYXllciA9IGtpbmQgPT09ICdjbG91ZCcgJiYgKHRoaXMuaGFyZGNvcmUgfHwgZmxvb3IgPj0gMyk7XG4gICAgdGhpcy5lbmVtaWVzLnB1c2goe1xuICAgICAgc3ByaXRlLFxuICAgICAga2luZCxcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgYmFzZVk6IHksXG4gICAgICB2eDogKE1hdGgucmFuZG9tKCkgPCAwLjUgPyBiYXNlVnggOiAtYmFzZVZ4KSAqIGhjU3BkLFxuICAgICAgaHA6IChraW5kID09PSAnY2xvdWQnID8gMyA6IDIpICsgZmxvb3JCb251c0hwLFxuICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIHJhZGl1czogMjgsXG4gICAgICBzbG93VGltZXI6IDAsXG4gICAgICBzaG9vdFRpbWVyOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC45LCAxLjkpLFxuICAgICAgY2FuU2hvb3QsXG4gICAgICB0cmFja1BsYXllcixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRmxvb3JBbmRCaW9tZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbmV4dEZsb29yID0gZ2V0Rmxvb3JGb3JBbHRpdHVkZSh0aGlzLmFsdGl0dWRlTWV0ZXJzKTtcbiAgICBpZiAobmV4dEZsb29yLmZsb29yICE9PSB0aGlzLmN1cnJlbnRGbG9vci5mbG9vcikge1xuICAgICAgdGhpcy5jdXJyZW50Rmxvb3IgPSBuZXh0Rmxvb3I7XG4gICAgICB0aGlzLmN1cnJlbnRCaW9tZSA9IG5leHRGbG9vci5iYXNlQmlvbWU7XG4gICAgICB0aGlzLnJlZHJhd0Zsb29yU2t5KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICAgIGlmICh0aGlzLmh1ZEZsb29yVGV4dCAmJiB0aGlzLmh1ZEZsb29yVGV4dC5hY3RpdmUpIHtcbiAgICAgICAgdGhpcy5odWRGbG9vclRleHQuc2V0VGV4dChgXHUwNDJEXHUwNDQyXHUwNDMwXHUwNDM2ICR7bmV4dEZsb29yLmZsb29yfS8ke1RPVEFMX0ZMT09SU306ICR7bmV4dEZsb29yLm5hbWV9YCk7XG4gICAgICB9XG4gICAgICB0aGlzLnNob3dCYW5uZXIoYFx1MDQyRFx1MDQ0Mlx1MDQzMFx1MDQzNiAke25leHRGbG9vci5mbG9vcn0vJHtUT1RBTF9GTE9PUlN9XFxuJHtuZXh0Rmxvb3IubmFtZX1gKTtcbiAgICAgIHVwZGF0ZUJlc3RBbHRpdHVkZSh0aGlzLmFsdGl0dWRlTWV0ZXJzLCBuZXh0Rmxvb3IuZmxvb3IpO1xuICAgIH1cblxuICAgIGNvbnN0IHRhcmdldE1lYWRvdyA9IHRoaXMuY3VycmVudEJpb21lID09PSAnbWVhZG93JyA/IDAuNjUgOiAwO1xuICAgIGNvbnN0IHRhcmdldENsb3VkcyA9IHRoaXMuY3VycmVudEJpb21lID09PSAnY2xvdWRzJyA/IDAuNTUgOiAwO1xuICAgIGNvbnN0IHRhcmdldENvc21vcyA9IHRoaXMuY3VycmVudEJpb21lID09PSAnY29zbW9zJyA/IDAuNTUgOiAwO1xuICAgIHRoaXMuYmdNZWFkb3cuc2V0QWxwaGEoUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuYmdNZWFkb3cuYWxwaGEsIHRhcmdldE1lYWRvdywgTWF0aC5taW4oMSwgZHQgKiAxLjUpKSk7XG4gICAgdGhpcy5iZ0Nsb3Vkcy5zZXRBbHBoYShQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5iZ0Nsb3Vkcy5hbHBoYSwgdGFyZ2V0Q2xvdWRzLCBNYXRoLm1pbigxLCBkdCAqIDEuNSkpKTtcbiAgICB0aGlzLmJnQ29zbW9zLnNldEFscGhhKFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLmJnQ29zbW9zLmFscGhhLCB0YXJnZXRDb3Ntb3MsIE1hdGgubWluKDEsIGR0ICogMS41KSkpO1xuXG4gICAgLy8gU3VidGxlIGF0bW9zcGhlcmljIGZsb29yIHBhcnRpY2xlc1xuICAgIHRoaXMuYW1iaWVudFRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmFtYmllbnRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmFtYmllbnRUaW1lciA9IDAuNDI7XG4gICAgICBjb25zdCBweCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMjAsIFdPUkxEX1dJRFRIIC0gMjApO1xuICAgICAgY29uc3QgcHkgPSB0aGlzLmNhbWVyYVkgLSAxMDtcbiAgICAgIGNvbnN0IHRleCA9IHRoaXMuY3VycmVudEZsb29yLmFtYmllbnRLaW5kID09PSAnc3RhcicgfHwgdGhpcy5jdXJyZW50Rmxvb3IuYW1iaWVudEtpbmQgPT09ICdzcGFyaycgPyAnZnhfc3RhcicgOiAnZnhfcHVmZic7XG4gICAgICBjb25zdCBwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHB4LCBweSwgdGV4KVxuICAgICAgICAuc2V0U2NhbGUoUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMjIsIDAuNDUpKVxuICAgICAgICAuc2V0VGludCh0aGlzLmN1cnJlbnRGbG9vci5hbWJpZW50Q29sb3IpXG4gICAgICAgIC5zZXRBbHBoYSgwLjY1KVxuICAgICAgICAuc2V0RGVwdGgoNik7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHB4ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtNTAsIDUwKSxcbiAgICAgICAgeTogcHkgKyAyNjAsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogMTgwMCxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmIChwLmFjdGl2ZSkgcC5kZXN0cm95KCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBWRlggJiBGRUVEQkFDSyA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgc3Bhd25CdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlciwgY291bnQ6IG51bWJlciwgdGV4dHVyZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdGV4ID0gdGhpcy50ZXh0dXJlcy5leGlzdHModGV4dHVyZSkgPyB0ZXh0dXJlIDogJ2Z4X3B1ZmYnO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCB5LCB0ZXgpXG4gICAgICAgIC5zZXRTY2FsZShQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4zNSwgMC43KSlcbiAgICAgICAgLnNldFRpbnQoY29sb3IpXG4gICAgICAgIC5zZXREZXB0aCgyNSk7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChwKTtcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMjQsIDcyKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCArIDE2LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMDgsXG4gICAgICAgIHJvdGF0aW9uOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTMsIDMpLFxuICAgICAgICBkdXJhdGlvbjogUGhhc2VyLk1hdGguQmV0d2VlbigyNjAsIDQ4MCksXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKHAuYWN0aXZlKSBwLmRlc3Ryb3koKTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMTdweCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjNGIyNDE0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDMwKTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZCh0KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdCxcbiAgICAgIHk6IHkgLSA0MixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDY4MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAodC5hY3RpdmUpIHQuZGVzdHJveSgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0Jhbm5lcih0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmFubmVyVGV4dCB8fCAhdGhpcy5iYW5uZXJUZXh0LmFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmJhbm5lclRleHQpO1xuICAgIHRoaXMuYmFubmVyVGV4dC5zZXRUZXh0KHRleHQpLnNldEFscGhhKDApLnNldFNjYWxlKDAuODUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmJhbm5lclRleHQsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIHNjYWxlOiAxLFxuICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgaG9sZDogMTUwMCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTaGFrZShkdXJhdGlvbjogbnVtYmVyLCBpbnRlbnNpdHk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2hha2VUaW1lciA9IE1hdGgubWF4KHRoaXMuc2hha2VUaW1lciwgZHVyYXRpb24pO1xuICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCh0aGlzLnNoYWtlSW50ZW5zaXR5LCBpbnRlbnNpdHkpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gU0hPUCAmIEdBTUUgT1ZFUiA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHB1YmxpYyBvcGVuTWlkQWlyU2hvcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdzaG9wJztcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgc2hvcFVJLm9wZW4oe1xuICAgICAgb25FcXVpcG1lbnRDaGFuZ2VkOiAoKSA9PiB0aGlzLnJlZnJlc2hIdWRFcXVpcG1lbnQoKSxcbiAgICAgIG9uQ2xvc2U6ICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLnN5cyB8fCAhdGhpcy5zeXMuaXNBY3RpdmUoKSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnJlZnJlc2hIdWRFcXVpcG1lbnQoKTtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJztcbiAgICAgICAgdGhpcy5pbnZ1bG5UaW1lciA9IDEuNDtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJHYW1lT3ZlcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ2dhbWVvdmVyJykgcmV0dXJuO1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICBhdWRpby5wbGF5KCdzZnhfZ2FtZW92ZXInLCAwLjUpO1xuXG4gICAgY29uc3QgaXNOZXdSZWNvcmQgPSB1cGRhdGVCZXN0QWx0aXR1ZGUodGhpcy5hbHRpdHVkZU1ldGVycywgdGhpcy5jdXJyZW50Rmxvb3IuZmxvb3IpO1xuICAgIGNvbnN0IHNhdmUgPSBnZXRTYXZlKCk7XG5cbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIodyAvIDIsIGggLyAyKS5zZXREZXB0aCg2MCk7XG4gICAgY29uc3QgYmFja2Ryb3AgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgTWF0aC5tYXgodywgMjAwMCksIE1hdGgubWF4KGgsIDIwMDApLCAweDM4MjQxOCwgMC42KTtcblxuICAgIGNvbnN0IHBhbmVsVyA9IE1hdGgubWluKDM1NiwgdyAtIDI4KTtcbiAgICBjb25zdCBwYW5lbEggPSA0MDg7XG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHBhbmVsLmZpbGxTdHlsZSgweDU0MmExNiwgMC4zNSk7XG4gICAgcGFuZWwuZmlsbFJvdW5kZWRSZWN0KC1wYW5lbFcgLyAyLCAtcGFuZWxIIC8gMiArIDgsIHBhbmVsVywgcGFuZWxILCAyNik7XG4gICAgcGFuZWwuZmlsbFN0eWxlKDB4ZmZmYmYwLCAxKTtcbiAgICBwYW5lbC5maWxsUm91bmRlZFJlY3QoLXBhbmVsVyAvIDIsIC1wYW5lbEggLyAyLCBwYW5lbFcsIHBhbmVsSCwgMjYpO1xuICAgIHBhbmVsLmxpbmVTdHlsZSg1LCAweDZiM2UyNiwgMSk7XG4gICAgcGFuZWwuc3Ryb2tlUm91bmRlZFJlY3QoLXBhbmVsVyAvIDIsIC1wYW5lbEggLyAyLCBwYW5lbFcsIHBhbmVsSCwgMjYpO1xuXG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTE2MiwgdGhpcy5oYXJkY29yZSA/ICdcdTA0MUFcdTA0MUVcdTA0MURcdTA0MTVcdTA0MjYgXHUwNDI1XHUwNDEwXHUwNDIwXHUwNDE0XHUwNDFBXHUwNDFFXHUwNDIwXHUwNDEwJyA6ICdcdTA0MUFcdTA0MUVcdTA0MURcdTA0MTVcdTA0MjYgXHUwNDE4XHUwNDEzXHUwNDIwXHUwNDJCJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnI2VmNWM0MycsXG4gICAgICAgIHN0cm9rZTogJyM1NDJhMTYnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcmVjb3JkQmFkZ2UgPSBpc05ld1JlY29yZCA/ICcgXHUyNjA1IFx1MDQyMFx1MDQxNVx1MDQxQVx1MDQxRVx1MDQyMFx1MDQxNCEnIDogJyc7XG4gICAgY29uc3QgZm9ybWF0U3RhdHMgPSAoKSA9PiB7XG4gICAgICBjb25zdCBzID0gZ2V0U2F2ZSgpO1xuICAgICAgcmV0dXJuIChcbiAgICAgICAgYFx1MDQyRFx1MDQ0Mlx1MDQzMFx1MDQzNjogJHt0aGlzLmN1cnJlbnRGbG9vci5mbG9vcn0vJHtUT1RBTF9GTE9PUlN9ICgke3RoaXMuY3VycmVudEZsb29yLm5hbWV9KVxcbmAgK1xuICAgICAgICBgXHUwNDEyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwOiAke3RoaXMuYWx0aXR1ZGVNZXRlcnN9IFx1MDQzQyR7cmVjb3JkQmFkZ2V9XFxuYCArXG4gICAgICAgIGBcdTA0MTdcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDUxXHUwNDQyOiArJHt0aGlzLnJ1bkNvaW5zfSBcdUQ4M0VcdURENTUgXHUyMDIyICske3RoaXMucnVuWHB9IFhQXFxuYCArXG4gICAgICAgIGBcdTA0MjNcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NEM6ICR7cy5sZXZlbH0gXHUyMDIyIFx1MDQxMiBcdTA0MzFcdTA0MzBcdTA0M0RcdTA0M0FcdTA0MzU6ICR7cy5jb2luc30gXHVEODNFXHVERDU1YFxuICAgICAgKTtcbiAgICB9O1xuXG4gICAgY29uc3Qgc3RhdHMgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTc2LCBmb3JtYXRTdGF0cygpLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxNS41cHgnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIGxpbmVTcGFjaW5nOiA2LFxuICAgICAgICBjb2xvcjogJyM0YzJhMTYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHJldHJ5QnRuID0gdGhpcy5jcmVhdGVPdmVybGF5QnRuKDAsIDI2LCAyMzYsIDQ2LCAnXHUwNDE3XHUwNDEwXHUwNDFEXHUwNDFFXHUwNDEyXHUwNDFFJywgMHg1MmRjNmUsIDB4MjY3YTM4LCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zY2VuZS5yZXN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBzaG9wQnRuID0gdGhpcy5jcmVhdGVPdmVybGF5QnRuKDAsIDgyLCAyMzYsIDQyLCAnXHUwNDFDXHUwNDEwXHUwNDEzXHUwNDEwXHUwNDE3XHUwNDE4XHUwNDFEIC8gXHUwNDI1XHUwNDEwXHUwNDExJywgMHhmZmM2NDUsIDB4OGY0ZTBjLCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2hvcFVJLm9wZW4oXG4gICAgICAgIHtcbiAgICAgICAgICBvbkVxdWlwbWVudENoYW5nZWQ6ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMucmVmcmVzaEh1ZEVxdWlwbWVudCgpO1xuICAgICAgICAgICAgaWYgKHN0YXRzICYmIHN0YXRzLmFjdGl2ZSAmJiB0aGlzLnN5cz8uaXNBY3RpdmUoKSkge1xuICAgICAgICAgICAgICBzdGF0cy5zZXRUZXh0KGZvcm1hdFN0YXRzKCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgICd3ZWFwb25zJyxcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBicEJ0biA9IHRoaXMuY3JlYXRlT3ZlcmxheUJ0bigwLCAxMzIsIDIzNiwgMzgsICdcdTA0MTFcdTA0MTBcdTA0MjJcdTA0MjJcdTA0MUItXHUwNDFGXHUwNDEwXHUwNDIxXHUwNDIxJywgMHg5ZTZiZTgsIDB4NTcyYjhmLCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2hvcFVJLm9wZW4oXG4gICAgICAgIHtcbiAgICAgICAgICBvbkVxdWlwbWVudENoYW5nZWQ6ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMucmVmcmVzaEh1ZEVxdWlwbWVudCgpO1xuICAgICAgICAgICAgaWYgKHN0YXRzICYmIHN0YXRzLmFjdGl2ZSAmJiB0aGlzLnN5cz8uaXNBY3RpdmUoKSkge1xuICAgICAgICAgICAgICBzdGF0cy5zZXRUZXh0KGZvcm1hdFN0YXRzKCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgICdiYXR0bGVwYXNzJyxcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBtZW51QnRuID0gdGhpcy5jcmVhdGVPdmVybGF5QnRuKDAsIDE3NiwgMTU2LCAzNCwgJ1x1MDQxQ1x1MDQxNVx1MDQxRFx1MDQyRScsIDB4NzRjOWZmLCAweDI2NmVhNiwgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5zdGFydCgnVGl0bGVTY2VuZScpO1xuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLmFkZChbYmFja2Ryb3AsIHBhbmVsLCB0aXRsZSwgc3RhdHMsIHJldHJ5QnRuLCBzaG9wQnRuLCBicEJ0biwgbWVudUJ0bl0pO1xuICAgIHRoaXMuZ2FtZU92ZXJDb250YWluZXIgPSBjb250YWluZXI7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU92ZXJsYXlCdG4oXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGhlaWdodDogbnVtYmVyLFxuICAgIGxhYmVsOiBzdHJpbmcsXG4gICAgZmlsbENvbG9yOiBudW1iZXIsXG4gICAgc3Ryb2tlQ29sb3I6IG51bWJlcixcbiAgICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGcuZmlsbFN0eWxlKHN0cm9rZUNvbG9yLCAxKTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtd2lkdGggLyAyLCAtaGVpZ2h0IC8gMiArIDQsIHdpZHRoLCBoZWlnaHQsIDE1KTtcbiAgICBnLmZpbGxTdHlsZShmaWxsQ29sb3IsIDEpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC13aWR0aCAvIDIsIC1oZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAxNSk7XG4gICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuMjYpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC13aWR0aCAvIDIgKyA3LCAtaGVpZ2h0IC8gMiArIDMsIHdpZHRoIC0gMTQsIE1hdGgubWF4KDcsIGhlaWdodCAqIDAuMzIpLCA3KTtcbiAgICBnLmxpbmVTdHlsZSgzLjUsIHN0cm9rZUNvbG9yLCAxKTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KC13aWR0aCAvIDIsIC1oZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAxNSk7XG5cbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgbGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogaGVpZ2h0ID49IDQyID8gJzE4cHgnIDogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBzdHJva2U6ICcjNGIyNDE0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGhpdCA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgd2lkdGgsIGhlaWdodCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGhpdC5vbigncG9pbnRlcmRvd24nLCBvbkNsaWNrKTtcbiAgICBjLmFkZChbZywgdHh0LCBoaXRdKTtcbiAgICByZXR1cm4gYztcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQodmFsOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSB2YWw7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGVTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3Qgc2F2ZSA9IGdldFNhdmUoKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiBzaG9wVUkuaXNPcGVuKCkgPyAnc2hvcCcgOiB0aGlzLnNjcmVlblN0YXRlLFxuICAgICAgc2NvcmU6IHRoaXMuYWx0aXR1ZGVNZXRlcnMsXG4gICAgICBhbHRpdHVkZTogdGhpcy5hbHRpdHVkZU1ldGVycyxcbiAgICAgIGJlc3RBbHRpdHVkZTogc2F2ZS5iZXN0QWx0aXR1ZGUsXG4gICAgICBmbG9vcjogdGhpcy5jdXJyZW50Rmxvb3IuZmxvb3IsXG4gICAgICBmbG9vck5hbWU6IHRoaXMuY3VycmVudEZsb29yLm5hbWUsXG4gICAgICBjb2luczogc2F2ZS5jb2lucyxcbiAgICAgIHJ1bkNvaW5zOiB0aGlzLnJ1bkNvaW5zLFxuICAgICAgbGl2ZXM6IHRoaXMubGl2ZXMsXG4gICAgICBtYXhMaXZlczogdGhpcy5tYXhMaXZlcyxcbiAgICAgIGxldmVsOiBzYXZlLmxldmVsLFxuICAgICAgeHA6IHNhdmUueHAsXG4gICAgICBoYXJkY29yZU1vZGU6IHRoaXMuaGFyZGNvcmUsXG4gICAgICBiaW9tZTogdGhpcy5jdXJyZW50QmlvbWUsXG4gICAgICBlcXVpcHBlZFdlYXBvbjogc2F2ZS5lcXVpcHBlZFdlYXBvbixcbiAgICAgIGVxdWlwcGVkT3V0Zml0OiBzYXZlLmVxdWlwcGVkT3V0Zml0LFxuICAgICAgZXF1aXBwZWRBZ2VudDogc2F2ZS5lcXVpcHBlZEFnZW50LFxuICAgICAgYm9zc0FjdGl2ZTogQm9vbGVhbih0aGlzLmJvc3MpLFxuICAgICAgYm9zc05hbWU6IHRoaXMuYm9zcz8uZGVmLm5hbWUgPz8gJycsXG4gICAgICBib3NzSHA6IHRoaXMuYm9zcz8uaHAgPz8gMCxcbiAgICAgIGJvc3NNYXhIcDogdGhpcy5ib3NzPy5tYXhIcCA/PyAwLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJYKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllclkpLFxuICAgICAgICB2eDogTWF0aC5yb3VuZCh0aGlzLnBsYXllclZ4KSxcbiAgICAgICAgdnk6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJWeSksXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBnZXRTYXZlLCBzZXRNdXRlZFN0YXRlIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3NmeF9qdW1wJ1xuICB8ICdzZnhfc3ByaW5nJ1xuICB8ICdzZnhfc2hvb3QnXG4gIHwgJ3NmeF9sYXNlcidcbiAgfCAnc2Z4X2NvaW4nXG4gIHwgJ3NmeF9oaXQnXG4gIHwgJ3NmeF9ib3NzX2hpdCdcbiAgfCAnc2Z4X2Jvc3NfbGFzZXInXG4gIHwgJ3NmeF9icmVhaydcbiAgfCAnc2Z4X2J1eSdcbiAgfCAnc2Z4X2dhbWVvdmVyJztcblxuY2xhc3MgU291bmRNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBzb3VuZE1ncjogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZE1hbmFnZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiZ206IFBoYXNlci5Tb3VuZC5CYXNlU291bmQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuXG4gIGF0dGFjaChzY2VuZTogUGhhc2VyLlNjZW5lKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZE1nciA9IHNjZW5lLnNvdW5kO1xuICAgIHRoaXMuc291bmRNZ3IubXV0ZSA9IGdldFNhdmUoKS5tdXRlZDtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgIGlmICghdGhpcy5zb3VuZE1ncikgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNvdW5kTWdyIGluc3RhbmNlb2YgUGhhc2VyLlNvdW5kLldlYkF1ZGlvU291bmRNYW5hZ2VyKSB7XG4gICAgICBpZiAodGhpcy5zb3VuZE1nci5jb250ZXh0ICYmIHRoaXMuc291bmRNZ3IuY29udGV4dC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5jb250ZXh0LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbnN1cmVCZ20oKTtcbiAgfVxuXG4gIGVuc3VyZUJnbSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgIXRoaXMuc291bmRNZ3IpIHJldHVybjtcbiAgICBpZiAodGhpcy5iZ20gJiYgdGhpcy5iZ20uaXNQbGF5aW5nKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnNvdW5kTWdyLmdhbWUuY2FjaGUuYXVkaW8uZXhpc3RzKCdiZ21fc2t5X2hvcCcpKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLmJnbSkge1xuICAgICAgdGhpcy5iZ20gPSB0aGlzLnNvdW5kTWdyLmFkZCgnYmdtX3NreV9ob3AnLCB7XG4gICAgICAgIGxvb3A6IHRydWUsXG4gICAgICAgIHZvbHVtZTogMC4yOCxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtLmlzUGxheWluZykge1xuICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNDUsIGRldHVuZSA9IDApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc291bmRNZ3IgfHwgZ2V0U2F2ZSgpLm11dGVkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnNvdW5kTWdyLmdhbWUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5KGtleSwgeyB2b2x1bWUsIGRldHVuZSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdXRvcGxheSBsb2NrIGVycm9ycyBwcmlvciB0byBmaXJzdCBnZXN0dXJlXG4gICAgfVxuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gZ2V0U2F2ZSgpLm11dGVkO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBuZXh0ID0gIWdldFNhdmUoKS5tdXRlZDtcbiAgICBzZXRNdXRlZFN0YXRlKG5leHQpO1xuICAgIGlmICh0aGlzLnNvdW5kTWdyKSB7XG4gICAgICB0aGlzLnNvdW5kTWdyLm11dGUgPSBuZXh0O1xuICAgIH1cbiAgICByZXR1cm4gbmV4dDtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgYXVkaW8gPSBuZXcgU291bmRNYW5hZ2VyKCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQUdFTlRTLCBPVVRGSVRTIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgQWdlbnREZWYsIEJvc3NEZWYsIE91dGZpdERlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIFNhZmVseSBkcmF3cyBhbiBIVE1MSW1hZ2VFbGVtZW50IG9yIEhUTUxDYW52YXNFbGVtZW50IG9udG8gYSAyRCBjb250ZXh0LlxuICogUHJldmVudHMgYENhbm5vdCByZWFkIHByb3BlcnRpZXMgb2YgbnVsbCAocmVhZGluZyAnZHJhd0ltYWdlJylgIGFuZCBicm9rZW4taW1hZ2UgZXhjZXB0aW9ucy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNhZmVEcmF3SW1hZ2UoXG4gIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEIHwgbnVsbCB8IHVuZGVmaW5lZCxcbiAgc291cmNlOiBIVE1MSW1hZ2VFbGVtZW50IHwgSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsIHwgdW5kZWZpbmVkLFxuICBkeDogbnVtYmVyLFxuICBkeTogbnVtYmVyLFxuICBkdzogbnVtYmVyLFxuICBkaDogbnVtYmVyLFxuKTogYm9vbGVhbiB7XG4gIGlmICghY3R4IHx8ICFzb3VyY2UpIHJldHVybiBmYWxzZTtcbiAgaWYgKHNvdXJjZSBpbnN0YW5jZW9mIEhUTUxJbWFnZUVsZW1lbnQpIHtcbiAgICBpZiAoIXNvdXJjZS5jb21wbGV0ZSB8fCBzb3VyY2UubmF0dXJhbFdpZHRoIDw9IDAgfHwgc291cmNlLm5hdHVyYWxIZWlnaHQgPD0gMCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgfSBlbHNlIGlmIChzb3VyY2UgaW5zdGFuY2VvZiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIGlmIChzb3VyY2Uud2lkdGggPD0gMCB8fCBzb3VyY2UuaGVpZ2h0IDw9IDApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBjdHguZHJhd0ltYWdlKHNvdXJjZSwgZHgsIGR5LCBkdywgZGgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuLyoqXG4gKiBSZXNpemUgYW4gdXBsb2FkZWQgdXNlciBpbWFnZSBzYWZlbHkgdG8gYSBjb21wYWN0IHNxdWFyZSBQTkcgZGF0YSBVUkwgZm9yIHN0b3JhZ2UgJiBQaGFzZXIuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBsb2FkQW5kUmVzaXplQ3VzdG9tSW1hZ2UoZmlsZTogRmlsZSk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICBjb25zdCByZWFkZXIgPSBuZXcgRmlsZVJlYWRlcigpO1xuICAgIHJlYWRlci5vbmVycm9yID0gKCkgPT4gcmVzb2x2ZShudWxsKTtcbiAgICByZWFkZXIub25sb2FkID0gKCkgPT4ge1xuICAgICAgY29uc3QgcmVzdWx0ID0gdHlwZW9mIHJlYWRlci5yZXN1bHQgPT09ICdzdHJpbmcnID8gcmVhZGVyLnJlc3VsdCA6IG51bGw7XG4gICAgICBpZiAoIXJlc3VsdCkge1xuICAgICAgICByZXNvbHZlKG51bGwpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBpbWcgPSBuZXcgSW1hZ2UoKTtcbiAgICAgIGltZy5vbmVycm9yID0gKCkgPT4gcmVzb2x2ZShudWxsKTtcbiAgICAgIGltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICAgIGlmICghaW1nLmNvbXBsZXRlIHx8IGltZy5uYXR1cmFsV2lkdGggPD0gMCB8fCBpbWcubmF0dXJhbEhlaWdodCA8PSAwKSB7XG4gICAgICAgICAgcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc2l6ZSA9IDE5MjtcbiAgICAgICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgICAgIGNhbnZhcy53aWR0aCA9IHNpemU7XG4gICAgICAgIGNhbnZhcy5oZWlnaHQgPSBzaXplO1xuICAgICAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICAgICAgaWYgKCFjdHgpIHtcbiAgICAgICAgICByZXNvbHZlKG51bGwpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBQcmVzZXJ2ZSBhc3BlY3QgcmF0aW8sIGJvdHRvbS1jZW50ZXIgYW5jaG9yZWRcbiAgICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1pbigoc2l6ZSAtIDE2KSAvIGltZy5uYXR1cmFsV2lkdGgsIChzaXplIC0gMTYpIC8gaW1nLm5hdHVyYWxIZWlnaHQpO1xuICAgICAgICBjb25zdCB3ID0gaW1nLm5hdHVyYWxXaWR0aCAqIHNjYWxlO1xuICAgICAgICBjb25zdCBoID0gaW1nLm5hdHVyYWxIZWlnaHQgKiBzY2FsZTtcbiAgICAgICAgY29uc3QgeCA9IChzaXplIC0gdykgLyAyO1xuICAgICAgICBjb25zdCB5ID0gc2l6ZSAtIGggLSA2O1xuICAgICAgICBjb25zdCBvayA9IHNhZmVEcmF3SW1hZ2UoY3R4LCBpbWcsIHgsIHksIHcsIGgpO1xuICAgICAgICBpZiAoIW9rKSB7XG4gICAgICAgICAgcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXNvbHZlKGNhbnZhcy50b0RhdGFVUkwoJ2ltYWdlL3BuZycpKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgcmVzb2x2ZShudWxsKTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIGltZy5zcmMgPSByZXN1bHQ7XG4gICAgfTtcbiAgICByZWFkZXIucmVhZEFzRGF0YVVSTChmaWxlKTtcbiAgfSk7XG59XG5cbi8qKlxuICogRHJhd3MgYSBjdXRlIHByb2NlZHVyYWwgZmx1ZmZ5IGNhdC1idW5ueSB3aXRoIGZsb3BweSBlYXJzLCBvdXRmaXQsIGFuZCBhZ2VudCBhY2Nlc3NvcnkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkcmF3Q2F0QnVubnlUb0NvbnRleHQoXG4gIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEIHwgbnVsbCxcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIGFnZW50OiBBZ2VudERlZixcbiAgb3V0Zml0OiBPdXRmaXREZWYgfCBudWxsLFxuKTogdm9pZCB7XG4gIGlmICghY3R4KSByZXR1cm47XG4gIGN0eC5jbGVhclJlY3QoMCwgMCwgdywgaCk7XG5cbiAgY29uc3QgY3ggPSB3ICogMC41O1xuICBjb25zdCBjeSA9IGggKiAwLjYyO1xuICBjb25zdCBzY2FsZSA9IE1hdGgubWluKHcsIGgpIC8gMTYwO1xuXG4gIGN0eC5zYXZlKCk7XG4gIGN0eC50cmFuc2xhdGUoY3gsIGN5KTtcbiAgY3R4LnNjYWxlKHNjYWxlLCBzY2FsZSk7XG5cbiAgY29uc3QgT1VUTElORSA9ICcjNGMyZTFmJztcbiAgY3R4LmxpbmVKb2luID0gJ3JvdW5kJztcbiAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xuXG4gIC8vIE9wdGlvbmFsIGF1cmEgZ2xvdyBmcm9tIGVwaWMvbGVnZW5kYXJ5L215dGhpYyBvdXRmaXRcbiAgaWYgKG91dGZpdD8uYXVyYUNvbG9yKSB7XG4gICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgwLCAtOCwgMTQsIDAsIC04LCA3MCk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgb3V0Zml0LmF1cmFDb2xvciArICc3MCcpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsIG91dGZpdC5hdXJhQ29sb3IgKyAnMDAnKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYygwLCAtOCwgNzAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICB9XG5cbiAgLy8gQ2FwZSBiZWhpbmQgYm9keSBpZiBhZ2VudCBoYXMgY2FwZVxuICBpZiAoYWdlbnQuYWNjZXNzb3J5ID09PSAnY2FwZScpIHtcbiAgICBjdHguZmlsbFN0eWxlID0gYWdlbnQuYWNjZXNzb3J5Q29sb3I7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgICBjdHgubGluZVdpZHRoID0gMy4yO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKC0yNiwgLTYpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKC00OCwgMjIsIC0zNiwgNDYpO1xuICAgIGN0eC5saW5lVG8oMzYsIDQ2KTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbyg0OCwgMjIsIDI2LCAtNik7XG4gICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuICB9XG5cbiAgY29uc3QgYm9keUZpbGwgPSBvdXRmaXQgJiYgb3V0Zml0LmlkICE9PSAnY2xhc3NpYycgPyBvdXRmaXQuc3VpdENvbG9yIDogYWdlbnQuZnVyQ29sb3I7XG4gIGNvbnN0IHRyaW1GaWxsID0gb3V0Zml0ICYmIG91dGZpdC5pZCAhPT0gJ2NsYXNzaWMnID8gb3V0Zml0LnRyaW1Db2xvciA6IGFnZW50LmJlbGx5Q29sb3I7XG5cbiAgLy8gTG9uZyBmbG9wcHkgY2F0LWJ1bm55IGVhcnMgd2l0aCBzb2Z0IHNoYWRpbmdcbiAgY29uc3QgZHJhd0VhciA9IChkaXI6IG51bWJlcikgPT4ge1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnRyYW5zbGF0ZShkaXIgKiAyNiwgLTM0KTtcbiAgICBjdHgucm90YXRlKGRpciAqIDAuNDQpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5mdXJDb2xvcjtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBPVVRMSU5FO1xuICAgIGN0eC5saW5lV2lkdGggPSAzLjY7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5lbGxpcHNlKDAsIDE4LCAxMi41LCAyOSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgLy8gU29mdCBoaWdobGlnaHQgYWxvbmcgb3V0ZXIgZWFyIGN1cnZlXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjQpJztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmVsbGlwc2UoLWRpciAqIDMsIDEyLCA0LjUsIDE4LCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gYWdlbnQuZWFySW5uZXJDb2xvcjtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmVsbGlwc2UoMCwgMjAsIDYuMiwgMTguNSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfTtcbiAgZHJhd0VhcigtMSk7XG4gIGRyYXdFYXIoMSk7XG5cbiAgLy8gQ2h1YmJ5IHBsdXNoIGJvZHkgd2l0aCBzb2Z0IDNEIHNoZWVuXG4gIGN0eC5maWxsU3R5bGUgPSBib2R5RmlsbDtcbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LmVsbGlwc2UoMCwgMTgsIDM0LCAzMywgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZmlsbCgpO1xuICBjb25zdCBib2R5U2hhZGUgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoLTEwLCA0LCA2LCAwLCAxOCwgMzYpO1xuICBib2R5U2hhZGUuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjgpJyk7XG4gIGJvZHlTaGFkZS5hZGRDb2xvclN0b3AoMC42NSwgJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMCknKTtcbiAgYm9keVNoYWRlLmFkZENvbG9yU3RvcCgxLCAncmdiYSg3NiwgNDYsIDMxLCAwLjIpJyk7XG4gIGN0eC5maWxsU3R5bGUgPSBib2R5U2hhZGU7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBTb2Z0IGJlbGx5IHBhdGNoXG4gIGN0eC5maWxsU3R5bGUgPSB0cmltRmlsbDtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHguZWxsaXBzZSgwLCAyMiwgMjAsIDIxLCAwLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsIDI1NSwgMjU1LCAwLjM1KSc7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LmVsbGlwc2UoLTQsIDE1LCA5LCA4LCAtMC4yLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG5cbiAgLy8gQ3V0ZSBwbHVzaCBwYXdzXG4gIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5mdXJDb2xvcjtcbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDMuMjtcbiAgLy8gRmVldFxuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKC0xNiwgNDcsIDEyLCA4LjUsIC0wLjEsIDAsIE1hdGguUEkgKiAyKTtcbiAgY3R4LmVsbGlwc2UoMTYsIDQ3LCAxMiwgOC41LCAwLjEsIDAsIE1hdGguUEkgKiAyKTtcbiAgY3R4LmZpbGwoKTtcbiAgY3R4LnN0cm9rZSgpO1xuICAvLyBDdXRlIHBhdyBwYWRzXG4gIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5lYXJJbm5lckNvbG9yO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKC0xNiwgNDgsIDUsIDMuNSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZWxsaXBzZSgxNiwgNDgsIDUsIDMuNSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZmlsbCgpO1xuXG4gIC8vIEFybXNcbiAgY3R4LmZpbGxTdHlsZSA9IGFnZW50LmZ1ckNvbG9yO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKC0zMCwgMTYsIDksIDEyLCAwLjM1LCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5lbGxpcHNlKDMwLCAxNiwgOSwgMTIsIC0wLjM1LCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBGbHVmZnkgcm91bmRlZCBoZWFkIHdpdGggc29mdCByYWRpYWwgc2hhZGluZ1xuICBjdHguZmlsbFN0eWxlID0gYWdlbnQuZnVyQ29sb3I7XG4gIGN0eC5zdHJva2VTdHlsZSA9IE9VVExJTkU7XG4gIGN0eC5saW5lV2lkdGggPSA0O1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKDAsIC0xOCwgMzMsIDI4LCAwLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG4gIGNvbnN0IGhlYWRTaGFkZSA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgtMTAsIC0zMCwgNSwgMCwgLTE4LCAzNCk7XG4gIGhlYWRTaGFkZS5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC4zMiknKTtcbiAgaGVhZFNoYWRlLmFkZENvbG9yU3RvcCgwLjY1LCAncmdiYSgyNTUsIDI1NSwgMjU1LCAwKScpO1xuICBoZWFkU2hhZGUuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDc2LCA0NiwgMzEsIDAuMTgpJyk7XG4gIGN0eC5maWxsU3R5bGUgPSBoZWFkU2hhZGU7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBTdWJ0bGUgY3V0ZSB0YWJieSBmb3JlaGVhZCBtYXJrc1xuICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3NiwgNDYsIDMxLCAwLjI1KSc7XG4gIGN0eC5saW5lV2lkdGggPSAyLjY7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4Lm1vdmVUbygwLCAtNDMpO1xuICBjdHgubGluZVRvKDAsIC0zNSk7XG4gIGN0eC5tb3ZlVG8oLTcsIC00Mik7XG4gIGN0eC5saW5lVG8oLTUsIC0zNik7XG4gIGN0eC5tb3ZlVG8oNywgLTQyKTtcbiAgY3R4LmxpbmVUbyg1LCAtMzYpO1xuICBjdHguc3Ryb2tlKCk7XG5cbiAgLy8gU29mdCByb3N5IGNoZWVrc1xuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LCAxMjYsIDE1NCwgMC40OCknO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKC0xOSwgLTEwLCA3LCA0LjIsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgY3R4LmVsbGlwc2UoMTksIC0xMCwgNywgNC4yLCAwLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG5cbiAgLy8gQmlnIGdsb3NzeSBzcGFya2xpbmcgZXllc1xuICBjb25zdCBkcmF3RXllID0gKGV4OiBudW1iZXIpID0+IHtcbiAgICBjdHguZmlsbFN0eWxlID0gYWdlbnQuZXllQ29sb3I7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoZXgsIC0xOSwgNi42LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyNmZmZmZmYnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGV4IC0gMi4yLCAtMjEuMiwgMi42LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmFyYyhleCArIDIuMiwgLTE2LjgsIDEuMiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gIH07XG4gIGRyYXdFeWUoLTEyLjUpO1xuICBkcmF3RXllKDEyLjUpO1xuXG4gIC8vIEN1dGUgY2F0LWJ1bm55IG5vc2UgJiBzbWlsZVxuICBjdHguZmlsbFN0eWxlID0gJyNmZjdiOWMnO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKDAsIC0xMSwgNCwgMi44LCAwLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG5cbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDIuNDtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHguYXJjKC00LCAtNy4yLCA0LCAwLjEyLCBNYXRoLlBJICogMC44NSk7XG4gIGN0eC5zdHJva2UoKTtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHguYXJjKDQsIC03LjIsIDQsIE1hdGguUEkgKiAwLjE1LCBNYXRoLlBJICogMC44OCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBXaGlza2Vyc1xuICBjdHgubGluZVdpZHRoID0gMS45O1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5tb3ZlVG8oLTIyLCAtMTMpO1xuICBjdHgubGluZVRvKC0zNSwgLTE1KTtcbiAgY3R4Lm1vdmVUbygtMjIsIC05KTtcbiAgY3R4LmxpbmVUbygtMzQsIC04KTtcbiAgY3R4Lm1vdmVUbygyMiwgLTEzKTtcbiAgY3R4LmxpbmVUbygzNSwgLTE1KTtcbiAgY3R4Lm1vdmVUbygyMiwgLTkpO1xuICBjdHgubGluZVRvKDM0LCAtOCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBBZ2VudCBhY2Nlc3NvcnlcbiAgZHJhd0FnZW50QWNjZXNzb3J5KGN0eCwgYWdlbnQpO1xuXG4gIC8vIE91dGZpdCBoZWFkZ2VhclxuICBpZiAob3V0Zml0KSB7XG4gICAgZHJhd091dGZpdEhhdChjdHgsIG91dGZpdCk7XG4gIH1cblxuICBjdHgucmVzdG9yZSgpO1xufVxuXG5mdW5jdGlvbiBkcmF3QWdlbnRBY2Nlc3NvcnkoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIGFnZW50OiBBZ2VudERlZik6IHZvaWQge1xuICBjdHguc2F2ZSgpO1xuICBjdHguc3Ryb2tlU3R5bGUgPSAnIzNiMjAxNic7XG4gIGN0eC5saW5lV2lkdGggPSAyLjU7XG5cbiAgc3dpdGNoIChhZ2VudC5hY2Nlc3NvcnkpIHtcbiAgICBjYXNlICdzY2FyZic6XG4gICAgICBjdHguZmlsbFN0eWxlID0gYWdlbnQuYWNjZXNzb3J5Q29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgucm91bmRSZWN0KC0yNCwgMiwgNDgsIDExLCA1KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgucm91bmRSZWN0KDgsIDEwLCAxMSwgMTgsIDQpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2JhbmRhbmEnOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LnJvdW5kUmVjdCgtMzAsIC0zNSwgNjAsIDEwLCA0KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdib3cnOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmVsbGlwc2UoLTE4LCAtNDIsIDksIDYsIC0wLjMsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5lbGxpcHNlKC00LCAtNDIsIDksIDYsIDAuMywgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoLTExLCAtNDIsIDQsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdnbGFzc2VzJzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKC0xMiwgLTE5LCA5LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguYXJjKDEyLCAtMTksIDksIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5tb3ZlVG8oLTMsIC0xOSk7XG4gICAgICBjdHgubGluZVRvKDMsIC0xOSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdnb2dnbGVzJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5hY2Nlc3NvcnlDb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5yb3VuZFJlY3QoLTI2LCAtNDIsIDUyLCAxNCwgNik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjOTBlMGVmJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoLTExLCAtMzUsIDYsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5hcmMoMTEsIC0zNSwgNiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3Zpc29yJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5hY2Nlc3NvcnlDb2xvciArICdjYyc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgucm91bmRSZWN0KC0yNCwgLTI1LCA0OCwgMTIsIDYpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ21vbm9jbGUnOlxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gYWdlbnQuYWNjZXNzb3J5Q29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoMTIsIC0xOSwgOSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygyMSwgLTE5KTtcbiAgICAgIGN0eC5saW5lVG8oMjQsIDQpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnc3Rhcl9waW4nOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYygxNiwgLTM4LCA2LjUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdjcm93bl9taW5pJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5hY2Nlc3NvcnlDb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oLTE0LCAtNDIpO1xuICAgICAgY3R4LmxpbmVUbygtMTAsIC01Nik7XG4gICAgICBjdHgubGluZVRvKC0zLCAtNDYpO1xuICAgICAgY3R4LmxpbmVUbygwLCAtNTgpO1xuICAgICAgY3R4LmxpbmVUbygzLCAtNDYpO1xuICAgICAgY3R4LmxpbmVUbygxMCwgLTU2KTtcbiAgICAgIGN0eC5saW5lVG8oMTQsIC00Mik7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnaGFsb19taW5pJzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguZWxsaXBzZSgwLCAtNTQsIDE4LCA1LCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdhbnRlbm5hJzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGFnZW50LmFjY2Vzc29yeUNvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKDAsIC00NSk7XG4gICAgICBjdHgubGluZVRvKDAsIC02MCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYWdlbnQuYWNjZXNzb3J5Q29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKDAsIC02MiwgNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2VhcnJpbmdzJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBhZ2VudC5hY2Nlc3NvcnlDb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoLTMyLCAtOCwgNC41LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguYXJjKDMyLCAtOCwgNC41LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgZGVmYXVsdDpcbiAgICAgIGJyZWFrO1xuICB9XG4gIGN0eC5yZXN0b3JlKCk7XG59XG5cbmZ1bmN0aW9uIGRyYXdPdXRmaXRIYXQoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIG91dGZpdDogT3V0Zml0RGVmKTogdm9pZCB7XG4gIGlmIChvdXRmaXQuaGF0U3R5bGUgPT09ICdub25lJykgcmV0dXJuO1xuICBjdHguc2F2ZSgpO1xuICBjdHguc3Ryb2tlU3R5bGUgPSAnIzNiMjAxNic7XG4gIGN0eC5saW5lV2lkdGggPSAzO1xuXG4gIHN3aXRjaCAob3V0Zml0LmhhdFN0eWxlKSB7XG4gICAgY2FzZSAnY3Jvd24nOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IG91dGZpdC50cmltQ29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC0yMCwgLTQyKTtcbiAgICAgIGN0eC5saW5lVG8oLTE2LCAtNjIpO1xuICAgICAgY3R4LmxpbmVUbygtNiwgLTQ5KTtcbiAgICAgIGN0eC5saW5lVG8oMCwgLTY1KTtcbiAgICAgIGN0eC5saW5lVG8oNiwgLTQ5KTtcbiAgICAgIGN0eC5saW5lVG8oMTYsIC02Mik7XG4gICAgICBjdHgubGluZVRvKDIwLCAtNDIpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3dpemFyZCc6XG4gICAgICBjdHguZmlsbFN0eWxlID0gb3V0Zml0LnN1aXRDb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5lbGxpcHNlKDAsIC00MiwgMzQsIDcsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC0yMCwgLTQzKTtcbiAgICAgIGN0eC5saW5lVG8oMiwgLTc0KTtcbiAgICAgIGN0eC5saW5lVG8oMjAsIC00Myk7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnaGVsbWV0JzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IG91dGZpdC50cmltQ29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gNDtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxODAsIDI0MCwgMjU1LCAwLjI1KSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKDAsIC0xOCwgMzgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdwaXJhdGUnOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMmIyZDQyJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oLTM0LCAtNDApO1xuICAgICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oMCwgLTY4LCAzNCwgLTQwKTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gb3V0Zml0LnRyaW1Db2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoMCwgLTQ5LCA1LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAndmlraW5nJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2FkYjViZCc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKDAsIC0zNCwgMjgsIE1hdGguUEksIDApO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2Y4ZjlmYSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC0yNSwgLTQyKTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKC00MCwgLTU2LCAtMjgsIC02NCk7XG4gICAgICBjdHgubGluZVRvKC0yMCwgLTQ4KTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKDI1LCAtNDIpO1xuICAgICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oNDAsIC01NiwgMjgsIC02NCk7XG4gICAgICBjdHgubGluZVRvKDIwLCAtNDgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2hhbG8nOlxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gb3V0Zml0LnRyaW1Db2xvcjtcbiAgICAgIGN0eC5saW5lV2lkdGggPSA1O1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmVsbGlwc2UoMCwgLTU2LCAyMiwgNiwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnaG9ybnMnOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IG91dGZpdC50cmltQ29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC0xOCwgLTQyKTtcbiAgICAgIGN0eC5saW5lVG8oLTI4LCAtNjIpO1xuICAgICAgY3R4LmxpbmVUbygtOCwgLTQ2KTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKDE4LCAtNDIpO1xuICAgICAgY3R4LmxpbmVUbygyOCwgLTYyKTtcbiAgICAgIGN0eC5saW5lVG8oOCwgLTQ2KTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdjaGVmJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZmZmZic7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKC0xMiwgLTU1LCAxMiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmFyYygwLCAtNjAsIDE0LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguYXJjKDEyLCAtNTUsIDEyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmZpbGxSZWN0KC0xOCwgLTUwLCAzNiwgMTApO1xuICAgICAgY3R4LnN0cm9rZVJlY3QoLTE4LCAtNTAsIDM2LCAxMCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdzYW11cmFpJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBvdXRmaXQuc3VpdENvbG9yO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYygwLCAtMzQsIDMwLCBNYXRoLlBJLCAwKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gb3V0Zml0LnRyaW1Db2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgLTQ2KTtcbiAgICAgIGN0eC5saW5lVG8oLTE0LCAtNjQpO1xuICAgICAgY3R4LmxpbmVUbygwLCAtNTQpO1xuICAgICAgY3R4LmxpbmVUbygxNCwgLTY0KTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdoZWFkcGhvbmVzJzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IG91dGZpdC50cmltQ29sb3I7XG4gICAgICBjdHgubGluZVdpZHRoID0gNTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoMCwgLTIyLCAzNSwgTWF0aC5QSSAqIDEuMSwgLU1hdGguUEkgKiAwLjEpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IG91dGZpdC50cmltQ29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgucm91bmRSZWN0KC00MCwgLTI4LCAxMCwgMjAsIDUpO1xuICAgICAgY3R4LnJvdW5kUmVjdCgzMCwgLTI4LCAxMCwgMjAsIDUpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3BoYXJhb2gnOlxuICAgICAgY3R4LmZpbGxTdHlsZSA9IG91dGZpdC5zdWl0Q29sb3I7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC0zNCwgLTQpO1xuICAgICAgY3R4LmxpbmVUbygtMjYsIC00Nik7XG4gICAgICBjdHgubGluZVRvKDI2LCAtNDYpO1xuICAgICAgY3R4LmxpbmVUbygzNCwgLTQpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3NoYXJrJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBvdXRmaXQuc3VpdENvbG9yO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygtOCwgLTQ0KTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKDQsIC02OCwgMTIsIC00NCk7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnYmVlJzpcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMmIyZDQyJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygtMTAsIC00NCk7XG4gICAgICBjdHgubGluZVRvKC0xNiwgLTYwKTtcbiAgICAgIGN0eC5tb3ZlVG8oMTAsIC00NCk7XG4gICAgICBjdHgubGluZVRvKDE2LCAtNjApO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZmZkNDNiJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoLTE2LCAtNjEsIDQuNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmFyYygxNiwgLTYxLCA0LjUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBicmVhaztcbiAgICBjYXNlICdkaW5vJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBvdXRmaXQudHJpbUNvbG9yO1xuICAgICAgZm9yIChsZXQgaSA9IC0xOyBpIDw9IDE7IGkrKykge1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oaSAqIDEyIC0gNSwgLTQzKTtcbiAgICAgICAgY3R4LmxpbmVUbyhpICogMTIsIC01Nyk7XG4gICAgICAgIGN0eC5saW5lVG8oaSAqIDEyICsgNSwgLTQzKTtcbiAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICBjYXNlICd1bmljb3JuJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZDE2Nic7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKC02LCAtNDQpO1xuICAgICAgY3R4LmxpbmVUbygwLCAtNjgpO1xuICAgICAgY3R4LmxpbmVUbyg2LCAtNDQpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ3Zpc29yJzpcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBvdXRmaXQudHJpbUNvbG9yICsgJ2NjJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5yb3VuZFJlY3QoLTI1LCAtMjYsIDUwLCAxMiwgNik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgYnJlYWs7XG4gICAgZGVmYXVsdDpcbiAgICAgIGJyZWFrO1xuICB9XG4gIGN0eC5yZXN0b3JlKCk7XG59XG5cbi8qKlxuICogR2VuZXJhdGVzIG9yIHVwZGF0ZXMgYSBQaGFzZXIgQ2FudmFzVGV4dHVyZSBmb3IgdGhlIGN1cnJlbnRseSBlcXVpcHBlZCBBZ2VudCArIE91dGZpdC5cbiAqIFJldHVybnMgdGhlIHRleHR1cmUga2V5IHRvIHVzZSBvbiB0aGUgcGxheWVyIHNwcml0ZSwgcGx1cyB0aGUgc2NhbGUgbXVsdGlwbGllci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVQbGF5ZXJUZXh0dXJlKFxuICBzY2VuZTogUGhhc2VyLlNjZW5lLFxuICBhZ2VudElkOiBzdHJpbmcsXG4gIG91dGZpdElkOiBzdHJpbmcsXG4gIGN1c3RvbUltYWdlVXJsOiBzdHJpbmcgfCBudWxsLFxuICBvbkFzeW5jUmVhZHk/OiAoa2V5OiBzdHJpbmcpID0+IHZvaWQsXG4pOiB7IGtleTogc3RyaW5nOyBzY2FsZU11bHQ6IG51bWJlciB9IHtcbiAgY29uc3QgYWdlbnQgPSBBR0VOVFNbYWdlbnRJZF0gPz8gQUdFTlRTLmNsYXNzaWNfYnVubnk7XG4gIGNvbnN0IG91dGZpdCA9IE9VVEZJVFNbb3V0Zml0SWRdID8/IE9VVEZJVFMuY2xhc3NpYztcblxuICAvLyAxLiBDdXN0b20gdXBsb2FkZWQgY2F0LWJ1bm55IGltYWdlXG4gIGlmIChhZ2VudC5pc0N1c3RvbSAmJiBjdXN0b21JbWFnZVVybCkge1xuICAgIGNvbnN0IGN1c3RvbUtleSA9ICdwbGF5ZXJfY3VzdG9tX3RleCc7XG4gICAgaWYgKHNjZW5lLnRleHR1cmVzLmV4aXN0cyhjdXN0b21LZXkpKSB7XG4gICAgICBzY2VuZS50ZXh0dXJlcy5yZW1vdmUoY3VzdG9tS2V5KTtcbiAgICB9XG4gICAgY29uc3QgY2FudmFzVGV4ID0gc2NlbmUudGV4dHVyZXMuY3JlYXRlQ2FudmFzKGN1c3RvbUtleSwgMTYwLCAxNjApO1xuICAgIGlmIChjYW52YXNUZXgpIHtcbiAgICAgIGNvbnN0IGN0eCA9IGNhbnZhc1RleC5nZXRDb250ZXh0KCk7XG4gICAgICAvLyBEcmF3IGltbWVkaWF0ZSBmYWxsYmFjayBzaWxob3VldHRlIHdoaWxlIGltYWdlIGRlY29kZXNcbiAgICAgIGRyYXdDYXRCdW5ueVRvQ29udGV4dChjdHgsIDE2MCwgMTYwLCBhZ2VudCwgb3V0Zml0KTtcbiAgICAgIGNhbnZhc1RleC5yZWZyZXNoKCk7XG5cbiAgICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpO1xuICAgICAgaW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKCFzY2VuZS5zeXMgfHwgIXNjZW5lLnN5cy5pc0FjdGl2ZSgpKSByZXR1cm47XG4gICAgICAgIGlmICghaW1nLmNvbXBsZXRlIHx8IGltZy5uYXR1cmFsV2lkdGggPD0gMCB8fCBpbWcubmF0dXJhbEhlaWdodCA8PSAwKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGV4aXN0aW5nID0gc2NlbmUudGV4dHVyZXMuZ2V0KGN1c3RvbUtleSkgYXMgUGhhc2VyLlRleHR1cmVzLkNhbnZhc1RleHR1cmUgfCB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IGMgPSBleGlzdGluZz8uZ2V0Q29udGV4dD8uKCk7XG4gICAgICAgIGlmIChjICYmIGV4aXN0aW5nKSB7XG4gICAgICAgICAgYy5jbGVhclJlY3QoMCwgMCwgMTYwLCAxNjApO1xuICAgICAgICAgIGNvbnN0IHMgPSBNYXRoLm1pbigxNDggLyBpbWcubmF0dXJhbFdpZHRoLCAxNDggLyBpbWcubmF0dXJhbEhlaWdodCk7XG4gICAgICAgICAgY29uc3QgZHcgPSBpbWcubmF0dXJhbFdpZHRoICogcztcbiAgICAgICAgICBjb25zdCBkaCA9IGltZy5uYXR1cmFsSGVpZ2h0ICogcztcbiAgICAgICAgICBpZiAoc2FmZURyYXdJbWFnZShjLCBpbWcsICgxNjAgLSBkdykgLyAyLCAxNjAgLSBkaCAtIDQsIGR3LCBkaCkpIHtcbiAgICAgICAgICAgIGV4aXN0aW5nLnJlZnJlc2goKTtcbiAgICAgICAgICAgIG9uQXN5bmNSZWFkeT8uKGN1c3RvbUtleSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgaW1nLnNyYyA9IGN1c3RvbUltYWdlVXJsO1xuICAgICAgcmV0dXJuIHsga2V5OiBjdXN0b21LZXksIHNjYWxlTXVsdDogMC42MiB9O1xuICAgIH1cbiAgfVxuXG4gIC8vIDIuIENsYXNzaWMgZGVmYXVsdCBhZ2VudCArIG9uZSBvZiB0aGUgNCBvcmlnaW5hbCByYXN0ZXIgb3V0Zml0cyA9PiB1c2UgY3Jpc3Agb3JpZ2luYWwgcmFzdGVyIHNwcml0ZSFcbiAgaWYgKGFnZW50LmlkID09PSAnY2xhc3NpY19idW5ueScgJiYgb3V0Zml0LnRleHR1cmVLZXkgJiYgc2NlbmUudGV4dHVyZXMuZXhpc3RzKG91dGZpdC50ZXh0dXJlS2V5KSkge1xuICAgIHJldHVybiB7IGtleTogb3V0Zml0LnRleHR1cmVLZXksIHNjYWxlTXVsdDogMC4zMiAqIG91dGZpdC5zY2FsZUFkanVzdCB9O1xuICB9XG5cbiAgLy8gMy4gUHJvY2VkdXJhbCBjb21wb3NpdGUgZm9yIGFsbCAyNiBhZ2VudHMgXHUwMEQ3IDI4IG91dGZpdHNcbiAgY29uc3QgY29tcEtleSA9IGBwbGF5ZXJfY29tcF8ke2FnZW50LmlkfV8ke291dGZpdC5pZH1gO1xuICBpZiAoIXNjZW5lLnRleHR1cmVzLmV4aXN0cyhjb21wS2V5KSkge1xuICAgIGNvbnN0IGNhbnZhc1RleCA9IHNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcyhjb21wS2V5LCAxNjAsIDE2MCk7XG4gICAgaWYgKGNhbnZhc1RleCkge1xuICAgICAgY29uc3QgY3R4ID0gY2FudmFzVGV4LmdldENvbnRleHQoKTtcbiAgICAgIGRyYXdDYXRCdW5ueVRvQ29udGV4dChjdHgsIDE2MCwgMTYwLCBhZ2VudCwgb3V0Zml0KTtcbiAgICAgIGNhbnZhc1RleC5yZWZyZXNoKCk7XG4gICAgfVxuICB9XG4gIHJldHVybiB7XG4gICAga2V5OiBzY2VuZS50ZXh0dXJlcy5leGlzdHMoY29tcEtleSkgPyBjb21wS2V5IDogJ2NhdGJ1bm55X2NsYXNzaWMnLFxuICAgIHNjYWxlTXVsdDogc2NlbmUudGV4dHVyZXMuZXhpc3RzKGNvbXBLZXkpID8gMC42MiA6IDAuMzIsXG4gIH07XG59XG5cbi8qKlxuICogQ3JlYXRlcyBhIHN0eWxpemVkIGN1dGUgY2FydG9vbiB0b3ktbWVjaCBib3NzIHRleHR1cmUgbWF0Y2hpbmcgYm9zc192YWN1dW0ucG5nJ3Mgc29mdCBwYWludGVybHkgYWVzdGhldGljLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZW5zdXJlQm9zc1RleHR1cmUoc2NlbmU6IFBoYXNlci5TY2VuZSwgYm9zczogQm9zc0RlZik6IHsga2V5OiBzdHJpbmc7IHNjYWxlOiBudW1iZXIgfSB7XG4gIGlmIChib3NzLnVzZVJhc3RlcktleSAmJiBzY2VuZS50ZXh0dXJlcy5leGlzdHMoYm9zcy51c2VSYXN0ZXJLZXkpKSB7XG4gICAgcmV0dXJuIHsga2V5OiBib3NzLnVzZVJhc3RlcktleSwgc2NhbGU6IDAuMzYgfTtcbiAgfVxuXG4gIGNvbnN0IGtleSA9IGBib3NzX3Byb2NfJHtib3NzLmlkfWA7XG4gIGlmIChzY2VuZS50ZXh0dXJlcy5leGlzdHMoa2V5KSkge1xuICAgIHJldHVybiB7IGtleSwgc2NhbGU6IDAuOTIgfTtcbiAgfVxuXG4gIGNvbnN0IHNpemUgPSAyMDA7XG4gIGNvbnN0IGNhbnZhc1RleCA9IHNjZW5lLnRleHR1cmVzLmNyZWF0ZUNhbnZhcyhrZXksIHNpemUsIHNpemUpO1xuICBpZiAoIWNhbnZhc1RleCkge1xuICAgIHJldHVybiB7IGtleTogJ2Jvc3NfdmFjdXVtJywgc2NhbGU6IDAuMzYgfTtcbiAgfVxuICBjb25zdCBjdHggPSBjYW52YXNUZXguZ2V0Q29udGV4dCgpO1xuICBpZiAoIWN0eCkge1xuICAgIHJldHVybiB7IGtleTogJ2Jvc3NfdmFjdXVtJywgc2NhbGU6IDAuMzYgfTtcbiAgfVxuXG4gIGN0eC5jbGVhclJlY3QoMCwgMCwgc2l6ZSwgc2l6ZSk7XG4gIGNvbnN0IGN4ID0gc2l6ZSAvIDI7XG4gIGNvbnN0IGN5ID0gc2l6ZSAvIDIgKyAxMjtcbiAgY29uc3QgT1VUTElORSA9ICcjNGEyODFkJztcblxuICBjdHguc2F2ZSgpO1xuICBjdHgudHJhbnNsYXRlKGN4LCBjeSk7XG4gIGN0eC5saW5lSm9pbiA9ICdyb3VuZCc7XG4gIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcblxuICAvLyBTb2Z0IHBhc3RlbCBnbG93IGhhbG8gYmVoaW5kIGJvc3NcbiAgY29uc3QgZ2xvdyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgwLCAwLCAyMiwgMCwgMCwgODgpO1xuICBnbG93LmFkZENvbG9yU3RvcCgwLCBib3NzLmFjY2VudENvbG9yICsgJzU1Jyk7XG4gIGdsb3cuYWRkQ29sb3JTdG9wKDEsIGJvc3MuYWNjZW50Q29sb3IgKyAnMDAnKTtcbiAgY3R4LmZpbGxTdHlsZSA9IGdsb3c7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LmFyYygwLCAwLCA4OCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZmlsbCgpO1xuXG4gIC8vIEN1dGUgcm91bmRlZCBib3R0b20gaG92ZXItdGhydXN0ZXJzXG4gIGN0eC5maWxsU3R5bGUgPSAnI2M0ZDJkZSc7XG4gIGN0eC5zdHJva2VTdHlsZSA9IE9VVExJTkU7XG4gIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gIGZvciAoY29uc3QgdHggb2YgWy0yOCwgMCwgMjhdKSB7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5lbGxpcHNlKHR4LCA0MiwgMTEsIDgsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyM5ZWY3ZmYnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguZWxsaXBzZSh0eCwgNDQsIDYsIDMuNSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjYzRkMmRlJztcbiAgfVxuXG4gIC8vIEN1dGUgcm91bmRlZCBzaWRlIGJsYXN0ZXJzIC8gd2luZ3MgKG5vIGhhcnNoIGJveHkgcmVjdGFuZ2xlcylcbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gIGZvciAoY29uc3QgZGlyIG9mIFstMSwgMV0pIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoZGlyICogNjYsIDgpO1xuICAgIGlmIChib3NzLmJvZHlTaGFwZSA9PT0gJ2RpYW1vbmQnIHx8IGJvc3MuYm9keVNoYXBlID09PSAnZHJhZ29uJykge1xuICAgICAgLy8gQ3V0ZSByb3VuZGVkIGNhcnRvb24gd2luZyBwb2RzXG4gICAgICBjdHguZmlsbFN0eWxlID0gYm9zcy5zZWNvbmRhcnlDb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5lbGxpcHNlKGRpciAqIDYsIC0xMCwgMjAsIDEzLCBkaXIgKiAtMC4zNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjMyKSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguZWxsaXBzZShkaXIgKiA0LCAtMTQsIDExLCA1LCBkaXIgKiAtMC4zNSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgLy8gUm91bmRlZCBsYXNlciBiYXJyZWxcbiAgICBjdHguZmlsbFN0eWxlID0gJyNjZmRiZTYnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgucm91bmRSZWN0KC0xMiwgLTgsIDI0LCAxNiwgOCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgLy8gTm96emxlIHRpcFxuICAgIGN0eC5maWxsU3R5bGUgPSBib3NzLmFjY2VudENvbG9yO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGRpciAqIDEyLCAwLCA1LjUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgLy8gVG9wIGRlY29yYXRpdmUgZWFycyAvIGNyb3duIC8gaG9ybnMgKHNvZnQgcm91bmRlZCBjYXJ0b29uIGN1cnZlcylcbiAgaWYgKGJvc3MuYm9keVNoYXBlID09PSAnY3Jvd24nIHx8IGJvc3MuYm9keVNoYXBlID09PSAnZHJhZ29uJykge1xuICAgIGN0eC5maWxsU3R5bGUgPSBib3NzLmFjY2VudENvbG9yO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IE9VVExJTkU7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDMuODtcbiAgICBmb3IgKGNvbnN0IGRpciBvZiBbLTEsIDFdKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGRpciAqIDI2LCAtMzQpO1xuICAgICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oZGlyICogNDgsIC02MiwgZGlyICogMzIsIC02Mik7XG4gICAgICBjdHgucXVhZHJhdGljQ3VydmVUbyhkaXIgKiAyMCwgLTU2LCBkaXIgKiAxNCwgLTM4KTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICB9IGVsc2UgaWYgKGJvc3MuYm9keVNoYXBlID09PSAnaGV4Jykge1xuICAgIC8vIEN1dGUgcm91bmRlZCBjcnlzdGFsIGVhcnNcbiAgICBjdHguZmlsbFN0eWxlID0gYm9zcy5hY2NlbnRDb2xvcjtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBPVVRMSU5FO1xuICAgIGN0eC5saW5lV2lkdGggPSAzLjg7XG4gICAgZm9yIChjb25zdCBkaXIgb2YgWy0xLCAxXSkge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmVsbGlwc2UoZGlyICogMzQsIC0zNiwgMTEsIDE2LCBkaXIgKiAwLjQsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gTWFpbiBidWJibHkgdG95LW1lY2ggZG9tZSBjaGFzc2lzXG4gIGN0eC5maWxsU3R5bGUgPSBib3NzLnByaW1hcnlDb2xvcjtcbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDQuNTtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBpZiAoYm9zcy5ib2R5U2hhcGUgPT09ICdzYXVjZXInKSB7XG4gICAgY3R4LmVsbGlwc2UoMCwgLTYsIDYyLCA0MiwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICB9IGVsc2UgaWYgKGJvc3MuYm9keVNoYXBlID09PSAnbWVjaCcpIHtcbiAgICBjdHgucm91bmRSZWN0KC01NiwgLTQ2LCAxMTIsIDg0LCAzNCk7XG4gIH0gZWxzZSBpZiAoYm9zcy5ib2R5U2hhcGUgPT09ICdoZXgnKSB7XG4gICAgY3R4LnJvdW5kUmVjdCgtNTUsIC00NiwgMTEwLCA4MiwgMzgpO1xuICB9IGVsc2Uge1xuICAgIGN0eC5lbGxpcHNlKDAsIC00LCA1OCwgNDgsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgfVxuICBjdHguZmlsbCgpO1xuXG4gIC8vIFBhaW50ZXJseSAzRCBjZWwtc2hhZGluZyBncmFkaWVudCBvdmVyIGNoYXNzaXNcbiAgY29uc3QgZG9tZVNoYWRlID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KC0xOCwgLTI2LCA4LCAwLCAtNCwgNjIpO1xuICBkb21lU2hhZGUuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNDIpJyk7XG4gIGRvbWVTaGFkZS5hZGRDb2xvclN0b3AoMC41NSwgJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMCknKTtcbiAgZG9tZVNoYWRlLmFkZENvbG9yU3RvcCgxLCAncmdiYSg3NCwgNDAsIDI5LCAwLjI4KScpO1xuICBjdHguZmlsbFN0eWxlID0gZG9tZVNoYWRlO1xuICBjdHguZmlsbCgpO1xuICBjdHguc3Ryb2tlKCk7XG5cbiAgLy8gR2xvc3N5IHNwZWN1bGFyIGNyZXNjZW50IGhpZ2hsaWdodCBvbiB1cHBlci1sZWZ0IGRvbWUgKG1hdGNoZXMgYm9zc192YWN1dW0ucG5nKVxuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC40NiknO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKC0yNiwgLTI0LCAxNSwgNywgLTAuNTIsIDAsIE1hdGguUEkgKiAyKTtcbiAgY3R4LmZpbGwoKTtcblxuICAvLyBJY29uaWMgc2lsdmVyLWJsdWUgbWV0YWxsaWMgYnVtcGVyIHJpbmcgYXJvdW5kIGxvd2VyIHdhaXN0IChlY2hvZXMgYm9zc192YWN1dW0ucG5nISlcbiAgY29uc3QgcmluZ0dyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgOCwgMCwgMzgpO1xuICByaW5nR3JhZC5hZGRDb2xvclN0b3AoMCwgJyNlZWY1ZmMnKTtcbiAgcmluZ0dyYWQuYWRkQ29sb3JTdG9wKDAuNSwgJyNjNGQ0ZTMnKTtcbiAgcmluZ0dyYWQuYWRkQ29sb3JTdG9wKDEsICcjOGVhM2I4Jyk7XG4gIGN0eC5maWxsU3R5bGUgPSByaW5nR3JhZDtcbiAgY3R4LnN0cm9rZVN0eWxlID0gT1VUTElORTtcbiAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LmVsbGlwc2UoMCwgMjIsIDY0LCAyMSwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZmlsbCgpO1xuICBjdHguc3Ryb2tlKCk7XG5cbiAgLy8gQ3V0ZSBhY2NlbnQgc2VhbSBib2x0cyBvbiBidW1wZXJcbiAgY3R4LmZpbGxTdHlsZSA9IGJvc3Muc2Vjb25kYXJ5Q29sb3I7XG4gIGZvciAoY29uc3QgYnggb2YgWy00MiwgLTE2LCAxNiwgNDJdKSB7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoYngsIDI1LCAzLjYsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICB9XG5cbiAgLy8gRGFyayByb3VuZGVkIGdsb3NzeSB2aXNvciBtYXNrIGZvciBleWVzIChtYXRjaGVzIGJvc3NfdmFjdXVtLnBuZyEpXG4gIGN0eC5maWxsU3R5bGUgPSAnIzMzMjkzOCc7XG4gIGN0eC5zdHJva2VTdHlsZSA9IE9VVExJTkU7XG4gIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LnJvdW5kUmVjdCgtMzYsIC0xOCwgNzIsIDI2LCAxMyk7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBFeHByZXNzaXZlIGdsb3dpbmcgY2FydG9vbiBleWVzIHdpdGggY3V0ZSBhbmdyeSBzbGFudCAmIHdoaXRlIHNoaW5lXG4gIGNvbnN0IGRyYXdCb3NzRXllID0gKGRpcjogbnVtYmVyKSA9PiB7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHgudHJhbnNsYXRlKGRpciAqIDE2LCAtNSk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGJvc3MuZXllQ29sb3I7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5lbGxpcHNlKDAsIDEsIDEwLjUsIDcuNSwgZGlyICogLTAuMTgsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIC8vIEN1dGUgc3BlY3VsYXIgc2hpbmVcbiAgICBjdHguZmlsbFN0eWxlID0gJyNmZmZmZmYnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKC0zLCAtMiwgMi44LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9O1xuICBkcmF3Qm9zc0V5ZSgtMSk7XG4gIGRyYXdCb3NzRXllKDEpO1xuXG4gIC8vIEljb25pYyBjb25jZW50cmljIHllbGxvdy1hbmQtY29yYWwgc3RvbXAgdGFyZ2V0IGJ1dHRvbiBvbiB0b3AhXG4gIGN0eC5maWxsU3R5bGUgPSAnI2ZmZTA1Mic7XG4gIGN0eC5zdHJva2VTdHlsZSA9IE9VVExJTkU7XG4gIGN0eC5saW5lV2lkdGggPSA0O1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKDAsIC00OSwgMjUsIDEzLCAwLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG4gIGN0eC5zdHJva2UoKTtcblxuICBjdHguZmlsbFN0eWxlID0gJyNmZjZiNGEnO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5lbGxpcHNlKDAsIC01MSwgMTYsIDgsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgY3R4LmZpbGwoKTtcbiAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgY3R4LnN0cm9rZSgpO1xuXG4gIGN0eC5maWxsU3R5bGUgPSAnI2ZmZjM5ZSc7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LmVsbGlwc2UoMCwgLTUyLCA3LjUsIDMuOCwgMCwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguZmlsbCgpO1xuXG4gIGN0eC5yZXN0b3JlKCk7XG4gIGNhbnZhc1RleC5yZWZyZXNoKCk7XG4gIHJldHVybiB7IGtleSwgc2NhbGU6IDAuODggfTtcbn1cblxuLy8gQ2FjaGVkIHByZXZpZXcgdGh1bWJuYWlscyBmb3IgU2hvcCBVSSBjYXJkc1xuY29uc3QgcHJldmlld0NhY2hlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEFnZW50UHJldmlld0RhdGFVcmwoYWdlbnQ6IEFnZW50RGVmLCBjdXN0b21Vcmw/OiBzdHJpbmcgfCBudWxsKTogc3RyaW5nIHtcbiAgaWYgKGFnZW50LmlzQ3VzdG9tICYmIGN1c3RvbVVybCkge1xuICAgIHJldHVybiBjdXN0b21Vcmw7XG4gIH1cbiAgY29uc3QgY2FjaGVLZXkgPSBgYWdlbnRfJHthZ2VudC5pZH1gO1xuICBjb25zdCBjYWNoZWQgPSBwcmV2aWV3Q2FjaGUuZ2V0KGNhY2hlS2V5KTtcbiAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcblxuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgY2FudmFzLndpZHRoID0gOTY7XG4gIGNhbnZhcy5oZWlnaHQgPSA5NjtcbiAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gIGRyYXdDYXRCdW5ueVRvQ29udGV4dChjdHgsIDk2LCA5NiwgYWdlbnQsIG51bGwpO1xuICB0cnkge1xuICAgIGNvbnN0IHVybCA9IGNhbnZhcy50b0RhdGFVUkwoJ2ltYWdlL3BuZycpO1xuICAgIHByZXZpZXdDYWNoZS5zZXQoY2FjaGVLZXksIHVybCk7XG4gICAgcmV0dXJuIHVybDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuICcnO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRPdXRmaXRQcmV2aWV3RGF0YVVybChvdXRmaXQ6IE91dGZpdERlZik6IHN0cmluZyB7XG4gIGlmIChvdXRmaXQuaW1hZ2VQYXRoKSByZXR1cm4gb3V0Zml0LmltYWdlUGF0aDtcbiAgY29uc3QgY2FjaGVLZXkgPSBgb3V0Zml0XyR7b3V0Zml0LmlkfWA7XG4gIGNvbnN0IGNhY2hlZCA9IHByZXZpZXdDYWNoZS5nZXQoY2FjaGVLZXkpO1xuICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuXG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICBjYW52YXMud2lkdGggPSA5NjtcbiAgY2FudmFzLmhlaWdodCA9IDk2O1xuICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgZHJhd0NhdEJ1bm55VG9Db250ZXh0KGN0eCwgOTYsIDk2LCBBR0VOVFMuY2xhc3NpY19idW5ueSwgb3V0Zml0KTtcbiAgdHJ5IHtcbiAgICBjb25zdCB1cmwgPSBjYW52YXMudG9EYXRhVVJMKCdpbWFnZS9wbmcnKTtcbiAgICBwcmV2aWV3Q2FjaGUuc2V0KGNhY2hlS2V5LCB1cmwpO1xuICAgIHJldHVybiB1cmw7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAnJztcbiAgfVxufVxuIiwgImltcG9ydCB7IGF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQge1xuICBBR0VOVFMsXG4gIEFHRU5UX09SREVSLFxuICBCQVRUTEVfUEFTU19USUVSUyxcbiAgQlBfTUFYX1RJRVIsXG4gIEJQX1BSRU1JVU1fUFJJQ0UsXG4gIEJQX1hQX1BFUl9USUVSLFxuICBnZXRCYXR0bGVQYXNzVGllcixcbiAgZ2V0WHBGb3JMZXZlbCxcbiAgT1VURklUUyxcbiAgT1VURklUX09SREVSLFxuICBSQVJJVFlfQ09MT1JTLFxuICBSQVJJVFlfTEFCRUxTLFxuICBXRUFQT05TLFxuICBXRUFQT05fT1JERVIsXG59IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB7XG4gIGJ1eUJhdHRsZVBhc3NQcmVtaXVtLFxuICBjbGFpbUFsbEF2YWlsYWJsZUJhdHRsZVBhc3MsXG4gIGNsYWltQmF0dGxlUGFzc1Jld2FyZCxcbiAgY291bnRVbmNsYWltZWRCYXR0bGVQYXNzUmV3YXJkcyxcbiAgZ2V0U2F2ZSxcbiAgcGVyc2lzdFNhdmUsXG4gIHNldEN1c3RvbUFnZW50SW1hZ2UsXG59IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHtcbiAgZ2V0QWdlbnRQcmV2aWV3RGF0YVVybCxcbiAgZ2V0T3V0Zml0UHJldmlld0RhdGFVcmwsXG4gIGxvYWRBbmRSZXNpemVDdXN0b21JbWFnZSxcbn0gZnJvbSAnLi9wcm9jZWR1cmFsQXJ0JztcbmltcG9ydCB7IEFnZW50SWQsIE91dGZpdElkLCBXZWFwb25JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgdHlwZSBTaG9wVGFiID0gJ3dlYXBvbnMnIHwgJ291dGZpdHMnIHwgJ2FnZW50cycgfCAnYmF0dGxlcGFzcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hvcENhbGxiYWNrcyB7XG4gIG9uRXF1aXBtZW50Q2hhbmdlZD86ICgpID0+IHZvaWQ7XG4gIG9uQ2xvc2U/OiAoKSA9PiB2b2lkO1xufVxuXG5jbGFzcyBTaG9wVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBvdmVybGF5RWw6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZ3JpZEVsOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNvaW5zRWw6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGV2ZWxQaWxsRWw6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdGFiV2VhcG9uc0VsOiBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRhYk91dGZpdHNFbDogSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0YWJBZ2VudHNFbDogSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0YWJCYXR0bGVQYXNzRWw6IEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2xvc2VCdG5FbDogSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjdXN0b21GaWxlSW5wdXQ6IEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGFjdGl2ZVRhYjogU2hvcFRhYiA9ICd3ZWFwb25zJztcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IFNob3BDYWxsYmFja3MgPSB7fTtcbiAgcHJpdmF0ZSBpc09wZW5GbGFnID0gZmFsc2U7XG4gIHByaXZhdGUgaW5pdGlhbGl6ZWQgPSBmYWxzZTtcblxuICBpbml0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmluaXRpYWxpemVkKSByZXR1cm47XG4gICAgdGhpcy5pbml0aWFsaXplZCA9IHRydWU7XG5cbiAgICB0aGlzLm92ZXJsYXlFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLW92ZXJsYXknKTtcbiAgICB0aGlzLmdyaWRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLWdyaWQnKTtcbiAgICB0aGlzLmNvaW5zRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hvcC1jb2lucy1jb3VudCcpO1xuICAgIHRoaXMubGV2ZWxQaWxsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hvcC1sZXZlbC1waWxsJyk7XG4gICAgdGhpcy50YWJXZWFwb25zRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLXdlYXBvbnMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGw7XG4gICAgdGhpcy50YWJPdXRmaXRzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLW91dGZpdHMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGw7XG4gICAgdGhpcy50YWJBZ2VudHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItYWdlbnRzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgIHRoaXMudGFiQmF0dGxlUGFzc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi1iYXR0bGVwYXNzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgIHRoaXMuY2xvc2VCdG5FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLWNsb3NlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICB0aGlzLmN1c3RvbUZpbGVJbnB1dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjdXN0b20tYWdlbnQtZmlsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuXG4gICAgdGhpcy50YWJXZWFwb25zRWw/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYWN0aXZlVGFiID0gJ3dlYXBvbnMnO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMudGFiT3V0Zml0c0VsPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmFjdGl2ZVRhYiA9ICdvdXRmaXRzJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRhYkFnZW50c0VsPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmFjdGl2ZVRhYiA9ICdhZ2VudHMnO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMudGFiQmF0dGxlUGFzc0VsPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmFjdGl2ZVRhYiA9ICdiYXR0bGVwYXNzJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNsb3NlQnRuRWw/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuY2xvc2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY3VzdG9tRmlsZUlucHV0Py5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBmaWxlID0gdGhpcy5jdXN0b21GaWxlSW5wdXQ/LmZpbGVzPy5bMF07XG4gICAgICBpZiAoIWZpbGUpIHJldHVybjtcbiAgICAgIGNvbnN0IHJlc2l6ZWQgPSBhd2FpdCBsb2FkQW5kUmVzaXplQ3VzdG9tSW1hZ2UoZmlsZSk7XG4gICAgICBpZiAodGhpcy5jdXN0b21GaWxlSW5wdXQpIHRoaXMuY3VzdG9tRmlsZUlucHV0LnZhbHVlID0gJyc7XG4gICAgICBpZiAocmVzaXplZCkge1xuICAgICAgICBzZXRDdXN0b21BZ2VudEltYWdlKHJlc2l6ZWQpO1xuICAgICAgICBhdWRpby5wbGF5KCdzZnhfYnV5JywgMC41NSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRXF1aXBtZW50Q2hhbmdlZD8uKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBpc09wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuaXNPcGVuRmxhZztcbiAgfVxuXG4gIGNsZWFyQ2FsbGJhY2tzKCk6IHZvaWQge1xuICAgIHRoaXMuY2FsbGJhY2tzID0ge307XG4gIH1cblxuICBvcGVuKGNhbGxiYWNrczogU2hvcENhbGxiYWNrcyA9IHt9LCBpbml0aWFsVGFiPzogU2hvcFRhYik6IHZvaWQge1xuICAgIHRoaXMuaW5pdCgpO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIGlmIChpbml0aWFsVGFiKSB0aGlzLmFjdGl2ZVRhYiA9IGluaXRpYWxUYWI7XG4gICAgdGhpcy5pc09wZW5GbGFnID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMub3ZlcmxheUVsPy5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gIH1cblxuICBjbG9zZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNPcGVuRmxhZykgcmV0dXJuO1xuICAgIHRoaXMuaXNPcGVuRmxhZyA9IGZhbHNlO1xuICAgIHRoaXMub3ZlcmxheUVsPy5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgY29uc3QgY2IgPSB0aGlzLmNhbGxiYWNrcy5vbkNsb3NlO1xuICAgIHRoaXMuY2FsbGJhY2tzID0ge307XG4gICAgaWYgKGNiKSBjYigpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc2F2ZSA9IGdldFNhdmUoKTtcbiAgICBpZiAodGhpcy5jb2luc0VsKSB7XG4gICAgICB0aGlzLmNvaW5zRWwudGV4dENvbnRlbnQgPSBTdHJpbmcoc2F2ZS5jb2lucyk7XG4gICAgfVxuICAgIGlmICh0aGlzLmxldmVsUGlsbEVsKSB7XG4gICAgICBjb25zdCByZXEgPSBnZXRYcEZvckxldmVsKHNhdmUubGV2ZWwpO1xuICAgICAgdGhpcy5sZXZlbFBpbGxFbC50ZXh0Q29udGVudCA9IGBcdTA0MjNcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NEMgJHtzYXZlLmxldmVsfSBcdTIwMjIgJHtzYXZlLnhwfS8ke3JlcX0gWFAgXHUyMDIyIFx1MDQyMFx1MDQzNVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzNCBcdTA0NERcdTA0NDJcdTA0MzBcdTA0MzZcdTA0MzA6ICR7c2F2ZS5tYXhGbG9vclJlYWNoZWR9LzQwYDtcbiAgICB9XG5cbiAgICB0aGlzLnRhYldlYXBvbnNFbD8uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5hY3RpdmVUYWIgPT09ICd3ZWFwb25zJyk7XG4gICAgdGhpcy50YWJPdXRmaXRzRWw/LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuYWN0aXZlVGFiID09PSAnb3V0Zml0cycpO1xuICAgIHRoaXMudGFiQWdlbnRzRWw/LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuYWN0aXZlVGFiID09PSAnYWdlbnRzJyk7XG4gICAgdGhpcy50YWJCYXR0bGVQYXNzRWw/LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuYWN0aXZlVGFiID09PSAnYmF0dGxlcGFzcycpO1xuXG4gICAgLy8gVXBkYXRlIEJhdHRsZSBQYXNzIHVuY2xhaW1lZCBub3RpZmljYXRpb24gYmFkZ2VcbiAgICBpZiAodGhpcy50YWJCYXR0bGVQYXNzRWwpIHtcbiAgICAgIGNvbnN0IHVuY2xhaW1lZCA9IGNvdW50VW5jbGFpbWVkQmF0dGxlUGFzc1Jld2FyZHMoKTtcbiAgICAgIGNvbnN0IGV4aXN0aW5nQmFkZ2UgPSB0aGlzLnRhYkJhdHRsZVBhc3NFbC5xdWVyeVNlbGVjdG9yKCcudGFiLWJhZGdlJyk7XG4gICAgICBpZiAodW5jbGFpbWVkID4gMCkge1xuICAgICAgICBpZiAoZXhpc3RpbmdCYWRnZSkge1xuICAgICAgICAgIGV4aXN0aW5nQmFkZ2UudGV4dENvbnRlbnQgPSBTdHJpbmcodW5jbGFpbWVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBiYWRnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgICBiYWRnZS5jbGFzc05hbWUgPSAndGFiLWJhZGdlJztcbiAgICAgICAgICBiYWRnZS50ZXh0Q29udGVudCA9IFN0cmluZyh1bmNsYWltZWQpO1xuICAgICAgICAgIHRoaXMudGFiQmF0dGxlUGFzc0VsLmFwcGVuZENoaWxkKGJhZGdlKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChleGlzdGluZ0JhZGdlKSB7XG4gICAgICAgIGV4aXN0aW5nQmFkZ2UucmVtb3ZlKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmdyaWRFbCkgcmV0dXJuO1xuICAgIHRoaXMuZ3JpZEVsLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuZ3JpZEVsLmNsYXNzTGlzdC50b2dnbGUoJ2JwLW1vZGUnLCB0aGlzLmFjdGl2ZVRhYiA9PT0gJ2JhdHRsZXBhc3MnKTtcblxuICAgIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ3dlYXBvbnMnKSB7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIFdFQVBPTl9PUkRFUikge1xuICAgICAgICB0aGlzLmdyaWRFbC5hcHBlbmRDaGlsZCh0aGlzLmJ1aWxkV2VhcG9uQ2FyZChpZCkpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5hY3RpdmVUYWIgPT09ICdvdXRmaXRzJykge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBPVVRGSVRfT1JERVIpIHtcbiAgICAgICAgdGhpcy5ncmlkRWwuYXBwZW5kQ2hpbGQodGhpcy5idWlsZE91dGZpdENhcmQoaWQpKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnYWdlbnRzJykge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBBR0VOVF9PUkRFUikge1xuICAgICAgICB0aGlzLmdyaWRFbC5hcHBlbmRDaGlsZCh0aGlzLmJ1aWxkQWdlbnRDYXJkKGlkKSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVuZGVyQmF0dGxlUGFzcyh0aGlzLmdyaWRFbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdlYXBvbkNhcmQoaWQ6IFdlYXBvbklkKTogSFRNTEVsZW1lbnQge1xuICAgIGNvbnN0IGRlZiA9IFdFQVBPTlNbaWRdO1xuICAgIGNvbnN0IHNhdmUgPSBnZXRTYXZlKCk7XG4gICAgY29uc3Qgb3duZWQgPSBzYXZlLnVubG9ja2VkV2VhcG9ucy5pbmNsdWRlcyhpZCk7XG4gICAgY29uc3QgZXF1aXBwZWQgPSBzYXZlLmVxdWlwcGVkV2VhcG9uID09PSBpZDtcblxuICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjYXJkLmNsYXNzTmFtZSA9IGBzaG9wLWNhcmQke2VxdWlwcGVkID8gJyBlcXVpcHBlZCcgOiAnJ31gO1xuXG4gICAgY29uc3QgdG9wID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdG9wLmNsYXNzTmFtZSA9ICdzaG9wLWNhcmQtdG9wJztcblxuICAgIGNvbnN0IGljb25Cb3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBpY29uQm94LmNsYXNzTmFtZSA9ICdzaG9wLWljb24tYm94JztcbiAgICBjb25zdCBiYWRnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJhZGdlLmNsYXNzTmFtZSA9ICdzaG9wLXdlYXBvbi1iYWRnZSc7XG4gICAgYmFkZ2Uuc3R5bGUuYmFja2dyb3VuZCA9IGRlZi5iYWRnZUJnO1xuICAgIGJhZGdlLnRleHRDb250ZW50ID0gZGVmLnN5bWJvbDtcbiAgICBpY29uQm94LmFwcGVuZENoaWxkKGJhZGdlKTtcblxuICAgIGNvbnN0IGluZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBpbmZvLmNsYXNzTmFtZSA9ICdzaG9wLWNhcmQtaW5mbyc7XG5cbiAgICBjb25zdCBoZWFkZXJSb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBoZWFkZXJSb3cuY2xhc3NOYW1lID0gJ3Nob3AtY2FyZC1oZWFkZXItcm93JztcbiAgICBjb25zdCByYXJpdHlUYWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgcmFyaXR5VGFnLmNsYXNzTmFtZSA9ICdyYXJpdHktdGFnJztcbiAgICByYXJpdHlUYWcuc3R5bGUuYmFja2dyb3VuZCA9IFJBUklUWV9DT0xPUlNbZGVmLnJhcml0eV07XG4gICAgcmFyaXR5VGFnLnRleHRDb250ZW50ID0gUkFSSVRZX0xBQkVMU1tkZWYucmFyaXR5XTtcbiAgICBoZWFkZXJSb3cuYXBwZW5kQ2hpbGQocmFyaXR5VGFnKTtcblxuICAgIGNvbnN0IG5hbWVFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIG5hbWVFbC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLW5hbWUnO1xuICAgIG5hbWVFbC50ZXh0Q29udGVudCA9IGRlZi5uYW1lO1xuICAgIGNvbnN0IGRlc2NFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRlc2NFbC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLWRlc2MnO1xuICAgIGRlc2NFbC50ZXh0Q29udGVudCA9IGRlZi5kZXNjO1xuXG4gICAgaW5mby5hcHBlbmRDaGlsZChoZWFkZXJSb3cpO1xuICAgIGluZm8uYXBwZW5kQ2hpbGQobmFtZUVsKTtcbiAgICBpbmZvLmFwcGVuZENoaWxkKGRlc2NFbCk7XG5cbiAgICB0b3AuYXBwZW5kQ2hpbGQoaWNvbkJveCk7XG4gICAgdG9wLmFwcGVuZENoaWxkKGluZm8pO1xuICAgIGNhcmQuYXBwZW5kQ2hpbGQodG9wKTtcblxuICAgIGNvbnN0IHN0YXRzRWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBzdGF0c0VsLmNsYXNzTmFtZSA9ICdzaG9wLWNhcmQtc3RhdHMnO1xuICAgIGNvbnN0IHJhdGUgPSAoMTAwMCAvIGRlZi5jb29sZG93bk1zKS50b0ZpeGVkKDEpO1xuICAgIHN0YXRzRWwudGV4dENvbnRlbnQgPSBgXHUwNDIzXHUwNDQwXHUwNDNFXHUwNDNEOiAke2RlZi5kYW1hZ2V9IFx1MjAyMiBcdTA0MjFcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDAuOiAke3JhdGV9L1x1MDQ0MWA7XG4gICAgY2FyZC5hcHBlbmRDaGlsZChzdGF0c0VsKTtcblxuICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgaWYgKGVxdWlwcGVkKSB7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3Nob3AtYWN0aW9uLWJ0biBlcXVpcHBlZCc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSAnXHUwNDEyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDNFJztcbiAgICAgIGJ0bi5kaXNhYmxlZCA9IHRydWU7XG4gICAgfSBlbHNlIGlmIChvd25lZCkge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gZXF1aXAnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gJ1x1MDQxMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0Qyc7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNhdmUuZXF1aXBwZWRXZWFwb24gPSBpZDtcbiAgICAgICAgcGVyc2lzdFNhdmUoKTtcbiAgICAgICAgYXVkaW8ucGxheSgnc2Z4X2NvaW4nLCAwLjQpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkVxdWlwbWVudENoYW5nZWQ/LigpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChkZWYuYnBPbmx5KSB7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3Nob3AtYWN0aW9uLWJ0biBicC1sb2NrZWQnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gJ1x1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMCBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwJztcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hY3RpdmVUYWIgPSAnYmF0dGxlcGFzcyc7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gYnV5JztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGBcdTA0MUFcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMgXHUyMDE0ICR7ZGVmLnByaWNlfSBcdUQ4M0VcdURENTVgO1xuICAgICAgYnRuLmRpc2FibGVkID0gc2F2ZS5jb2lucyA8IGRlZi5wcmljZTtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgaWYgKHNhdmUuY29pbnMgPCBkZWYucHJpY2UpIHJldHVybjtcbiAgICAgICAgc2F2ZS5jb2lucyAtPSBkZWYucHJpY2U7XG4gICAgICAgIHNhdmUudW5sb2NrZWRXZWFwb25zLnB1c2goaWQpO1xuICAgICAgICBzYXZlLmVxdWlwcGVkV2VhcG9uID0gaWQ7XG4gICAgICAgIHBlcnNpc3RTYXZlKCk7XG4gICAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9idXknLCAwLjU1KTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25FcXVpcG1lbnRDaGFuZ2VkPy4oKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNhcmQuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICByZXR1cm4gY2FyZDtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRPdXRmaXRDYXJkKGlkOiBPdXRmaXRJZCk6IEhUTUxFbGVtZW50IHtcbiAgICBjb25zdCBkZWYgPSBPVVRGSVRTW2lkXTtcbiAgICBjb25zdCBzYXZlID0gZ2V0U2F2ZSgpO1xuICAgIGNvbnN0IG93bmVkID0gc2F2ZS51bmxvY2tlZE91dGZpdHMuaW5jbHVkZXMoaWQpO1xuICAgIGNvbnN0IGVxdWlwcGVkID0gc2F2ZS5lcXVpcHBlZE91dGZpdCA9PT0gaWQ7XG5cbiAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY2FyZC5jbGFzc05hbWUgPSBgc2hvcC1jYXJkJHtlcXVpcHBlZCA/ICcgZXF1aXBwZWQnIDogJyd9YDtcblxuICAgIGNvbnN0IHRvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRvcC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLXRvcCc7XG5cbiAgICBjb25zdCBpY29uQm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaWNvbkJveC5jbGFzc05hbWUgPSAnc2hvcC1pY29uLWJveCc7XG4gICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgaW1nLnNyYyA9IGdldE91dGZpdFByZXZpZXdEYXRhVXJsKGRlZik7XG4gICAgaW1nLmFsdCA9IGRlZi5uYW1lO1xuICAgIGlmIChpZCA9PT0gJ2JpcmQnKSB7XG4gICAgICBpbWcuc3R5bGUub2JqZWN0Rml0ID0gJ2NvdmVyJztcbiAgICAgIGltZy5zdHlsZS5vYmplY3RQb3NpdGlvbiA9ICdjZW50ZXIgYm90dG9tJztcbiAgICB9XG4gICAgaWNvbkJveC5hcHBlbmRDaGlsZChpbWcpO1xuXG4gICAgY29uc3QgaW5mbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGluZm8uY2xhc3NOYW1lID0gJ3Nob3AtY2FyZC1pbmZvJztcbiAgICBjb25zdCBoZWFkZXJSb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBoZWFkZXJSb3cuY2xhc3NOYW1lID0gJ3Nob3AtY2FyZC1oZWFkZXItcm93JztcbiAgICBjb25zdCByYXJpdHlUYWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgcmFyaXR5VGFnLmNsYXNzTmFtZSA9ICdyYXJpdHktdGFnJztcbiAgICByYXJpdHlUYWcuc3R5bGUuYmFja2dyb3VuZCA9IFJBUklUWV9DT0xPUlNbZGVmLnJhcml0eV07XG4gICAgcmFyaXR5VGFnLnRleHRDb250ZW50ID0gUkFSSVRZX0xBQkVMU1tkZWYucmFyaXR5XTtcbiAgICBoZWFkZXJSb3cuYXBwZW5kQ2hpbGQocmFyaXR5VGFnKTtcblxuICAgIGNvbnN0IG5hbWVFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIG5hbWVFbC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLW5hbWUnO1xuICAgIG5hbWVFbC50ZXh0Q29udGVudCA9IGRlZi5uYW1lO1xuICAgIGNvbnN0IGRlc2NFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRlc2NFbC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLWRlc2MnO1xuICAgIGRlc2NFbC50ZXh0Q29udGVudCA9IGRlZi5kZXNjO1xuICAgIGluZm8uYXBwZW5kQ2hpbGQoaGVhZGVyUm93KTtcbiAgICBpbmZvLmFwcGVuZENoaWxkKG5hbWVFbCk7XG4gICAgaW5mby5hcHBlbmRDaGlsZChkZXNjRWwpO1xuXG4gICAgdG9wLmFwcGVuZENoaWxkKGljb25Cb3gpO1xuICAgIHRvcC5hcHBlbmRDaGlsZChpbmZvKTtcbiAgICBjYXJkLmFwcGVuZENoaWxkKHRvcCk7XG5cbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgIGlmIChlcXVpcHBlZCkge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gZXF1aXBwZWQnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gJ1x1MDQxRFx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzRSc7XG4gICAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAob3duZWQpIHtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGVxdWlwJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdTA0MURcdTA0MzBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0NEMnO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzYXZlLmVxdWlwcGVkT3V0Zml0ID0gaWQ7XG4gICAgICAgIHBlcnNpc3RTYXZlKCk7XG4gICAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9jb2luJywgMC40KTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25FcXVpcG1lbnRDaGFuZ2VkPy4oKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoZGVmLmJwT25seSkge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gYnAtbG9ja2VkJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdTA0MURcdTA0MzBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDQyXHUwNDQyXHUwNDNCLVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMCc7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYWN0aXZlVGFiID0gJ2JhdHRsZXBhc3MnO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGJ1eSc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBgXHUwNDFBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDIFx1MjAxNCAke2RlZi5wcmljZX0gXHVEODNFXHVERDU1YDtcbiAgICAgIGJ0bi5kaXNhYmxlZCA9IHNhdmUuY29pbnMgPCBkZWYucHJpY2U7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmIChzYXZlLmNvaW5zIDwgZGVmLnByaWNlKSByZXR1cm47XG4gICAgICAgIHNhdmUuY29pbnMgLT0gZGVmLnByaWNlO1xuICAgICAgICBzYXZlLnVubG9ja2VkT3V0Zml0cy5wdXNoKGlkKTtcbiAgICAgICAgc2F2ZS5lcXVpcHBlZE91dGZpdCA9IGlkO1xuICAgICAgICBwZXJzaXN0U2F2ZSgpO1xuICAgICAgICBhdWRpby5wbGF5KCdzZnhfYnV5JywgMC41NSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRXF1aXBtZW50Q2hhbmdlZD8uKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBjYXJkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgcmV0dXJuIGNhcmQ7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQWdlbnRDYXJkKGlkOiBBZ2VudElkKTogSFRNTEVsZW1lbnQge1xuICAgIGNvbnN0IGRlZiA9IEFHRU5UU1tpZF07XG4gICAgY29uc3Qgc2F2ZSA9IGdldFNhdmUoKTtcbiAgICBjb25zdCBvd25lZCA9IHNhdmUudW5sb2NrZWRBZ2VudHMuaW5jbHVkZXMoaWQpO1xuICAgIGNvbnN0IGVxdWlwcGVkID0gc2F2ZS5lcXVpcHBlZEFnZW50ID09PSBpZDtcblxuICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjYXJkLmNsYXNzTmFtZSA9IGBzaG9wLWNhcmQke2VxdWlwcGVkID8gJyBlcXVpcHBlZCcgOiAnJ30ke2RlZi5pc0N1c3RvbSA/ICcgY3VzdG9tLWNhcmQnIDogJyd9YDtcblxuICAgIGNvbnN0IHRvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRvcC5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLXRvcCc7XG5cbiAgICBjb25zdCBpY29uQm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaWNvbkJveC5jbGFzc05hbWUgPSAnc2hvcC1pY29uLWJveCc7XG4gICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgaW1nLnNyYyA9IGdldEFnZW50UHJldmlld0RhdGFVcmwoZGVmLCBzYXZlLmN1c3RvbUFnZW50SW1hZ2UpO1xuICAgIGltZy5hbHQgPSBkZWYubmFtZTtcbiAgICBpY29uQm94LmFwcGVuZENoaWxkKGltZyk7XG5cbiAgICBjb25zdCBpbmZvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaW5mby5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLWluZm8nO1xuICAgIGNvbnN0IGhlYWRlclJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGhlYWRlclJvdy5jbGFzc05hbWUgPSAnc2hvcC1jYXJkLWhlYWRlci1yb3cnO1xuICAgIGNvbnN0IHJhcml0eVRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICByYXJpdHlUYWcuY2xhc3NOYW1lID0gJ3Jhcml0eS10YWcnO1xuICAgIHJhcml0eVRhZy5zdHlsZS5iYWNrZ3JvdW5kID0gUkFSSVRZX0NPTE9SU1tkZWYucmFyaXR5XTtcbiAgICByYXJpdHlUYWcudGV4dENvbnRlbnQgPSBkZWYuaXNDdXN0b20gPyAnXHUwNDIxXHUwNDEyXHUwNDFFXHUwNDE5IFx1MDQyMVx1MDQxQVx1MDQxOFx1MDQxRCcgOiBSQVJJVFlfTEFCRUxTW2RlZi5yYXJpdHldO1xuICAgIGhlYWRlclJvdy5hcHBlbmRDaGlsZChyYXJpdHlUYWcpO1xuXG4gICAgY29uc3QgbmFtZUVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgbmFtZUVsLmNsYXNzTmFtZSA9ICdzaG9wLWNhcmQtbmFtZSc7XG4gICAgbmFtZUVsLnRleHRDb250ZW50ID0gZGVmLm5hbWU7XG4gICAgY29uc3QgZGVzY0VsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZGVzY0VsLmNsYXNzTmFtZSA9ICdzaG9wLWNhcmQtZGVzYyc7XG4gICAgZGVzY0VsLnRleHRDb250ZW50ID0gZGVmLmRlc2M7XG5cbiAgICBpbmZvLmFwcGVuZENoaWxkKGhlYWRlclJvdyk7XG4gICAgaW5mby5hcHBlbmRDaGlsZChuYW1lRWwpO1xuICAgIGluZm8uYXBwZW5kQ2hpbGQoZGVzY0VsKTtcblxuICAgIHRvcC5hcHBlbmRDaGlsZChpY29uQm94KTtcbiAgICB0b3AuYXBwZW5kQ2hpbGQoaW5mbyk7XG4gICAgY2FyZC5hcHBlbmRDaGlsZCh0b3ApO1xuXG4gICAgY29uc3QgYnRuUm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYnRuUm93LmNsYXNzTmFtZSA9ICdzaG9wLWJ0bi1yb3cnO1xuXG4gICAgaWYgKGRlZi5pc0N1c3RvbSkge1xuICAgICAgY29uc3QgdXBsb2FkQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICB1cGxvYWRCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgdXBsb2FkQnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gdXBsb2FkJztcbiAgICAgIHVwbG9hZEJ0bi50ZXh0Q29udGVudCA9IHNhdmUuY3VzdG9tQWdlbnRJbWFnZSA/ICdcdTA0MTdcdTA0MzBcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDQ0XHUwNDNFXHUwNDQyXHUwNDNFJyA6ICdcdTA0MTdcdTA0MzBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDQ0XHUwNDNFXHUwNDQyXHUwNDNFJztcbiAgICAgIHVwbG9hZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jdXN0b21GaWxlSW5wdXQ/LmNsaWNrKCk7XG4gICAgICB9KTtcbiAgICAgIGJ0blJvdy5hcHBlbmRDaGlsZCh1cGxvYWRCdG4pO1xuXG4gICAgICBjb25zdCBzZWxlY3RCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHNlbGVjdEJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBpZiAoZXF1aXBwZWQpIHtcbiAgICAgICAgc2VsZWN0QnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gZXF1aXBwZWQnO1xuICAgICAgICBzZWxlY3RCdG4udGV4dENvbnRlbnQgPSAnXHUwNDEyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDNEJztcbiAgICAgICAgc2VsZWN0QnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNlbGVjdEJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGVxdWlwJztcbiAgICAgICAgc2VsZWN0QnRuLnRleHRDb250ZW50ID0gJ1x1MDQxMlx1MDQ0Qlx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0Qyc7XG4gICAgICAgIHNlbGVjdEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICBzYXZlLmVxdWlwcGVkQWdlbnQgPSBpZDtcbiAgICAgICAgICBwZXJzaXN0U2F2ZSgpO1xuICAgICAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9jb2luJywgMC40KTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkVxdWlwbWVudENoYW5nZWQ/LigpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgYnRuUm93LmFwcGVuZENoaWxkKHNlbGVjdEJ0bik7XG4gICAgICBjYXJkLmFwcGVuZENoaWxkKGJ0blJvdyk7XG4gICAgICByZXR1cm4gY2FyZDtcbiAgICB9XG5cbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgIGlmIChlcXVpcHBlZCkge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gZXF1aXBwZWQnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gJ1x1MDQxMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzNVx1MDQzRCc7XG4gICAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAob3duZWQpIHtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGVxdWlwJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdTA0MTJcdTA0NEJcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMnO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzYXZlLmVxdWlwcGVkQWdlbnQgPSBpZDtcbiAgICAgICAgcGVyc2lzdFNhdmUoKTtcbiAgICAgICAgYXVkaW8ucGxheSgnc2Z4X2NvaW4nLCAwLjQpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkVxdWlwbWVudENoYW5nZWQ/LigpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChkZWYuYnBPbmx5KSB7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3Nob3AtYWN0aW9uLWJ0biBicC1sb2NrZWQnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gJ1x1MDQxRFx1MDQzMFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzMCBcdTA0MTFcdTA0MzBcdTA0NDJcdTA0NDJcdTA0M0ItXHUwNDNGXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwJztcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hY3RpdmVUYWIgPSAnYmF0dGxlcGFzcyc7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gYnV5JztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGBcdTA0MURcdTA0MzBcdTA0M0RcdTA0NEZcdTA0NDJcdTA0NEMgXHUyMDE0ICR7ZGVmLnByaWNlfSBcdUQ4M0VcdURENTVgO1xuICAgICAgYnRuLmRpc2FibGVkID0gc2F2ZS5jb2lucyA8IGRlZi5wcmljZTtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgaWYgKHNhdmUuY29pbnMgPCBkZWYucHJpY2UpIHJldHVybjtcbiAgICAgICAgc2F2ZS5jb2lucyAtPSBkZWYucHJpY2U7XG4gICAgICAgIHNhdmUudW5sb2NrZWRBZ2VudHMucHVzaChpZCk7XG4gICAgICAgIHNhdmUuZXF1aXBwZWRBZ2VudCA9IGlkO1xuICAgICAgICBwZXJzaXN0U2F2ZSgpO1xuICAgICAgICBhdWRpby5wbGF5KCdzZnhfYnV5JywgMC41NSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRXF1aXBtZW50Q2hhbmdlZD8uKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBidG5Sb3cuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICBjYXJkLmFwcGVuZENoaWxkKGJ0blJvdyk7XG4gICAgcmV0dXJuIGNhcmQ7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJhdHRsZVBhc3MoY29udGFpbmVyOiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICAgIGNvbnN0IHNhdmUgPSBnZXRTYXZlKCk7XG4gICAgY29uc3QgY3VycmVudFRpZXIgPSBnZXRCYXR0bGVQYXNzVGllcihzYXZlLmJwWHApO1xuICAgIGNvbnN0IHhwSW50b1RpZXIgPSBzYXZlLmJwWHAgJSBCUF9YUF9QRVJfVElFUjtcbiAgICBjb25zdCBwY3QgPSBjdXJyZW50VGllciA+PSBCUF9NQVhfVElFUiA/IDEwMCA6IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgoeHBJbnRvVGllciAvIEJQX1hQX1BFUl9USUVSKSAqIDEwMCkpO1xuXG4gICAgY29uc3Qgc3VtbWFyeSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHN1bW1hcnkuY2xhc3NOYW1lID0gJ2JwLXN1bW1hcnknO1xuXG4gICAgY29uc3QgcHJvZ1dyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBwcm9nV3JhcC5jbGFzc05hbWUgPSAnYnAtcHJvZ3Jlc3Mtd3JhcCc7XG4gICAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aXRsZS5jbGFzc05hbWUgPSAnYnAtcHJvZ3Jlc3MtdGl0bGUnO1xuICAgIHRpdGxlLnRleHRDb250ZW50ID0gYFx1MDQxMVx1MDQzMFx1MDQ0Mlx1MDQ0Mlx1MDQzQi1cdTA0M0ZcdTA0MzBcdTA0NDFcdTA0NDE6IFx1MDQyM1x1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0QyAke2N1cnJlbnRUaWVyfS8ke0JQX01BWF9USUVSfSAoJHt4cEludG9UaWVyfS8ke0JQX1hQX1BFUl9USUVSfSBYUClgO1xuICAgIGNvbnN0IGJhckJnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYmFyQmcuY2xhc3NOYW1lID0gJ2JwLWJhci1iZyc7XG4gICAgY29uc3QgYmFyRmlsbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJhckZpbGwuY2xhc3NOYW1lID0gJ2JwLWJhci1maWxsJztcbiAgICBiYXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgIGJhckJnLmFwcGVuZENoaWxkKGJhckZpbGwpO1xuICAgIHByb2dXcmFwLmFwcGVuZENoaWxkKHRpdGxlKTtcbiAgICBwcm9nV3JhcC5hcHBlbmRDaGlsZChiYXJCZyk7XG5cbiAgICBjb25zdCBjb250cm9scyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNvbnRyb2xzLmNsYXNzTmFtZSA9ICdicC1jb250cm9scyc7XG5cbiAgICBjb25zdCB1bmNsYWltZWQgPSBjb3VudFVuY2xhaW1lZEJhdHRsZVBhc3NSZXdhcmRzKCk7XG4gICAgaWYgKHVuY2xhaW1lZCA+IDApIHtcbiAgICAgIGNvbnN0IGNsYWltQWxsQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjbGFpbUFsbEJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBjbGFpbUFsbEJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGVxdWlwJztcbiAgICAgIGNsYWltQWxsQnRuLnN0eWxlLndpZHRoID0gJ2F1dG8nO1xuICAgICAgY2xhaW1BbGxCdG4udGV4dENvbnRlbnQgPSBgXHUwNDE3XHUwNDMwXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzMlx1MDQ0MVx1MDQ1MSAoJHt1bmNsYWltZWR9KWA7XG4gICAgICBjbGFpbUFsbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2xhaW1lZCA9IGNsYWltQWxsQXZhaWxhYmxlQmF0dGxlUGFzcygpO1xuICAgICAgICBpZiAoY2xhaW1lZCA+IDApIHtcbiAgICAgICAgICBhdWRpby5wbGF5KCdzZnhfYnV5JywgMC42KTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkVxdWlwbWVudENoYW5nZWQ/LigpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY29udHJvbHMuYXBwZW5kQ2hpbGQoY2xhaW1BbGxCdG4pO1xuICAgIH1cblxuICAgIGlmICghc2F2ZS5icFByZW1pdW0pIHtcbiAgICAgIGNvbnN0IHByZW1CdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHByZW1CdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgcHJlbUJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGJ1eSc7XG4gICAgICBwcmVtQnRuLnN0eWxlLndpZHRoID0gJ2F1dG8nO1xuICAgICAgcHJlbUJ0bi50ZXh0Q29udGVudCA9IGBcdTA0MUZcdTA0NDBcdTA0MzVcdTA0M0NcdTA0MzhcdTA0NDNcdTA0M0MgXHUyMDE0ICR7QlBfUFJFTUlVTV9QUklDRX0gXHVEODNFXHVERDU1YDtcbiAgICAgIHByZW1CdG4uZGlzYWJsZWQgPSBzYXZlLmNvaW5zIDwgQlBfUFJFTUlVTV9QUklDRTtcbiAgICAgIHByZW1CdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmIChidXlCYXR0bGVQYXNzUHJlbWl1bSgpKSB7XG4gICAgICAgICAgYXVkaW8ucGxheSgnc2Z4X2J1eScsIDAuNjUpO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRXF1aXBtZW50Q2hhbmdlZD8uKCk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBjb250cm9scy5hcHBlbmRDaGlsZChwcmVtQnRuKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgYWN0aXZlVGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBhY3RpdmVUYWcuY2xhc3NOYW1lID0gJ3Nob3AtYWN0aW9uLWJ0biBlcXVpcHBlZCc7XG4gICAgICBhY3RpdmVUYWcuc3R5bGUud2lkdGggPSAnYXV0byc7XG4gICAgICBhY3RpdmVUYWcudGV4dENvbnRlbnQgPSAnXHUyNjA1IFx1MDQxRlx1MDQyMFx1MDQxNVx1MDQxQ1x1MDQxOFx1MDQyM1x1MDQxQyBcdTA0MTBcdTA0MUFcdTA0MjJcdTA0MThcdTA0MTJcdTA0MTVcdTA0MUQnO1xuICAgICAgY29udHJvbHMuYXBwZW5kQ2hpbGQoYWN0aXZlVGFnKTtcbiAgICB9XG5cbiAgICBzdW1tYXJ5LmFwcGVuZENoaWxkKHByb2dXcmFwKTtcbiAgICBzdW1tYXJ5LmFwcGVuZENoaWxkKGNvbnRyb2xzKTtcbiAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQoc3VtbWFyeSk7XG5cbiAgICBmb3IgKGNvbnN0IHRpZXJEZWYgb2YgQkFUVExFX1BBU1NfVElFUlMpIHtcbiAgICAgIGNvbnN0IHVubG9ja2VkID0gdGllckRlZi50aWVyIDw9IGN1cnJlbnRUaWVyO1xuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gYGJwLXRpZXItcm93JHt1bmxvY2tlZCA/ICcgdW5sb2NrZWQnIDogJyd9YDtcblxuICAgICAgY29uc3QgbnVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBudW0uY2xhc3NOYW1lID0gJ2JwLXRpZXItbnVtJztcbiAgICAgIG51bS5pbm5lckhUTUwgPSBgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTBweDtvcGFjaXR5OjAuOFwiPlx1MDQyM1x1MDQyMC48L3NwYW4+PHNwYW4+JHt0aWVyRGVmLnRpZXJ9PC9zcGFuPmA7XG4gICAgICByb3cuYXBwZW5kQ2hpbGQobnVtKTtcblxuICAgICAgcm93LmFwcGVuZENoaWxkKHRoaXMuYnVpbGRCcENlbGwodGllckRlZi50aWVyLCAnZnJlZScsIHRpZXJEZWYuZnJlZS5sYWJlbCwgdW5sb2NrZWQsIHRydWUpKTtcbiAgICAgIHJvdy5hcHBlbmRDaGlsZChcbiAgICAgICAgdGhpcy5idWlsZEJwQ2VsbCh0aWVyRGVmLnRpZXIsICdwcmVtaXVtJywgdGllckRlZi5wcmVtaXVtLmxhYmVsLCB1bmxvY2tlZCwgc2F2ZS5icFByZW1pdW0pLFxuICAgICAgKTtcblxuICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJwQ2VsbChcbiAgICB0aWVyOiBudW1iZXIsXG4gICAgdHJhY2s6ICdmcmVlJyB8ICdwcmVtaXVtJyxcbiAgICBsYWJlbDogc3RyaW5nLFxuICAgIHRpZXJVbmxvY2tlZDogYm9vbGVhbixcbiAgICB0cmFja1VubG9ja2VkOiBib29sZWFuLFxuICApOiBIVE1MRWxlbWVudCB7XG4gICAgY29uc3Qgc2F2ZSA9IGdldFNhdmUoKTtcbiAgICBjb25zdCBjbGFpbWVkID1cbiAgICAgIHRyYWNrID09PSAnZnJlZSdcbiAgICAgICAgPyBzYXZlLmJwQ2xhaW1lZEZyZWUuaW5jbHVkZXModGllcilcbiAgICAgICAgOiBzYXZlLmJwQ2xhaW1lZFByZW1pdW0uaW5jbHVkZXModGllcik7XG5cbiAgICBjb25zdCBjZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY2VsbC5jbGFzc05hbWUgPSBgYnAtdHJhY2stY2VsbCR7dHJhY2sgPT09ICdwcmVtaXVtJyA/ICcgcHJlbWl1bScgOiAnJ31gO1xuXG4gICAgY29uc3QgdGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGFnLmNsYXNzTmFtZSA9ICdicC10cmFjay10YWcnO1xuICAgIHRhZy50ZXh0Q29udGVudCA9IHRyYWNrID09PSAnZnJlZScgPyAnXHUwNDExXHUwNDM1XHUwNDQxXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFJyA6ICdcdTI2MDUgXHUwNDFGXHUwNDQwXHUwNDM1XHUwNDNDXHUwNDM4XHUwNDQzXHUwNDNDJztcblxuICAgIGNvbnN0IG5hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBuYW1lLmNsYXNzTmFtZSA9ICdicC1yZXdhcmQtbGFiZWwnO1xuICAgIG5hbWUudGV4dENvbnRlbnQgPSBsYWJlbDtcblxuICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgaWYgKGNsYWltZWQpIHtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnc2hvcC1hY3Rpb24tYnRuIGVxdWlwcGVkJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdTA0MUZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0NDdcdTA0MzVcdTA0M0RcdTA0M0UgXHUyNzEzJztcbiAgICAgIGJ0bi5kaXNhYmxlZCA9IHRydWU7XG4gICAgfSBlbHNlIGlmICh0aWVyVW5sb2NrZWQgJiYgdHJhY2tVbmxvY2tlZCkge1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdzaG9wLWFjdGlvbi1idG4gYnV5JztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdcdTA0MTdcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMnO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBpZiAoY2xhaW1CYXR0bGVQYXNzUmV3YXJkKHRpZXIsIHRyYWNrKSkge1xuICAgICAgICAgIGF1ZGlvLnBsYXkoJ3NmeF9idXknLCAwLjU1KTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkVxdWlwbWVudENoYW5nZWQ/LigpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3Nob3AtYWN0aW9uLWJ0biBidXknO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gdHJhY2tVbmxvY2tlZCA/IGBcdTA0MjNcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NEMgJHt0aWVyfWAgOiAnXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDM1XHUwNDNEIFx1MDQxRlx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzOFx1MDQ0M1x1MDQzQyc7XG4gICAgICBidG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIGNlbGwuYXBwZW5kQ2hpbGQodGFnKTtcbiAgICBjZWxsLmFwcGVuZENoaWxkKG5hbWUpO1xuICAgIGNlbGwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICByZXR1cm4gY2VsbDtcbiAgfVxufVxuXG5leHBvcnQgY29uc3Qgc2hvcFVJID0gbmV3IFNob3BVSUNvbnRyb2xsZXIoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBhdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7XG4gIEFHRU5UUyxcbiAgRkxPT1JTLFxuICBGT05UX0JPRFksXG4gIEZPTlRfRElTUExBWSxcbiAgZ2V0WHBGb3JMZXZlbCxcbiAgSEFSRENPUkVfQkFTRV9MSVZFUyxcbiAgTUFYX0xJVkVTLFxufSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHtcbiAgY291bnRVbmNsYWltZWRCYXR0bGVQYXNzUmV3YXJkcyxcbiAgZ2V0U2F2ZSxcbiAgc2V0SGFyZGNvcmVNb2RlLFxufSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyByZXNvbHZlUGxheWVyVGV4dHVyZSB9IGZyb20gJy4uL3Byb2NlZHVyYWxBcnQnO1xuaW1wb3J0IHsgc2hvcFVJIH0gZnJvbSAnLi4vc2hvcFVJJztcbmltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVGl0bGVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBoZXJvU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGhlcm9QbGF0Zm9ybSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkZWNvUGxhdGZvcm1zOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHRpdGxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN1YnRpdGxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGxldmVsUGlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN0YXRzUGlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgc3RhdHNMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHBsYXlCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGhhcmRjb3JlQnRuITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBoYXJkY29yZUJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGhhcmRjb3JlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHNob3BCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGJwQnRuITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBicEJhZGdlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG11dGVCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG11dGVMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGhpbnRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBoZXJvQmFzZVNjYWxlID0gMC40MjtcbiAgcHJpdmF0ZSBib3VuY2VUaW1lID0gMDtcbiAgcHJpdmF0ZSBzdGFydGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGRlc3Ryb3llZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdUaXRsZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRlc3Ryb3llZCA9IGZhbHNlO1xuICAgIHRoaXMuYm91bmNlVGltZSA9IDA7XG4gICAgdGhpcy5kZWNvUGxhdGZvcm1zID0gW107XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgYXVkaW8uYXR0YWNoKHRoaXMpO1xuXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gTGl2ZSBTdW5ueSBNZWFkb3cgYmFja2dyb3VuZFxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKHcgLyAyLCBoIC8gMiwgJ2JnX21lYWRvdycpLnNldERlcHRoKDApO1xuXG4gICAgLy8gRmxvYXRpbmcgZGVjb3JhdGl2ZSBwbGF0Zm9ybXNcbiAgICBjb25zdCBwMSA9IHRoaXMuYWRkLmltYWdlKHcgKiAwLjIsIGggKiAwLjM2LCAncGxhdF9jbG91ZCcpLnNldFNjYWxlKDAuMzIpLnNldEFscGhhKDAuOSkuc2V0RGVwdGgoMik7XG4gICAgY29uc3QgcDIgPSB0aGlzLmFkZC5pbWFnZSh3ICogMC44MiwgaCAqIDAuMjgsICdwbGF0X2dyYXNzJykuc2V0U2NhbGUoMC4zKS5zZXRBbHBoYSgwLjkpLnNldERlcHRoKDIpO1xuICAgIGNvbnN0IHAzID0gdGhpcy5hZGQuaW1hZ2UodyAqIDAuNzgsIGggKiAwLjc0LCAncGxhdF9jbG91ZCcpLnNldFNjYWxlKDAuMjgpLnNldEFscGhhKDAuODUpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuZGVjb1BsYXRmb3JtcyA9IFtwMSwgcDIsIHAzXTtcblxuICAgIC8vIEhlcm8gcGxhdGZvcm0gJiBib3VuY2luZyBjYXQtYnVubnlcbiAgICB0aGlzLmhlcm9QbGF0Zm9ybSA9IHRoaXMuYWRkLmltYWdlKHcgLyAyLCBoICogMC41MSwgJ3BsYXRfZ3Jhc3MnKS5zZXRTY2FsZSgwLjM4KS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmhlcm9TcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHcgLyAyLCBoICogMC40NywgJ2NhdGJ1bm55X2NsYXNzaWMnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyBUb3AtbGVmdCBQbGF5ZXIgTGV2ZWwgUGlsbFxuICAgIHRoaXMubGV2ZWxQaWxsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDE2LCAxNiwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzE0LjVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTg4YScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoODQsIDQyLCAyMiwgMC44OCknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEyLCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIC8vIFRpdGxlIFR5cG9ncmFwaHlcbiAgICB0aGlzLnRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3IC8gMiwgaCAqIDAuMTQsICdcdTA0MUZcdTA0NDBcdTA0NEJcdTA0MzMtXHUwNDIxXHUwNDNBXHUwNDNFXHUwNDNBXFxuXHUwNDFBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDM3XHUwNDMwXHUwNDRGXHUwNDQ2Jywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnNDZweCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgY29sb3I6ICcjZmZmZWY3JyxcbiAgICAgICAgc3Ryb2tlOiAnIzVlMmUxNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogOSxcbiAgICAgICAgc2hhZG93OiB7IG9mZnNldFg6IDAsIG9mZnNldFk6IDUsIGNvbG9yOiAncmdiYSg2NSwgMjgsIDEwLCAwLjQpJywgYmx1cjogOCwgZmlsbDogdHJ1ZSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgIHRoaXMuc3VidGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgLyAyLCBoICogMC4yNSwgJzQwIFx1MDQ0RFx1MDQ0Mlx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzOSBcdTIwMjIgMjggXHUwNDMxXHUwNDNFXHUwNDQxXHUwNDQxXHUwNDNFXHUwNDMyIFx1MjAyMiAyOCBcdTA0M0ZcdTA0NDNcdTA0NDhcdTA0MzVcdTA0M0EgXHUyMDIyIFx1MDQxMFx1MDQzM1x1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0QiBcdTA0MzggXHUwNDExXHUwNDMwXHUwNDQyXHUwNDQyXHUwNDNCLVx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQ0MSEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICBjb2xvcjogJyM1NDJhMTYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI1NSwgMjUwLCAyMzYsIDAuOSknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEzLCB5OiA1IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgLy8gU3RhdHMgcGlsbFxuICAgIHRoaXMuc3RhdHNQaWxsID0gdGhpcy5hZGQuY29udGFpbmVyKHcgLyAyLCBoICogMC41OSkuc2V0RGVwdGgoMTApO1xuICAgIGNvbnN0IHBpbGxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgcGlsbEJnLmZpbGxTdHlsZSgweDU0MmExNiwgMC45Mik7XG4gICAgcGlsbEJnLmZpbGxSb3VuZGVkUmVjdCgtMTc2LCAtMjEsIDM1MiwgNDIsIDIxKTtcbiAgICBwaWxsQmcubGluZVN0eWxlKDMuNSwgMHhmZmUwN2EsIDEpO1xuICAgIHBpbGxCZy5zdHJva2VSb3VuZGVkUmVjdCgtMTc2LCAtMjEsIDM1MiwgNDIsIDIxKTtcbiAgICB0aGlzLnN0YXRzTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmU4OGEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnN0YXRzUGlsbC5hZGQoW3BpbGxCZywgdGhpcy5zdGF0c0xhYmVsXSk7XG5cbiAgICAvLyBQcmltYXJ5IFBsYXkgQ1RBIEJ1dHRvblxuICAgIHRoaXMucGxheUJ0biA9IHRoaXMuY3JlYXRlQnV0dG9uKHcgLyAyLCBoICogMC42OCwgMjU0LCA1NiwgJ1x1MDQxOFx1MDQxM1x1MDQyMFx1MDQxMFx1MDQyMlx1MDQyQycsIDB4NTJkYzZlLCAweDI2N2EzOCwgMjUsICgpID0+IHtcbiAgICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICAvLyBIYXJkY29yZSBNb2RlIFRvZ2dsZSBCdXR0b25cbiAgICB0aGlzLmhhcmRjb3JlQnRuID0gdGhpcy5hZGQuY29udGFpbmVyKHcgLyAyLCBoICogMC43Nykuc2V0RGVwdGgoMTIpO1xuICAgIHRoaXMuaGFyZGNvcmVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5oYXJkY29yZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzE0LjVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmRmOCcsXG4gICAgICAgIHN0cm9rZTogJyM0ZjIyMTQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnN0IGhjSGl0ID0gdGhpcy5hZGQuem9uZSgwLCAwLCAyOTYsIDQyKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgaGNIaXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG5leHQgPSAhZ2V0U2F2ZSgpLmhhcmRjb3JlTW9kZTtcbiAgICAgIHNldEhhcmRjb3JlTW9kZShuZXh0KTtcbiAgICAgIGF1ZGlvLnBsYXkobmV4dCA/ICdzZnhfYm9zc19sYXNlcicgOiAnc2Z4X2NvaW4nLCAwLjM1KTtcbiAgICAgIHRoaXMucmVmcmVzaEhhcmRjb3JlVmlzdWFsKCk7XG4gICAgfSk7XG4gICAgdGhpcy5oYXJkY29yZUJ0bi5hZGQoW3RoaXMuaGFyZGNvcmVCZywgdGhpcy5oYXJkY29yZVRleHQsIGhjSGl0XSk7XG5cbiAgICAvLyBTaG9wIC8gSHViIEJ1dHRvbiAmIEJhdHRsZSBQYXNzIEJ1dHRvbiAoc2lkZS1ieS1zaWRlKVxuICAgIHRoaXMuc2hvcEJ0biA9IHRoaXMuY3JlYXRlQnV0dG9uKHcgLyAyIC0gOTYsIGggKiAwLjg2LCAxNzgsIDQ2LCAnXHUwNDFDXHUwNDEwXHUwNDEzXHUwNDEwXHUwNDE3XHUwNDE4XHUwNDFEJywgMHhmZmM2NDUsIDB4OGY0ZTBjLCAxOCwgKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNob3BVSS5vcGVuKFxuICAgICAgICB7XG4gICAgICAgICAgb25FcXVpcG1lbnRDaGFuZ2VkOiAoKSA9PiB0aGlzLnJlZnJlc2hTdGF0c0FuZEhlcm8oKSxcbiAgICAgICAgICBvbkNsb3NlOiAoKSA9PiB0aGlzLnJlZnJlc2hTdGF0c0FuZEhlcm8oKSxcbiAgICAgICAgfSxcbiAgICAgICAgJ3dlYXBvbnMnLFxuICAgICAgKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnBCdG4gPSB0aGlzLmNyZWF0ZUJ1dHRvbih3IC8gMiArIDk2LCBoICogMC44NiwgMTc4LCA0NiwgJ1x1MDQxMVx1MDQxMFx1MDQyMlx1MDQyMlx1MDQxQi1cdTA0MUZcdTA0MTBcdTA0MjFcdTA0MjEnLCAweDllNmJlOCwgMHg1NzJiOGYsIDE3LCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2hvcFVJLm9wZW4oXG4gICAgICAgIHtcbiAgICAgICAgICBvbkVxdWlwbWVudENoYW5nZWQ6ICgpID0+IHRoaXMucmVmcmVzaFN0YXRzQW5kSGVybygpLFxuICAgICAgICAgIG9uQ2xvc2U6ICgpID0+IHRoaXMucmVmcmVzaFN0YXRzQW5kSGVybygpLFxuICAgICAgICB9LFxuICAgICAgICAnYmF0dGxlcGFzcycsXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5icEJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCg3NCwgLTIwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNlZjUzNTAnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5icEJ0bi5hZGQodGhpcy5icEJhZGdlVGV4dCk7XG5cbiAgICAvLyBNdXRlIGJ1dHRvbiB0b3AtcmlnaHRcbiAgICB0aGlzLm11dGVCdG4gPSB0aGlzLmFkZC5jb250YWluZXIodyAtIDM0LCAzNCkuc2V0RGVwdGgoMjApO1xuICAgIGNvbnN0IG11dGVCZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMiwgMHg1NDJhMTYsIDAuODgpLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZlMDdhKTtcbiAgICB0aGlzLm11dGVMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBhdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnLCB7IGZvbnRTaXplOiAnMjBweCcgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLm11dGVCdG4uYWRkKFttdXRlQmcsIHRoaXMubXV0ZUxhYmVsXSk7XG4gICAgbXV0ZUJnLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBpZiAodGhpcy5tdXRlTGFiZWwgJiYgdGhpcy5tdXRlTGFiZWwuYWN0aXZlKSB7XG4gICAgICAgIHRoaXMubXV0ZUxhYmVsLnNldFRleHQobXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENvbnRyb2xzIGhpbnRcbiAgICB0aGlzLmhpbnRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgLyAyLCBoIC0gMTgsICdBL0QgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQyMVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzQVx1MDQzOCBcdTIwMTQgXHUwNDM0XHUwNDMyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MjAyMiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0MzVcdTA0M0IvXHUwNDFBXHUwNDNCXHUwNDM4XHUwNDNBIFx1MjAxNCBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0InLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjNTQyYTE2JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNTUsIDI1MCwgMjM2LCAwLjg2KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTEsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMCk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dCB0byBzdGFydFxuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUVOVEVSJywgKCkgPT4ge1xuICAgICAgaWYgKCFzaG9wVUkuaXNPcGVuKCkpIHRoaXMuc3RhcnRHYW1lKCk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB7XG4gICAgICBpZiAoIXNob3BVSS5pc09wZW4oKSkgdGhpcy5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVmcmVzaFN0YXRzQW5kSGVybygpO1xuICAgIHRoaXMucmVmcmVzaEhhcmRjb3JlVmlzdWFsKCk7XG5cbiAgICB0aGlzLmxheW91dCh3LCBoKTtcbiAgICBjb25zdCBvblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmRlc3Ryb3llZCkge1xuICAgICAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuZGVzdHJveWVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICBzaG9wVUkuY2xlYXJDYWxsYmFja3MoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQnV0dG9uKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBoZWlnaHQ6IG51bWJlcixcbiAgICBsYWJlbDogc3RyaW5nLFxuICAgIGZpbGxDb2xvcjogbnVtYmVyLFxuICAgIHN0cm9rZUNvbG9yOiBudW1iZXIsXG4gICAgZm9udFNpemU6IG51bWJlcixcbiAgICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMTIpO1xuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgc2hhZG93LmZpbGxTdHlsZShzdHJva2VDb2xvciwgMSk7XG4gICAgc2hhZG93LmZpbGxSb3VuZGVkUmVjdCgtd2lkdGggLyAyLCAtaGVpZ2h0IC8gMiArIDUsIHdpZHRoLCBoZWlnaHQsIDE4KTtcblxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBiZy5maWxsU3R5bGUoZmlsbENvbG9yLCAxKTtcbiAgICBiZy5maWxsUm91bmRlZFJlY3QoLXdpZHRoIC8gMiwgLWhlaWdodCAvIDIsIHdpZHRoLCBoZWlnaHQsIDE4KTtcbiAgICAvLyBTb2Z0IGNhcnRvb24gdG9wIGdsb3NzXG4gICAgYmcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjI4KTtcbiAgICBiZy5maWxsUm91bmRlZFJlY3QoLXdpZHRoIC8gMiArIDgsIC1oZWlnaHQgLyAyICsgNCwgd2lkdGggLSAxNiwgTWF0aC5tYXgoOCwgaGVpZ2h0ICogMC4zNCksIDkpO1xuICAgIGJnLmxpbmVTdHlsZSg0LCBzdHJva2VDb2xvciwgMSk7XG4gICAgYmcuc3Ryb2tlUm91bmRlZFJlY3QoLXdpZHRoIC8gMiwgLWhlaWdodCAvIDIsIHdpZHRoLCBoZWlnaHQsIDE4KTtcblxuICAgIGNvbnN0IHRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6IGAke2ZvbnRTaXplfXB4YCxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzRiMjQxNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBoaXQgPSB0aGlzLmFkZC56b25lKDAsIDAsIHdpZHRoLCBoZWlnaHQpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBoaXQub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4gY29udGFpbmVyLnNldFNjYWxlKDEuMDQpKTtcbiAgICBoaXQub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiBjb250YWluZXIuc2V0U2NhbGUoMS4wKSk7XG4gICAgaGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSgwLjk2KTtcbiAgICAgIG9uQ2xpY2soKTtcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3NoYWRvdywgYmcsIHRleHQsIGhpdF0pO1xuICAgIHJldHVybiBjb250YWluZXI7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hIYXJkY29yZVZpc3VhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kZXN0cm95ZWQpIHJldHVybjtcbiAgICBjb25zdCBoYyA9IGdldFNhdmUoKS5oYXJkY29yZU1vZGU7XG4gICAgaWYgKHRoaXMuaGFyZGNvcmVCZyAmJiB0aGlzLmhhcmRjb3JlQmcuYWN0aXZlKSB7XG4gICAgICB0aGlzLmhhcmRjb3JlQmcuY2xlYXIoKTtcbiAgICAgIHRoaXMuaGFyZGNvcmVCZy5maWxsU3R5bGUoaGMgPyAweDk5MjYyMiA6IDB4NWM0MzM4LCAxKTtcbiAgICAgIHRoaXMuaGFyZGNvcmVCZy5maWxsUm91bmRlZFJlY3QoLTE1MCwgLTE3LCAzMDAsIDQxLCAxOCk7XG4gICAgICB0aGlzLmhhcmRjb3JlQmcuZmlsbFN0eWxlKGhjID8gMHhmMjVjNTQgOiAweDkxNzU2OCwgMSk7XG4gICAgICB0aGlzLmhhcmRjb3JlQmcuZmlsbFJvdW5kZWRSZWN0KC0xNTAsIC0yMSwgMzAwLCA0MCwgMTgpO1xuICAgICAgdGhpcy5oYXJkY29yZUJnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC4yMik7XG4gICAgICB0aGlzLmhhcmRjb3JlQmcuZmlsbFJvdW5kZWRSZWN0KC0xNDIsIC0xNywgMjg0LCAxMiwgOCk7XG4gICAgICB0aGlzLmhhcmRjb3JlQmcubGluZVN0eWxlKDMuNSwgaGMgPyAweGZmZTA3YSA6IDB4NTQyYTE2LCAxKTtcbiAgICAgIHRoaXMuaGFyZGNvcmVCZy5zdHJva2VSb3VuZGVkUmVjdCgtMTUwLCAtMjEsIDMwMCwgNDAsIDE4KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuaGFyZGNvcmVUZXh0ICYmIHRoaXMuaGFyZGNvcmVUZXh0LmFjdGl2ZSkge1xuICAgICAgdGhpcy5oYXJkY29yZVRleHQuc2V0VGV4dChcbiAgICAgICAgaGMgPyAnXHVEODNEXHVEQzgwIFx1MDQyNVx1MDQxMFx1MDQyMFx1MDQxNFx1MDQxQVx1MDQxRVx1MDQyMDogXHUwNDEyXHUwNDFBXHUwNDFCICgxIFx1Mjc2NFx1RkUwRiBcdTIwMjIgMS42XHUwMEQ3IFx1RDgzRVx1REQ1NS9YUCknIDogJ1x1MDQyNVx1MDQxMFx1MDQyMFx1MDQxNFx1MDQxQVx1MDQxRVx1MDQyMDogXHUwNDEyXHUwNDJCXHUwNDFBXHUwNDFCICgxIFx1Mjc2NFx1RkUwRiBcdTIwMjIgMS42XHUwMEQ3IFx1RDgzRVx1REQ1NS9YUCknLFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hTdGF0c0FuZEhlcm8oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZGVzdHJveWVkKSByZXR1cm47XG4gICAgY29uc3Qgc2F2ZSA9IGdldFNhdmUoKTtcbiAgICBjb25zdCByZXNvbHZlZCA9IHJlc29sdmVQbGF5ZXJUZXh0dXJlKFxuICAgICAgdGhpcyxcbiAgICAgIHNhdmUuZXF1aXBwZWRBZ2VudCxcbiAgICAgIHNhdmUuZXF1aXBwZWRPdXRmaXQsXG4gICAgICBzYXZlLmN1c3RvbUFnZW50SW1hZ2UsXG4gICAgICAocmVhZHlLZXkpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmRlc3Ryb3llZCAmJiB0aGlzLmhlcm9TcHJpdGU/LmFjdGl2ZSAmJiB0aGlzLnRleHR1cmVzLmV4aXN0cyhyZWFkeUtleSkpIHtcbiAgICAgICAgICB0aGlzLmhlcm9TcHJpdGUuc2V0VGV4dHVyZShyZWFkeUtleSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgKTtcbiAgICB0aGlzLmhlcm9CYXNlU2NhbGUgPSByZXNvbHZlZC5zY2FsZU11bHQgKiAxLjI0O1xuICAgIGlmICh0aGlzLmhlcm9TcHJpdGUgJiYgdGhpcy5oZXJvU3ByaXRlLmFjdGl2ZSAmJiB0aGlzLnRleHR1cmVzLmV4aXN0cyhyZXNvbHZlZC5rZXkpKSB7XG4gICAgICB0aGlzLmhlcm9TcHJpdGUuc2V0VGV4dHVyZShyZXNvbHZlZC5rZXkpO1xuICAgICAgdGhpcy5oZXJvU3ByaXRlLnNldFNjYWxlKHRoaXMuaGVyb0Jhc2VTY2FsZSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRzTGFiZWwgJiYgdGhpcy5zdGF0c0xhYmVsLmFjdGl2ZSkge1xuICAgICAgdGhpcy5zdGF0c0xhYmVsLnNldFRleHQoXG4gICAgICAgIGBcdTA0MkRcdTA0NDJcdTA0MzBcdTA0MzYgJHtzYXZlLm1heEZsb29yUmVhY2hlZH0vNDAgXHUyMDIyICR7c2F2ZS5iZXN0QWx0aXR1ZGV9IFx1MDQzQyBcdTIwMjIgXHVEODNFXHVERDU1ICR7c2F2ZS5jb2luc31gLFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHRoaXMubGV2ZWxQaWxsICYmIHRoaXMubGV2ZWxQaWxsLmFjdGl2ZSkge1xuICAgICAgY29uc3QgcmVxID0gZ2V0WHBGb3JMZXZlbChzYXZlLmxldmVsKTtcbiAgICAgIGNvbnN0IGFnZW50ID0gQUdFTlRTW3NhdmUuZXF1aXBwZWRBZ2VudF0gPz8gQUdFTlRTLmNsYXNzaWNfYnVubnk7XG4gICAgICB0aGlzLmxldmVsUGlsbC5zZXRUZXh0KGBcdTA0MjNcdTA0NDAuICR7c2F2ZS5sZXZlbH0gKCR7c2F2ZS54cH0vJHtyZXF9IFhQKSBcdTIwMjIgJHthZ2VudC5uYW1lfWApO1xuICAgIH1cbiAgICBpZiAodGhpcy5icEJhZGdlVGV4dCAmJiB0aGlzLmJwQmFkZ2VUZXh0LmFjdGl2ZSkge1xuICAgICAgY29uc3QgdW5jbGFpbWVkID0gY291bnRVbmNsYWltZWRCYXR0bGVQYXNzUmV3YXJkcygpO1xuICAgICAgdGhpcy5icEJhZGdlVGV4dC5zZXRWaXNpYmxlKHVuY2xhaW1lZCA+IDApO1xuICAgICAgaWYgKHVuY2xhaW1lZCA+IDApIHRoaXMuYnBCYWRnZVRleHQuc2V0VGV4dChgKyR7dW5jbGFpbWVkfWApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXJ0aW5nIHx8IHNob3BVSS5pc09wZW4oKSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhcnRpbmcgPSB0cnVlO1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheSgnc2Z4X2p1bXAnLCAwLjQ1KTtcbiAgICB0aGlzLnNjZW5lLnN0YXJ0KCdHYW1lU2NlbmUnKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAxMDI0LCBoIC8gMjA0OCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICBjb25zdCBjb21wYWN0ID0gdyA8IDUyMDtcbiAgICB0aGlzLmxldmVsUGlsbFxuICAgICAgLnNldFBvc2l0aW9uKDE0LCAxNClcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEycHgnIDogJzE0cHgnKTtcblxuICAgIHRoaXMudGl0bGVUZXh0XG4gICAgICAuc2V0UG9zaXRpb24odyAvIDIsIE1hdGgubWF4KDc0LCBoICogMC4xMjUpKVxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMzRweCcgOiAnNDRweCcpO1xuICAgIHRoaXMuc3VidGl0bGVUZXh0XG4gICAgICAuc2V0UG9zaXRpb24odyAvIDIsIE1hdGgubWF4KDEzNCwgaCAqIDAuMjI1KSlcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExLjVweCcgOiAnMTQuNXB4Jyk7XG5cbiAgICB0aGlzLmhlcm9QbGF0Zm9ybS5zZXRQb3NpdGlvbih3IC8gMiwgaCAqIDAuNTI1KTtcbiAgICB0aGlzLnN0YXRzUGlsbC5zZXRQb3NpdGlvbih3IC8gMiwgaCAqIDAuNik7XG4gICAgdGhpcy5wbGF5QnRuLnNldFBvc2l0aW9uKHcgLyAyLCBoICogMC42OSk7XG4gICAgdGhpcy5oYXJkY29yZUJ0bi5zZXRQb3NpdGlvbih3IC8gMiwgaCAqIDAuNzc1KTtcblxuICAgIGNvbnN0IGJ0bk9mZnNldCA9IGNvbXBhY3QgPyA4OCA6IDk4O1xuICAgIGNvbnN0IGJ0blNjYWxlID0gY29tcGFjdCA/IDAuOSA6IDE7XG4gICAgdGhpcy5zaG9wQnRuLnNldFBvc2l0aW9uKHcgLyAyIC0gYnRuT2Zmc2V0LCBoICogMC44NjUpLnNldFNjYWxlKGJ0blNjYWxlKTtcbiAgICB0aGlzLmJwQnRuLnNldFBvc2l0aW9uKHcgLyAyICsgYnRuT2Zmc2V0LCBoICogMC44NjUpLnNldFNjYWxlKGJ0blNjYWxlKTtcblxuICAgIHRoaXMuaGludFRleHRcbiAgICAgIC5zZXRQb3NpdGlvbih3IC8gMiwgaCAtIDE4KVxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTFweCcgOiAnMTNweCcpO1xuICAgIHRoaXMubXV0ZUJ0bi5zZXRQb3NpdGlvbih3IC0gMzQsIDM0KTtcblxuICAgIGlmICh0aGlzLmRlY29QbGF0Zm9ybXMubGVuZ3RoID49IDMpIHtcbiAgICAgIHRoaXMuZGVjb1BsYXRmb3Jtc1swXS5zZXRQb3NpdGlvbih3ICogMC4xOCwgaCAqIDAuNCk7XG4gICAgICB0aGlzLmRlY29QbGF0Zm9ybXNbMV0uc2V0UG9zaXRpb24odyAqIDAuODIsIGggKiAwLjM0KTtcbiAgICAgIHRoaXMuZGVjb1BsYXRmb3Jtc1syXS5zZXRQb3NpdGlvbih3ICogMC43OCwgaCAqIDAuNyk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMuYm91bmNlVGltZSArPSBkdCAqIDQuMjtcblxuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBiYXNlWSA9IGggKiAwLjUyO1xuICAgIGNvbnN0IGp1bXBBcmMgPSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmJvdW5jZVRpbWUpKTtcblxuICAgIGlmICh0aGlzLmhlcm9TcHJpdGUgJiYgdGhpcy5oZXJvU3ByaXRlLmFjdGl2ZSkge1xuICAgICAgdGhpcy5oZXJvU3ByaXRlLnNldFBvc2l0aW9uKHcgLyAyLCBiYXNlWSAtIGp1bXBBcmMgKiA3Mik7XG4gICAgICBjb25zdCBzcXVhc2ggPSBqdW1wQXJjIDwgMC4xMiA/IDEgKyAoMC4xMiAtIGp1bXBBcmMpICogMS40IDogMSAtIGp1bXBBcmMgKiAwLjA4O1xuICAgICAgY29uc3Qgc3RyZXRjaCA9IGp1bXBBcmMgPCAwLjEyID8gMSAtICgwLjEyIC0ganVtcEFyYykgKiAxLjIgOiAxICsganVtcEFyYyAqIDAuMDk7XG4gICAgICB0aGlzLmhlcm9TcHJpdGUuc2V0U2NhbGUodGhpcy5oZXJvQmFzZVNjYWxlICogc3F1YXNoLCB0aGlzLmhlcm9CYXNlU2NhbGUgKiBzdHJldGNoKTtcbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuZGVjb1BsYXRmb3Jtcy5sZW5ndGg7IGkrKykge1xuICAgICAgdGhpcy5kZWNvUGxhdGZvcm1zW2ldLnkgKz0gTWF0aC5zaW4odGhpcy5ib3VuY2VUaW1lICogMC41ICsgaSAqIDIpICogMC4xODtcbiAgICB9XG4gIH1cblxuICBnZXRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBzYXZlID0gZ2V0U2F2ZSgpO1xuICAgIGNvbnN0IGFnZW50ID0gQUdFTlRTW3NhdmUuZXF1aXBwZWRBZ2VudF0gPz8gQUdFTlRTLmNsYXNzaWNfYnVubnk7XG4gICAgY29uc3QgbWF4TGl2ZXMgPSAoc2F2ZS5oYXJkY29yZU1vZGUgPyBIQVJEQ09SRV9CQVNFX0xJVkVTIDogTUFYX0xJVkVTKSArIChhZ2VudC5wZXJrcy5leHRyYUxpdmVzID8/IDApO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHNob3BVSS5pc09wZW4oKSA/ICdzaG9wJyA6ICd0aXRsZScsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGFsdGl0dWRlOiAwLFxuICAgICAgYmVzdEFsdGl0dWRlOiBzYXZlLmJlc3RBbHRpdHVkZSxcbiAgICAgIGZsb29yOiAxLFxuICAgICAgZmxvb3JOYW1lOiBGTE9PUlNbMF0ubmFtZSxcbiAgICAgIGNvaW5zOiBzYXZlLmNvaW5zLFxuICAgICAgcnVuQ29pbnM6IDAsXG4gICAgICBsaXZlczogbWF4TGl2ZXMsXG4gICAgICBtYXhMaXZlcyxcbiAgICAgIGxldmVsOiBzYXZlLmxldmVsLFxuICAgICAgeHA6IHNhdmUueHAsXG4gICAgICBoYXJkY29yZU1vZGU6IHNhdmUuaGFyZGNvcmVNb2RlLFxuICAgICAgYmlvbWU6ICdtZWFkb3cnLFxuICAgICAgZXF1aXBwZWRXZWFwb246IHNhdmUuZXF1aXBwZWRXZWFwb24sXG4gICAgICBlcXVpcHBlZE91dGZpdDogc2F2ZS5lcXVpcHBlZE91dGZpdCxcbiAgICAgIGVxdWlwcGVkQWdlbnQ6IHNhdmUuZXF1aXBwZWRBZ2VudCxcbiAgICAgIGJvc3NBY3RpdmU6IGZhbHNlLFxuICAgICAgYm9zc05hbWU6ICcnLFxuICAgICAgYm9zc0hwOiAwLFxuICAgICAgYm9zc01heEhwOiAwLFxuICAgICAgcGxheWVyOiBudWxsLFxuICAgIH07XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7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STtBQUFBLElBQ3RDO0FBQUEsSUFDQSxTQUFlO0FBQ2IseUJBQW1CLEdBQUcsVUFBVSxLQUFLO0FBQUEsSUFDdkM7QUFBQSxJQUNBLFNBQVMsYUFBYSxPQUFhO0FBQ2pDLFlBQU0sS0FBSyxtQkFBbUI7QUFDOUIsVUFBSSxNQUFNLFlBQVk7QUFDcEIsV0FBRyxlQUFlO0FBQUEsTUFDcEIsT0FBTztBQUNMLGVBQU8sS0FBSztBQUFBLE1BQ2Q7QUFBQSxJQUNGO0FBQUEsSUFDQSxZQUFrQjtBQUNoQixhQUFPLE1BQU07QUFBQSxJQUNmO0FBQUEsSUFDQSxTQUFTLFFBQXNCO0FBQzdCLG1CQUFhLE1BQU07QUFBQSxJQUNyQjtBQUFBLElBQ0EsTUFBTSxRQUFzQjtBQUMxQixrQkFBWSxNQUFNO0FBQUEsSUFDcEI7QUFBQSxJQUNBLGFBQWEsV0FBMEI7QUFDckMseUJBQW1CLEdBQUcsVUFBVSxTQUFTO0FBQUEsSUFDM0M7QUFBQSxJQUNBLFlBQVksU0FBd0I7QUFDbEMsc0JBQWdCLE9BQU87QUFBQSxJQUN6QjtBQUFBLEVBQ0Y7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
