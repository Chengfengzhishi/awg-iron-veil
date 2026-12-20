"use strict";
(() => {
  // src/game/constants.ts
  var W = 1600;
  var H = 900;
  var DOCK_Y = 762;
  var DOCK_H = H - DOCK_Y;
  var ROWS = 5;
  var COLS = 9;
  var GRID_X = 246;
  var GRID_Y = 118;
  var CELL_W = 116;
  var CELL_H = 122;
  var GRID_W = COLS * CELL_W;
  var GRID_H = ROWS * CELL_H;
  var GRID_RIGHT = GRID_X + GRID_W;
  var GRID_BOTTOM = GRID_Y + GRID_H;
  var laneY = (row) => GRID_Y + row * CELL_H + CELL_H * 0.72;
  var cellX = (col) => GRID_X + (col + 0.5) * CELL_W;
  var BASE_LINE = 84;
  var CRAM_X = 190;
  var CRAM_TRIGGER_X = 236;
  var SPAWN_X = 1638;
  var FIXED_STEP = 1 / 60;

  // src/data/units.ts
  var UNIT_ORDER = [
    "supply",
    "rifle",
    "gunner",
    "shield",
    "cryo",
    "mine",
    "flamer",
    "mortar",
    "sniper",
    "railgun",
    "atgm",
    "drone",
    "ew",
    "tank",
    "artillery"
  ];
  var UNIT_DEFS = {
    supply: {
      id: "supply",
      name: "\u8865\u7ED9\u8F66",
      en: "SUPPLY TRUCK",
      role: "\u540E\u52E4 / \u7ECF\u6D4E",
      desc: "\u5B9A\u671F\u5411\u524D\u7EBF\u8FD0\u9001\u519B\u8D39\u3002\u5F00\u5C40\u4F18\u5148\u90E8\u7F72\uFF0C\u8D8A\u65E9\u8D8A\u8D5A\u3002",
      cost: 50,
      cooldown: 6,
      hp: 300,
      unlockLevel: 1,
      accent: "#ffc04a",
      accent2: "#4e8f57",
      stats: [
        { label: "\u4EA7\u51FA", value: "25 / 8\u79D2" },
        { label: "\u9996\u6B21\u4EA7\u51FA", value: "5\u79D2" },
        { label: "\u8010\u4E45", value: "300" }
      ]
    },
    rifle: {
      id: "rifle",
      name: "\u6B65\u67AA\u5175",
      en: "RIFLEMAN",
      role: "\u57FA\u7840\u706B\u529B",
      desc: "\u7A33\u5B9A\u5C04\u51FB\u540C\u901A\u9053\u6700\u524D\u65B9\u7684\u654C\u4EBA\uFF0C\u6027\u4EF7\u6BD4\u6781\u9AD8\u7684\u4E2D\u575A\u706B\u529B\u3002",
      cost: 100,
      cooldown: 4,
      hp: 300,
      unlockLevel: 1,
      accent: "#6fd6f2",
      accent2: "#3f6f4c",
      stats: [
        { label: "\u5355\u53D1\u4F24\u5BB3", value: "20" },
        { label: "\u5C04\u901F", value: "1.4\u79D2 / \u53D1" },
        { label: "\u8010\u4E45", value: "300" }
      ]
    },
    gunner: {
      id: "gunner",
      name: "\u673A\u67AA\u624B",
      en: "MACHINE GUNNER",
      role: "\u6301\u7EED\u538B\u5236",
      desc: "\u53CC\u8054\u70B9\u5C04\uFF0C\u5355\u6B21\u6263\u6273\u673A\u6253\u51FA\u4E24\u53D1\u5B50\u5F39\uFF0C\u706B\u529B\u662F\u6B65\u67AA\u5175\u7684\u4E24\u500D\u3002",
      cost: 200,
      cooldown: 7,
      hp: 320,
      unlockLevel: 1,
      accent: "#ffb23e",
      accent2: "#5c6b3d",
      stats: [
        { label: "\u5355\u53D1\u4F24\u5BB3", value: "20 \xD7 2" },
        { label: "\u5C04\u901F", value: "1.4\u79D2 / \u7EC4" },
        { label: "\u8010\u4E45", value: "320" }
      ]
    },
    shield: {
      id: "shield",
      name: "\u76FE\u536B",
      en: "RIOT SHIELD",
      role: "\u91CD\u88C5\u5C4F\u969C",
      desc: "\u5C55\u5F00\u590D\u5408\u9632\u66B4\u76FE\uFF0C\u6CA1\u6709\u653B\u51FB\u529B\uFF0C\u4F46\u80FD\u957F\u65F6\u95F4\u6321\u4F4F\u6574\u6761\u901A\u9053\u7684\u654C\u4EBA\u3002",
      cost: 50,
      cooldown: 5,
      hp: 1800,
      unlockLevel: 1,
      accent: "#9fc6e8",
      accent2: "#36506b",
      stats: [
        { label: "\u8010\u4E45", value: "1800" },
        { label: "\u653B\u51FB", value: "\u65E0" },
        { label: "\u5B9A\u4F4D", value: "\u524D\u6392\u963B\u6321" }
      ]
    },
    cryo: {
      id: "cryo",
      name: "\u6DB2\u6C2E\u6B65\u67AA\u624B",
      en: "CRYO TROOPER",
      role: "\u63A7\u5236 / \u51CF\u901F",
      desc: "\u6DB2\u6C2E\u5F39\u547D\u4E2D\u540E\u4F7F\u654C\u4EBA\u79FB\u52A8\u901F\u5EA6\u964D\u4F4E 50%\uFF0C\u6301\u7EED 3 \u79D2\uFF0C\u4E3A\u540E\u6392\u4E89\u53D6\u8F93\u51FA\u65F6\u95F4\u3002",
      cost: 175,
      cooldown: 6,
      hp: 300,
      unlockLevel: 1,
      accent: "#8fe9ff",
      accent2: "#3f7e9b",
      stats: [
        { label: "\u4F24\u5BB3", value: "18" },
        { label: "\u51CF\u901F", value: "50% / 3\u79D2" },
        { label: "\u8010\u4E45", value: "300" }
      ]
    },
    mine: {
      id: "mine",
      name: "\u53CD\u5766\u514B\u5730\u96F7",
      en: "AT MINE",
      role: "\u4E00\u6B21\u6027\u9677\u9631",
      desc: "\u90E8\u7F72 5 \u79D2\u540E\u8FDB\u5165\u5F85\u53D1\u72B6\u6001\uFF0C\u7B2C\u4E00\u4E2A\u9760\u8FD1\u7684\u654C\u4EBA\u4F1A\u88AB\u76F4\u63A5\u70B8\u98DE\uFF08Boss \u53D7\u5230 1200 \u4F24\u5BB3\uFF09\u3002",
      cost: 25,
      cooldown: 6,
      hp: 120,
      unlockLevel: 1,
      accent: "#ff6b52",
      accent2: "#7d6a2e",
      stats: [
        { label: "\u7206\u7834", value: "\u79D2\u6740\u666E\u901A\u654C\u4EBA" },
        { label: "\u5BF9 Boss", value: "1200 \u4F24\u5BB3" },
        { label: "\u5E03\u9632\u65F6\u95F4", value: "5\u79D2" }
      ]
    },
    flamer: {
      id: "flamer",
      name: "\u55B7\u706B\u5175",
      en: "FLAMETHROWER",
      role: "\u8FD1\u7A0B\u8303\u56F4",
      desc: "\u5411\u524D\u65B9 2.7 \u683C\u55B7\u5C04\u70C8\u7130\uFF0C\u540C\u65F6\u707C\u70E7\u8303\u56F4\u5185\u7684\u6240\u6709\u654C\u4EBA\u5E76\u9644\u52A0\u6301\u7EED\u71C3\u70E7\u3002",
      cost: 175,
      cooldown: 6,
      hp: 350,
      unlockLevel: 1,
      accent: "#ff7a3c",
      accent2: "#7a2c24",
      stats: [
        { label: "\u55B7\u5C04\u4F24\u5BB3", value: "10 / 0.2\u79D2" },
        { label: "\u71C3\u70E7", value: "4 / \u79D2 \xB7 2\u79D2" },
        { label: "\u5C04\u7A0B", value: "2.7 \u683C" }
      ]
    },
    mortar: {
      id: "mortar",
      name: "\u8FEB\u51FB\u70AE\u7EC4",
      en: "MORTAR TEAM",
      role: "\u66F2\u7EBF\u8303\u56F4",
      desc: "\u629B\u5C04\u9AD8\u7206\u5F39\uFF0C\u843D\u70B9 1 \u683C\u5185\u9020\u6210\u8303\u56F4\u4F24\u5BB3\u3002\u53EF\u8D8A\u8FC7\u76FE\u536B\uFF0C\u540C\u65F6\u652F\u63F4\u4E0A\u4E0B\u76F8\u90BB\u901A\u9053\u3002",
      cost: 300,
      cooldown: 9,
      hp: 340,
      unlockLevel: 1,
      accent: "#f6c453",
      accent2: "#4f5a3c",
      stats: [
        { label: "\u8303\u56F4\u4F24\u5BB3", value: "90" },
        { label: "\u88C5\u586B", value: "3.4\u79D2" },
        { label: "\u8986\u76D6", value: "\u672C\u8DEF + \u76F8\u90BB\u8DEF" }
      ]
    },
    sniper: {
      id: "sniper",
      name: "\u72D9\u51FB\u624B",
      en: "MARKSMAN",
      role: "\u70B9\u6740 / \u65A9\u9996",
      desc: "\u4F18\u5148\u9501\u5B9A\u7206\u7834\u5175\u3001\u706B\u7BAD\u5175\u4E0E\u91CD\u88C5\u76EE\u6807\uFF0C\u4E00\u53D1 150 \u4F24\u5BB3\u7684\u5927\u53E3\u5F84\u7A7F\u7532\u5F39\u5C06\u5176\u70B9\u540D\u3002",
      cost: 250,
      cooldown: 8,
      hp: 280,
      unlockLevel: 2,
      accent: "#7cdcff",
      accent2: "#2f4560",
      stats: [
        { label: "\u5355\u53D1\u4F24\u5BB3", value: "150" },
        { label: "\u5C04\u901F", value: "3.2\u79D2 / \u53D1" },
        { label: "\u76EE\u6807", value: "\u9AD8\u5A01\u80C1\u5355\u4F4D\u4F18\u5148" }
      ]
    },
    railgun: {
      id: "railgun",
      name: "\u8F68\u9053\u7535\u78C1\u70AE",
      en: "RAILGUN",
      role: "\u7A7F\u900F / \u6E05\u7EBF",
      desc: "\u77ED\u6682\u5145\u80FD\u540E\u53D1\u5C04\u8D2F\u7A7F\u6574\u6761\u901A\u9053\u7684\u7535\u78C1\u675F\uFF0C\u540C\u65F6\u6253\u51FB\u8BE5\u901A\u9053\u5185\u7684\u6240\u6709\u654C\u4EBA\u3002",
      cost: 350,
      cooldown: 11,
      hp: 380,
      unlockLevel: 3,
      accent: "#74f0ff",
      accent2: "#2d4f80",
      stats: [
        { label: "\u8D2F\u901A\u4F24\u5BB3", value: "60 / \u5168\u4F53" },
        { label: "\u5C04\u51FB\u5468\u671F", value: "3.2\u79D2" },
        { label: "\u8010\u4E45", value: "380" }
      ]
    },
    atgm: {
      id: "atgm",
      name: "\u653B\u9876\u5BFC\u5F39\u7EC4",
      en: "TOP-ATTACK ATGM",
      role: "\u53CD\u88C5\u7532 / \u653B\u9876",
      desc: "\u53D1\u5C04\u653B\u9876\u5BFC\u5F39\u8D8A\u8FC7\u63A9\u4F53\u547D\u4E2D\u9635\u7EBF\u6700\u524D\u7684\u88C5\u7532\u76EE\u6807\u3002\u5BF9\u76FE\u5175\u3001\u91CD\u88C5\u5175\u3001\u7CBE\u82F1\u536B\u961F\u4E0E\u5229\u7EF4\u5766\u4F24\u5BB3 \xD71.6\uFF0C\u5E76\u6E85\u5C04\u5468\u56F4\u654C\u4EBA\u3002",
      cost: 225,
      cooldown: 9,
      hp: 300,
      unlockLevel: 1,
      accent: "#ffb347",
      accent2: "#8a4a2a",
      stats: [
        { label: "\u653B\u9876\u4F24\u5BB3", value: "140\uFF08\u88C5\u7532 \xD71.6\uFF09" },
        { label: "\u53D1\u5C04\u5468\u671F", value: "4.8\u79D2" },
        { label: "\u6E85\u5C04", value: "48 \xB7 \u534A\u5F84 66" }
      ]
    },
    drone: {
      id: "drone",
      name: "\u65E0\u4EBA\u673A\u8702\u7FA4",
      en: "FPV DRONE SWARM",
      role: "\u65E0\u4EBA\u4F5C\u6218 / \u5168\u57DF",
      desc: "\u540C\u65F6\u653E\u51FA\u4E24\u67B6 FPV \u81EA\u6740\u65E0\u4EBA\u673A\uFF0C\u8DE8\u901A\u9053\u9501\u5B9A\u6700\u63A5\u8FD1\u9632\u7EBF\u7684\u4E24\u4E2A\u4E0D\u540C\u654C\u4EBA\uFF0C\u5404\u81EA\u4FEF\u51B2\u8D77\u7206\u3002",
      cost: 200,
      cooldown: 10,
      hp: 240,
      unlockLevel: 2,
      accent: "#8ce99a",
      accent2: "#365d4c",
      stats: [
        { label: "\u5355\u673A\u4F24\u5BB3", value: "70 + \u6E85\u5C04 35" },
        { label: "\u51FA\u51FB\u5468\u671F", value: "4.4\u79D2 / 2\u67B6" },
        { label: "\u9501\u5B9A", value: "\u5168\u901A\u9053 \xB7 \u4E0D\u540C\u76EE\u6807" }
      ]
    },
    ew: {
      id: "ew",
      name: "\u7535\u5B50\u6218\u8F66",
      en: "EW VEHICLE",
      role: "\u7535\u78C1\u538B\u5236 / \u8F6F\u6740\u4F24",
      desc: "\u91CA\u653E\u7535\u5B50\u5E72\u6270\u573A\uFF0C\u538B\u5236\u76F8\u90BB\u901A\u9053\u5185\u7206\u7834\u5175\u7684\u5F15\u4FE1\u3001\u706B\u7BAD\u5175\u7684\u9501\u5B9A\u4E0E\u5229\u7EF4\u5766\u7684\u5BFC\u5F39\u9F50\u5C04\uFF1B\u5E76\u5468\u671F\u91CA\u653E\u7535\u78C1\u8109\u51B2\u3002",
      cost: 250,
      cooldown: 12,
      hp: 420,
      unlockLevel: 2,
      accent: "#74a8ff",
      accent2: "#2f3f7a",
      stats: [
        { label: "\u5E72\u6270\u8303\u56F4", value: "\u672C\u8DEF + \u76F8\u90BB\u8DEF" },
        { label: "\u8109\u51B2", value: "28 \u4F24\u5BB3 \xB7 \u7729\u6655 0.9\u79D2" },
        { label: "\u8010\u4E45", value: "420" }
      ]
    },
    tank: {
      id: "tank",
      name: "\u4E3B\u6218\u5766\u514B",
      en: "MAIN BATTLE TANK",
      role: "\u91CD\u88C5\u7A81\u51FB / \u88C5\u7532",
      desc: "\u590D\u5408\u88C5\u7532\u51CF\u514D 35% \u6240\u53D7\u4F24\u5BB3\u3002\u4E3B\u70AE\u76F4\u51FB\u540C\u901A\u9053\u6700\u524D\u76EE\u6807\u5E76\u6E85\u5C04\u5468\u56F4\u654C\u4EBA\uFF0C\u5BF9\u88C5\u7532\u76EE\u6807\u989D\u5916\u9020\u6210 25% \u4F24\u5BB3\u3002",
      cost: 450,
      cooldown: 18,
      hp: 1700,
      unlockLevel: 3,
      accent: "#c5d18a",
      accent2: "#4d5b35",
      stats: [
        { label: "\u4E3B\u70AE\u4F24\u5BB3", value: "120 + \u6E85\u5C04 55" },
        { label: "\u88C5\u7532\u51CF\u4F24", value: "35%" },
        { label: "\u5C04\u7A0B", value: "\u7EA6 5.3 \u683C" }
      ]
    },
    artillery: {
      id: "artillery",
      name: "\u81EA\u884C\u706B\u70AE",
      en: "SELF-PROPELLED GUN",
      role: "\u8FDC\u7A0B\u70AE\u51FB / \u5168\u57DF",
      desc: "\u8DE8\u901A\u9053\u6D4B\u8DDD\u9F50\u5C04\u4E09\u53D1\u91CD\u69B4\u5F39\uFF0C\u81EA\u52A8\u8986\u76D6\u573A\u4E0A\u6700\u5BC6\u96C6\u7684\u654C\u7FA4\uFF0C\u6BCF\u53D1\u5BF9\u843D\u70B9\u534A\u5F84\u7EA6 1 \u683C\u5185\u7684\u654C\u4EBA\u9020\u6210\u8303\u56F4\u4F24\u5BB3\u3002",
      cost: 400,
      cooldown: 16,
      hp: 380,
      unlockLevel: 4,
      accent: "#ff9c5a",
      accent2: "#7a4730",
      stats: [
        { label: "\u5355\u53D1\u4F24\u5BB3", value: "100 \xD7 3 \u53D1" },
        { label: "\u9F50\u5C04\u5468\u671F", value: "5.0\u79D2" },
        { label: "\u8986\u76D6", value: "\u5168\u901A\u9053 \xB7 \u81EA\u52A8\u805A\u7C07" }
      ]
    }
  };
  var SUPPORT_ORDER = ["airstrike", "emp", "repair", "shovel"];
  var SUPPORT_DEFS = {
    airstrike: {
      id: "airstrike",
      name: "\u7A7A\u88AD",
      en: "AIRSTRIKE",
      desc: "\u547C\u53EB\u8F70\u70B8\u673A\u5BF9\u6307\u5B9A\u533A\u57DF\u5B9E\u65BD 2\xD72 \u5730\u6BEF\u5F0F\u8F70\u70B8\uFF0C\u6BCF\u679A\u822A\u5F39\u9020\u6210 430 \u70B9\u8303\u56F4\u4F24\u5BB3\u3002",
      cost: 150,
      cooldown: 32,
      unlockLevel: 1,
      hotkey: "Q",
      accent: "#ffb23e",
      targeted: true
    },
    emp: {
      id: "emp",
      name: "EMP \u8109\u51B2",
      en: "EMP BURST",
      desc: "\u5168\u573A\u654C\u4EBA\u762B\u75EA 4.5 \u79D2\u5E76\u53D7\u5230 40 \u70B9\u4F24\u5BB3\uFF1BBoss \u762B\u75EA 2 \u79D2\u5E76\u53D7\u5230 180 \u70B9\u4F24\u5BB3\u3002",
      cost: 125,
      cooldown: 36,
      unlockLevel: 3,
      hotkey: "W",
      accent: "#74f0ff",
      targeted: false
    },
    repair: {
      id: "repair",
      name: "\u6218\u5730\u7EF4\u4FEE",
      en: "FIELD REPAIR",
      desc: "\u5DE5\u7A0B\u65E0\u4EBA\u673A\u7ACB\u5373\u4FEE\u590D\u6240\u6709\u6211\u65B9\u5355\u4F4D\uFF0C\u6062\u590D 50% \u6700\u5927\u8010\u4E45\u3002",
      cost: 100,
      cooldown: 30,
      unlockLevel: 2,
      hotkey: "E",
      accent: "#8fe89a",
      targeted: false
    },
    shovel: {
      id: "shovel",
      name: "\u56DE\u6536",
      en: "SALVAGE",
      desc: "\u64A4\u4E0B\u5DF2\u90E8\u7F72\u7684\u5355\u4F4D\u5E76\u8FD4\u8FD8\u5176 50% \u519B\u8D39\u3002",
      cost: 0,
      cooldown: 0,
      unlockLevel: 1,
      hotkey: "X",
      accent: "#ffb23e",
      targeted: true
    }
  };
  function unlockHint(unlockLevel) {
    if (unlockLevel <= 1) return "";
    if (unlockLevel === 2) return "\u901A\u5173\u300C\u6C99\u4E18\u524D\u54E8\u300D\u89E3\u9501";
    if (unlockLevel === 3) return "\u901A\u5173\u300C\u9713\u8679\u9AD8\u67B6\u300D\u89E3\u9501";
    if (unlockLevel === 4) return "\u901A\u5173\u300C\u6781\u5BD2\u8D27\u573A\u300D\u89E3\u9501";
    return "\u7EE7\u7EED\u63A8\u8FDB\u6218\u5F79\u89E3\u9501";
  }
  var SUPPLY_PRODUCTION = {
    amount: 25,
    interval: 8,
    firstDelay: 5
  };
  var MINE = {
    armTime: 5,
    // Must exceed the boss's contact radius (132) so an armed mine detonates before the boss stops to shell it.
    triggerRange: 152,
    bossDamage: 1200,
    splashDamage: 500,
    splashRadius: 105
  };
  var FLAMER = {
    range: 315,
    tick: 0.2,
    damage: 10,
    burnDps: 4,
    burnTime: 2
  };
  var CRYO = {
    slowFactor: 0.5,
    slowTime: 3
  };
  var MORTAR = {
    damage: 90,
    splashRadius: 132,
    flightTime: 0.95,
    interval: 3.4
  };
  var RAILGUN = {
    chargeTime: 0.55,
    interval: 3.2,
    damage: 60,
    width: 16
  };
  var SNIPER = {
    damage: 150,
    interval: 3.2
  };
  var ATGM = {
    damage: 140,
    armoredMult: 1.6,
    splash: 48,
    splashRadius: 66,
    interval: 4.8,
    flightTime: 1.15
  };
  var DRONE = {
    damage: 70,
    splash: 35,
    splashRadius: 50,
    interval: 4.4,
    count: 2,
    flightTime: 1.1
  };
  var EW = {
    range: 1,
    pulseInterval: 7,
    pulseDamage: 28,
    pulseStun: 0.9,
    bossPulseDamage: 60,
    bossPulseStun: 0.4,
    firstDelay: 2.5,
    jamAhead: 24
  };
  var TANK = {
    damage: 120,
    armoredMult: 1.25,
    splash: 55,
    splashRadius: 82,
    interval: 2.8,
    range: 620,
    armorFactor: 0.65
  };
  var ARTILLERY = {
    damage: 100,
    radius: 96,
    interval: 5,
    flightTime: 1.25,
    salvo: 3,
    stagger: 0.16,
    minSep: 110
  };
  var AIRSTRIKE = {
    bombDamage: 430,
    bombRadius: 98,
    bombs: [
      { dx: -58, dy: -61, delay: 0 },
      { dx: 58, dy: -61, delay: 0.1 },
      { dx: -58, dy: 61, delay: 0.2 },
      { dx: 58, dy: 61, delay: 0.3 }
    ]
  };
  var EMP = {
    stun: 4.5,
    damage: 40,
    bossDamage: 180,
    bossStun: 2
  };
  var REPAIR = {
    healFrac: 0.5
  };
  var SALVAGE_REFUND = 0.5;

  // src/data/enemies.ts
  var ENEMY_ORDER = ["militia", "shield", "rider", "bomber", "rpg", "juggernaut", "elite", "boss"];
  var ENEMY_DEFS = {
    militia: {
      id: "militia",
      name: "\u6B66\u88C5\u6C11\u5175",
      en: "MILITIA",
      hp: 220,
      speed: 22,
      meleeDps: 45,
      priority: 1,
      contact: 64,
      desc: "\u8D64\u874E\u4F63\u5175\u56E2\u7684\u70AE\u7070\u6B65\u5175\u3002\u6570\u91CF\u591A\uFF0C\u4F46\u5355\u5175\u7D20\u8D28\u4E00\u822C\u3002",
      accent: "#c9b48a",
      kind: "melee",
      attackInterval: 0.6
    },
    shield: {
      id: "shield",
      name: "\u9632\u66B4\u76FE\u5175",
      en: "RIOT GUARD",
      hp: 700,
      speed: 19,
      meleeDps: 50,
      priority: 2,
      contact: 70,
      desc: "\u624B\u6301\u91CD\u578B\u9632\u66B4\u76FE\uFF0C\u8010\u4E45\u6781\u9AD8\u3001\u63A8\u8FDB\u7F13\u6162\u3002\u7528\u6DB2\u6C2E\u51CF\u901F\u6216\u5730\u96F7\u5BF9\u4ED8\u3002",
      accent: "#e0433a",
      kind: "melee",
      attackInterval: 0.65
    },
    rider: {
      id: "rider",
      name: "\u6469\u6258\u7A81\u51FB\u5175",
      en: "OUTRIDER",
      hp: 240,
      speed: 50,
      meleeDps: 45,
      priority: 2,
      contact: 72,
      desc: "\u9AD8\u901F\u7A81\u8FDB\u7684\u6469\u6258\u5175\uFF0C\u79FB\u52A8\u901F\u5EA6\u662F\u6C11\u5175\u7684\u4E24\u500D\u4EE5\u4E0A\u3002",
      accent: "#ff7a3c",
      kind: "melee",
      attackInterval: 0.55
    },
    bomber: {
      id: "bomber",
      name: "\u7206\u7834\u5175",
      en: "BOMBER",
      hp: 320,
      speed: 36,
      meleeDps: 0,
      priority: 6,
      contact: 84,
      desc: "\u8D34\u8FD1\u6211\u65B9\u5355\u4F4D\u540E\u5F15\u7206\u8EAB\u4E0A\u7684\u70B8\u836F\uFF0C\u9020\u6210\u5927\u8303\u56F4\u9AD8\u989D\u4F24\u5BB3\u3002\u52A1\u5FC5\u534A\u8DEF\u51FB\u6BD9\u3002",
      accent: "#ffd23e",
      kind: "bomber",
      attackInterval: 1
    },
    rpg: {
      id: "rpg",
      name: "\u706B\u7BAD\u5175",
      en: "ROCKETEER",
      hp: 360,
      speed: 22,
      meleeDps: 35,
      priority: 7,
      contact: 66,
      desc: "\u5728 2.5 \u683C\u5916\u505C\u4E0B\u53D1\u5C04\u706B\u7BAD\u5F39\uFF0C\u9020\u6210\u8303\u56F4\u4F24\u5BB3\u3002\u72D9\u51FB\u624B\u4F1A\u4F18\u5148\u70B9\u540D\u3002",
      accent: "#ff8a3a",
      kind: "ranged",
      attackInterval: 0.8
    },
    juggernaut: {
      id: "juggernaut",
      name: "\u91CD\u88C5\u5175",
      en: "JUGGERNAUT",
      hp: 1350,
      speed: 17,
      meleeDps: 65,
      priority: 4,
      contact: 78,
      desc: "\u62AB\u6302\u91CD\u578B\u6392\u7206\u88C5\u7532\u7684\u8089\u76FE\uFF0C\u79FB\u52A8\u7F13\u6162\u4F46\u6781\u96BE\u51FB\u7A7F\u3002",
      accent: "#aebcc8",
      kind: "melee",
      attackInterval: 0.7
    },
    elite: {
      id: "elite",
      name: "\u7CBE\u82F1\u536B\u961F",
      en: "ELITE GUARD",
      hp: 900,
      speed: 26,
      meleeDps: 70,
      priority: 5,
      contact: 72,
      desc: "\u8D64\u874E\u9996\u9886\u7684\u8D34\u8EAB\u536B\u961F\uFF0C\u88C5\u5907\u5916\u9AA8\u9ABC\u88C5\u7532\uFF0C\u653B\u5B88\u517C\u5907\u3002",
      accent: "#ffc04a",
      kind: "melee",
      attackInterval: 0.55
    },
    boss: {
      id: "boss",
      name: "\u5229\u7EF4\u5766",
      en: "LEVIATHAN",
      hp: 15e3,
      speed: 10.5,
      meleeDps: 0,
      priority: 100,
      contact: 132,
      desc: "\u8D64\u874E\u4F63\u5175\u56E2\u7684\u79FB\u52A8\u8981\u585E\u300C\u5229\u7EF4\u5766\u300D\u3002\u4E09\u9636\u6BB5\u5DE8\u578B\u673A\u7532\uFF0C\u914D\u5907\u4E3B\u70AE\u3001\u5BFC\u5F39\u9F50\u5C04\u4E0E\u63F4\u519B\u53EC\u5524\u3002",
      accent: "#ff4638",
      kind: "boss",
      attackInterval: 2.4
    }
  };
  var ARMORED_TYPES = /* @__PURE__ */ new Set(["shield", "juggernaut", "elite", "boss"]);
  function isArmored(type) {
    return ARMORED_TYPES.has(type);
  }
  var BOMBER = {
    fuseTime: 1.15,
    blastRadius: 128,
    blastDamage: 1e3
  };
  var RPG_ENEMY = {
    stopDistance: 312,
    firstShot: 0.95,
    interval: 2.9,
    rocketDamage: 140,
    splashRadius: 78,
    rocketSpeed: 440,
    meleeRange: 96
  };
  var BOSS = {
    cannonInterval: 2.4,
    cannonDamage: 340,
    cannonRadius: 112,
    salvoPhase1: 9.5,
    salvoPhase23: 7,
    salvoDamage: 230,
    salvoRadius: 80,
    salvoDelay: 1.55,
    phase2At: 0.66,
    phase3At: 0.33,
    enrageSpeedFactor: 1.35
  };

  // src/data/levels.ts
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hashStr(s2) {
    let h = 2166136261;
    for (let i = 0; i < s2.length; i++) {
      h ^= s2.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  var ROW_ROTATION = [0, 2, 4, 1, 3];
  function pickRow(sel, k, wi, rng) {
    if (Array.isArray(sel)) return sel.length ? (sel[k % sel.length] % 5 + 5) % 5 : 0;
    if (sel === "cycle") return ROW_ROTATION[(k + wi * 2) % 5];
    if (sel === "random") return Math.floor(rng() * 5) % 5;
    return ROW_ROTATION[k % 5];
  }
  function compilePlan(level, seed = 1337) {
    const rng = mulberry32(seed ^ hashStr(level.id));
    const waves = [];
    let prevStart = 0;
    let totalEnemies = 0;
    let totalBosses = 0;
    for (let wi = 0; wi < level.waves.length; wi++) {
      const spec = level.waves[wi];
      const startAt = wi === 0 ? level.firstDelay : prevStart + spec.gap;
      prevStart = startAt;
      const events = [];
      let boss = false;
      for (const g of spec.groups) {
        const count = Math.max(0, Math.floor(g.count));
        const interval = g.interval ?? 1.5;
        const delay = g.delay ?? 0;
        const hpMul = g.hpMul ?? spec.hpMul ?? 1;
        if (g.type === "boss") boss = true;
        for (let k = 0; k < count; k++) {
          events.push({
            time: startAt + delay + k * interval,
            waveIndex: wi,
            type: g.type,
            row: pickRow(g.rows, k, wi, rng),
            hpMul
          });
        }
      }
      events.sort((a, b) => a.time - b.time);
      totalEnemies += events.length;
      if (boss) totalBosses++;
      waves.push({
        index: wi,
        startAt,
        flag: !!spec.flag || wi === level.waves.length - 1 && !level.endless,
        tip: spec.tip,
        boss,
        events
      });
    }
    const lastWaveAt = waves.length ? waves[waves.length - 1].startAt : 0;
    const flags = waves.filter((w) => w.flag).map((w) => ({ t: w.startAt, frac: lastWaveAt > 0 ? Math.min(1, w.startAt / lastWaveAt) : 1 }));
    return { waves, totalEnemies, totalBosses, flags, lastWaveAt };
  }
  var L1_WAVES = [
    {
      gap: 0,
      groups: [{ type: "militia", count: 3, interval: 2.4, rows: [0, 2, 4] }],
      tip: "\u9009\u62E9\u4E0B\u65B9\u5361\u7247\uFF0C\u518D\u70B9\u51FB\u6218\u573A\u7A7A\u5730\u90E8\u7F72\u5355\u4F4D\u3002\u5148\u6D3E\u8865\u7ED9\u8F66\u4FDD\u969C\u519B\u8D39\uFF01"
    },
    {
      gap: 26,
      groups: [
        { type: "militia", count: 4, interval: 2, rows: "cycle" },
        { type: "militia", count: 1, rows: [1], delay: 4 }
      ]
    },
    {
      gap: 24,
      flag: true,
      groups: [
        { type: "militia", count: 5, interval: 1.3, rows: "cycle" },
        { type: "shield", count: 1, rows: [2], delay: 4 }
      ],
      tip: "\u9632\u66B4\u76FE\u5175\u51FA\u73B0\uFF01\u7528\u6DB2\u6C2E\u6B65\u67AA\u624B\u51CF\u901F\uFF0C\u6216\u63D0\u524D\u57CB\u8BBE\u53CD\u5766\u514B\u5730\u96F7\u76F4\u63A5\u6E05\u9664\u3002"
    },
    {
      gap: 30,
      groups: [
        { type: "rider", count: 2, interval: 2.5, rows: [1, 3] },
        { type: "militia", count: 4, interval: 1.8, rows: "cycle" }
      ]
    },
    {
      gap: 25,
      groups: [
        { type: "shield", count: 1, rows: [1] },
        { type: "shield", count: 1, rows: [3], delay: 3 },
        { type: "bomber", count: 2, interval: 2.5, rows: [0, 4], delay: 4 },
        { type: "militia", count: 3, interval: 1.8, rows: "cycle" }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "militia", count: 7, interval: 1, rows: "random" },
        { type: "rider", count: 2, interval: 1.5, rows: [0, 4], delay: 2 },
        { type: "shield", count: 1, rows: [2], delay: 4 }
      ],
      tip: "\u654C\u519B\u5927\u4E3E\u8FDB\u653B\uFF01\u5404\u901A\u9053\u90FD\u8981\u6709\u706B\u529B\uFF0C\u522B\u8BA9\u5B83\u4EEC\u8D8A\u8FC7\u8FD1\u9632\u70AE\u3002"
    },
    {
      gap: 30,
      groups: [
        { type: "shield", count: 2, interval: 2, rows: [0, 4] },
        { type: "bomber", count: 2, interval: 2, rows: [1, 3], delay: 2 },
        { type: "rpg", count: 1, rows: [2], delay: 5 },
        { type: "militia", count: 3, interval: 1.5, rows: "cycle", delay: 1 }
      ],
      tip: "\u706B\u7BAD\u5175\u4F1A\u505C\u5728\u8FDC\u5904\u53D1\u5C04\u6E85\u5C04\u706B\u7BAD\u5F39\u3002\u7528\u6DB2\u6C2E\u51CF\u901F\u540E\u96C6\u706B\uFF0C\u6216\u7528\u5730\u96F7\u4F3A\u5019\u3002"
    },
    {
      gap: 28,
      flag: true,
      groups: [
        { type: "militia", count: 7, interval: 0.8, rows: "random" },
        { type: "shield", count: 2, interval: 2, rows: [0, 4], delay: 1 },
        { type: "rider", count: 2, interval: 1.2, rows: [1, 3], delay: 2 },
        { type: "bomber", count: 2, interval: 2.5, rows: [0, 4], delay: 5 },
        { type: "rpg", count: 1, rows: [2], delay: 7 }
      ]
    }
  ];
  var L2_WAVES = [
    {
      gap: 0,
      groups: [
        { type: "militia", count: 2, interval: 2, rows: [1, 3] },
        { type: "rider", count: 1, rows: [2], delay: 3 }
      ],
      tip: "\u6469\u6258\u7A81\u51FB\u5175\u901F\u5EA6\u6781\u5FEB\u3002\u6DB2\u6C2E\u6B65\u67AA\u624B\u53EF\u4EE5\u628A\u5B83\u51CF\u901F\u4E00\u534A\uFF0C\u518D\u7528\u706B\u529B\u7F51\u6495\u788E\u3002"
    },
    {
      gap: 26,
      groups: [
        { type: "militia", count: 4, interval: 1.6, rows: "cycle" },
        { type: "shield", count: 1, rows: [0], delay: 3 },
        { type: "rider", count: 1, rows: [4], delay: 4 }
      ]
    },
    {
      gap: 24,
      flag: true,
      groups: [
        { type: "shield", count: 2, interval: 2.5, rows: [1, 3] },
        { type: "rider", count: 2, interval: 1.5, rows: [0, 4], delay: 2 },
        { type: "militia", count: 4, interval: 1.2, rows: "cycle", delay: 1 }
      ],
      tip: "\u706B\u7BAD\u5175\u5373\u5C06\u73B0\u8EAB\u3002\u65B0\u89E3\u9501\u7684\u72D9\u51FB\u624B\u4F1A\u4F18\u5148\u9501\u5B9A\u9AD8\u5A01\u80C1\u76EE\u6807\uFF0C\u8BB0\u5F97\u5E26\u4E0A\u4ED6\u3002"
    },
    {
      gap: 28,
      groups: [
        { type: "rpg", count: 1, rows: [2], delay: 1 },
        { type: "militia", count: 4, interval: 1.5, rows: "cycle" },
        { type: "bomber", count: 2, interval: 2, rows: [1, 3], delay: 3 }
      ]
    },
    {
      gap: 25,
      groups: [
        { type: "rider", count: 3, interval: 1.2, rows: [0, 2, 4] },
        { type: "shield", count: 2, interval: 2, rows: [1, 3], delay: 2 },
        { type: "rpg", count: 1, rows: [0], delay: 4 },
        { type: "militia", count: 2, interval: 2, rows: "cycle", delay: 4 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "militia", count: 8, interval: 0.85, rows: "random" },
        { type: "shield", count: 2, interval: 2, rows: [0, 4], delay: 2 },
        { type: "rpg", count: 2, interval: 3, rows: [1, 3], delay: 3 },
        { type: "rider", count: 2, interval: 1.5, rows: [2, 2], delay: 5 }
      ],
      tip: "\u654C\u519B\u5927\u4E3E\u8FDB\u653B\uFF01\u76FE\u536B\u9876\u4F4F\u524D\u7EBF\u65F6\uFF0C\u522B\u5FD8\u4E86\u7528\u6218\u5730\u7EF4\u4FEE\u548C\u7A7A\u88AD\u6551\u573A\u3002"
    },
    {
      gap: 30,
      groups: [
        { type: "elite", count: 1, rows: [2], delay: 1 },
        { type: "shield", count: 2, interval: 2, rows: [0, 4] },
        { type: "bomber", count: 3, interval: 1.5, rows: [1, 3, 2], delay: 2 },
        { type: "militia", count: 3, interval: 1.5, rows: "cycle", delay: 2 }
      ],
      tip: "\u7CBE\u82F1\u536B\u961F\u88C5\u5907\u5916\u9AA8\u9ABC\u88C5\u7532\uFF1A\u72D9\u51FB\u624B\u70B9\u6740\uFF0C\u5730\u96F7\u4E0E\u8FEB\u51FB\u70AE\u96C6\u4E2D\u62DB\u547C\u3002"
    },
    {
      gap: 28,
      groups: [
        { type: "rpg", count: 2, interval: 2.4, rows: [0, 4] },
        { type: "juggernaut", count: 1, rows: [2], delay: 2 },
        { type: "rider", count: 3, interval: 1.1, rows: [1, 3, 1], delay: 2 },
        { type: "shield", count: 2, interval: 1.8, rows: [0, 4], delay: 5 },
        { type: "militia", count: 3, interval: 1.5, rows: "cycle", delay: 4 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "elite", count: 2, interval: 2, rows: [1, 3] },
        { type: "shield", count: 3, interval: 1.8, rows: [0, 2, 4], delay: 1 },
        { type: "rpg", count: 2, interval: 2.5, rows: [0, 4], delay: 3 },
        { type: "bomber", count: 3, interval: 1.4, rows: [1, 2, 3], delay: 4 },
        { type: "rider", count: 3, interval: 1, rows: [2, 0, 4], delay: 4 },
        { type: "militia", count: 5, interval: 0.8, rows: "random", delay: 2 }
      ]
    }
  ];
  var L3_WAVES = [
    {
      gap: 0,
      groups: [
        { type: "militia", count: 3, interval: 1.8, rows: [0, 2, 4] },
        { type: "shield", count: 1, rows: [2], delay: 3 }
      ],
      tip: "\u6781\u5BD2\u6218\u533A\u654C\u519B\u88C5\u7532\u539A\u91CD\u3002\u8F68\u9053\u7535\u78C1\u70AE\u53EF\u8D2F\u7A7F\u6574\u6761\u901A\u9053\uFF0CEMP \u80FD\u51BB\u7ED3\u5168\u573A\u3002"
    },
    {
      gap: 26,
      groups: [
        { type: "rider", count: 2, interval: 1.5, rows: [1, 3] },
        { type: "shield", count: 2, interval: 2.2, rows: [0, 4], delay: 2 },
        { type: "militia", count: 3, interval: 1.5, rows: "cycle", delay: 1 }
      ]
    },
    {
      gap: 24,
      flag: true,
      groups: [
        { type: "juggernaut", count: 1, rows: [2], delay: 1 },
        { type: "bomber", count: 2, interval: 2, rows: [0, 4], delay: 2 },
        { type: "militia", count: 4, interval: 1.2, rows: "cycle", delay: 1 },
        { type: "shield", count: 1, rows: [1], delay: 4 }
      ],
      tip: "\u91CD\u88C5\u5175\u767B\u573A\uFF01\u53CD\u5766\u514B\u5730\u96F7\u548C\u72D9\u51FB\u624B\u662F\u5BF9\u4ED8\u91CD\u7532\u6700\u6709\u6548\u7684\u624B\u6BB5\u3002"
    },
    {
      gap: 28,
      groups: [
        { type: "rpg", count: 2, interval: 2.5, rows: [1, 3] },
        { type: "rider", count: 3, interval: 1.1, rows: [0, 2, 4], delay: 1 },
        { type: "shield", count: 1, rows: [2], delay: 4 }
      ]
    },
    {
      gap: 25,
      groups: [
        { type: "elite", count: 1, rows: [1] },
        { type: "shield", count: 2, interval: 2, rows: [3, 4], delay: 1 },
        { type: "bomber", count: 2, interval: 1.6, rows: [0, 3], delay: 2 },
        { type: "militia", count: 4, interval: 1.1, rows: "random", delay: 2 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "militia", count: 8, interval: 0.8, rows: "random" },
        { type: "juggernaut", count: 1, rows: [1], delay: 2 },
        { type: "rpg", count: 2, interval: 2.4, rows: [0, 4], delay: 3 },
        { type: "rider", count: 3, interval: 1, rows: [2, 3, 2], delay: 4 }
      ],
      tip: "\u654C\u519B\u5927\u4E3E\u8FDB\u653B\uFF01\u91CD\u88C5\u96C6\u7FA4\u8FDB\u5165 EMP \u5C04\u7A0B\u540E\u7ACB\u5373\u91CA\u653E\uFF0C\u80FD\u4E89\u53D6\u8FD1 5 \u79D2\u8F93\u51FA\u65F6\u95F4\u3002"
    },
    {
      gap: 30,
      groups: [
        { type: "shield", count: 3, interval: 1.8, rows: [0, 2, 4] },
        { type: "bomber", count: 3, interval: 1.4, rows: [1, 3, 2], delay: 1.5 },
        { type: "elite", count: 1, rows: [4], delay: 4 },
        { type: "militia", count: 4, interval: 1.2, rows: "cycle", delay: 2 }
      ]
    },
    {
      gap: 28,
      groups: [
        { type: "juggernaut", count: 2, interval: 3, rows: [1, 3] },
        { type: "rpg", count: 2, interval: 2.2, rows: [0, 4], delay: 2 },
        { type: "rider", count: 4, interval: 0.9, rows: [2, 0, 4, 2], delay: 2 },
        { type: "shield", count: 2, interval: 1.8, rows: [0, 4], delay: 5 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "elite", count: 2, interval: 2.5, rows: [0, 4] },
        { type: "juggernaut", count: 1, rows: [2], delay: 1 },
        { type: "bomber", count: 3, interval: 1.3, rows: [1, 2, 3], delay: 2 },
        { type: "rpg", count: 2, interval: 2.2, rows: [0, 4], delay: 3 },
        { type: "militia", count: 5, interval: 0.8, rows: "random", delay: 1 }
      ],
      tip: "\u654C\u519B\u5927\u4E3E\u8FDB\u653B\uFF01\u5148\u5904\u7406\u706B\u7BAD\u5175\uFF0C\u518D\u7528 EMP \u51BB\u7ED3\u63A8\u8FDB\u4E2D\u7684\u91CD\u88C5\u536B\u961F\u3002"
    },
    {
      gap: 28,
      flag: true,
      groups: [
        { type: "juggernaut", count: 2, interval: 3, rows: [0, 4] },
        { type: "shield", count: 3, interval: 1.5, rows: [1, 2, 3], delay: 1 },
        { type: "elite", count: 2, interval: 2, rows: [2, 4], delay: 2 },
        { type: "bomber", count: 3, interval: 1.3, rows: [0, 2, 4], delay: 3 },
        { type: "rpg", count: 2, interval: 2, rows: [1, 3], delay: 4 },
        { type: "rider", count: 4, interval: 0.9, rows: [0, 2, 4, 1], delay: 4 },
        { type: "militia", count: 5, interval: 0.7, rows: "random", delay: 2 }
      ]
    }
  ];
  var L4_WAVES = [
    {
      gap: 0,
      groups: [
        { type: "militia", count: 3, interval: 1.8, rows: [0, 2, 4] },
        { type: "rpg", count: 1, rows: [2], delay: 3 },
        { type: "shield", count: 1, rows: [1], delay: 4 }
      ],
      tip: "\u8D64\u874E\u4F63\u5175\u56E2\u7684\u603B\u653B\u5F00\u59CB\u4E86\u3002\u7A33\u4F4F\u519B\u8D39\uFF0C\u51C6\u5907\u8FCE\u63A5\u300C\u5229\u7EF4\u5766\u300D\u3002"
    },
    {
      gap: 26,
      groups: [
        { type: "shield", count: 2, interval: 2, rows: [0, 4] },
        { type: "rider", count: 2, interval: 1.2, rows: [1, 3] },
        { type: "bomber", count: 2, interval: 1.8, rows: [2, 0], delay: 2 }
      ]
    },
    {
      gap: 24,
      flag: true,
      groups: [
        { type: "elite", count: 1, rows: [2], delay: 1 },
        { type: "juggernaut", count: 1, rows: [0], delay: 2 },
        { type: "rpg", count: 2, interval: 2.4, rows: [1, 3], delay: 2 },
        { type: "militia", count: 4, interval: 1.2, rows: "cycle", delay: 1 }
      ],
      tip: "\u7CBE\u82F1\u536B\u961F\u4E0E\u91CD\u88C5\u5175\u534F\u540C\u63A8\u8FDB\u3002\u5730\u96F7\u3001\u72D9\u51FB\u624B\u548C\u7535\u78C1\u70AE\u8BE5\u4E0A\u573A\u4E86\u3002"
    },
    {
      gap: 28,
      groups: [
        { type: "rider", count: 4, interval: 0.9, rows: [0, 2, 4, 1] },
        { type: "shield", count: 2, interval: 2, rows: [3, 1], delay: 1 },
        { type: "rpg", count: 1, rows: [4], delay: 3 }
      ]
    },
    {
      gap: 25,
      groups: [
        { type: "bomber", count: 3, interval: 1.4, rows: [1, 3, 0] },
        { type: "elite", count: 2, interval: 2.2, rows: [2, 4], delay: 2 },
        { type: "militia", count: 4, interval: 1, rows: "random", delay: 2 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "militia", count: 8, interval: 0.75, rows: "random" },
        { type: "juggernaut", count: 2, interval: 3, rows: [1, 3], delay: 2 },
        { type: "rpg", count: 2, interval: 2.2, rows: [0, 4], delay: 3 },
        { type: "rider", count: 3, interval: 0.9, rows: [2, 0, 4], delay: 4 }
      ],
      tip: "\u654C\u519B\u5927\u4E3E\u8FDB\u653B\uFF01\u628A EMP \u7559\u7ED9\u6700\u5371\u9669\u7684\u4E00\u6CE2\u51B2\u51FB\u3002"
    },
    {
      gap: 30,
      groups: [
        { type: "shield", count: 3, interval: 1.6, rows: [0, 2, 4] },
        { type: "bomber", count: 3, interval: 1.3, rows: [1, 3, 2], delay: 1.5 },
        { type: "elite", count: 1, rows: [4], delay: 4 },
        { type: "rpg", count: 2, interval: 2.2, rows: [0, 2], delay: 3 }
      ]
    },
    {
      gap: 28,
      groups: [
        { type: "juggernaut", count: 2, interval: 3.5, rows: [2, 0] },
        { type: "rider", count: 4, interval: 0.85, rows: [1, 3, 1, 3], delay: 1 },
        { type: "rpg", count: 2, interval: 2, rows: [2, 4], delay: 2 },
        { type: "militia", count: 4, interval: 0.9, rows: "random", delay: 3 }
      ]
    },
    {
      gap: 25,
      flag: true,
      groups: [
        { type: "elite", count: 2, interval: 2.2, rows: [1, 3] },
        { type: "shield", count: 4, interval: 1.4, rows: [0, 2, 4, 0], delay: 1 },
        { type: "bomber", count: 3, interval: 1.2, rows: [1, 2, 3], delay: 2 },
        { type: "rpg", count: 2, interval: 2, rows: [0, 4], delay: 3 },
        { type: "rider", count: 4, interval: 0.85, rows: [2, 0, 4, 2], delay: 3 },
        { type: "militia", count: 5, interval: 0.75, rows: "random", delay: 1 }
      ],
      tip: "\u5229\u7EF4\u5766\u5373\u5C06\u62B5\u8FBE\uFF01\u4FDD\u7559 EMP \u4E0E\u7A7A\u88AD\uFF0C\u96C6\u4E2D\u706B\u529B\u653B\u51FB\u5B83\u7684\u7EA2\u8272\u6838\u5FC3\u3002"
    },
    {
      gap: 30,
      flag: true,
      groups: [
        { type: "elite", count: 2, interval: 2.5, rows: [0, 4] },
        { type: "shield", count: 2, interval: 2, rows: [1, 3], delay: 1 },
        { type: "boss", count: 1, rows: [2], delay: 5 },
        { type: "rpg", count: 2, interval: 2.5, rows: [1, 3], delay: 9 },
        { type: "rider", count: 3, interval: 1.2, rows: [0, 2, 4], delay: 12 },
        { type: "bomber", count: 2, interval: 2, rows: [0, 4], delay: 14 }
      ]
    }
  ];
  var LEVEL_ORDER = ["level1", "level2", "level3", "level4", "endless"];
  var LEVELS = {
    level1: {
      id: "level1",
      index: 1,
      name: "\u6C99\u4E18\u524D\u54E8",
      codename: "\u9ECE\u660E\u884C\u52A8",
      en: "OP-01 DUNE OUTPOST",
      theme: "dusk",
      music: "dusk",
      clock: "18:40",
      place: "\u6C99\u4E18\u516C\u8DEF \xB7 \u7B2C 7 \u54E8\u7AD9",
      difficulty: 1,
      tagline: "\u8D64\u874E\u4F63\u5175\u56E2\u7684\u4FA6\u5BDF\u961F\u6B63\u6CBF\u7740\u5E9F\u5F03\u516C\u8DEF\u63A8\u8FDB\u3002\u5B88\u4F4F\u524D\u54E8\uFF0C\u4FDD\u4F4F\u8865\u7ED9\u7EBF\u3002",
      briefing: [
        "\u8D64\u874E\u4F63\u5175\u56E2\u7684\u5148\u5934\u90E8\u961F\u51FA\u73B0\u5728\u6C99\u4E18\u516C\u8DEF\u5C3D\u5934\u3002",
        "\u4F60\u662F\u7B2C 7 \u54E8\u7AD9\u7684\u6307\u6325\u5B98\uFF1A\u7528\u8865\u7ED9\u8F66\u7B79\u63AA\u519B\u8D39\uFF0C\u628A\u4E94\u4E2A\u901A\u9053\u5168\u90E8\u5C01\u6B7B\u3002",
        "\u6BCF\u8DEF\u5404\u914D\u6709\u4E00\u95E8\u8FD1\u9632\u70AE\uFF0C\u53EA\u4F1A\u5728\u654C\u4EBA\u903C\u8FD1\u603B\u90E8\u65F6\u81EA\u52A8\u5F00\u706B\u4E00\u6B21\u3002"
      ],
      intel: [
        { enemy: "militia", note: "\u6570\u91CF\u6700\u591A\u7684\u6B65\u5175\uFF0C\u4EFB\u4F55\u706B\u529B\u90FD\u80FD\u5904\u7406\u3002" },
        { enemy: "shield", note: "\u8010\u4E45 700\uFF0C\u63A8\u8350\u6DB2\u6C2E\u51CF\u901F\u540E\u96C6\u706B\u6216\u5730\u96F7\u79D2\u6740\u3002" },
        { enemy: "rider", note: "\u901F\u5EA6\u6781\u5FEB\uFF0C\u522B\u8BA9\u901A\u9053\u51FA\u73B0\u7A7A\u6863\u3002" },
        { enemy: "bomber", note: "\u8D34\u8FD1\u540E 1 \u79D2\u81EA\u7206\uFF0C\u6DB2\u6C2E\u51CF\u901F\u53EF\u5EF6\u957F\u51FB\u6BD9\u7A97\u53E3\u3002" },
        { enemy: "rpg", note: "\u505C\u5728\u8FDC\u5904\u53D1\u5C04\u706B\u7BAD\u5F39\uFF0C\u6563\u5175\u7EBF\u5BB9\u6613\u88AB\u9010\u4E2A\u70B9\u540D\u3002" }
      ],
      startFunds: 250,
      firstDelay: 22,
      crateMin: 8.5,
      crateMax: 11.5,
      waves: L1_WAVES,
      rewards: ["\u89E3\u9501 \u72D9\u51FB\u624B \xB7 \u65E0\u4EBA\u673A\u8702\u7FA4 \xB7 \u7535\u5B50\u6218\u8F66 \xB7 \u6218\u5730\u7EF4\u4FEE", "\u5F00\u542F\u884C\u52A8\u300C\u9713\u8679\u9AD8\u67B6\u300D"],
      accent: "#ff9a45",
      objective: "\u5B88\u4F4F\u5168\u90E8 5 \u6761\u901A\u9053\uFF0C\u51FB\u9000\u8D64\u874E\u4FA6\u5BDF\u961F\u3002"
    },
    level2: {
      id: "level2",
      index: 2,
      name: "\u9713\u8679\u9AD8\u67B6",
      codename: "\u5348\u591C\u94C1\u6D41",
      en: "OP-02 NEON OVERPASS",
      theme: "neon",
      music: "neon",
      clock: "02:15",
      place: "\u65B0\u6E2F\u5E02 \xB7 \u4E09\u53F7\u9AD8\u67B6\u6865",
      difficulty: 2,
      tagline: "\u96E8\u591C\uFF0C\u8D64\u874E\u7684\u6469\u6258\u5316\u7EB5\u961F\u6B63\u6CBF\u9AD8\u67B6\u6865\u6740\u5411\u5E02\u4E2D\u5FC3\u3002\u7528\u94A2\u94C1\u4E0E\u706B\u529B\u628A\u6865\u9762\u5835\u6B7B\u3002",
      briefing: [
        "\u66B4\u96E8\u51B2\u5237\u7740\u65B0\u6E2F\u5E02\u7684\u9AD8\u67B6\u6865\uFF0C\u9713\u8679\u706F\u4E0B\u5168\u662F\u5F15\u64CE\u7684\u8F70\u9E23\u3002",
        "\u654C\u4EBA\u6D3E\u51FA\u4E86\u706B\u7BAD\u5175\u4E0E\u7CBE\u82F1\u536B\u961F\uFF0C\u5355\u9760\u76FE\u536B\u786C\u9876\u4F1A\u88AB\u9010\u4E2A\u70B9\u6389\u3002",
        "\u65B0\u914D\u53D1\u7684\u65E0\u4EBA\u673A\u8702\u7FA4\u4E0E\u7535\u5B50\u6218\u8F66\u5DF2\u62B5\u8FBE\uFF1A\u524D\u8005\u8DE8\u901A\u9053\u70B9\u6740\u6F0F\u7F51\u4E4B\u9C7C\uFF0C\u540E\u8005\u80FD\u8BA9\u706B\u7BAD\u5175\u4E0E\u7206\u7834\u5175\u54D1\u706B\u3002"
      ],
      intel: [
        { enemy: "rider", note: "\u6210\u961F\u51B2\u950B\uFF0C\u7528\u6DB2\u6C2E\u4E0E\u55B7\u706B\u5175\u6784\u7B51\u51CF\u901F\u706B\u5899\u3002" },
        { enemy: "rpg", note: "\u72D9\u51FB\u624B\u7684\u6700\u7231\uFF1A\u4E00\u53D1 150 \u4F24\u5BB3\uFF0C\u4E24\u53D1\u5E26\u8D70\u3002" },
        { enemy: "juggernaut", note: "1350 \u8010\u4E45\uFF0C\u5730\u96F7\u3001\u8FEB\u51FB\u70AE\u4E0E\u7535\u78C1\u70AE\u6548\u7387\u6700\u9AD8\u3002" },
        { enemy: "elite", note: "\u5916\u9AA8\u9ABC\u536B\u961F\uFF0C\u653B\u9AD8\u8840\u539A\uFF0C\u5343\u4E07\u522B\u653E\u8FDB\u540E\u6392\u3002" },
        { enemy: "bomber", note: "\u6DF7\u5728\u4EBA\u7FA4\u4E2D\u51B2\u5411\u76FE\u536B\uFF0C\u5730\u96F7\u53EF\u4EE5\u5728\u534A\u8DEF\u622A\u4F4F\u3002" }
      ],
      startFunds: 275,
      firstDelay: 24,
      crateMin: 8.2,
      crateMax: 11,
      waves: L2_WAVES,
      rewards: ["\u89E3\u9501 \u4E3B\u6218\u5766\u514B \xB7 \u8F68\u9053\u7535\u78C1\u70AE \xB7 EMP \u8109\u51B2", "\u5F00\u542F\u884C\u52A8\u300C\u6781\u5BD2\u8D27\u573A\u300D"],
      accent: "#ff5aa8",
      objective: "\u51FB\u9000\u8D64\u874E\u6469\u6258\u5316\u7EB5\u961F\uFF0C\u5B88\u4F4F\u4E09\u53F7\u9AD8\u67B6\u6865\u3002"
    },
    level3: {
      id: "level3",
      index: 3,
      name: "\u6781\u5BD2\u8D27\u573A",
      codename: "\u767D\u5E55\u7A81\u56F4",
      en: "OP-03 FROZEN DEPOT",
      theme: "snow",
      music: "snow",
      clock: "06:10",
      place: "\u5317\u5883 \xB7 \u7B2C 9 \u96C6\u88C5\u7BB1\u8D27\u573A",
      difficulty: 3,
      tagline: "\u96F6\u4E0B\u4E09\u5341\u5EA6\uFF0C\u8D64\u874E\u4E3B\u529B\u88C5\u7532\u7EB5\u961F\u8E0F\u96EA\u800C\u6765\u3002\u7535\u78C1\u70AE\u4E0E EMP \u5DF2\u5C31\u7EEA\uFF0C\u8BA9\u94A2\u94C1\u5728\u51BB\u539F\u4E0A\u7184\u706B\u3002",
      briefing: [
        "\u5317\u5883\u8D27\u573A\u7684\u8865\u7ED9\u5217\u8F66\u88AB\u98CE\u96EA\u56F0\u4F4F\uFF0C\u8D64\u874E\u4E3B\u529B\u6B63\u4ECE\u51B0\u539F\u65B9\u5411\u538B\u8FC7\u6765\u3002",
        "\u8FD9\u4E00\u6218\u654C\u4EBA\u4EE5\u91CD\u88C5\u5175\u3001\u7CBE\u82F1\u536B\u961F\u548C\u706B\u7BAD\u5175\u4E3A\u4E3B\uFF0C\u786C\u62FC\u706B\u529B\u4F1A\u5F88\u5FEB\u8017\u5C3D\u519B\u8D39\u3002",
        "\u4E3B\u6218\u5766\u514B\u80FD\u7528\u590D\u5408\u88C5\u7532\u9876\u4F4F\u6B63\u9762\uFF0C\u8F68\u9053\u7535\u78C1\u70AE\u8D2F\u7A7F\u6574\u6761\u901A\u9053\uFF0CEMP \u5219\u80FD\u8BA9\u5168\u573A\u654C\u4EBA\u762B\u75EA 4.5 \u79D2\u3002"
      ],
      intel: [
        { enemy: "juggernaut", note: "\u6210\u7FA4\u51FA\u73B0\u3002EMP \u5B9A\u4F4F\u540E\u7528\u7535\u78C1\u70AE\u548C\u55B7\u706B\u5175\u96C6\u4E2D\u5904\u7406\u3002" },
        { enemy: "elite", note: "\u901F\u5EA6\u5FEB\u3001\u4F24\u5BB3\u9AD8\uFF0C\u7528\u8FEB\u51FB\u70AE\u4E0E\u5730\u96F7\u524A\u51CF\u6570\u91CF\u3002" },
        { enemy: "rpg", note: "\u8EB2\u5728\u91CD\u88C5\u5175\u8EAB\u540E\u8F93\u51FA\uFF0C\u72D9\u51FB\u624B\u4F18\u5148\u51FB\u6740\u3002" },
        { enemy: "bomber", note: "\u81EA\u7206\u4F24\u5BB3 1000\uFF0C\u76FE\u536B\u88AB\u70B8\u5F00\u540E\u9635\u7EBF\u4F1A\u77AC\u95F4\u5D29\u6E83\u3002" },
        { enemy: "shield", note: "\u4E3A\u540E\u6392\u4E89\u53D6\u8F93\u51FA\u7684\u79FB\u52A8\u63A9\u4F53\uFF0C\u522B\u8BA9\u5B83\u4EEC\u8D34\u8138\u3002" }
      ],
      startFunds: 300,
      firstDelay: 24,
      crateMin: 8,
      crateMax: 10.8,
      waves: L3_WAVES,
      rewards: ["\u89E3\u9501 \u81EA\u884C\u706B\u70AE \xB7 \u5F00\u542F\u884C\u52A8\u300C\u7194\u7089\u9632\u7EBF\u300D", "\u6700\u7EC8\u51B3\u6218\uFF1A\u5229\u7EF4\u5766"],
      accent: "#74d8ff",
      objective: "\u62B5\u6297\u8D64\u874E\u91CD\u88C5\u96C6\u7FA4\uFF0C\u5B88\u4F4F\u6781\u5730\u8865\u7ED9\u8D27\u573A\u3002"
    },
    level4: {
      id: "level4",
      index: 4,
      name: "\u7194\u7089\u9632\u7EBF",
      codename: "\u94C1\u5E55\u884C\u52A8",
      en: "OP-04 OPERATION IRON VEIL",
      theme: "inferno",
      music: "inferno",
      clock: "23:50",
      place: "\u9ED1\u5CAD \xB7 \u8D64\u874E\u7194\u7089\u57FA\u5730\u5916\u56F4",
      difficulty: 4,
      tagline: "\u8D64\u874E\u4F63\u5175\u56E2\u628A\u6700\u540E\u7684\u5E95\u724C\u63A8\u4E0A\u4E86\u706B\u7EBF\u2014\u2014\u79FB\u52A8\u8981\u585E\u300C\u5229\u7EF4\u5766\u300D\u3002\u51FB\u788E\u5B83\u7684\u6838\u5FC3\uFF0C\u7EC8\u7ED3\u8FD9\u573A\u6218\u4E89\u3002",
      briefing: [
        "\u8D64\u874E\u628A\u6240\u6709\u6B8B\u4F59\u5175\u529B\u96C6\u4E2D\u5728\u7194\u7089\u57FA\u5730\u5916\u56F4\uFF0C\u51C6\u5907\u5B64\u6CE8\u4E00\u63B7\u3002",
        "\u91CD\u88C5\u8981\u585E\u300C\u5229\u7EF4\u5766\u300D\u5C06\u5728\u654C\u519B\u603B\u653B\u7684\u9AD8\u6F6E\u51FA\u73B0\uFF0C\u5B83\u6709\u4E09\u79CD\u5F62\u6001\u4E0E\u4E24\u8F6E\u589E\u63F4\u3002",
        "\u5B83\u7684\u4E3B\u70AE\u4F1A\u6467\u6BC1\u6321\u8DEF\u7684\u76FE\u536B\uFF0C\u5BFC\u5F39\u9F50\u5C04\u4F1A\u9501\u5B9A\u6211\u65B9\u540E\u6392\u3002\u7528 EMP \u6253\u65AD\u8282\u594F\uFF0C\u5728\u6838\u5FC3\u66B4\u9732\u65F6\u503E\u6CFB\u5168\u90E8\u706B\u529B\u3002"
      ],
      intel: [
        { enemy: "boss", note: "15000 \u8010\u4E45\u300266% / 33% \u8840\u91CF\u8FDB\u5165\u65B0\u9636\u6BB5\uFF0C\u53EC\u5524\u63F4\u519B\u5E76\u52A0\u5FEB\u5BFC\u5F39\u9F50\u5C04\u3002" },
        { enemy: "elite", note: "\u5229\u7EF4\u5766\u7684\u8D34\u8EAB\u536B\u961F\uFF0C\u4F1A\u4F18\u5148\u51B2\u5411\u6211\u65B9\u524D\u6392\u3002" },
        { enemy: "juggernaut", note: "\u4E3A\u5229\u7EF4\u5766\u6321\u67AA\u7684\u91CD\u88C5\u8089\u76FE\uFF0C\u7528\u7535\u78C1\u70AE\u8D2F\u7A7F\u3002" },
        { enemy: "rpg", note: "\u8FDC\u7A0B\u6E85\u5C04\u3002\u522B\u8BA9\u5B83\u4EEC\u6D3B\u592A\u4E45\uFF0C\u5426\u5219\u76FE\u536B\u4F1A\u88AB\u78E8\u7A7F\u3002" },
        { enemy: "bomber", note: "\u8D81\u6DF7\u4E71\u9760\u8FD1\u9635\u7EBF\uFF0C\u6DB2\u6C2E\u51CF\u901F + \u72D9\u51FB\u624B\u70B9\u6740\u3002" }
      ],
      startFunds: 350,
      firstDelay: 26,
      crateMin: 7.8,
      crateMax: 10.5,
      waves: L4_WAVES,
      rewards: ["\u89E3\u9501\u300C\u65E0\u5C3D\u706B\u7EBF\u300D", "\u5168\u90E8\u6218\u5F79\u901A\u5173\u7EAA\u5FF5\uFF1A\u94C1\u5E55\u52CB\u7AE0"],
      accent: "#ff6a3a",
      objective: "\u51FB\u6BC1\u79FB\u52A8\u8981\u585E\u300C\u5229\u7EF4\u5766\u300D\uFF0C\u7EC8\u7ED3\u8D64\u874E\u4F63\u5175\u56E2\u3002"
    },
    endless: {
      id: "endless",
      index: 99,
      name: "\u65E0\u5C3D\u706B\u7EBF",
      codename: "\u9713\u8679\u56F4\u57CE",
      en: "ENDLESS SIEGE",
      theme: "neon",
      music: "endless",
      clock: "03:33",
      place: "\u65B0\u6E2F\u5E02 \xB7 \u6C38\u591C\u9632\u7EBF",
      difficulty: 5,
      tagline: "\u6CA1\u6709\u63F4\u519B\uFF0C\u6CA1\u6709\u5C3D\u5934\u3002\u8D64\u874E\u7684\u6B8B\u90E8\u4ECE\u9AD8\u67B6\u6865\u53E6\u4E00\u7AEF\u6E90\u6E90\u4E0D\u65AD\u6D8C\u6765\uFF0C\u4F60\u80FD\u575A\u5B88\u5230\u7B2C\u51E0\u6CE2\uFF1F",
      briefing: [
        "\u5168\u5355\u4F4D\u89E3\u9501\uFF0C\u521D\u59CB\u519B\u8D39 500\u3002\u654C\u519B\u4F1A\u4E00\u6CE2\u6BD4\u4E00\u6CE2\u5F3A\uFF0C\u5E76\u4E14\u5B9A\u671F\u6D3E\u51FA\u5F3A\u5316\u7248\u5229\u7EF4\u5766\u3002",
        "\u6BCF 5 \u6CE2\u662F\u91CD\u88C5\u7A81\u88AD\uFF0C\u6BCF 10 \u6CE2\u662F\u9996\u9886\u6CE2\u3002\u654C\u4EBA\u8010\u4E45\u968F\u6CE2\u6B21\u6301\u7EED\u63D0\u5347\u3002",
        "\u4F60\u7684\u6210\u7EE9\u662F\u575A\u5B88\u5230\u7684\u6CE2\u6B21\u4E0E\u603B\u51FB\u6740\u6570\uFF0C\u5FEB\u7528\u4F60\u6700\u64C5\u957F\u7684\u9635\u5BB9\u6311\u6218\u6781\u9650\u5427\u3002"
      ],
      intel: [
        { enemy: "boss", note: "\u7B2C 10 / 20 / 30 \u6CE2\u767B\u573A\uFF0C\u8010\u4E45\u9010\u6B21\u63D0\u5347\u3002" },
        { enemy: "juggernaut", note: "\u7B2C 6 \u6CE2\u5F00\u59CB\u968F\u6CE2\u6B21\u6210\u500D\u589E\u52A0\u3002" },
        { enemy: "rpg", note: "\u540E\u671F\u6BCF\u6CE2\u90FD\u4F1A\u6210\u7FA4\u51FA\u73B0\uFF0C\u72D9\u51FB\u624B\u4E0E\u7535\u78C1\u70AE\u4E0D\u53EF\u5C11\u3002" },
        { enemy: "bomber", note: "\u540E\u671F\u6CE2\u6B21\u7684\u6838\u5FC3\u5A01\u80C1\uFF0C\u4FDD\u6301\u901A\u9053\u51CF\u901F\u3002" }
      ],
      startFunds: 500,
      firstDelay: 22,
      crateMin: 7.5,
      crateMax: 10,
      waves: [],
      rewards: [],
      endless: true,
      accent: "#ffd15a",
      objective: "\u5728\u65E0\u5C3D\u653B\u52BF\u4E2D\u575A\u5B88\u5C3D\u53EF\u80FD\u591A\u7684\u6CE2\u6B21\u3002"
    }
  };
  function buildEndlessWaves() {
    const waves = [];
    for (let w = 1; w <= 30; w++) {
      const hm = Math.round((1 + (w - 1) * 0.085) * 100) / 100;
      const gap = w === 1 ? 0 : Math.max(15, 25 - w * 0.28);
      const bossWave = w % 10 === 0;
      const flag = w % 5 === 0;
      const groups = [];
      if (bossWave) {
        const tier = w / 10;
        const bossMul = 1 + 0.3 * (tier - 1);
        groups.push({ type: "elite", count: 1 + (tier > 1 ? 1 : 0), interval: 2.4, rows: [0, 4], hpMul: hm });
        groups.push({ type: "shield", count: 2, interval: 2, rows: [1, 3], delay: 1, hpMul: hm });
        groups.push({ type: "boss", count: 1, rows: [2], delay: 5, hpMul: bossMul });
        groups.push({ type: "rpg", count: Math.min(3, 1 + tier), interval: 2.4, rows: [1, 3, 0], delay: 9, hpMul: hm });
        groups.push({ type: "rider", count: 3, interval: 1.1, rows: [0, 2, 4], delay: 12, hpMul: hm });
        waves.push({
          gap,
          flag: true,
          groups,
          tip: `\u7B2C ${w} \u6CE2\uFF1A\u5F3A\u5316\u578B\u300C\u5229\u7EF4\u5766\u300D\u6765\u88AD\uFF01\u7559\u597D EMP \u548C\u7A7A\u88AD\u3002`
        });
        continue;
      }
      const militiaCount = Math.min(14, 3 + Math.floor(w * 0.55));
      groups.push({
        type: "militia",
        count: militiaCount,
        interval: Math.max(0.55, 1.9 - w * 0.04),
        rows: "random",
        delay: 0,
        hpMul: hm
      });
      const shieldCount = Math.min(4, 1 + Math.floor(w / 3));
      groups.push({ type: "shield", count: shieldCount, interval: 2.1, rows: "cycle", delay: Math.min(4, 0.6 + w * 0.1), hpMul: hm });
      if (w >= 3) {
        groups.push({ type: "rider", count: Math.min(6, 1 + Math.floor(w / 4)), interval: 1.05, rows: "random", delay: 2, hpMul: hm });
      }
      if (w >= 4) {
        groups.push({ type: "bomber", count: Math.min(3, 1 + Math.floor(w / 7)), interval: 1.5, rows: "random", delay: 3, hpMul: hm });
      }
      if (w >= 5) {
        groups.push({ type: "rpg", count: Math.min(3, 1 + Math.floor(w / 8)), interval: 2.4, rows: "random", delay: 4, hpMul: hm });
      }
      if (w >= 6) {
        groups.push({ type: "juggernaut", count: Math.min(2, 1 + Math.floor(w / 12)), interval: 3.2, rows: "random", delay: 3, hpMul: hm });
      }
      if (w >= 7) {
        groups.push({ type: "elite", count: Math.min(2, 1 + Math.floor(w / 14)), interval: 2.4, rows: "random", delay: 5, hpMul: hm });
      }
      waves.push({
        gap,
        flag,
        groups,
        tip: flag ? w % 5 === 0 && w % 10 !== 0 ? `\u7B2C ${w} \u6CE2\uFF1A\u91CD\u88C5\u7A81\u88AD\uFF01\u7A33\u4F4F\u524D\u6392\uFF0C\u522B\u7701\u6280\u80FD\u3002` : void 0 : void 0
      });
    }
    return waves;
  }
  LEVELS.endless.waves = buildEndlessWaves();
  var CAMPAIGN_IDS = ["level1", "level2", "level3", "level4"];

  // src/game/engine.ts
  var CRATE_LAND_TIME = 0.75;
  var CRATE_LIFE = 12;
  var TORSO = 34;
  var clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  var Engine = class {
    constructor(level, opts = {}) {
      this.time = 0;
      this.funds = 0;
      this.phase = "playing";
      this.units = [];
      this.enemies = [];
      this.bullets = [];
      this.shells = [];
      this.strikes = [];
      this.rockets = [];
      this.warnings = [];
      this.bombs = [];
      this.pickups = [];
      this.cards = [];
      this.supports = [];
      this.laneDefense = [];
      /** Currently spawned wave index, -1 before the first wave starts. */
      this.waveIndex = -1;
      this.activeSpawns = [];
      this.events = [];
      /** Set when a boss death triggers the short victory cinematic. */
      this.finishing = null;
      this.finishT = 0;
      this.bossDown = false;
      this.bossSpawned = false;
      this.nextId = 1;
      this.level = level;
      this.recordEvents = opts.events !== false;
      const seed = (opts.seed ?? 20261220) >>> 0;
      this.rng = mulberry32(seed ^ 2654435769);
      this.plan = compilePlan(level, seed);
      this.funds = level.startFunds;
      this.autoPickup = !!opts.autoPickup;
      this.cards = UNIT_ORDER.map((id) => ({ id, cd: 0 }));
      this.supports = SUPPORT_ORDER.map((id) => ({ id, cd: 0 }));
      this.laneDefense = Array.from({ length: ROWS }, () => ({ available: true, active: 0, used: false }));
      this.stats = {
        kills: 0,
        unitsDeployed: 0,
        unitsLost: 0,
        cramUsed: 0,
        cratesCollected: 0,
        fundsEarned: 0,
        spent: 0,
        salvaged: 0,
        bossKills: 0,
        supportsUsed: 0,
        minesTriggered: 0,
        healed: 0,
        wavesStarted: 0,
        time: 0
      };
      this.pickupT = Math.min(4.2, Math.max(3.2, level.crateMin * 0.5));
    }
    // ---------------------------------------------------------------- events
    emit(type, data = {}) {
      if (!this.recordEvents) return;
      this.events.push({ ...data, type });
    }
    takeEvents() {
      if (this.events.length === 0) return [];
      const out = this.events;
      this.events = [];
      return out;
    }
    // ------------------------------------------------------------ public API
    get waveCount() {
      return this.plan.waves.length;
    }
    get wavesStarted() {
      return Math.max(0, this.waveIndex + 1);
    }
    get totalWaves() {
      return this.plan.waves.length;
    }
    isOver() {
      return this.phase !== "playing";
    }
    unitAt(row, col) {
      for (const u of this.units) {
        if (!u.dead && u.row === row && u.col === col) return u;
      }
      return void 0;
    }
    nextWaveIn() {
      const next = this.waveIndex + 1;
      if (next >= this.plan.waves.length) return null;
      return Math.max(0, this.plan.waves[next].startAt - this.time);
    }
    /** Campaign progress 0..1; 0.985 cap until victory. */
    progressFrac() {
      if (this.phase === "victory") return 1;
      if (this.level.endless) return 0;
      if (this.plan.lastWaveAt <= 0) return 0;
      return Math.min(0.985, this.time / this.plan.lastWaveAt);
    }
    getCard(id) {
      return this.cards.find((c) => c.id === id) ?? { id, cd: 0 };
    }
    getSupport(id) {
      return this.supports.find((s2) => s2.id === id) ?? { id, cd: 0 };
    }
    setAutoPickup(v) {
      this.autoPickup = v;
    }
    placeUnit(type, row, col) {
      if (this.phase !== "playing" || this.finishing) return { ok: false, reason: "phase" };
      if (!Number.isInteger(row) || !Number.isInteger(col) || row < 0 || row >= ROWS || col < 0 || col >= COLS) {
        return { ok: false, reason: "bounds" };
      }
      const def = UNIT_DEFS[type];
      const card = this.cards.find((c) => c.id === type);
      if (!card) return { ok: false, reason: "unknown" };
      if (card.cd > 0) return { ok: false, reason: "cooldown" };
      if (this.funds < def.cost) return { ok: false, reason: "funds" };
      if (this.unitAt(row, col)) return { ok: false, reason: "occupied" };
      this.funds -= def.cost;
      card.cd = def.cooldown;
      const u = {
        uid: this.nextId++,
        type,
        row,
        col,
        x: cellX(col),
        y: laneY(row),
        hp: def.hp,
        maxHp: def.hp,
        dead: false,
        age: 0,
        timer: 0,
        armT: 0,
        armed: false,
        charging: false,
        chargeT: 0,
        recoil: 0,
        muzzleT: 0,
        flameT: 0,
        produceT: 0,
        hitT: 0,
        healT: 0,
        gunAlt: 0,
        spent: def.cost
      };
      if (type === "supply") u.timer = SUPPLY_PRODUCTION.firstDelay;
      if (type === "mine") u.armT = MINE.armTime;
      if (type === "ew") u.timer = EW.firstDelay;
      this.units.push(u);
      this.stats.unitsDeployed++;
      this.stats.spent += def.cost;
      this.emit("deploy", { uid: u.uid, unit: type, row, col, x: u.x, y: u.y });
      return { ok: true };
    }
    salvageAt(row, col) {
      if (this.phase !== "playing" || this.finishing) return { ok: false, reason: "phase" };
      const u = this.unitAt(row, col);
      if (!u) return { ok: false, reason: "empty" };
      u.dead = true;
      u.hp = 0;
      const refund = Math.floor(UNIT_DEFS[u.type].cost * SALVAGE_REFUND);
      this.funds += refund;
      this.stats.fundsEarned += refund;
      this.stats.salvaged++;
      this.emit("salvage", { uid: u.uid, unit: u.type, row, col, x: u.x, y: u.y, refund });
      return { ok: true };
    }
    tryUseSupport(id, target) {
      if (id === "shovel") return { ok: false, reason: "shovel" };
      if (this.phase !== "playing" || this.finishing) return { ok: false, reason: "phase" };
      const st = this.supports.find((s2) => s2.id === id);
      const def = SUPPORT_DEFS[id];
      if (!st) return { ok: false, reason: "unknown" };
      if (st.cd > 0) return { ok: false, reason: "cooldown" };
      if (this.funds < def.cost) return { ok: false, reason: "funds" };
      if (id === "airstrike") {
        if (!target) return { ok: false, reason: "target" };
        const tx = clamp(target.x, GRID_X + 56, GRID_RIGHT - 34);
        const ty = clamp(target.y, GRID_Y + 46, GRID_BOTTOM - 26);
        this.funds -= def.cost;
        st.cd = def.cooldown;
        this.stats.supportsUsed++;
        this.stats.spent += def.cost;
        AIRSTRIKE.bombs.forEach((b, i) => {
          this.bombs.push({
            bid: this.nextId++,
            x: clamp(tx + b.dx, GRID_X + 20, GRID_RIGHT + 30),
            y: clamp(ty + b.dy, GRID_Y + 24, GRID_BOTTOM + 10),
            t: 0,
            delay: 0.42 + b.delay,
            radius: AIRSTRIKE.bombRadius,
            damage: AIRSTRIKE.bombDamage,
            exploded: false,
            dead: false,
            delayIdx: i
          });
        });
        this.emit("airstrikeCall", { x: tx, y: ty });
        return { ok: true };
      }
      if (id === "emp") {
        const alive = this.enemies.filter((e) => !e.dead);
        if (alive.length === 0) return { ok: false, reason: "noTarget" };
        this.funds -= def.cost;
        st.cd = def.cooldown;
        this.stats.supportsUsed++;
        this.stats.spent += def.cost;
        for (const e of alive) {
          if (e.dead) continue;
          if (e.type === "boss") {
            e.stunUntil = Math.max(e.stunUntil, this.time + EMP.bossStun);
            this.damageEnemy(e, EMP.bossDamage, "emp", { heavy: true });
          } else {
            e.stunUntil = Math.max(e.stunUntil, this.time + EMP.stun);
            this.damageEnemy(e, EMP.damage, "emp", { silent: true });
          }
        }
        this.emit("emp", {});
        return { ok: true };
      }
      if (id === "repair") {
        const hurt = this.units.filter((u) => !u.dead && u.hp < u.maxHp);
        if (hurt.length === 0) return { ok: false, reason: "noTarget" };
        this.funds -= def.cost;
        st.cd = def.cooldown;
        this.stats.supportsUsed++;
        this.stats.spent += def.cost;
        let healed = 0;
        for (const u of hurt) {
          const before = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + u.maxHp * REPAIR.healFrac);
          u.healT = 0.7;
          healed += u.hp - before;
        }
        this.stats.healed += healed;
        this.emit("repair", { healed });
        return { ok: true };
      }
      return { ok: false, reason: "unknown" };
    }
    collectPickupAt(x, y) {
      if (this.phase !== "playing") return false;
      let best = null;
      let bestD = 52;
      for (const p of this.pickups) {
        if (p.dead) continue;
        const d = Math.hypot(p.x - x, p.y - y);
        if (d <= bestD) {
          bestD = d;
          best = p;
        }
      }
      if (best) {
        this.collectPickup(best);
        return true;
      }
      return false;
    }
    collectPickup(p) {
      if (p.dead) return;
      p.dead = true;
      this.funds += p.value;
      this.stats.fundsEarned += p.value;
      this.stats.cratesCollected++;
      this.emit("pickup", { pid: p.pid, x: p.x, y: p.y, value: p.value });
    }
    starRating() {
      if (this.stats.cramUsed === 0) return 3;
      if (this.stats.cramUsed <= 2) return 2;
      return 1;
    }
    summary() {
      const victory = this.phase === "victory";
      const wavesReached = Math.max(0, this.waveIndex + 1);
      const endless = !!this.level.endless;
      return {
        levelId: this.level.id,
        levelName: this.level.name,
        endless,
        victory,
        stars: victory ? this.starRating() : 0,
        time: this.time,
        wavesReached,
        wavesCleared: victory ? this.plan.waves.length : Math.max(0, this.waveIndex),
        totalWaves: this.plan.waves.length,
        kills: this.stats.kills,
        fundsEarned: this.stats.fundsEarned,
        unitsDeployed: this.stats.unitsDeployed,
        unitsLost: this.stats.unitsLost,
        cramUsed: this.stats.cramUsed,
        bossKilled: this.stats.bossKills > 0,
        score: endless ? wavesReached * 100 + Math.round(this.stats.kills * 5) : 0,
        stats: { ...this.stats, time: this.time }
      };
    }
    // -------------------------------------------------------------- main step
    update(dt) {
      if (dt <= 0) return;
      if (this.phase !== "playing") return;
      if (this.finishing === "victory") {
        this.time += dt;
        this.finishT -= dt;
        if (this.finishT <= 0) {
          this.phase = "victory";
          this.stats.time = this.time;
          this.emit("victory", { boss: this.bossDown });
        }
        return;
      }
      this.time += dt;
      for (const c of this.cards) if (c.cd > 0) c.cd = Math.max(0, c.cd - dt);
      for (const s2 of this.supports) if (s2.cd > 0) s2.cd = Math.max(0, s2.cd - dt);
      for (const l of this.laneDefense) if (l.active > 0) l.active = Math.max(0, l.active - dt);
      this.updateWaves();
      this.updatePickups(dt);
      this.updateUnits(dt);
      this.updateEnemies(dt);
      if (this.phase !== "playing") {
        this.stats.time = this.time;
        return;
      }
      this.updateStrikes(dt);
      this.updateBullets(dt);
      this.updateShells(dt);
      this.updateRockets(dt);
      this.updateWarnings(dt);
      this.updateBombs(dt);
      if (this.phase !== "playing") {
        this.stats.time = this.time;
        return;
      }
      this.cleanup();
      this.checkVictory();
    }
    // ------------------------------------------------------------------ waves
    updateWaves() {
      while (this.waveIndex + 1 < this.plan.waves.length && this.time >= this.plan.waves[this.waveIndex + 1].startAt) {
        this.waveIndex++;
        const w = this.plan.waves[this.waveIndex];
        for (const ev of w.events) this.activeSpawns.push(ev);
        this.activeSpawns.sort((a, b) => a.time - b.time || a.waveIndex - b.waveIndex);
        this.stats.wavesStarted = this.waveIndex + 1;
        const final = this.waveIndex === this.plan.waves.length - 1;
        let tip = w.tip;
        if (final && !tip) {
          tip = w.boss ? "\u6700\u7EC8\u6CE2\u6B21\uFF01\u51FB\u6BC1\u5229\u7EF4\u5766\uFF0C\u7EC8\u7ED3\u8D64\u874E\u4F63\u5175\u56E2\uFF01" : "\u6700\u7EC8\u6CE2\u6B21\uFF01\u575A\u6301\u4F4F\uFF0C\u80DC\u5229\u5C31\u5728\u773C\u524D\uFF01";
        }
        this.emit("wave", {
          index: w.index,
          flag: w.flag,
          tip: tip ?? "",
          boss: w.boss,
          total: this.plan.waves.length,
          final,
          endless: !!this.level.endless
        });
      }
      while (this.activeSpawns.length > 0 && this.activeSpawns[0].time <= this.time) {
        const ev = this.activeSpawns.shift();
        this.spawnEnemy(ev.type, ev.row, { hpMul: ev.hpMul, waveIndex: ev.waveIndex });
      }
    }
    spawnEnemy(type, row, opts = {}) {
      const def = ENEMY_DEFS[type];
      const hpMul = opts.hpMul ?? 1;
      const maxHp = Math.max(1, Math.round(def.hp * hpMul));
      const isBoss = type === "boss";
      const x = opts.x ?? (isBoss ? SPAWN_X + 4 : SPAWN_X + this.rng() * 26);
      const e = {
        eid: this.nextId++,
        type,
        row: clamp(Math.round(row), 0, ROWS - 1),
        x,
        hp: maxHp,
        maxHp,
        speed: def.speed,
        contact: def.contact,
        dead: false,
        age: 0,
        waveIndex: opts.waveIndex ?? Math.max(0, this.waveIndex),
        hpMul,
        attackT: type === "boss" ? 1.2 : 0.35,
        shotT: 0,
        shotAnimT: 0,
        hitFlash: 0,
        slowUntil: 0,
        stunUntil: 0,
        burnUntil: 0,
        burnDps: 0,
        burnTick: 0,
        fusing: false,
        fuseT: 0,
        attacking: false,
        targetUid: 0,
        phase: 1,
        specialT: isBoss ? 8 : 0,
        hpBarT: 0
      };
      this.enemies.push(e);
      if (isBoss) {
        this.bossSpawned = true;
        this.emit("bossSpawn", { eid: e.eid, row: e.row, x: e.x, maxHp });
      } else {
        this.emit("enemySpawn", { eid: e.eid, type, row: e.row, x: e.x });
      }
      return e;
    }
    // ---------------------------------------------------------------- pickups
    updatePickups(dt) {
      if (this.autoPickup) {
        for (const p of this.pickups) {
          if (!p.dead && !p.falling) this.collectPickup(p);
        }
      }
      this.pickupT -= dt;
      if (this.pickupT <= 0) {
        const live = this.pickups.reduce((n2, p) => n2 + (p.dead ? 0 : 1), 0);
        if (live < 4) {
          this.spawnPickup();
          this.pickupT = this.randRange(this.level.crateMin, this.level.crateMax);
        } else {
          this.pickupT = 1.2;
        }
      }
      for (const p of this.pickups) {
        if (p.dead) continue;
        if (p.falling) {
          p.t += dt;
          if (p.t >= CRATE_LAND_TIME) {
            p.falling = false;
            p.t = 0;
            p.age = 0;
            this.emit("crateLand", { pid: p.pid, x: p.x, y: p.y, value: p.value });
            if (this.autoPickup) this.collectPickup(p);
          }
        } else {
          p.age += dt;
          if (p.age >= p.life) p.dead = true;
        }
      }
    }
    spawnPickup() {
      const row = Math.floor(this.rng() * ROWS) % ROWS;
      const col = Math.floor(this.rng() * COLS) % COLS;
      const x = cellX(col) + (this.rng() - 0.5) * 34;
      const y = laneY(row) - 24 + (this.rng() - 0.5) * 12;
      const roll = this.rng();
      const value = roll < 0.035 ? 100 : roll < 0.2 ? 50 : 25;
      const p = {
        pid: this.nextId++,
        x,
        y,
        value,
        falling: true,
        t: 0,
        age: 0,
        life: CRATE_LIFE,
        dead: false
      };
      this.pickups.push(p);
      this.emit("crateSpawn", { pid: p.pid, x, y, value });
    }
    randRange(a, b) {
      return a + (b - a) * this.rng();
    }
    // ------------------------------------------------------------------ units
    updateUnits(dt) {
      for (const u of this.units) {
        if (u.dead) continue;
        u.age += dt;
        if (u.recoil > 0) u.recoil = Math.max(0, u.recoil - dt * 6.5);
        if (u.muzzleT > 0) u.muzzleT = Math.max(0, u.muzzleT - dt);
        if (u.flameT > 0) u.flameT = Math.max(0, u.flameT - dt);
        if (u.produceT > 0) u.produceT = Math.max(0, u.produceT - dt);
        if (u.hitT > 0) u.hitT = Math.max(0, u.hitT - dt);
        if (u.healT > 0) u.healT = Math.max(0, u.healT - dt);
        switch (u.type) {
          case "supply":
            u.timer -= dt;
            if (u.timer <= 0) {
              u.timer += SUPPLY_PRODUCTION.interval;
              this.funds += SUPPLY_PRODUCTION.amount;
              this.stats.fundsEarned += SUPPLY_PRODUCTION.amount;
              u.produceT = 0.85;
              this.emit("supplyProduce", {
                uid: u.uid,
                row: u.row,
                x: u.x,
                y: centerY(u.row),
                amount: SUPPLY_PRODUCTION.amount
              });
            }
            break;
          case "shield":
            break;
          case "mine":
            this.updateMine(u, dt);
            break;
          case "flamer":
            this.updateFlamer(u, dt);
            break;
          case "rifle":
            this.updateRifle(u, dt);
            break;
          case "gunner":
            this.updateGunner(u, dt);
            break;
          case "cryo":
            this.updateCryo(u, dt);
            break;
          case "mortar":
            this.updateMortar(u, dt);
            break;
          case "sniper":
            this.updateSniper(u, dt);
            break;
          case "railgun":
            this.updateRailgun(u, dt);
            break;
          case "atgm":
            this.updateAtgm(u, dt);
            break;
          case "drone":
            this.updateDrone(u, dt);
            break;
          case "ew":
            this.updateEw(u, dt);
            break;
          case "tank":
            this.updateTank(u, dt);
            break;
          case "artillery":
            this.updateArtillery(u, dt);
            break;
        }
      }
    }
    tickTimer(u, dt) {
      if (u.timer > 0) u.timer = Math.max(0, u.timer - dt);
    }
    updateRifle(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const t = this.firstEnemyAhead(u.row, u.x - 8);
      if (!t) return;
      this.pushBullet(u, u.x + 32, centerY(u.row) - 6, 1040, 20, "bullet", false);
      u.timer = 1.4;
      u.recoil = 1;
      u.muzzleT = 0.08;
      this.emit("shot", { uid: u.uid, unit: "rifle", row: u.row, x: u.x + 34, y: centerY(u.row) - 6, kind: "bullet" });
    }
    updateGunner(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const t = this.firstEnemyAhead(u.row, u.x - 8);
      if (!t) return;
      const y = centerY(u.row) - 2;
      this.pushBullet(u, u.x + 34, y, 1080, 20, "mg", false);
      this.pushBullet(u, u.x + 52, y, 1100, 20, "mg", false);
      u.timer = 1.4;
      u.recoil = 1;
      u.muzzleT = 0.1;
      u.gunAlt = (u.gunAlt + 1) % 2;
      this.emit("shot", { uid: u.uid, unit: "gunner", row: u.row, x: u.x + 40, y, kind: "mg" });
    }
    updateCryo(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const t = this.firstEnemyAhead(u.row, u.x - 8);
      if (!t) return;
      this.pushBullet(u, u.x + 32, centerY(u.row) - 8, 850, 18, "cryo", true);
      u.timer = 1.5;
      u.recoil = 1;
      u.muzzleT = 0.09;
      this.emit("shot", { uid: u.uid, unit: "cryo", row: u.row, x: u.x + 34, y: centerY(u.row) - 8, kind: "cryo" });
    }
    pushBullet(u, x, y, vx, dmg, kind, slow) {
      this.bullets.push({
        bid: this.nextId++,
        x,
        y,
        row: u.row,
        vx,
        dmg,
        kind,
        slow,
        dead: false,
        life: 0
      });
    }
    updateFlamer(u, dt) {
      let inRange = false;
      for (const e of this.enemies) {
        if (e.dead || e.row !== u.row) continue;
        if (e.x > u.x + 8 && e.x - u.x <= FLAMER.range + 26) {
          inRange = true;
          break;
        }
      }
      if (!inRange) {
        u.timer = 0;
        return;
      }
      u.flameT = 0.16;
      u.timer -= dt;
      if (u.timer > 0) return;
      u.timer = FLAMER.tick;
      let hits = 0;
      const targets = this.enemies.slice();
      for (const e of targets) {
        if (e.dead || e.row !== u.row) continue;
        const d = e.x - u.x;
        if (d <= 8 || d > FLAMER.range + 26) continue;
        if (e.burnUntil <= this.time) e.burnTick = 0.2;
        e.burnUntil = this.time + FLAMER.burnTime;
        e.burnDps = FLAMER.burnDps;
        this.damageEnemy(e, FLAMER.damage, "flame", { silent: true });
        hits++;
      }
      if (hits > 0) {
        this.emit("flameTick", { uid: u.uid, row: u.row, x: u.x + 72, y: centerY(u.row) });
      }
    }
    updateMine(u, dt) {
      if (!u.armed) {
        u.armT -= dt;
        if (u.armT <= 0) {
          u.armT = 0;
          u.armed = true;
          this.emit("mineArmed", { uid: u.uid, row: u.row, x: u.x, y: centerY(u.row) });
        }
        return;
      }
      let target = null;
      for (const e of this.enemies) {
        if (e.dead || e.row !== u.row) continue;
        const d = e.x - u.x;
        if (d >= -14 && d <= MINE.triggerRange) {
          if (!target || e.x < target.x) target = e;
        }
      }
      if (!target) return;
      const cx = u.x + 32;
      const cy = centerY(u.row);
      const primary = target;
      u.dead = true;
      u.hp = 0;
      this.stats.minesTriggered++;
      this.emit("mineExplode", { uid: u.uid, row: u.row, x: cx, y: cy, radius: 118 });
      if (primary.type === "boss") {
        this.damageEnemy(primary, MINE.bossDamage, "mine", { heavy: true });
      } else {
        this.killEnemy(primary, "mine");
      }
      if (this.finishing) return;
      const splash = this.enemies.slice();
      for (const e of splash) {
        if (e.dead || e === primary) continue;
        const c = enemyCenter(e);
        if (Math.hypot(c.x - cx, c.y - cy) <= MINE.splashRadius) {
          this.damageEnemy(e, MINE.splashDamage, "mineSplash", { heavy: true });
        }
      }
    }
    updateMortar(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const tgt = this.findMortarTarget(u);
      if (!tgt) return;
      this.shells.push({
        sid: this.nextId++,
        x0: u.x + 18,
        y0: centerY(u.row) - 14,
        x1: tgt.px,
        y1: tgt.py,
        t: 0,
        delay: 0,
        dur: MORTAR.flightTime,
        damage: MORTAR.damage,
        radius: MORTAR.splashRadius,
        kind: "mortar",
        dead: false,
        ownerUid: u.uid,
        ownerRow: u.row
      });
      u.timer = MORTAR.interval;
      u.recoil = 1;
      u.muzzleT = 0.12;
      this.emit("mortarFire", { uid: u.uid, row: u.row, x: u.x + 16, y: centerY(u.row) - 22, tx: tgt.px, ty: tgt.py });
    }
    findMortarTarget(u) {
      const cands = [];
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (Math.abs(e.row - u.row) > 1) continue;
        if (e.x <= u.x + 44) continue;
        const c = enemyCenter(e);
        const px = c.x - this.enemySpeed(e) * MORTAR.flightTime;
        cands.push({ e, px, py: centerY(e.row) });
      }
      if (cands.length === 0) return null;
      let best = null;
      let bestScore = -Infinity;
      for (const c of cands) {
        let cluster = 0;
        for (const o of this.enemies) {
          if (o.dead) continue;
          if (Math.abs(o.row - c.e.row) > 1) continue;
          const oc = enemyCenter(o);
          const ox = oc.x - this.enemySpeed(o) * MORTAR.flightTime;
          if (Math.abs(ox - c.px) <= 96) cluster++;
        }
        const score = cluster * 100 + (c.e.row === u.row ? 8 : 0) + Math.min(400, c.px) * 0.01 - (c.e.x > 1580 ? 30 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      if (!best) return null;
      return {
        px: clamp(best.px, u.x + 68, GRID_RIGHT + 56),
        py: clamp(best.py, GRID_Y + 10, GRID_BOTTOM - 30)
      };
    }
    updateSniper(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      let target = null;
      let bestScore = -Infinity;
      for (const e of this.enemies) {
        if (e.dead || e.row !== u.row) continue;
        if (e.x < u.x - 8) continue;
        const def = ENEMY_DEFS[e.type];
        const score = def.priority * 1e5 + e.maxHp * 10 - e.x * 1e-3;
        if (score > bestScore) {
          bestScore = score;
          target = e;
        }
      }
      if (!target) return;
      const c = enemyCenter(target);
      this.emit("snipe", {
        uid: u.uid,
        row: u.row,
        x0: u.x + 26,
        y0: centerY(u.row) - 10,
        x1: c.x,
        y1: c.y - 2
      });
      u.timer = SNIPER.interval;
      u.recoil = 1.25;
      u.muzzleT = 0.1;
      target.hitFlash = 0.16;
      this.damageEnemy(target, SNIPER.damage, "snipe", { heavy: true });
    }
    updateRailgun(u, dt) {
      this.tickTimer(u, dt);
      if (u.charging) {
        u.chargeT -= dt;
        if (u.chargeT <= 0) {
          u.chargeT = 0;
          u.charging = false;
          u.recoil = 1.5;
          u.muzzleT = 0.14;
          this.emit("railFire", {
            uid: u.uid,
            row: u.row,
            x0: u.x + 28,
            y0: centerY(u.row) - 10,
            x1: W + 60
          });
          const targets = this.enemies.slice();
          for (const e of targets) {
            if (e.dead || e.row !== u.row) continue;
            if (e.x < u.x + 6) continue;
            this.damageEnemy(e, RAILGUN.damage, "rail", { heavy: false });
          }
        }
        return;
      }
      if (u.timer > 0) return;
      const t = this.firstEnemyAhead(u.row, u.x - 8);
      if (!t) return;
      u.charging = true;
      u.chargeT = RAILGUN.chargeTime;
      u.timer = RAILGUN.interval;
      this.emit("railCharge", { uid: u.uid, row: u.row, x: u.x + 8, y: centerY(u.row) - 26 });
    }
    updateAtgm(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      let target = null;
      let bestScore = -Infinity;
      for (const e of this.enemies) {
        if (e.dead || e.row !== u.row) continue;
        if (e.x < u.x + 12) continue;
        const score = (isArmored(e.type) ? 1e6 : 0) - e.x;
        if (score > bestScore) {
          bestScore = score;
          target = e;
        }
      }
      if (!target) return;
      const c = enemyCenter(target);
      const x0 = u.x + 30;
      const y0 = centerY(u.row) - 26;
      this.strikes.push({
        sid: this.nextId++,
        kind: "atgm",
        ownerUid: u.uid,
        ownerRow: u.row,
        x0,
        y0,
        x1: c.x,
        y1: c.y,
        t: 0,
        dur: ATGM.flightTime,
        damage: ATGM.damage,
        splash: ATGM.splash,
        radius: ATGM.splashRadius,
        armoredMult: ATGM.armoredMult,
        targetEid: target.eid,
        dead: false
      });
      u.timer = ATGM.interval;
      u.recoil = 1.1;
      u.muzzleT = 0.22;
      this.emit("atgmLaunch", {
        uid: u.uid,
        row: u.row,
        x: x0,
        y: y0,
        tx: c.x,
        ty: c.y,
        eid: target.eid,
        enemy: target.type,
        dur: ATGM.flightTime
      });
    }
    updateDrone(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const picks = this.enemies.filter((e) => !e.dead).sort((a, b) => a.x - b.x).slice(0, DRONE.count);
      if (picks.length === 0) return;
      const x0 = u.x + 18;
      const y0 = centerY(u.row) - 52;
      u.timer = DRONE.interval;
      u.recoil = 0.4;
      u.muzzleT = 0.1;
      for (let i = 0; i < picks.length; i++) {
        const target = picks[i];
        const c = enemyCenter(target);
        this.strikes.push({
          sid: this.nextId++,
          kind: "drone",
          ownerUid: u.uid,
          ownerRow: u.row,
          x0,
          y0,
          x1: c.x,
          y1: c.y,
          t: 0,
          dur: DRONE.flightTime,
          damage: DRONE.damage,
          splash: DRONE.splash,
          radius: DRONE.splashRadius,
          armoredMult: 1,
          targetEid: target.eid,
          dead: false
        });
        this.emit("droneLaunch", {
          uid: u.uid,
          row: u.row,
          x: x0,
          y: y0,
          tx: c.x,
          ty: c.y,
          eid: target.eid,
          enemy: target.type,
          index: i,
          dur: DRONE.flightTime
        });
      }
    }
    updateEw(u, dt) {
      u.timer -= dt;
      if (u.timer > 0) return;
      let hit = 0;
      const targets = this.enemies.slice();
      for (const e of targets) {
        if (e.dead) continue;
        if (Math.abs(e.row - u.row) > EW.range) continue;
        if (e.x < u.x - EW.jamAhead) continue;
        if (e.type === "boss") {
          this.damageEnemy(e, EW.bossPulseDamage, "ew");
          if (!e.dead) e.stunUntil = Math.max(e.stunUntil, this.time + EW.bossPulseStun);
        } else {
          this.damageEnemy(e, EW.pulseDamage, "ew");
          if (!e.dead) e.stunUntil = Math.max(e.stunUntil, this.time + EW.pulseStun);
        }
        hit++;
        if (this.finishing) return;
      }
      if (hit > 0) {
        u.timer = EW.pulseInterval;
        u.muzzleT = 0.14;
        this.emit("ewPulse", { uid: u.uid, row: u.row, x: u.x, y: centerY(u.row), hit });
      }
    }
    /** Electronic-warfare vehicles jam enemies in their lane and the two adjacent lanes, ahead of the vehicle. */
    isJammed(e) {
      if (e.dead) return false;
      for (const u of this.units) {
        if (u.dead || u.type !== "ew") continue;
        if (Math.abs(e.row - u.row) > EW.range) continue;
        if (e.x >= u.x - EW.jamAhead) return true;
      }
      return false;
    }
    updateTank(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const t = this.firstEnemyAhead(u.row, u.x + 12);
      if (!t) return;
      if (t.x - u.x > TANK.range) return;
      const c = enemyCenter(t);
      const muzzleX = u.x + 46;
      const muzzleY = centerY(u.row) - 24;
      u.timer = TANK.interval;
      u.recoil = 1.5;
      u.muzzleT = 0.14;
      this.emit("tankFire", { uid: u.uid, row: u.row, x: muzzleX, y: muzzleY, tx: c.x, ty: c.y });
      this.emit("explosion", { x: c.x, y: c.y, radius: TANK.splashRadius, kind: "tank", row: u.row, fromX: muzzleX, fromY: muzzleY });
      this.damageEnemy(t, TANK.damage * (isArmored(t.type) ? TANK.armoredMult : 1), "tank", { heavy: true });
      if (this.finishing) return;
      const targets = this.enemies.slice();
      for (const e of targets) {
        if (e.dead || e === t) continue;
        const ec = enemyCenter(e);
        if (Math.hypot(ec.x - c.x, ec.y - c.y) <= TANK.splashRadius) {
          this.damageEnemy(e, TANK.splash * (isArmored(e.type) ? TANK.armoredMult : 1), "tankSplash");
        }
      }
    }
    updateArtillery(u, dt) {
      this.tickTimer(u, dt);
      if (u.timer > 0) return;
      const targets = this.findArtilleryTargets(ARTILLERY.salvo);
      if (targets.length === 0) return;
      u.timer = ARTILLERY.interval;
      u.recoil = 1.5;
      u.muzzleT = 0.16;
      for (let i = 0; i < targets.length; i++) {
        const p = targets[i];
        this.shells.push({
          sid: this.nextId++,
          x0: u.x + 28,
          y0: centerY(u.row) - 22,
          x1: p.px,
          y1: p.py,
          t: 0,
          delay: i * ARTILLERY.stagger,
          dur: ARTILLERY.flightTime,
          damage: ARTILLERY.damage,
          radius: ARTILLERY.radius,
          kind: "artillery",
          dead: false,
          ownerUid: u.uid,
          ownerRow: u.row
        });
      }
      this.emit("artilleryFire", {
        uid: u.uid,
        row: u.row,
        x: u.x + 28,
        y: centerY(u.row) - 24,
        tx: targets[0].px,
        ty: targets[0].py,
        count: targets.length
      });
    }
    /** Pick up to `count` lead-predicted impact points across all lanes, favouring dense enemy clusters. */
    findArtilleryTargets(count) {
      const flight = ARTILLERY.flightTime + ARTILLERY.stagger * (count - 1) * 0.5;
      const all = [];
      for (const e of this.enemies) {
        if (e.dead) continue;
        const c = enemyCenter(e);
        all.push({ px: c.x - this.enemySpeed(e) * flight, py: c.y, score: 0 });
      }
      if (all.length === 0) return [];
      const nodes = all.map((c) => ({
        px: c.px,
        py: c.py
      }));
      for (const c of all) {
        let cluster = 0;
        for (const n2 of nodes) {
          if (Math.hypot(n2.px - c.px, n2.py - c.py) <= ARTILLERY.radius * 0.92) cluster++;
        }
        c.score = cluster * 100 - c.px * 0.01 + (c.px > 1560 ? -30 : 0);
      }
      all.sort((a, b) => b.score - a.score || a.px - b.px);
      const picked = [];
      for (const c of all) {
        if (picked.length >= count) break;
        if (picked.some((p) => Math.hypot(p.px - c.px, p.py - c.py) < ARTILLERY.minSep)) continue;
        picked.push({ px: clamp(c.px, GRID_X + 46, GRID_RIGHT + 64), py: clamp(c.py, GRID_Y + 18, GRID_BOTTOM - 24) });
      }
      if (picked.length === 0) return [];
      while (picked.length < count) picked.push({ ...picked[0] });
      return picked;
    }
    // ---------------------------------------------------------------- enemies
    enemySpeed(e) {
      let s2 = e.speed;
      if (e.type === "boss" && e.phase >= 3) s2 *= BOSS.enrageSpeedFactor;
      if (e.slowUntil > this.time) s2 *= CRYO.slowFactor;
      return s2;
    }
    firstBlocker(e) {
      let blocker = null;
      for (const u of this.units) {
        if (u.dead || u.row !== e.row) continue;
        if (u.x >= e.x - 5) continue;
        if (!blocker || u.x > blocker.x) blocker = u;
      }
      return blocker;
    }
    firstEnemyAhead(row, minX) {
      let target = null;
      for (const e of this.enemies) {
        if (e.dead || e.row !== row) continue;
        if (e.x < minX) continue;
        if (!target || e.x < target.x) target = e;
      }
      return target;
    }
    moveEnemy(e, blocker, dt, stopDist) {
      const step = this.enemySpeed(e) * dt;
      let nx = e.x - step;
      if (blocker) {
        const limit = blocker.x + stopDist;
        if (nx < limit) nx = limit;
      }
      if (nx > e.x) nx = e.x;
      e.x = nx;
    }
    meleeStrike(e, blocker, interval) {
      const def = ENEMY_DEFS[e.type];
      const c = unitCenter(blocker);
      this.emit("meleeHit", { row: e.row, x: c.x + 12, y: c.y, etype: e.type, unit: blocker.type });
      this.damageUnit(blocker, def.meleeDps * interval, e.type);
    }
    updateEnemies(dt) {
      const list = this.enemies.slice();
      for (const e of list) {
        if (e.dead) continue;
        e.age += dt;
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
        if (e.shotAnimT > 0) e.shotAnimT = Math.max(0, e.shotAnimT - dt);
        if (e.burnUntil > this.time && e.burnDps > 0) {
          e.burnTick -= dt;
          if (e.burnTick <= 0) {
            e.burnTick += 0.25;
            this.damageEnemy(e, e.burnDps * 0.25, "burn", { silent: true, noFlash: true });
            if (e.dead) continue;
          }
        } else if (e.burnUntil <= this.time) {
          e.burnDps = 0;
        }
        if (e.stunUntil > this.time) {
          e.attacking = false;
          continue;
        }
        if (e.attackT > 0) e.attackT = Math.max(0, e.attackT - dt);
        if (e.shotT > 0) e.shotT = Math.max(0, e.shotT - dt);
        if (e.specialT > 0 && !(e.type === "boss" && this.isJammed(e))) e.specialT = Math.max(0, e.specialT - dt);
        e.attacking = false;
        switch (e.type) {
          case "bomber":
            this.updateBomber(e, dt);
            break;
          case "rpg":
            this.updateRpgEnemy(e, dt);
            break;
          case "boss":
            this.updateBoss(e, dt);
            break;
          default:
            this.updateMelee(e, dt);
            break;
        }
        if (e.dead || this.phase !== "playing") continue;
        const triggerX = CRAM_TRIGGER_X + (e.type === "boss" ? 56 : 0);
        if (e.x < triggerX && this.laneDefense[e.row].available) {
          this.triggerCram(e.row);
          if (e.dead) continue;
        }
        if (e.x < BASE_LINE + (e.type === "boss" ? 74 : 0)) {
          this.triggerDefeat(e);
          return;
        }
      }
    }
    updateMelee(e, dt) {
      const blocker = this.firstBlocker(e);
      if (blocker && e.x - blocker.x <= e.contact) {
        e.attacking = true;
        if (e.attackT <= 0) {
          const def = ENEMY_DEFS[e.type];
          e.attackT = def.attackInterval;
          this.meleeStrike(e, blocker, def.attackInterval);
        }
      } else {
        this.moveEnemy(e, blocker, dt, e.contact);
      }
    }
    updateBomber(e, dt) {
      if (!e.fusing) {
        const blocker = this.firstBlocker(e);
        if (blocker && e.x - blocker.x <= e.contact) {
          e.fusing = true;
          e.fuseT = BOMBER.fuseTime;
          e.targetUid = blocker.uid;
          const c = enemyCenter(e);
          this.emit("bomberFuse", { eid: e.eid, row: e.row, x: c.x, y: c.y });
        } else {
          this.moveEnemy(e, blocker, dt, e.contact);
        }
        return;
      }
      if (!this.isJammed(e)) e.fuseT -= dt;
      if (e.fuseT <= 0) {
        this.explodeBomber(e);
      }
    }
    updateRpgEnemy(e, dt) {
      if (this.isJammed(e)) {
        e.targetUid = 0;
        this.updateMelee(e, dt);
        return;
      }
      const blocker = this.firstBlocker(e);
      if (!blocker) {
        e.targetUid = 0;
        this.moveEnemy(e, null, dt, e.contact);
        return;
      }
      const dist = e.x - blocker.x;
      if (dist <= RPG_ENEMY.meleeRange) {
        e.attacking = true;
        e.targetUid = blocker.uid;
        if (e.attackT <= 0) {
          const def = ENEMY_DEFS[e.type];
          e.attackT = def.attackInterval;
          this.meleeStrike(e, blocker, def.attackInterval);
        }
        return;
      }
      if (dist <= RPG_ENEMY.stopDistance) {
        e.attacking = true;
        if (e.targetUid !== blocker.uid) {
          e.targetUid = blocker.uid;
          e.shotT = 0.85;
          return;
        }
        if (e.shotT <= 0) {
          this.fireEnemyRocket(e, blocker);
          e.shotT = RPG_ENEMY.interval;
        }
        return;
      }
      e.targetUid = 0;
      this.moveEnemy(e, blocker, dt, RPG_ENEMY.stopDistance);
    }
    updateBoss(e, dt) {
      if (e.specialT <= 0 && !this.isJammed(e)) {
        const unitsAlive = this.units.reduce((n2, u) => n2 + (u.dead ? 0 : 1), 0);
        if (unitsAlive > 0) {
          this.bossSalvo(e);
        } else {
          e.specialT = 1;
        }
      }
      const blocker = this.firstBlocker(e);
      if (blocker && e.x - blocker.x <= e.contact) {
        e.attacking = true;
        if (e.attackT <= 0) {
          const interval = BOSS.cannonInterval - (e.phase >= 3 ? 0.35 : e.phase === 2 ? 0.15 : 0);
          e.attackT = interval;
          this.bossCannon(e, blocker);
        }
        return;
      }
      this.moveEnemy(e, blocker, dt, e.contact);
    }
    bossCannon(e, blocker) {
      const c = unitCenter(blocker);
      const ec = enemyCenter(e);
      e.shotAnimT = 0.45;
      this.emit("explosion", {
        x: c.x,
        y: c.y,
        radius: BOSS.cannonRadius,
        kind: "bossCannon",
        fromX: ec.x - 64,
        fromY: ec.y - 24,
        row: blocker.row
      });
      const targets = this.units.slice();
      for (const u of targets) {
        if (u.dead) continue;
        const uc = unitCenter(u);
        if (Math.hypot(uc.x - c.x, uc.y - c.y) <= BOSS.cannonRadius) {
          this.damageUnit(u, BOSS.cannonDamage, "bossCannon");
        }
      }
    }
    bossSalvo(e) {
      const pool = this.units.filter((u) => !u.dead);
      if (pool.length === 0) {
        e.specialT = 1;
        return;
      }
      const count = Math.min(pool.length, e.phase >= 2 ? 4 : 3);
      const remaining = pool.slice();
      const chosen = [];
      while (chosen.length < count && remaining.length > 0) {
        let total = 0;
        for (const u of remaining) total += UNIT_DEFS[u.type].cost + 45;
        let roll = this.rng() * total;
        let idx = remaining.length - 1;
        for (let i = 0; i < remaining.length; i++) {
          roll -= UNIT_DEFS[remaining[i].type].cost + 45;
          if (roll <= 0) {
            idx = i;
            break;
          }
        }
        chosen.push(remaining.splice(idx, 1)[0]);
      }
      for (const u of chosen) {
        const c2 = unitCenter(u);
        this.warnings.push({
          wid: this.nextId++,
          x: c2.x + (this.rng() - 0.5) * 14,
          y: c2.y + (this.rng() - 0.5) * 10,
          t: 0,
          delay: Math.max(0.85, BOSS.salvoDelay + (this.rng() - 0.5) * 0.14),
          radius: BOSS.salvoRadius,
          damage: BOSS.salvoDamage,
          kind: "bossMissile",
          dead: false
        });
      }
      e.specialT = e.phase >= 2 ? BOSS.salvoPhase23 : BOSS.salvoPhase1;
      const c = enemyCenter(e);
      this.emit("bossSalvo", { count: chosen.length, x: c.x, y: c.y, phase: e.phase, row: e.row });
    }
    fireEnemyRocket(e, blocker) {
      const from = enemyCenter(e);
      const c = unitCenter(blocker);
      const dur = Math.max(0.55, Math.hypot(c.x - from.x, c.y - from.y) / RPG_ENEMY.rocketSpeed);
      this.rockets.push({
        rid: this.nextId++,
        x0: from.x - 26,
        y0: from.y - 14,
        x1: c.x,
        y1: c.y,
        t: 0,
        dur,
        damage: RPG_ENEMY.rocketDamage,
        radius: RPG_ENEMY.splashRadius,
        dead: false,
        row: e.row
      });
      e.shotAnimT = 0.4;
      this.emit("rocketFire", { row: e.row, x: from.x - 26, y: from.y - 16, tx: c.x, ty: c.y });
    }
    explodeBomber(e) {
      const c = enemyCenter(e);
      this.emit("bomberBlast", { row: e.row, x: c.x, y: c.y });
      this.emit("explosion", { x: c.x, y: c.y, radius: BOMBER.blastRadius, kind: "bomber", row: e.row });
      this.killEnemy(e, "bomber");
      const targets = this.units.slice();
      for (const u of targets) {
        if (u.dead) continue;
        const uc = unitCenter(u);
        if (Math.hypot(uc.x - c.x, uc.y - c.y) <= BOMBER.blastRadius) {
          this.damageUnit(u, BOMBER.blastDamage, "bomber");
        }
      }
    }
    triggerCram(row) {
      const ld = this.laneDefense[row];
      if (!ld || !ld.available || ld.active > 0) return;
      ld.available = false;
      ld.used = true;
      ld.active = 1.05;
      this.stats.cramUsed++;
      this.emit("cramStart", { row, x: CRAM_X, y: centerY(row) });
      const targets = this.enemies.slice();
      for (const e of targets) {
        if (e.dead || e.row !== row) continue;
        if (e.type === "boss") {
          this.damageEnemy(e, 2500, "cram", { heavy: true });
          if (!e.dead) {
            e.x = Math.max(e.x, 620);
            e.attacking = false;
            e.fusing = false;
            e.targetUid = 0;
            this.emit("bossRepel", { row, x: e.x });
          }
        } else {
          this.killEnemy(e, "cram");
        }
      }
    }
    triggerDefeat(e) {
      if (this.phase !== "playing") return;
      this.phase = "defeat";
      this.stats.time = this.time;
      this.emit("defeat", { row: e.row, type: e.type, x: e.x, wave: this.waveIndex + 1 });
    }
    // ------------------------------------------------------------ projectiles
    updateBullets(dt) {
      for (const b of this.bullets) {
        if (b.dead) continue;
        b.life += dt;
        b.x += b.vx * dt;
        let hit = null;
        for (const e of this.enemies) {
          if (e.dead || e.row !== b.row) continue;
          const halfLeft = e.type === "boss" ? 112 : 30;
          if (b.x >= e.x - halfLeft && b.x <= e.x + 30) {
            if (!hit || e.x < hit.x) hit = e;
          }
        }
        if (hit) {
          b.dead = true;
          if (b.slow) hit.slowUntil = Math.max(hit.slowUntil, this.time + CRYO.slowTime);
          this.damageEnemy(hit, b.dmg, b.kind === "cryo" ? "cryo" : "bullet");
        } else if (b.x > W + 80) {
          b.dead = true;
        }
      }
    }
    updateStrikes(dt) {
      for (const s2 of this.strikes) {
        if (s2.dead) continue;
        s2.t += dt;
        let target = null;
        for (const e of this.enemies) {
          if (!e.dead && e.eid === s2.targetEid) {
            target = e;
            break;
          }
        }
        if (!target) {
          let bestDist = 240;
          for (const e of this.enemies) {
            if (e.dead) continue;
            const c = enemyCenter(e);
            const d = Math.hypot(c.x - s2.x1, c.y - s2.y1) - (isArmored(e.type) ? 40 : 0);
            if (d < bestDist) {
              bestDist = d;
              target = e;
            }
          }
          if (target) s2.targetEid = target.eid;
        }
        if (target) {
          const c = enemyCenter(target);
          s2.x1 = c.x;
          s2.y1 = c.y;
        }
        if (s2.t < s2.dur) continue;
        s2.dead = true;
        const x = s2.x1;
        const y = s2.y1;
        this.emit("explosion", { x, y, radius: s2.radius, kind: s2.kind, row: s2.ownerRow });
        if (target) {
          const mult = isArmored(target.type) ? s2.armoredMult : 1;
          this.damageEnemy(target, s2.damage * mult, s2.kind, { heavy: true });
        }
        if (this.finishing) return;
        const targets = this.enemies.slice();
        for (const e of targets) {
          if (e.dead || e === target) continue;
          const c = enemyCenter(e);
          if (Math.hypot(c.x - x, c.y - y) <= s2.radius) {
            const mult = isArmored(e.type) ? s2.armoredMult : 1;
            this.damageEnemy(e, s2.splash * mult, s2.kind + "Splash");
          }
        }
        if (this.finishing) return;
      }
    }
    updateShells(dt) {
      for (const s2 of this.shells) {
        if (s2.dead) continue;
        s2.t += dt;
        if (s2.t < s2.delay + s2.dur) continue;
        s2.dead = true;
        const source = s2.kind === "artillery" ? "artillery" : "mortar";
        this.emit("explosion", { x: s2.x1, y: s2.y1, radius: s2.radius, kind: s2.kind, row: s2.ownerRow });
        const targets = this.enemies.slice();
        for (const e of targets) {
          if (e.dead) continue;
          const c = enemyCenter(e);
          if (Math.hypot(c.x - s2.x1, c.y - s2.y1) <= s2.radius) {
            this.damageEnemy(e, s2.damage, source, { heavy: true });
          }
        }
        if (this.finishing) return;
      }
    }
    updateRockets(dt) {
      for (const r of this.rockets) {
        if (r.dead) continue;
        r.t += dt;
        if (r.t < r.dur) continue;
        r.dead = true;
        this.emit("explosion", { x: r.x1, y: r.y1, radius: r.radius, kind: "rocket", row: r.row });
        const targets = this.units.slice();
        for (const u of targets) {
          if (u.dead) continue;
          const c = unitCenter(u);
          if (Math.hypot(c.x - r.x1, c.y - r.y1) <= r.radius) {
            this.damageUnit(u, r.damage, "rocket");
          }
        }
      }
    }
    updateWarnings(dt) {
      for (const w of this.warnings) {
        if (w.dead) continue;
        w.t += dt;
        if (w.t < w.delay) continue;
        w.dead = true;
        this.emit("explosion", { x: w.x, y: w.y, radius: w.radius, kind: w.kind });
        const targets = this.units.slice();
        for (const u of targets) {
          if (u.dead) continue;
          const c = unitCenter(u);
          if (Math.hypot(c.x - w.x, c.y - w.y) <= w.radius) {
            this.damageUnit(u, w.damage, "bossMissile");
          }
        }
      }
    }
    updateBombs(dt) {
      for (const b of this.bombs) {
        if (b.dead) continue;
        b.t += dt;
        if (b.exploded) {
          if (b.t >= b.delay + 0.3) b.dead = true;
          continue;
        }
        if (b.t < b.delay) continue;
        b.exploded = true;
        this.emit("bombExplode", { bid: b.bid, x: b.x, y: b.y, radius: b.radius });
        this.emit("explosion", { x: b.x, y: b.y, radius: b.radius, kind: "airstrike" });
        const targets = this.enemies.slice();
        for (const e of targets) {
          if (e.dead) continue;
          const c = enemyCenter(e);
          if (Math.hypot(c.x - b.x, c.y - b.y) <= b.radius) {
            this.damageEnemy(e, b.damage, "airstrike", { heavy: true });
          }
        }
        if (this.finishing) return;
      }
    }
    // --------------------------------------------------------------- damage
    damageEnemy(e, amount, source, opts = {}) {
      if (e.dead || this.phase !== "playing" || this.finishing) return;
      const dmg = Math.max(0, amount);
      if (dmg <= 0) return;
      e.hp -= dmg;
      e.hpBarT = 3;
      if (!opts.noFlash) e.hitFlash = Math.max(e.hitFlash, 0.12);
      if (!opts.silent) {
        const c = enemyCenter(e);
        this.emit("enemyHit", {
          eid: e.eid,
          x: c.x,
          y: c.y,
          row: e.row,
          enemy: e.type,
          amount: dmg,
          source,
          heavy: !!opts.heavy
        });
      }
      if (e.type === "boss" && e.hp > 0) {
        const frac = e.hp / e.maxHp;
        if (e.phase === 1 && frac <= BOSS.phase2At) {
          e.phase = 2;
          this.onBossPhase(e, 2);
        }
        if (e.phase === 2 && frac <= BOSS.phase3At) {
          e.phase = 3;
          this.onBossPhase(e, 3);
        }
      }
      if (e.hp <= 0) {
        this.killEnemy(e, source);
      }
    }
    onBossPhase(e, phase) {
      const c = enemyCenter(e);
      e.specialT = Math.min(e.specialT, 3);
      this.emit("bossPhase", { eid: e.eid, phase, x: c.x, y: c.y, row: e.row });
      const adds = phase === 2 ? [
        { type: "militia", row: (e.row + 4) % ROWS, offset: 0 },
        { type: "shield", row: e.row, offset: 1 },
        { type: "militia", row: (e.row + 1) % ROWS, offset: 2 }
      ] : [
        { type: "rider", row: (e.row + 4) % ROWS, offset: 0 },
        { type: "elite", row: e.row, offset: 1 },
        { type: "rider", row: (e.row + 1) % ROWS, offset: 2 }
      ];
      const baseX = clamp(e.x + 160, 780, 1570);
      for (const a of adds) {
        this.spawnEnemy(a.type, a.row, { hpMul: 1, waveIndex: e.waveIndex, x: baseX + a.offset * 26 });
      }
      this.emit("bossSummon", { x: c.x, y: c.y, count: adds.length, phase });
    }
    killEnemy(e, source) {
      if (e.dead) return;
      e.dead = true;
      e.hp = 0;
      this.stats.kills++;
      const c = enemyCenter(e);
      this.emit("enemyDie", {
        eid: e.eid,
        x: c.x,
        y: c.y,
        row: e.row,
        enemy: e.type,
        source,
        boss: e.type === "boss"
      });
      if (e.type === "boss") {
        this.onBossDeath(e);
      }
    }
    onBossDeath(e) {
      const c = enemyCenter(e);
      this.stats.bossKills++;
      this.bossDown = true;
      this.emit("bossDeath", { eid: e.eid, row: e.row, x: c.x, y: c.y });
      const bossWave = e.waveIndex;
      const isFinalBoss = bossWave === this.plan.waves.length - 1 && this.waveIndex + 1 >= this.plan.waves.length;
      this.activeSpawns = this.activeSpawns.filter((ev) => ev.waveIndex !== bossWave);
      const escorts = this.enemies.filter((x) => !x.dead && x.type !== "boss" && (isFinalBoss || x.waveIndex === bossWave));
      for (const x of escorts) this.killEnemy(x, "bossCleanup");
      if (isFinalBoss) {
        this.activeSpawns = [];
        this.finishing = "victory";
        this.finishT = 2.6;
        this.emit("finishing", {});
      }
    }
    damageUnit(u, amount, source) {
      if (u.dead || this.phase !== "playing") return;
      if (this.finishing) return;
      let dmg = Math.max(0, amount);
      if (dmg <= 0) return;
      if (u.type === "tank") dmg *= TANK.armorFactor;
      u.hp -= dmg;
      u.hitT = 0.18;
      if (u.hp <= 0) this.killUnit(u, source);
    }
    killUnit(u, source) {
      if (u.dead) return;
      u.dead = true;
      u.hp = 0;
      this.stats.unitsLost++;
      const c = unitCenter(u);
      this.emit("unitDie", { uid: u.uid, unit: u.type, row: u.row, col: u.col, x: c.x, y: c.y, source });
    }
    // --------------------------------------------------------------- cleanup
    cleanup() {
      if (this.units.some((u) => u.dead)) this.units = this.units.filter((u) => !u.dead);
      if (this.enemies.some((e) => e.dead)) this.enemies = this.enemies.filter((e) => !e.dead);
      if (this.bullets.some((b) => b.dead)) this.bullets = this.bullets.filter((b) => !b.dead);
      if (this.shells.some((s2) => s2.dead)) this.shells = this.shells.filter((s2) => !s2.dead);
      if (this.strikes.some((s2) => s2.dead)) this.strikes = this.strikes.filter((s2) => !s2.dead);
      if (this.rockets.some((r) => r.dead)) this.rockets = this.rockets.filter((r) => !r.dead);
      if (this.warnings.some((w) => w.dead)) this.warnings = this.warnings.filter((w) => !w.dead);
      if (this.bombs.some((b) => b.dead)) this.bombs = this.bombs.filter((b) => !b.dead);
      if (this.pickups.some((p) => p.dead)) this.pickups = this.pickups.filter((p) => !p.dead);
    }
    checkVictory() {
      if (this.phase !== "playing" || this.finishing) return;
      const allStarted = this.waveIndex + 1 >= this.plan.waves.length;
      if (allStarted && this.activeSpawns.length === 0 && this.enemies.length === 0) {
        this.phase = "victory";
        this.stats.time = this.time;
        this.emit("victory", { boss: false });
      }
    }
  };
  function centerY(row) {
    return laneY(row) - TORSO;
  }
  function unitCenter(u) {
    return { x: u.x, y: centerY(u.row) };
  }
  function enemyCenter(e) {
    if (e.type === "boss") return { x: e.x - 40, y: centerY(e.row) - 10 };
    return { x: e.x, y: centerY(e.row) };
  }

  // src/game/save.ts
  var SAVE_KEY = "iron-veil.save.v1";
  var DEFAULT_SETTINGS = {
    music: true,
    sfx: true,
    musicVol: 0.62,
    sfxVol: 0.8,
    autoPickup: false,
    screenShake: true,
    tutorialSeen: false
  };
  function defaultSave() {
    return {
      version: 1,
      cleared: {},
      endless: { bestWaves: 0, bestKills: 0, bestScore: 0 },
      settings: { ...DEFAULT_SETTINGS }
    };
  }
  function clampInt(v, min, max, fallback) {
    const n2 = Number(v);
    if (!Number.isFinite(n2)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n2)));
  }
  function clampNum(v, min, max, fallback) {
    const n2 = Number(v);
    if (!Number.isFinite(n2)) return fallback;
    return Math.min(max, Math.max(min, n2));
  }
  function sanitizeCleared(input) {
    const out = {};
    if (!input || typeof input !== "object") return out;
    for (const id of CAMPAIGN_IDS) {
      const rec = input[id];
      if (rec && typeof rec === "object") {
        const r = rec;
        out[id] = {
          stars: clampInt(r.stars, 0, 3, 1),
          bestTime: Math.max(0, Number(r.bestTime) || 0)
        };
      }
    }
    return out;
  }
  function loadSave(storage) {
    try {
      const store = storage ?? (typeof localStorage !== "undefined" ? localStorage : null);
      if (!store) return defaultSave();
      const raw = store.getItem(SAVE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultSave();
      const s2 = parsed.settings ?? {};
      return {
        version: 1,
        cleared: sanitizeCleared(parsed.cleared),
        endless: {
          bestWaves: clampInt(parsed.endless?.bestWaves, 0, 999, 0),
          bestKills: clampInt(parsed.endless?.bestKills, 0, 999999, 0),
          bestScore: clampInt(parsed.endless?.bestScore, 0, 9999999, 0)
        },
        settings: {
          music: s2.music !== false,
          sfx: s2.sfx !== false,
          musicVol: clampNum(s2.musicVol, 0, 1, DEFAULT_SETTINGS.musicVol),
          sfxVol: clampNum(s2.sfxVol, 0, 1, DEFAULT_SETTINGS.sfxVol),
          autoPickup: !!s2.autoPickup,
          screenShake: s2.screenShake !== false,
          tutorialSeen: !!s2.tutorialSeen
        }
      };
    } catch {
      return defaultSave();
    }
  }
  function writeSave(data, storage) {
    try {
      const store = storage ?? (typeof localStorage !== "undefined" ? localStorage : null);
      if (!store) return;
      store.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
    }
  }
  function clearedCount(data) {
    let n2 = 0;
    for (const id of CAMPAIGN_IDS) {
      if (data.cleared[id]) n2++;
      else break;
    }
    return n2;
  }
  function isLevelUnlocked(data, levelId) {
    if (levelId === "endless") return clearedCount(data) >= CAMPAIGN_IDS.length;
    const idx = CAMPAIGN_IDS.indexOf(levelId);
    if (idx <= 0) return true;
    return !!data.cleared[CAMPAIGN_IDS[idx - 1]];
  }
  function isUnlockTierAvailable(data, unlockLevel) {
    return clearedCount(data) + 1 >= unlockLevel;
  }
  function totalStars(data) {
    let n2 = 0;
    for (const id of CAMPAIGN_IDS) n2 += data.cleared[id]?.stars ?? 0;
    return n2;
  }
  function recordCampaignResult(data, levelId, result) {
    const prev = data.cleared[levelId];
    const save = { ...data, cleared: { ...data.cleared }, endless: { ...data.endless }, settings: { ...data.settings } };
    const prevCount = clearedCount(data);
    let newBest = false;
    let firstClear = false;
    if (result.victory && CAMPAIGN_IDS.includes(levelId)) {
      const stars = Math.min(3, Math.max(1, Math.round(result.stars)));
      const time = Math.round(result.time * 10) / 10;
      const better = !prev || stars > prev.stars || stars === prev.stars && time < (prev.bestTime || Infinity);
      save.cleared[levelId] = {
        stars: Math.max(stars, prev?.stars ?? 0),
        bestTime: prev && prev.bestTime > 0 ? Math.min(prev.bestTime, time) : time
      };
      newBest = better;
      firstClear = !prev;
    }
    const nextCount = clearedCount(save);
    const rewards = [];
    if (firstClear) rewards.push(...LEVELS[levelId].rewards);
    else if (nextCount > prevCount) rewards.push(...LEVELS[levelId].rewards);
    return { save, newBest, rewards, firstClear };
  }
  function recordEndlessResult(data, result) {
    const prevBest = { ...data.endless };
    const newBest = result.score > prevBest.bestScore || result.waves > prevBest.bestWaves;
    const save = {
      ...data,
      cleared: { ...data.cleared },
      settings: { ...data.settings },
      endless: {
        bestWaves: Math.max(prevBest.bestWaves, Math.round(result.waves)),
        bestKills: Math.max(prevBest.bestKills, Math.round(result.kills)),
        bestScore: Math.max(prevBest.bestScore, Math.round(result.score))
      }
    };
    return { save, newBest, prevBest };
  }

  // src/render/layout.ts
  function inRect(r, x, y) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  }
  var TITLE_BUTTONS = [
    { id: "start", label: "\u8FDB\u5165\u4F5C\u6218\u5BA4", en: "OPERATIONS", sub: "\u9009\u62E9\u884C\u52A8 \xB7 \u90E8\u7F72\u9632\u7EBF \xB7 \u51FB\u9000\u8D64\u874E", rect: { x: 140, y: 498, w: 438, h: 72 } },
    { id: "manual", label: "\u6218\u5730\u624B\u518C", en: "FIELD MANUAL", sub: "\u90E8\u7F72\u5355\u4F4D \xB7 \u654C\u60C5\u6863\u6848 \xB7 \u6218\u672F\u8981\u8BC0", rect: { x: 140, y: 584, w: 438, h: 72 } },
    { id: "settings", label: "\u7CFB\u7EDF\u8BBE\u7F6E", en: "SYSTEM SETTINGS", sub: "\u97F3\u9891 \xB7 \u753B\u9762 \xB7 \u5B58\u6863\u7BA1\u7406", rect: { x: 140, y: 670, w: 438, h: 72 } }
  ];
  var TITLE_STATS_RECT = { x: 1172, y: 34, w: 388, h: 142 };
  var SELECT_BACK = { x: 36, y: 22, w: 150, h: 46 };
  var SELECT_SETTINGS = { x: 1414, y: 22, w: 150, h: 46 };
  var MISSION_ORDER = [...LEVEL_ORDER];
  var MISSION_PANEL = { x: 478, y: 122, w: 1082, h: 744 };
  var MISSION_START = { x: 1240, y: 796, w: 288, h: 58 };
  function missionCardRect(i) {
    return { x: 44, y: 122 + i * 144, w: 404, h: 132 };
  }
  var MANUAL_BACK = { x: 36, y: 22, w: 150, h: 46 };
  var MANUAL_TABS = [
    { label: "\u90E8\u7F72\u5355\u4F4D", en: "UNITS", rect: { x: 414, y: 22, w: 244, h: 46 } },
    { label: "\u654C\u60C5\u6863\u6848", en: "HOSTILES", rect: { x: 668, y: 22, w: 244, h: 46 } },
    { label: "\u6218\u672F\u8981\u8BC0", en: "TACTICS", rect: { x: 922, y: 22, w: 244, h: 46 } }
  ];
  var SETTINGS_PANEL = { x: 420, y: 92, w: 760, h: 716 };
  var SETTINGS_ROWS = [
    { key: "music", kind: "toggle", field: "music", label: "\u80CC\u666F\u97F3\u4E50", desc: "\u6218\u573A\u52A8\u6001\u914D\u4E50\u4E0E\u6807\u9898\u4E3B\u9898\u66F2", rowY: 196, control: { x: 1062, y: 207, w: 70, h: 34 } },
    { key: "music", kind: "slider", field: "musicVol", label: "\u97F3\u4E50\u97F3\u91CF", desc: "\u8C03\u6574\u80CC\u666F\u97F3\u4E50\u54CD\u5EA6", rowY: 254, control: { x: 880, y: 269, w: 252, h: 24 } },
    { key: "sfx", kind: "toggle", field: "sfx", label: "\u6218\u6597\u97F3\u6548", desc: "\u67AA\u70AE\u3001\u7206\u70B8\u4E0E\u754C\u9762\u53CD\u9988\u97F3", rowY: 312, control: { x: 1062, y: 323, w: 70, h: 34 } },
    { key: "sfx", kind: "slider", field: "sfxVol", label: "\u97F3\u6548\u97F3\u91CF", desc: "\u8C03\u6574\u6218\u6597\u97F3\u6548\u54CD\u5EA6", rowY: 370, control: { x: 880, y: 385, w: 252, h: 24 } },
    { key: "autoPickup", kind: "toggle", field: "autoPickup", label: "\u81EA\u52A8\u62FE\u53D6\u8865\u7ED9\u7BB1", desc: "\u8865\u7ED9\u7BB1\u843D\u5730\u540E\u81EA\u52A8\u56DE\u6536\uFF0C\u65E0\u9700\u70B9\u51FB", rowY: 428, control: { x: 1062, y: 439, w: 70, h: 34 } },
    { key: "screenShake", kind: "toggle", field: "screenShake", label: "\u5C4F\u5E55\u9707\u52A8", desc: "\u7206\u70B8\u4E0E\u91CD\u70AE\u547D\u4E2D\u65F6\u7684\u955C\u5934\u51B2\u51FB", rowY: 486, control: { x: 1062, y: 497, w: 70, h: 34 } }
  ];
  var SETTINGS_RESET = { x: 468, y: 640, w: 300, h: 48 };
  var SETTINGS_CLOSE = { x: 944, y: 720, w: 186, h: 52 };
  var PAUSE_PANEL = { x: 520, y: 148, w: 560, h: 604 };
  var PAUSE_BUTTONS = [
    { id: "resume", label: "\u7EE7\u7EED\u4F5C\u6218", sub: "RESUME", primary: true, rect: { x: 568, y: 282, w: 464, h: 62 } },
    { id: "restart", label: "\u91CD\u65B0\u90E8\u7F72", sub: "RESTART", rect: { x: 568, y: 356, w: 464, h: 58 } },
    { id: "manual", label: "\u6218\u5730\u624B\u518C", sub: "FIELD MANUAL", rect: { x: 568, y: 424, w: 464, h: 58 } },
    { id: "settings", label: "\u7CFB\u7EDF\u8BBE\u7F6E", sub: "SETTINGS", rect: { x: 568, y: 492, w: 464, h: 58 } },
    { id: "quit", label: "\u8FD4\u56DE\u4F5C\u6218\u5BA4", sub: "ABORT MISSION", rect: { x: 568, y: 560, w: 464, h: 58 } }
  ];
  var RESULT_PANEL = { x: 390, y: 92, w: 820, h: 700 };
  var RESULT_PRIMARY = { x: 424, y: 708, w: 282, h: 58 };
  var RESULT_SECONDARY = { x: 718, y: 708, w: 228, h: 58 };
  var RESULT_TERTIARY = { x: 958, y: 708, w: 228, h: 58 };
  var TOP_PAUSE = { x: 1520, y: 10, w: 52, h: 44 };
  var UNIT_CARD_W = 133;
  var UNIT_CARD_H = 70;
  var UNIT_CARD_Y = 750;
  var UNIT_GRID_COLS = 8;
  var UNIT_HOTKEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "Z", "C", "V", "B", "N"];
  var UNIT_CARDS = UNIT_ORDER.map((unit, i) => {
    const col = i % UNIT_GRID_COLS;
    const row = Math.floor(i / UNIT_GRID_COLS);
    return {
      unit,
      index: i,
      rect: { x: 20 + col * (UNIT_CARD_W + 6), y: UNIT_CARD_Y + row * 76, w: UNIT_CARD_W, h: UNIT_CARD_H },
      hotkey: UNIT_HOTKEYS[i] ?? String(i + 1)
    };
  });
  var SUPPORT_ORDER2 = ["airstrike", "emp", "repair", "shovel"];
  var SUPPORT_CARD_W = 212;
  var SUPPORT_CARDS = SUPPORT_ORDER2.map((support, i) => ({
    support,
    index: i,
    rect: { x: 1152 + i % 2 * (SUPPORT_CARD_W + 8), y: UNIT_CARD_Y + Math.floor(i / 2) * 76, w: SUPPORT_CARD_W, h: UNIT_CARD_H },
    hotkey: ["Q", "W", "E", "X"][i]
  }));
  var TOOLTIP_RECT = { x: 22, y: 596, w: 560, h: 156 };
  function hitTest(c, x, y) {
    if (c.modal === "settings") {
      if (inRect(SETTINGS_CLOSE, x, y)) return { kind: "settings-close" };
      if (inRect(SETTINGS_RESET, x, y)) return { kind: "settings-reset" };
      for (const r of SETTINGS_ROWS) {
        if (inRect(r.control, x, y)) return { kind: r.kind === "toggle" ? "settings-toggle" : "settings-slider", key: r.field };
      }
      return null;
    }
    if (c.modal === "pause") {
      for (const b of PAUSE_BUTTONS) if (inRect(b.rect, x, y)) return { kind: "pause-" + b.id };
      return null;
    }
    if (c.modal === "result") {
      if (inRect(RESULT_PRIMARY, x, y)) return { kind: "result-primary" };
      if (inRect(RESULT_SECONDARY, x, y)) return { kind: "result-secondary" };
      if (inRect(RESULT_TERTIARY, x, y)) return { kind: "result-tertiary" };
      return null;
    }
    if (c.screen === "title") {
      for (const b of TITLE_BUTTONS) if (inRect(b.rect, x, y)) return { kind: "title-" + b.id };
      return null;
    }
    if (c.screen === "select") {
      if (inRect(SELECT_BACK, x, y)) return { kind: "select-back" };
      if (inRect(SELECT_SETTINGS, x, y)) return { kind: "select-settings" };
      for (let i = 0; i < MISSION_ORDER.length; i++) {
        if (inRect(missionCardRect(i), x, y)) return { kind: "mission-card", level: MISSION_ORDER[i] };
      }
      if (inRect(MISSION_START, x, y)) return { kind: "mission-start" };
      return null;
    }
    if (c.screen === "manual") {
      if (inRect(MANUAL_BACK, x, y)) return { kind: "manual-back" };
      for (let i = 0; i < MANUAL_TABS.length; i++) {
        if (inRect(MANUAL_TABS[i].rect, x, y)) return { kind: "manual-tab", tab: i };
      }
      return null;
    }
    if (c.screen === "game") {
      if (inRect(TOP_PAUSE, x, y)) return { kind: "top-pause" };
      for (const c2 of UNIT_CARDS) if (inRect(c2.rect, x, y)) return { kind: "unit-card", unit: c2.unit };
      for (const s2 of SUPPORT_CARDS) if (inRect(s2.rect, x, y)) return { kind: "support-card", support: s2.support };
      return null;
    }
    return null;
  }

  // src/render/util.ts
  var TAU = Math.PI * 2;
  function clamp2(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function saturate(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }
  function easeOutCubic(t) {
    const c = saturate(t);
    return 1 - Math.pow(1 - c, 3);
  }
  function easeOutBack(t) {
    const c = saturate(t);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
  }
  function pulse(t, speed = 1) {
    return 0.5 + 0.5 * Math.sin(t * speed);
  }
  function hash1(n2) {
    const x = Math.sin(n2 * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }
  function mulberry(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hexToRgb(hex) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n2 = parseInt(h, 16);
    return [n2 >> 16 & 255, n2 >> 8 & 255, n2 & 255];
  }
  function rgba(hex, a) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  }
  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, fill) {
    rr(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function strokeRR(ctx, x, y, w, h, r, stroke, lineWidth = 1) {
    rr(ctx, x, y, w, h, r);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  function poly(ctx, pts, close = true) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else ctx.lineTo(p[0], p[1]);
    }
    if (close) ctx.closePath();
  }
  function fillPoly(ctx, pts, fill) {
    poly(ctx, pts, true);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function circle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.01, r), 0, TAU);
  }
  function fillCircle(ctx, x, y, r, fill) {
    circle(ctx, x, y, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function strokeCircle(ctx, x, y, r, stroke, lw = 1) {
    circle(ctx, x, y, r);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  function ellipse(ctx, x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU);
  }
  function line(ctx, x0, y0, x1, y1, stroke, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  var FONT_DISPLAY = "'ZCOOL QingKe HuangYou', 'Microsoft YaHei', sans-serif";
  var FONT_TECH = "'Rajdhani', 'Segoe UI', 'Microsoft YaHei', sans-serif";
  var FONT_BODY = "'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', sans-serif";
  function txt(ctx, str, x, y, o = {}) {
    const size = o.size ?? 18;
    const family = o.font ?? FONT_BODY;
    ctx.save();
    ctx.font = `${o.weight ?? 600} ${size}px ${family}`;
    ctx.textAlign = o.align ?? "left";
    ctx.textBaseline = o.baseline ?? "alphabetic";
    if (o.alpha !== void 0) ctx.globalAlpha *= o.alpha;
    if (o.letterSpacing !== void 0 && "letterSpacing" in ctx) {
      ctx.letterSpacing = `${o.letterSpacing}px`;
    }
    if (o.shadow) {
      ctx.shadowColor = o.shadow;
      ctx.shadowBlur = o.shadowBlur ?? 8;
    }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.strokeWidth ?? 3;
      ctx.lineJoin = "round";
      ctx.strokeText(str, x, y, o.maxWidth);
    }
    ctx.fillStyle = o.color ?? "#ffffff";
    ctx.fillText(str, x, y, o.maxWidth);
    const w = ctx.measureText(str).width;
    ctx.restore();
    return w;
  }
  function measure(ctx, str, size, weight = 600, font = FONT_BODY) {
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    const w = ctx.measureText(str).width;
    ctx.restore();
    return w;
  }
  var NO_LINE_START = "\uFF0C\u3002\u3001\uFF1B\uFF1A\uFF01\uFF1F\uFF09\u300B\u300D\u300F\u3011\u201D\u2019%\uFF05\xB7\u2026";
  var NO_LINE_END = "\uFF08\u300A\u300C\u300E\u3010\u201C\u2018";
  function wrapText(ctx, str, x, y, maxWidth, lineHeight, o = {}, maxLines = 99) {
    const size = o.size ?? 16;
    const weight = o.weight ?? 500;
    const font = o.font ?? FONT_BODY;
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    const lines = [];
    let cur = "";
    const chars = Array.from(str);
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === "\n") {
        lines.push(cur);
        cur = "";
        continue;
      }
      const test = cur + ch;
      if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
        if (NO_LINE_START.includes(ch)) {
          lines.push(cur + ch);
          cur = "";
        } else {
          const curChars = Array.from(cur);
          if (curChars.length > 1 && NO_LINE_END.includes(curChars[curChars.length - 1])) {
            const tail = curChars.pop();
            lines.push(curChars.join(""));
            cur = tail + ch;
          } else {
            lines.push(cur);
            cur = ch;
          }
        }
      } else {
        cur = test;
      }
    }
    if (cur.length > 0 || lines.length === 0) lines.push(cur);
    ctx.restore();
    const shown = lines.slice(0, maxLines);
    for (let i = 0; i < shown.length; i++) {
      txt(ctx, shown[i], x, y + i * lineHeight, { ...o, size, weight, font });
    }
    return y + shown.length * lineHeight;
  }
  function starPath(ctx, cx, cy, r, inner = 0.45, points = 5, rot = -Math.PI / 2) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const rad = i % 2 === 0 ? r : r * inner;
      const a = rot + i * Math.PI / points;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }
  function drawStar(ctx, cx, cy, r, filled, color = "#ffcf5c", outline = "rgba(255,255,255,0.28)") {
    starPath(ctx, cx, cy, r);
    if (filled) {
      const g = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
      g.addColorStop(0, "#fff1b8");
      g.addColorStop(0.45, color);
      g.addColorStop(1, "#e28a22");
      ctx.fillStyle = g;
      ctx.shadowColor = color;
      ctx.shadowBlur = r * 0.6;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(80,40,0,0.65)";
      ctx.lineWidth = Math.max(1, r * 0.09);
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(10,14,18,0.62)";
      ctx.fill();
      ctx.strokeStyle = outline;
      ctx.lineWidth = Math.max(1.2, r * 0.1);
      ctx.stroke();
    }
  }
  function chevrons(ctx, x, y, w, h, color, dir = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, w * 0.18);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < 2; i++) {
      const ox = x + i * w * 0.55 * dir;
      ctx.beginPath();
      ctx.moveTo(ox, y);
      ctx.lineTo(ox + w * dir, y + h / 2);
      ctx.lineTo(ox, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }
  function cornerBrackets(ctx, x, y, w, h, len, color, lw = 2, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "square";
    const corners = [
      [x, y, 1, 1],
      [x + w, y, -1, 1],
      [x, y + h, 1, -1],
      [x + w, y + h, -1, -1]
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * len, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * len);
      ctx.stroke();
    }
    ctx.restore();
  }
  function formatTime(sec) {
    const s2 = Math.max(0, Math.floor(sec));
    const m = Math.floor(s2 / 60);
    const r = s2 % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  function formatMoney(n2) {
    return Math.round(n2).toLocaleString("en-US");
  }

  // src/render/spriteCache.ts
  var MAX_ENTRIES = 160;
  var entries = /* @__PURE__ */ new Map();
  function paintEntry(e, bounds, paint) {
    const x = Math.floor(bounds.x);
    const y = Math.floor(bounds.y);
    const w = Math.max(1, Math.ceil(bounds.x + bounds.w) - x);
    const h = Math.max(1, Math.ceil(bounds.y + bounds.h) - y);
    e.x = x;
    e.y = y;
    e.w = w;
    e.h = h;
    if (e.canvas.width !== w || e.canvas.height !== h) {
      e.canvas.width = w;
      e.canvas.height = h;
    }
    const c = e.ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    c.shadowColor = "transparent";
    c.shadowBlur = 0;
    c.shadowOffsetX = 0;
    c.shadowOffsetY = 0;
    c.lineWidth = 1;
    c.lineJoin = "miter";
    c.setLineDash([]);
    c.clearRect(0, 0, w, h);
    c.save();
    c.translate(-x, -y);
    paint(c);
    c.restore();
  }
  function drawCachedSprite(ctx, key, bounds, paint) {
    let e = entries.get(key);
    if (e) {
      entries.delete(key);
      entries.set(key, e);
    } else {
      if (entries.size >= MAX_ENTRIES) {
        const oldestKey = entries.keys().next().value;
        e = entries.get(oldestKey);
        entries.delete(oldestKey);
      } else {
        const canvas = document.createElement("canvas");
        e = { canvas, ctx: canvas.getContext("2d"), x: 0, y: 0, w: 0, h: 0 };
      }
      paintEntry(e, bounds, paint);
      entries.set(key, e);
    }
    ctx.drawImage(e.canvas, e.x, e.y);
  }

  // src/render/units.ts
  var OUT = "#0f161d";
  var OL = 2;
  function fs(ctx, fill, stroke = OUT, lw = OL) {
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }
  function box(ctx, x, y, w, h, r, fill, stroke = OUT, lw = OL) {
    rr(ctx, x, y, w, h, r);
    fs(ctx, fill, stroke, lw);
  }
  function grad(ctx, x0, y0, x1, y1, a, b) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  }
  function muzzleFlash(ctx, x, y, s2, color, core = "#fff7d6") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(x, y, 0, x, y, 26 * s2);
    g.addColorStop(0, rgba(core, 0.95));
    g.addColorStop(0.3, rgba(color, 0.8));
    g.addColorStop(1, rgba(color, 0));
    fillCircle(ctx, x, y, 26 * s2, g);
    fillPoly(
      ctx,
      [
        [x - 4, y - 4 * s2],
        [x + 26 * s2, y - 11 * s2],
        [x + 14 * s2, y],
        [x + 30 * s2, y + 7 * s2],
        [x - 4, y + 4 * s2]
      ],
      rgba(core, 0.95)
    );
    ctx.restore();
  }
  function shadowBlob(ctx, rx = 38, ry = 9, x = 0, alpha = 0.36) {
    ctx.save();
    const g = ctx.createRadialGradient(x, 2, 2, x, 2, rx);
    g.addColorStop(0, `rgba(0,0,0,${alpha})`);
    g.addColorStop(0.7, `rgba(0,0,0,${alpha * 0.65})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.translate(x, 4);
    ctx.scale(1, ry / rx);
    fillCircle(ctx, 0, 0, rx, g);
    ctx.restore();
  }
  function drawSupply(ctx, a, t) {
    const prod = a.produce ?? 0;
    const wheel = t * 2.2;
    for (const wx of [-24, 25]) {
      fillCircle(ctx, wx, -10, 12, "#12181e");
      strokeCircle(ctx, wx, -10, 12, "#05090c", 2);
      strokeCircle(ctx, wx, -10, 7, "#3c4a56", 2.5);
      ctx.save();
      ctx.translate(wx, -10);
      ctx.rotate(wheel);
      ctx.strokeStyle = "#77848f";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(6, 0);
        ctx.stroke();
      }
      ctx.restore();
      fillCircle(ctx, wx, -10, 2.6, "#c9d2d8");
    }
    box(ctx, -42, -26, 86, 16, 4, grad(ctx, 0, -26, 0, -10, "#5c6a54", "#2f3b2e"));
    box(ctx, -38, -22, 14, 6, 2, "#1b2226", null, 0);
    box(ctx, -40, -52, 48, 28, 5, grad(ctx, 0, -52, 0, -24, "#707d5b", "#3e4a37"));
    ctx.strokeStyle = "rgba(20,26,20,0.45)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-32 + i * 11, -49);
      ctx.lineTo(-30 + i * 11, -27);
      ctx.stroke();
    }
    box(ctx, -32, -58, 15, 9, 2, "#c58e4c", OUT, 1.6);
    box(ctx, -11, -60, 16, 11, 2, "#d7a25c", OUT, 1.6);
    ctx.strokeStyle = "#7b5327";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-8, -57, 10, 5);
    poly(ctx, [
      [8, -26],
      [12, -48],
      [24, -54],
      [38, -54],
      [43, -42],
      [43, -26]
    ]);
    fs(ctx, grad(ctx, 10, -54, 42, -26, "#7b8a63", "#39452f"));
    poly(ctx, [
      [25, -50],
      [36, -50],
      [40, -41],
      [25, -41]
    ]);
    fs(ctx, grad(ctx, 25, -50, 40, -40, "#b9f2ff", "#3e86a6"), OUT, 1.6);
    line(ctx, 28, -48, 35, -43, "rgba(255,255,255,0.6)", 1.6);
    fillCircle(ctx, 42, -35, 4, "#ffe6a3");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const hl = ctx.createRadialGradient(43, -35, 0, 43, -35, 22);
    hl.addColorStop(0, "rgba(255,224,150,0.55)");
    hl.addColorStop(1, "rgba(255,224,150,0)");
    fillCircle(ctx, 43, -35, 22, hl);
    ctx.restore();
    box(ctx, 40, -24, 8, 6, 2, "#2a3238", OUT, 1.6);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-38, -33, 42, 5);
    ctx.clip();
    ctx.fillStyle = "#ffb23e";
    ctx.fillRect(-40, -33, 48, 3);
    ctx.fillStyle = "#20261c";
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(-40 + i * 12, -30);
      ctx.lineTo(-35 + i * 12, -30);
      ctx.lineTo(-31 + i * 12, -33);
      ctx.lineTo(-36 + i * 12, -33);
      ctx.fill();
    }
    ctx.restore();
    const bp = pulse(t, prod > 0 ? 17 : 4);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const bg = ctx.createRadialGradient(-4, -60, 0, -4, -60, 18 + prod * 14);
    bg.addColorStop(0, `rgba(255,190,80,${0.35 + bp * 0.45 + prod * 0.25})`);
    bg.addColorStop(1, "rgba(255,190,80,0)");
    fillCircle(ctx, -4, -60, 18 + prod * 14, bg);
    ctx.restore();
    fillCircle(ctx, -4, -61, 3.2, bp > 0.5 || prod > 0 ? "#ffd27a" : "#8c6a3a");
    strokeCircle(ctx, -4, -61, 3.2, OUT, 1.4);
  }
  function drawRifle(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const bob = Math.sin(t * 2.3) * 0.8;
    ctx.save();
    ctx.translate(-rec * 2.2, bob);
    box(ctx, -18, -26, 13, 24, 4, grad(ctx, -18, -26, -5, -2, "#3f6d68", "#223c3d"));
    box(ctx, 2, -26, 14, 24, 4, grad(ctx, 2, -26, 16, -2, "#3f6d68", "#1f3738"));
    box(ctx, -22, -7, 18, 8, 3, "#1b2427");
    box(ctx, 2, -7, 20, 8, 3, "#1b2427");
    box(ctx, -16, -56, 30, 34, 8, grad(ctx, -16, -56, 14, -22, "#4e8a70", "#27493f"));
    box(ctx, -12, -50, 16, 10, 3, "#2f5b4c", "rgba(10,16,16,0.6)", 1.4);
    box(ctx, -18, -58, 14, 13, 5, "#63a58a", OUT, 1.8);
    fillCircle(ctx, 4, -65, 11, "#d6a374");
    strokeCircle(ctx, 4, -65, 11, OUT, OL);
    ctx.beginPath();
    ctx.arc(3, -68, 13, Math.PI * 1.02, Math.PI * 2.04);
    ctx.lineTo(15, -67);
    ctx.quadraticCurveTo(4, -71, -9, -66);
    ctx.closePath();
    fs(ctx, grad(ctx, -8, -81, 14, -66, "#3d6470", "#1f3741"));
    box(ctx, 5, -69, 11, 5, 2.2, "#62e4ff", OUT, 1.4);
    line(ctx, 7, -67, 11, -67, "rgba(255,255,255,0.75)", 1.2);
    box(ctx, -23, -52, 10, 22, 3, "#394b3f", OUT, 1.8);
    line(ctx, -20, -48, -17, -48, "#ffb23e", 2);
    ctx.save();
    ctx.translate(-rec * 3.2, 0);
    box(ctx, 4, -47, 44, 6, 2, grad(ctx, 4, -49, 48, -41, "#596773", "#262f37"));
    box(ctx, 8, -51, 16, 5, 2, "#323d46", OUT, 1.5);
    box(ctx, -8, -44, 16, 10, 3, "#4a3a2b", OUT, 1.8);
    box(ctx, 20, -42, 8, 12, 2, "#2c343b", OUT, 1.6);
    fillCircle(ctx, 12, -41, 5.4, "#c99a6c");
    strokeCircle(ctx, 12, -41, 5.4, OUT, 1.6);
    fillCircle(ctx, 30, -42, 4.8, "#c99a6c");
    strokeCircle(ctx, 30, -42, 4.8, OUT, 1.6);
    box(ctx, 36, -52, 5, 5, 1.5, "#1d262d", OUT, 1.4);
    ctx.restore();
    ctx.restore();
    box(ctx, -13, -57, 22, 4, 2, "#62e4ff", OUT, 1.2);
    ctx.save();
    ctx.translate(-rec * 5.4, bob);
    if ((a.muzzle ?? 0) > 0) muzzleFlash(ctx, 52, -44, 0.9, "#ffb23e");
    ctx.restore();
  }
  function drawGunner(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const spin = (a.gunAlt ?? 0) % 2;
    const bob = Math.sin(t * 2 + 0.6) * 0.7;
    box(ctx, 4, -16, 46, 14, 6, grad(ctx, 4, -16, 50, -2, "#9b855d", "#5c4a30"));
    box(ctx, 0, -9, 52, 10, 5, grad(ctx, 0, -9, 52, 1, "#ab946a", "#645137"));
    ctx.strokeStyle = "rgba(40,28,12,0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(24, -15);
    ctx.lineTo(27, -2);
    ctx.stroke();
    ctx.save();
    ctx.translate(-rec * 1.4, bob);
    box(ctx, -22, -24, 16, 22, 5, grad(ctx, -22, -24, -6, -2, "#5a5134", "#2f2a1b"));
    box(ctx, -4, -22, 16, 20, 5, grad(ctx, -4, -22, 12, -2, "#5a5134", "#2b2719"));
    box(ctx, -24, -54, 32, 34, 9, grad(ctx, -24, -54, 8, -20, "#7c6a3e", "#3e3520"));
    box(ctx, -18, -48, 20, 14, 4, grad(ctx, -18, -48, 2, -34, "#a98f55", "#5d4d2c"), OUT, 1.8);
    line(ctx, -14, -43, 0, -43, "#ffb23e", 2.2);
    box(ctx, -36, -50, 14, 24, 3, "#4c5434", OUT, 1.8);
    box(ctx, -33, -46, 8, 4, 1.5, "#ffb23e", OUT, 1.2);
    ctx.strokeStyle = "#d6a441";
    ctx.lineWidth = 5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(-23, -30);
    ctx.quadraticCurveTo(-6, -12, 12, -34);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 1.5;
    fillCircle(ctx, 0, -64, 11.5, "#d2a070");
    strokeCircle(ctx, 0, -64, 11.5, OUT, OL);
    ctx.beginPath();
    ctx.arc(-1, -67, 14, Math.PI * 0.98, Math.PI * 2.06);
    ctx.lineTo(13, -66);
    ctx.quadraticCurveTo(0, -70, -13, -65);
    ctx.closePath();
    fs(ctx, grad(ctx, -12, -81, 13, -66, "#7b7f4e", "#3f4128"));
    box(ctx, 1, -69, 11, 5, 2, "#ffb23e", OUT, 1.3);
    ctx.restore();
    ctx.save();
    ctx.translate(-rec * 3.2, bob);
    box(ctx, 6, -34, 10, 16, 3, "#39434b", OUT, 1.8);
    box(ctx, 10, -44, 26, 15, 4, grad(ctx, 10, -46, 36, -29, "#77858f", "#2a333b"));
    fillCircle(ctx, 10, -33, 8, "#4c5434");
    strokeCircle(ctx, 10, -33, 8, OUT, 1.8);
    strokeCircle(ctx, 10, -33, 4, "#ffb23e", 1.6);
    const off = spin * 2.2;
    box(ctx, 34, -42 - off, 26, 4.6, 2, grad(ctx, 34, -43, 60, -35, "#9aa7b0", "#3c464e"), OUT, 1.6);
    box(ctx, 34, -34 + off, 26, 4.6, 2, grad(ctx, 34, -35, 60, -27, "#9aa7b0", "#3c464e"), OUT, 1.6);
    box(ctx, 54, -45, 5, 19, 2, "#2a333a", OUT, 1.6);
    box(ctx, 22, -50, 8, 5, 1.5, "#1d262d", OUT, 1.4);
    ctx.restore();
    ctx.save();
    ctx.translate(-rec * 5.5, bob);
    if ((a.muzzle ?? 0) > 0) {
      muzzleFlash(ctx, 66, -38, 1.15, "#ffcf5c");
      muzzleFlash(ctx, 58, -30, 0.65, "#ff9a3c", "#fff3c4");
    }
    ctx.restore();
  }
  function drawShield(ctx, a, t) {
    const bob = Math.sin(t * 1.9 + 1.2) * 0.6;
    const hp = a.hpFrac ?? 1;
    ctx.save();
    ctx.translate(bob * 0.4, bob);
    box(ctx, -24, -30, 18, 28, 6, grad(ctx, -24, -30, -6, -2, "#4d6c86", "#22364a"));
    box(ctx, -6, -28, 18, 26, 6, grad(ctx, -6, -28, 12, -2, "#567892", "#243a4f"));
    box(ctx, -27, -8, 23, 9, 4, "#1a252f");
    box(ctx, -6, -8, 25, 9, 4, "#1a252f");
    box(ctx, -22, -60, 32, 34, 9, grad(ctx, -22, -60, 10, -26, "#6f93b3", "#304c66"));
    box(ctx, -16, -52, 16, 11, 3, "#486a88", "rgba(10,16,22,0.6)", 1.4);
    fillCircle(ctx, 0, -70, 12, "#d6a374");
    strokeCircle(ctx, 0, -70, 12, OUT, OL);
    ctx.beginPath();
    ctx.arc(-1, -72, 15, Math.PI * 0.96, Math.PI * 2.06);
    ctx.lineTo(14, -72);
    ctx.quadraticCurveTo(0, -75, -14, -71);
    ctx.closePath();
    fs(ctx, grad(ctx, -13, -87, 14, -71, "#4e7696", "#22394f"));
    box(ctx, 2, -75, 12, 5, 2, "#9fe2ff", OUT, 1.3);
    box(ctx, 4, -48, 20, 10, 4, "#5b7e9d", OUT, 1.8);
    ctx.restore();
    const sx = 16;
    ctx.save();
    ctx.translate(sx + 4, -46 + bob * 0.5);
    poly(ctx, [
      [-18, -44],
      [-9, -49],
      [15, -48],
      [21, -36],
      [21, 40],
      [14, 47],
      [-13, 47],
      [-20, 38]
    ]);
    fs(ctx, grad(ctx, -18, -48, 20, 46, "#b7d5ec", "#3a5f7e"), OUT, 2.4);
    poly(ctx, [
      [-12, -38],
      [-5, -42],
      [11, -41],
      [15, -32],
      [15, 34],
      [10, 39],
      [-9, 39],
      [-14, 33]
    ]);
    fs(ctx, grad(ctx, -12, -40, 14, 40, "#6c98bb", "#254460"), "rgba(10,18,26,0.55)", 1.6);
    box(ctx, -12, -30, 26, 8, 3, grad(ctx, -12, -31, 14, -21, "#12202c", "#203a4e"), OUT, 1.6);
    line(ctx, -8, -27, 4, -27, "rgba(140,225,255,0.75)", 2);
    ctx.strokeStyle = "#aee3ff";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < 2; i++) {
      const y = 4 + i * 12;
      ctx.beginPath();
      ctx.moveTo(-8, y);
      ctx.lineTo(1, y + 9);
      ctx.lineTo(10, y);
      ctx.stroke();
    }
    fillRR(ctx, -8, -40, 18, 4, 2, "#62e4ff");
    for (const [rx, ry] of [
      [-13, -34],
      [14, -34],
      [-12, 35],
      [13, 35]
    ]) {
      fillCircle(ctx, rx, ry, 2, "#d5e8f5");
    }
    if (hp < 0.55) {
      ctx.strokeStyle = "rgba(10,18,26,0.75)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8, -10);
      ctx.lineTo(2, -2);
      ctx.lineTo(-4, 8);
      ctx.lineTo(8, 14);
      ctx.stroke();
      if (hp < 0.3) {
        ctx.beginPath();
        ctx.moveTo(8, -14);
        ctx.lineTo(0, -6);
        ctx.lineTo(9, 2);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-13, -34);
    ctx.lineTo(-13, 20);
    ctx.stroke();
    ctx.restore();
  }
  function drawCryo(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const bob = Math.sin(t * 2.1 + 2) * 0.8;
    ctx.save();
    ctx.translate(-rec * 2, bob);
    box(ctx, -18, -26, 14, 24, 5, grad(ctx, -18, -26, -4, -2, "#7ea9c2", "#3c607a"));
    box(ctx, 2, -26, 15, 24, 5, grad(ctx, 2, -26, 17, -2, "#7ea9c2", "#365872"));
    box(ctx, -22, -7, 19, 8, 3, "#1c2a35");
    box(ctx, 3, -7, 22, 8, 3, "#1c2a35");
    box(ctx, -16, -57, 30, 34, 9, grad(ctx, -16, -57, 14, -23, "#cfe9f6", "#6b98b6"));
    box(ctx, -12, -50, 16, 11, 3, "#9cc7de", "rgba(20,40,55,0.55)", 1.3);
    fillCircle(ctx, 4, -65, 12.5, "#eef7fc");
    strokeCircle(ctx, 4, -65, 12.5, OUT, OL);
    fillCircle(ctx, 7, -64, 8.2, "#d6a374");
    strokeCircle(ctx, 7, -64, 8.2, "rgba(15,22,29,0.6)", 1.3);
    box(ctx, 5, -68, 11, 5.5, 2.4, "#7fe3ff", OUT, 1.4);
    line(ctx, 7, -65.5, 12, -65.5, "rgba(255,255,255,0.8)", 1.3);
    box(ctx, 0, -58, 17, 7, 3, "#3a6a88", OUT, 1.6);
    box(ctx, -32, -58, 17, 34, 7, grad(ctx, -32, -58, -15, -24, "#8fd0ec", "#3c6c88"));
    fillRR(ctx, -28, -52, 9, 16, 4, grad(ctx, -28, -52, -19, -36, "#e9fbff", "#7ad7f4"));
    fillCircle(ctx, -24, -30, 4, "#1d3646");
    strokeCircle(ctx, -24, -30, 4, "#d8f6ff", 1.2);
    line(ctx, -24, -30, -22, -33, "#62e4ff", 1.5);
    ctx.strokeStyle = "#aee8fa";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-16, -44);
    ctx.quadraticCurveTo(-2, -32, 12, -42);
    ctx.stroke();
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-16, -46.5);
    ctx.quadraticCurveTo(-2, -34.5, 12, -44.5);
    ctx.stroke();
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.7 + i * 0.5) % 1;
      fillCircle(ctx, -24 + i * 6 + Math.sin(ph * 5 + i) * 5, -62 - ph * 18, 5 + ph * 5, rgba("#d9f6ff", 0.45 * (1 - ph)));
    }
    ctx.restore();
    ctx.save();
    ctx.translate(-rec * 3, 0);
    box(ctx, 2, -46, 44, 9, 4, grad(ctx, 2, -48, 46, -37, "#b6d9ed", "#446f8a"));
    box(ctx, 14, -53, 20, 8, 3, grad(ctx, 14, -54, 34, -45, "#e3f5ff", "#7eb2cf"), OUT, 1.7);
    fillCircle(ctx, 28, -36, 7, "#68c6e8");
    strokeCircle(ctx, 28, -36, 7, OUT, 1.7);
    line(ctx, 24, -38, 31, -38, "rgba(255,255,255,0.7)", 1.6);
    poly(ctx, [
      [43, -48],
      [54, -52],
      [54, -38],
      [43, -42]
    ]);
    fs(ctx, grad(ctx, 43, -52, 54, -38, "#d3efff", "#5d93b3"));
    fillCircle(ctx, 12, -40, 5.2, "#d6a374");
    strokeCircle(ctx, 12, -40, 5.2, OUT, 1.6);
    fillCircle(ctx, 32, -38, 4.8, "#d6a374");
    strokeCircle(ctx, 32, -38, 4.8, OUT, 1.6);
    ctx.restore();
    ctx.restore();
    if ((a.muzzle ?? 0) > 0) {
      ctx.save();
      ctx.translate(-rec * 5, bob);
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(58, -45, 0, 58, -45, 24);
      g.addColorStop(0, "rgba(235,252,255,0.95)");
      g.addColorStop(0.45, "rgba(98,228,255,0.7)");
      g.addColorStop(1, "rgba(98,228,255,0)");
      fillCircle(ctx, 58, -45, 24, g);
      ctx.fillStyle = "rgba(230,250,255,0.9)";
      for (let i = 0; i < 5; i++) {
        const ang = i / 5 * TAU + 0.3;
        fillPoly(
          ctx,
          [
            [58 + Math.cos(ang - 0.28) * 6, -45 + Math.sin(ang - 0.28) * 6],
            [58 + Math.cos(ang) * 20, -45 + Math.sin(ang) * 20],
            [58 + Math.cos(ang + 0.28) * 6, -45 + Math.sin(ang + 0.28) * 6]
          ],
          "rgba(220,248,255,0.85)"
        );
      }
      ctx.restore();
    }
  }
  function drawMine(ctx, a, t) {
    const armed = a.armed ?? true;
    const armP = clamp2(a.armP ?? 1, 0, 1);
    const cx = 14;
    ellipse(ctx, cx, -7, 36, 13);
    fs(ctx, grad(ctx, cx, -20, cx, 6, "#5f6b45", "#262d1c"));
    ctx.fillStyle = "#3b4630";
    ctx.fillRect(cx - 34, -8, 68, 6);
    ellipse(ctx, cx, -2, 34, 12);
    fs(ctx, grad(ctx, cx, -14, cx, 10, "#7a8657", "#333c26"));
    ctx.save();
    ellipse(ctx, cx, -5, 34, 12);
    ctx.clip();
    ctx.strokeStyle = armed ? "#ffb23e" : "#8a7a4a";
    ctx.lineWidth = 4;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 13 - 12, 8);
      ctx.lineTo(cx + i * 13 + 8, -18);
      ctx.stroke();
    }
    ctx.restore();
    ellipse(ctx, cx, -12, 24, 9);
    fs(ctx, grad(ctx, cx - 8, -24, cx + 10, -2, "#8e9a74", "#3d4731"));
    ellipse(ctx, cx, -17, 12, 5.5);
    fs(ctx, grad(ctx, cx, -22, cx, -12, "#59614b", "#272d20"), OUT, 1.8);
    const blink = armed ? pulse(t, 9) : pulse(t, 2.2) * 0.5;
    const col = armed ? "#ff5746" : "#ffc04a";
    fillCircle(ctx, cx, -19, 3.6, col);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(cx, -19, 0, cx, -19, 26);
    g.addColorStop(0, rgba(col, 0.35 + blink * 0.5));
    g.addColorStop(1, rgba(col, 0));
    fillCircle(ctx, cx, -19, 26, g);
    ctx.restore();
    for (const dx of [-17, 17]) {
      line(ctx, cx + dx * 0.7, -12, cx + dx, -25, "#1c2418", 2.4);
      fillCircle(ctx, cx + dx, -26, 2.6, armed ? "#ff8a4a" : "#6d735b");
    }
    if (!armed) {
      ctx.save();
      ctx.strokeStyle = "rgba(255,192,74,0.85)";
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, -12, 30, -Math.PI / 2, -Math.PI / 2 + TAU * armP);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.3 * pulse(t, 6);
      txt(ctx, "\u5E03\u9632\u4E2D", cx, -46, { size: 13, weight: 700, font: FONT_TECH, color: "#ffd27a", align: "center", stroke: "rgba(0,0,0,0.7)", strokeWidth: 3 });
      ctx.restore();
    }
  }
  function drawFlamer(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const bob = Math.sin(t * 2.2 + 2.8) * 0.7;
    ctx.save();
    ctx.translate(bob * 0.3, bob);
    box(ctx, -20, -27, 14, 25, 5, grad(ctx, -20, -27, -6, -2, "#6b4a36", "#33231b"));
    box(ctx, 0, -27, 15, 25, 5, grad(ctx, 0, -27, 15, -2, "#6b4a36", "#2e2018"));
    box(ctx, -24, -8, 19, 9, 3, "#1a1b1c");
    box(ctx, 1, -8, 21, 9, 3, "#1a1b1c");
    box(ctx, -18, -56, 30, 32, 9, grad(ctx, -18, -56, 12, -24, "#8c5a3c", "#3e281d"));
    box(ctx, -13, -51, 18, 7, 3, "#ff7a3c", OUT, 1.3);
    box(ctx, -13, -41, 18, 6, 3, "#f0d9a8", "rgba(20,14,10,0.6)", 1.2);
    box(ctx, -35, -62, 12, 36, 6, grad(ctx, -35, -62, -23, -26, "#d9dde0", "#6d757c"));
    box(ctx, -25, -58, 11, 32, 5, grad(ctx, -25, -58, -14, -26, "#c04a30", "#5e2419"));
    box(ctx, -33, -56, 8, 5, 2, "#ffb23e", OUT, 1.2);
    box(ctx, -23, -53, 7, 5, 2, "#ffdf9a", OUT, 1.2);
    ctx.strokeStyle = "#2a2d31";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-22, -32);
    ctx.quadraticCurveTo(-6, -18, 10, -38);
    ctx.stroke();
    fillCircle(ctx, 3, -65, 11, "#d6a374");
    strokeCircle(ctx, 3, -65, 11, OUT, OL);
    ctx.beginPath();
    ctx.arc(2, -68, 13.5, Math.PI * 0.96, Math.PI * 2.06);
    ctx.lineTo(16, -68);
    ctx.quadraticCurveTo(3, -72, -11, -67);
    ctx.closePath();
    fs(ctx, grad(ctx, -10, -83, 16, -67, "#5c4636", "#281d17"));
    box(ctx, 4, -69, 12, 5, 2.2, "#ffb23e", OUT, 1.3);
    ctx.save();
    ctx.translate(-rec * 2, 0);
    box(ctx, 4, -45, 36, 8, 3, grad(ctx, 4, -47, 40, -37, "#5c6470", "#222930"));
    box(ctx, 8, -42, 12, 11, 3, "#7a3a22", OUT, 1.7);
    poly(ctx, [
      [38, -46],
      [50, -50],
      [50, -38],
      [38, -40]
    ]);
    fs(ctx, grad(ctx, 38, -50, 50, -36, "#aab3ba", "#3f4951"));
    fillCircle(ctx, 16, -40, 5.4, "#d6a374");
    strokeCircle(ctx, 16, -40, 5.4, OUT, 1.6);
    fillCircle(ctx, 30, -38, 4.8, "#d6a374");
    strokeCircle(ctx, 30, -38, 4.8, OUT, 1.6);
    const fl = a.icon || a.flame ? 1 : 0.55;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const fg = ctx.createRadialGradient(54, -44, 0, 54, -44, 16 * fl);
    fg.addColorStop(0, "rgba(255,244,200,0.95)");
    fg.addColorStop(0.4, "rgba(255,150,60,0.75)");
    fg.addColorStop(1, "rgba(255,100,30,0)");
    fillCircle(ctx, 54, -44, 16 * fl, fg);
    ctx.restore();
    if (a.icon) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 3; i++) {
        const len = 26 - i * 5;
        const wv = Math.sin(t * 9 + i * 2) * 3;
        fillPoly(
          ctx,
          [
            [50, -47 + i * 2.5],
            [50 + len + wv, -52 + i * 3],
            [50 + len * 0.6 + wv, -43 + i * 3]
          ],
          i === 0 ? "rgba(255,110,40,0.65)" : "rgba(255,214,110,0.8)"
        );
      }
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  }
  function drawMortar(ctx, a, t) {
    const rec = a.recoil ?? 0;
    ellipse(ctx, 8, -4, 32, 9);
    fs(ctx, grad(ctx, 0, -12, 22, 6, "#59625a", "#222927"));
    box(ctx, -8, -8, 34, 7, 3, grad(ctx, -8, -8, 26, 1, "#7c8780", "#3a4340"));
    box(ctx, -44, -15, 24, 13, 6, grad(ctx, -44, -15, -20, -2, "#9b855d", "#5c4a30"));
    box(ctx, -46, -6, 28, 10, 5, grad(ctx, -46, -6, -18, 4, "#ab946a", "#645137"));
    box(ctx, -30, -24, 20, 12, 3, "#6d5a3a", OUT, 1.8);
    line(ctx, -26, -18, -14, -18, "#f6c453", 2);
    ctx.save();
    ctx.translate(8 + rec * 3.5, -14 + rec * 1.5);
    ctx.rotate(-0.92 + rec * 0.05);
    box(ctx, -16, -7, 62, 14, 5, grad(ctx, 0, -7, 0, 7, "#6f7c87", "#27313a"));
    box(ctx, -6, -7, 8, 14, 2, "#f6c453", OUT, 1.5);
    box(ctx, 36, -7, 6, 14, 2, "#1f272e", OUT, 1.5);
    ellipse(ctx, 45, 0, 4, 7);
    fs(ctx, "#11171c");
    ctx.restore();
    line(ctx, 12, -34, -3, -4, "#58636c", 4);
    line(ctx, 14, -32, 27, -4, "#58636c", 4);
    line(ctx, 12, -34, -3, -4, OUT, 1.2);
    const bob = Math.sin(t * 2 + 3.3) * 0.6;
    ctx.save();
    ctx.translate(0, bob * 0.6);
    box(ctx, -34, -26, 15, 23, 5, grad(ctx, -34, -26, -19, -2, "#6a7c48", "#34401f"));
    box(ctx, -22, -25, 15, 22, 5, grad(ctx, -22, -25, -7, -2, "#73864e", "#37431f"));
    box(ctx, -15, -56, 26, 31, 8, grad(ctx, -15, -56, 11, -24, "#87975a", "#44522a"));
    box(ctx, -9, -50, 13, 9, 3, "#5a6b36", "rgba(12,16,8,0.6)", 1.3);
    fillCircle(ctx, -2, -63, 10.5, "#d6a374");
    strokeCircle(ctx, -2, -63, 10.5, OUT, OL);
    ctx.beginPath();
    ctx.arc(-3, -66, 12.8, Math.PI * 0.98, Math.PI * 2.05);
    ctx.lineTo(10, -65);
    ctx.quadraticCurveTo(-3, -69, -15, -64);
    ctx.closePath();
    fs(ctx, grad(ctx, -14, -79, 10, -65, "#6f7d4a", "#37421f"));
    box(ctx, 0, -67, 10, 4.5, 2, "#f6c453", OUT, 1.2);
    box(ctx, 2, -40, 18, 8, 4, "#7d8d55", OUT, 1.7);
    fillCircle(ctx, 19, -35, 4.6, "#d6a374");
    strokeCircle(ctx, 19, -35, 4.6, OUT, 1.5);
    ctx.restore();
    if (rec > 0.35) {
      ctx.save();
      ctx.globalAlpha = clamp2(rec, 0, 1) * 0.65;
      for (let i = 0; i < 3; i++) {
        fillCircle(ctx, 34 + i * 6 + Math.sin(t * 13 + i) * 3, -58 - i * 5, 7 - i * 1.3, "rgba(220,214,200,0.55)");
      }
      ctx.restore();
    }
    fillCircle(ctx, -20, -34, 5.6, "#d6a374");
    strokeCircle(ctx, -20, -34, 5.6, OUT, 1.6);
  }
  function drawSniper(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const bob = Math.sin(t * 1.7 + 0.4) * 0.5;
    box(ctx, -30, -18, 42, 18, 5, grad(ctx, -30, -18, 12, 0, "#7d6d4d", "#4c3f2a"));
    box(ctx, -34, -9, 50, 11, 5, grad(ctx, -34, -9, 16, 2, "#8e7c58", "#574830"));
    ctx.strokeStyle = "rgba(30,22,10,0.5)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -17);
    ctx.lineTo(-6, 0);
    ctx.stroke();
    ctx.save();
    ctx.translate(0, bob);
    poly(ctx, [
      [-34, -4],
      [-40, -36],
      [-26, -54],
      [-6, -56],
      [4, -38],
      [-2, -6]
    ]);
    fs(ctx, grad(ctx, -40, -56, 2, -4, "#6b7d52", "#2d3722"));
    ctx.strokeStyle = "#3f4d32";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-32 + i * 8, -40 + i * 3);
      ctx.lineTo(-36 + i * 8, -16 + i * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(-8, -60, 12, Math.PI * 0.85, Math.PI * 2.1);
    ctx.lineTo(3, -54);
    ctx.closePath();
    fs(ctx, grad(ctx, -20, -72, 2, -52, "#7f9363", "#3c4a2c"));
    fillCircle(ctx, -2, -57, 7, "#d6a374");
    strokeCircle(ctx, -2, -57, 7, OUT, 1.6);
    box(ctx, -1, -60, 8, 4.5, 2, "#7cdcff", OUT, 1.2);
    ctx.save();
    ctx.translate(-rec * 3.5, 0);
    box(ctx, -8, -50, 62, 6, 2.4, grad(ctx, -8, -52, 54, -44, "#66747e", "#232c34"));
    box(ctx, -30, -53, 24, 11, 4, grad(ctx, -30, -54, -4, -42, "#6b7d52", "#313d24"));
    box(ctx, 52, -53, 13, 11, 3, grad(ctx, 52, -53, 65, -42, "#7e8d98", "#2c363e"));
    line(ctx, 55, -47.5, 63, -47.5, "rgba(10,14,18,0.7)", 2);
    box(ctx, 60, -49, 3, 3, 1, "rgba(10,14,18,0.7)", "", 0);
    box(ctx, 8, -61, 28, 8, 3.5, grad(ctx, 8, -62, 36, -52, "#3d4a54", "#161d23"));
    fillCircle(ctx, 37, -57, 5.5, grad(ctx, 34, -62, 40, -52, "#8fe6ff", "#2c6480"));
    strokeCircle(ctx, 37, -57, 5.5, OUT, 1.6);
    if (pulse(t, 1.3) > 0.72) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gl = ctx.createRadialGradient(39, -59, 0, 39, -59, 16);
      gl.addColorStop(0, "rgba(200,245,255,0.9)");
      gl.addColorStop(1, "rgba(120,220,255,0)");
      fillCircle(ctx, 39, -59, 16, gl);
      ctx.restore();
    }
    line(ctx, 34, -44, 28, -18, "#4c5862", 3);
    line(ctx, 34, -44, 46, -18, "#4c5862", 3);
    fillCircle(ctx, 4, -45, 5.2, "#d6a374");
    strokeCircle(ctx, 4, -45, 5.2, OUT, 1.5);
    fillCircle(ctx, 26, -42, 4.8, "#d6a374");
    strokeCircle(ctx, 26, -42, 4.8, OUT, 1.5);
    ctx.restore();
    if (a.icon || rec > 0.5) {
      const lx = 70;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(110,225,255,0.5)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx, -47);
      ctx.lineTo(lx + 46, -47 + (a.icon ? 2 : 0));
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    if ((a.muzzle ?? 0) > 0) {
      ctx.save();
      ctx.translate(-rec * 6.5, bob);
      muzzleFlash(ctx, 72, -47, 1.35, "#7cdcff", "#ffffff");
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(180,240,255,0.75)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(72, -47);
      ctx.lineTo(130, -47);
      ctx.stroke();
      ctx.restore();
    }
  }
  function drawRailgun(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const charge = clamp2(a.charge ?? 0, 0, 1);
    const icon = !!a.icon;
    const glowAmt = icon ? 0.65 : charge;
    box(ctx, -40, -18, 82, 16, 5, grad(ctx, -40, -18, 42, -2, "#4d5a66", "#1e262e"));
    poly(ctx, [
      [-42, -4],
      [-28, -14],
      [-10, -14],
      [-18, -2],
      [-46, -2]
    ]);
    fs(ctx, grad(ctx, -42, -14, -16, 0, "#687885", "#2a343d"));
    poly(ctx, [
      [44, -4],
      [30, -14],
      [12, -14],
      [20, -2],
      [48, -2]
    ]);
    fs(ctx, grad(ctx, 44, -14, 12, 0, "#687885", "#2a343d"));
    ctx.save();
    ctx.beginPath();
    ctx.rect(-38, -9, 78, 5);
    ctx.clip();
    ctx.fillStyle = "#74f0ff";
    for (let i = 0; i < 9; i++) {
      ctx.fillRect(-40 + i * 10, -9, 5, 5);
    }
    ctx.restore();
    fillCircle(ctx, 0, -22, 17, "#2b3742");
    strokeCircle(ctx, 0, -22, 17, OUT, 2.2);
    box(ctx, -36, -56, 28, 32, 6, grad(ctx, -36, -56, -8, -24, "#45606e", "#1c2c36"));
    for (let i = 0; i < 3; i++) {
      const cy = -50 + i * 8;
      const pulseAmt = 0.45 + 0.55 * pulse(t * (2 + charge * 8), 1 + i * 0.4) * (0.45 + glowAmt);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const cg = ctx.createRadialGradient(-22, cy, 0, -22, cy, 13);
      cg.addColorStop(0, `rgba(130,245,255,${0.55 * pulseAmt + charge * 0.35})`);
      cg.addColorStop(1, "rgba(80,220,255,0)");
      fillCircle(ctx, -22, cy, 13, cg);
      ctx.restore();
      fillRR(ctx, -32, cy - 2.5, 20, 5, 2.5, charge > 0.15 ? "#9df6ff" : "#3f8aa0");
      if (charge > 0.5) {
        ctx.save();
        ctx.globalAlpha = 0.5 + 0.5 * pulse(t, 20);
        fillRR(ctx, -28, cy - 1.5, 12, 3, 1.5, "#e9feff");
        ctx.restore();
      }
    }
    ctx.strokeStyle = "#5fd9ef";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.quadraticCurveTo(6, -20, 12, -38);
    ctx.stroke();
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-8, -34);
    ctx.quadraticCurveTo(6, -22, 12, -40);
    ctx.stroke();
    ctx.save();
    ctx.translate(-rec * 5, 0);
    box(ctx, -4, -46, 30, 26, 6, grad(ctx, -4, -48, 26, -20, "#5e7382", "#24333f"));
    for (let i = 0; i < 3; i++) {
      line(ctx, 4 + i * 7, -50, 4 + i * 7, -42, "#8fa6b6", 2);
    }
    box(ctx, 24, -45, 48, 6, 2.4, grad(ctx, 24, -47, 72, -39, "#b5c5d0", "#435461"));
    box(ctx, 24, -31, 48, 6, 2.4, grad(ctx, 24, -33, 72, -25, "#b5c5d0", "#435461"));
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const beamA = 0.2 + glowAmt * 0.7 + 0.12 * pulse(t, 5);
    const rg = ctx.createLinearGradient(26, 0, 72, 0);
    rg.addColorStop(0, `rgba(116,240,255,${0.15 + glowAmt * 0.45})`);
    rg.addColorStop(1, `rgba(190,250,255,${beamA})`);
    ctx.fillStyle = rg;
    ctx.fillRect(28, -39, 44, 8);
    ctx.restore();
    for (const rx of [34, 50, 64]) {
      ctx.fillStyle = "#1c2a34";
      ctx.fillRect(rx, -47, 4, 25);
    }
    box(ctx, 70, -50, 8, 30, 3, grad(ctx, 70, -50, 78, -20, "#7f98aa", "#2a3a47"));
    fillCircle(ctx, 76, -35, 5.5, charge > 0.1 || icon ? "#aef8ff" : "#3d7a8c");
    ctx.restore();
    line(ctx, -14, -56, -18, -74, "#4c5c68", 3);
    fillCircle(ctx, -18, -76, 3.4, pulse(t, 3) > 0.5 ? "#ffb23e" : "#7c5e2c");
    strokeCircle(ctx, -18, -76, 3.4, OUT, 1.3);
    if (glowAmt > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const tipX = 78 - rec * 5;
      const tipY = -36;
      const rad = 16 + glowAmt * 26;
      const g = ctx.createRadialGradient(tipX, tipY, 0, tipX, tipY, rad);
      g.addColorStop(0, `rgba(220,252,255,${0.55 + glowAmt * 0.45})`);
      g.addColorStop(0.35, `rgba(116,240,255,${0.4 + glowAmt * 0.4})`);
      g.addColorStop(1, "rgba(116,240,255,0)");
      fillCircle(ctx, tipX, tipY, rad, g);
      ctx.strokeStyle = `rgba(190,250,255,${0.35 + glowAmt * 0.65})`;
      ctx.lineWidth = 1.8;
      const arcs = charge > 0.05 ? 3 : 2;
      for (let i = 0; i < arcs; i++) {
        const ph = t * (9 + charge * 16) + i * 2.1;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        const a1 = ph % TAU;
        const m1x = tipX + Math.cos(a1) * (10 + glowAmt * 8);
        const m1y = tipY + Math.sin(a1) * (8 + glowAmt * 5);
        const a2 = a1 + 1.2 + Math.sin(ph * 1.7) * 0.5;
        const e1x = tipX + Math.cos(a2) * (18 + glowAmt * 16);
        const e1y = tipY + Math.sin(a2) * (12 + glowAmt * 8);
        ctx.lineTo(m1x, m1y);
        ctx.lineTo(e1x, e1y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  function drawAtgm(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const fire = a.muzzle ?? 0;
    const icon = !!a.icon;
    box(ctx, -48, -44, 15, 24, 4, grad(ctx, -48, -44, -33, -20, "#5c6652", "#30382c"));
    line(ctx, -42, -44, -46, -72, "#3a4538", 2.4);
    fillCircle(ctx, -46, -73, 2.8, pulse(t, 4) > 0.4 || icon ? "#ffb347" : "#7a5a2a");
    box(ctx, -46, -50, 25, 25, 7, grad(ctx, -46, -50, -21, -25, "#8f9a70", "#4c5740"));
    box(ctx, -26, -45, 12, 9, 3, "#68735a");
    fillCircle(ctx, -29, -58, 9.5, grad(ctx, -35, -66, -22, -50, "#b9a07a", "#7d6647"));
    fillCircle(ctx, -21, -56, 3, "#e8b98a");
    ctx.beginPath();
    ctx.arc(-29, -59, 10.5, Math.PI, TAU);
    ctx.closePath();
    fs(ctx, grad(ctx, -38, -70, -20, -56, "#657555", "#35412d"));
    fillRR(ctx, -38, -61, 20, 4, 2, "#2b3327");
    fillRR(ctx, -21, -60, 5, 4, 1.5, "#ffb347");
    box(ctx, -44, -27, 22, 15, 5, grad(ctx, -44, -27, -22, -12, "#616d57", "#343d31"));
    box(ctx, -46, -14, 18, 11, 4, "#2a302a");
    ctx.strokeStyle = "#38434a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-22, -34);
    ctx.quadraticCurveTo(-8, -22, 4, -30);
    ctx.stroke();
    for (const [fx, fy] of [
      [-30, 0],
      [32, 0],
      [6, 0]
    ]) {
      line(ctx, 2, -42, fx, fy, OUT, 7);
      line(ctx, 2, -42, fx, fy, "#7d8a90", 3);
      fillRR(ctx, fx - 7, fy - 4, 14, 5, 2, "#1b2228");
    }
    fillCircle(ctx, 2, -43, 12, grad(ctx, -10, -55, 14, -31, "#8d9ba1", "#3c484f"));
    strokeCircle(ctx, 2, -43, 12, OUT, 2);
    ctx.save();
    ctx.translate(2 - rec * 6, -46 + rec * 2);
    ctx.rotate(-0.4);
    poly(ctx, [
      [-48, -8],
      [-29, -11],
      [-29, 11],
      [-48, 8]
    ]);
    fs(ctx, grad(ctx, -48, -10, -29, 10, "#4d5a46", "#232b22"));
    fillRR(ctx, -45, -4, 8, 8, 2, "#1a211b");
    box(ctx, -30, -12, 86, 24, 6, grad(ctx, -30, -12, 56, 12, "#9aa77c", "#4b583b"));
    fillRR(ctx, -10, -12, 9, 24, 1, "#ffb347");
    fillRR(ctx, 32, -12, 7, 24, 1, "#d98a2e");
    fillRR(ctx, -2, -12, 3, 24, 1, "#2b3327");
    for (let i = 0; i < 3; i++) fillRR(ctx, 14 + i * 5, 2, 3, 6, 1, "rgba(20,26,20,0.55)");
    box(ctx, -12, -21, 28, 9, 3, grad(ctx, -12, -21, 16, -12, "#9ba8ae", "#3f4c54"));
    fillRR(ctx, 10, -19, 6, 5, 1.5, pulse(t, 5) > 0.3 || icon ? "#9df6ff" : "#3c7f8f");
    line(ctx, -20, -16, -14, -21, "#2a3338", 2);
    box(ctx, 54, -13, 9, 26, 3, grad(ctx, 54, -13, 63, 13, "#8b979d", "#39454c"));
    line(ctx, 20, -11, 20, 11, "rgba(20,26,20,0.5)", 1.6);
    box(ctx, 62, -5.5, 28, 11, 3, grad(ctx, 62, -6, 90, 6, "#e6ebee", "#8d9aa2"));
    fillRR(ctx, 75, -5.5, 6, 11, 1, "#ff8a3c");
    poly(ctx, [
      [88, -5.5],
      [98, 0],
      [88, 5.5]
    ]);
    fs(ctx, grad(ctx, 88, -5, 98, 5, "#ffcf5c", "#ff6a3a"));
    fillCircle(ctx, 95, 0, 2.2, icon || fire > 0 ? "#fff3c4" : "#ffb347");
    poly(ctx, [
      [64, -5.5],
      [58, -12],
      [68, -9]
    ]);
    fs(ctx, "#5e6a70", OUT, 1.5);
    poly(ctx, [
      [64, 5.5],
      [58, 12],
      [68, 9]
    ]);
    fs(ctx, "#5e6a70", OUT, 1.5);
    if (fire > 0.05) {
      muzzleFlash(ctx, 100, 0, 0.62 + fire * 0.5, "#ffb347", "#fff1c4");
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(30, 0, 0, 30, 0, 76);
      g.addColorStop(0, `rgba(255,170,80,${0.35 * fire})`);
      g.addColorStop(1, "rgba(255,170,80,0)");
      fillCircle(ctx, 30, 0, 76, g);
      ctx.restore();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.45 + 0.35 * pulse(t, 3);
    ctx.strokeStyle = "#ffb347";
    ctx.lineWidth = 2;
    const bx = 76;
    const by = -92;
    ctx.beginPath();
    ctx.moveTo(bx - 5, by + 6);
    ctx.lineTo(bx - 5, by);
    ctx.lineTo(bx + 1, by);
    ctx.moveTo(bx + 9, by);
    ctx.lineTo(bx + 15, by);
    ctx.lineTo(bx + 15, by + 6);
    ctx.stroke();
    ctx.restore();
  }
  function miniDrone(ctx, x, y, s2, t, seed, icon) {
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 3.1 + seed * 1.9) * 2.6);
    ctx.scale(s2, s2);
    ctx.rotate(Math.sin(t * 2.3 + seed) * 0.06);
    for (const [ax, ay] of [
      [-17, -10],
      [16, -11]
    ]) {
      line(ctx, 0, 0, ax, ay, OUT, 5);
      line(ctx, 0, 0, ax, ay, "#75858f", 2);
    }
    for (const [rx, ry, rr2] of [
      [-17, -11, 13],
      [16, -12, 12]
    ]) {
      ctx.save();
      ctx.globalAlpha = 0.32 + 0.14 * pulse(t * 6 + seed * 3, 2);
      fillCircle(ctx, rx, ry, rr2, "#b8d4de");
      ctx.restore();
      strokeCircle(ctx, rx, ry, rr2, "rgba(210,236,245,0.55)", 1.4);
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(t * 34 + seed * 2.1);
      line(ctx, -rr2 + 2, 0, rr2 - 2, 0, "rgba(15,22,29,0.6)", 2.2);
      ctx.restore();
      fillCircle(ctx, rx, ry, 2.2, "#26323a");
    }
    box(ctx, -14, -7, 28, 14, 6, grad(ctx, -14, -7, 14, 7, "#9eafb8", "#414f59"));
    fillRR(ctx, -9, -3, 9, 4, 1.5, "#252f37");
    fillCircle(ctx, 9, 8, 4.6, "#1b242b");
    strokeCircle(ctx, 9, 8, 4.6, OUT, 1.5);
    fillCircle(ctx, 10, 8, 2, icon || pulse(t, 6 + seed) > 0.2 ? "#8ce99a" : "#3d7255");
    box(ctx, 13, -4, 7, 8, 2, "#ff8a3c");
    fillCircle(ctx, 19, 0, 2, "#ffe1a6");
    fillCircle(ctx, -14, -5, 2, pulse(t * 3 + seed, 6) > 0.5 ? "#ff5746" : "#6b2a25");
    ctx.restore();
  }
  function drawDrone(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const icon = !!a.icon;
    box(ctx, -54, -42, 14, 24, 4, grad(ctx, -54, -42, -40, -18, "#4f6257", "#28352e"));
    line(ctx, -50, -42, -56, -74, "#3b4a42", 2.2);
    fillCircle(ctx, -56, -75, 2.6, pulse(t, 4) > 0.35 || icon ? "#8ce99a" : "#3f6e58");
    box(ctx, -48, -50, 25, 25, 7, grad(ctx, -48, -50, -23, -25, "#8a9c82", "#4b5b48"));
    box(ctx, -26, -45, 13, 10, 3, "#5d6e5f");
    fillCircle(ctx, -32, -58, 9.5, grad(ctx, -38, -66, -25, -50, "#b9a07a", "#7d6647"));
    fillCircle(ctx, -23, -56, 3, "#e8b98a");
    ctx.beginPath();
    ctx.arc(-32, -59, 10.5, Math.PI, TAU);
    ctx.closePath();
    fs(ctx, grad(ctx, -42, -70, -22, -56, "#5d7263", "#2f4036"));
    fillRR(ctx, -41, -61, 20, 4, 2, "#24312b");
    fillRR(ctx, -29, -59, 9, 4, 2, pulse(t, 3) > 0.2 || icon ? "#8ce99a" : "#4d8f70");
    ctx.save();
    ctx.translate(-20, -49);
    ctx.rotate(-0.18);
    box(ctx, -4, -8, 20, 14, 3, "#27323a");
    fillRR(ctx, -1, -5, 14, 8, 1.5, icon ? "#8ce99a" : pulse(t, 2.4) > 0.3 ? "#62d9a0" : "#2f7a62");
    for (let i = 0; i < 2; i++) fillRR(ctx, 2 + i * 5, -3.5, 3, 2, 0.6, "rgba(8,20,16,0.65)");
    ctx.restore();
    box(ctx, -46, -27, 22, 15, 5, grad(ctx, -46, -27, -24, -12, "#5c6e61", "#314037"));
    box(ctx, -48, -14, 18, 11, 4, "#242d29");
    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.lineDashOffset = -t * 26;
    ctx.strokeStyle = "rgba(140,233,154,0.4)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-54, -72);
    ctx.lineTo(0, -70);
    ctx.moveTo(-54, -72);
    ctx.lineTo(42, -88);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.translate(0, -rec * 2);
    box(ctx, -24, -26, 80, 26, 6, grad(ctx, -24, -26, 56, 0, "#55665a", "#252e28"));
    fillRR(ctx, -24, -8, 80, 6, 2, "#1d2420");
    ctx.save();
    ctx.beginPath();
    ctx.rect(-16, -22, 62, 5);
    ctx.clip();
    ctx.fillStyle = "#8ce99a";
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(-20 + i * 10, -17);
      ctx.lineTo(-16 + i * 10, -22);
      ctx.lineTo(-12 + i * 10, -22);
      ctx.lineTo(-16 + i * 10, -17);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    poly(ctx, [
      [-24, -26],
      [-40, -42],
      [-34, -48],
      [-16, -28]
    ]);
    fs(ctx, grad(ctx, -40, -48, -16, -26, "#6e8174", "#38473d"));
    poly(ctx, [
      [56, -26],
      [70, -40],
      [64, -46],
      [48, -28]
    ]);
    fs(ctx, grad(ctx, 70, -46, 48, -26, "#6e8174", "#38473d"));
    for (let i = 0; i < 2; i++) {
      fillRR(ctx, -10 + i * 34, -31, 22, 5, 2, "#313d36");
      fillRR(ctx, -6 + i * 34, -32, 14, 2.5, 1.2, pulse(t * 2 + i, 3) > 0.25 || icon ? "#8ce99a" : "#3f6e58");
    }
    line(ctx, 50, -26, 58, -58, "#4c5f53", 2.4);
    fillCircle(ctx, 58, -59, 2.8, pulse(t * 3, 5) > 0.3 || icon ? "#8ce99a" : "#3f6e58");
    ctx.restore();
    miniDrone(ctx, 2, -68, 0.78, t, 0.3, icon);
    miniDrone(ctx, 42, -86, 0.92, t, 1.7, icon);
  }
  function drawEw(ctx, a, t) {
    const icon = !!a.icon;
    for (const wx of [-38, -14, 12, 36]) {
      fillCircle(ctx, wx, -12, 12, grad(ctx, wx - 8, -24, wx + 8, 0, "#33404b", "#12181e"));
      strokeCircle(ctx, wx, -12, 12, "#070b0f", 2.2);
      strokeCircle(ctx, wx, -12, 7, "#5f7788", 2.4);
      fillCircle(ctx, wx, -12, 2.8, "#b5c8d6");
      ctx.save();
      ctx.translate(wx, -12);
      ctx.rotate(t * 2.4);
      line(ctx, -6, 0, 6, 0, "rgba(170,195,210,0.6)", 1.8);
      ctx.restore();
    }
    poly(ctx, [
      [-52, -26],
      [-48, -42],
      [46, -42],
      [58, -32],
      [58, -24],
      [-52, -24]
    ]);
    fs(ctx, grad(ctx, -52, -42, 58, -22, "#5b6d86", "#232c3a"));
    fillRR(ctx, -50, -29, 104, 6, 2, "#181f29");
    poly(ctx, [
      [14, -42],
      [22, -64],
      [46, -62],
      [56, -46],
      [56, -42]
    ]);
    fs(ctx, grad(ctx, 14, -64, 56, -40, "#7086a6", "#2b3649"));
    poly(ctx, [
      [21, -60],
      [40, -59],
      [44, -49],
      [17, -49]
    ]);
    fs(ctx, grad(ctx, 18, -61, 43, -48, "#bff2ff", "#3d8fb2"), OUT, 1.6);
    line(ctx, 30, -60, 32, -49, "rgba(15,23,29,0.55)", 1.6);
    fillRR(ctx, 48, -55, 8, 4, 1.5, "#74a8ff");
    fillRR(ctx, 48, -47, 7, 4, 1.5, icon || pulse(t, 4) > 0.4 ? "#fff1c4" : "#c9b07a");
    box(ctx, -52, -68, 60, 28, 5, grad(ctx, -52, -68, 8, -40, "#4f617a", "#232d3d"));
    for (let i = 0; i < 4; i++) fillRR(ctx, -47 + i * 13, -64, 8, 6, 2, "#1a2432");
    const coreGlow = 0.55 + 0.45 * pulse(t * 2.6, 1.4);
    fillRR(ctx, -46, -52, 46, 5, 2.5, "#1a2740");
    fillRR(ctx, -44, -51, 42 * coreGlow, 3, 1.5, "#74a8ff");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(-22, -50, 0, -22, -50, 30);
    g.addColorStop(0, `rgba(116,168,255,${0.32 * coreGlow})`);
    g.addColorStop(1, "rgba(116,168,255,0)");
    fillCircle(ctx, -22, -50, 30, g);
    ctx.restore();
    box(ctx, -10, -42, 20, 14, 3, grad(ctx, -10, -42, 10, -28, "#6d8199", "#313e52"));
    for (let i = 0; i < 3; i++) line(ctx, -6 + i * 6, -41, -6 + i * 6, -30, "rgba(15,23,29,0.6)", 1.6);
    line(ctx, -26, -68, -30, -90, OUT, 5);
    line(ctx, -26, -68, -30, -90, "#8ea4bf", 2.2);
    line(ctx, -28, -78, -18, -76, "#6e86a3", 1.8);
    line(ctx, -29, -84, -40, -80, "#6e86a3", 1.8);
    ctx.save();
    ctx.translate(-44, -84);
    ctx.rotate(-0.28 + Math.sin(t * 1.2) * 0.12);
    ctx.scale(1, 0.42);
    fillCircle(ctx, 0, 0, 15, grad(ctx, -15, -15, 15, 15, "#b6d2ec", "#41607e"));
    strokeCircle(ctx, 0, 0, 15, OUT, 2.6);
    ctx.restore();
    line(ctx, -44, -84, -34, -80, OUT, 3.4);
    fillCircle(ctx, -44, -84, 3.2, icon || pulse(t, 5) > 0.2 ? "#cfe8ff" : "#5f86ab");
    line(ctx, -48, -68, -54, -92, "#3a4a5e", 2);
    fillCircle(ctx, -54, -92, 2.2, pulse(t, 6) > 0.5 ? "#74a8ff" : "#3d5f86");
    const cyc = t * 0.9 % 1;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 2.4;
    for (let k = 0; k < 2; k++) {
      const kk = (cyc + k * 0.5) % 1;
      const r = 20 + kk * 34;
      const alpha = (1 - kk) * 0.7;
      ctx.strokeStyle = `rgba(126,182,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(-44, -84, r, -0.95, 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-44, -84, r, Math.PI - 0.15, Math.PI + 0.95);
      ctx.stroke();
    }
    ctx.restore();
    line(ctx, -18, -68, -16, -76, OUT, 4);
    line(ctx, -18, -68, -16, -76, "#8ea4bf", 2);
    fillRR(ctx, -50, -36, 24, 4, 1.5, "#74a8ff");
    for (let i = 0; i < 3; i++) fillRR(ctx, -47 + i * 7, -36, 3, 4, 1, "rgba(13,22,33,0.5)");
    if (icon || pulse(t * 1.3, 1.2) > 0.55) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      strokeCircle(ctx, -4, -44, 48 + pulse(t * 1.3, 1.2) * 6, "rgba(116,168,255,0.45)", 1.4);
      ctx.restore();
    }
  }
  function drawTank(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const fire = a.muzzle ?? 0;
    const icon = !!a.icon;
    fillRR(ctx, -60, -31, 118, 31, 14, grad(ctx, -60, -31, 58, 0, "#2a3329", "#111711"));
    strokeRR(ctx, -60, -31, 118, 31, 14, OUT, 2.2);
    for (let i = 0; i < 6; i++) {
      const wx = -44 + i * 17;
      fillCircle(ctx, wx, -13, 10, "#161d17");
      strokeCircle(ctx, wx, -13, 10, "#38443a", 2);
      fillCircle(ctx, wx, -13, 4.2, "#75856e");
      strokeCircle(ctx, wx, -13, 4.2, "#151b15", 1.6);
    }
    fillRR(ctx, -57, -6, 112, 5, 2, "#0d120e");
    for (let i = 0; i < 14; i++) fillRR(ctx, -54 + i * 8, -3, 4, 3, 1, "#4a5748");
    poly(ctx, [
      [-58, -40],
      [56, -40],
      [60, -33],
      [54, -30],
      [-56, -30],
      [-60, -33]
    ]);
    fs(ctx, grad(ctx, -58, -40, 60, -30, "#a3b085", "#556247"));
    for (let i = 0; i < 7; i++) line(ctx, -50 + i * 16, -39, -50 + i * 16, -31, "rgba(18,25,18,0.55)", 1.8);
    fillRR(ctx, -48, -39, 22, 7, 2, "#2d3a27");
    fillRR(ctx, -46, -37, 6, 3, 1, "#c5d18a");
    fillRR(ctx, -38, -37, 4, 3, 1, "#ff8a3c");
    fillRR(ctx, -32, -37, 4, 3, 1, "#c5d18a");
    poly(ctx, [
      [-56, -38],
      [-46, -58],
      [20, -60],
      [34, -58],
      [54, -48],
      [62, -42],
      [60, -36],
      [-56, -36]
    ]);
    fs(ctx, grad(ctx, -56, -60, 62, -34, "#a9b88a", "#526044"));
    poly(ctx, [
      [-44, -57],
      [30, -58],
      [18, -50],
      [-40, -50]
    ]);
    fs(ctx, grad(ctx, -44, -58, 30, -50, "#c2cf9d", "#7b8b63"), OUT, 1.6);
    for (let i = 0; i < 4; i++) {
      box(ctx, -40 + i * 14, -56, 12, 7, 1.5, grad(ctx, -40 + i * 14, -56, -28 + i * 14, -49, "#87976f", "#46533c"), OUT, 1.4);
    }
    poly(ctx, [
      [34, -58],
      [54, -48],
      [62, -42],
      [42, -42]
    ]);
    fs(ctx, grad(ctx, 34, -58, 62, -40, "#889a72", "#3b4834"), OUT, 1.8);
    fillRR(ctx, 50, -46, 7, 4, 1.5, icon || pulse(t, 4) > 0.4 ? "#fff1c4" : "#c7b07c");
    box(ctx, -61, -52, 12, 12, 3, grad(ctx, -61, -52, -49, -40, "#6d7c60", "#364232"));
    line(ctx, -57, -52, -57, -42, "rgba(15,22,16,0.5)", 1.6);
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(34 + i * 7, -61);
      ctx.rotate(-0.5);
      box(ctx, -3, -5, 6, 11, 2, "#3b4738", OUT, 1.4);
      ctx.restore();
    }
    poly(ctx, [
      [-28, -58],
      [-22, -76],
      [12, -80],
      [28, -74],
      [38, -64],
      [32, -58]
    ]);
    fs(ctx, grad(ctx, -28, -80, 38, -56, "#b3c291", "#4f5d42"));
    poly(ctx, [
      [14, -79],
      [34, -72],
      [42, -64],
      [24, -62]
    ]);
    fs(ctx, grad(ctx, 14, -79, 42, -62, "#96a87f", "#49573d"), OUT, 1.8);
    for (let i = 0; i < 3; i++) {
      box(ctx, -16 + i * 11, -75, 9, 6, 1.4, grad(ctx, -16 + i * 11, -75, -7 + i * 11, -69, "#8fa078", "#47543e"), OUT, 1.3);
    }
    fillRR(ctx, -24, -66, 15, 8, 2, "#2c3827");
    fillRR(ctx, -21, -64, 6, 4, 1, "#c5d18a");
    fillRR(ctx, -13, -64, 3, 4, 1, "#ff8a3c");
    box(ctx, -8, -90, 21, 12, 4, grad(ctx, -8, -90, 13, -78, "#96a67f", "#46533c"));
    fillRR(ctx, -4, -86, 11, 4, 1.5, "#22301f");
    fillCircle(ctx, 3, -82, 3, icon || pulse(t, 3) > 0.35 ? "#ffb347" : "#7c5e2c");
    line(ctx, 8, -86, 34, -86, OUT, 4);
    line(ctx, 8, -86, 34, -86, "#8a979c", 1.8);
    box(ctx, 32, -90, 4, 8, 1.4, "#2a3236", OUT, 1.5);
    line(ctx, -20, -76, -28, -95, "#303d2e", 2);
    fillCircle(ctx, -28, -95, 2, "#c5d18a");
    ctx.save();
    ctx.translate(-rec * 9, 0);
    box(ctx, 24, -72, 18, 16, 4, grad(ctx, 24, -72, 42, -56, "#8a9a74", "#3a4734"));
    fillRR(ctx, 28, -69, 5, 10, 1.5, "#2a3628");
    box(ctx, 42, -68, 54, 8, 2.4, grad(ctx, 42, -68, 96, -60, "#c2cbd0", "#56636b"));
    box(ctx, 58, -71, 18, 14, 4, grad(ctx, 58, -71, 76, -57, "#aab5bc", "#4a575f"), OUT, 1.8);
    box(ctx, 92, -72, 12, 16, 2.5, grad(ctx, 92, -72, 104, -56, "#aeb9c0", "#3f4c54"), OUT, 1.8);
    fillRR(ctx, 94, -66, 4, 4, 1, "#141b20");
    fillRR(ctx, 98, -66, 4, 4, 1, "#141b20");
    if (fire > 0.05) {
      muzzleFlash(ctx, 105, -64, 1.05 + fire * 0.7, "#ffb347", "#fff3cb");
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(100, -64, 0, 100, -64, 58);
      g.addColorStop(0, `rgba(255,190,96,${0.4 * fire})`);
      g.addColorStop(1, "rgba(255,150,60,0)");
      fillCircle(ctx, 100, -64, 58, g);
      ctx.restore();
    }
    ctx.restore();
    fillRR(ctx, 41, -59, 22, 4, 2, "rgba(255,220,150,0.35)");
  }
  function drawArtillery(ctx, a, t) {
    const rec = a.recoil ?? 0;
    const fire = a.muzzle ?? 0;
    const icon = !!a.icon;
    poly(ctx, [
      [-68, 0],
      [-56, -4],
      [-48, -32],
      [-56, -34],
      [-62, -12]
    ]);
    fs(ctx, grad(ctx, -68, 0, -48, -34, "#8e9a80", "#3d4836"));
    line(ctx, -58, -28, -50, -8, "#cdd6b4", 2.2);
    for (const wx of [-34, -10, 14]) {
      fillCircle(ctx, wx, -11, 12, grad(ctx, wx - 9, -23, wx + 9, 1, "#3c463c", "#131a14"));
      strokeCircle(ctx, wx, -11, 12, "#070b08", 2.2);
      strokeCircle(ctx, wx, -11, 6.8, "#7f9076", 2.4);
      fillCircle(ctx, wx, -11, 2.6, "#d5ddc0");
      ctx.save();
      ctx.translate(wx, -11);
      ctx.rotate(t * 2.2 + wx * 0.1);
      line(ctx, -5.5, 0, 5.5, 0, "rgba(200,212,180,0.5)", 1.6);
      ctx.restore();
    }
    poly(ctx, [
      [-54, -26],
      [-48, -40],
      [28, -40],
      [40, -32],
      [40, -24],
      [-54, -24]
    ]);
    fs(ctx, grad(ctx, -54, -40, 40, -22, "#9fa985", "#4a5540"));
    fillRR(ctx, -52, -28, 90, 5, 2, "#1d241d");
    poly(ctx, [
      [22, -40],
      [32, -62],
      [54, -58],
      [64, -44],
      [62, -38],
      [22, -38]
    ]);
    fs(ctx, grad(ctx, 22, -62, 64, -36, "#b0bb93", "#566248"));
    poly(ctx, [
      [32, -59],
      [49, -56],
      [53, -47],
      [28, -47]
    ]);
    fs(ctx, grad(ctx, 30, -60, 50, -46, "#c8f2ff", "#3f8ba5"), OUT, 1.6);
    line(ctx, 41, -58, 42, -47, "rgba(15,22,18,0.5)", 1.6);
    fillRR(ctx, 56, -46, 7, 4, 1.5, icon || pulse(t, 4) > 0.35 ? "#fff1c4" : "#c6b27c");
    fillRR(ctx, 24, -44, 12, 4, 1.5, "#ff9c5a");
    box(ctx, -50, -52, 28, 18, 3, grad(ctx, -50, -52, -22, -34, "#7d8a70", "#394433"));
    for (let i = 0; i < 3; i++) {
      const sx = -45 + i * 8;
      box(ctx, sx, -62, 4.5, 11, 1.6, grad(ctx, sx, -62, sx + 4.5, -52, "#f0c986", "#a06a33"), OUT, 1.4);
      fillCircle(ctx, sx + 2.2, -62, 2.6, "#ff9c5a");
    }
    box(ctx, -10, -58, 6, 18, 2, grad(ctx, -10, -58, -4, -40, "#586168", "#232a2f"));
    fillCircle(ctx, -7, -58, 3, "#1b2226");
    fillCircle(ctx, 2, -46, 13, grad(ctx, -10, -58, 14, -34, "#8b988a", "#3b463a"));
    strokeCircle(ctx, 2, -46, 13, OUT, 2);
    box(ctx, 34, -70, 12, 9, 2.5, grad(ctx, 34, -70, 46, -61, "#8b9986", "#3c493b"));
    fillRR(ctx, 42, -68, 4, 4, 1.2, icon || pulse(t, 3) > 0.3 ? "#bff2ff" : "#3f7f92");
    for (const jx of [-40, 20]) {
      line(ctx, jx, -28, jx, -5, OUT, 5);
      line(ctx, jx, -28, jx, -5, "#7f8c7d", 2.2);
      fillRR(ctx, jx - 7, -6, 14, 5, 2, "#1a211c");
    }
    ctx.save();
    ctx.translate(0 - rec * 8, -56 + rec * 2);
    ctx.rotate(-0.22);
    box(ctx, -26, -11, 24, 22, 4, grad(ctx, -26, -11, -2, 11, "#8e9a89", "#39443a"));
    fillRR(ctx, -22, -7, 7, 14, 2, "#2a342c");
    fillRR(ctx, -14, -9, 4, 18, 1.5, "#c9d2bb");
    for (const cy of [-13, 8]) {
      box(ctx, -4, cy, 48, 7, 3, grad(ctx, -4, cy, 44, cy + 7, "#b3bdb6", "#4c5858"), OUT, 1.6);
      fillRR(ctx, 10, cy + 1.5, 10, 4, 1.5, "#6f7d80");
    }
    box(ctx, -2, -6, 98, 12, 3.5, grad(ctx, -2, -6, 96, 6, "#c9d2cc", "#5d6a6c"));
    line(ctx, 32, -6, 32, 6, "rgba(20,25,25,0.45)", 1.6);
    line(ctx, 66, -6, 66, 6, "rgba(20,25,25,0.45)", 1.6);
    box(ctx, 96, -10, 16, 20, 3, grad(ctx, 96, -10, 112, 10, "#9da8a4", "#3f4b4c"), OUT, 2);
    fillRR(ctx, 100, -5, 4, 10, 1.5, "#12191a");
    fillRR(ctx, 106, -5, 4, 10, 1.5, "#12191a");
    if (fire > 0.05) {
      muzzleFlash(ctx, 112, 0, 1.15 + fire * 0.8, "#ff9c5a", "#fff0c2");
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(108, 0, 0, 108, 0, 64);
      g.addColorStop(0, `rgba(255,170,92,${0.42 * fire})`);
      g.addColorStop(1, "rgba(255,120,50,0)");
      fillCircle(ctx, 108, 0, 64, g);
      ctx.restore();
    }
    ctx.restore();
    if (icon || pulse(t, 1.4) > 0.6) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = "#ffb27a";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(78, -80);
      ctx.quadraticCurveTo(86, -88, 96, -84);
      ctx.moveTo(86, -76);
      ctx.quadraticCurveTo(92, -81, 100, -78);
      ctx.stroke();
      ctx.restore();
    }
  }
  function drawUnitSprite(ctx, type, a, t, phase = 0) {
    drawCachedSprite(ctx, unitSpriteKey(type, a, t, phase), unitBounds(type), (c) => paintUnitSprite(c, type, a, t));
  }
  function unitSpriteKey(type, a, t, phase) {
    const armed = a.armed ?? true;
    const rec = a.recoil ?? 0;
    const muz = a.muzzle ?? 0;
    const chg = a.charge ?? 0;
    const prod = a.produce ?? 0;
    const alt = a.gunAlt ?? 0;
    const armP = a.armP ?? 1;
    const hp = a.hpFrac ?? 1;
    const active = rec > 0.01 || muz > 0.01 || !!a.flame || chg > 0.01 || prod > 0.01 || alt > 0.01 || !armed || armP < 0.995;
    const step = active ? 1 / 30 : 1 / 20;
    const bucket = Math.floor((t + phase % 4 / 4 * step) / step);
    const q = (v, s2) => Math.round(v / s2);
    return `${type}|${bucket}|${q(rec, 0.05)}|${q(muz, 0.05)}|${q(chg, 0.06)}|${a.flame ? 1 : 0}|${q(prod, 0.05)}|${q(alt, 0.03)}|${armed ? 1 : 0}|${q(armP, 0.02)}|${q(hp, 0.02)}|${a.icon ? 1 : 0}`;
  }
  var UNIT_BOUNDS = {
    supply: [-43, -91, 64, 3],
    rifle: [-26, -83, 78, 3],
    gunner: [-39, -83, 100, 2],
    shield: [-29, -97, 43, 3],
    cryo: [-38, -85, 79, 3],
    mine: [-23, -59, 51, 11],
    flamer: [-37, -83, 79, 3],
    mortar: [-47, -80, 54, 6],
    sniper: [-41, -82, 128, 3],
    railgun: [-47, -80, 114, 5],
    atgm: [-53, -124, 123, 13],
    drone: [-59, -112, 71, 1],
    ew: [-96, -127, 59, 11],
    tank: [-62, -117, 150, 2],
    artillery: [-69, -136, 162, 2]
  };
  function unitBounds(type) {
    const b = UNIT_BOUNDS[type];
    const pad = 18;
    return { x: b[0] - pad, y: b[1] - pad, w: b[2] - b[0] + pad * 2, h: b[3] - b[1] + pad * 2 };
  }
  function paintUnitSprite(ctx, type, a, t) {
    const armed = a.armed ?? true;
    const art = { ...a, armed };
    switch (type) {
      case "supply":
        drawSupply(ctx, art, t);
        break;
      case "rifle":
        drawRifle(ctx, art, t);
        break;
      case "gunner":
        drawGunner(ctx, art, t);
        break;
      case "shield":
        drawShield(ctx, art, t);
        break;
      case "cryo":
        drawCryo(ctx, art, t);
        break;
      case "mine":
        drawMine(ctx, art, t);
        break;
      case "flamer":
        drawFlamer(ctx, art, t);
        break;
      case "mortar":
        drawMortar(ctx, art, t);
        break;
      case "sniper":
        drawSniper(ctx, art, t);
        break;
      case "railgun":
        drawRailgun(ctx, art, t);
        break;
      case "atgm":
        drawAtgm(ctx, art, t);
        break;
      case "drone":
        drawDrone(ctx, art, t);
        break;
      case "ew":
        drawEw(ctx, art, t);
        break;
      case "tank":
        drawTank(ctx, art, t);
        break;
      case "artillery":
        drawArtillery(ctx, art, t);
        break;
    }
  }
  function drawUnitIcon(ctx, type, cx, cy, size, t = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    const sc = size / 112;
    ctx.translate(cx - size * 0.045, cy + size * 0.3);
    ctx.scale(sc, sc);
    const state = { icon: true, charge: 0.62, armed: true, armP: 1, muzzle: 0 };
    drawUnitSprite(ctx, type, state, t);
    ctx.restore();
  }
  function drawUnit(ctx, u, eng, t) {
    const gx = u.x;
    const gy = u.y;
    const appear = clamp2(u.age / 0.38, 0, 1);
    const drop = (1 - easeOutCubic(appear)) * -46;
    const sc = 0.82 + 0.18 * easeOutCubic(appear);
    ctx.save();
    ctx.translate(gx, gy + drop);
    ctx.save();
    ctx.globalAlpha = appear;
    shadowBlob(ctx, u.type === "shield" || u.type === "tank" ? 42 : u.type === "railgun" || u.type === "artillery" ? 38 : 34, 8, 0, 0.34);
    ctx.restore();
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, appear * 1.6);
    const art = {
      recoil: u.recoil,
      muzzle: u.muzzleT > 0 ? clamp2(u.muzzleT / 0.08, 0.35, 1.2) : 0,
      charge: u.type === "railgun" ? u.charging ? 1 - clamp2(u.chargeT / RAILGUN.chargeTime, 0, 1) : 0 : 0,
      flame: u.flameT > 0,
      produce: u.produceT > 0 ? clamp2(u.produceT / 0.85, 0, 1) : 0,
      gunAlt: u.gunAlt,
      armed: u.armed,
      armP: 1 - clamp2(u.armT / MINE.armTime, 0, 1),
      hpFrac: u.hp / u.maxHp
    };
    ctx.save();
    drawUnitSprite(ctx, u.type, art, t, u.uid);
    ctx.restore();
    if (u.hitT > 0) {
      const k = clamp2(u.hitT / 0.16, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(0, -42, 4, 0, -42, 50);
      g.addColorStop(0, `rgba(255,250,236,${0.5 * k})`);
      g.addColorStop(0.55, `rgba(255,214,150,${0.22 * k})`);
      g.addColorStop(1, "rgba(255,180,100,0)");
      fillCircle(ctx, 0, -42, 50, g);
      ctx.restore();
    }
    if (u.healT > 0) {
      const k = clamp2(u.healT / 0.7, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const hg = ctx.createRadialGradient(0, -40, 0, 0, -40, 54);
      hg.addColorStop(0, `rgba(140,255,170,${0.28 * k})`);
      hg.addColorStop(1, "rgba(140,255,170,0)");
      fillCircle(ctx, 0, -40, 54, hg);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = k;
      ctx.strokeStyle = "#b9ffd0";
      ctx.lineWidth = 3;
      for (let i = 0; i < 2; i++) {
        const px = -14 + i * 26;
        const py = -62 - (1 - k) * 26 + i * 6;
        ctx.beginPath();
        ctx.moveTo(px - 5, py);
        ctx.lineTo(px + 5, py);
        ctx.moveTo(px, py - 5);
        ctx.lineTo(px, py + 5);
        ctx.stroke();
      }
      ctx.restore();
    }
    const frac = clamp2(u.hp / u.maxHp, 0, 1);
    if (frac < 0.999) {
      const bw = u.type === "tank" ? 62 : u.type === "shield" || u.type === "artillery" || u.type === "railgun" ? 52 : 44;
      const bx = -bw / 2;
      const by = -94;
      fillRR(ctx, bx - 1.5, by - 1.5, bw + 3, 7, 3, "rgba(6,10,14,0.85)");
      fillRR(ctx, bx, by, bw * frac, 4, 2, frac > 0.5 ? "#7fe08a" : frac > 0.25 ? "#ffc04a" : "#ff5a4a");
    }
    ctx.restore();
    void eng;
    void centerY;
  }

  // src/render/enemies.ts
  var OUT2 = "#0c1117";
  var OL2 = 2.2;
  function fs2(ctx, fill, stroke = OUT2, lw = OL2) {
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }
  function box2(ctx, x, y, w, h, r, fill, stroke = OUT2, lw = OL2) {
    rr(ctx, x, y, w, h, r);
    fs2(ctx, fill, stroke, lw);
  }
  function grad2(ctx, x0, y0, x1, y1, a, b) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  }
  var ENEMY_HEIGHT = {
    militia: 84,
    shield: 94,
    rider: 88,
    bomber: 94,
    rpg: 92,
    juggernaut: 110,
    elite: 98,
    boss: 166
  };
  function shadowBlob2(ctx, rx, ry, alpha = 0.38) {
    ctx.save();
    const g = ctx.createRadialGradient(0, 2, 2, 0, 2, rx);
    g.addColorStop(0, `rgba(0,0,0,${alpha})`);
    g.addColorStop(0.7, `rgba(0,0,0,${alpha * 0.6})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.scale(1, ry / rx);
    fillCircle(ctx, 0, 2, rx, g);
    ctx.restore();
  }
  function drawMilitia(ctx, a) {
    const t = a.t;
    const bob = Math.sin(t * 7 + 0.4) * 1.4;
    const lunge = a.attacking ? Math.sin(t * 15) * 3 : 0;
    ctx.save();
    ctx.translate(lunge - 0, bob * 0.6);
    const legSwing = Math.sin(t * 7 + 0.4);
    ctx.save();
    ctx.translate(-8, -2);
    ctx.rotate(legSwing * 0.12);
    box2(ctx, -5, -28, 11, 26, 4, grad2(ctx, -5, -28, 6, -2, "#5c5348", "#2b2620"));
    box2(ctx, -9, -5, 15, 8, 3, "#17191c");
    ctx.restore();
    ctx.save();
    ctx.translate(8, -2);
    ctx.rotate(-legSwing * 0.12);
    box2(ctx, -5, -28, 11, 26, 4, grad2(ctx, -5, -28, 6, -2, "#665c50", "#2b2620"));
    box2(ctx, -7, -5, 16, 8, 3, "#17191c");
    ctx.restore();
    poly(ctx, [
      [-18, -56],
      [16, -58],
      [20, -28],
      [-16, -26]
    ]);
    fs2(ctx, grad2(ctx, -18, -58, 20, -26, "#8a6a4a", "#3e2e20"));
    box2(ctx, -12, -50, 22, 14, 3, "#4e4533", OUT2, 1.8);
    fillRR(ctx, -9, -47, 5, 8, 1.5, "#c04a32");
    fillRR(ctx, 0, -47, 5, 8, 1.5, "#c04a32");
    ctx.save();
    ctx.translate(-2, -50);
    ctx.rotate(a.attacking ? -0.35 + Math.sin(t * 15) * 0.25 : -0.15);
    box2(ctx, -30, -4, 32, 10, 5, grad2(ctx, -30, -6, 2, 6, "#9b7a57", "#493726"));
    box2(ctx, -20, -4, 9, 10, 2, "#d64a3a", OUT2, 1.6);
    fillCircle(ctx, -31, 0, 5.4, "#c79870");
    strokeCircle(ctx, -31, 0, 5.4, OUT2, 1.7);
    box2(ctx, -46, -1, 36, 5, 2, "#3a3f45");
    box2(ctx, -42, 3, 9, 9, 2, "#5d4b33", OUT2, 1.5);
    box2(ctx, -50, -3, 5, 9, 1.5, "#20262c", OUT2, 1.4);
    ctx.restore();
    box2(ctx, 14, -52, 12, 22, 4, "#4d4a3c", OUT2, 1.9);
    fillCircle(ctx, -4, -66, 11.5, "#c79870");
    strokeCircle(ctx, -4, -66, 11.5, OUT2, OL2);
    poly(ctx, [
      [-15, -65],
      [6, -64],
      [4, -56],
      [-12, -56]
    ]);
    fs2(ctx, grad2(ctx, -15, -66, 5, -55, "#b54a38", "#6e2a20"), OUT2, 1.6);
    poly(ctx, [
      [6, -62],
      [22, -56 + Math.sin(t * 8) * 3],
      [18, -49 + Math.sin(t * 8) * 3],
      [4, -55]
    ]);
    fs2(ctx, "#b54a38", OUT2, 1.5);
    box2(ctx, -15, -71, 12, 5.5, 2.4, "#ffb23e", OUT2, 1.4);
    line(ctx, -12, -68.5, -7, -68.5, "rgba(255,255,255,0.7)", 1.3);
    ctx.beginPath();
    ctx.arc(-4, -72, 12.5, Math.PI * 0.98, Math.PI * 2.04);
    ctx.lineTo(9, -71);
    ctx.quadraticCurveTo(-4, -75, -17, -70);
    ctx.closePath();
    fs2(ctx, grad2(ctx, -16, -85, 9, -71, "#51483d", "#262019"));
    ctx.restore();
  }
  function drawRiotGuard(ctx, a) {
    const t = a.t;
    const hp = a.hpFrac ?? 1;
    const bob = Math.sin(t * 4.6 + 0.8) * 1.2;
    const lunge = a.attacking ? Math.sin(t * 12) * 2.5 : 0;
    ctx.save();
    ctx.translate(lunge, bob * 0.5);
    box2(ctx, -16, -34, 16, 32, 5, grad2(ctx, -16, -34, 0, -2, "#3a4150", "#161a22"));
    box2(ctx, 4, -34, 17, 32, 5, grad2(ctx, 4, -34, 21, -2, "#434b5c", "#181c24"));
    box2(ctx, -19, -7, 21, 9, 3, "#0f1218");
    box2(ctx, 3, -7, 23, 9, 3, "#0f1218");
    box2(ctx, -20, -68, 38, 38, 10, grad2(ctx, -20, -68, 18, -30, "#4a3540", "#1e1820"));
    box2(ctx, -14, -60, 20, 14, 4, "#6b2f35", OUT2, 1.8);
    line(ctx, -10, -54, 2, -54, "#e0433a", 2.4);
    box2(ctx, 6, -72, 22, 18, 7, grad2(ctx, 6, -74, 28, -54, "#5a5f6e", "#262a35"));
    box2(ctx, 10, -67, 10, 4, 1.5, "#e0433a", OUT2, 1.2);
    box2(ctx, 16, -58, 14, 24, 4, "#2b303a", OUT2, 1.9);
    line(ctx, 28, -58, 30, -76, "#8b96a4", 2);
    fillCircle(ctx, 30, -78, 2.6, pulse(t, 4) > 0.5 ? "#ff5a4a" : "#6e2f2a");
    fillCircle(ctx, -8, -78, 12.5, "#b8a38c");
    strokeCircle(ctx, -8, -78, 12.5, OUT2, OL2);
    ctx.beginPath();
    ctx.arc(-8, -80, 15.5, Math.PI * 0.96, Math.PI * 2.08);
    ctx.lineTo(8, -78);
    ctx.quadraticCurveTo(-8, -83, -24, -78);
    ctx.closePath();
    fs2(ctx, grad2(ctx, -23, -96, 8, -78, "#3a3f4b", "#171a21"));
    box2(ctx, -24, -83, 16, 6.5, 2.8, "#ff5746", OUT2, 1.5);
    line(ctx, -21, -80, -13, -80, "rgba(255,240,220,0.8)", 1.5);
    ctx.save();
    ctx.translate(-34, -46);
    poly(ctx, [
      [-8, -44],
      [10, -49],
      [24, -40],
      [27, 36],
      [16, 47],
      [-12, 45],
      [-20, 34]
    ]);
    fs2(ctx, grad2(ctx, -22, -50, 28, 48, "#9a2f35", "#3c1218"), OUT2, 2.6);
    poly(ctx, [
      [-5, -37],
      [8, -41],
      [19, -34],
      [21, 31],
      [13, 39],
      [-9, 38],
      [-14, 29]
    ]);
    fs2(ctx, grad2(ctx, -14, -42, 22, 40, "#c9464a", "#5f1c22"), "rgba(15,8,10,0.6)", 1.8);
    ctx.save();
    poly(ctx, [
      [-12, -32],
      [20, -30],
      [21, -22],
      [-13, -24]
    ]);
    ctx.clip();
    ctx.fillStyle = "#ffd23e";
    ctx.fillRect(-16, -34, 40, 14);
    ctx.fillStyle = "#1a1412";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(-14 + i * 9, -20);
      ctx.lineTo(-9 + i * 9, -20);
      ctx.lineTo(-3 + i * 9, -34);
      ctx.lineTo(-8 + i * 9, -34);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = "#ffcf8a";
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(4, 10, 9, 0.3, Math.PI * 1.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(11, 4);
    ctx.lineTo(17, -2);
    ctx.lineTo(11, -5);
    ctx.stroke();
    fillCircle(ctx, 17, -3, 2.4, "#ffcf8a");
    box2(ctx, -11, -30 + 8, 24, 6, 2.6, "#25080c", OUT2, 1.6);
    for (const [rx, ry] of [
      [-8, -20],
      [17, 22],
      [-8, 35],
      [17, -14]
    ]) {
      fillCircle(ctx, rx, ry, 2, "#f0b9a8");
    }
    if (hp < 0.6) {
      ctx.strokeStyle = "rgba(15,8,10,0.8)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-8, 14);
      ctx.lineTo(0, 20);
      ctx.lineTo(-4, 30);
      ctx.lineTo(8, 34);
      ctx.stroke();
      if (hp < 0.32) {
        ctx.beginPath();
        ctx.moveTo(14, 6);
        ctx.lineTo(6, 12);
        ctx.lineTo(12, 20);
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.restore();
  }
  function drawRider(ctx, a) {
    const t = a.t;
    const bob = Math.sin(t * 22) * 1.2;
    ctx.save();
    ctx.translate(0, bob * 0.5);
    for (let i = 0; i < 3; i++) {
      const ph = (t * 2.2 + i * 0.37) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.45;
      fillCircle(ctx, 34 + ph * 26, -10 - ph * 6, 7 + ph * 8, "rgba(205,196,180,0.65)");
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(255,210,150,0.35)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const ph = (t * 3 + i * 0.3) % 1;
      ctx.beginPath();
      ctx.moveTo(44 + ph * 22, -38 + i * 14);
      ctx.lineTo(66 + ph * 22, -38 + i * 14);
      ctx.stroke();
    }
    for (const [wx, r] of [
      [-30, 16],
      [28, 16]
    ]) {
      fillCircle(ctx, wx, -16, r, "#14191f");
      strokeCircle(ctx, wx, -16, r, "#05080b", 2.4);
      strokeCircle(ctx, wx, -16, r - 5, "#4a5560", 2.6);
      ctx.save();
      ctx.translate(wx, -16);
      ctx.rotate(-t * 14);
      ctx.strokeStyle = "#93a0aa";
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-(r - 5), 0);
        ctx.lineTo(r - 5, 0);
        ctx.stroke();
      }
      ctx.restore();
      fillCircle(ctx, wx, -16, 3.4, "#d3dbe0");
    }
    poly(ctx, [
      [-46, -34],
      [-22, -46],
      [10, -40],
      [36, -30],
      [38, -16],
      [-10, -12],
      [-40, -18]
    ]);
    fs2(ctx, grad2(ctx, -46, -46, 36, -12, "#d8662e", "#6d2c16"));
    poly(ctx, [
      [-44, -34],
      [-30, -44],
      [-14, -44],
      [-20, -32]
    ]);
    fs2(ctx, grad2(ctx, -44, -44, -14, -32, "#ffb15a", "#b84c20"), OUT2, 1.8);
    fillCircle(ctx, -45, -33, 5.5, "#fff1b8");
    strokeCircle(ctx, -45, -33, 5.5, OUT2, 1.8);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const hg = ctx.createRadialGradient(-50, -33, 0, -50, -33, 28);
    hg.addColorStop(0, "rgba(255,236,170,0.55)");
    hg.addColorStop(1, "rgba(255,236,170,0)");
    fillCircle(ctx, -50, -33, 28, hg);
    ctx.restore();
    box2(ctx, -22, -36, 18, 11, 3, "#f0e2c2", OUT2, 1.6);
    line(ctx, -19, -32, -8, -32, "#3a2a20", 2.4);
    line(ctx, -19, -28, -12, -28, "#3a2a20", 2);
    box2(ctx, 22, -22, 24, 6, 3, grad2(ctx, 22, -22, 46, -16, "#8f9aa4", "#3a434b"), OUT2, 1.7);
    line(ctx, -18, -47, -29, -55, "#303840", 4);
    line(ctx, -29, -55, -36, -53, "#aab4bc", 3);
    ctx.save();
    ctx.rotate(a.attacking ? Math.sin(t * 12) * 0.05 : -0.08 + Math.sin(t * 5) * 0.02);
    poly(ctx, [
      [-6, -42],
      [6, -68],
      [24, -66],
      [22, -40]
    ]);
    fs2(ctx, grad2(ctx, -6, -68, 24, -40, "#4d4a3a", "#211f18"));
    poly(ctx, [
      [0, -60],
      [18, -60],
      [20, -54],
      [-2, -54]
    ]);
    fs2(ctx, "#ff7a3c", "", 0);
    box2(ctx, -26, -60, 32, 9, 4.5, grad2(ctx, -26, -62, 6, -52, "#635842", "#2b2519"));
    fillCircle(ctx, -28, -55, 5.2, "#3a3f46");
    strokeCircle(ctx, -28, -55, 5.2, OUT2, 1.6);
    fillCircle(ctx, 0, -79, 13, "#dce3e8");
    strokeCircle(ctx, 0, -79, 13, OUT2, 2.1);
    poly(ctx, [
      [-12, -82],
      [2, -86],
      [4, -74],
      [-10, -72]
    ]);
    fs2(ctx, grad2(ctx, -12, -86, 4, -72, "#3b444e", "#161c22"));
    box2(ctx, -10, -80, 11, 5.5, 2.4, "#ff9a3c", OUT2, 1.4);
    const fl = Math.sin(t * 11) * 5;
    poly(ctx, [
      [10, -66],
      [36, -72 + fl],
      [30, -62 + fl * 0.7],
      [40, -58 + fl * 0.5],
      [12, -58]
    ]);
    fs2(ctx, grad2(ctx, 10, -70, 38, -58, "#ff6a3a", "#a2341c"), OUT2, 1.7);
    ctx.restore();
    ctx.restore();
  }
  function drawBomber(ctx, a) {
    const t = a.t;
    const fusing = !!a.fusing;
    const shakeX = fusing ? Math.sin(t * 46) * 2.4 : 0;
    const shakeY = fusing ? Math.cos(t * 39) * 1.4 : 0;
    const bob = Math.sin(t * 9) * 1.4;
    ctx.save();
    ctx.translate(shakeX, bob * 0.5 + shakeY);
    box2(ctx, -20, -30, 16, 28, 5, grad2(ctx, -20, -30, -4, -2, "#6a6242", "#2f2b1c"));
    box2(ctx, 4, -30, 17, 28, 5, grad2(ctx, 4, -30, 21, -2, "#756c48", "#332e1d"));
    box2(ctx, -23, -6, 21, 8, 3, "#15171a");
    box2(ctx, 3, -6, 23, 8, 3, "#15171a");
    fillCircle(ctx, 0, -52, 28, "#3d3a2a");
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -52, 28, 0, TAU);
    ctx.clip();
    ctx.fillStyle = grad2(ctx, -26, -80, 24, -24, "#ffd23e", "#a87a16");
    ctx.fillRect(-30, -82, 60, 60);
    ctx.fillStyle = "#191712";
    for (let i = -4; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 13 - 6, -22);
      ctx.lineTo(i * 13 + 2, -22);
      ctx.lineTo(i * 13 + 16, -40);
      ctx.lineTo(i * 13 + 8, -40);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    strokeCircle(ctx, 0, -52, 28, OUT2, OL2 + 0.4);
    box2(ctx, -16, -70, 26, 34, 7, grad2(ctx, -16, -70, 10, -36, "#b5462f", "#541b13"));
    box2(ctx, -16, -60, 26, 5, 1.5, "#ffcf5c", OUT2, 1.4);
    box2(ctx, -16, -48, 26, 5, 1.5, "#ffcf5c", OUT2, 1.4);
    poly(ctx, [
      [-3, -58],
      [4, -46],
      [-10, -46]
    ]);
    fs2(ctx, "#ffe28a", OUT2, 1.4);
    txt(ctx, "!", -3, -48, { size: 10, weight: 900, color: "#2a1c0c", align: "center" });
    const lp = pulse(t, fusing ? 28 : 5);
    fillCircle(ctx, -3, -65, 3.6, fusing ? "#fff3c2" : lp > 0.5 ? "#ff8a3a" : "#6e3a1c");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const lr = fusing ? 24 : 12;
    const lg = ctx.createRadialGradient(-3, -65, 0, -3, -65, lr);
    lg.addColorStop(0, `rgba(255,170,70,${(fusing ? 0.8 : 0.35) * (0.6 + lp * 0.4)})`);
    lg.addColorStop(1, "rgba(255,170,70,0)");
    fillCircle(ctx, -3, -65, lr, lg);
    ctx.restore();
    box2(ctx, 18, -76, 18, 36, 5, "#4c4533", OUT2, 2);
    for (let i = 0; i < 3; i++) {
      box2(ctx, 20 + i * 5.4, -82, 5, 22, 2.5, grad2(ctx, 0, -82, 0, -60, "#e04a38", "#8a271c"), OUT2, 1.5);
      line(ctx, 22.5 + i * 5.4, -84, 24.5 + i * 5.4, -88, "#ffe2a0", 1.8);
    }
    if (fusing) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sx = 30 + Math.sin(t * 30) * 3;
      const sy = -92 + Math.cos(t * 27) * 3;
      const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 16);
      sg.addColorStop(0, "rgba(255,250,220,1)");
      sg.addColorStop(0.4, "rgba(255,170,60,0.85)");
      sg.addColorStop(1, "rgba(255,100,30,0)");
      fillCircle(ctx, sx, sy, 16, sg);
      ctx.restore();
    }
    box2(ctx, -28, -52, 18, 9, 4.5, grad2(ctx, -28, -54, -10, -44, "#c19a2c", "#66500f"));
    fillCircle(ctx, -25, -48, 5.4, "#c79870");
    strokeCircle(ctx, -25, -48, 5.4, OUT2, 1.6);
    fillCircle(ctx, 2, -82, 12, "#c79870");
    strokeCircle(ctx, 2, -82, 12, OUT2, 2);
    poly(ctx, [
      [-10, -86],
      [-4, -94],
      [10, -92],
      [11, -78],
      [-8, -75]
    ]);
    fs2(ctx, grad2(ctx, -10, -94, 11, -75, "#6f6a52", "#2a2820"));
    box2(ctx, -9, -87, 13, 5.5, 2.4, fusing ? "#fff2b8" : "#ffb23e", OUT2, 1.4);
    line(ctx, 11, -92, 16, -102, "#8f9aa4", 2);
    fillCircle(ctx, 16, -103, 2.4, pulse(t, fusing ? 20 : 5) > 0.5 ? "#ff5746" : "#5b2b26");
    ctx.restore();
  }
  function drawRocketTrooper(ctx, a) {
    const t = a.t;
    const shot = a.shotAnim ?? 0;
    const bob = Math.sin(t * 5 + 1.2) * 1;
    ctx.save();
    ctx.translate(0, bob * 0.5);
    box2(ctx, -20, -30, 16, 28, 5, grad2(ctx, -20, -30, -4, -2, "#7a5636", "#382618"));
    box2(ctx, 6, -32, 16, 30, 5, grad2(ctx, 6, -32, 22, -2, "#8a6240", "#3d2a1a"));
    box2(ctx, -22, -6, 20, 8, 3, "#16191d");
    box2(ctx, 5, -8, 22, 9, 3, "#16191d");
    box2(ctx, -20, -64, 34, 36, 9, grad2(ctx, -20, -64, 14, -28, "#b06a34", "#573018"));
    box2(ctx, -15, -57, 20, 12, 4, "#7c4722", OUT2, 1.8);
    line(ctx, -11, -51, 0, -51, "#ffb23e", 2.2);
    for (let i = 0; i < 3; i++) {
      const rx = 14 + i * 6;
      const ry = -74 - i % 2 * 3;
      box2(ctx, rx, ry, 5.5, 20, 2.5, grad2(ctx, 0, ry, 0, ry + 20, "#5e6a53", "#2a3024"), OUT2, 1.4);
      fillCircle(ctx, rx + 2.7, ry - 1, 3.4, i % 2 === 0 ? "#e0b052" : "#d8662e");
      strokeCircle(ctx, rx + 2.7, ry - 1, 3.4, OUT2, 1.3);
    }
    box2(ctx, 12, -56, 12, 24, 4, "#54402c", OUT2, 1.9);
    fillCircle(ctx, -4, -74, 11.5, "#c79870");
    strokeCircle(ctx, -4, -74, 11.5, OUT2, OL2);
    ctx.beginPath();
    ctx.arc(-4, -77, 14, Math.PI * 0.96, Math.PI * 2.06);
    ctx.lineTo(11, -76);
    ctx.quadraticCurveTo(-4, -80, -19, -75);
    ctx.closePath();
    fs2(ctx, grad2(ctx, -18, -91, 11, -76, "#7a5a36", "#342414"));
    box2(ctx, -16, -80, 13, 5.5, 2.4, "#ff8a3a", OUT2, 1.4);
    ctx.save();
    ctx.translate(shot * 6, 0);
    ctx.save();
    ctx.translate(-2, -62);
    ctx.rotate(-0.06);
    box2(ctx, -44, -8, 76, 15, 6, grad2(ctx, -44, -10, 32, 6, "#7c8a6a", "#2e3a2a"));
    box2(ctx, -50, -10, 9, 19, 4, grad2(ctx, -50, -10, -41, 9, "#a7b38e", "#46503c"));
    box2(ctx, 26, -9, 11, 17, 4, "#3a4232", OUT2, 1.9);
    poly(ctx, [
      [-48, -6],
      [-62, -11],
      [-74, 0],
      [-62, 11],
      [-48, 6]
    ]);
    fs2(ctx, grad2(ctx, -74, -11, -48, 11, "#e86a3a", "#9a341c"), OUT2, 2.1);
    line(ctx, -64, -4, -56, -6, "rgba(255,255,255,0.4)", 2);
    fillRR(ctx, -32, -8, 7, 15, 2, "#ffcf5c");
    ctx.restore();
    box2(ctx, -22, -52, 8, 12, 3, "#4b3f2c", OUT2, 1.7);
    fillCircle(ctx, -18, -48, 5.2, "#c79870");
    strokeCircle(ctx, -18, -48, 5.2, OUT2, 1.6);
    fillCircle(ctx, 4, -54, 5.2, "#c79870");
    strokeCircle(ctx, 4, -54, 5.2, OUT2, 1.6);
    ctx.restore();
    if (shot > 0.05) {
      const k = clamp2(shot / 0.4, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const bg = ctx.createRadialGradient(34, -58, 0, 34, -58, 34 * k);
      bg.addColorStop(0, `rgba(255,230,180,${0.75 * k})`);
      bg.addColorStop(0.4, `rgba(255,140,60,${0.5 * k})`);
      bg.addColorStop(1, "rgba(255,90,30,0)");
      fillCircle(ctx, 34, -58, 34 * k, bg);
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const ph = (t * 2 + i * 0.3) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - ph) * 0.45 * k;
        fillCircle(ctx, 42 + ph * 26, -56 + Math.sin(ph * 6 + i) * 10, 8 + ph * 7, "rgba(225,220,210,0.6)");
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function drawJuggernaut(ctx, a) {
    const t = a.t;
    const bob = Math.sin(t * 4 + 0.5) * 1.6;
    const lunge = a.attacking ? Math.sin(t * 10) * 3.5 : 0;
    ctx.save();
    ctx.translate(lunge, bob * 0.5);
    box2(ctx, -30, -38, 26, 36, 8, grad2(ctx, -30, -38, -4, -2, "#4d5966", "#1d242c"));
    box2(ctx, 6, -38, 27, 36, 8, grad2(ctx, 6, -38, 33, -2, "#576473", "#202830"));
    box2(ctx, -35, -9, 32, 11, 4, "#161b21");
    box2(ctx, 5, -9, 34, 11, 4, "#161b21");
    box2(ctx, -27, -24, 20, 14, 5, grad2(ctx, -27, -26, -7, -10, "#8b99a8", "#3e4a57"));
    box2(ctx, 9, -24, 21, 14, 5, grad2(ctx, 9, -26, 30, -10, "#8b99a8", "#3e4a57"));
    box2(ctx, -36, -92, 70, 60, 20, grad2(ctx, -36, -94, 34, -32, "#9aa9b8", "#333f4c"));
    box2(ctx, -28, -82, 50, 38, 10, grad2(ctx, -28, -84, 22, -44, "#c3d0dc", "#63717f"));
    ctx.save();
    rr(ctx, -28, -56, 50, 8, 2);
    ctx.clip();
    ctx.fillStyle = "#ffd23e";
    ctx.fillRect(-28, -56, 50, 8);
    ctx.fillStyle = "#1b1c1b";
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(-30 + i * 10, -48);
      ctx.lineTo(-25 + i * 10, -48);
      ctx.lineTo(-19 + i * 10, -56);
      ctx.lineTo(-24 + i * 10, -56);
      ctx.fill();
    }
    ctx.restore();
    for (let i = 0; i < 3; i++) box2(ctx, -20 + i * 12, -78, 8, 12, 2, "#2c3843", OUT2, 1.5);
    for (const [bx, by] of [
      [-25, -80],
      [19, -80],
      [-25, -48],
      [19, -48]
    ]) {
      fillCircle(ctx, bx, by, 2.6, "#dbe5ee");
      strokeCircle(ctx, bx, by, 2.6, OUT2, 1.2);
    }
    ctx.save();
    ctx.translate(-2, -66);
    ctx.strokeStyle = "#e0433a";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0.4, Math.PI * 1.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(5, -4);
    ctx.lineTo(9, -9);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.translate(-4, -86);
    ctx.rotate(-0.12 + (a.attacking ? Math.sin(t * 10) * 0.25 : 0));
    box2(ctx, -48, -10, 34, 30, 11, grad2(ctx, -48, -12, -14, 20, "#b7c4d2", "#4a5866"));
    box2(ctx, -44, -4, 22, 8, 4, "#e0433a", OUT2, 1.5);
    box2(ctx, -44, 14, 22, 26, 9, grad2(ctx, -44, 14, -22, 40, "#8695a5", "#37434f"));
    fillCircle(ctx, -36, 46, 15, "#6f7d8c");
    strokeCircle(ctx, -36, 46, 15, OUT2, 2.4);
    for (let i = 0; i < 3; i++) line(ctx, -46 + i * 7, 40 + i * 1.5, -44 + i * 7, 48, "#232c35", 2.4);
    ctx.restore();
    ctx.save();
    box2(ctx, 16, -94, 26, 24, 9, grad2(ctx, 16, -96, 42, -70, "#a6b4c2", "#43505d"));
    box2(ctx, 20, -88, 14, 6, 3, "#ffd23e", OUT2, 1.4);
    ctx.restore();
    box2(ctx, -18, -106, 30, 22, 9, grad2(ctx, -18, -108, 12, -84, "#7d8b9a", "#2c3742"));
    box2(ctx, -27, -101, 13, 8, 3.4, "#ff5746", OUT2, 1.6);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const eg = ctx.createRadialGradient(-24, -97, 0, -24, -97, 16);
    eg.addColorStop(0, "rgba(255,110,80,0.7)");
    eg.addColorStop(1, "rgba(255,70,50,0)");
    fillCircle(ctx, -24, -97, 16, eg);
    ctx.restore();
    txt(ctx, "07", 22, -78, { size: 13, weight: 800, color: "rgba(255,255,255,0.55)" });
    ctx.restore();
  }
  function drawElite(ctx, a) {
    const t = a.t;
    const bob = Math.sin(t * 5.2 + 0.2) * 1.2;
    const lunge = a.attacking ? Math.sin(t * 14) * 3.4 : 0;
    const glowP = 0.55 + 0.45 * pulse(t, 4);
    ctx.save();
    ctx.translate(lunge, bob * 0.55);
    ctx.save();
    ctx.translate(-10, -34);
    ctx.rotate(-0.12);
    box2(ctx, -6, 0, 12, 32, 5, grad2(ctx, -6, 0, 6, 32, "#2a2e38", "#0e1116"));
    box2(ctx, -8, 18, 14, 12, 4, grad2(ctx, -8, 18, 6, 30, "#ffc04a", "#8a5e18"));
    box2(ctx, -12, 29, 20, 8, 3, "#13171d");
    ctx.restore();
    ctx.save();
    ctx.translate(10, -34);
    ctx.rotate(0.1);
    box2(ctx, -6, 0, 12, 32, 5, grad2(ctx, -6, 0, 6, 32, "#313642", "#101319"));
    box2(ctx, -7, 18, 14, 12, 4, grad2(ctx, -7, 18, 7, 30, "#ffc04a", "#8a5e18"));
    box2(ctx, -8, 29, 20, 8, 3, "#13171d");
    ctx.restore();
    box2(ctx, -19, -68, 36, 38, 10, grad2(ctx, -19, -68, 17, -30, "#3a3f4d", "#12151c"));
    poly(ctx, [
      [-20, -62],
      [-6, -70],
      [14, -68],
      [19, -54],
      [12, -40],
      [-12, -40],
      [-21, -50]
    ]);
    fs2(ctx, grad2(ctx, -20, -70, 18, -40, "#ffd67a", "#9a6418"));
    ctx.save();
    ctx.strokeStyle = `rgba(255,236,170,${0.6 + 0.4 * glowP})`;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -54);
    ctx.lineTo(0, -58);
    ctx.lineTo(10, -50);
    ctx.stroke();
    ctx.restore();
    poly(ctx, [
      [16, -68],
      [40, -82],
      [34, -58],
      [20, -48]
    ]);
    fs2(ctx, grad2(ctx, 16, -82, 40, -48, "#4a5263", "#1c212b"));
    poly(ctx, [
      [22, -62],
      [42, -62],
      [35, -50]
    ]);
    fs2(ctx, grad2(ctx, 22, -62, 42, -50, "#ffc04a", "#7d5414"), OUT2, 1.8);
    const jg = ctx.createRadialGradient(32, -64, 0, 32, -64, 14);
    jg.addColorStop(0, `rgba(255,170,70,${0.45 + glowP * 0.3})`);
    jg.addColorStop(1, "rgba(255,140,60,0)");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    fillCircle(ctx, 32, -64, 14, jg);
    ctx.restore();
    fillCircle(ctx, -4, -78, 10.5, "#b8a58c");
    strokeCircle(ctx, -4, -78, 10.5, OUT2, OL2);
    poly(ctx, [
      [-17, -80],
      [-8, -91],
      [8, -89],
      [10, -76],
      [-8, -72]
    ]);
    fs2(ctx, grad2(ctx, -17, -92, 10, -73, "#ffd67a", "#7a5214"));
    poly(ctx, [
      [-15, -82],
      [-2, -85],
      [-2, -78],
      [-15, -76]
    ]);
    fs2(ctx, `rgba(255,225,150,${0.7 + 0.3 * glowP})`, OUT2, 1.6);
    line(ctx, 8, -88, 15, -102, "#c9d1d9", 2.2);
    fillCircle(ctx, 15, -103, 2.4, "#ffdf8a");
    ctx.save();
    ctx.rotate(a.attacking ? Math.sin(t * 14) * 0.35 - 0.25 : -0.1);
    box2(ctx, -34, -62, 26, 13, 6, grad2(ctx, -34, -64, -8, -50, "#ffcf6a", "#7e5516"));
    box2(ctx, -52, -58, 22, 11, 5, grad2(ctx, -52, -60, -30, -48, "#3a3f4b", "#14171d"));
    poly(ctx, [
      [-50, -54],
      [-84, -48],
      [-52, -42]
    ]);
    fs2(ctx, grad2(ctx, -84, -52, -50, -42, "#fff2c4", "#ffb23e"), OUT2, 2);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const bg = ctx.createRadialGradient(-72, -48, 0, -72, -48, 22);
    bg.addColorStop(0, `rgba(255,215,120,${0.5 * glowP})`);
    bg.addColorStop(1, "rgba(255,180,80,0)");
    fillCircle(ctx, -72, -48, 22, bg);
    ctx.restore();
    ctx.restore();
    ctx.restore();
  }
  function drawLeviathan(ctx, art) {
    const t = art.t;
    const phase = clamp2(art.phase ?? 1, 1, 3);
    const enraged = phase >= 3;
    const shake = (enraged ? 1.6 : 0.7) * Math.sin(t * (enraged ? 11 : 5.5));
    const corePulse = 0.55 + 0.45 * pulse(t, enraged ? 14 : phase === 2 ? 8 : 5);
    const coreColor = enraged ? "#fff0c8" : phase === 2 ? "#ff8a5a" : "#ff5746";
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.35 + i * 0.33) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.42;
      fillCircle(ctx, 62 + ph * 26 + Math.sin(ph * 6 + i) * 6, -132 - ph * 34, 10 + ph * 14, "rgba(70,74,82,0.7)");
      ctx.restore();
    }
    ctx.save();
    ctx.translate(shake, 0);
    const wheelOffset = t * 18 % 22;
    rr(ctx, -108, -30, 190, 34, 17);
    fs2(ctx, grad2(ctx, -108, -32, 80, 4, "#2a3038", "#101418"), OUT2, 3);
    ctx.save();
    rr(ctx, -104, -26, 182, 26, 13);
    ctx.clip();
    ctx.fillStyle = "#4a5560";
    for (let x = -120 - 22 + wheelOffset; x < 100; x += 22) {
      ctx.fillRect(x, -28, 12, 7);
      ctx.fillRect(x, -7, 12, 7);
    }
    ctx.restore();
    for (const wx of [-78, -36, 8, 52]) {
      fillCircle(ctx, wx, -15, 16, "#1b222a");
      strokeCircle(ctx, wx, -15, 16, "#070b0f", 3);
      strokeCircle(ctx, wx, -15, 9, "#566472", 3.2);
      ctx.save();
      ctx.translate(wx, -15);
      ctx.rotate(-t * 2.4);
      ctx.strokeStyle = "#98a7b5";
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(8, 0);
        ctx.stroke();
      }
      ctx.restore();
      fillCircle(ctx, wx, -15, 4, "#d5dee6");
    }
    box2(ctx, -100, -44, 174, 20, 6, grad2(ctx, -100, -46, 74, -22, "#5c6875", "#252e38"));
    ctx.save();
    rr(ctx, -96, -40, 166, 6, 2);
    ctx.clip();
    ctx.fillStyle = "#ffb23e";
    ctx.fillRect(-96, -40, 166, 6);
    ctx.fillStyle = "#1b1d1f";
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.moveTo(-100 + i * 14, -34);
      ctx.lineTo(-92 + i * 14, -34);
      ctx.lineTo(-84 + i * 14, -40);
      ctx.lineTo(-92 + i * 14, -40);
      ctx.fill();
    }
    ctx.restore();
    poly(ctx, [
      [-132, -6],
      [-116, -52],
      [-88, -62],
      [-78, -42],
      [-88, -4]
    ]);
    fs2(ctx, grad2(ctx, -132, -62, -80, -4, "#8795a4", "#35414d"), OUT2, 3);
    for (let i = 0; i < 4; i++) {
      const py = -10 - i * 13;
      poly(ctx, [
        [-131 - i * 2.4, py],
        [-146 - i * 1.2, py - 5],
        [-127 - i * 2.4, py - 12]
      ]);
      fs2(ctx, grad2(ctx, -146, py - 8, -128, py, "#c3cfda", "#5f6d7b"), OUT2, 2);
    }
    ctx.save();
    poly(ctx, [
      [-118, -46],
      [-90, -54],
      [-84, -44],
      [-112, -36]
    ]);
    ctx.clip();
    ctx.fillStyle = "#ffcf4a";
    ctx.fillRect(-120, -56, 40, 22);
    ctx.fillStyle = "#1a1b1c";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-120 + i * 10, -34);
      ctx.lineTo(-114 + i * 10, -34);
      ctx.lineTo(-100 + i * 10, -56);
      ctx.lineTo(-106 + i * 10, -56);
      ctx.fill();
    }
    ctx.restore();
    poly(ctx, [
      [-108, -74],
      [-96, -108],
      [-54, -124],
      [46, -122],
      [78, -100],
      [80, -46],
      [-86, -42]
    ]);
    fs2(ctx, grad2(ctx, -104, -124, 78, -42, "#6f7e8e", "#28323d"), OUT2, 3.2);
    poly(ctx, [
      [-88, -98],
      [-74, -116],
      [-46, -120],
      [42, -118],
      [62, -100],
      [58, -82],
      [-80, -80]
    ]);
    fs2(ctx, grad2(ctx, -88, -120, 62, -80, "#9caab9", "#4e5c6b"), OUT2, 2.2);
    for (let i = 0; i < 9; i++) {
      fillCircle(ctx, -78 + i * 16.5, -88, 2.2, "#d4dee8");
      strokeCircle(ctx, -78 + i * 16.5, -88, 2.2, "rgba(10,14,18,0.6)", 1);
    }
    box2(ctx, -70, -76, 56, 30, 6, grad2(ctx, -70, -78, -14, -46, "#4f5d6c", "#222b35"), OUT2, 2.2);
    box2(ctx, 2, -76, 60, 30, 6, grad2(ctx, 2, -78, 62, -46, "#4f5d6c", "#222b35"), OUT2, 2.2);
    ctx.save();
    ctx.translate(26, -62);
    ctx.strokeStyle = "#ff6a55";
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0.3, Math.PI * 1.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.lineTo(12, -11);
    ctx.lineTo(6, -14);
    ctx.stroke();
    ctx.restore();
    txt(ctx, "LV-00", 46, -54, { size: 12, weight: 800, color: "rgba(220,230,240,0.55)" });
    poly(ctx, [
      [-104, -76],
      [-92, -106],
      [-62, -118],
      [-58, -82],
      [-84, -46],
      [-102, -50]
    ]);
    fs2(ctx, grad2(ctx, -104, -118, -58, -46, "#8b2830", "#3c1016"), OUT2, 2.6);
    line(ctx, -98, -74, -88, -100, "rgba(255,150,120,0.35)", 3);
    for (let i = 0; i < 3; i++) box2(ctx, -92 + i * 8, -92 + i * 4, 4, 16, 1.5, "#1a0c0e", "", 0);
    if (phase >= 2) {
      ctx.strokeStyle = "rgba(8,10,14,0.8)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(14, -112);
      ctx.lineTo(26, -100);
      ctx.lineTo(20, -90);
      ctx.lineTo(34, -82);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(52, -108);
      ctx.lineTo(44, -96);
      ctx.stroke();
    }
    if (phase >= 3) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const dg = ctx.createRadialGradient(22, -98, 0, 22, -98, 34);
      dg.addColorStop(0, `rgba(255,140,70,${0.5 + 0.3 * corePulse})`);
      dg.addColorStop(0.5, "rgba(255,90,40,0.25)");
      dg.addColorStop(1, "rgba(255,80,30,0)");
      fillCircle(ctx, 22, -98, 34, dg);
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const fx = 18 + i * 9;
        const fh = 12 + Math.sin(t * 17 + i * 2) * 5;
        poly(ctx, [
          [fx - 5, -96],
          [fx + Math.sin(t * 13 + i) * 3, -96 - fh],
          [fx + 5, -96]
        ]);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,150,60,0.85)" : "rgba(255,222,140,0.9)";
        ctx.fill();
      }
    }
    ctx.save();
    ctx.translate(-20, -64);
    fillCircle(ctx, 0, 0, 26, "#1a222b");
    strokeCircle(ctx, 0, 0, 26, "#0a0f14", 3.4);
    strokeCircle(ctx, 0, 0, 21, "#5e6d7c", 3);
    ctx.save();
    ctx.rotate(t * (enraged ? 1.8 : 0.7));
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      poly(ctx, [
        [-5, -19],
        [5, -19],
        [0, -29]
      ]);
      fs2(ctx, grad2(ctx, 0, -29, 0, -19, "#9ba9b8", "#3c4754"), OUT2, 1.8);
    }
    ctx.restore();
    const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, 19);
    cg.addColorStop(0, "#fff6e0");
    cg.addColorStop(0.35, coreColor);
    cg.addColorStop(1, "rgba(120,10,10,0.1)");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    fillCircle(ctx, 0, 0, 19, cg);
    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 58);
    halo.addColorStop(0, rgba(coreColor, 0.55 * corePulse + 0.2));
    halo.addColorStop(0.5, rgba(coreColor, 0.18));
    halo.addColorStop(1, rgba(coreColor, 0));
    fillCircle(ctx, 0, 0, 58, halo);
    ctx.restore();
    ctx.strokeStyle = "rgba(60,10,10,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-15, -4);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-8, 9);
    ctx.stroke();
    fillCircle(ctx, 0, 0, 19, "rgba(0,0,0,0)");
    ctx.restore();
    ctx.save();
    ctx.translate(-56, -122);
    fillCircle(ctx, 0, 6, 26, "#2f3a46");
    strokeCircle(ctx, 0, 6, 26, OUT2, 2.6);
    ctx.save();
    ctx.rotate(0.06);
    box2(ctx, -112, -8, 92, 20, 6, grad2(ctx, -112, -10, -20, 12, "#8f9eae", "#2b3642"), OUT2, 2.6);
    for (const bx of [-96, -68, -40]) {
      box2(ctx, bx, -11, 8, 26, 3, "#4d5a68", OUT2, 2);
    }
    box2(ctx, -126, -14, 20, 32, 6, grad2(ctx, -126, -14, -106, 18, "#a8b7c6", "#3a4654"), OUT2, 2.8);
    box2(ctx, -122, -7, 6, 8, 2, "#0b1015", "", 0);
    box2(ctx, -122, 5, 6, 8, 2, "#0b1015", "", 0);
    fillCircle(ctx, -124, 2, 5.5, enraged ? "#ffb36a" : "#5a2a1e");
    ctx.restore();
    poly(ctx, [
      [-30, -4],
      [-24, -36],
      [2, -48],
      [32, -36],
      [38, -2],
      [20, 16],
      [-16, 16]
    ]);
    fs2(ctx, grad2(ctx, -30, -48, 38, 16, "#8d9baa", "#313c48"), OUT2, 3);
    poly(ctx, [
      [-20, -8],
      [-15, -30],
      [0, -38],
      [4, -12]
    ]);
    fs2(ctx, grad2(ctx, -20, -38, 4, -8, "#b7c5d3", "#5a6877"), OUT2, 2);
    box2(ctx, -24, -26, 28, 11, 4.5, "#161e26", OUT2, 2);
    const eyeGlow = 0.6 + 0.4 * pulse(t, enraged ? 12 : 4);
    box2(ctx, -21, -23, 14, 5, 2.2, enraged ? "#ffd9a0" : "#ff7a5a", OUT2, 1.2);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const ey = ctx.createRadialGradient(-14, -20, 0, -14, -20, 22);
    ey.addColorStop(0, `rgba(255,130,90,${0.55 * eyeGlow})`);
    ey.addColorStop(1, "rgba(255,110,70,0)");
    fillCircle(ctx, -14, -20, 22, ey);
    ctx.restore();
    box2(ctx, 10, -44, 18, 12, 5, "#4b5765", OUT2, 2);
    line(ctx, 19, -44, 19, -56, "#aab6c2", 2);
    ctx.restore();
    ctx.save();
    ctx.translate(30, -142);
    ctx.rotate(-0.08);
    box2(ctx, -12, 12, 22, 22, 5, "#3b4653", OUT2, 2.4);
    box2(ctx, -30, -16, 62, 32, 9, grad2(ctx, -30, -18, 32, 16, "#8794a3", "#2e3945"), OUT2, 2.8);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const tx = -20 + c * 17;
        const ty = -8 + r * 16;
        fillCircle(ctx, tx, ty, 6.2, "#0f141a");
        strokeCircle(ctx, tx, ty, 6.2, "#5e6d7c", 2);
        if (phase >= 2) {
          fillCircle(ctx, tx, ty, 3.2, enraged ? "#ffd9a0" : "#ff8a5a");
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const tg = ctx.createRadialGradient(tx, ty, 0, tx, ty, 12);
          tg.addColorStop(0, `rgba(255,120,70,${0.5 + 0.3 * pulse(t, 9 + c)})`);
          tg.addColorStop(1, "rgba(255,110,60,0)");
          fillCircle(ctx, tx, ty, 12, tg);
          ctx.restore();
        }
      }
    }
    fillRR(ctx, 20, -14, 8, 28, 3, "#ffb23e");
    ctx.restore();
    ctx.save();
    ctx.translate(58, -112);
    for (let i = 0; i < 2; i++) {
      box2(ctx, i * 12 - 2, -22, 9, 32, 3, grad2(ctx, 0, -22, 0, 10, "#7d8a98", "#2b3540"), OUT2, 2);
      fillCircle(ctx, i * 12 + 2.5, 10, 4.4, "#140d0b");
      fillCircle(ctx, i * 12 + 2.5, 6, 3, pulse(t, 7 + i) > 0.55 ? "#ff8a4a" : "#6e2f22");
    }
    line(ctx, 30, -14, 40, -52, "#a8b4c0", 2.4);
    fillCircle(ctx, 40, -54, 3, pulse(t, 3.5) > 0.5 ? "#ff5746" : "#5d2723");
    ctx.restore();
    if (phase >= 2) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 3; i++) {
        const on = pulse(t, 2.5 + i * 0.2) > 0.55;
        if (!on) continue;
        const lx = -86 + i * 26;
        const ly = -58;
        const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 20);
        lg.addColorStop(0, "rgba(255,90,60,0.75)");
        lg.addColorStop(1, "rgba(255,70,40,0)");
        fillCircle(ctx, lx, ly, 20, lg);
      }
      ctx.restore();
    }
    if (enraged) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "rgba(255,170,90,0.45)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const rr0 = 34 + i * 9 + (t * 30 + i * 11) % 14;
        ctx.beginPath();
        ctx.arc(-28, -76, rr0, 0.4 + i, 1.7 + i);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function drawEnemySprite(ctx, type, art, phase = 0) {
    drawCachedSprite(ctx, enemySpriteKey(type, art, phase), enemyBounds(type), (c) => paintEnemySprite(c, type, art));
  }
  function enemySpriteKey(type, art, phase) {
    const shot = art.shotAnim ?? 0;
    const fuse = art.fuseFrac ?? 0;
    const hp = art.hpFrac ?? 1;
    const bossPhase = art.phase ?? 1;
    const active = !!art.attacking || shot > 0.01 || !!art.fusing || bossPhase > 1.05;
    const step = active ? 1 / 30 : 1 / 20;
    const bucket = Math.floor((art.t + phase % 4 / 4 * step) / step);
    const q = (v, s2) => Math.round(v / s2);
    return `e:${type}|${bucket}|${art.attacking ? 1 : 0}|${q(shot, 0.05)}|${art.fusing ? 1 : 0}|${q(fuse, 0.05)}|${bossPhase}|${q(hp, 0.02)}|${art.icon ? 1 : 0}`;
  }
  var ENEMY_BOUNDS = {
    militia: [-53, -86, 29, 3],
    shield: [-56, -97, 35, 4],
    rider: [-76, -94, 86, 2],
    bomber: [-32, -109, 48, 4],
    rpg: [-77, -93, 73, 4],
    juggernaut: [-58, -113, 47, 4],
    elite: [-107, -107, 46, 9],
    boss: [-187, -180, 102, 6]
  };
  function enemyBounds(type) {
    const b = ENEMY_BOUNDS[type];
    const pad = 18;
    return { x: b[0] - pad, y: b[1] - pad, w: b[2] - b[0] + pad * 2, h: b[3] - b[1] + pad * 2 };
  }
  function paintEnemySprite(ctx, type, art) {
    switch (type) {
      case "militia":
        drawMilitia(ctx, art);
        break;
      case "shield":
        drawRiotGuard(ctx, art);
        break;
      case "rider":
        drawRider(ctx, art);
        break;
      case "bomber":
        drawBomber(ctx, art);
        break;
      case "rpg":
        drawRocketTrooper(ctx, art);
        break;
      case "juggernaut":
        drawJuggernaut(ctx, art);
        break;
      case "elite":
        drawElite(ctx, art);
        break;
      case "boss":
        drawLeviathan(ctx, art);
        break;
    }
  }
  function drawEnemyIcon(ctx, type, cx, cy, size, t = 0, alpha = 1, phase = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (type === "boss") {
      const sc = size / 300;
      ctx.translate(cx + size * 0.08, cy + size * 0.3);
      ctx.scale(sc, sc);
      drawEnemySprite(ctx, "boss", { t, phase });
    } else {
      const sc = size / 124;
      ctx.translate(cx + size * 0.04, cy + size * 0.32);
      ctx.scale(sc, sc);
      drawEnemySprite(ctx, type, { t, fusing: type === "bomber", fuseFrac: 0.55, attacking: false, phase: 1 });
    }
    ctx.restore();
  }
  function frostOverlay(ctx, e, t) {
    const top = -ENEMY_HEIGHT[e.type] - 4;
    const halfW = e.type === "boss" ? 116 : e.type === "shield" ? 48 : 38;
    if (e.type === "boss") return;
    ctx.save();
    const g = ctx.createLinearGradient(0, top, 0, 6);
    g.addColorStop(0, "rgba(180,240,255,0.42)");
    g.addColorStop(0.5, "rgba(90,200,250,0.22)");
    g.addColorStop(1, "rgba(160,235,255,0.38)");
    rr(ctx, -halfW, top, halfW * 2, -top + 4, 10);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(200,245,255,0.85)";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-halfW + 8, top + 14);
    ctx.lineTo(-halfW + 8, top + 46);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const cxx = -halfW + 12 + i * (halfW * 0.75);
      const cyy = top + 6 + i % 2 * 12;
      ctx.fillStyle = "rgba(225,250,255,0.85)";
      ctx.beginPath();
      ctx.moveTo(cxx - 5, cyy);
      ctx.lineTo(cxx, cyy - 11);
      ctx.lineTo(cxx + 5, cyy);
      ctx.lineTo(cxx, cyy + 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.translate(0, top - 16);
    ctx.strokeStyle = "#d6f7ff";
    ctx.lineWidth = 2;
    ctx.save();
    ctx.rotate(t * 1.5);
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.lineTo(7, 0);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }
  function burnOverlay(ctx, e, t) {
    const w = e.type === "boss" ? 150 : 30;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 4; i++) {
      const fx = -w + i / 3 * w * 2 + Math.sin(t * 12 + i * 2.3 + e.eid) * 6;
      const fh = 18 + Math.sin(t * 18 + i * 1.7) * 8;
      const fy = -8 - i % 2 * 14;
      const fg = ctx.createLinearGradient(fx, fy, fx, fy - fh);
      fg.addColorStop(0, "rgba(255,190,70,0.85)");
      fg.addColorStop(0.5, "rgba(255,110,40,0.7)");
      fg.addColorStop(1, "rgba(255,80,30,0)");
      poly(ctx, [
        [fx - 7, fy],
        [fx + Math.sin(t * 14 + i) * 4, fy - fh],
        [fx + 7, fy]
      ]);
      ctx.fillStyle = fg;
      ctx.fill();
    }
    ctx.restore();
  }
  function drawEnemy(ctx, e, eng, t) {
    const def = ENEMY_DEFS[e.type];
    const isBoss = e.type === "boss";
    const top = -ENEMY_HEIGHT[e.type];
    const stunned = e.stunUntil > eng.time;
    const slowed = e.slowUntil > eng.time;
    const burning = e.burnUntil > eng.time && e.burnDps > 0;
    const jammed = !stunned && typeof eng.isJammed === "function" && eng.isJammed(e);
    const appear = clamp2(e.age / 0.22, 0, 1);
    const lunge = e.attacking && !isBoss ? Math.sin(t * 15 + e.eid) * 3 : 0;
    ctx.save();
    ctx.translate(e.x, centerY(e.row));
    const shRx = isBoss ? 124 : def.kind === "ranged" ? 40 : 36;
    ctx.save();
    ctx.globalAlpha = appear;
    shadowBlob2(ctx, shRx, isBoss ? 22 : 9, isBoss ? 0.5 : 0.38);
    ctx.restore();
    ctx.globalAlpha *= appear;
    ctx.translate(lunge, 0);
    if (slowed && !stunned) {
      ctx.save();
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = "#8fe9ff";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ellipse(ctx, isBoss ? -20 : 0, -2, shRx * 0.95, isBoss ? 18 : 8);
      ctx.stroke();
      ctx.restore();
    }
    const art = {
      t,
      attacking: e.attacking,
      shotAnim: e.shotAnimT > 0 ? e.shotAnimT / 0.4 : 0,
      fusing: e.fusing,
      fuseFrac: e.fusing ? clamp2(e.fuseT / BOMBER.fuseTime, 0, 1) : 0,
      phase: e.phase,
      hpFrac: clamp2(e.hp / e.maxHp, 0, 1)
    };
    ctx.save();
    drawEnemySprite(ctx, e.type, art, e.eid);
    ctx.restore();
    if (slowed && !stunned) {
      const fm = pulse(t * 4 + e.eid * 0.7, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const bx = isBoss ? -34 : 0;
      const by = isBoss ? -110 : top * 0.52;
      const br = isBoss ? 130 : 40;
      const g = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      g.addColorStop(0, `rgba(105,195,255,${0.16 + 0.08 * fm})`);
      g.addColorStop(1, "rgba(90,170,255,0)");
      fillCircle(ctx, bx, by, br, g);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.65 + 0.25 * fm;
      ctx.fillStyle = "rgba(196,242,255,0.92)";
      const shards = isBoss ? 4 : 2;
      for (let i = 0; i < shards; i++) {
        const sx = bx + (i - (shards - 1) / 2) * (isBoss ? 44 : 20);
        const sy = by - (isBoss ? 50 : 24) - i % 2 * 8;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 6);
        ctx.lineTo(sx + 4.5, sy);
        ctx.lineTo(sx, sy + 6);
        ctx.lineTo(sx - 4.5, sy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    if (e.hitFlash > 0) {
      const k = clamp2(e.hitFlash * 5, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const bx = isBoss ? -34 : 0;
      const by = isBoss ? -112 : top * 0.52;
      const br = isBoss ? 150 : 46;
      const g = ctx.createRadialGradient(bx, by, 6, bx, by, br);
      g.addColorStop(0, `rgba(255,250,236,${0.55 * k})`);
      g.addColorStop(0.5, `rgba(255,224,170,${0.26 * k})`);
      g.addColorStop(1, "rgba(255,190,110,0)");
      fillCircle(ctx, bx, by, br, g);
      ctx.restore();
    }
    if (stunned) {
      frostOverlay(ctx, e, t);
      if (isBoss) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const g = ctx.createRadialGradient(-24, -76, 10, -24, -76, 150);
        g.addColorStop(0, `rgba(120,225,255,${0.22 + 0.1 * pulse(t, 9)})`);
        g.addColorStop(1, "rgba(120,225,255,0)");
        fillCircle(ctx, -24, -76, 150, g);
        ctx.restore();
        for (let i = 0; i < 5; i++) {
          const sx = -100 + i * 34;
          ctx.save();
          ctx.globalAlpha = 0.8;
          ctx.translate(sx, -ENEMY_HEIGHT[e.type] - 2);
          ctx.fillStyle = "rgba(220,248,255,0.85)";
          ctx.beginPath();
          ctx.moveTo(-7, 0);
          ctx.lineTo(0, -20 - i % 2 * 8);
          ctx.lineTo(7, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }
    if (burning) burnOverlay(ctx, e, t);
    if (jammed) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const cx = isBoss ? -34 : 0;
      const cy = isBoss ? -112 : top * 0.52;
      ctx.lineCap = "round";
      for (let bolt = 0; bolt < 2; bolt++) {
        const seed = Math.floor(t * 15) * 3.1 + e.eid * 0.9 + bolt * 17;
        ctx.strokeStyle = bolt === 0 ? "rgba(116,168,255,0.85)" : "rgba(224,240,255,0.78)";
        ctx.lineWidth = bolt === 0 ? isBoss ? 2.8 : 2 : 1.1;
        ctx.beginPath();
        const steps = isBoss ? 11 : 8;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const px = cx + (isBoss ? 30 : 13) + (u - 0.5) * (isBoss ? 92 : 42) + Math.sin(t * 9 + i * 1.8 + bolt * 2.1) * (isBoss ? 10 : 5);
          const py = cy + Math.sin(u * Math.PI) * (isBoss ? -44 : -22) + Math.sin(t * 13 + i * 2.7 + e.eid + bolt * 3) * (isBoss ? 8 : 4) + (Math.sin(seed + i * 5.1) - 0.5) * 10;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
      const chipX = isBoss ? -36 : 0;
      const chipY = isBoss ? top - 76 : top - (e.hp < e.maxHp ? 30 : 20);
      fillRR(ctx, chipX - 23, chipY - 9, 46, 16, 4, "rgba(18,38,74,0.9)");
      strokeRR(ctx, chipX - 23, chipY - 9, 46, 16, 4, "rgba(116,168,255,0.75)", 1);
      fillCircle(ctx, chipX - 15, chipY - 1, 2.1, pulse(t, 9) > 0.5 ? "#9df6ff" : "#4a7fc0");
      txt(ctx, isBoss ? "JAM \xB7 \u538B\u5236" : "JAM", chipX + (isBoss ? 5 : 3), chipY + 2.6, {
        size: isBoss ? 10.5 : 10,
        weight: 700,
        font: FONT_TECH,
        color: "#c4e2ff",
        align: "center",
        letterSpacing: 0.6
      });
    }
    if (e.type === "bomber" && e.fusing) {
      const frac = clamp2(e.fuseT / BOMBER.fuseTime, 0, 1);
      const cy = top - 26;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const hg = ctx.createRadialGradient(0, -46, 4, 0, -46, 62);
      hg.addColorStop(0, `rgba(255,90,50,${0.2 + 0.35 * (1 - frac)})`);
      hg.addColorStop(1, "rgba(255,80,40,0)");
      fillCircle(ctx, 0, -46, 62, hg);
      ctx.restore();
      strokeCircle(ctx, 0, cy, 15, "rgba(8,12,16,0.8)", 5);
      ctx.save();
      ctx.strokeStyle = frac > 0.4 ? "#ffd23e" : "#ff5a4a";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, cy, 15, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
      ctx.stroke();
      ctx.restore();
      txt(ctx, "!", 0, cy + 1, { size: 20, weight: 900, color: "#fff3c4", align: "center", baseline: "middle", stroke: "rgba(0,0,0,0.7)", strokeWidth: 3 });
    }
    if (!isBoss && e.hp < e.maxHp) {
      const bw = e.type === "juggernaut" ? 58 : 46;
      const bx = e.type === "shield" ? -46 : -bw / 2 - 6;
      const by = top - 12;
      fillRR(ctx, bx - 1.5, by - 1.5, bw + 3, 7, 3, "rgba(6,10,14,0.85)");
      const frac = clamp2(e.hp / e.maxHp, 0, 1);
      fillRR(ctx, bx, by, bw * frac, 4, 2, frac > 0.5 ? "#ff7a5a" : "#ff4a3a");
    }
    ctx.restore();
  }

  // src/render/ui.ts
  function hitKey(h) {
    if (!h) return "";
    let id = "";
    if (h.kind === "mission-card") id = h.level ?? "";
    else if (h.kind === "unit-card") id = h.unit ?? "";
    else if (h.kind === "support-card") id = h.support ?? "";
    else if (h.kind === "manual-tab") id = String(h.tab ?? "");
    else if (h.kind.startsWith("settings-")) id = h.key ?? "";
    return `${h.kind}|${id}`;
  }
  function isHoverHit(app, hit) {
    return !!app.hover && hitKey(app.hover) === hitKey(hit);
  }
  function isPressed(app, hit) {
    return !!app.pressed && app.pressed.key === hitKey(hit) && app.t - app.pressed.t < 0.14;
  }
  function chamferPath(ctx, x, y, w, h, cut = 12) {
    const c = Math.min(cut, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + c, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + c);
    ctx.closePath();
  }
  function glassPanel(ctx, r, o = {}) {
    const cut = o.cut ?? 14;
    ctx.save();
    if (o.alpha !== void 0) ctx.globalAlpha *= o.alpha;
    if (o.glowColor) {
      ctx.shadowColor = o.glowColor;
      ctx.shadowBlur = 30;
    }
    chamferPath(ctx, r.x, r.y, r.w, r.h, cut);
    const g = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
    g.addColorStop(0, o.fillTop ?? "rgba(15,23,33,0.95)");
    g.addColorStop(1, o.fillBot ?? "rgba(6,10,15,0.97)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.strokeStyle = o.border ?? "rgba(150,195,230,0.2)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (o.accent) {
      ctx.save();
      chamferPath(ctx, r.x, r.y, r.w, r.h, cut);
      ctx.clip();
      const ag = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y);
      ag.addColorStop(0, o.accent);
      ag.addColorStop(0.45, rgba(o.accent, 0.3));
      ag.addColorStop(1, rgba(o.accent, 0));
      ctx.fillStyle = ag;
      ctx.fillRect(r.x, r.y, r.w, 3);
      ctx.globalAlpha = 0.07;
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.restore();
    }
    if (o.brackets) {
      cornerBrackets(ctx, r.x - 5, r.y - 5, r.w + 10, r.h + 10, 18, o.accent ?? "#ffb23e", 2, 0.7);
    }
    ctx.restore();
  }
  function keyCap(ctx, x, y, w, h, label, active = false) {
    fillRR(ctx, x, y, w, h, 4, active ? "#ffb23e" : "rgba(5,9,13,0.82)");
    strokeRR(ctx, x, y, w, h, 4, active ? "rgba(255,240,205,0.9)" : "rgba(160,200,230,0.28)", 1);
    txt(ctx, label, x + w / 2, y + h / 2 + 0.5, {
      size: Math.min(13, h - 5),
      weight: 700,
      font: FONT_TECH,
      color: active ? "#1a1006" : "#b9cbdb",
      align: "center",
      baseline: "middle"
    });
  }
  var TONES = {
    primary: {
      top: "#ffd27a",
      bot: "#ff9b2b",
      text: "#1b1105",
      sub: "rgba(27,17,5,0.68)",
      border: "rgba(255,236,190,0.9)",
      glow: "rgba(255,170,60,0.55)",
      base: "#ffb23e"
    },
    ghost: {
      top: "rgba(26,39,53,0.95)",
      bot: "rgba(9,15,22,0.96)",
      text: "#eef4fa",
      sub: "#7fd6f2",
      border: "rgba(150,195,230,0.26)",
      glow: "rgba(98,228,255,0.3)",
      base: "#62e4ff"
    },
    danger: {
      top: "rgba(44,24,24,0.95)",
      bot: "rgba(19,10,12,0.96)",
      text: "#ff9588",
      sub: "#d8675c",
      border: "rgba(255,87,70,0.42)",
      glow: "rgba(255,87,70,0.36)",
      base: "#ff5746"
    },
    soft: {
      top: "rgba(20,29,39,0.92)",
      bot: "rgba(10,16,22,0.94)",
      text: "#cfe0ee",
      sub: "#7f96ab",
      border: "rgba(255,255,255,0.1)",
      glow: "rgba(255,255,255,0.12)",
      base: "#9fb4c6"
    }
  };
  function drawButton(ctx, app, r, hit, o) {
    const tone = TONES[o.tone ?? "ghost"];
    const hover = isHoverHit(app, hit) && !o.disabled;
    const down = isPressed(app, hit) && !o.disabled;
    const cut = 10;
    const dy = down ? 1.5 : 0;
    ctx.save();
    if (o.disabled) ctx.globalAlpha *= 0.45;
    if (hover && !down) {
      ctx.save();
      ctx.shadowColor = tone.glow;
      ctx.shadowBlur = 24;
      chamferPath(ctx, r.x, r.y, r.w, r.h, cut);
      ctx.fillStyle = tone.base;
      ctx.fill();
      ctx.restore();
    }
    chamferPath(ctx, r.x, r.y, r.w, r.h, cut);
    const g = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
    g.addColorStop(0, tone.top);
    g.addColorStop(1, tone.bot);
    ctx.fillStyle = g;
    ctx.fill();
    if (hover) {
      ctx.fillStyle = (o.tone ?? "ghost") === "primary" ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)";
      ctx.fill();
    }
    if (down) {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fill();
    }
    ctx.strokeStyle = hover ? tone.border : tone.border;
    ctx.lineWidth = hover ? 2 : 1.4;
    ctx.stroke();
    if ((o.tone ?? "ghost") !== "primary") {
      ctx.fillStyle = rgba(tone.base, hover ? 1 : 0.55);
      ctx.fillRect(r.x, r.y, 3, r.h);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(r.x + cut + 2, r.y + 1.5);
    ctx.lineTo(r.x + r.w - 2, r.y + 1.5);
    ctx.stroke();
    ctx.restore();
    const size = o.size ?? 27;
    const align = o.align ?? (o.tone === "primary" ? "left" : "center");
    ctx.save();
    if (o.disabled) ctx.globalAlpha *= 0.45;
    ctx.translate(0, dy);
    const cyMid = r.y + r.h / 2;
    let labelX = align === "left" ? r.x + 28 : r.x + r.w / 2;
    if (o.subRight) labelX = r.x + 24;
    const hasSub = !!o.sub;
    const labelBase = hasSub && !o.subRight ? cyMid - 2 + size * 0.34 : cyMid + size * 0.34;
    const labelColor = hover && (o.tone ?? "ghost") === "ghost" ? "#fff7e6" : tone.text;
    txt(ctx, o.label, labelX, labelBase, {
      size,
      weight: 400,
      font: FONT_DISPLAY,
      color: (o.tone ?? "ghost") === "primary" && hover ? "#231404" : labelColor,
      align: o.subRight ? "left" : align,
      baseline: "alphabetic"
    });
    if (o.sub) {
      if (o.subRight) {
        txt(ctx, o.sub, r.x + r.w - 22, cyMid + 5, {
          size: 12,
          weight: 700,
          font: FONT_TECH,
          color: tone.sub,
          align: "right",
          baseline: "middle",
          letterSpacing: 1.2
        });
      } else if (hasSub) {
        txt(ctx, o.sub, align === "left" ? r.x + 29 : r.x + r.w / 2, labelBase + 19, {
          size: 14,
          weight: 500,
          font: FONT_BODY,
          color: tone.sub,
          align,
          baseline: "alphabetic"
        });
      }
    }
    if (o.icon === "chevrons" && o.iconRight) {
      const chH = Math.min(18, size * 0.62);
      chevrons(ctx, r.x + r.w - 42 - (hover ? Math.sin(app.t * 10) * 2 : 0), cyMid - chH / 2, 7, chH, tone.text, 1, 1);
    }
    if (o.hotkey) {
      keyCap(ctx, r.x + r.w - 34, cyMid - 11, 22, 22, o.hotkey);
    }
    ctx.restore();
  }
  function drawSupportIcon(ctx, id, cx, cy, size, t = 0, alpha = 1) {
    const col = SUPPORT_DEFS[id].accent;
    const sc = size / 64;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    const plate = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
    plate.addColorStop(0, rgba(col, 0.22));
    plate.addColorStop(0.7, rgba(col, 0.06));
    plate.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = plate;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = rgba(col, 0.28);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.lineDashOffset = t * 6;
    ctx.beginPath();
    ctx.arc(0, 0, 27, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    if (id === "airstrike") {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 1, 21, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 22, 1 + Math.sin(a) * 22);
        ctx.lineTo(Math.cos(a) * 31, 1 + Math.sin(a) * 31);
        ctx.stroke();
      }
      ctx.save();
      ctx.rotate(0.55 + Math.sin(t * 2) * 0.05);
      ctx.fillStyle = "#2a333e";
      ctx.beginPath();
      ctx.ellipse(0, -1, 7.5, 11, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#5c6c7d";
      ctx.beginPath();
      ctx.ellipse(-2, -4, 2.6, 4.4, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(-7.5, 4);
      ctx.lineTo(-12, 13);
      ctx.lineTo(-4.4, 10.5);
      ctx.lineTo(0, 13.5);
      ctx.lineTo(4.4, 10.5);
      ctx.lineTo(12, 13);
      ctx.lineTo(7.5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffd479";
      ctx.fillRect(-2.2, -14, 4.4, 3.4);
      ctx.restore();
    } else if (id === "emp") {
      ctx.strokeStyle = rgba(col, 0.65);
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const rr2 = 10 + i * 7 + t * 14 % 7;
        ctx.globalAlpha = alpha * (0.7 - i * 0.18);
        ctx.beginPath();
        ctx.ellipse(0, 4, rr2, rr2 * 0.56, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#e8fdff";
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(3, -25);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-1, 0);
      ctx.lineTo(-5, 24);
      ctx.lineTo(11, -4);
      ctx.lineTo(1, -4);
      ctx.lineTo(7, -25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (id === "repair") {
      ctx.strokeStyle = rgba(col, 0.7);
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + Math.PI / 6;
        const px = Math.cos(a) * 23;
        const py = Math.sin(a) * 23;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.save();
      ctx.rotate(-0.72);
      ctx.fillStyle = "#d9e6ee";
      ctx.strokeStyle = "#6a8a7d";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-4, -18);
      ctx.lineTo(4, -18);
      ctx.lineTo(4, 10);
      ctx.lineTo(8, 15);
      ctx.lineTo(8, 25);
      ctx.lineTo(-8, 25);
      ctx.lineTo(-8, 15);
      ctx.lineTo(-4, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -20, 11, -2.6, 2.6, false);
      ctx.lineTo(-3, -20);
      ctx.lineTo(-3, -29);
      ctx.lineTo(3, -29);
      ctx.lineTo(3, -20);
      ctx.closePath();
      ctx.fillStyle = "#d9e6ee";
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = col;
      ctx.fillRect(11, -25, 16, 5);
      ctx.fillRect(16.5, -30.5, 5, 16);
    } else {
      ctx.save();
      ctx.rotate(-0.62);
      ctx.strokeStyle = col;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-2, -24);
      ctx.lineTo(-2, 2);
      ctx.stroke();
      ctx.strokeStyle = "#d9e6ee";
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.lineTo(6, -24);
      ctx.stroke();
      ctx.fillStyle = "#c6d3de";
      ctx.strokeStyle = "#5c6f82";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-10, 1);
      ctx.lineTo(6, 1);
      ctx.lineTo(8, 14);
      ctx.quadraticCurveTo(8, 28, -2, 31);
      ctx.quadraticCurveTo(-12, 28, -12, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(70,90,110,0.6)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-2, 4);
      ctx.lineTo(-2, 24);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function drawToast(ctx, app, y = 744) {
    const t = app.toast;
    if (!t || t.t >= t.dur) return;
    const kIn = clamp2(t.t / 0.16, 0, 1);
    const kOut = clamp2((t.dur - t.t) / 0.3, 0, 1);
    const a = Math.min(kIn, kOut);
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.font = `500 18px ${FONT_BODY}`;
    const tw = ctx.measureText(t.text).width;
    const w = Math.min(760, tw + 62);
    const x = W / 2 - w / 2;
    const yy = y - 18 + (1 - kIn) * 8;
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 14;
    fillRR(ctx, x, yy, w, 36, 8, "rgba(8,13,19,0.94)");
    ctx.shadowBlur = 0;
    strokeRR(ctx, x, yy, w, 36, 8, rgba(t.color, 0.55), 1.4);
    ctx.fillStyle = t.color;
    ctx.beginPath();
    ctx.arc(x + 20, yy + 18, 4, 0, TAU);
    ctx.fill();
    txt(ctx, t.text, x + 34, yy + 24, { size: 18, weight: 500, font: FONT_BODY, color: "#f1f6fb" });
    ctx.restore();
  }
  function drawBanner(ctx, app) {
    const b = app.banner;
    if (!b || b.t >= b.dur) return;
    const kIn = clamp2(b.t / 0.24, 0, 1);
    const kOut = clamp2((b.dur - b.t) / 0.42, 0, 1);
    const a = easeOutCubic(Math.min(kIn, kOut));
    const slide = (1 - easeOutCubic(kIn)) * 18;
    const cy = 164 + slide;
    ctx.save();
    ctx.globalAlpha *= a;
    const sw = 1040;
    const x0 = W / 2 - sw / 2;
    const grad3 = ctx.createLinearGradient(x0, 0, x0 + sw, 0);
    grad3.addColorStop(0, "rgba(5,9,14,0)");
    grad3.addColorStop(0.2, "rgba(5,9,14,0.82)");
    grad3.addColorStop(0.8, "rgba(5,9,14,0.82)");
    grad3.addColorStop(1, "rgba(5,9,14,0)");
    ctx.fillStyle = grad3;
    ctx.fillRect(x0, cy - 40, sw, 86);
    for (const side of [-1, 1]) {
      const lx0 = W / 2 + side * 70;
      const lx1 = W / 2 + side * 500;
      const lg = ctx.createLinearGradient(lx0, 0, lx1, 0);
      lg.addColorStop(0, rgba(b.color, 0.85));
      lg.addColorStop(1, rgba(b.color, 0));
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1.5;
      for (const yy of [cy - 36, cy + 42]) {
        ctx.beginPath();
        ctx.moveTo(lx0, yy);
        ctx.lineTo(lx1, yy);
        ctx.stroke();
      }
      chevrons(ctx, W / 2 + side * 500 - (side > 0 ? 16 : 0), cy - 8, 8, 16, b.color, side, 0.7);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.shadowColor = rgba(b.color, 0.55);
    ctx.shadowBlur = 22;
    ctx.font = `400 46px ${FONT_DISPLAY}`;
    ctx.fillStyle = b.color === "#ffb23e" || b.color === "#ff6a58" ? "#fff3e2" : "#f2fbff";
    ctx.fillText(b.title, W / 2, cy + 6);
    ctx.shadowBlur = 0;
    if (b.sub) {
      ctx.font = `500 18px ${FONT_BODY}`;
      ctx.fillStyle = "rgba(226,236,245,0.92)";
      ctx.fillText(b.sub, W / 2, cy + 34);
    }
    ctx.font = `700 12px ${FONT_TECH}`;
    ctx.fillStyle = rgba(b.color, 0.95);
    ctx.fillText(b.style === "boss" ? "HIGH VALUE TARGET" : b.style === "info" ? "FIELD INTEL" : "INCOMING WAVE", W / 2, cy - 20);
    ctx.restore();
  }
  var Hud = class {
    constructor() {
      this.hudCanvas = null;
      this.hudCtx = null;
      this.hudSig = "";
      this.engineIds = /* @__PURE__ */ new WeakMap();
      this.nextEngineId = 1;
    }
    engineId(eng) {
      let id = this.engineIds.get(eng);
      if (id === void 0) {
        id = this.nextEngineId++;
        this.engineIds.set(eng, id);
      }
      return id;
    }
    signature(app, eng) {
      const animated = !!app.hover || !!app.selectedUnit || !!app.targetingSupport || app.shovelMode || !!app.banner || !!app.toast;
      const tb = Math.floor(app.t * (animated ? 30 : 15));
      const cleared = Object.keys(app.save.cleared).sort().map((id) => `${id}${app.save.cleared[id]?.stars ?? 0}`).join(",");
      let alive = 0;
      for (const e of eng.enemies) if (!e.dead) alive++;
      let boss = "";
      for (const e of eng.enemies) {
        if (!e.dead && e.type === "boss") {
          boss = `${Math.ceil(e.hp)}/${Math.ceil(e.maxHp)}/${e.phase}`;
          break;
        }
      }
      let cds = "";
      for (const lay of UNIT_CARDS) {
        const c = eng.getCard(lay.unit);
        cds += `${c && c.cd > 1e-3 ? Math.ceil(c.cd * 10) : 0},`;
      }
      for (const lay of SUPPORT_CARDS) {
        const s2 = eng.getSupport(lay.support);
        cds += `${s2 && s2.cd > 1e-3 ? Math.ceil(s2.cd * 10) : 0},`;
      }
      const pressed = app.pressed ? `${app.pressed.key}@${Math.floor(app.pressed.t * 20)}` : "";
      const cell = app.selectedCell ? `${app.selectedCell.row}:${app.selectedCell.col}` : "";
      const info = app.selectedInfo ? `${Math.ceil(app.selectedInfo.hp)}/${app.selectedInfo.maxHp}` : "";
      const banner = app.banner ? `${app.banner.title}|${app.banner.sub}|${app.banner.color}|${Math.floor(app.banner.t * 30)}` : "";
      return `h2|${this.engineId(eng)}|${tb}|${hitKey(app.hover)}|${pressed}|${app.selectedUnit ?? ""}|${app.targetingSupport ?? ""}|${app.shovelMode ? 1 : 0}|${cell}|${info}|${app.hint ?? ""}|${banner}|${app.toast && app.toast.t < app.toast.dur ? 1 : 0}|${eng.funds}|${eng.wavesStarted}|${Math.floor(eng.time * 15)}|${eng.level.id}|${cleared}|${alive}|${boss}|${cds}`;
    }
    draw(ctx, app) {
      if (!app.engine) return;
      const eng = app.engine;
      if (!this.hudCanvas) {
        this.hudCanvas = document.createElement("canvas");
        this.hudCanvas.width = W;
        this.hudCanvas.height = H;
        this.hudCtx = this.hudCanvas.getContext("2d");
        this.hudSig = "";
      }
      const sig = this.signature(app, eng);
      if (sig !== this.hudSig && this.hudCtx) {
        const hctx = this.hudCtx;
        hctx.setTransform(1, 0, 0, 1, 0, 0);
        hctx.globalAlpha = 1;
        hctx.globalCompositeOperation = "source-over";
        hctx.shadowColor = "transparent";
        hctx.shadowBlur = 0;
        hctx.shadowOffsetX = 0;
        hctx.shadowOffsetY = 0;
        hctx.clearRect(0, 0, W, H);
        const t = app.t;
        hctx.save();
        this.drawTopBar(hctx, app, eng, t);
        this.drawBossBar(hctx, eng, t);
        drawBanner(hctx, app);
        this.drawDock(hctx, app, eng, t);
        this.drawTooltip(hctx, app, eng);
        this.drawHint(hctx, app);
        hctx.restore();
        this.hudSig = sig;
      }
      ctx.save();
      ctx.drawImage(this.hudCanvas, 0, 0, W, H);
      ctx.restore();
    }
    drawTopBar(ctx, app, eng, t) {
      const level = eng.level;
      const accent = level.accent;
      const g = ctx.createLinearGradient(0, 0, 0, 76);
      g.addColorStop(0, "rgba(4,8,12,0.96)");
      g.addColorStop(0.72, "rgba(5,9,14,0.86)");
      g.addColorStop(1, "rgba(5,9,14,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, 76);
      const lg = ctx.createLinearGradient(0, 0, W, 0);
      lg.addColorStop(0, rgba(accent, 0.7));
      lg.addColorStop(0.35, "rgba(150,195,230,0.22)");
      lg.addColorStop(1, "rgba(150,195,230,0.1)");
      ctx.fillStyle = lg;
      ctx.fillRect(0, 67, W, 1.5);
      const code = level.endless ? "ENDLESS" : `OP-0${level.index}`;
      ctx.fillStyle = accent;
      ctx.fillRect(24, 16, 4, 16);
      txt(ctx, `${code} \xB7 ${level.codename}`, 36, 29, {
        size: 14,
        weight: 700,
        font: FONT_TECH,
        color: accent,
        letterSpacing: 1.6
      });
      txt(ctx, level.name, 24, 57, {
        size: 29,
        weight: 400,
        font: FONT_DISPLAY,
        color: "#f3f7fb",
        shadow: "rgba(0,0,0,0.6)",
        shadowBlur: 8
      });
      const nw = measure(ctx, level.name, 29, 400, FONT_DISPLAY);
      ctx.fillStyle = "rgba(170,200,225,0.4)";
      ctx.fillRect(24 + nw + 12, 40, 1, 18);
      txt(ctx, level.en.split(" ").slice(-2).join(" "), 24 + nw + 22, 54, {
        size: 13,
        weight: 600,
        font: FONT_TECH,
        color: "rgba(165,190,212,0.7)",
        letterSpacing: 1.4
      });
      const mx = 452;
      const my = 8;
      const mw = 716;
      const mh = 52;
      fillRR(ctx, mx, my, mw, mh, 10, "rgba(8,13,19,0.78)");
      strokeRR(ctx, mx, my, mw, mh, 10, "rgba(150,195,230,0.14)", 1.2);
      fillRR(ctx, mx, my, 4, mh, 2, accent);
      const total = eng.totalWaves;
      const cur = clamp2(eng.wavesStarted, 1, total);
      const pad = (n2) => String(n2).padStart(2, "0");
      txt(ctx, "WAVE", mx + 20, my + 18, { size: 11, weight: 700, font: FONT_TECH, color: "rgba(160,185,208,0.7)", letterSpacing: 2 });
      const numW = txt(ctx, pad(cur), mx + 20, my + 43, { size: 27, weight: 700, font: FONT_TECH, color: "#ffd479" });
      txt(ctx, `/ ${pad(total)}`, mx + 20 + numW + 6, my + 42, { size: 15, weight: 600, font: FONT_TECH, color: "rgba(160,185,208,0.75)" });
      const tx0 = mx + 132;
      const tx1 = mx + mw - 22;
      const trackW = tx1 - tx0;
      const ty = my + 36;
      let alive = 0;
      for (const e of eng.enemies) if (!e.dead) alive++;
      const nwi = eng.nextWaveIn() ?? 0;
      const allStarted = eng.waveIndex + 1 >= total;
      const leftLabel = allStarted ? "\u6700\u7EC8\u6CE2\u6B21 \xB7 \u6E05\u9664\u6B8B\u654C" : nwi > 0 ? `\u4E0B\u4E00\u6CE2  ${formatTime(nwi)}` : "\u654C\u519B\u6B63\u5728\u903C\u8FD1";
      txt(ctx, leftLabel, tx0, my + 19, { size: 14, weight: 600, font: FONT_BODY, color: allStarted ? "#ffcf8a" : "rgba(210,224,238,0.86)" });
      txt(ctx, `\u573A\u4E0A\u654C\u519B ${alive}`, tx1, my + 19, { size: 14, weight: 600, font: FONT_BODY, color: "rgba(210,224,238,0.8)", align: "right" });
      fillRR(ctx, tx0, ty, trackW, 6, 3, "rgba(255,255,255,0.1)");
      const lastAt = Math.max(1, eng.plan.lastWaveAt);
      const frac = clamp2(eng.time / lastAt, 0, 1);
      if (frac > 2e-3) {
        const fg = ctx.createLinearGradient(tx0, 0, tx1, 0);
        fg.addColorStop(0, rgba(accent, 0.9));
        fg.addColorStop(1, "#ffd479");
        fillRR(ctx, tx0, ty, trackW * frac, 6, 3, fg);
      }
      for (const w of eng.plan.waves) {
        const p = clamp2(w.startAt / lastAt, 0, 1);
        const px2 = tx0 + p * trackW;
        const passed = eng.time >= w.startAt;
        if (w.boss) {
          ctx.save();
          ctx.translate(px2, ty + 3);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = passed ? "#ff8a7a" : "#ff5746";
          ctx.fillRect(-4.5, -4.5, 9, 9);
          ctx.strokeStyle = "rgba(10,6,6,0.8)";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(-4.5, -4.5, 9, 9);
          ctx.restore();
        } else if (w.flag) {
          ctx.strokeStyle = passed ? "#ffe2ad" : "#ffb23e";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px2, ty - 7);
          ctx.lineTo(px2, ty + 5);
          ctx.stroke();
          ctx.fillStyle = passed ? "#ffe2ad" : "#ffb23e";
          ctx.beginPath();
          ctx.moveTo(px2, ty - 7);
          ctx.lineTo(px2 + 9, ty - 4);
          ctx.lineTo(px2, ty - 1);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = passed ? "rgba(255,220,160,0.75)" : "rgba(255,255,255,0.26)";
          ctx.fillRect(px2 - 1, ty - 3, 2, 12);
        }
      }
      const px = tx0 + trackW * frac;
      ctx.save();
      ctx.shadowColor = "#ffd479";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#fff7e2";
      ctx.beginPath();
      ctx.arc(px, ty + 3, 4.6, 0, TAU);
      ctx.fill();
      ctx.restore();
      const fx = 1190;
      const fw = 318;
      fillRR(ctx, fx, my, fw, mh, 10, "rgba(8,13,19,0.78)");
      strokeRR(ctx, fx, my, fw, mh, 10, "rgba(255,180,90,0.2)", 1.2);
      const cg = ctx.createLinearGradient(fx + 20, my + 10, fx + 50, my + 42);
      cg.addColorStop(0, "#ffe9a8");
      cg.addColorStop(0.5, "#ffb23e");
      cg.addColorStop(1, "#e2821c");
      ctx.save();
      ctx.shadowColor = "rgba(255,178,62,0.5)";
      ctx.shadowBlur = 10;
      ctx.fillStyle = cg;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + Math.PI / 6;
        const px2 = fx + 36 + Math.cos(a) * 16;
        const py2 = my + 26 + Math.sin(a) * 16;
        if (i === 0) ctx.moveTo(px2, py2);
        else ctx.lineTo(px2, py2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(90,50,10,0.55)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      txt(ctx, "$", fx + 36, my + 33, { size: 21, weight: 700, font: FONT_TECH, color: "#3a2208", align: "center" });
      txt(ctx, "\u519B\u8D39  FUNDS", fx + 62, my + 19, { size: 11, weight: 700, font: FONT_TECH, color: "rgba(200,180,150,0.72)", letterSpacing: 1.6 });
      txt(ctx, formatMoney(eng.funds), fx + fw - 16, my + 44, {
        size: 31,
        weight: 700,
        font: FONT_TECH,
        color: "#ffd479",
        align: "right",
        shadow: "rgba(0,0,0,0.5)",
        shadowBlur: 6
      });
      const hit = { kind: "top-pause" };
      const hov = isHoverHit(app, hit);
      const down = isPressed(app, hit);
      fillRR(ctx, TOP_PAUSE.x, TOP_PAUSE.y, TOP_PAUSE.w, TOP_PAUSE.h, 10, hov ? "rgba(255,178,62,0.2)" : "rgba(8,13,19,0.78)");
      strokeRR(ctx, TOP_PAUSE.x, TOP_PAUSE.y, TOP_PAUSE.w, TOP_PAUSE.h, 10, hov ? "rgba(255,200,120,0.75)" : "rgba(150,195,230,0.2)", 1.3);
      ctx.fillStyle = hov ? "#ffd479" : "#dce8f2";
      const pcx = TOP_PAUSE.x + TOP_PAUSE.w / 2 + (down ? 1 : 0);
      const pcy = TOP_PAUSE.y + TOP_PAUSE.h / 2 + (down ? 1 : 0);
      ctx.fillRect(pcx - 8, pcy - 9, 5.5, 18);
      ctx.fillRect(pcx + 2.5, pcy - 9, 5.5, 18);
    }
    drawBossBar(ctx, eng, t) {
      let boss = null;
      for (const e of eng.enemies) if (!e.dead && e.type === "boss") {
        boss = e;
        break;
      }
      if (!boss) return;
      const x = 540;
      const y = 72;
      const w = 520;
      const h = 50;
      fillRR(ctx, x, y, w, h, 8, "rgba(10,6,8,0.78)");
      strokeRR(ctx, x, y, w, h, 8, "rgba(255,87,70,0.35)", 1.2);
      txt(ctx, "\u5229\u7EF4\u5766", x + 14, y + 22, { size: 20, weight: 400, font: FONT_DISPLAY, color: "#ffd9d2" });
      txt(ctx, "LEVIATHAN", x + 82, y + 21, { size: 12, weight: 700, font: FONT_TECH, color: "rgba(255,150,135,0.85)", letterSpacing: 2 });
      for (let i = 0; i < 3; i++) {
        const px = x + w - 18 - (2 - i) * 20;
        const active = boss.phase >= i + 1;
        ctx.save();
        ctx.translate(px, y + 16);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = active ? "#ff6a58" : "rgba(255,255,255,0.14)";
        ctx.fillRect(-4, -4, 8, 8);
        ctx.restore();
      }
      const bx = x + 14;
      const by = y + 30;
      const bw = w - 28;
      const bh = 11;
      fillRR(ctx, bx, by, bw, bh, 4, "rgba(255,255,255,0.1)");
      const k = clamp2(boss.hp / boss.maxHp, 0, 1);
      if (k > 4e-3) {
        const fg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        fg.addColorStop(0, "#ff5746");
        fg.addColorStop(0.6, "#ff7a3c");
        fg.addColorStop(1, "#ffb23e");
        fillRR(ctx, bx, by, Math.max(4, bw * k), bh, 4, fg);
        ctx.save();
        fillRR(ctx, bx, by, Math.max(4, bw * k), 4, 2, "rgba(255,255,255,0.25)");
        ctx.restore();
      }
      ctx.fillStyle = "rgba(12,8,10,0.8)";
      for (const frac of [0.33, 0.66]) ctx.fillRect(bx + bw * frac - 1, by - 1, 2, bh + 2);
      txt(ctx, `${formatMoney(Math.ceil(boss.hp))} / ${formatMoney(boss.maxHp)}`, x + w / 2, by + 9.5, {
        size: 12,
        weight: 700,
        font: FONT_TECH,
        color: "#fff3ec",
        align: "center",
        baseline: "middle",
        stroke: "rgba(10,6,8,0.85)",
        strokeWidth: 3
      });
      void t;
    }
    drawDock(ctx, app, eng, t) {
      const g = ctx.createLinearGradient(0, 742, 0, H);
      g.addColorStop(0, "rgba(5,9,13,0)");
      g.addColorStop(0.16, "rgba(5,9,13,0.92)");
      g.addColorStop(1, "rgba(3,6,10,0.99)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 742, W, H - 742);
      ctx.save();
      ctx.globalAlpha = 0.5;
      const lg = ctx.createLinearGradient(0, 0, W, 0);
      lg.addColorStop(0, "rgba(255,178,62,0)");
      lg.addColorStop(0.08, "rgba(255,178,62,0.6)");
      lg.addColorStop(0.5, "rgba(150,195,230,0.35)");
      lg.addColorStop(0.92, "rgba(255,178,62,0.6)");
      lg.addColorStop(1, "rgba(255,178,62,0)");
      ctx.fillStyle = lg;
      ctx.fillRect(0, 745, W, 1.5);
      ctx.restore();
      ctx.fillStyle = "rgba(150,195,230,0.16)";
      ctx.fillRect(1138, 756, 1, 136);
      for (const lay of UNIT_CARDS) this.drawUnitCard(ctx, app, eng, lay, t);
      for (const lay of SUPPORT_CARDS) this.drawSupportCard(ctx, app, eng, lay, t);
    }
    drawUnitCard(ctx, app, eng, lay, t) {
      const def = UNIT_DEFS[lay.unit];
      const r = lay.rect;
      const hit = { kind: "unit-card", unit: lay.unit };
      const hover = isHoverHit(app, hit);
      const down = isPressed(app, hit);
      const locked = !isUnlockTierAvailable(app.save, def.unlockLevel);
      const card = eng.getCard(lay.unit);
      const cd = card ? card.cd : 0;
      const cdK = clamp2(cd / Math.max(0.01, def.cooldown), 0, 1);
      const ready = cd <= 1e-3;
      const afford = eng.funds >= def.cost;
      const canUse = !locked && ready && afford;
      const selected = !!app.selectedUnit && app.selectedUnit === lay.unit && !locked;
      const targeting = app.targetingSupport !== null || app.shovelMode;
      const lift = selected ? 4 : hover && !down ? 2 : down ? 1 : 0;
      const x = r.x;
      const y = r.y - lift;
      const w = r.w;
      const h = r.h;
      const ix = x + 24;
      const iy = y + 35;
      const tx = x + 57;
      ctx.save();
      if (selected) {
        ctx.shadowColor = "rgba(255,178,62,0.75)";
        ctx.shadowBlur = 18;
      } else if (hover && !locked) {
        ctx.shadowColor = rgba(def.accent, 0.45);
        ctx.shadowBlur = 12;
      } else {
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 8;
      }
      ctx.shadowOffsetY = selected ? 2 : 3;
      fillRR(ctx, x, y, w, h, 8, "#0a1017");
      ctx.restore();
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, selected ? "#253549" : hover && !locked ? "#1c2b3c" : "#15212e");
      bg.addColorStop(0.6, selected ? "#132030" : "#0d1722");
      bg.addColorStop(1, "#070c12");
      fillRR(ctx, x, y, w, h, 8, bg);
      const tg = ctx.createLinearGradient(x, y, x + 56, y + h);
      tg.addColorStop(0, rgba(def.accent, selected ? 0.26 : locked ? 0.04 : 0.15));
      tg.addColorStop(1, rgba(def.accent, 0));
      fillRR(ctx, x, y, 56, h, 8, tg);
      if (selected) {
        strokeRR(ctx, x, y, w, h, 8, "#ffc568", 2.4);
        strokeRR(ctx, x + 2, y + 2, w - 4, h - 4, 6, "rgba(255,225,170,0.32)", 1);
      } else if (hover && !locked) {
        strokeRR(ctx, x, y, w, h, 8, rgba(def.accent, 0.85), 1.6);
      } else {
        strokeRR(ctx, x, y, w, h, 8, "rgba(150,195,230,0.16)", 1.2);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 1.5);
      ctx.lineTo(x + w - 8, y + 1.5);
      ctx.stroke();
      const iconAlpha = locked ? 0.22 : canUse ? 1 : 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 2, y + 3, 52, h - 6);
      ctx.clip();
      drawUnitIconSafe(ctx, lay.unit, ix, iy, 42, hover || selected ? t * 1.8 : 0, iconAlpha);
      ctx.restore();
      if (locked) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, "rgba(4,7,11,0.5)");
        this.drawLock(ctx, ix, iy - 1, 8, "rgba(190,210,228,0.75)");
        txt(ctx, def.name, tx, y + 27, {
          size: 14,
          weight: 400,
          font: FONT_DISPLAY,
          color: "#70808f",
          maxWidth: w - 61
        });
        txt(ctx, "\u672A\u89E3\u9501", tx, y + 49, {
          size: 12,
          weight: 500,
          font: FONT_BODY,
          color: "rgba(150,170,190,0.7)"
        });
        return;
      }
      if (!ready) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, `rgba(4,8,12,${0.18 + 0.32 * cdK})`);
      } else if (!afford) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, "rgba(4,8,12,0.3)");
      }
      keyCap(ctx, x + 5, y + 5, 19, 16, lay.hotkey, selected);
      txt(ctx, def.name, tx, y + 27, {
        size: 14,
        weight: 400,
        font: FONT_DISPLAY,
        color: selected ? "#fff5e2" : "#e8f0f7",
        maxWidth: w - 61
      });
      const costColor = afford ? "#ffd479" : "#ff8a7c";
      txt(ctx, `$${def.cost}`, tx, y + 50, {
        size: 15,
        weight: 700,
        font: FONT_TECH,
        color: costColor
      });
      if (!ready) {
        txt(ctx, `${cd.toFixed(1)}s`, x + w - 7, y + 50, {
          size: 12,
          weight: 700,
          font: FONT_TECH,
          color: "#ffcf7a",
          align: "right"
        });
        fillRR(ctx, x + 7, y + h - 6, w - 14, 3, 1.5, "rgba(255,255,255,0.08)");
        fillRR(ctx, x + 7, y + h - 6, Math.max(3, (w - 14) * cdK), 3, 1.5, "rgba(255,178,62,0.85)");
      }
      if (canUse) {
        const ag = ctx.createLinearGradient(x, 0, x + w, 0);
        ag.addColorStop(0, rgba(def.accent, 0.25));
        ag.addColorStop(0.5, def.accent);
        ag.addColorStop(1, rgba(def.accent, 0.25));
        ctx.save();
        rr(ctx, x + 7, y + h - 4, w - 14, 2.5, 1.25);
        ctx.clip();
        ctx.fillStyle = ag;
        ctx.fillRect(x, y + h - 5, w, 6);
        ctx.restore();
      }
      if (targeting && !selected) {
        fillRR(ctx, x, y, w, h, 8, "rgba(4,8,12,0.35)");
      }
    }
    supportHint(id) {
      if (id === "airstrike") return "\u6307\u5B9A\u533A\u57DF \xB7 4 \u679A\u822A\u5F39";
      if (id === "emp") return "\u5168\u573A\u762B\u75EA 4.5 \u79D2";
      if (id === "repair") return "\u5168\u4F53\u4FEE\u590D 50%";
      return "\u8FD4\u8FD8 50% \u519B\u8D39";
    }
    drawSupportCard(ctx, app, eng, lay, t) {
      const def = SUPPORT_DEFS[lay.support];
      const r = lay.rect;
      const hit = { kind: "support-card", support: lay.support };
      const hover = isHoverHit(app, hit);
      const down = isPressed(app, hit);
      const locked = !isUnlockTierAvailable(app.save, def.unlockLevel);
      const st = eng.getSupport(lay.support);
      const cd = st ? st.cd : 0;
      const cdMax = Math.max(0.01, def.cooldown);
      const cdK = clamp2(cd / cdMax, 0, 1);
      const ready = cd <= 1e-3;
      const isShovel = lay.support === "shovel";
      const afford = isShovel || eng.funds >= def.cost;
      const canUse = !locked && ready && (isShovel || afford);
      const active = lay.support === "airstrike" && app.targetingSupport === "airstrike" || isShovel && app.shovelMode;
      const lift = active ? 4 : hover && !down ? 2 : down ? 1 : 0;
      const x = r.x;
      const y = r.y - lift;
      const w = r.w;
      const h = r.h;
      const ix = x + 30;
      const iy = y + 35;
      const tx = x + 58;
      const col = def.accent;
      ctx.save();
      if (active) {
        ctx.shadowColor = rgba(col, 0.8);
        ctx.shadowBlur = 18;
      } else if (hover && !locked) {
        ctx.shadowColor = rgba(col, 0.4);
        ctx.shadowBlur = 12;
      } else {
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 8;
      }
      ctx.shadowOffsetY = active ? 2 : 3;
      fillRR(ctx, x, y, w, h, 8, "#0a1017");
      ctx.restore();
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, active ? "#243449" : hover && !locked ? "#1c2b3c" : "#15212e");
      bg.addColorStop(0.6, "#0d1722");
      bg.addColorStop(1, "#070c12");
      fillRR(ctx, x, y, w, h, 8, bg);
      const tg = ctx.createLinearGradient(x, y, x + 66, y + h);
      tg.addColorStop(0, rgba(col, active ? 0.26 : locked ? 0.03 : 0.14));
      tg.addColorStop(1, rgba(col, 0));
      fillRR(ctx, x, y, 66, h, 8, tg);
      if (active) {
        const pulse2 = 0.75 + 0.25 * Math.sin(t * 7);
        strokeRR(ctx, x, y, w, h, 8, rgba(col, pulse2), 2.4);
        strokeRR(ctx, x + 2, y + 2, w - 4, h - 4, 6, rgba(col, 0.32), 1);
      } else if (hover && !locked) {
        strokeRR(ctx, x, y, w, h, 8, rgba(col, 0.85), 1.6);
      } else {
        strokeRR(ctx, x, y, w, h, 8, "rgba(150,195,230,0.16)", 1.2);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 1.5);
      ctx.lineTo(x + w - 8, y + 1.5);
      ctx.stroke();
      drawSupportIcon(ctx, lay.support, ix, iy, 48, active || hover ? t * 2 : t * 0.6, locked ? 0.28 : canUse ? 1 : 0.55);
      if (locked) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, "rgba(4,7,11,0.5)");
        this.drawLock(ctx, ix, iy - 1, 8, "rgba(190,210,228,0.75)");
        txt(ctx, def.name, tx, y + 27, {
          size: 15,
          weight: 400,
          font: FONT_DISPLAY,
          color: "#70808f",
          maxWidth: w - 64
        });
        txt(ctx, `\u672A\u89E3\u9501 \xB7 \u901A\u5173 ${def.unlockLevel - 1} \u573A\u6218\u5F79`, tx, y + 49, {
          size: 11,
          weight: 500,
          font: FONT_BODY,
          color: "rgba(150,170,190,0.7)",
          maxWidth: w - 64
        });
        return;
      }
      if (!ready) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, `rgba(4,8,12,${0.15 + 0.3 * cdK})`);
      } else if (!afford) {
        fillRR(ctx, x + 1, y + 1, w - 2, h - 2, 7, "rgba(4,8,12,0.3)");
      }
      keyCap(ctx, x + 5, y + 5, 19, 16, lay.hotkey, active);
      const name = def.name;
      txt(ctx, name, tx, y + 27, {
        size: name.length >= 6 ? 14 : 16,
        weight: 400,
        font: FONT_DISPLAY,
        color: active ? "#fff5e2" : "#e8f0f7",
        maxWidth: w - 64
      });
      txt(ctx, this.supportHint(lay.support), tx, y + 49, {
        size: 11,
        weight: 500,
        font: FONT_BODY,
        color: "rgba(170,195,218,0.78)",
        maxWidth: w - 110
      });
      if (ready) {
        const costStr = isShovel ? "\u514D\u8D39" : `$${def.cost}`;
        txt(ctx, costStr, x + w - 9, y + 50, {
          size: isShovel ? 14 : 15,
          weight: 700,
          font: isShovel ? FONT_DISPLAY : FONT_TECH,
          color: isShovel ? "#8fe89a" : afford ? "#ffd479" : "#ff8a7c",
          align: "right"
        });
      } else {
        txt(ctx, `${cd.toFixed(1)}s`, x + w - 9, y + 50, {
          size: 12,
          weight: 700,
          font: FONT_TECH,
          color: "#ffcf7a",
          align: "right"
        });
        fillRR(ctx, x + 7, y + h - 6, w - 14, 3, 1.5, "rgba(255,255,255,0.08)");
        fillRR(ctx, x + 7, y + h - 6, Math.max(3, (w - 14) * cdK), 3, 1.5, rgba(col, 0.85));
      }
      if (canUse) {
        const ag = ctx.createLinearGradient(x, 0, x + w, 0);
        ag.addColorStop(0, rgba(col, 0.25));
        ag.addColorStop(0.5, col);
        ag.addColorStop(1, rgba(col, 0.25));
        ctx.save();
        rr(ctx, x + 7, y + h - 4, w - 14, 2.5, 1.25);
        ctx.clip();
        ctx.fillStyle = ag;
        ctx.fillRect(x, y + h - 5, w, 6);
        ctx.restore();
      }
    }
    drawLock(ctx, cx, cy, r, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.4, r * 0.62, Math.PI, 0);
      ctx.stroke();
      fillRR(ctx, cx - r, cy - r * 0.2, r * 2, r * 1.5, 3, color);
      ctx.fillStyle = "rgba(8,12,18,0.9)";
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.42, r * 0.2, 0, TAU);
      ctx.fill();
      ctx.fillRect(cx - r * 0.1, cy + r * 0.48, r * 0.2, r * 0.5);
      ctx.restore();
    }
    // -------------------------------------------------------------- tooltip
    drawTooltip(ctx, app, eng) {
      const r = TOOLTIP_RECT;
      const hover = app.hover;
      const isUnit = hover?.kind === "unit-card" && hover.unit;
      const isSupport = hover?.kind === "support-card" && hover.support;
      if (isUnit) {
        const def = UNIT_DEFS[hover.unit];
        const locked = !isUnlockTierAvailable(app.save, def.unlockLevel);
        this.tooltipFrame(ctx, r, def.accent, def.id);
        txt(ctx, def.name, r.x + 22, r.y + 34, { size: 28, weight: 400, font: FONT_DISPLAY, color: "#f6fafd" });
        const nw = measure(ctx, def.name, 28, 400, FONT_DISPLAY);
        txt(ctx, def.en, r.x + 34 + nw, r.y + 31, { size: 14, weight: 700, font: FONT_TECH, color: def.accent, letterSpacing: 1.6 });
        txt(ctx, def.role, r.x + r.w - 20, r.y + 30, { size: 13, weight: 600, font: FONT_BODY, color: "rgba(180,200,220,0.8)", align: "right" });
        wrapText(ctx, def.desc, r.x + 22, r.y + 58, r.w - 44, 21, { size: 15, weight: 500, font: FONT_BODY, color: "rgba(214,226,238,0.92)" }, 2);
        const chipsOut = [`\u9020\u4EF7 $${def.cost}`, `\u51B7\u5374 ${def.cooldown}\u79D2`, ...def.stats.map((s2) => `${s2.label} ${s2.value}`)];
        if (locked) {
          txt(ctx, `${unlockHint(def.unlockLevel)}\uFF08\u8FD8\u9700\u901A\u5173 ${def.unlockLevel - 1} \u573A\u6218\u5F79\uFF09`, r.x + 22, r.y + 128, {
            size: 16,
            weight: 600,
            font: FONT_BODY,
            color: "#ffb08a"
          });
        } else {
          this.drawChipRow(ctx, r.x + 22, r.y + 114, r.w - 44, chipsOut, def.accent);
        }
        return;
      }
      if (isSupport) {
        const def = SUPPORT_DEFS[hover.support];
        const locked = !isUnlockTierAvailable(app.save, def.unlockLevel);
        this.tooltipFrame(ctx, r, def.accent, null);
        txt(ctx, def.name, r.x + 22, r.y + 34, { size: 28, weight: 400, font: FONT_DISPLAY, color: "#f6fafd" });
        const nw = measure(ctx, def.name, 28, 400, FONT_DISPLAY);
        txt(ctx, def.en, r.x + 34 + nw, r.y + 31, { size: 14, weight: 700, font: FONT_TECH, color: def.accent, letterSpacing: 1.6 });
        const tag = def.id === "shovel" ? "\u70B9\u51FB\u5DF2\u90E8\u7F72\u5355\u4F4D\u64A4\u4E0B" : def.targeted ? "\u70B9\u51FB\u573A\u5730\u6307\u5B9A\u76EE\u6807" : "\u70B9\u51FB\u7ACB\u5373\u91CA\u653E";
        txt(ctx, tag, r.x + r.w - 20, r.y + 30, { size: 13, weight: 600, font: FONT_BODY, color: "rgba(180,200,220,0.8)", align: "right" });
        wrapText(ctx, def.desc, r.x + 22, r.y + 58, r.w - 44, 21, { size: 15, weight: 500, font: FONT_BODY, color: "rgba(214,226,238,0.92)" }, 2);
        const chipsOut = def.id === "shovel" ? ["\u8FD4\u8FD8 50% \u519B\u8D39", "\u65E0\u51B7\u5374", "\u5FEB\u6377\u952E X"] : [`\u9020\u4EF7 $${def.cost}`, `\u51B7\u5374 ${def.cooldown}\u79D2`, `\u5FEB\u6377\u952E ${def.hotkey}`];
        if (locked) {
          txt(ctx, `${unlockHint(def.unlockLevel)}\uFF08\u8FD8\u9700\u901A\u5173 ${def.unlockLevel - 1} \u573A\u6218\u5F79\uFF09`, r.x + 22, r.y + 128, {
            size: 16,
            weight: 600,
            font: FONT_BODY,
            color: "#ffb08a"
          });
        } else {
          this.drawChipRow(ctx, r.x + 22, r.y + 114, r.w - 44, chipsOut, def.accent);
        }
        return;
      }
      if (app.selectedInfo) {
        const info = app.selectedInfo;
        const def = UNIT_DEFS[info.unitId];
        this.tooltipFrame(ctx, r, def.accent, null);
        txt(ctx, info.name, r.x + 22, r.y + 34, { size: 28, weight: 400, font: FONT_DISPLAY, color: "#f6fafd" });
        const nw = measure(ctx, info.name, 28, 400, FONT_DISPLAY);
        txt(ctx, "UNIT STATUS", r.x + 34 + nw, r.y + 31, { size: 14, weight: 700, font: FONT_TECH, color: def.accent, letterSpacing: 1.6 });
        txt(ctx, info.role, r.x + r.w - 20, r.y + 30, { size: 13, weight: 600, font: FONT_BODY, color: "rgba(180,200,220,0.8)", align: "right" });
        const bx = r.x + 22;
        const by = r.y + 54;
        const bw = 250;
        fillRR(ctx, bx, by, bw, 12, 5, "rgba(255,255,255,0.1)");
        const k = clamp2(info.hp / Math.max(1, info.maxHp), 0, 1);
        const col = k > 0.5 ? "#8fe89a" : k > 0.25 ? "#ffb23e" : "#ff6a58";
        if (k > 0.01) fillRR(ctx, bx, by, Math.max(4, bw * k), 12, 5, col);
        txt(ctx, `${Math.ceil(info.hp)} / ${info.maxHp}`, bx + bw + 12, by + 11, { size: 16, weight: 700, font: FONT_TECH, color: "#e9f2fa" });
        txt(ctx, "\u8010\u4E45", bx, by - 6, { size: 12, weight: 600, font: FONT_BODY, color: "rgba(170,195,218,0.7)" });
        wrapText(ctx, `\u70B9\u51FB\u300C\u56DE\u6536\u300D\u5361\uFF08X\uFF09\u540E\u518D\u70B9\u51FB\u8BE5\u5355\u4F4D\uFF0C\u53EF\u64A4\u4E0B\u5E76\u8FD4\u8FD8 $${info.refund} \u519B\u8D39\u3002`, r.x + 22, r.y + 96, r.w - 44, 21, { size: 15, weight: 500, font: FONT_BODY, color: "rgba(214,226,238,0.9)" }, 2);
        const chipsOut = [`\u56DE\u6536\u8FD4\u8FD8 $${info.refund}`, ...def.stats.map((s2) => `${s2.label} ${s2.value}`)];
        this.drawChipRow(ctx, r.x + 22, r.y + 132, r.w - 44, chipsOut, def.accent);
        return;
      }
    }
    tooltipFrame(ctx, r, accent, _icon) {
      glassPanel(ctx, r, {
        accent,
        cut: 12,
        fillTop: "rgba(14,22,32,0.97)",
        fillBot: "rgba(7,11,17,0.98)",
        border: rgba(accent, 0.3),
        glowColor: "rgba(0,0,0,0.55)",
        brackets: true
      });
    }
    drawChipRow(ctx, x, y, maxW, chips, accent) {
      let cx = x;
      for (const s2 of chips) {
        ctx.save();
        ctx.font = `600 13px ${FONT_BODY}`;
        const tw = ctx.measureText(s2).width;
        ctx.restore();
        const w = tw + 16;
        if (cx + w > x + maxW) break;
        fillRR(ctx, cx, y - 10, w, 22, 5, "rgba(255,255,255,0.06)");
        strokeRR(ctx, cx, y - 10, w, 22, 5, rgba(accent, 0.28), 1);
        txt(ctx, s2, cx + 8, y + 5, { size: 13, weight: 600, font: FONT_BODY, color: "rgba(225,236,246,0.92)" });
        cx += w + 6;
      }
    }
    drawHint(ctx, app) {
      const toastOn = !!app.toast && app.toast.t < app.toast.dur;
      let text = app.hint;
      if (app.screen !== "game" || app.modal !== "none") return;
      if (toastOn) return;
      if (app.targetingSupport === "airstrike") {
        text = "\u7A7A\u88AD\u5DF2\u5C31\u7EEA\uFF1A\u5DE6\u952E\u70B9\u51FB\u654C\u519B\u5BC6\u96C6\u5904\u547C\u53EB\u5730\u6BEF\u5F0F\u8F70\u70B8 \xB7 \u53F3\u952E / Esc \u53D6\u6D88";
      } else if (app.shovelMode) {
        text = "\u56DE\u6536\u6A21\u5F0F\uFF1A\u70B9\u51FB\u4E00\u4E2A\u5DF2\u90E8\u7F72\u7684\u5355\u4F4D\u5C06\u5176\u64A4\u4E0B\u5E76\u8FD4\u8FD8 50% \u519B\u8D39 \xB7 \u53F3\u952E / Esc \u53D6\u6D88";
      }
      if (!text) return;
      ctx.save();
      ctx.font = `500 15px ${FONT_BODY}`;
      const tw = ctx.measureText(text).width;
      const w = tw + 52;
      const x = W / 2 - w / 2;
      const y = 730;
      fillRR(ctx, x, y, w, 26, 6, "rgba(6,10,15,0.72)");
      ctx.fillStyle = "rgba(255,178,62,0.9)";
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 13);
      ctx.lineTo(x + 21, y + 8);
      ctx.lineTo(x + 26, y + 13);
      ctx.lineTo(x + 21, y + 18);
      ctx.closePath();
      ctx.fill();
      txt(ctx, text, x + 34, y + 18, { size: 15, weight: 500, font: FONT_BODY, color: "rgba(228,238,247,0.94)" });
      ctx.restore();
    }
    // ---------------------------------------------------------------- pause
    drawPause(ctx, app) {
      ctx.save();
      ctx.fillStyle = "rgba(2,5,9,0.66)";
      ctx.fillRect(0, 0, W, H);
      const r = { x: PAUSE_PANEL.x, y: PAUSE_PANEL.y, w: PAUSE_PANEL.w, h: PAUSE_PANEL.h };
      glassPanel(ctx, r, { accent: "#ffb23e", brackets: true, glowColor: "rgba(0,0,0,0.6)" });
      const cx = r.x + r.w / 2;
      txt(ctx, "OPERATION PAUSED", cx, r.y + 36, { size: 14, weight: 700, font: FONT_TECH, color: "#ffb23e", align: "center", letterSpacing: 4 });
      txt(ctx, "\u6218\u672F\u6682\u505C", cx, r.y + 80, { size: 42, weight: 400, font: FONT_DISPLAY, color: "#f5f9fc", align: "center" });
      const eng = app.engine;
      if (eng) {
        const level = eng.level;
        const code = level.endless ? "ENDLESS" : `OP-0${level.index}`;
        txt(ctx, `${code} \xB7 ${level.name} \xB7 \u7B2C ${clamp2(eng.wavesStarted, 1, eng.totalWaves)}/${eng.totalWaves} \u6CE2 \xB7 \u51FB\u6BC1 ${eng.stats.kills}`, cx, r.y + 112, {
          size: 15,
          weight: 500,
          font: FONT_BODY,
          color: "rgba(190,208,226,0.82)",
          align: "center"
        });
      }
      line(ctx, r.x + 36, r.y + 128, r.x + r.w - 36, r.y + 128, "rgba(150,195,230,0.16)", 1);
      for (const b of PAUSE_BUTTONS) {
        const hit = { kind: "pause-" + b.id };
        drawButton(ctx, app, b.rect, hit, {
          label: b.label,
          sub: b.sub,
          tone: b.primary ? "primary" : b.id === "quit" ? "danger" : "ghost",
          align: "center",
          size: b.primary ? 28 : 25,
          subRight: true
        });
      }
      ctx.restore();
    }
    // -------------------------------------------------------------- settings
    drawSettings(ctx, app) {
      ctx.save();
      ctx.fillStyle = "rgba(2,5,9,0.72)";
      ctx.fillRect(0, 0, W, H);
      const r = { x: SETTINGS_PANEL.x, y: SETTINGS_PANEL.y, w: SETTINGS_PANEL.w, h: SETTINGS_PANEL.h };
      glassPanel(ctx, r, { accent: "#ffb23e", brackets: true, glowColor: "rgba(0,0,0,0.65)" });
      txt(ctx, "SYSTEM SETTINGS", r.x + 48, r.y + 40, { size: 14, weight: 700, font: FONT_TECH, color: "#ffb23e", letterSpacing: 4 });
      txt(ctx, "\u7CFB\u7EDF\u8BBE\u7F6E", r.x + 48, r.y + 82, { size: 38, weight: 400, font: FONT_DISPLAY, color: "#f5f9fc" });
      txt(ctx, "\u66F4\u6539\u5373\u65F6\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58", r.x + r.w - 48, r.y + 78, { size: 14, weight: 500, font: FONT_BODY, color: "rgba(170,192,214,0.72)", align: "right" });
      line(ctx, r.x + 44, r.y + 98, r.x + r.w - 44, r.y + 98, "rgba(150,195,230,0.16)", 1);
      const s2 = app.save.settings;
      for (const row of SETTINGS_ROWS) {
        const on = !!s2[row.field];
        const isSlider = row.kind === "slider";
        txt(ctx, row.label, r.x + 48, row.rowY + 23, { size: 21, weight: 600, font: FONT_BODY, color: "#e9f1f8" });
        txt(ctx, row.desc, r.x + 48, row.rowY + 43, { size: 14, weight: 500, font: FONT_BODY, color: "rgba(160,182,205,0.72)" });
        line(ctx, r.x + 44, row.rowY + 55, r.x + r.w - 44, row.rowY + 55, "rgba(150,195,230,0.07)", 1);
        if (isSlider) {
          const hit = { kind: "settings-slider", key: row.field };
          const hov = isHoverHit(app, hit);
          const c = row.control;
          const tw = SLIDER_W;
          const cy = c.y + c.h / 2;
          const v = clamp2(Number(s2[row.field]), 0, 1);
          const disabled = !on;
          ctx.save();
          if (disabled) ctx.globalAlpha *= 0.45;
          fillRR(ctx, c.x, cy - 3, tw, 6, 3, "rgba(255,255,255,0.12)");
          const fw = Math.max(0, tw * v);
          if (fw > 1) {
            const fg = ctx.createLinearGradient(c.x, 0, c.x + tw, 0);
            fg.addColorStop(0, "#ff9b2b");
            fg.addColorStop(1, "#ffd479");
            fillRR(ctx, c.x, cy - 3, fw, 6, 3, fg);
          }
          const kx = c.x + tw * v;
          ctx.shadowColor = hov ? "rgba(255,190,90,0.7)" : "rgba(0,0,0,0.5)";
          ctx.shadowBlur = hov ? 12 : 6;
          ctx.fillStyle = "#fff3dc";
          ctx.beginPath();
          ctx.arc(kx, cy, hov ? 11 : 9.5, 0, TAU);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#ffb23e";
          ctx.beginPath();
          ctx.arc(kx, cy, 4.5, 0, TAU);
          ctx.fill();
          ctx.fillStyle = "rgba(160,185,210,0.35)";
          for (let i = 1; i < 4; i++) ctx.fillRect(c.x + tw * i / 4 - 0.5, cy + 9, 1, 4);
          ctx.restore();
          txt(ctx, `${Math.round(v * 100)}%`, c.x + tw + 14, cy + 6, {
            size: 18,
            weight: 700,
            font: FONT_TECH,
            color: disabled ? "rgba(160,180,200,0.45)" : "#ffd479"
          });
        } else {
          const hit = { kind: "settings-toggle", key: row.field };
          const hov = isHoverHit(app, hit);
          const down = isPressed(app, hit);
          const c = row.control;
          const onOff = on;
          fillRR(ctx, c.x, c.y, c.w, c.h, 8, onOff ? hov ? "#ffc35c" : "#e9a53d" : hov ? "rgba(52,68,86,0.95)" : "rgba(34,46,60,0.95)");
          strokeRR(ctx, c.x, c.y, c.w, c.h, 8, onOff ? "rgba(255,240,205,0.85)" : "rgba(160,190,220,0.25)", 1.3);
          const kx = onOff ? c.x + c.w - 4 - 26 : c.x + 4;
          const ky = c.y + 4 + (down ? 1 : 0);
          fillRR(ctx, kx, ky, 26, c.h - 8, 5, onOff ? "#221406" : "#c5d4e2");
          ctx.fillStyle = onOff ? "#1c1004" : "#e6eef6";
          txt(ctx, onOff ? "ON" : "OFF", onOff ? c.x + 16 : c.x + c.w - 16, c.y + c.h / 2 + 4.5, {
            size: 12,
            weight: 700,
            font: FONT_TECH,
            color: onOff ? "#2a1806" : "#9fb4c7",
            align: "center"
          });
        }
      }
      txt(ctx, "\u5B58\u6863\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668 \xB7 \u5173\u95ED\u9875\u9762\u4E0D\u4F1A\u4E22\u5931\u8FDB\u5EA6", r.x + 48, r.y + 606, {
        size: 13,
        weight: 500,
        font: FONT_BODY,
        color: "rgba(150,172,196,0.62)"
      });
      drawButton(ctx, app, SETTINGS_RESET, { kind: "settings-reset" }, { label: "\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E", tone: "soft", align: "center", size: 20 });
      drawButton(ctx, app, SETTINGS_CLOSE, { kind: "settings-close" }, { label: "\u5B8C\u6210", tone: "primary", align: "center", size: 24, icon: "chevrons", iconRight: true });
      ctx.restore();
    }
    // ---------------------------------------------------------------- result
    drawResult(ctx, app) {
      const rv = app.result;
      if (!rv) return;
      const s2 = rv.summary;
      const age = rv.age;
      const appear = easeOutCubic(clamp2(age / 0.42, 0, 1));
      ctx.save();
      ctx.fillStyle = `rgba(2,5,9,${0.72 * clamp2(age / 0.35, 0, 1)})`;
      ctx.fillRect(0, 0, W, H);
      const victory = s2.victory;
      const endless = s2.endless;
      const accent = endless ? "#62e4ff" : victory ? s2.stars >= 3 ? "#ffcf5c" : "#ffb23e" : "#ff6a58";
      const baseR = { x: RESULT_PANEL.x, y: RESULT_PANEL.y, w: RESULT_PANEL.w, h: RESULT_PANEL.h };
      const off = (1 - appear) * 26;
      ctx.globalAlpha *= clamp2(age / 0.28, 0, 1);
      ctx.translate(0, off);
      glassPanel(ctx, baseR, {
        accent,
        cut: 18,
        brackets: true,
        glowColor: "rgba(0,0,0,0.7)",
        fillTop: victory ? "rgba(17,25,35,0.97)" : "rgba(19,19,26,0.97)"
      });
      const cx = baseR.x + baseR.w / 2;
      const tag = endless ? victory ? "ENDLESS SIEGE CLEARED" : "ENDLESS SIEGE TERMINATED" : victory ? "MISSION ACCOMPLISHED" : "MISSION FAILED";
      const title = endless ? victory ? "\u9632\u7EBF\u6C38\u56FA" : "\u706B\u7EBF\u6B62\u6B65" : victory ? s2.levelId === "level4" ? "\u94C1\u5E55\u77D7\u7ACB" : "\u9632\u7EBF\u5B88\u4F4F" : "\u9632\u7EBF\u5931\u5B88";
      const subTitle = endless ? "\u65E0\u5C3D\u706B\u7EBF \xB7 \u65B0\u6E2F\u5E02\u6C38\u591C\u9632\u7EBF" : `${rv.level.endless ? "ENDLESS" : `OP-0${rv.level.index}`} \xB7 ${rv.level.name} \xB7 ${rv.level.codename}`;
      txt(ctx, tag, cx, baseR.y + 36, { size: 14, weight: 700, font: FONT_TECH, color: accent, align: "center", letterSpacing: 4.5 });
      ctx.save();
      ctx.shadowColor = rgba(accent, 0.45);
      ctx.shadowBlur = 22;
      txt(ctx, title, cx, baseR.y + 94, { size: 54, weight: 400, font: FONT_DISPLAY, color: victory ? "#fff7e8" : "#ffe3dc", align: "center" });
      ctx.restore();
      txt(ctx, subTitle, cx, baseR.y + 120, { size: 15, weight: 500, font: FONT_BODY, color: "rgba(178,198,220,0.82)", align: "center" });
      const hy = baseR.y + 150;
      if (endless) {
        txt(ctx, "\u603B\u5F97\u5206  SCORE", cx, hy + 16, { size: 13, weight: 700, font: FONT_TECH, color: "rgba(170,195,220,0.75)", align: "center", letterSpacing: 2.5 });
        const sc = formatMoney(s2.score);
        ctx.save();
        ctx.shadowColor = rgba(accent, 0.55);
        ctx.shadowBlur = 20;
        txt(ctx, sc, cx, hy + 66, { size: 58, weight: 700, font: FONT_TECH, color: "#eafcff", align: "center" });
        ctx.restore();
        const pill = `\u575A\u5B88 ${s2.wavesReached} \u6CE2   \xB7   \u51FB\u6BC1 ${formatMoney(s2.kills)}   \xB7   \u5386\u53F2\u6700\u4F73 ${Math.max(rv.prevBestWaves, s2.wavesReached)} \u6CE2`;
        const pw = measure(ctx, pill, 16, 600, FONT_BODY) + 36;
        fillRR(ctx, cx - pw / 2, hy + 82, pw, 30, 6, "rgba(255,255,255,0.05)");
        txt(ctx, pill, cx, hy + 102, { size: 16, weight: 600, font: FONT_BODY, color: "rgba(225,238,248,0.92)", align: "center" });
      } else if (victory) {
        for (let i = 0; i < 3; i++) {
          const k = clamp2((age - 0.35 - i * 0.12) / 0.34, 0, 1);
          if (k <= 0) continue;
          const x = cx + (i - 1) * 78;
          ctx.save();
          ctx.globalAlpha *= clamp2(k * 3, 0, 1);
          ctx.translate(x, hy + 26);
          const sc2 = easeOutBack(k);
          ctx.scale(sc2, sc2);
          drawStar(ctx, 0, 0, 27, i < s2.stars);
          ctx.restore();
        }
        const ratingText = s2.stars >= 3 ? "\u4E09\u661F\u8BC4\u4EF7 \xB7 \u5B8C\u7F8E\u9632\u7EBF\uFF0C\u8FD1\u9632\u70AE\u96F6\u542F\u52A8" : s2.stars === 2 ? `\u4E8C\u661F\u8BC4\u4EF7 \xB7 \u8FD1\u9632\u70AE\u542F\u52A8 ${s2.cramUsed} \u6B21` : `\u4E00\u661F\u8BC4\u4EF7 \xB7 \u8FD1\u9632\u70AE\u542F\u52A8 ${s2.cramUsed} \u6B21`;
        txt(ctx, ratingText, cx, hy + 78, { size: 16, weight: 600, font: FONT_BODY, color: "rgba(230,238,246,0.9)", align: "center" });
      } else {
        txt(ctx, `\u7B2C ${s2.wavesReached} \u6CE2`, cx, hy + 54, { size: 50, weight: 700, font: FONT_TECH, color: "#ff9a8c", align: "center" });
        txt(ctx, `\u654C\u519B\u7A81\u7834\u4E86\u9632\u7EBF \xB7 \u5171\u6E05\u9664 ${s2.wavesCleared} / ${s2.totalWaves} \u6CE2`, cx, hy + 80, { size: 16, weight: 600, font: FONT_BODY, color: "rgba(230,220,218,0.9)", align: "center" });
      }
      line(ctx, baseR.x + 44, baseR.y + 248, baseR.x + baseR.w - 44, baseR.y + 248, "rgba(150,195,230,0.14)", 1);
      const tiles = [
        { label: "\u4F5C\u6218\u7528\u65F6", value: formatTime(s2.time) },
        { label: "\u51FB\u6BC1\u654C\u519B", value: formatMoney(s2.kills) },
        { label: "\u519B\u8D39\u6536\u5165", value: `$${formatMoney(s2.fundsEarned)}` },
        { label: "\u90E8\u7F72\u5355\u4F4D", value: `${s2.unitsDeployed}` },
        { label: "\u635F\u5931\u5355\u4F4D", value: `${s2.unitsLost}` },
        { label: "\u8FD1\u9632\u70AE\u62E6\u622A", value: `${s2.cramUsed} \u6B21` },
        { label: "\u652F\u63F4\u91CA\u653E", value: `${s2.stats.supportsUsed} \u6B21` },
        { label: "\u6E05\u9664\u6CE2\u6B21", value: `${s2.wavesCleared} / ${s2.totalWaves}` }
      ];
      const gx = baseR.x + 46;
      const gy = baseR.y + 264;
      const tw = 172;
      const th = 74;
      const gapX = 12;
      const gapY = 12;
      for (let i = 0; i < tiles.length; i++) {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = gx + col * (tw + gapX);
        const y = gy + row * (th + gapY);
        fillRR(ctx, x, y, tw, th, 8, "rgba(255,255,255,0.045)");
        strokeRR(ctx, x, y, tw, th, 8, "rgba(150,195,230,0.1)", 1);
        ctx.fillStyle = rgba(accent, 0.55);
        ctx.fillRect(x, y + 12, 2.5, th - 24);
        txt(ctx, tiles[i].label, x + 16, y + 26, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(160,184,208,0.78)" });
        txt(ctx, tiles[i].value, x + 16, y + 56, { size: 26, weight: 700, font: FONT_TECH, color: "#f0f6fb" });
      }
      const noteY = baseR.y + 462;
      if (rv.note) {
        ctx.font = `600 16px ${FONT_BODY}`;
        const nw2 = Math.min(baseR.w - 100, ctx.measureText(rv.note).width + 56);
        fillRR(ctx, cx - nw2 / 2, noteY, nw2, 36, 8, rgba(rv.newBest ? "#ffb23e" : accent, 0.13));
        strokeRR(ctx, cx - nw2 / 2, noteY, nw2, 36, 8, rgba(rv.newBest ? "#ffb23e" : accent, 0.45), 1.2);
        txt(ctx, rv.note, cx, noteY + 24, {
          size: 16,
          weight: 600,
          font: FONT_BODY,
          color: rv.newBest ? "#ffe0a3" : "#e6f0fa",
          align: "center",
          maxWidth: nw2 - 30
        });
      }
      const tipLine = endless ? "\u65E0\u5C3D\u706B\u7EBF\u6BCF 5 \u6CE2\u91CD\u88C5\u7A81\u88AD\u3001\u6BCF 10 \u6CE2\u9996\u9886\u767B\u573A \xB7 \u5C1D\u8BD5\u4E0D\u540C\u7684\u9635\u5BB9\u7EC4\u5408\u51B2\u51FB\u66F4\u9AD8\u6CE2\u6B21" : victory ? "\u4E09\u661F\u6761\u4EF6\uFF1A\u6574\u573A\u4F5C\u6218\u4E0D\u89E6\u53D1\u4EFB\u4F55\u4E00\u8DEF\u8FD1\u9632\u70AE" : "\u9635\u7EBF\u51FA\u73B0\u7F3A\u53E3\u65F6\uFF0C\u53EF\u90E8\u7F72\u5730\u96F7\u3001\u6DB2\u6C2E\u6B65\u67AA\u624B\u51CF\u901F\uFF0C\u6216\u547C\u53EB\u7A7A\u88AD\u6E05\u7406\u5BC6\u96C6\u654C\u7FA4";
      txt(ctx, tipLine, cx, baseR.y + 556, { size: 14, weight: 500, font: FONT_BODY, color: "rgba(160,184,206,0.72)", align: "center" });
      drawButton(ctx, app, RESULT_PRIMARY, { kind: "result-primary" }, {
        label: rv.labels.primary,
        tone: "primary",
        align: "center",
        size: 25,
        icon: "chevrons",
        iconRight: true
      });
      drawButton(ctx, app, RESULT_SECONDARY, { kind: "result-secondary" }, { label: rv.labels.secondary, tone: "ghost", align: "center", size: 22 });
      drawButton(ctx, app, RESULT_TERTIARY, { kind: "result-tertiary" }, { label: rv.labels.tertiary, tone: "soft", align: "center", size: 22 });
      ctx.restore();
    }
  };
  var SLIDER_W = 204;
  function drawUnitIconSafe(ctx, unit, cx, cy, size, t, alpha) {
    drawUnitIcon(ctx, unit, cx, cy, size, t, alpha);
  }
  function drawEnemyIconSafe(ctx, enemy, cx, cy, size, t, alpha, phase = 1) {
    drawEnemyIcon(ctx, enemy, cx, cy, size, t, alpha, phase);
  }

  // src/render/fx.ts
  function n(v, d = 0) {
    return typeof v === "number" && Number.isFinite(v) ? v : d;
  }
  function s(v, d = "") {
    return typeof v === "string" ? v : d;
  }
  function rnd(a, b) {
    return a + Math.random() * (b - a);
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function hexA(hex, a) {
    const h = hex.replace("#", "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const num = parseInt(full, 16);
    const r = num >> 16 & 255;
    const g = num >> 8 & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${clamp2(a, 0, 1)})`;
  }
  function hashN(v) {
    const x = Math.sin(v * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  var SPRITES = /* @__PURE__ */ new Map();
  function sprite(color, mode = "glow") {
    const key = `${color}|${mode}`;
    let c = SPRITES.get(key);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    const grad3 = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    if (mode === "glow") {
      grad3.addColorStop(0, hexA(color, 1));
      grad3.addColorStop(0.3, hexA(color, 0.62));
      grad3.addColorStop(0.68, hexA(color, 0.16));
      grad3.addColorStop(1, hexA(color, 0));
    } else {
      grad3.addColorStop(0, hexA(color, 0.95));
      grad3.addColorStop(0.45, hexA(color, 0.62));
      grad3.addColorStop(0.8, hexA(color, 0.16));
      grad3.addColorStop(1, hexA(color, 0));
    }
    g.fillStyle = grad3;
    g.fillRect(0, 0, 128, 128);
    SPRITES.set(key, c);
    return c;
  }
  var SPARK_COLORS = ["#ffd479", "#ffb23e", "#ff7b2e", "#fff1c4"];
  var FIRE_COLORS = ["#ffd479", "#ffb23e", "#ff8a3c", "#ff6a2a"];
  var Fx = class {
    constructor() {
      this.particles = [];
      this.rings = [];
      this.beams = [];
      this.tracers = [];
      this.texts = [];
      this.aimMarkers = [];
      this.jets = [];
      this.incoming = [];
      this.seenWarnings = /* @__PURE__ */ new Set();
      this.cram = Array.from({ length: 5 }, () => ({ activeT: 0, heat: 0 }));
      this.scorches = [];
      this.pendingBlasts = [];
      this.empT = 0;
      this.repairT = 0;
      this.screenFlash = 0;
      this.flashColor = "#ffffff";
      this.clock = 0;
      this.shake = 0;
    }
    setEngine(_eng) {
      this.particles = [];
      this.rings = [];
      this.beams = [];
      this.tracers = [];
      this.texts = [];
      this.aimMarkers = [];
      this.jets = [];
      this.incoming = [];
      this.seenWarnings.clear();
      this.cram = Array.from({ length: 5 }, () => ({ activeT: 0, heat: 0 }));
      this.scorches = [];
      this.pendingBlasts = [];
      this.empT = 0;
      this.repairT = 0;
      this.screenFlash = 0;
      this.flashColor = "#ffffff";
      this.clock = 0;
      this.shake = 0;
    }
    resetTransient() {
      this.screenFlash = 0;
    }
    shakeOffset(t) {
      const s2 = this.shake;
      if (s2 <= 0.05) return { x: 0, y: 0 };
      return {
        x: Math.sin(t * 83.1 + 1.3) * s2 * 0.62 + Math.sin(t * 131.7) * s2 * 0.38,
        y: Math.cos(t * 97.3 + 0.4) * s2 * 0.55 + Math.sin(t * 149.1) * s2 * 0.25
      };
    }
    handle(events) {
      for (const raw of events) this.onEvent(raw);
    }
    update(dt, eng) {
      if (dt <= 0) return;
      this.clock += dt;
      const step = Math.min(dt, 0.05);
      this.shake = Math.max(0, this.shake - (this.shake * 5.2 + 1.2) * step);
      this.screenFlash = Math.max(0, this.screenFlash - step * (1.6 + this.screenFlash * 3.2));
      this.empT = Math.max(0, this.empT - step);
      this.repairT = Math.max(0, this.repairT - step);
      for (let i = this.pendingBlasts.length - 1; i >= 0; i--) {
        const b = this.pendingBlasts[i];
        b.t -= step;
        if (b.t <= 0) {
          this.boom(b.x, b.y, b.radius, "boss", b.power);
          this.pendingBlasts.splice(i, 1);
        }
      }
      for (const p of this.particles) {
        p.life -= step;
        p.x += p.vx * step;
        p.y += p.vy * step;
        const d = 1 / (1 + p.drag * step);
        p.vx *= d;
        p.vy = p.vy * d + p.grav * step;
        p.rot += p.vr * step;
      }
      if (this.particles.length) {
        this.particles = this.particles.filter((p) => p.life > 0);
        if (this.particles.length > 1400) this.particles.splice(0, this.particles.length - 1400);
      }
      for (const r of this.rings) {
        if (r.delay > 0) r.delay -= step;
        else r.life -= step;
      }
      if (this.rings.length) this.rings = this.rings.filter((r) => r.life > 0 || r.delay > 0);
      for (const b of this.beams) b.life -= step;
      if (this.beams.length) this.beams = this.beams.filter((b) => b.life > 0);
      for (const tr of this.tracers) {
        tr.life -= step;
        tr.off += tr.speed * step;
      }
      if (this.tracers.length) this.tracers = this.tracers.filter((tr) => tr.life > 0);
      for (const tx of this.texts) {
        tx.life -= step;
        tx.y += tx.vy * step;
      }
      if (this.texts.length) {
        this.texts = this.texts.filter((tx) => tx.life > 0);
        if (this.texts.length > 70) this.texts.splice(0, this.texts.length - 70);
      }
      for (const a of this.aimMarkers) a.t += step;
      if (this.aimMarkers.length) this.aimMarkers = this.aimMarkers.filter((a) => a.t < a.dur);
      for (const j of this.jets) {
        j.t += step;
        if (j.t > j.delay && j.t < j.delay + j.dur) {
          const p = (j.t - j.delay) / j.dur;
          if (Math.random() < 0.5) {
            const pos = this.jetPos(j, p);
            this.addParticle({
              x: pos.x + 44 * j.scale,
              y: pos.y - 6 + rnd(-8, 8),
              vx: rnd(-16, 4),
              vy: rnd(-6, 4),
              life: rnd(0.7, 1.3),
              max: 1.3,
              size: rnd(10, 18),
              color: "#e8f0f7",
              kind: "dust",
              rot: 0,
              vr: 0,
              grav: -4,
              drag: 0.8,
              alpha: 0.2,
              grow: 1.4
            });
          }
        }
      }
      if (this.jets.length) this.jets = this.jets.filter((j) => j.t < j.delay + j.dur + 0.9);
      this.syncWarnings(eng, step);
      for (const m of this.incoming) m.t += step;
      this.incoming = this.incoming.filter((m) => m.t < m.delay + 0.02);
      this.updateCram(eng, step);
      this.syncCramState(eng);
    }
    syncCramState(eng) {
      if (!eng.laneDefense) return;
      for (let i = 0; i < 5; i++) {
        const ld = eng.laneDefense[i];
        if (!ld) continue;
        if (ld.available && !ld.used) this.cram[i].heat = 0;
      }
    }
    syncWarnings(eng, step) {
      for (const w of eng.warnings) {
        if (this.seenWarnings.has(w.wid)) continue;
        this.seenWarnings.add(w.wid);
        const x0 = w.x + rnd(280, 470);
        const y0 = w.y - rnd(520, 660);
        const cx = w.x + rnd(90, 200);
        const cy = w.y - rnd(230, 300);
        this.incoming.push({
          wid: w.wid,
          x0,
          y0,
          cx,
          cy,
          x1: w.x,
          y1: w.y,
          t: 0,
          delay: Math.max(0.3, w.delay),
          trailT: 0,
          seed: Math.random() * 100,
          smokeIdx: 0
        });
      }
      for (const m of this.incoming) {
        const p = clamp2(m.t / m.delay, 0, 1);
        m.trailT -= step;
        if (m.trailT <= 0 && p < 0.96) {
          m.trailT = 0.045;
          const pos = this.bezier(m, Math.max(0, p - 0.015));
          m.smokeIdx++;
          this.addParticle({
            x: pos.x + rnd(-4, 4),
            y: pos.y + rnd(-4, 4),
            vx: rnd(-14, 10),
            vy: rnd(-22, -4),
            life: rnd(0.7, 1.25),
            max: 1.25,
            size: rnd(20, 34),
            color: pick(["#5a5f68", "#3d424b", "#737983"]),
            kind: "smoke",
            rot: 0,
            vr: 0,
            grav: -6,
            drag: 0.9,
            alpha: 0.42,
            grow: 1.7
          });
        }
      }
    }
    updateCram(eng, step) {
      for (let row = 0; row < 5; row++) {
        const st = this.cram[row];
        const ld = eng.laneDefense ? eng.laneDefense[row] : void 0;
        if (st.activeT > 0) {
          st.activeT = Math.max(0, st.activeT - step);
          st.heat = Math.min(1, st.heat + step * 3);
          const gy = centerY(row) + 20;
          const mx = CRAM_X + 34;
          const my = gy - 34;
          if (st.activeT > 0.08) {
            const per = Math.ceil(step * 60 * 3);
            const count = Math.max(2, Math.min(6, per));
            for (let i = 0; i < count; i++) {
              const ty = centerY(row) + rnd(-26, 34);
              const tx = rnd(320, 1320);
              const ang = Math.atan2(ty - my, tx - mx) + rnd(-0.035, 0.035);
              const len = rnd(55, 150);
              this.tracers.push({
                x0: mx,
                y0: my,
                x1: mx + Math.cos(ang) * len,
                y1: my + Math.sin(ang) * len,
                dx: Math.cos(ang),
                dy: Math.sin(ang),
                off: rnd(0, 26),
                speed: rnd(2200, 3400),
                life: rnd(0.06, 0.11),
                max: 0.11,
                color: pick(["#fff1c4", "#ffd479", "#ffb23e", "#ffffff"]),
                width: rnd(1.6, 2.6)
              });
            }
            if (Math.random() < 0.6) {
              this.addParticle({
                x: mx + rnd(0, 10),
                y: my + rnd(-6, 6),
                vx: rnd(60, 180),
                vy: rnd(10, 60),
                life: rnd(0.1, 0.2),
                max: 0.2,
                size: rnd(18, 30),
                color: pick(FIRE_COLORS),
                kind: "fire",
                rot: 0,
                vr: 0,
                grav: 0,
                drag: 1.5,
                alpha: 0.9,
                grow: 0.8
              });
            }
          }
        } else {
          st.heat = Math.max(0, st.heat - step * 0.45);
        }
        if (ld && ld.active && st.activeT <= 0 && !ld.used) {
          st.activeT = 1.35;
        }
      }
    }
    // ---------------------------------------------------------------- particles
    addParticle(p) {
      this.particles.push(p);
    }
    spark(x, y, count, colors, speedLo = 140, speedHi = 400, sizeLo = 1.2, sizeHi = 2.6) {
      for (let i = 0; i < count; i++) {
        const a = rnd(0, TAU);
        const sp = rnd(speedLo, speedHi);
        const life = rnd(0.22, 0.58);
        this.addParticle({
          x: x + rnd(-4, 4),
          y: y + rnd(-4, 4),
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp * 0.8 - rnd(20, 90),
          life,
          max: life,
          size: rnd(sizeLo, sizeHi),
          color: pick(colors),
          kind: "spark",
          rot: 0,
          vr: 0,
          grav: 320,
          drag: 2.2,
          alpha: 1,
          grow: 1
        });
      }
    }
    smoke(x, y, count, power = 1, colors = ["#23262d", "#343842", "#474c57"]) {
      for (let i = 0; i < count; i++) {
        const life = rnd(0.8, 1.6);
        this.addParticle({
          x: x + rnd(-14, 14) * power,
          y: y + rnd(-12, 12) * power,
          vx: rnd(-26, 26) + (Math.random() < 0.25 ? rnd(-40, 40) : 0),
          vy: rnd(-52, -18),
          life,
          max: life,
          size: rnd(30, 58) * Math.min(1.8, power),
          color: pick(colors),
          kind: "smoke",
          rot: 0,
          vr: 0,
          grav: -8,
          drag: 0.7,
          alpha: rnd(0.34, 0.55),
          grow: 1.9
        });
      }
    }
    dust(x, y, count, spread = 16, color = "#c9b99f", alpha = 0.35) {
      for (let i = 0; i < count; i++) {
        const a = rnd(0, TAU);
        const sp = rnd(20, 80);
        const life = rnd(0.35, 0.7);
        this.addParticle({
          x: x + rnd(-spread * 0.4, spread * 0.4),
          y: y + rnd(-spread * 0.2, spread * 0.2),
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp * 0.45 - rnd(4, 20),
          life,
          max: life,
          size: rnd(spread, spread * 1.8),
          color,
          kind: "dust",
          rot: 0,
          vr: 0,
          grav: -3,
          drag: 2.2,
          alpha,
          grow: 1.8
        });
      }
    }
    debris(x, y, count, power = 1) {
      for (let i = 0; i < count; i++) {
        const a = rnd(-Math.PI * 0.95, -Math.PI * 0.05);
        const sp = rnd(120, 340) * Math.min(1.6, power);
        const life = rnd(0.55, 1.05);
        this.addParticle({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp * 0.6 - rnd(60, 160),
          life,
          max: life,
          size: rnd(3, 8),
          color: pick(["#2b2f36", "#4a4338", "#6a5a44", "#3a3f47", "#7c7466"]),
          kind: "debris",
          rot: rnd(0, TAU),
          vr: rnd(-14, 14),
          grav: 520,
          drag: 0.4,
          alpha: 0.95,
          grow: 1
        });
      }
    }
    boom(x, y, radius, _kind, powerMul = 1) {
      const power = clamp2(radius / 110, 0.4, 2.6) * powerMul;
      this.shake = Math.min(32, this.shake + 4.2 * power + 1.5);
      this.rings.push({
        x,
        y,
        r0: radius * 0.22,
        r1: radius * 1.3,
        life: 0.46,
        max: 0.46,
        color: "#ffd88a",
        lw: 5,
        flat: true,
        fill: 0.4,
        delay: 0
      });
      this.rings.push({
        x,
        y,
        r0: radius * 0.15,
        r1: radius * 0.92,
        life: 0.22,
        max: 0.22,
        color: "#fff4d6",
        lw: 0,
        flat: true,
        fill: 1,
        delay: 0
      });
      this.rings.push({
        x,
        y,
        r0: radius * 0.5,
        r1: radius * 1.07,
        life: 0.5,
        max: 0.5,
        color: "#ffb23e",
        lw: 2.5,
        flat: true,
        fill: 0,
        delay: 0.06
      });
      const nFire = Math.round(7 * power) + 4;
      for (let i = 0; i < nFire; i++) {
        const a = rnd(0, TAU);
        const sp = rnd(10, 85) * power;
        const life = rnd(0.26, 0.58);
        this.addParticle({
          x: x + Math.cos(a) * rnd(0, radius * 0.35),
          y: y + Math.sin(a) * rnd(0, radius * 0.22),
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp * 0.5 - rnd(20, 70),
          life,
          max: life,
          size: rnd(34, 66) * Math.min(1.9, power),
          color: pick(FIRE_COLORS),
          kind: "fire",
          rot: 0,
          vr: 0,
          grav: -40,
          drag: 1.8,
          alpha: 0.95,
          grow: 0.85
        });
      }
      this.spark(x, y, Math.round(12 * power) + 6, SPARK_COLORS, 120, 420 * Math.min(1.5, power), 1.3, 3);
      this.smoke(x, y, Math.round(5 * power) + 2, power);
      if (power > 0.85) this.debris(x, y, Math.round(7 * power), power);
      this.dust(x, y + 6, Math.round(4 * power) + 1, 22 * Math.min(1.6, power), "#cbbda4", 0.4);
      this.scorches.push({
        x: x + rnd(-8, 8),
        y: y + rnd(-4, 8),
        r: radius * rnd(0.72, 0.95),
        alpha: clamp2(0.24 + 0.12 * power, 0.2, 0.56),
        seed: rnd(0, 100)
      });
      if (this.scorches.length > 36) this.scorches.splice(0, this.scorches.length - 36);
    }
    addBeam(x0, y0, x1, y1, color, width, life, kind) {
      this.beams.push({ x0, y0, x1, y1, color, width, life, max: life, kind });
    }
    addText(x, y, text, color, size = 20, life = 0.85, font = "tech", vy = -46, weight = 700) {
      this.texts.push({ x, y, text, color, size, life, max: life, font, vy, weight });
    }
    // ----------------------------------------------------------------- events
    onEvent(e) {
      const type = s(e.type);
      const x = n(e.x);
      const y = n(e.y);
      switch (type) {
        case "deploy": {
          this.dust(x, y + 4, 6, 20, "#d6c5a8", 0.36);
          this.rings.push({ x, y: y + 2, r0: 8, r1: 52, life: 0.34, max: 0.34, color: "#ffd479", lw: 2, flat: true, fill: 0, delay: 0 });
          break;
        }
        case "salvage": {
          this.spark(x, y - 10, 7, ["#ffd479", "#62e4ff", "#fff1c4"], 90, 260, 1.2, 2.2);
          this.dust(x, y + 6, 4, 18, "#bfb29b", 0.3);
          const refund = n(e.refund, 0);
          if (refund > 0) this.addText(x, y - 62, `+$${refund}`, "#8fe9ff", 22, 0.85);
          break;
        }
        case "airstrikeCall": {
          this.aimMarkers.push({ x, y, t: 0, dur: 0.86, radius: 98, kind: "airstrike", color: "#ff5746" });
          const yj = clamp2(y - 280, 78, 340);
          this.jets.push({ delay: 0, t: 0, dur: 1.08, x0: W + 300, y0: yj - 66, x1: -320, y1: yj + 52, scale: 0.92, seed: 1.3 });
          this.jets.push({ delay: 0.1, t: 0, dur: 1.1, x0: W + 300, y0: yj - 102, x1: -320, y1: yj + 8, scale: 0.84, seed: 4.1 });
          break;
        }
        case "emp": {
          this.empT = 1.15;
          this.screenFlash = Math.max(this.screenFlash, 0.42);
          this.flashColor = "#9fe9ff";
          this.shake = Math.min(32, this.shake + 9);
          this.addText(830, 322, "\u7535\u78C1\u8109\u51B2 EMP", "#aef4ff", 36, 1.15, "display", -20, 400);
          this.rings.push({ x: 830, y: 432, r0: 40, r1: 1100, life: 0.62, max: 0.62, color: "#62e4ff", lw: 6, flat: false, fill: 0.1, delay: 0 });
          this.rings.push({ x: 830, y: 432, r0: 20, r1: 820, life: 0.72, max: 0.72, color: "#dffaff", lw: 2.5, flat: false, fill: 0, delay: 0.08 });
          break;
        }
        case "repair": {
          this.repairT = 1.3;
          const healed = n(e.healed, 0);
          if (healed > 0) this.addText(830, 310, `\u6218\u5730\u7EF4\u4FEE +${healed}`, "#9af0a4", 34, 1.15, "display", -18, 400);
          for (let row = 0; row < 5; row++) {
            this.rings.push({ x: 768, y: centerY(row) + 30, r0: 30, r1: 520, life: 0.6, max: 0.6, color: "#7fe08a", lw: 2.5, flat: true, fill: 0.06, delay: row * 0.04 });
          }
          break;
        }
        case "pickup": {
          const value = n(e.value, 0);
          this.addText(x, y - 26, `+$${value}`, "#ffd479", 23, 0.9);
          this.spark(x, y, 5, ["#ffd479", "#fff1c4"], 60, 190, 1, 2);
          this.rings.push({ x, y, r0: 6, r1: 34, life: 0.3, max: 0.3, color: "#ffd479", lw: 2, flat: true, fill: 0, delay: 0 });
          break;
        }
        case "crateLand": {
          this.dust(x, y + 10, 3, 14, "#cfc0a5", 0.3);
          break;
        }
        case "bossSpawn": {
          const row = n(e.row, 2);
          this.shake = Math.min(32, this.shake + 10);
          this.rings.push({ x: Math.max(1320, x - 40), y: centerY(row) + 20, r0: 30, r1: 260, life: 0.7, max: 0.7, color: "#ff5746", lw: 5, flat: true, fill: 0.12, delay: 0 });
          break;
        }
        case "supplyProduce": {
          const amount = n(e.amount, 25);
          this.addText(x, y - 72, `+$${amount}`, "#a7ef9c", 19, 0.8);
          break;
        }
        case "shot": {
          const kind = s(e.kind, "bullet");
          const col = kind === "cryo" ? "#a9f2ff" : kind === "mg" ? "#ffe08a" : "#ffd479";
          this.addParticle({
            x: x + rnd(0, 6),
            y: y + rnd(-2, 2),
            vx: rnd(20, 90),
            vy: rnd(-24, 4),
            life: 0.08,
            max: 0.08,
            size: kind === "mg" ? rnd(16, 24) : rnd(12, 20),
            color: col,
            kind: "fire",
            rot: 0,
            vr: 0,
            grav: 0,
            drag: 2,
            alpha: 0.9,
            grow: 0.7
          });
          break;
        }
        case "flameTick": {
          for (let i = 0; i < 4; i++) {
            const life = rnd(0.2, 0.36);
            this.addParticle({
              x: x + rnd(-6, 118),
              y: y + rnd(-24, 26),
              vx: rnd(120, 260),
              vy: rnd(-34, 10),
              life,
              max: life,
              size: rnd(26, 44),
              color: pick(FIRE_COLORS),
              kind: "fire",
              rot: 0,
              vr: 0,
              grav: -24,
              drag: 1.6,
              alpha: 0.8,
              grow: 0.9
            });
          }
          if (Math.random() < 0.5) {
            this.addParticle({
              x: x + rnd(60, 150),
              y: y + rnd(-20, 12),
              vx: rnd(50, 110),
              vy: rnd(-46, -18),
              life: rnd(0.5, 0.9),
              max: 0.9,
              size: rnd(16, 28),
              color: "#3a3a3f",
              kind: "smoke",
              rot: 0,
              vr: 0,
              grav: -18,
              drag: 1,
              alpha: 0.3,
              grow: 1.7
            });
          }
          break;
        }
        case "mineArmed": {
          this.rings.push({ x, y, r0: 8, r1: 36, life: 0.36, max: 0.36, color: "#ffb23e", lw: 1.6, flat: true, fill: 0, delay: 0 });
          break;
        }
        case "mineExplode": {
          this.boom(x, y, n(e.radius, 118), "mine", 1.35);
          break;
        }
        case "mortarFire": {
          this.smoke(x, y, 3, 0.55);
          this.spark(x, y, 2, SPARK_COLORS, 60, 160, 1, 1.8);
          break;
        }
        case "snipe": {
          const x0 = n(e.x0);
          const y0 = n(e.y0);
          const x1 = n(e.x1);
          const y1 = n(e.y1);
          this.addBeam(x0, y0, x1, y1, "#dff6ff", 2.4, 0.2, "snipe");
          this.spark(x0, y0, 3, ["#fff1c4", "#ffd479"], 80, 220, 1, 2);
          this.spark(x1, y1, 6, ["#eaf9ff", "#a9f2ff", "#ffffff"], 100, 320, 1, 2.2);
          this.smoke(x1, y1, 1, 0.45, ["#6e7680", "#9aa2ab"]);
          this.shake = Math.min(32, this.shake + 1.4);
          break;
        }
        case "railFire": {
          const x0 = n(e.x0);
          const y0 = n(e.y0);
          const x1 = n(e.x1, W + 60);
          this.addBeam(x0, y0, x1, y0, "#62e4ff", 24, 0.44, "rail");
          this.addBeam(x0, y0, x1, y0, "#ffffff", 7, 0.3, "rail");
          this.screenFlash = Math.max(this.screenFlash, 0.24);
          this.flashColor = "#c8f4ff";
          this.shake = Math.min(32, this.shake + 10);
          this.rings.push({ x: x0, y: y0, r0: 10, r1: 120, life: 0.38, max: 0.38, color: "#aef4ff", lw: 5, flat: false, fill: 0.3, delay: 0 });
          for (let i = 0; i < 18; i++) {
            const sx = rnd(x0 + 60, W);
            this.spark(sx, y0 + 10 + rnd(-6, 10), 2, ["#aef4ff", "#62e4ff", "#ffffff"], 100, 380, 1, 2.6);
          }
          this.dust(x0 + 10, y0 + 30, 6, 30, "#b9c6cf", 0.3);
          break;
        }
        case "meleeHit": {
          this.spark(x, y, 3, ["#ffcf9a", "#ffd479", "#ffffff"], 70, 220, 1, 2);
          break;
        }
        case "rocketFire": {
          this.smoke(x, y, 3, 0.6);
          this.spark(x, y, 3, SPARK_COLORS, 70, 200, 1, 2);
          break;
        }
        case "explosion": {
          const kind = s(e.kind, "mortar");
          const radius = n(e.radius, 90);
          if (kind === "airstrike") {
            this.boom(x, y, radius, kind, 1.75);
            this.screenFlash = Math.max(this.screenFlash, 0.3);
            this.flashColor = "#fff1d6";
            this.rings.push({ x, y, r0: radius * 0.3, r1: radius * 2.1, life: 0.7, max: 0.7, color: "#ffd88a", lw: 4, flat: true, fill: 0.12, delay: 0 });
          } else if (kind === "bomber") {
            this.boom(x, y, radius, kind, 1.15);
            this.screenFlash = Math.max(this.screenFlash, 0.14);
            this.flashColor = "#ffe7c2";
          } else if (kind === "bossCannon") {
            this.boom(x, y, radius, kind, 1.3);
            this.screenFlash = Math.max(this.screenFlash, 0.1);
            this.flashColor = "#ffd7b0";
            const fx0 = n(e.fromX);
            const fy0 = n(e.fromY);
            if (fx0 || fy0) this.addBeam(fx0, fy0, x, y, "#ff9a5a", 6, 0.16, "tracer");
          } else if (kind === "bossMissile") {
            this.boom(x, y, radius, kind, 1.2);
            this.screenFlash = Math.max(this.screenFlash, 0.1);
            this.flashColor = "#ffd7b0";
          } else if (kind === "rocket") {
            this.boom(x, y, radius, kind, 0.8);
          } else if (kind === "tank") {
            this.boom(x, y, radius, kind, 1.35);
            this.rings.push({ x, y, r0: radius * 0.3, r1: radius * 1.7, life: 0.42, max: 0.42, color: "#ffd479", lw: 3, flat: true, fill: 0.14, delay: 0 });
            this.shake = Math.min(34, this.shake + 4.4);
            this.screenFlash = Math.max(this.screenFlash, 0.07);
            this.flashColor = "#ffe7b8";
          } else if (kind === "artillery") {
            this.boom(x, y, radius, kind, 1.48);
            this.rings.push({ x, y, r0: radius * 0.25, r1: radius * 1.9, life: 0.55, max: 0.55, color: "#ffb07a", lw: 3.6, flat: true, fill: 0.16, delay: 0 });
            this.rings.push({ x, y, r0: radius * 0.12, r1: radius * 1.15, life: 0.36, max: 0.36, color: "#fff0d2", lw: 2, flat: true, fill: 0.08, delay: 0.04 });
            this.smoke(x, y - 6, 5, 1.15, ["#4b4b4e", "#77736e", "#a59c8e"]);
            this.shake = Math.min(34, this.shake + 5.2);
            this.screenFlash = Math.max(this.screenFlash, 0.08);
            this.flashColor = "#ffe2c2";
          } else if (kind === "atgm") {
            this.boom(x, y, radius, kind, 1.32);
            this.rings.push({ x, y, r0: 8, r1: 78, life: 0.34, max: 0.34, color: "#fff0c8", lw: 2.4, flat: false, fill: 0.12, delay: 0 });
            this.shake = Math.min(34, this.shake + 3.2);
          } else if (kind === "drone") {
            this.boom(x, y, radius, kind, 0.72);
            this.rings.push({ x, y, r0: 6, r1: radius * 1.45, life: 0.3, max: 0.3, color: "#8ce99a", lw: 2, flat: true, fill: 0.12, delay: 0 });
            this.shake = Math.min(34, this.shake + 1.8);
          } else {
            this.boom(x, y, radius, kind, 0.92);
          }
          break;
        }
        case "bombExplode": {
          this.shake = Math.min(34, this.shake + 6);
          break;
        }
        case "cramStart": {
          const row = clamp2(n(e.row, 0), 0, 4);
          this.cram[row].activeT = 1.35;
          this.cram[row].heat = 0.4;
          this.rings.push({ x: CRAM_X, y: centerY(row) + 10, r0: 20, r1: 210, life: 0.45, max: 0.45, color: "#ffd479", lw: 4, flat: true, fill: 0.16, delay: 0 });
          this.addText(Math.max(150, CRAM_X - 30), centerY(row) - 86, "\u8FD1\u9632\u70AE\u62E6\u622A C-RAM", "#ffd479", 22, 0.95, "display", -30, 400);
          this.shake = Math.min(32, this.shake + 6);
          this.screenFlash = Math.max(this.screenFlash, 0.1);
          this.flashColor = "#ffe9bf";
          break;
        }
        case "bossRepel": {
          const row = clamp2(n(e.row, 2), 0, 4);
          this.spark(x - 30, centerY(row) - 46, 20, ["#aef4ff", "#62e4ff", "#ffffff", "#ffd479"], 140, 440, 1.2, 3);
          this.rings.push({ x: x - 20, y: centerY(row) - 40, r0: 20, r1: 170, life: 0.45, max: 0.45, color: "#aef4ff", lw: 4, flat: false, fill: 0.16, delay: 0 });
          this.addText(x - 20, centerY(row) - 190, "\u62E6\u622A\u51FB\u9000!", "#aef4ff", 28, 0.95, "display", -26, 400);
          break;
        }
        case "bossPhase": {
          const phase = n(e.phase, 2);
          const row = clamp2(n(e.row, 2), 0, 4);
          this.rings.push({ x, y, r0: 40, r1: 340, life: 0.6, max: 0.6, color: "#ff5746", lw: 6, flat: true, fill: 0.22, delay: 0 });
          this.spark(x, y, 34, ["#ff7b2e", "#ffb23e", "#ff5746", "#fff1c4"], 160, 520, 1.4, 3.2);
          this.dust(x, centerY(row) + 16, 8, 42, "#b8a58c", 0.4);
          this.screenFlash = Math.max(this.screenFlash, 0.22);
          this.flashColor = "#ffb59a";
          this.shake = Math.min(34, this.shake + 14);
          this.addText(clamp2(x, 360, 1240), Math.max(190, y - 210), `\u5229\u7EF4\u5766 \xB7 \u7B2C ${phase} \u9636\u6BB5`, "#ffb09a", 32, 1.15, "display", -18, 400);
          break;
        }
        case "bossSummon": {
          this.rings.push({ x, y, r0: 20, r1: 150, life: 0.5, max: 0.5, color: "#ffb23e", lw: 3, flat: true, fill: 0.14, delay: 0 });
          this.spark(x, y, 12, SPARK_COLORS, 90, 280, 1, 2.4);
          break;
        }
        case "bossDeath": {
          const row = clamp2(n(e.row, 2), 0, 4);
          this.screenFlash = Math.max(this.screenFlash, 0.55);
          this.flashColor = "#fff0d0";
          this.shake = Math.min(36, this.shake + 26);
          this.rings.push({ x, y, r0: 40, r1: 520, life: 0.9, max: 0.9, color: "#ffd88a", lw: 8, flat: true, fill: 0.3, delay: 0 });
          this.boom(x, y, 190, "boss", 1.9);
          for (let i = 0; i < 8; i++) {
            this.pendingBlasts.push({
              t: 0.08 + i * 0.16 + rnd(0, 0.06),
              x: x + rnd(-120, 110),
              y: y + rnd(-90, 50),
              radius: rnd(90, 150),
              power: rnd(1.3, 2)
            });
          }
          this.pendingBlasts.push({ t: 1.25, x, y: clamp2(y, 200, 600), radius: 250, power: 2.7 });
          for (let k = 0; k < 3; k++) {
            this.rings.push({ x, y: y - 40, r0: 30, r1: 430 + k * 80, life: 0.9 + k * 0.2, max: 0.9 + k * 0.2, color: "#ffb23e", lw: 5 - k, flat: false, fill: 0, delay: 0.25 + k * 0.22 });
          }
          this.dust(x, centerY(row) + 14, 14, 60, "#c9b99f", 0.5);
          break;
        }
        case "enemyHit": {
          const amount = n(e.amount, 0);
          const heavy = !!e.heavy;
          const source = s(e.source);
          if (heavy || amount >= 50) {
            const col = source === "rail" || source === "snipe" || source === "cryo" ? "#b6f3ff" : "#ffe4a8";
            this.addText(x + rnd(-12, 12), y - 40 - rnd(0, 12), `-${Math.round(amount)}`, col, amount >= 200 ? 23 : 17, 0.62, "tech", -58);
            this.spark(x, y, amount >= 200 ? 8 : 4, source === "rail" || source === "snipe" ? ["#aef4ff", "#ffffff", "#62e4ff"] : SPARK_COLORS, 90, 300, 1, 2.2);
          } else if (Math.random() < 0.42) {
            this.spark(x, y, 1, ["#ffcf9a", "#ffe4a8"], 50, 140, 0.9, 1.6);
          }
          break;
        }
        case "unitDie": {
          this.boom(x, y + 8, 54, "unit", 0.62);
          break;
        }
        case "enemyDie": {
          const enemy = s(e.enemy);
          if (enemy === "boss") break;
          const vehicle = enemy === "rider" || enemy === "juggernaut" || enemy === "rpg" || enemy === "shield";
          this.spark(x, y, vehicle ? 12 : 8, vehicle ? SPARK_COLORS : ["#ff9a8a", "#ffcf9a", "#ffe4a8"], 90, 330, 1, 2.4);
          this.smoke(x, y, vehicle ? 4 : 2, vehicle ? 0.9 : 0.6);
          this.dust(x, y + 22, 3, 18, "#c4b59c", 0.32);
          if (vehicle) this.debris(x, y, 4, 0.7);
          this.rings.push({ x, y, r0: 6, r1: 46, life: 0.3, max: 0.3, color: "#ffcf9a", lw: 2, flat: true, fill: 0, delay: 0 });
          this.shake = Math.min(32, this.shake + (vehicle ? 1.6 : 0.8));
          break;
        }
        case "atgmLaunch": {
          const ty = n(e.ty, y);
          this.smoke(x, y, 5, 0.95, ["#6a6f73", "#9aa0a2", "#c4c7c4"]);
          this.spark(x, y, 5, ["#ffd479", "#ffb347", "#fff1c4"], 100, 300, 1, 2.4);
          this.rings.push({ x, y: y + 4, r0: 6, r1: 40, life: 0.3, max: 0.3, color: "#ffb347", lw: 2, flat: true, fill: 0, delay: 0 });
          const tx = n(e.tx, x);
          this.rings.push({ x: tx, y: ty + 6, r0: 44, r1: 20, life: 0.8, max: 0.8, color: "#ff8a3c", lw: 2.2, flat: true, fill: 0.08, delay: 0 });
          break;
        }
        case "droneLaunch": {
          this.rings.push({ x, y, r0: 10, r1: 54, life: 0.35, max: 0.35, color: "#8ce99a", lw: 2, flat: true, fill: 0.08, delay: 0 });
          this.spark(x, y - 26, 4, ["#8ce99a", "#d9ffe4", "#62e4ff"], 80, 220, 1, 2);
          break;
        }
        case "tankFire": {
          const ty = n(e.ty, y);
          this.smoke(x, y, 6, 1.05, ["#4e5459", "#7f878c", "#b4b7b5"]);
          this.spark(x, y, 7, SPARK_COLORS, 140, 360, 1.1, 2.8);
          this.rings.push({ x, y: y + 4, r0: 8, r1: 52, life: 0.28, max: 0.28, color: "#ffd479", lw: 2.2, flat: true, fill: 0, delay: 0 });
          const tx = n(e.tx, x + 120);
          this.addBeam(x, y, tx, ty, "#ffe4a8", 3, 0.12, "tracer");
          this.shake = Math.min(34, this.shake + 3.4);
          break;
        }
        case "artilleryFire": {
          this.smoke(x, y, 8, 1.25, ["#55575a", "#8a8c8f", "#c9c5bd"]);
          this.spark(x, y, 8, SPARK_COLORS, 160, 420, 1.2, 3);
          this.rings.push({ x, y: y + 4, r0: 8, r1: 64, life: 0.32, max: 0.32, color: "#ff9c5a", lw: 2.4, flat: true, fill: 0, delay: 0 });
          this.shake = Math.min(34, this.shake + 4.2);
          break;
        }
        case "ewPulse": {
          const radius = n(e.radius, 180);
          const hit = n(e.hit, 0);
          this.rings.push({ x, y: y + 46, r0: 12, r1: radius, life: 0.42, max: 0.42, color: "#74a8ff", lw: 3.4, flat: true, fill: 0.16, delay: 0 });
          this.rings.push({ x, y: y + 46, r0: 6, r1: radius * 0.72, life: 0.32, max: 0.32, color: "#e6f3ff", lw: 1.6, flat: true, fill: 0, delay: 0.03 });
          this.spark(x, y - 74, 5, ["#74a8ff", "#b9dcff", "#ffffff"], 60, 200, 1, 2.2);
          if (hit > 0) {
            this.screenFlash = Math.max(this.screenFlash, 0.06);
            this.flashColor = "#a9d4ff";
          }
          break;
        }
        case "defeat": {
          this.screenFlash = Math.max(this.screenFlash, 0.28);
          this.flashColor = "#ff6a58";
          this.shake = Math.min(34, this.shake + 12);
          break;
        }
        default:
          break;
      }
    }
    // ---------------------------------------------------------------- geometry
    bezier(m, p) {
      const u = 1 - p;
      return {
        x: u * u * m.x0 + 2 * u * p * m.cx + p * p * m.x1,
        y: u * u * m.y0 + 2 * u * p * m.cy + p * p * m.y1
      };
    }
    jetPos(j, p) {
      return { x: lerp(j.x0, j.x1, p), y: lerp(j.y0, j.y1, p) };
    }
    // ----------------------------------------------------------------- ground
    drawGround(ctx, eng, t) {
      this.drawScorches(ctx);
      this.drawWarnings(ctx, eng, t);
      this.drawBombTargets(ctx, eng, t);
      this.drawAimMarkers(ctx, t);
      this.drawCram(ctx, eng, t);
    }
    drawScorches(ctx) {
      if (!this.scorches.length) return;
      ctx.save();
      for (const sc of this.scorches) {
        ctx.save();
        ctx.translate(sc.x, sc.y);
        ctx.scale(1, 0.64);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, sc.r);
        g.addColorStop(0, `rgba(4,6,9,${sc.alpha})`);
        g.addColorStop(0.5, `rgba(6,8,11,${sc.alpha * 0.72})`);
        g.addColorStop(0.82, `rgba(10,10,12,${sc.alpha * 0.22})`);
        g.addColorStop(1, "rgba(8,8,10,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, sc.r, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    drawWarnings(ctx, eng, t) {
      if (!eng.warnings || !eng.warnings.length) return;
      ctx.save();
      for (const w of eng.warnings) {
        const k = clamp2(w.t / w.delay, 0, 1);
        const rx = w.radius * 0.95;
        const ry = rx * 0.6;
        ctx.save();
        ctx.translate(w.x, w.y);
        if (k > 0.6) {
          ctx.fillStyle = hexA("#ff5746", (k - 0.6) * 0.6);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
          ctx.fill();
        }
        ctx.strokeStyle = hexA("#ff5746", 0.4 + 0.5 * k);
        ctx.lineWidth = 2.6;
        ctx.setLineDash([11, 9]);
        ctx.lineDashOffset = -t * 42;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        const sc = 1 - k;
        ctx.strokeStyle = hexA("#ffd0c8", 0.55 + 0.4 * k);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.max(3, rx * sc), Math.max(2, ry * sc), 0, 0, TAU);
        ctx.stroke();
        const cr = 16 + 10 * k;
        ctx.strokeStyle = hexA("#ffd0c8", 0.6);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-cr, 0);
        ctx.lineTo(-cr + 8, 0);
        ctx.moveTo(cr - 8, 0);
        ctx.lineTo(cr, 0);
        ctx.moveTo(0, -cr * 0.62);
        ctx.lineTo(0, -cr * 0.62 + 6);
        ctx.moveTo(0, cr * 0.62 - 6);
        ctx.lineTo(0, cr * 0.62);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawBombTargets(ctx, eng, t) {
      if (!eng.bombs || !eng.bombs.length) return;
      ctx.save();
      for (const b of eng.bombs) {
        if (b.dead || b.exploded) continue;
        const k = clamp2(b.t / b.delay, 0, 1);
        const r = b.radius * 0.92;
        ctx.save();
        ctx.translate(b.x, b.y);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, hexA("#ff5746", 0.22 + 0.25 * k));
        g.addColorStop(0.7, hexA("#ff5746", 0.1 + 0.1 * k));
        g.addColorStop(1, hexA("#ff5746", 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.62, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = hexA("#ff8a7a", 0.55 + 0.4 * k);
        ctx.lineWidth = 2.2;
        ctx.setLineDash([9, 7]);
        ctx.lineDashOffset = t * 36;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.62, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        const sc = 1.4 - 0.4 * k;
        ctx.strokeStyle = hexA("#fff0e8", 0.35 + 0.45 * k);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * sc, r * sc * 0.62, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawAimMarkers(ctx, _t) {
      for (const a of this.aimMarkers) {
        const k = clamp2(a.t / a.dur, 0, 1);
        const col = a.color;
        ctx.save();
        ctx.translate(a.x, a.y);
        const r = a.radius;
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, hexA(col, 0.2 + 0.16 * k));
        g.addColorStop(1, hexA(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.64, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = hexA(col, 0.9);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.64, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([12, 10]);
        ctx.lineDashOffset = this.clock * 70;
        ctx.strokeStyle = hexA("#fff0ea", 0.85);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * (1.32 - 0.32 * k), r * (1.32 - 0.32 * k) * 0.64, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 4; i++) {
          const ang = i * Math.PI / 2 + Math.PI / 4 + this.clock * 1.4;
          const cx = Math.cos(ang) * r * 1.16;
          const cy = Math.sin(ang) * r * 1.16 * 0.64;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(ang + Math.PI / 2);
          ctx.strokeStyle = hexA("#fff4ef", 0.9);
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, -11);
          ctx.lineTo(0, 0);
          ctx.lineTo(11, 0);
          ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = hexA("#fff4ef", 0.85);
        ctx.beginPath();
        ctx.arc(0, 0, 4 + 3 * Math.sin(this.clock * 22), 0, TAU);
        ctx.fill();
        ctx.font = `700 17px ${FONT_TECH}`;
        ctx.textAlign = "center";
        ctx.fillStyle = hexA("#fff4ef", 0.95);
        ctx.fillText("AIRSTRIKE INBOUND", 0, r * 0.64 + 30);
        ctx.font = `400 18px ${FONT_DISPLAY}`;
        ctx.fillStyle = hexA(col, 0.95);
        ctx.fillText("\u7A7A\u88AD\u5750\u6807\u5DF2\u9501\u5B9A", 0, r * 0.64 + 52);
        ctx.restore();
      }
    }
    drawCram(ctx, eng, t) {
      if (!eng.laneDefense) return;
      for (let row = 0; row < 5; row++) {
        const ld = eng.laneDefense[row];
        const st = this.cram[row];
        if (!ld) continue;
        const cx = CRAM_X;
        const gy = centerY(row) + 20;
        const firing = st.activeT > 0.06;
        const wrecked = ld.used && !firing && st.activeT <= 0.06;
        const kick = firing ? Math.sin(t * 96 + row * 2.1) * 0.5 + 0.5 : 0;
        ctx.save();
        ctx.translate(cx, gy);
        const sg = ctx.createRadialGradient(0, 4, 2, 0, 4, 34);
        sg.addColorStop(0, "rgba(0,0,0,0.5)");
        sg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save();
        ctx.scale(1, 0.36);
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(0, 12, 34, 0, TAU);
        ctx.fill();
        ctx.restore();
        const baseG = ctx.createLinearGradient(0, -14, 0, 6);
        baseG.addColorStop(0, "#313c4a");
        baseG.addColorStop(1, "#141b23");
        ctx.fillStyle = baseG;
        this.roundRect(ctx, -27, -12, 54, 18, 4);
        ctx.fill();
        ctx.strokeStyle = "rgba(170,205,235,0.26)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = wrecked ? "#5a3a34" : "#ffb23e";
        for (let i = -3; i <= 3; i++) {
          ctx.save();
          ctx.translate(i * 7, -3);
          ctx.rotate(-0.6);
          ctx.fillRect(-1.8, -6, 3.4, 11);
          ctx.restore();
        }
        ctx.fillStyle = "rgba(6,10,14,0.45)";
        ctx.fillRect(-27, -1, 54, 7);
        const pedG = ctx.createLinearGradient(-9, 0, 9, 0);
        pedG.addColorStop(0, "#1a232e");
        pedG.addColorStop(0.45, "#3b4a5c");
        pedG.addColorStop(1, "#131b24");
        ctx.fillStyle = pedG;
        ctx.fillRect(-9, -30, 18, 20);
        ctx.strokeStyle = "rgba(0,0,0,0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(-9, -30, 18, 20);
        ctx.font = `700 10px ${FONT_TECH}`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(190,214,232,0.62)";
        ctx.fillText("C-RAM", 0, 22);
        if (wrecked) {
          ctx.save();
          ctx.translate(0, -30);
          ctx.rotate(0.42);
          ctx.fillStyle = "#2a2f38";
          this.roundRect(ctx, -15, -11, 30, 20, 6);
          ctx.fill();
          ctx.fillStyle = "#1a1e25";
          ctx.fillRect(8, -4, 26, 7);
          ctx.fillStyle = "#0e1116";
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, TAU);
          ctx.fill();
          ctx.restore();
          ctx.globalCompositeOperation = "lighter";
          const sm = sprite("#ff7b2e", "glow");
          const al = 0.1 + 0.08 * Math.sin(t * 3.2 + row);
          ctx.globalAlpha = al;
          ctx.drawImage(sm, -14, -54, 28, 28);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = "#ff5746";
          ctx.beginPath();
          ctx.arc(18, -14, 2.4, 0, TAU);
          ctx.fill();
        } else {
          const ra = ld.available && !ld.used ? t * 0.9 + row : t * 14;
          ctx.save();
          ctx.translate(0, -33);
          ctx.rotate(ra);
          ctx.fillStyle = "#273340";
          ctx.strokeStyle = "#7fa6c4";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(0, -17, 9, 4.4, 0, 0, TAU);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          const hg = ctx.createRadialGradient(-5, -38, 2, 0, -33, 17);
          hg.addColorStop(0, "#5d7088");
          hg.addColorStop(0.55, "#2d3c4d");
          hg.addColorStop(1, "#131a22");
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(0, -33, 14, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "rgba(8,12,17,0.8)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.fillStyle = "#2b2f2c";
          this.roundRect(ctx, -22, -36, 12, 14, 2);
          ctx.fill();
          ctx.fillStyle = "#c9973a";
          ctx.fillRect(-20, -32, 8, 2.4);
          ctx.save();
          ctx.translate(-kick * 3.4, 0);
          const bg = ctx.createLinearGradient(0, -41, 0, -25);
          bg.addColorStop(0, "#6a7c90");
          bg.addColorStop(0.5, "#2b3846");
          bg.addColorStop(1, "#11171e");
          ctx.fillStyle = bg;
          this.roundRect(ctx, 6, -41, 32, 16, 4);
          ctx.fill();
          ctx.fillStyle = "#0c1117";
          for (let i = 0; i < 4; i++) {
            ctx.fillRect(34, -39 + i * 3.6, 9, 2);
          }
          ctx.fillStyle = "#3a4a5c";
          this.roundRect(ctx, 36, -42.5, 4.5, 19, 2);
          ctx.fill();
          ctx.restore();
          if (firing) {
            ctx.globalCompositeOperation = "lighter";
            const fl = Math.random();
            const fx = 44 - kick * 3;
            const fy = -33 + rnd(-3, 3);
            ctx.globalAlpha = 0.9;
            ctx.drawImage(sprite("#ffb23e", "glow"), fx - 30 - fl * 10, fy - 30, 60 + fl * 20, 60 + fl * 20);
            ctx.globalAlpha = 1;
            ctx.drawImage(sprite("#fff7e0", "glow"), fx - 15, fy - 15, 30, 30);
            ctx.globalCompositeOperation = "source-over";
            ctx.globalAlpha = 0.28 + 0.2 * Math.sin(t * 40 + row);
            ctx.fillStyle = "#ffd479";
            this.roundRect(ctx, 30, -42, 12, 18, 3);
            ctx.fill();
            ctx.globalAlpha = 1;
            if (Math.random() < 0.3) {
              this.addParticle({
                x: cx + 42,
                y: gy - 33 + rnd(-6, 6),
                vx: rnd(-10, 40),
                vy: rnd(-50, -14),
                life: rnd(0.35, 0.6),
                max: 0.6,
                size: rnd(5, 9),
                color: "#c9a25e",
                kind: "spark",
                rot: 0,
                vr: 0,
                grav: 380,
                drag: 0.8,
                alpha: 1,
                grow: 1
              });
            }
          }
          const led = ld.available && !ld.used ? "#7fe08a" : "#ffb23e";
          ctx.fillStyle = led;
          ctx.beginPath();
          ctx.arc(-9, -22, 2.4, 0, TAU);
          ctx.fill();
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 5 + row);
          ctx.drawImage(sprite(led, "glow"), -19, -32, 20, 20);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }
        ctx.restore();
      }
    }
    roundRect(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }
    // -------------------------------------------------------------------- air
    drawAir(ctx, eng, t) {
      ctx.save();
      this.drawTracers(ctx);
      this.drawParticles(ctx);
      this.drawBeams(ctx);
      this.drawBullets(ctx, eng, t);
      this.drawShells(ctx, eng);
      this.drawStrikes(ctx, eng, t);
      this.drawRockets(ctx, eng);
      this.drawBombs(ctx, eng);
      this.drawIncoming(ctx, eng);
      this.drawRings(ctx);
      this.drawEmp(ctx, eng);
      this.drawRepair(ctx, eng);
      this.drawTexts(ctx);
      this.drawJets(ctx);
      ctx.restore();
    }
    drawTracers(ctx) {
      if (!this.tracers.length) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const tr of this.tracers) {
        const k = clamp2(tr.life / tr.max, 0, 1);
        const ox = tr.dx * tr.off;
        const oy = tr.dy * tr.off;
        ctx.strokeStyle = hexA(tr.color, 0.28 * k);
        ctx.lineWidth = tr.width * 3.4;
        ctx.beginPath();
        ctx.moveTo(tr.x0 + ox, tr.y0 + oy);
        ctx.lineTo(tr.x1 + ox, tr.y1 + oy);
        ctx.stroke();
        ctx.strokeStyle = hexA(tr.color, 0.95 * k);
        ctx.lineWidth = tr.width;
        ctx.beginPath();
        ctx.moveTo(tr.x0 + ox, tr.y0 + oy);
        ctx.lineTo(tr.x1 + ox, tr.y1 + oy);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawParticles(ctx) {
      if (!this.particles.length) return;
      ctx.save();
      for (const p of this.particles) {
        if (p.kind === "debris") continue;
        if (p.kind === "spark" || p.kind === "fire") continue;
        const k = clamp2(p.life / p.max, 0, 1);
        const size = p.size * (1 + p.grow * (1 - k));
        ctx.globalAlpha = p.alpha * k * (p.kind === "dust" ? 1 : 0.95);
        ctx.drawImage(sprite(p.color, "puff"), p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      for (const p of this.particles) {
        if (p.kind !== "debris") continue;
        const k = clamp2(p.life / p.max, 0, 1);
        ctx.globalAlpha = p.alpha * Math.min(1, k * 3);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const p of this.particles) {
        if (p.kind !== "spark") continue;
        const k = clamp2(p.life / p.max, 0, 1);
        const tx = p.x - p.vx * 0.028;
        const ty = p.y - p.vy * 0.028;
        ctx.globalAlpha = clamp2(k * 1.5, 0, 1);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * (0.55 + 0.45 * k);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      for (const p of this.particles) {
        if (p.kind !== "fire") continue;
        const k = clamp2(p.life / p.max, 0, 1);
        const size = p.size * (0.7 + p.grow * (1 - k)) * (1.25 - 0.35 * k);
        ctx.globalAlpha = clamp2(k * 1.2, 0, 1);
        ctx.drawImage(sprite(p.color, "glow"), p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.restore();
    }
    drawBeams(ctx) {
      if (!this.beams.length) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const b of this.beams) {
        const k = clamp2(b.life / b.max, 0, 1);
        const a = Math.pow(k, 0.7);
        const dx = b.x1 - b.x0;
        const dy = b.y1 - b.y0;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        if (b.kind === "rail") {
          const width = b.width * (0.55 + 0.45 * k);
          for (let pass = 0; pass < 3; pass++) {
            const jitter = pass === 0 ? 1 : 0;
            ctx.strokeStyle = pass === 0 ? hexA(b.color, 0.22 * a) : pass === 1 ? hexA(b.color, 0.86 * a) : hexA("#ffffff", 0.96 * a);
            ctx.lineWidth = pass === 0 ? width * 3.2 : pass === 1 ? width : Math.max(2, width * 0.36);
            ctx.beginPath();
            const segs = 26;
            for (let i = 0; i <= segs; i++) {
              const p = i / segs;
              let off = 0;
              if (jitter && i > 0 && i < segs) off = (hashN(Math.floor(this.clock * 45) * 13.7 + i * 3.1 + b.x0) - 0.5) * 22 * k;
              const px = b.x0 + dx * p + nx * off;
              const py = b.y0 + dy * p + ny * off;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = hexA("#e8fbff", 0.8 * a);
          ctx.lineWidth = 1.8;
          for (let arc = 0; arc < 2; arc++) {
            ctx.beginPath();
            const segs = 18;
            const seed = Math.floor(this.clock * 40) + arc * 17 + b.x0;
            for (let i = 0; i <= segs; i++) {
              const p = (i + arc * 5) / (segs + 5);
              if (p > 1) break;
              const off = (hashN(seed + i * 2.3) - 0.5) * 44;
              const px = b.x0 + dx * p + nx * off;
              const py = b.y0 + dy * p + ny * off;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
        } else {
          const width = b.width * (0.6 + 0.4 * k);
          ctx.strokeStyle = hexA(b.color, 0.3 * a);
          ctx.lineWidth = width * 4;
          ctx.beginPath();
          ctx.moveTo(b.x0, b.y0);
          ctx.lineTo(b.x1, b.y1);
          ctx.stroke();
          ctx.strokeStyle = hexA(b.color, 0.92 * a);
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(b.x0, b.y0);
          ctx.lineTo(b.x1, b.y1);
          ctx.stroke();
          ctx.strokeStyle = hexA("#ffffff", 0.95 * a);
          ctx.lineWidth = Math.max(1, width * 0.4);
          ctx.beginPath();
          ctx.moveTo(b.x0, b.y0);
          ctx.lineTo(b.x1, b.y1);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    drawBullets(ctx, eng, t) {
      if (!eng.bullets.length) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const b of eng.bullets) {
        if (b.dead) continue;
        if (b.kind === "cryo") {
          ctx.globalAlpha = 0.35;
          ctx.drawImage(sprite("#62e4ff", "glow"), b.x - 16, b.y - 16, 32, 32);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = hexA("#aef4ff", 0.7);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(b.x - 18, b.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.fillStyle = "#e8fcff";
          ctx.beginPath();
          ctx.arc(b.x, b.y, 2.6, 0, TAU);
          ctx.fill();
        } else if (b.kind === "mg") {
          const jit = Math.sin(t * 60 + b.bid * 2.3) * 1.4;
          ctx.strokeStyle = hexA("#ffd479", 0.32);
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(b.x - 16, b.y + jit);
          ctx.lineTo(b.x + 2, b.y + jit);
          ctx.stroke();
          ctx.strokeStyle = "#fff2c2";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(b.x - 14, b.y + jit);
          ctx.lineTo(b.x + 2, b.y + jit);
          ctx.stroke();
        } else {
          ctx.strokeStyle = hexA("#ffb23e", 0.36);
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(b.x - 26, b.y);
          ctx.lineTo(b.x + 2, b.y);
          ctx.stroke();
          ctx.strokeStyle = "#fff1c4";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(b.x - 22, b.y);
          ctx.lineTo(b.x + 2, b.y);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    shellSample(s2, p, arc) {
      const k = clamp2(p, 0, 1);
      return {
        x: lerp(s2.x0, s2.x1, k),
        y: lerp(s2.y0, s2.y1, k) - Math.sin(Math.PI * k) * arc
      };
    }
    drawShells(ctx, eng) {
      if (!eng.shells.length) return;
      ctx.save();
      for (const sh of eng.shells) {
        if (sh.dead) continue;
        const isArt = sh.kind === "artillery";
        const delay = sh.delay || 0;
        if (sh.t < delay) continue;
        const dist = Math.hypot(sh.x1 - sh.x0, sh.y1 - sh.y0);
        const arc = clamp2(dist * (isArt ? 0.36 : 0.3), 70, isArt ? 250 : 210);
        const p = clamp2((sh.t - delay) / sh.dur, 0, 1);
        const k = isArt ? 1.38 : 1;
        if (isArt) {
          ctx.save();
          ctx.globalAlpha = 0.36 + 0.2 * Math.sin(this.clock * 18 + sh.sid);
          ctx.strokeStyle = "#ff9c5a";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(sh.x1, sh.y1 + 8, 26, 11, 0, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = 0.22 * (1 - 0.45 * Math.sin(Math.PI * p));
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.ellipse(lerp(sh.x0, sh.x1, p), lerp(sh.y0, sh.y1, p) + 10 + (isArt ? 18 : 0), 9 * k, 4 * k, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "source-over";
        const trailN = isArt ? 9 : 6;
        for (let i = 1; i <= trailN; i++) {
          const pos = this.shellSample(sh, p - i * (isArt ? 0.036 : 0.045), arc);
          const size = (isArt ? 23 : 16) - i * 1.6;
          ctx.globalAlpha = (isArt ? 0.34 : 0.26) * (1 - i / (trailN + 2));
          ctx.drawImage(sprite(isArt ? "#e3c9b4" : "#cfd6dd", "puff"), pos.x - size / 2, pos.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
        const a = this.shellSample(sh, p - 0.03, arc);
        const b = this.shellSample(sh, p, arc);
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(ang);
        ctx.scale(k, k);
        ctx.fillStyle = "#2b3138";
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 4.4, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = isArt ? "#ffb488" : "#8c98a6";
        ctx.fillRect(-5, -4.8, 6, 2);
        ctx.fillStyle = "#1a1f25";
        ctx.beginPath();
        ctx.moveTo(-7, 0);
        ctx.lineTo(-12, -4);
        ctx.lineTo(-12, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.85;
        const gs = isArt ? 34 : 22;
        ctx.drawImage(sprite(isArt ? "#ff9c5a" : "#ffb23e", "glow"), b.x - gs / 2, b.y - gs / 2, gs, gs);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
    }
    strikePos(st, p) {
      const k = clamp2(p, 0, 1);
      if (st.kind === "atgm") {
        const baseY = lerp(st.y0, st.y1, k);
        const h = Math.sin(Math.PI * k) * 152 + Math.sin(Math.PI * Math.min(1, k * 2)) * 20;
        return { x: lerp(st.x0, st.x1, k) + Math.sin(Math.PI * k) * 22, y: baseY - h };
      }
      return { x: lerp(st.x0, st.x1, k), y: lerp(st.y0, st.y1, k) - Math.sin(Math.PI * k) * 76 };
    }
    drawStrikes(ctx, eng, t) {
      const list = eng.strikes;
      if (!list || !list.length) return;
      for (const st of list) {
        if (st.dead) continue;
        const p = clamp2(st.t / st.dur, 0, 1);
        const pos = this.strikePos(st, p);
        const prev = this.strikePos(st, Math.max(0, p - 0.03));
        const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
        const isAtgm = st.kind === "atgm";
        const col = isAtgm ? "#ffb347" : "#8ce99a";
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        const n2 = isAtgm ? 7 : 5;
        for (let i = 1; i <= n2; i++) {
          const tp = this.strikePos(st, p - i * 0.036);
          const size = (isAtgm ? 19 : 13) - i * 1.6;
          ctx.globalAlpha = (isAtgm ? 0.34 : 0.26) * (1 - i / (n2 + 2));
          ctx.drawImage(sprite(isAtgm ? "#ddd0bf" : "#b7dfc2", "puff"), tp.x - size / 2, tp.y - size / 2, size, size);
        }
        ctx.restore();
        ctx.save();
        const pulseA = 0.34 + 0.26 * Math.sin(t * 13 + st.sid);
        const rr2 = isAtgm ? st.radius : st.radius;
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = hexA(col, Math.max(0.2, pulseA));
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 5]);
        ctx.lineDashOffset = -t * 32;
        ctx.beginPath();
        ctx.ellipse(st.x1, st.y1 + 8, rr2, rr2 * 0.44, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(st.x1 - 10, st.y1 + 8);
        ctx.lineTo(st.x1 - 3, st.y1 + 8);
        ctx.moveTo(st.x1 + 3, st.y1 + 8);
        ctx.lineTo(st.x1 + 10, st.y1 + 8);
        ctx.moveTo(st.x1, st.y1 - 2);
        ctx.lineTo(st.x1, st.y1 + 5);
        ctx.moveTo(st.x1, st.y1 + 11);
        ctx.lineTo(st.x1, st.y1 + 18);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(ang);
        if (isAtgm) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const g = ctx.createRadialGradient(-15, 0, 0, -15, 0, 26);
          g.addColorStop(0, "rgba(255,220,150,0.95)");
          g.addColorStop(0.45, "rgba(255,150,60,0.5)");
          g.addColorStop(1, "rgba(255,120,40,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(-15, 0, 26, 0, TAU);
          ctx.fill();
          ctx.restore();
          ctx.fillStyle = "#ffd479";
          ctx.beginPath();
          ctx.moveTo(-10, -3);
          ctx.lineTo(-25, 0);
          ctx.lineTo(-10, 3);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#fff3cf";
          ctx.beginPath();
          ctx.moveTo(-10, -1.4);
          ctx.lineTo(-18, 0);
          ctx.lineTo(-10, 1.4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#dfe6e9";
          ctx.beginPath();
          ctx.moveTo(-11, -4);
          ctx.lineTo(6, -4);
          ctx.lineTo(15, 0);
          ctx.lineTo(6, 4);
          ctx.lineTo(-11, 4);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#1a2229";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.fillStyle = "#ff8a3c";
          ctx.beginPath();
          ctx.moveTo(7, -4);
          ctx.lineTo(15, 0);
          ctx.lineTo(7, 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#5a6670";
          ctx.beginPath();
          ctx.moveTo(-10, -4);
          ctx.lineTo(-15, -9);
          ctx.lineTo(-7, -4);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-10, 4);
          ctx.lineTo(-15, 9);
          ctx.lineTo(-7, 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#8c99a3";
          ctx.fillRect(-5, -4.6, 6, 1.8);
        } else {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (const [rx, ry] of [
            [-11, -9],
            [9, -10],
            [-9, 8],
            [10, 7]
          ]) {
            const flick = 0.24 + 0.14 * Math.sin(t * 40 + rx * 0.7 + st.sid);
            ctx.fillStyle = `rgba(190,235,215,${flick})`;
            ctx.beginPath();
            ctx.ellipse(rx, ry, 10, 3.8, 0, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = "rgba(220,250,235,0.5)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(rx, ry, 10, 3.8, 0, 0, TAU);
            ctx.stroke();
          }
          ctx.restore();
          ctx.strokeStyle = "#1a2229";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-11, -9);
          ctx.lineTo(0, 0);
          ctx.lineTo(9, -10);
          ctx.moveTo(-9, 8);
          ctx.lineTo(0, 0);
          ctx.lineTo(10, 7);
          ctx.stroke();
          ctx.strokeStyle = "#68757e";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(-11, -9);
          ctx.lineTo(0, 0);
          ctx.lineTo(9, -10);
          ctx.moveTo(-9, 8);
          ctx.lineTo(0, 0);
          ctx.lineTo(10, 7);
          ctx.stroke();
          ctx.fillStyle = "#48565f";
          ctx.beginPath();
          ctx.ellipse(0, 0, 8, 4.6, 0, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "#141c22";
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = "#8ce99a";
          ctx.beginPath();
          ctx.arc(6, 0, 2.2, 0, TAU);
          ctx.fill();
          ctx.fillStyle = "#ff8a3c";
          ctx.fillRect(10, -2.6, 5, 5.2);
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const g = ctx.createRadialGradient(4, 0, 0, 4, 0, 22);
          g.addColorStop(0, "rgba(140,233,154,0.45)");
          g.addColorStop(1, "rgba(140,233,154,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(4, 0, 22, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
    }
    drawRockets(ctx, eng) {
      if (!eng.rockets.length) return;
      ctx.save();
      for (const r of eng.rockets) {
        if (r.dead) continue;
        const p = clamp2(r.t / r.dur, 0, 1);
        const arc = 22;
        const sample = (q) => {
          const k = clamp2(q, 0, 1);
          return { x: lerp(r.x0, r.x1, k), y: lerp(r.y0, r.y1, k) - Math.sin(Math.PI * k) * arc };
        };
        const pos = sample(p);
        ctx.save();
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.ellipse(pos.x, pos.y + 42, 11, 4, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "source-over";
        for (let i = 1; i <= 8; i++) {
          const sp = sample(p - i * 0.038);
          const size = 20 - i * 1.5;
          ctx.globalAlpha = 0.34 * (1 - i / 10);
          ctx.drawImage(sprite(i % 2 ? "#b9c0c8" : "#7c838c", "puff"), sp.x - size / 2, sp.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
        const prev = sample(p - 0.03);
        const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(ang);
        ctx.fillStyle = "#3d4438";
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 4.2, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#8f5a3c";
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(15, -2.6);
        ctx.lineTo(15, 2.6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#23282f";
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(-14, -4.4);
        ctx.lineTo(-14, 4.4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.9;
        ctx.drawImage(sprite("#ffd479", "glow"), pos.x - 16, pos.y - 16, 32, 32);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
    }
    drawBombs(ctx, eng) {
      if (!eng.bombs.length) return;
      ctx.save();
      for (const b of eng.bombs) {
        if (b.dead) continue;
        if (b.exploded) continue;
        const k = clamp2(b.t / b.delay, 0, 1);
        const bx = b.x + 190 * (1 - k);
        const by = b.y - 640 * (1 - k);
        const ang = Math.atan2(640, -190);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = 1; i <= 5; i++) {
          const ix = bx + 190 * i * 0.035;
          const iy = by - 640 * i * 0.035;
          ctx.globalAlpha = 0.3 * (1 - i / 7);
          const size = 22 - i * 2.4;
          ctx.drawImage(sprite("#bfe9ff", "glow"), ix - size / 2, iy - size / 2, size, size);
        }
        ctx.restore();
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ang);
        ctx.fillStyle = "#3c443d";
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 8.5, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#5a6559";
        ctx.beginPath();
        ctx.ellipse(-4, -2.4, 12, 3, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#ffcf5a";
        ctx.fillRect(4, -1.6, 5, 3.2);
        ctx.fillStyle = "#222831";
        ctx.beginPath();
        ctx.moveTo(-17, 0);
        ctx.lineTo(-28, -9);
        ctx.lineTo(-24, 0);
        ctx.lineTo(-28, 9);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.8;
        ctx.drawImage(sprite("#ffb23e", "glow"), bx - 24, by - 24, 48, 48);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
    }
    drawIncoming(ctx, eng) {
      if (!this.incoming.length) return;
      void eng;
      ctx.save();
      for (const m of this.incoming) {
        const p = clamp2(m.t / m.delay, 0, 1);
        ctx.globalCompositeOperation = "source-over";
        for (let i = 1; i <= 9; i++) {
          const q = p - i * 0.034;
          if (q <= 0) break;
          const sp = this.bezier(m, q);
          const size = 16 + i * 4.4;
          ctx.globalAlpha = 0.4 * (1 - i / 12);
          ctx.drawImage(sprite(i % 3 === 0 ? "#737983" : i % 3 === 1 ? "#4a4f58" : "#9aa2ac", "puff"), sp.x - size / 2, sp.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
        const pos = this.bezier(m, p);
        const prev = this.bezier(m, Math.max(0, p - 0.02));
        const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.85;
        ctx.drawImage(sprite("#ff9a4a", "glow"), pos.x - 30, pos.y - 30, 60, 60);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(ang);
        const bg = ctx.createLinearGradient(0, -7, 0, 7);
        bg.addColorStop(0, "#8b97a6");
        bg.addColorStop(0.5, "#3d4754");
        bg.addColorStop(1, "#1a2028");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(0, 0, 25, 7, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#ff5746";
        ctx.beginPath();
        ctx.moveTo(20, -5.5);
        ctx.lineTo(34, 0);
        ctx.lineTo(20, 5.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#232a33";
        ctx.beginPath();
        ctx.moveTo(-16, -5);
        ctx.lineTo(-28, -13);
        ctx.lineTo(-22, -3);
        ctx.lineTo(-22, 3);
        ctx.lineTo(-28, 13);
        ctx.lineTo(-16, 5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#c8d2dd";
        ctx.fillRect(-8, -7.2, 5, 2.2);
        ctx.fillStyle = "#ffcf5a";
        ctx.fillRect(4, -6.4, 4, 2);
        ctx.restore();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(this.clock * 30 + m.seed);
        ctx.drawImage(sprite("#ff5746", "glow"), pos.x - 12, pos.y - 12, 24, 24);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
    }
    drawRings(ctx) {
      if (!this.rings.length) return;
      ctx.save();
      for (const r of this.rings) {
        if (r.delay > 0) continue;
        const p = 1 - clamp2(r.life / r.max, 0, 1);
        const rad = lerp(r.r0, r.r1, easeOutCubic(p));
        const a = Math.pow(1 - p, 1.35);
        if (a <= 4e-3) continue;
        ctx.save();
        ctx.translate(r.x, r.y);
        if (r.flat) ctx.scale(1, 0.62);
        if (r.fill > 0) {
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, rad));
          g.addColorStop(0, hexA(r.color, 0.7 * r.fill * a));
          g.addColorStop(0.55, hexA(r.color, 0.3 * r.fill * a));
          g.addColorStop(1, hexA(r.color, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, TAU);
          ctx.fill();
        }
        if (r.lw > 0) {
          ctx.strokeStyle = hexA(r.color, 0.9 * a);
          ctx.lineWidth = Math.max(0.6, r.lw * (1 - 0.45 * p));
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, TAU);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.restore();
    }
    drawEmp(ctx, eng) {
      if (this.empT <= 0.02) return;
      const k = clamp2(this.empT / 1.15, 0, 1);
      const p = 1 - k;
      const R = 140 + 1250 * easeOutCubic(p);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 3; i++) {
        const rr2 = R * (1 - i * 0.17);
        if (rr2 > 30) {
          ctx.strokeStyle = hexA(i === 0 ? "#dffaff" : "#62e4ff", 0.5 * k * (1 - i * 0.22));
          ctx.lineWidth = 5 - i * 1.4;
          ctx.beginPath();
          ctx.arc(830, 432, rr2, 0, TAU);
          ctx.stroke();
        }
      }
      const tick = Math.floor(this.clock * 26);
      for (const e of eng.enemies) {
        if (e.dead) continue;
        const c = enemyCenter(e);
        for (let bolt = 0; bolt < 3; bolt++) {
          const seed = tick * 7.7 + e.eid * 3.3 + bolt * 19.1;
          const startAng = hashN(seed + 0.5) * TAU;
          const pts = [];
          const steps = 7;
          for (let i = 0; i <= steps; i++) {
            const ang = startAng + i * 0.36 + (hashN(seed + i * 2.77) - 0.5) * 0.55;
            const rad = 34 + hashN(seed + i * 5.13 + bolt) * 46;
            pts.push([c.x + Math.cos(ang) * rad, c.y + Math.sin(ang) * rad * 0.82]);
          }
          for (let pass = 0; pass < 2; pass++) {
            ctx.strokeStyle = pass === 0 ? hexA("#62e4ff", 0.3 * k) : hexA("#f2fdff", 0.92 * k);
            ctx.lineWidth = pass === 0 ? 7 : 2;
            ctx.beginPath();
            for (let i = 0; i < pts.length; i++) {
              if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
              else ctx.lineTo(pts[i][0], pts[i][1]);
            }
            ctx.stroke();
          }
        }
        ctx.fillStyle = hexA("#dffaff", 0.8 * k);
        for (let j = 0; j < 3; j++) {
          const sa = this.clock * 6 + j * 2.1 + e.eid;
          ctx.beginPath();
          ctx.arc(c.x + Math.cos(sa) * 24, c.y - 44 - j * 8 + Math.sin(sa) * 4, 2.2, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    drawRepair(ctx, eng) {
      if (this.repairT <= 0.02) return;
      const k = clamp2(this.repairT / 1.3, 0, 1);
      const p = 1 - k;
      ctx.save();
      for (const u of eng.units) {
        if (u.dead) continue;
        const cx = u.x;
        const fy = u.y;
        const rx = 26 + 18 * easeOutCubic(p);
        ctx.strokeStyle = hexA("#7fe08a", 0.7 * k);
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(cx, fy + 2, rx, rx * 0.42, 0, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 2; i++) {
          const px = cx + (i === 0 ? -15 : 16);
          const py = fy - 62 - i * 18 - p * 34;
          const sz = 6.5 + (i === 0 ? 1 : -0.6);
          ctx.fillStyle = hexA("#9af0a4", 0.95 * k);
          ctx.fillRect(px - sz, py - sz * 0.34, sz * 2, sz * 0.68);
          ctx.fillRect(px - sz * 0.34, py - sz, sz * 0.68, sz * 2);
        }
      }
      ctx.restore();
    }
    drawTexts(ctx) {
      if (!this.texts.length) return;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const tx of this.texts) {
        const k = clamp2(tx.life / tx.max, 0, 1);
        const alpha = clamp2(k * 2.6, 0, 1);
        const font = tx.font === "tech" ? FONT_TECH : tx.font === "display" ? FONT_DISPLAY : FONT_BODY;
        ctx.font = `${tx.weight} ${tx.size}px ${font}`;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(3, tx.size * 0.2);
        ctx.strokeStyle = "rgba(4,8,12,0.82)";
        ctx.lineJoin = "round";
        ctx.strokeText(tx.text, tx.x, tx.y);
        ctx.fillStyle = tx.color;
        ctx.fillText(tx.text, tx.x, tx.y);
      }
      ctx.restore();
    }
    drawJets(ctx) {
      if (!this.jets.length) return;
      ctx.save();
      for (const j of this.jets) {
        if (j.t < j.delay) continue;
        const p = clamp2((j.t - j.delay) / j.dur, 0, 1);
        const active = p < 1;
        const tailP = active ? p : 1;
        const trailLen = 0.3;
        const steps = 12;
        for (let i = 0; i < steps; i++) {
          const q0 = Math.max(0, tailP - trailLen * ((i + 1) / steps));
          const q1 = Math.max(0, tailP - trailLen * (i / steps));
          if (q1 <= q0) continue;
          const a0 = this.jetPos(j, q0);
          const a1 = this.jetPos(j, q1);
          const fade = active ? 1 - i / steps : (1 - (tailP - q0) / trailLen) * 0.5;
          for (let engn = -1; engn <= 1; engn += 2) {
            ctx.strokeStyle = `rgba(232,240,247,${0.2 * fade * (active ? 1 : 0.4)})`;
            ctx.lineWidth = 7 + i * 1.1;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(a0.x + 8 * j.scale, a0.y + engn * 9 * j.scale);
            ctx.lineTo(a1.x + 8 * j.scale, a1.y + engn * 9 * j.scale);
            ctx.stroke();
          }
        }
        if (!active) continue;
        const pos = this.jetPos(j, p);
        const slope = Math.atan2(j.y1 - j.y0, j.x1 - j.x0) - Math.PI;
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(slope);
        ctx.scale(j.scale, j.scale);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.85;
        ctx.drawImage(sprite("#62d8ff", "glow"), 38, -18, 44, 36);
        ctx.drawImage(sprite("#fff1c4", "glow"), 42, -11, 26, 22);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "#33414f";
        ctx.beginPath();
        ctx.moveTo(10, -3);
        ctx.lineTo(-26, -40);
        ctx.lineTo(-40, -38);
        ctx.lineTo(-14, -2);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(10, 3);
        ctx.lineTo(-26, 40);
        ctx.lineTo(-40, 38);
        ctx.lineTo(-14, 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#50647a";
        ctx.beginPath();
        ctx.moveTo(-8, -9);
        ctx.lineTo(-27, -36);
        ctx.lineTo(-33, -35);
        ctx.lineTo(-15, -7);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-8, 9);
        ctx.lineTo(-27, 36);
        ctx.lineTo(-33, 35);
        ctx.lineTo(-15, 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#2a3744";
        ctx.beginPath();
        ctx.moveTo(34, -4);
        ctx.lineTo(22, -20);
        ctx.lineTo(14, -19);
        ctx.lineTo(26, -3);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(34, 4);
        ctx.lineTo(22, 20);
        ctx.lineTo(14, 19);
        ctx.lineTo(26, 3);
        ctx.closePath();
        ctx.fill();
        const fg = ctx.createLinearGradient(0, -10, 0, 10);
        fg.addColorStop(0, "#6b7f94");
        fg.addColorStop(0.45, "#3c4c5d");
        fg.addColorStop(1, "#1c2631");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(-72, 0);
        ctx.lineTo(-44, -7);
        ctx.lineTo(30, -9);
        ctx.lineTo(52, -5);
        ctx.lineTo(52, 5);
        ctx.lineTo(30, 9);
        ctx.lineTo(-44, 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#7fe6ff";
        ctx.beginPath();
        ctx.ellipse(-32, -2, 12, 4.2, -0.12, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.ellipse(-35, -3.2, 5, 1.5, -0.12, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#c9973a";
        ctx.fillRect(-8, -8.6, 14, 2.4);
        ctx.fillStyle = "#0f151c";
        ctx.beginPath();
        ctx.ellipse(50, 0, 4, 5.5, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    // ---------------------------------------------------------------- overlay
    drawScreenFx(ctx) {
      if (this.screenFlash <= 5e-3) return;
      const a = clamp2(this.screenFlash, 0, 0.6);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = hexA(this.flashColor, a);
      ctx.fillRect(0, 0, 1600, 900);
      ctx.restore();
    }
  };

  // src/render/scenes.ts
  var cache = /* @__PURE__ */ new Map();
  function cached(key, paint) {
    const hit = cache.get(key);
    if (hit) return hit;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const c = cv.getContext("2d");
    paint(c);
    cache.set(key, cv);
    return cv;
  }
  function g2(ctx, x0, y0, x1, y1, stops, b) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    if (Array.isArray(stops)) {
      for (const [p, col] of stops) g.addColorStop(p, col);
    } else {
      g.addColorStop(0, stops);
      g.addColorStop(1, b ?? stops);
    }
    return g;
  }
  function speckles(ctx, rnd2, n2, x0, y0, x1, y1, colors, smin, smax) {
    for (let i = 0; i < n2; i++) {
      const x = x0 + rnd2() * (x1 - x0);
      const y = y0 + rnd2() * (y1 - y0);
      const s2 = smin + rnd2() * (smax - smin);
      ctx.fillStyle = colors[Math.floor(rnd2() * colors.length)];
      ctx.beginPath();
      ctx.ellipse(x, y, s2 * (0.6 + rnd2()), s2 * (0.3 + rnd2() * 0.5), rnd2() * 3, 0, TAU);
      ctx.fill();
    }
  }
  function crack(ctx, rnd2, x, y, len, ang, color, lw) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    let px = x;
    let py = y;
    let a = ang;
    ctx.beginPath();
    ctx.moveTo(px, py);
    const seg = Math.max(3, Math.floor(len / 14));
    for (let i = 0; i < seg; i++) {
      a += (rnd2() - 0.5) * 0.9;
      px += Math.cos(a) * 14;
      py += Math.sin(a) * 9;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  function stencil(ctx, text, x, y, size, color, align = "left", spacing = 3) {
    txt(ctx, text, x, y, { size, font: FONT_TECH, weight: 700, color, align, letterSpacing: spacing });
  }
  var PALS = {
    dusk: {
      skyTop: "#171a36",
      skyMid: "#5e3049",
      skyBot: "#f08a45",
      sun: "#ffd58a",
      sunPos: [1160, 118],
      sunR: 58,
      groundTop: "#43352f",
      groundBot: "#2a2220",
      laneA: "#3a2f2a",
      laneB: "#42352f",
      laneLine: "#d9a35b",
      laneLineStrong: "#f0bd74",
      dirtA: "#2c2421",
      dirtB: "#5b483a",
      accent: "#ffb23e",
      accent2: "#ff7a3c",
      enemy: "#ff5746",
      baseWall: ["#7a684f", "#4e4030"],
      baseBuild: ["#6a665f", "#33353c"],
      window: "#ffcf7a"
    },
    neon: {
      skyTop: "#05071a",
      skyMid: "#150f3a",
      skyBot: "#371a5c",
      sun: "#ff5fc8",
      sunPos: [1260, 92],
      sunR: 46,
      groundTop: "#141827",
      groundBot: "#090b15",
      laneA: "#141a2b",
      laneB: "#181f33",
      laneLine: "#62e4ff",
      laneLineStrong: "#8ff0ff",
      dirtA: "#090b15",
      dirtB: "#1d2440",
      accent: "#62e4ff",
      accent2: "#ff4fa3",
      enemy: "#ff4f78",
      baseWall: ["#33405c", "#1b2238"],
      baseBuild: ["#3a4664", "#141a2c"],
      window: "#62e4ff"
    },
    snow: {
      skyTop: "#132138",
      skyMid: "#2f4a6a",
      skyBot: "#93b6d0",
      sun: "#e6f3ff",
      sunPos: [330, 84],
      sunR: 42,
      groundTop: "#4f677c",
      groundBot: "#2c3d4f",
      laneA: "#526d83",
      laneB: "#5b778d",
      laneLine: "#d9efff",
      laneLineStrong: "#f2fbff",
      dirtA: "#31465a",
      dirtB: "#b7d2e4",
      accent: "#8fe3ff",
      accent2: "#62b8ff",
      enemy: "#ff6a5a",
      baseWall: ["#93aec2", "#506b82"],
      baseBuild: ["#7c97ab", "#3a4f63"],
      window: "#b9f2ff"
    },
    inferno: {
      skyTop: "#0b0608",
      skyMid: "#2a0c0d",
      skyBot: "#9c2d17",
      sun: "#ff8a3a",
      sunPos: [1120, 120],
      sunR: 52,
      groundTop: "#1e1716",
      groundBot: "#0d0a0a",
      laneA: "#1c1514",
      laneB: "#231a18",
      laneLine: "#ff8a3c",
      laneLineStrong: "#ffb066",
      dirtA: "#0b0808",
      dirtB: "#3a1c14",
      accent: "#ff7a3c",
      accent2: "#ffc04a",
      enemy: "#ff4a2e",
      baseWall: ["#4d4340", "#2a2422"],
      baseBuild: ["#3f3937", "#191616"],
      window: "#ff9a4a"
    }
  };
  function paintSkyAndHorizon(ctx, theme, p) {
    ctx.fillStyle = g2(ctx, 0, 0, 0, 170, [
      [0, p.skyTop],
      [0.55, p.skyMid],
      [1, p.skyBot]
    ]);
    ctx.fillRect(0, 0, W, 190);
    const [sx, sy] = p.sunPos;
    const glow2 = ctx.createRadialGradient(sx, sy, 0, sx, sy, 320);
    glow2.addColorStop(0, rgba(p.sun, 0.55));
    glow2.addColorStop(0.28, rgba(p.sun, 0.22));
    glow2.addColorStop(1, rgba(p.sun, 0));
    ctx.fillStyle = glow2;
    ctx.fillRect(sx - 340, 0, 680, 380);
    fillCircle(ctx, sx, sy, p.sunR, g2(ctx, sx, sy - p.sunR, sx, sy + p.sunR, [
      [0, "#fff6dc"],
      [0.45, p.sun],
      [1, rgba(p.sun, 0.85)]
    ]));
    const rnd2 = mulberry(theme.length * 97 + 11);
    for (let i = 0; i < 12; i++) {
      const cx = rnd2() * W;
      const cy = 30 + rnd2() * 82;
      const cw = 120 + rnd2() * 260;
      const ch = 6 + rnd2() * 12;
      ctx.fillStyle = theme === "snow" ? `rgba(200,222,240,${0.12 + rnd2() * 0.12})` : theme === "neon" ? `rgba(70,45,120,${0.16 + rnd2() * 0.14})` : `rgba(20,16,30,${0.28 + rnd2() * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw, ch, 0, 0, TAU);
      ctx.fill();
    }
    if (theme === "dusk") {
      ctx.fillStyle = "#6b3a42";
      ctx.beginPath();
      ctx.moveTo(-20, 150);
      for (let x = -20; x <= 1640; x += 80) {
        const h = 108 + Math.sin(x * 4e-3 + 1.1) * 16 + Math.sin(x * 0.011) * 7;
        ctx.lineTo(x, h + 20);
      }
      ctx.lineTo(1640, 170);
      ctx.lineTo(-20, 170);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,170,100,0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(60, 134);
      ctx.quadraticCurveTo(260, 108, 520, 132);
      ctx.stroke();
      ctx.fillStyle = "#38212f";
      for (const [bx, bw, bh] of [
        [300, 34, 36],
        [342, 18, 52],
        [880, 46, 30],
        [932, 26, 58],
        [962, 40, 26],
        [1010, 22, 66],
        [1430, 50, 28],
        [1488, 30, 46]
      ]) {
        ctx.fillRect(bx, 142 - bh, bw, bh);
      }
      ctx.strokeStyle = "#38212f";
      ctx.lineWidth = 2.4;
      for (const dx of [160, 640, 1240]) {
        ctx.beginPath();
        ctx.moveTo(dx, 150);
        ctx.lineTo(dx + 14, 78);
        ctx.lineTo(dx + 28, 150);
        ctx.moveTo(dx, 150);
        ctx.lineTo(dx + 28, 150);
        ctx.moveTo(dx + 7, 114);
        ctx.lineTo(dx + 21, 114);
        ctx.moveTo(dx + 4, 114);
        ctx.lineTo(dx + 24, 134);
        ctx.moveTo(dx + 24, 114);
        ctx.lineTo(dx + 4, 134);
        ctx.stroke();
      }
      for (const [mx, mh] of [
        [1010, 66],
        [932, 58],
        [342, 52]
      ]) {
        fillCircle(ctx, mx + 11, 142 - mh, 2.2, "#ff6a5a");
      }
    } else if (theme === "neon") {
      const rnd22 = mulberry(4242);
      ctx.fillStyle = "#130d2e";
      let x = -10;
      while (x < 1620) {
        const bw = 26 + rnd22() * 46;
        const bh = 30 + rnd22() * 78;
        ctx.fillRect(x, 146 - bh, bw, bh + 30);
        x += bw + 4 + rnd22() * 14;
      }
      ctx.fillStyle = "#0b0a1e";
      x = -8;
      while (x < 1620) {
        const bw = 34 + rnd22() * 58;
        const bh = 24 + rnd22() * 62;
        const top = 152 - bh;
        ctx.fillRect(x, top, bw, bh + 30);
        for (let wy = top + 6; wy < 150; wy += 8) {
          for (let wx = x + 5; wx < x + bw - 4; wx += 8) {
            const r = rnd22();
            if (r > 0.62) {
              ctx.fillStyle = r > 0.93 ? "rgba(255,79,163,0.75)" : r > 0.82 ? "rgba(98,228,255,0.7)" : "rgba(255,210,120,0.45)";
              ctx.fillRect(wx, wy, 3, 3.5);
              ctx.fillStyle = "#0b0a1e";
            }
          }
        }
        if (rnd22() > 0.7) {
          ctx.fillStyle = rnd22() > 0.5 ? "#ff4fa3" : "#62e4ff";
          ctx.fillRect(x + 4, top - 4, bw * 0.55, 3);
        }
        if (rnd22() > 0.72) {
          ctx.fillRect(x + bw * 0.45, top - 20, 2.5, 20);
          fillCircle(ctx, x + bw * 0.45 + 1, top - 22, 2.2, "#ff5746");
        }
        x += bw + 6 + rnd22() * 18;
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const ring = ctx.createRadialGradient(470, 108, 0, 470, 108, 70);
      ring.addColorStop(0, "rgba(255,79,163,0.25)");
      ring.addColorStop(1, "rgba(255,79,163,0)");
      fillCircle(ctx, 470, 108, 70, ring);
      ctx.strokeStyle = "rgba(255,110,190,0.65)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(470, 112, 34, 22, -0.2, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = "rgba(98,228,255,0.55)";
      ctx.beginPath();
      ctx.ellipse(470, 112, 46, 12, 0.35, 0, TAU);
      ctx.stroke();
      ctx.restore();
    } else if (theme === "snow") {
      for (const [col, base, amp, seed] of [
        ["#587a97", 146, 42, 1.7],
        ["#3f5f7c", 154, 30, 4.2]
      ]) {
        fillPoly(
          ctx,
          [
            [-20, 170],
            [-20, base],
            ...Array.from({ length: 22 }, (_, i) => {
              const x = i / 21 * 1640;
              return [x, base - Math.abs(Math.sin(i * 0.55 + seed)) * amp - Math.sin(i * 1.7 + seed) * 6];
            }),
            [1640, 170]
          ],
          col
        );
      }
      ctx.fillStyle = "rgba(235,246,255,0.6)";
      for (let i = 0; i < 9; i++) {
        const x = 60 + i * 180 + Math.sin(i * 2.3) * 30;
        ctx.beginPath();
        ctx.moveTo(x - 28, 118 + i % 3 * 6);
        ctx.lineTo(x, 96 + i % 2 * 8);
        ctx.lineTo(x + 26, 120 + i % 3 * 5);
        ctx.lineTo(x + 8, 114);
        ctx.lineTo(x - 8, 121);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "#24384e";
      ctx.fillRect(120, 150, 140, 16);
      ctx.fillRect(136, 122, 14, 44);
      ctx.fillRect(226, 126, 10, 40);
      ctx.strokeStyle = "#24384e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(1040, 160);
      ctx.lineTo(1040, 96);
      ctx.lineTo(1104, 122);
      ctx.lineTo(1040, 132);
      ctx.moveTo(1104, 122);
      ctx.lineTo(1104, 150);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(1040, 112);
      ctx.lineTo(1094, 124);
      ctx.stroke();
      ctx.fillStyle = "#2f4a64";
      for (const [bx, by, bw, bh, col] of [
        [1330, 134, 64, 18, "#395a76"],
        [1398, 130, 50, 22, "#59324a"],
        [1452, 136, 70, 16, "#395a76"],
        [1500, 126, 44, 26, "#2d4d68"],
        [560, 140, 58, 12, "#3a5c78"]
      ]) {
        ctx.fillStyle = col;
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = "rgba(240,250,255,0.5)";
        ctx.fillRect(bx, by, bw, 3);
      }
    } else if (theme === "inferno") {
      fillPoly(
        ctx,
        [
          [-20, 180],
          [-20, 150],
          [180, 118],
          [360, 140],
          [520, 92],
          [660, 136],
          [860, 124],
          [1e3, 148],
          [1200, 112],
          [1380, 142],
          [1620, 120],
          [1620, 180]
        ],
        "#1c0b0c"
      );
      ctx.fillStyle = "#160809";
      for (const [bx, bw, bh] of [
        [250, 40, 44],
        [300, 20, 66],
        [330, 54, 40],
        [1180, 44, 40],
        [1234, 22, 70],
        [1264, 50, 34],
        [690, 30, 48],
        [726, 16, 60]
      ]) {
        ctx.fillRect(bx, 146 - bh, bw, bh + 24);
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const [gx, gr, col] of [
        [300, 96, "rgba(255,110,40,0.45)"],
        [1234, 110, "rgba(255,90,30,0.45)"],
        [724, 70, "rgba(255,130,50,0.4)"]
      ]) {
        const gg = ctx.createRadialGradient(gx, 150, 0, gx, 150, gr);
        gg.addColorStop(0, col);
        gg.addColorStop(1, "rgba(255,90,30,0)");
        fillCircle(ctx, gx, 150, gr, gg);
      }
      ctx.restore();
      ctx.fillStyle = "rgba(255,120,50,0.55)";
      ctx.fillRect(0, 148, W, 2);
      ctx.strokeStyle = "rgba(255,140,60,0.8)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(430, 150);
      ctx.lineTo(470, 138);
      ctx.lineTo(498, 144);
      ctx.lineTo(540, 126);
      ctx.stroke();
      for (let i = 0; i < 14; i++) {
        const cx = 300 + i * 22 + Math.sin(i * 2.1) * 30;
        const cy = 84 - i * 4 - Math.sin(i * 1.3) * 8;
        ctx.fillStyle = `rgba(22,12,14,${0.42 - i * 0.02})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 36 + i * 3, 15 + i * 1.3, 0.2, 0, TAU);
        ctx.fill();
      }
    }
  }
  function paintRoad(ctx, theme, p) {
    ctx.fillStyle = g2(ctx, 0, 100, 0, 900, [
      [0, p.dirtB],
      [0.2, p.dirtA],
      [1, p.dirtA]
    ]);
    ctx.fillRect(0, 150, W, 760);
    const rnd2 = mulberry(theme.length * 131 + 7);
    speckles(ctx, rnd2, 260, 0, 96, W, 900, [rgba(p.dirtB, 0.25), "rgba(0,0,0,0.22)", rgba(p.accent, 0.08)], 2, 9);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(0, 108, W, 10);
    ctx.fillStyle = g2(ctx, 0, 104, 0, 118, [
      [0, rgba("#ffffff", theme === "snow" ? 0.3 : 0.16)],
      [1, "rgba(0,0,0,0.25)"]
    ]);
    ctx.fillRect(0, 104, W, 14);
    for (let x = 250; x < W; x += 46) {
      ctx.fillStyle = rgba(p.accent, 0.25);
      ctx.fillRect(x, 109, 20, 4);
    }
    ctx.fillStyle = "#000";
    ctx.fillRect(228, GRID_Y, W - 228, ROWS * CELL_H);
    ctx.fillStyle = g2(ctx, 0, GRID_Y, 0, GRID_BOTTOM, [
      [0, p.laneA],
      [0.5, p.laneB],
      [1, p.laneA]
    ]);
    ctx.fillRect(232, GRID_Y, W - 232, ROWS * CELL_H);
    for (let r = 0; r < ROWS; r++) {
      ctx.fillStyle = r % 2 === 0 ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.07)";
      ctx.fillRect(GRID_X, GRID_Y + r * CELL_H, GRID_RIGHT - GRID_X, CELL_H);
    }
    if (theme === "dusk") {
      speckles(ctx, rnd2, 150, 240, 120, W, 730, ["rgba(214,165,105,0.16)", "rgba(255,206,140,0.1)", "rgba(20,12,10,0.25)"], 2, 7);
      for (const [dx, dy, dw] of [
        [380, 724, 150],
        [980, 734, 190],
        [1400, 730, 160],
        [560, 112, 130],
        [1180, 112, 100],
        [1500, 116, 120]
      ]) {
        ctx.fillStyle = "rgba(196,148,96,0.34)";
        ctx.beginPath();
        ctx.ellipse(dx, dy, dw / 2, 13, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "rgba(255,214,150,0.18)";
        ctx.beginPath();
        ctx.ellipse(dx - 10, dy - 5, dw / 3, 5, 0, 0, TAU);
        ctx.fill();
      }
      for (let i = 0; i < 10; i++) crack(ctx, rnd2, 300 + rnd2() * 1200, 140 + rnd2() * 570, 46 + rnd2() * 60, rnd2() * 6, "rgba(15,10,8,0.35)", 1.4);
    } else if (theme === "neon") {
      ctx.fillStyle = g2(ctx, 300, 120, 1400, 730, [
        [0, "rgba(98,228,255,0.05)"],
        [0.45, "rgba(255,79,163,0.06)"],
        [1, "rgba(98,228,255,0.03)"]
      ]);
      ctx.fillRect(232, GRID_Y, W - 232, ROWS * CELL_H);
      for (let i = 0; i < 9; i++) {
        const px = 320 + rnd2() * 1180;
        const py = GRID_Y + 40 + rnd2() * 520;
        const pw = 50 + rnd2() * 90;
        const col = i % 2 === 0 ? "#62e4ff" : "#ff4fa3";
        ctx.save();
        ctx.globalAlpha = 0.24;
        const pg = ctx.createRadialGradient(px, py, 0, px, py, pw);
        pg.addColorStop(0, col);
        pg.addColorStop(0.5, rgba(col, 0.4));
        pg.addColorStop(1, rgba(col, 0));
        ctx.scale(1, 0.16);
        fillCircle(ctx, px, py / 0.16, pw, pg);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = 0.32;
        ctx.fillStyle = col;
        for (let k = 0; k < 5; k++) ctx.fillRect(px - 16 + k * 8, py - 8 - k, 4, 12 + k * 4);
        ctx.restore();
      }
      speckles(ctx, rnd2, 120, 240, 130, W, 730, ["rgba(98,228,255,0.13)", "rgba(255,79,163,0.12)", "rgba(0,0,0,0.3)"], 1.5, 4);
    } else if (theme === "snow") {
      for (let i = 0; i < 16; i++) {
        const px = 280 + rnd2() * 1240;
        const py = 120 + Math.floor(rnd2() * 6) * 118 + 4 + rnd2() * 8;
        const pw = 60 + rnd2() * 90;
        ctx.fillStyle = "rgba(225,242,252,0.3)";
        ctx.beginPath();
        ctx.ellipse(px, py, pw / 2, 9 + rnd2() * 5, 0, 0, TAU);
        ctx.fill();
      }
      for (const [sx, sy, sw, sh] of [
        [820, 738, 420, 22],
        [1420, 740, 360, 22],
        [470, 112, 300, 16],
        [1e3, 108, 240, 14]
      ]) {
        ctx.fillStyle = grad22(ctx, sx - sw / 2, sy, sx + sw / 2, sy, "rgba(228,244,255,0.45)", "rgba(160,196,224,0.18)");
        ctx.beginPath();
        ctx.ellipse(sx, sy, sw / 2, sh, 0, 0, TAU);
        ctx.fill();
      }
      for (let i = 0; i < 12; i++) {
        const px = 300 + rnd2() * 1200;
        const py = 150 + rnd2() * 560;
        ctx.strokeStyle = "rgba(235,250,255,0.48)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = rnd2() * TAU;
          ctx.moveTo(px, py);
          ctx.lineTo(px + Math.cos(a) * (12 + rnd2() * 22), py + Math.sin(a) * (7 + rnd2() * 10));
        }
        ctx.stroke();
      }
      speckles(ctx, rnd2, 110, 240, 125, W, 728, ["rgba(235,248,255,0.3)", "rgba(20,40,60,0.22)"], 1.5, 5);
    } else if (theme === "inferno") {
      for (let i = 0; i < 7; i++) {
        const px = 330 + i * 180 + rnd2() * 40;
        const py = GRID_Y + i % 2 * 30;
        ctx.fillStyle = "rgba(0,0,0,0.16)";
        ctx.fillRect(px, py, 150, ROWS * CELL_H - 60);
        ctx.strokeStyle = "rgba(255,255,255,0.035)";
        ctx.lineWidth = 2;
        ctx.strokeRect(px, py, 150, ROWS * CELL_H - 60);
      }
      speckles(ctx, rnd2, 140, 240, 125, W, 730, ["rgba(255,130,60,0.16)", "rgba(0,0,0,0.4)", "rgba(255,200,120,0.1)"], 1.5, 6);
    }
    const dashAlpha = theme === "neon" ? 0.42 : 0.38;
    for (let r = 1; r < ROWS; r++) {
      const y = GRID_Y + r * CELL_H;
      ctx.save();
      ctx.setLineDash([30, 22]);
      ctx.strokeStyle = rgba(p.laneLine, dashAlpha);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(240, y);
      ctx.lineTo(W - 8, y);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = rgba(p.laneLineStrong, 0.2);
      for (let c = 0; c <= 9; c++) ctx.fillRect(GRID_X + c * 116 - 1.5, y - 8, 3, 16);
    }
    for (const y of [GRID_Y, GRID_BOTTOM]) {
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(232, y - 3, W - 232, 6);
      ctx.fillStyle = rgba(p.laneLineStrong, 0.35);
      ctx.fillRect(232, y - 1, W - 232, 2);
    }
    for (let c = 0; c <= 9; c++) {
      const x = GRID_X + c * 116;
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      for (let r = 0; r <= ROWS; r++) {
        const y = GRID_Y + r * CELL_H;
        if (r > 0 && r < ROWS) {
          ctx.fillRect(x - 0.75, y - 5, 1.5, 10);
        }
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < 9; c++) {
        const cx = GRID_X + (c + 0.5) * 116;
        const cy = GRID_Y + r * CELL_H + 104;
        ctx.fillStyle = "rgba(255,255,255,0.07)";
        ctx.fillRect(cx - 5, cy - 0.75, 10, 1.5);
        ctx.fillRect(cx - 0.75, cy - 5, 1.5, 10);
      }
    }
    for (let r = 0; r < ROWS; r++) {
      stencil(ctx, `L${r + 1}`, GRID_X + 10, GRID_Y + r * CELL_H + 30, 15, rgba(p.laneLineStrong, 0.3), "left", 1);
    }
    ctx.save();
    ctx.strokeStyle = rgba(p.accent, 0.5);
    ctx.lineWidth = 2;
    const len = 22;
    for (const [cx, cy, dx, dy] of [
      [GRID_X, GRID_Y, 1, 1],
      [GRID_RIGHT, GRID_Y, -1, 1],
      [GRID_X, GRID_BOTTOM, 1, -1],
      [GRID_RIGHT, GRID_BOTTOM, -1, -1]
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * len, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * len);
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = rgba(p.enemy, 0.07);
    ctx.fillRect(GRID_RIGHT, GRID_Y, W - GRID_RIGHT, ROWS * CELL_H);
    ctx.save();
    ctx.beginPath();
    ctx.rect(GRID_RIGHT, GRID_Y, 12, ROWS * CELL_H);
    ctx.clip();
    ctx.fillStyle = rgba(p.enemy, 0.55);
    ctx.fillRect(GRID_RIGHT, GRID_Y, 12, ROWS * CELL_H);
    ctx.fillStyle = "rgba(10,8,10,0.85)";
    for (let sy = GRID_Y - 16; sy < GRID_BOTTOM + 16; sy += 26) {
      ctx.beginPath();
      ctx.moveTo(GRID_RIGHT, sy);
      ctx.lineTo(GRID_RIGHT + 12, sy - 8);
      ctx.lineTo(GRID_RIGHT + 12, sy + 4);
      ctx.lineTo(GRID_RIGHT, sy + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (let r = 0; r < ROWS; r++) {
      const y = GRID_Y + r * CELL_H + 98;
      ctx.strokeStyle = rgba(p.enemy, 0.35);
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let k = 0; k < 3; k++) {
        const ax = 1540 - k * 26;
        ctx.beginPath();
        ctx.moveTo(ax + 14, y - 12);
        ctx.lineTo(ax, y);
        ctx.lineTo(ax + 14, y + 12);
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.save();
    ctx.translate(1576, 430);
    ctx.rotate(-Math.PI / 2);
    stencil(ctx, "HOSTILE APPROACH  \xB7  \u654C\u5360\u533A", 0, 0, 22, rgba(p.enemy, 0.3), "center", 6);
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0, GRID_BOTTOM + 3, W, 36);
    ctx.fillStyle = g2(ctx, 0, GRID_BOTTOM + 3, 0, GRID_BOTTOM + 38, [
      [0, rgba(p.laneLineStrong, 0.22)],
      [1, "rgba(0,0,0,0)"]
    ]);
    ctx.fillRect(232, GRID_BOTTOM + 5, W - 232, 5);
    stencil(ctx, "SECTOR 07  //  IRON VEIL DEFENSE GRID  //  \u90E8\u7F72\u533A \xB7 \u4E94\u8DEF\u9632\u7EBF", 260, GRID_BOTTOM + 27, 14, rgba("#ffffff", theme === "snow" ? 0.5 : 0.3), "left", 4);
    for (let x = 1120; x < 1580; x += 26) {
      ctx.fillStyle = x % 52 === 0 ? rgba(p.accent, 0.5) : "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.moveTo(x, GRID_BOTTOM + 36);
      ctx.lineTo(x + 10, GRID_BOTTOM + 36);
      ctx.lineTo(x + 20, GRID_BOTTOM + 22);
      ctx.lineTo(x + 10, GRID_BOTTOM + 22);
      ctx.closePath();
      ctx.fill();
    }
  }
  function grad22(ctx, x0, y0, x1, y1, a, b) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  }
  function paintBase(ctx, theme, p) {
    ctx.fillStyle = g2(ctx, 0, 100, 0, 800, [
      [0, "#00000000"],
      [0.1, "rgba(0,0,0,0.42)"],
      [0.92, "rgba(0,0,0,0.5)"]
    ]);
    ctx.fillRect(0, 108, 234, 654);
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(0, 108, 234, 654);
    ctx.strokeStyle = "rgba(255,255,255,0.055)";
    ctx.lineWidth = 1.5;
    for (let y = 140; y < 770; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(232, y);
      ctx.stroke();
    }
    for (let x = 40; x < 232; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 118);
      ctx.lineTo(x, 760);
      ctx.stroke();
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 724, 234, 32);
    ctx.clip();
    ctx.fillStyle = rgba(p.accent, 0.5);
    ctx.fillRect(0, 724, 234, 32);
    ctx.fillStyle = "rgba(8,10,12,0.82)";
    for (let x = -32; x < 260; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 756);
      ctx.lineTo(x + 16, 756);
      ctx.lineTo(x + 44, 724);
      ctx.lineTo(x + 28, 724);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    line(ctx, 130, 108, 130, 250, "#20262d", 4);
    fillCircle(ctx, 130, 104, 4.5, rgba(p.accent, 0.9));
    for (let y = 128; y < 744; y += 62) {
      const w = 76;
      const x = 138;
      fillRR(ctx, x, y, w, 58, 8, g2(ctx, x, y, x + w, y + 58, p.baseWall[0], p.baseWall[1]));
      ctx.strokeStyle = "rgba(8,10,12,0.75)";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.save();
      rr(ctx, x, y, w, 58, 8);
      ctx.clip();
      ctx.strokeStyle = "rgba(15,18,20,0.3)";
      ctx.lineWidth = 1.4;
      for (let k = 6; k < w + 58; k += 13) {
        ctx.beginPath();
        ctx.moveTo(x + k, y);
        ctx.lineTo(x + k - 58, y + 58);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + k - 58, y);
        ctx.lineTo(x + k, y + 58);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(x, y, w, 12);
      ctx.restore();
    }
    for (let i = 235; i >= 142; i -= 30) {
      fillRR(ctx, i, 120, 30, 15, 7, g2(ctx, 0, 120, 0, 135, "#a99470", "#5e4d35"));
      ctx.strokeStyle = "rgba(10,10,8,0.7)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    fillRR(ctx, -18, 120, 118, 172, 10, g2(ctx, 0, 120, 0, 292, p.baseBuild[0], p.baseBuild[1]));
    ctx.strokeStyle = "#090d11";
    ctx.lineWidth = 3;
    ctx.stroke();
    fillRR(ctx, -18, 120, 118, 20, 8, "rgba(0,0,0,0.35)");
    fillRR(ctx, -26, 112, 132, 16, 5, g2(ctx, 0, 112, 0, 128, "#9aa6b2", "#4a5560"));
    ctx.strokeStyle = "#070a0e";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      fillRR(ctx, 24 + i * 20, 136, 13, 7, 2, "#1b222a");
      fillRR(ctx, 13 + i * 20, 158, 30, 4, 2, "rgba(255,255,255,0.1)");
    }
    ctx.strokeStyle = "#0c1116";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(74, 116);
    ctx.lineTo(84, 92);
    ctx.stroke();
    ctx.save();
    ctx.translate(88, 82);
    ctx.rotate(-0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 10, 0, 0, TAU);
    ctx.fillStyle = g2(ctx, -24, -10, 24, 10, "#b9c6d2", "#48545f");
    ctx.fill();
    ctx.strokeStyle = "#0a0e12";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, -14);
    ctx.stroke();
    fillCircle(ctx, 14, -14, 3, rgba(p.accent, 0.95));
    ctx.restore();
    fillRR(ctx, 4, 186, 68, 16, 5, "#0d1319");
    for (let i = 0; i < 5; i++) {
      fillRR(ctx, 9 + i * 12.5, 190, 7, 8, 2, i === 2 ? rgba(p.accent, 0.2) : rgba(p.window, 0.85));
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(-4, 232, 90, 16);
    ctx.clip();
    ctx.fillStyle = rgba(p.accent, 0.7);
    ctx.fillRect(-4, 232, 90, 16);
    ctx.fillStyle = "rgba(10,12,14,0.85)";
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 16, 248);
      ctx.lineTo(0 + i * 16, 248);
      ctx.lineTo(12 + i * 16, 232);
      ctx.lineTo(4 + i * 16, 232);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    stencil(ctx, "COMMAND POST", 6, 218, 12, "rgba(255,255,255,0.55)", "left", 2);
    stencil(ctx, "IV-K", 6, 274, 22, "rgba(255,255,255,0.28)", "left", 3);
    fillRR(ctx, -24, 292, 124, 460, 12, g2(ctx, 0, 292, 0, 752, p.baseBuild[0], p.baseBuild[1]));
    ctx.strokeStyle = "#070b0f";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    for (const rx of [2, 60]) {
      fillRR(ctx, rx, 308, 10, 426, 4, "rgba(0,0,0,0.22)");
      fillRR(ctx, rx + 2, 308, 3, 426, 1.5, "rgba(255,255,255,0.09)");
    }
    for (let i = 0; i < 6; i++) {
      const py = 318 + i * 68;
      fillRR(ctx, 16, py, 96, 56, 7, g2(ctx, 0, py, 0, py + 56, "rgba(255,255,255,0.085)", "rgba(0,0,0,0.16)"));
      ctx.strokeStyle = "rgba(6,10,14,0.55)";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      for (const rx of [23, 105]) {
        fillCircle(ctx, rx, py + 10, 2.1, "rgba(230,238,245,0.5)");
        fillCircle(ctx, rx, py + 46, 2.1, "rgba(230,238,245,0.5)");
      }
    }
    fillRR(ctx, 22, 340, 84, 26, 6, "#0a1016");
    ctx.save();
    ctx.shadowColor = p.window;
    ctx.shadowBlur = 16;
    for (let i = 0; i < 4; i++) {
      fillRR(ctx, 28 + i * 19, 346, 11, 14, 2.5, rgba(p.window, 0.85));
    }
    ctx.restore();
    ctx.save();
    ctx.translate(64, 506);
    poly(ctx, [
      [-34, -40],
      [34, -40],
      [34, 16],
      [0, 42],
      [-34, 16]
    ]);
    ctx.fillStyle = g2(ctx, -34, -40, 34, 42, "#c9d5e0", "#566472");
    ctx.fill();
    ctx.strokeStyle = "#0a0f14";
    ctx.lineWidth = 3;
    ctx.stroke();
    poly(ctx, [
      [-26, -32],
      [26, -32],
      [26, 12],
      [0, 32],
      [-26, 12]
    ]);
    ctx.fillStyle = "rgba(10,16,22,0.82)";
    ctx.fill();
    stencil(ctx, "IV", 0, 4, 42, "rgba(240,246,252,0.92)", "center", 0);
    ctx.strokeStyle = rgba(p.accent, 0.9);
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-15, 20);
    ctx.lineTo(0, 30);
    ctx.lineTo(15, 20);
    ctx.stroke();
    ctx.restore();
    stencil(ctx, "\u94C1 \u5E55 \u9632 \u7EBF", 64, 588, 17, "rgba(255,255,255,0.42)", "center", 2);
    stencil(ctx, "IRON VEIL HQ", 64, 610, 14, rgba(p.accent, 0.72), "center", 3);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 700, 100, 24);
    ctx.clip();
    ctx.fillStyle = "rgba(10,12,14,0.75)";
    ctx.fillRect(0, 700, 110, 24);
    ctx.fillStyle = rgba(p.accent, 0.65);
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(-10 + i * 16, 700);
      ctx.lineTo(0 + i * 16, 700);
      ctx.lineTo(-12 + i * 16, 724);
      ctx.lineTo(-22 + i * 16, 724);
      ctx.fill();
    }
    ctx.restore();
    fillRR(ctx, -24, 738, 124, 14, 5, "rgba(0,0,0,0.5)");
    fillRR(ctx, -24, 748, 124, 12, 4, "rgba(0,0,0,0.6)");
    fillRR(ctx, 106, 700, 26, 24, 4, g2(ctx, 0, 700, 0, 724, "#8b7a54", "#4e4128"));
    ctx.strokeStyle = "#0b0e11";
    ctx.lineWidth = 2;
    ctx.stroke();
    fillRR(ctx, 112, 682, 22, 20, 4, g2(ctx, 0, 682, 0, 702, "#9c885c", "#56482c"));
    ctx.stroke();
    line(ctx, 114, 692, 132, 692, rgba(p.accent, 0.85), 2.5);
    ctx.fillStyle = g2(ctx, 0, 0, 90, 0, [
      [0, "rgba(0,0,0,0.48)"],
      [1, "rgba(0,0,0,0)"]
    ]);
    ctx.fillRect(0, 100, 90, 680);
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(230, GRID_Y - 20, 5, GRID_BOTTOM - GRID_Y + 24);
    ctx.fillStyle = rgba(p.accent, 0.5);
    ctx.fillRect(231, GRID_Y, 2.5, GRID_BOTTOM - GRID_Y);
  }
  function paintTheme(ctx, theme) {
    const p = PALS[theme];
    paintSkyAndHorizon(ctx, theme, p);
    ctx.fillStyle = g2(ctx, 0, 110, 0, 170, [
      [0, rgba(p.skyBot, 0)],
      [0.55, rgba(p.skyBot, 0.45)],
      [1, rgba(p.dirtA, 0)]
    ]);
    ctx.fillRect(0, 110, W, 60);
    paintRoad(ctx, theme, p);
    paintBase(ctx, theme, p);
    if (theme === "dusk") {
      ctx.fillStyle = g2(ctx, 1600, 120, 400, 760, [
        [0, "rgba(255,140,60,0.16)"],
        [0.5, "rgba(255,140,60,0.04)"],
        [1, "rgba(255,140,60,0)"]
      ]);
      ctx.fillRect(0, 0, W, H);
    } else if (theme === "neon") {
      ctx.fillStyle = g2(ctx, 0, 120, 1600, 760, [
        [0, "rgba(40,120,255,0.08)"],
        [0.55, "rgba(180,40,255,0.05)"],
        [1, "rgba(255,40,160,0.08)"]
      ]);
      ctx.fillRect(0, 0, W, H);
      for (const [nx, ny, nw, col] of [
        [560, 70, 150, "#62e4ff"],
        [1320, 52, 120, "#ff4fa3"],
        [1548, 96, 60, "#ff4fa3"],
        [160, 86, 80, "#62e4ff"]
      ]) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const ng = ctx.createRadialGradient(nx + nw / 2, ny, 0, nx + nw / 2, ny, nw * 1.6);
        ng.addColorStop(0, rgba(col, 0.34));
        ng.addColorStop(1, rgba(col, 0));
        fillCircle(ctx, nx + nw / 2, ny, nw * 1.6, ng);
        ctx.restore();
        fillRR(ctx, nx, ny - 5, nw, 10, 4, "rgba(8,10,22,0.88)");
        strokeRR(ctx, nx, ny - 5, nw, 10, 4, col, 2);
      }
    } else if (theme === "snow") {
      ctx.fillStyle = g2(ctx, 0, 0, 0, 900, [
        [0, "rgba(190,225,250,0.12)"],
        [0.45, "rgba(140,190,230,0.04)"],
        [1, "rgba(10,25,45,0.26)"]
      ]);
      ctx.fillRect(0, 0, W, H);
    } else if (theme === "inferno") {
      ctx.fillStyle = g2(ctx, 0, 120, 0, 900, [
        [0, "rgba(255,100,40,0.12)"],
        [0.35, "rgba(255,80,30,0.03)"],
        [1, "rgba(0,0,0,0.3)"]
      ]);
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const [lx, ly, lw, col] of [
        [300, 736, 220, "rgba(255,110,40,0.5)"],
        [760, 108, 160, "rgba(255,130,50,0.42)"],
        [1360, 740, 240, "rgba(255,90,30,0.5)"]
      ]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        for (let k = 1; k <= 8; k++) ctx.lineTo(lx + k * lw / 8, ly + Math.sin(k * 1.9) * 5);
        ctx.stroke();
        const lg = ctx.createRadialGradient(lx + lw / 2, ly, 0, lx + lw / 2, ly, lw * 0.7);
        lg.addColorStop(0, col);
        lg.addColorStop(1, "rgba(255,80,30,0)");
        ctx.save();
        ctx.scale(1, 0.12);
        fillCircle(ctx, lx + lw / 2, ly / 0.12, lw * 0.7, lg);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.fillStyle = g2(ctx, 0, 0, 0, 150, [
      [0, "rgba(3,6,10,0.7)"],
      [1, "rgba(0,0,0,0)"]
    ]);
    ctx.fillRect(0, 0, W, 150);
  }
  function getThemeCanvas(theme) {
    return cached(`theme:${theme}`, (c) => paintTheme(c, theme));
  }
  function drawAtmosphere(ctx, theme, t, front) {
    ctx.save();
    if (theme === "dusk") {
      const n2 = front ? 14 : 26;
      for (let i = 0; i < n2; i++) {
        const sp = 8 + hash1(i * 3.1) * 22;
        const x = (hash1(i * 1.7) * 1700 + t * sp) % 1700 - 50;
        const y = 90 + hash1(i * 2.3) * 660 + Math.sin(t * 0.6 + i) * 18;
        const s2 = (front ? 2.4 : 1.6) + hash1(i * 4.7) * 2.2;
        fillCircle(ctx, x, y, s2, `rgba(255,214,160,${(front ? 0.2 : 0.16) * (0.4 + 0.6 * hash1(i))})`);
      }
    } else if (theme === "neon") {
      ctx.strokeStyle = front ? "rgba(150,220,255,0.28)" : "rgba(120,180,255,0.14)";
      ctx.lineCap = "round";
      for (let i = 0; i < (front ? 46 : 36); i++) {
        const sp = 620 + hash1(i * 2.1) * 360;
        const x = (hash1(i * 1.3) * 1800 - t * sp * 0.26) % 1800;
        const yRaw = (hash1(i * 3.7) * 1e3 + t * sp) % 1e3 - 60;
        const len = front ? 22 + hash1(i * 5.1) * 28 : 12 + hash1(i * 5.1) * 16;
        const px = x < -100 ? x + 1800 : x;
        ctx.lineWidth = front ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(px, yRaw);
        ctx.lineTo(px + len * 0.26, yRaw + len);
        ctx.stroke();
      }
      if (!front) {
        ctx.globalCompositeOperation = "lighter";
        const fl = 0.5 + 0.5 * Math.sin(t * 1.7) * Math.sin(t * 0.61 + 2);
        const g = ctx.createLinearGradient(1300, 0, 1600, 240);
        g.addColorStop(0, `rgba(255,79,163,${0.09 * fl})`);
        g.addColorStop(1, "rgba(255,79,163,0)");
        ctx.fillStyle = g;
        ctx.fillRect(1150, 60, 450, 260);
      }
    } else if (theme === "snow") {
      for (let i = 0; i < (front ? 80 : 46); i++) {
        const sz = (front ? 1.6 : 1.1) + hash1(i * 2.9) * (front ? 2.6 : 1.6);
        const sp = (front ? 46 : 22) + hash1(i * 1.9) * (front ? 46 : 26);
        const drift = Math.sin(t * 0.8 + i * 1.3) * (14 + sz * 8);
        const yRaw = (hash1(i * 3.3) * 940 + t * sp) % 940 - 20;
        const x = (hash1(i * 4.1) * 1640 + t * 16 + drift) % 1640 - 20;
        ctx.fillStyle = `rgba(240,250,255,${(front ? 0.72 : 0.42) * (0.45 + 0.55 * hash1(i * 5.7))})`;
        ctx.beginPath();
        ctx.arc(x, yRaw, sz, 0, TAU);
        ctx.fill();
      }
    } else if (theme === "inferno") {
      if (front) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 40; i++) {
          const sp = 30 + hash1(i * 2.1) * 70;
          const life = (hash1(i * 5.3) + t * sp * 4e-3) % 1;
          const x = (hash1(i * 1.9) * 1660 + Math.sin(t * 1.3 + i * 2.2) * 34) % 1660;
          const y = 780 - life * (520 + hash1(i * 3.7) * 200);
          const s2 = 1.2 + hash1(i * 4.3) * 2.6;
          const a = (1 - life) * 0.85;
          const col = i % 3 === 0 ? "255,215,130" : "255,120,50";
          fillCircle(ctx, x, y, s2, `rgba(${col},${a})`);
          ctx.fillStyle = `rgba(${col},${a * 0.25})`;
          ctx.fillRect(x - s2 * 0.6, y, s2 * 1.2, s2 * 3.5);
        }
      } else {
        const heat = 0.55 + 0.45 * Math.sin(t * 0.9);
        ctx.globalCompositeOperation = "lighter";
        const g = ctx.createLinearGradient(0, 640, 0, 900);
        g.addColorStop(0, "rgba(255,90,30,0)");
        g.addColorStop(1, `rgba(255,90,30,${0.14 * heat})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 620, W, 280);
      }
    }
    ctx.restore();
  }
  function drawGameBackground(ctx, theme, t) {
    ctx.drawImage(getThemeCanvas(theme), 0, 0);
    const p = PALS[theme];
    if (theme === "neon") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const f = 0.55 + 0.45 * Math.sin(t * 2.3) * Math.sin(t * 0.7 + 1.3);
      const g = ctx.createLinearGradient(560, 70, 710, 70);
      g.addColorStop(0, `rgba(98,228,255,0)`);
      g.addColorStop(0.5, `rgba(98,228,255,${0.18 * f})`);
      g.addColorStop(1, `rgba(98,228,255,0)`);
      ctx.fillStyle = g;
      ctx.fillRect(520, 54, 230, 34);
      ctx.restore();
    } else if (theme === "inferno") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const h = 0.45 + 0.35 * Math.sin(t * 1.3);
      const g = ctx.createRadialGradient(1120, 130, 0, 1120, 130, 460);
      g.addColorStop(0, `rgba(255,110,40,${0.22 * h})`);
      g.addColorStop(1, "rgba(255,90,30,0)");
      ctx.fillStyle = g;
      ctx.fillRect(660, 0, 940, 480);
      ctx.restore();
    } else if (theme === "dusk") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(1160, 118, 0, 1160, 118, 360);
      g.addColorStop(0, `rgba(255,180,100,${0.1 + 0.05 * Math.sin(t * 0.8)})`);
      g.addColorStop(1, "rgba(255,160,90,0)");
      ctx.fillStyle = g;
      ctx.fillRect(800, 0, 720, 420);
      ctx.restore();
    } else if (theme === "snow") {
      ctx.save();
      ctx.strokeStyle = "rgba(220,240,255,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(88, 82, 15, 0, TAU);
      ctx.stroke();
      ctx.save();
      ctx.translate(88, 82);
      ctx.rotate(t * 0.35);
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(18, 0);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }
    void p;
  }
  function paintTitleBase(c) {
    c.fillStyle = g2(c, 0, 0, 0, 700, [
      [0, "#040711"],
      [0.3, "#0c1428"],
      [0.55, "#2a1e3c"],
      [0.78, "#7d3530"],
      [0.93, "#d9742f"],
      [1, "#ffb45c"]
    ]);
    c.fillRect(0, 0, W, H);
    const rnd2 = mulberry(90210);
    for (let i = 0; i < 150; i++) {
      const x = rnd2() * W;
      const y = rnd2() * 420;
      const s2 = rnd2() * 1.5 + 0.4;
      c.fillStyle = `rgba(230,238,255,${0.25 + rnd2() * 0.55 * (1 - y / 480)})`;
      c.fillRect(x, y, s2, s2);
    }
    const sx = 1120;
    const sy = 628;
    const sg = c.createRadialGradient(sx, sy, 0, sx, sy, 560);
    sg.addColorStop(0, "rgba(255,206,120,0.85)");
    sg.addColorStop(0.18, "rgba(255,150,70,0.45)");
    sg.addColorStop(0.5, "rgba(255,110,60,0.16)");
    sg.addColorStop(1, "rgba(255,90,50,0)");
    c.fillStyle = sg;
    c.fillRect(460, 0, 1140, 900);
    fillCircle(c, sx, sy, 168, g2(c, sx, sy - 168, sx, sy + 168, [
      [0, "#fff3cf"],
      [0.4, "#ffc266"],
      [0.8, "#ff8236"],
      [1, "#e8582a"]
    ]));
    c.save();
    c.beginPath();
    c.arc(sx, sy, 168, 0, TAU);
    c.clip();
    c.fillStyle = "rgba(255,170,85,0.55)";
    for (let i = 0; i < 5; i++) {
      const by2 = sy + 40 + i * 26;
      c.fillRect(sx - 180, by2, 360, 5 + i * 2.2);
    }
    c.restore();
    for (let i = 0; i < 18; i++) {
      const cx = rnd2() * W;
      const cy = 260 + rnd2() * 300;
      const cw = 180 + rnd2() * 380;
      const ch = 8 + rnd2() * 18;
      c.fillStyle = `rgba(14,12,26,${0.32 + rnd2() * 0.3})`;
      c.beginPath();
      c.ellipse(cx, cy, cw, ch, 0, 0, TAU);
      c.fill();
    }
    for (let i = 8; i < 18; i++) {
      const cx = rnd2() * W;
      const cy = 430 + rnd2() * 150;
      c.fillStyle = `rgba(255,150,80,${0.1 + rnd2() * 0.12})`;
      c.beginPath();
      c.ellipse(cx, cy, 160 + rnd2() * 240, 6 + rnd2() * 8, 0, 0, TAU);
      c.fill();
    }
    const HZ = 704;
    for (let layer = 0; layer < 2; layer++) {
      const r2 = mulberry(layer * 77 + 501);
      let x = -20;
      while (x < 1640) {
        const bw = 32 + r2() * 74;
        const bh = (layer === 0 ? 50 : 30) + r2() * (layer === 0 ? 150 : 100);
        c.fillStyle = layer === 0 ? "#1a1326" : "#0d0d1a";
        c.fillRect(x, HZ - bh, bw, bh + 40);
        if (layer === 0) {
          if (r2() > 0.72) c.fillRect(x + bw * 0.3, HZ - bh - 14, 6, 14);
          for (let wy = HZ - bh + 8; wy < HZ - 6; wy += 11) {
            for (let wx = x + 6; wx < x + bw - 5; wx += 9) {
              const rr2 = r2();
              if (rr2 > 0.78) {
                c.fillStyle = rr2 > 0.96 ? "rgba(255,90,70,0.9)" : "rgba(255,196,110,0.6)";
                c.fillRect(wx, wy, 3.5, 3.5);
                c.fillStyle = "#1a1326";
              }
            }
          }
        }
        x += bw + 2 + r2() * 10;
      }
    }
    for (const [colX, baseY, height, spread] of [
      [880, HZ, 430, 90],
      [1500, HZ, 380, 70],
      [480, HZ, 300, 60]
    ]) {
      for (let i = 0; i < 16; i++) {
        const k = i / 15;
        const cx = colX + Math.sin(k * 5 + colX) * spread * k + k * 70;
        const cy = baseY - k * height;
        c.fillStyle = `rgba(18,12,20,${0.4 * (1 - k * 0.7)})`;
        c.beginPath();
        c.ellipse(cx, cy, 26 + k * 78, 18 + k * 44, 0.2, 0, TAU);
        c.fill();
      }
      c.save();
      c.globalCompositeOperation = "lighter";
      const fg = c.createRadialGradient(colX, baseY, 0, colX, baseY, 120);
      fg.addColorStop(0, "rgba(255,130,50,0.5)");
      fg.addColorStop(1, "rgba(255,90,30,0)");
      fillCircle(c, colX, baseY, 120, fg);
      c.restore();
    }
    c.fillStyle = "rgba(255,140,60,0.5)";
    c.fillRect(0, HZ - 2, W, 2);
    c.fillStyle = g2(c, 0, 690, 0, 900, [
      [0, "#171420"],
      [0.35, "#0d0f17"],
      [1, "#05070b"]
    ]);
    c.beginPath();
    c.moveTo(0, 738);
    c.quadraticCurveTo(420, 704, 820, 726);
    c.quadraticCurveTo(1140, 742, 1420, 712);
    c.quadraticCurveTo(1560, 700, 1600, 708);
    c.lineTo(1600, 900);
    c.lineTo(0, 900);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(255,150,80,0.32)";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(0, 736);
    c.quadraticCurveTo(420, 702, 820, 724);
    c.quadraticCurveTo(1140, 740, 1420, 710);
    c.quadraticCurveTo(1560, 698, 1600, 706);
    c.stroke();
    c.fillStyle = g2(c, 0, 600, 0, 760, [
      [0, "rgba(255,130,60,0.18)"],
      [1, "rgba(255,130,60,0)"]
    ]);
    c.fillRect(0, 600, W, 170);
    c.save();
    c.translate(1380, 716);
    c.scale(1.55, 1.55);
    c.filter = "brightness(0.4) saturate(0.82) contrast(1.12)";
    drawEnemySprite(c, "boss", { t: 0.8, phase: 3 });
    c.filter = "none";
    c.restore();
    const bx = 1380;
    const by = 716;
    const bs = 1.55;
    c.save();
    c.globalCompositeOperation = "lighter";
    const coreX = bx + -20 * bs;
    const coreY = by + -64 * bs;
    const cp = c.createRadialGradient(coreX, coreY, 0, coreX, coreY, 120);
    cp.addColorStop(0, "rgba(255,220,180,0.95)");
    cp.addColorStop(0.18, "rgba(255,110,60,0.7)");
    cp.addColorStop(0.5, "rgba(255,70,40,0.24)");
    cp.addColorStop(1, "rgba(255,60,30,0)");
    fillCircle(c, coreX, coreY, 120, cp);
    fillCircle(c, coreX, coreY, 16, "rgba(255,244,220,0.95)");
    const eyeX = bx + -70 * bs;
    const eyeY = by + -140 * bs;
    const ep = c.createRadialGradient(eyeX, eyeY, 0, eyeX, eyeY, 46);
    ep.addColorStop(0, "rgba(255,120,80,0.85)");
    ep.addColorStop(1, "rgba(255,80,50,0)");
    fillCircle(c, eyeX, eyeY, 46, ep);
    c.restore();
    c.save();
    c.strokeStyle = "rgba(255,160,90,0.34)";
    c.lineWidth = 3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(bx - 128 * bs, by - 118 * bs);
    c.lineTo(bx - 78 * bs, by - 152 * bs);
    c.lineTo(bx + 16 * bs, by - 150 * bs);
    c.lineTo(bx + 72 * bs, by - 168 * bs);
    c.lineTo(bx + 96 * bs, by - 156 * bs);
    c.stroke();
    c.restore();
    line(c, 700, 604, 700, 812, "#2c3540", 6);
    line(c, 702, 604, 702, 812, "rgba(255,190,120,0.35)", 1.6);
    fillCircle(c, 700, 596, 7, "#ffb23e");
    fillPoly(
      c,
      [
        [704, 610],
        [806, 622],
        [790, 650],
        [812, 678],
        [704, 668]
      ],
      g2(c, 704, 610, 810, 678, "#b3312c", "#5e1519")
    );
    c.strokeStyle = "#1a0d0f";
    c.lineWidth = 3;
    c.stroke();
    stencil(c, "\u94C1\u5E55", 748, 652, 26, "#ffe6b8", "center", 3);
    const gy = 816;
    c.save();
    c.translate(900, gy);
    c.scale(1.64, 1.64);
    drawUnitSprite(c, "railgun", { charge: 0.72, icon: false, recoil: 0 }, 0.6);
    c.restore();
    c.save();
    c.translate(1024, gy);
    c.scale(1.5, 1.5);
    drawUnitSprite(c, "shield", { icon: false, hpFrac: 1 }, 0.4);
    c.restore();
    c.save();
    c.translate(1118, gy);
    c.scale(1.42, 1.42);
    drawUnitSprite(c, "gunner", { icon: false, gunAlt: 0.4, recoil: 0, muzzle: 0.8 }, 0.2);
    c.restore();
    c.save();
    c.translate(1206, gy + 6);
    c.scale(1.4, 1.4);
    drawUnitSprite(c, "cryo", { icon: false, recoil: 0, muzzle: 0.6 }, 0.8);
    c.restore();
    c.save();
    c.translate(790, gy + 8);
    c.scale(1.35, 1.35);
    drawUnitSprite(c, "supply", { icon: false, produce: 1 }, 0.3);
    c.restore();
    c.strokeStyle = "rgba(12,14,18,0.9)";
    c.lineWidth = 3;
    for (const [wx, wy, wr] of [
      [640, 872, 46],
      [1450, 852, 60]
    ]) {
      c.beginPath();
      c.ellipse(wx, wy, wr, 12, 0, 0, TAU);
      c.stroke();
    }
    for (let i = 0; i < 8; i++) {
      c.fillStyle = `rgba(10,12,18,${0.35 - i * 0.03})`;
      c.beginPath();
      c.ellipse(700 + i * 70, 876 + Math.sin(i) * 8, 140, 22, 0, 0, TAU);
      c.fill();
    }
    c.fillStyle = g2(c, 0, 0, 760, 0, [
      [0, "rgba(3,6,12,0.88)"],
      [0.55, "rgba(3,6,12,0.55)"],
      [1, "rgba(3,6,12,0)"]
    ]);
    c.fillRect(0, 0, 760, H);
    c.fillStyle = g2(c, 0, 640, 0, 900, [
      [0, "rgba(3,5,10,0)"],
      [1, "rgba(3,5,10,0.62)"]
    ]);
    c.fillRect(0, 640, W, 260);
  }
  function drawTitleBackdrop(ctx, t) {
    ctx.drawImage(cached("titleBase", paintTitleBase), 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const ox = i === 0 ? 520 : i === 1 ? 920 : 1520;
      const baseY = 720;
      const ang = -Math.PI / 2 + Math.sin(t * 0.35 + i * 2.1) * 0.55 + (i - 1) * 0.25;
      const len = 720;
      const grad3 = ctx.createLinearGradient(ox, baseY, ox + Math.cos(ang) * len, baseY + Math.sin(ang) * len);
      grad3.addColorStop(0, "rgba(160,220,255,0.16)");
      grad3.addColorStop(1, "rgba(160,220,255,0)");
      ctx.fillStyle = grad3;
      const spread = 0.1;
      ctx.beginPath();
      ctx.moveTo(ox, baseY);
      ctx.lineTo(ox + Math.cos(ang - spread) * len, baseY + Math.sin(ang - spread) * len);
      ctx.lineTo(ox + Math.cos(ang + spread) * len, baseY + Math.sin(ang + spread) * len);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    const jp = t % 14 / 14;
    if (jp < 0.35) {
      const k = jp / 0.35;
      const jx = 1700 - k * 1900;
      const jy = 150 + Math.sin(k * Math.PI) * -40 + k * 30;
      ctx.save();
      ctx.strokeStyle = "rgba(230,240,255,0.3)";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(jx + 46, jy + 6);
      ctx.lineTo(jx + 560, jy - 12);
      ctx.moveTo(jx + 34, jy + 20);
      ctx.lineTo(jx + 420, jy + 34);
      ctx.stroke();
      ctx.translate(jx, jy);
      ctx.rotate(-0.06);
      fillPoly(
        ctx,
        [
          [42, 0],
          [6, -7],
          [-30, -5],
          [-22, 0],
          [-34, 5],
          [6, 6]
        ],
        "#111722"
      );
      fillPoly(
        ctx,
        [
          [8, -2],
          [-18, -24],
          [-24, -20],
          [-4, 0]
        ],
        "#1c2432"
      );
      fillPoly(
        ctx,
        [
          [2, 2],
          [-22, 20],
          [-28, 16],
          [-8, 2]
        ],
        "#0e131d"
      );
      ctx.fillStyle = "rgba(255,150,70,0.95)";
      ctx.beginPath();
      ctx.ellipse(-34, 0, 12, 3, 0, 0, TAU);
      ctx.fill();
      fillCircle(ctx, -8, -1, 2, "#ff5746");
      ctx.restore();
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const bx = 1380;
    const by = 716;
    const bs = 1.55;
    const pulseK = 0.5 + 0.5 * Math.sin(t * 2.6);
    const cx = bx + -20 * bs;
    const cy = by + -64 * bs;
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90 + pulseK * 46);
    cg.addColorStop(0, `rgba(255,180,120,${0.28 + pulseK * 0.22})`);
    cg.addColorStop(0.5, "rgba(255,80,40,0.12)");
    cg.addColorStop(1, "rgba(255,70,40,0)");
    fillCircle(ctx, cx, cy, 140, cg);
    ctx.strokeStyle = `rgba(255,170,110,${0.3 + pulseK * 0.3})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 86, 28, Math.sin(t * 0.5) * 0.5, 0, TAU);
    ctx.stroke();
    const eyeX = bx + -70 * bs;
    const eyeY = by + -140 * bs;
    const blink = Math.abs(Math.sin(t * 0.9)) > 0.08 ? 1 : 0.2;
    const eg = ctx.createRadialGradient(eyeX, eyeY, 0, eyeX, eyeY, 30);
    eg.addColorStop(0, `rgba(255,150,100,${0.8 * blink})`);
    eg.addColorStop(1, "rgba(255,80,50,0)");
    fillCircle(ctx, eyeX, eyeY, 30, eg);
    ctx.restore();
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const ph = (t * 0.03 + i * 0.21) % 1;
      const sx = 520 + i * 250 + ph * 90;
      const sy = 800 + Math.sin(i * 1.7) * 12;
      ctx.fillStyle = `rgba(8,10,16,${0.2 * Math.sin(ph * Math.PI)})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 190, 28, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 48; i < 88; i++) {
      const sp = 20 + hash1(i * 2.1) * 48;
      const life = (hash1(i * 5.3) + t * sp * 4e-3) % 1;
      const x = (hash1(i * 1.9) * 1660 + Math.sin(t * 1.1 + i * 2.2) * 30 + 40) % 1660;
      const y = 860 - life * 620;
      const s2 = 1.3 + hash1(i * 4.3) * 2.6;
      const a = (1 - life) * 0.8;
      fillCircle(ctx, x, y, s2, i % 3 === 0 ? `rgba(255,220,140,${a})` : `rgba(255,130,60,${a})`);
    }
    ctx.restore();
    const fl = Math.sin(t * 2.2);
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = "#ffb274";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(708, 612 + fl * 2);
    ctx.quadraticCurveTo(760, 616 + fl * 6, 804, 622 + fl * 3);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = "#000";
    for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
    ctx.restore();
  }
  function drawConsoleBackdrop(ctx, t) {
    ctx.fillStyle = g2(ctx, 0, 0, W, H, [
      [0, "#080d15"],
      [0.5, "#0b131d"],
      [1, "#060a10"]
    ]);
    ctx.fillRect(0, 0, W, H);
    const g1 = ctx.createRadialGradient(200, 80, 0, 200, 80, 760);
    g1.addColorStop(0, "rgba(255,178,62,0.13)");
    g1.addColorStop(1, "rgba(255,178,62,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 1e3, 840);
    const g2r = ctx.createRadialGradient(1520, 860, 0, 1520, 860, 780);
    g2r.addColorStop(0, "rgba(80,200,255,0.12)");
    g2r.addColorStop(1, "rgba(80,200,255,0)");
    ctx.fillStyle = g2r;
    ctx.fillRect(700, 100, 900, 800);
    ctx.strokeStyle = "rgba(140,190,230,0.045)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(1490, 700);
    for (let r = 120; r <= 520; r += 100) {
      ctx.strokeStyle = "rgba(120,200,240,0.06)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
    }
    ctx.rotate(t * 0.12);
    const sweep = ctx.createConicGradient ? ctx.createConicGradient(0, 0, 0) : null;
    if (sweep) {
      sweep.addColorStop(0, "rgba(98,228,255,0.11)");
      sweep.addColorStop(0.12, "rgba(98,228,255,0)");
      sweep.addColorStop(1, "rgba(98,228,255,0)");
      ctx.fillStyle = sweep;
      ctx.beginPath();
      ctx.arc(0, 0, 520, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (let x = -40; x < 260; x += 26) {
      ctx.fillStyle = "rgba(255,178,62,0.5)";
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 12, 0);
      ctx.lineTo(x + 34, 10);
      ctx.lineTo(x + 22, 10);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.045;
    stencil(ctx, "IRON VEIL // TACTICAL COMMAND", 800, 870, 92, "#cfe6ff", "center", 10);
    ctx.restore();
    const vg = ctx.createRadialGradient(W / 2, H / 2, 360, W / 2, H / 2, 980);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }
  function drawThemePreview(ctx, theme, x, y, w, h, radius = 8, alpha = 1) {
    const src = getThemeCanvas(theme);
    ctx.save();
    ctx.globalAlpha *= alpha;
    rr(ctx, x, y, w, h, radius);
    ctx.clip();
    const sx = 40;
    const sy = 110;
    const sw = 1100;
    const sh = Math.max(200, Math.min(660, sw * (h / w)));
    ctx.drawImage(src, sx, sy, sw, sh, x, y, w, h);
    ctx.fillStyle = g2(ctx, x, y, x + w, y, [
      [0, "rgba(0,0,0,0.42)"],
      [0.6, "rgba(0,0,0,0.1)"],
      [1, "rgba(0,0,0,0.3)"]
    ]);
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }
  var THEME_INFO = {
    dusk: { name: "\u6C99\u4E18\u524D\u54E8", en: "DUNE OUTPOST", accent: "#ffb23e" },
    neon: { name: "\u9713\u8679\u9AD8\u67B6", en: "NEON OVERPASS", accent: "#62e4ff" },
    snow: { name: "\u6781\u5BD2\u8D27\u573A", en: "FROZEN DEPOT", accent: "#8fe3ff" },
    inferno: { name: "\u7194\u7089\u9632\u7EBF", en: "MOLTEN LINE", accent: "#ff7a3c" }
  };

  // src/render/screens.ts
  var waveCountCache = /* @__PURE__ */ new Map();
  function waveTotal(id) {
    let n2 = waveCountCache.get(id);
    if (n2 === void 0) {
      const plan = compilePlan(LEVELS[id]);
      n2 = plan.waves.length;
      waveCountCache.set(id, n2);
    }
    return n2;
  }
  function levelCode(level) {
    return level.endless ? "ENDLESS" : `OP-0${level.index}`;
  }
  function drawLockGlyph(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2, r * 0.22);
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.38, r * 0.6, Math.PI, 0);
    ctx.stroke();
    fillRR(ctx, cx - r, cy - r * 0.18, r * 2, r * 1.48, Math.max(2, r * 0.25), color);
    ctx.fillStyle = "rgba(8,12,18,0.9)";
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.42, r * 0.2, 0, TAU);
    ctx.fill();
    ctx.fillRect(cx - r * 0.1, cy + r * 0.48, r * 0.2, r * 0.46);
    ctx.restore();
  }
  function drawTopBar(ctx, title, en, accent = "#ffb23e") {
    const g = ctx.createLinearGradient(0, 0, 0, 92);
    g.addColorStop(0, "rgba(4,8,14,0.97)");
    g.addColorStop(0.72, "rgba(5,9,15,0.88)");
    g.addColorStop(1, "rgba(5,9,15,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 92);
    const lg = ctx.createLinearGradient(0, 0, W, 0);
    lg.addColorStop(0, "rgba(255,178,62,0)");
    lg.addColorStop(0.12, "rgba(255,178,62,0.5)");
    lg.addColorStop(0.55, "rgba(150,195,230,0.22)");
    lg.addColorStop(0.9, "rgba(255,178,62,0.4)");
    lg.addColorStop(1, "rgba(255,178,62,0)");
    ctx.fillStyle = lg;
    ctx.fillRect(0, 83, W, 1.5);
    ctx.fillStyle = accent;
    ctx.fillRect(210, 30, 4, 26);
    txt(ctx, title, 226, 59, { size: 38, weight: 400, font: FONT_DISPLAY, color: "#f5f9fc", shadow: "rgba(0,0,0,0.55)", shadowBlur: 8 });
    const tw = measure(ctx, title, 38, 400, FONT_DISPLAY);
    txt(ctx, en, 226 + tw + 16, 55, { size: 14, weight: 700, font: FONT_TECH, color: accent, letterSpacing: 2.6 });
  }
  function diamond(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = color;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }
  function drawPips(ctx, x, cy, count, total, color, r = 3.6, gap = 12) {
    for (let i = 0; i < total; i++) {
      diamond(ctx, x + i * gap, cy, r, i < count ? color : "rgba(255,255,255,0.16)");
    }
    return total * gap;
  }
  function glassChamfer(ctx, x, y, w, h, accent, o = {}) {
    const cut = o.cut ?? 12;
    const glow2 = o.glow ?? (o.selected ? 22 : o.hover ? 14 : 8);
    ctx.save();
    ctx.shadowColor = o.selected ? rgba(accent, 0.55) : o.hover ? rgba(accent, 0.35) : "rgba(0,0,0,0.5)";
    ctx.shadowBlur = glow2;
    ctx.shadowOffsetY = 4;
    chamferPath(ctx, x, y, w, h, cut);
    ctx.fillStyle = "#0a1017";
    ctx.fill();
    ctx.restore();
    ctx.save();
    chamferPath(ctx, x, y, w, h, cut);
    const g = ctx.createLinearGradient(x, y, x, y + h);
    if (o.selected) {
      g.addColorStop(0, "#273850");
      g.addColorStop(0.5, "#142132");
      g.addColorStop(1, "#0a1119");
    } else {
      g.addColorStop(0, o.hover ? "#1c2b3c" : "#16232f");
      g.addColorStop(0.55, "#0d1722");
      g.addColorStop(1, "#080d14");
    }
    ctx.fillStyle = g;
    ctx.fill();
    const tg = ctx.createLinearGradient(x, y, x + w * 0.72, y + h * 0.8);
    tg.addColorStop(0, rgba(accent, o.selected ? 0.18 : o.dim ? 0.03 : 0.09));
    tg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = tg;
    ctx.fill();
    if (o.hover && !o.selected && !o.dim) {
      ctx.fillStyle = "rgba(255,255,255,0.035)";
      ctx.fill();
    }
    ctx.strokeStyle = o.selected ? rgba(accent, 0.95) : o.hover && !o.dim ? rgba(accent, 0.65) : "rgba(150,195,230,0.16)";
    ctx.lineWidth = o.selected ? 2.2 : o.hover && !o.dim ? 1.7 : 1.2;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + cut + 3, y + 1.5);
    ctx.lineTo(x + w - 4, y + 1.5);
    ctx.stroke();
    ctx.restore();
  }
  function sectionTag(ctx, x, y, zh, en, accent) {
    ctx.fillStyle = accent;
    ctx.fillRect(x, y - 12, 3, 15);
    txt(ctx, zh, x + 11, y, { size: 16, weight: 700, font: FONT_BODY, color: "#edf4fa" });
    const w = measure(ctx, zh, 16, 700, FONT_BODY);
    txt(ctx, en, x + 11 + w + 10, y - 1, { size: 12, weight: 700, font: FONT_TECH, color: rgba(accent, 0.82), letterSpacing: 2.2 });
  }
  var TITLE_COPY = {
    start: { label: "\u8FDB\u5165\u4F5C\u6218\u5BA4", sub: "SELECT OPERATION \xB7 \u67E5\u770B\u4EFB\u52A1\u7B80\u62A5\u5E76\u90E8\u7F72\u9632\u7EBF", tone: "primary" },
    manual: { label: "\u6218\u5730\u624B\u518C", sub: "FIELD MANUAL \xB7 \u5355\u4F4D\u3001\u654C\u60C5\u4E0E\u6218\u672F\u8981\u8BC0", tone: "ghost" },
    settings: { label: "\u7CFB\u7EDF\u8BBE\u7F6E", sub: "SYSTEM SETTINGS \xB7 \u97F3\u6548\u3001\u663E\u793A\u4E0E\u5B58\u6863", tone: "ghost" }
  };
  function drawTitle(ctx, app) {
    const t = app.t;
    drawTitleBackdrop(ctx, t);
    const wash = ctx.createLinearGradient(0, 0, 1e3, 0);
    wash.addColorStop(0, "rgba(4,8,13,0.95)");
    wash.addColorStop(0.4, "rgba(4,8,13,0.84)");
    wash.addColorStop(0.72, "rgba(4,8,13,0.32)");
    wash.addColorStop(1, "rgba(4,8,13,0)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);
    const topG = ctx.createLinearGradient(0, 0, 0, 140);
    topG.addColorStop(0, "rgba(3,6,10,0.72)");
    topG.addColorStop(1, "rgba(3,6,10,0)");
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, W, 140);
    const botG = ctx.createLinearGradient(0, H - 130, 0, H);
    botG.addColorStop(0, "rgba(3,6,10,0)");
    botG.addColorStop(1, "rgba(3,6,10,0.82)");
    ctx.fillStyle = botG;
    ctx.fillRect(0, H - 130, W, 130);
    ctx.save();
    ctx.translate(150, 58);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + Math.PI / 6;
      const px = Math.cos(a) * 21;
      const py = Math.sin(a) * 21;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(255,178,62,0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,190,90,0.85)";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = "#ffc568";
    ctx.beginPath();
    ctx.moveTo(-8, 5);
    ctx.lineTo(0, -9);
    ctx.lineTo(8, 5);
    ctx.lineTo(0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    txt(ctx, "IRON VEIL DEFENSE INITIATIVE", 184, 55, { size: 14, weight: 700, font: FONT_TECH, color: "#ffc568", letterSpacing: 4 });
    txt(ctx, "\u8054\u5408\u9632\u536B\u53F8\u4EE4\u90E8 \xB7 \u6218\u672F\u7EC8\u7AEF 07", 184, 76, { size: 12.5, weight: 500, font: FONT_BODY, color: "rgba(176,196,218,0.66)", letterSpacing: 1.2 });
    ctx.fillStyle = "rgba(255,178,62,0.8)";
    ctx.fillRect(138, 168, 38, 2);
    txt(ctx, "\u73B0\u4EE3\u6B66\u5668\u6218\u4E89 \xB7 \u9635\u5730\u9632\u5FA1\u884C\u52A8", 190, 174, { size: 17, weight: 700, font: FONT_BODY, color: "#ffc979", letterSpacing: 3 });
    ctx.save();
    const titleY = 328;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = `400 152px ${FONT_DISPLAY}`;
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 8;
    ctx.strokeStyle = "rgba(28,12,2,0.72)";
    ctx.lineWidth = 9;
    ctx.strokeText("\u94C1\u5E55\u9632\u7EBF", 130, titleY);
    ctx.shadowColor = "rgba(255,140,50,0.38)";
    ctx.shadowBlur = 34 + 8 * Math.sin(t * 1.4);
    ctx.shadowOffsetY = 0;
    const tg = ctx.createLinearGradient(0, 190, 0, 344);
    tg.addColorStop(0, "#fffaf0");
    tg.addColorStop(0.42, "#ffd987");
    tg.addColorStop(0.78, "#ffab3c");
    tg.addColorStop(1, "#f58a22");
    ctx.fillStyle = tg;
    ctx.fillText("\u94C1\u5E55\u9632\u7EBF", 130, titleY);
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    const hg = ctx.createLinearGradient(0, 192, 0, 250);
    hg.addColorStop(0, "rgba(255,255,255,0.55)");
    hg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = hg;
    ctx.fillText("\u94C1\u5E55\u9632\u7EBF", 130, titleY);
    ctx.restore();
    const sy = 382;
    const sg = ctx.createLinearGradient(136, 0, 520, 0);
    sg.addColorStop(0, "#ffffff");
    sg.addColorStop(1, "rgba(210,225,240,0.72)");
    txt(ctx, "IRON VEIL", 136, sy, { size: 36, weight: 700, font: FONT_TECH, color: "#f3f7fb", letterSpacing: 15 });
    const iw = measure(ctx, "IRON VEIL", 36, 700, FONT_TECH) + 15 * 8;
    ctx.fillStyle = "rgba(255,178,62,0.65)";
    ctx.fillRect(136 + iw + 20, sy - 22, 54, 2);
    txt(ctx, "TACTICAL DEFENSE", 136 + iw + 88, sy - 8, { size: 15, weight: 700, font: FONT_TECH, color: "rgba(255,197,104,0.9)", letterSpacing: 3.2 });
    txt(ctx, "\u94A2\u94C1\u4E3A\u76FE\uFF0C\u706B\u529B\u4E3A\u77DB\u3002\u5728\u8D64\u874E\u4F63\u5175\u56E2\u7684\u94A2\u94C1\u6D2A\u6D41\u524D\uFF0C\u7B51\u8D77\u6700\u540E\u4E00\u9053\u9632\u7EBF\u3002", 136, sy + 40, {
      size: 19,
      weight: 500,
      font: FONT_BODY,
      color: "rgba(212,226,240,0.86)",
      letterSpacing: 0.8
    });
    for (const b of TITLE_BUTTONS) {
      const hit = { kind: "title-" + b.id };
      const copy = TITLE_COPY[b.id];
      drawButton(ctx, app, b.rect, hit, {
        label: copy.label,
        sub: copy.sub,
        tone: copy.tone,
        align: "left",
        size: copy.tone === "primary" ? 30 : 27,
        icon: "chevrons",
        iconRight: true
      });
    }
    txt(ctx, "IRON VEIL // FIELD TERMINAL v1.1.1", 136, H - 28, { size: 12, weight: 600, font: FONT_TECH, color: "rgba(150,172,196,0.72)", letterSpacing: 2.4 });
    txt(ctx, "\xA9 2036 IRON VEIL DEFENSE INITIATIVE \xB7 ALL CHANNELS ENCRYPTED", W - 36, H - 28, {
      size: 12,
      weight: 600,
      font: FONT_TECH,
      color: "rgba(160,184,208,0.42)",
      letterSpacing: 1.8,
      align: "right"
    });
    const r = TITLE_STATS_RECT;
    glassPanel(ctx, r, { accent: "#ffb23e", cut: 12, brackets: true, glowColor: "rgba(0,0,0,0.55)" });
    txt(ctx, "COMMAND RECORD", r.x + 22, r.y + 30, { size: 11, weight: 700, font: FONT_TECH, color: "#ffc568", letterSpacing: 2.4 });
    txt(ctx, "\u4F5C\u6218\u6863\u6848", r.x + r.w - 22, r.y + 30, { size: 12.5, weight: 600, font: FONT_BODY, color: "rgba(170,192,214,0.72)", align: "right" });
    line(ctx, r.x + 20, r.y + 42, r.x + r.w - 20, r.y + 42, "rgba(150,195,230,0.12)", 1);
    const cells = [
      { value: `${clearedCount(app.save)}`, unit: "/ 4", label: "\u6218\u5F79\u8FDB\u5EA6", color: "#f4f9fd" },
      { value: `${totalStars(app.save)}`, unit: "/ 12", label: "\u52CB\u7AE0\u661F\u6570", color: "#ffd479" },
      { value: `${app.save.endless.bestWaves}`, unit: "\u6CE2", label: "\u65E0\u5C3D\u6700\u4F73", color: "#8fe6ff" }
    ];
    const colW = (r.w - 36) / 3;
    for (let i = 0; i < 3; i++) {
      const cx = r.x + 18 + colW * (i + 0.5);
      if (i > 0) {
        ctx.fillStyle = "rgba(150,195,230,0.1)";
        ctx.fillRect(r.x + 18 + colW * i, r.y + 58, 1, 48);
      }
      const c = cells[i];
      ctx.save();
      ctx.font = `700 34px ${FONT_TECH}`;
      const vw = ctx.measureText(c.value).width;
      ctx.font = `600 15px ${FONT_BODY}`;
      const uw = ctx.measureText(c.unit).width;
      ctx.restore();
      const sx = cx - (vw + 4 + uw) / 2;
      txt(ctx, c.value, sx, r.y + 88, { size: 34, weight: 700, font: FONT_TECH, color: c.color });
      txt(ctx, c.unit, sx + vw + 4, r.y + 87, { size: 15, weight: 600, font: FONT_BODY, color: "rgba(170,190,212,0.72)" });
      txt(ctx, c.label, cx, r.y + 114, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(170,190,212,0.75)", align: "center" });
    }
    txt(ctx, "\u6218\u533A \xB7 \u65B0\u6E2F\u5E02\u9632\u7EBF", W - 36, 228, { size: 14, weight: 600, font: FONT_BODY, color: "rgba(255,220,170,0.75)", align: "right", letterSpacing: 1 });
    txt(ctx, "\u8D64\u874E\u4F63\u5175\u56E2 \xB7 \u5168\u9762\u5165\u4FB5\u7B2C 47 \u65E5", W - 36, 250, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(220,232,244,0.6)", align: "right" });
  }
  function drawMissionCard(ctx, app, id, index) {
    const level = LEVELS[id];
    const r = missionCardRect(index);
    const unlocked = isLevelUnlocked(app.save, id);
    const selected = app.selectedLevel === id;
    const hit = { kind: "mission-card", level: id };
    const hover = isHoverHit(app, hit);
    const down = isPressed(app, hit);
    const col = level.accent;
    const x = r.x;
    const y = r.y + (down ? 1 : 0);
    const w = r.w;
    const h = r.h;
    glassChamfer(ctx, x, y, w, h, col, { cut: 12, selected, hover, dim: !unlocked });
    if (selected) {
      ctx.fillStyle = col;
      ctx.fillRect(x + 3, y + 14, 4, h - 28);
    }
    const pv = { x: x + 18, y: y + 18, s: 96 };
    ctx.save();
    ctx.shadowColor = "rgba(72, 72, 72, 0.5)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    rr(ctx, pv.x, pv.y, pv.s, pv.s, 8);
    ctx.fillStyle = "#070b11";
    ctx.fill();
    ctx.restore();
    drawThemePreview(ctx, level.theme, pv.x, pv.y, pv.s, pv.s, 8, unlocked ? 1 : 0.42);
    strokeRR(ctx, pv.x, pv.y, pv.s, pv.s, 8, rgba(col, selected ? 0.7 : 0.3), 1.3);
    const badgeW = level.endless ? 70 : 54;
    fillRR(ctx, pv.x + 6, pv.y + pv.s - 24, badgeW, 18, 4, "rgba(4,8,12,0.84)");
    txt(ctx, levelCode(level), pv.x + 6 + badgeW / 2, pv.y + pv.s - 11, {
      size: 11,
      weight: 700,
      font: FONT_TECH,
      color: col,
      align: "center",
      letterSpacing: 1.2
    });
    if (!unlocked) {
      ctx.fillStyle = "rgba(4,8,13,0.5)";
      ctx.fillRect(pv.x, pv.y, pv.s, pv.s);
      drawLockGlyph(ctx, pv.x + pv.s / 2, pv.y + pv.s / 2, 13, "rgba(225,235,245,0.82)");
    }
    const tx = x + 132;
    const right = x + w - 18;
    txt(ctx, level.endless ? "\u65E0\u5C3D\u6311\u6218" : level.codename, tx, y + 35, {
      size: 13,
      weight: 700,
      font: FONT_TECH,
      color: rgba(col, unlocked ? 0.95 : 0.55),
      letterSpacing: 1.4
    });
    if (unlocked) {
      if (level.endless) {
        if (app.save.endless.bestWaves > 0) {
          txt(ctx, `\u6700\u4F73 ${app.save.endless.bestWaves} \u6CE2`, right, y + 35, {
            size: 13,
            weight: 600,
            font: FONT_BODY,
            color: "rgba(190,210,230,0.8)",
            align: "right"
          });
        }
      } else {
        const stars = app.save.cleared[id]?.stars ?? 0;
        if (stars > 0) {
          for (let i = 0; i < 3; i++) {
            ctx.save();
            ctx.globalAlpha *= i < stars ? 1 : 0.45;
            drawStar(ctx, right - 8 - (2 - i) * 18, y + 30, 7, i < stars);
            ctx.restore();
          }
        } else {
          txt(ctx, "\u5F85\u6267\u884C", right, y + 35, { size: 12.5, weight: 600, font: FONT_BODY, color: "rgba(170,192,214,0.65)", align: "right" });
        }
      }
    }
    txt(ctx, level.name, tx, y + 70, {
      size: 30,
      weight: 400,
      font: FONT_DISPLAY,
      color: unlocked ? "#f6fafd" : "#8ea1b4",
      shadow: "rgba(0,0,0,0.5)",
      shadowBlur: 6
    });
    txt(ctx, unlocked ? `${level.place} \xB7 ${level.clock}` : "\u5B8C\u6210\u4E0A\u4E00\u884C\u52A8\u540E\u89E3\u9501", tx, y + 92, {
      size: 13,
      weight: 500,
      font: FONT_BODY,
      color: unlocked ? "rgba(178,198,220,0.8)" : "rgba(255,176,138,0.82)",
      maxWidth: right - tx
    });
    txt(ctx, "\u5A01\u80C1", tx, y + 116, { size: 12, weight: 600, font: FONT_BODY, color: "rgba(160,182,205,0.7)" });
    drawPips(ctx, tx + 36, y + 112, level.difficulty, 5, col, 3.4, 11);
    txt(ctx, level.endless ? "\xB7 \u65E0\u5C3D\u6CE2\u6B21" : `\xB7 ${waveTotal(id)} \u6CE2`, tx + 100, y + 116, {
      size: 12.5,
      weight: 600,
      font: FONT_BODY,
      color: "rgba(190,208,226,0.82)"
    });
    txt(ctx, `$${level.startFunds}`, right, y + 116, { size: 14, weight: 700, font: FONT_TECH, color: unlocked ? "#ffd479" : "rgba(200,180,150,0.5)", align: "right" });
    if (selected) {
      chevrons(ctx, x + w - 30, y + 64, 7, 14, col, 1, 0.9);
    }
    if (!unlocked) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      chamferPath(ctx, x, y, w, h, 12);
      ctx.fillStyle = "rgba(4,7,16,0.45)";
      ctx.fill();
      ctx.restore();
    }
  }
  function drawSelectBriefing(ctx, app) {
    const id = app.selectedLevel;
    const level = LEVELS[id];
    const r = MISSION_PANEL;
    const unlocked = isLevelUnlocked(app.save, id);
    const col = level.accent;
    glassPanel(ctx, r, { accent: col, cut: 16, brackets: false, glowColor: "rgba(0,0,0,0.5)" });
    const right = r.x + r.w - 44;
    const rule = (y2) => {
      const g = ctx.createLinearGradient(r.x + 44, 0, right, 0);
      g.addColorStop(0, rgba(col, 0.45));
      g.addColorStop(0.5, "rgba(150,195,230,0.14)");
      g.addColorStop(1, "rgba(150,195,230,0.04)");
      ctx.fillStyle = g;
      ctx.fillRect(r.x + 44, y2, r.w - 88, 1);
    };
    const pv = { x: right - 300, y: r.y + 36, w: 300, h: 150 };
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    rr(ctx, pv.x, pv.y, pv.w, pv.h, 10);
    ctx.fillStyle = "#070b11";
    ctx.fill();
    ctx.restore();
    drawThemePreview(ctx, level.theme, pv.x, pv.y, pv.w, pv.h, 10, unlocked ? 1 : 0.45);
    strokeRR(ctx, pv.x, pv.y, pv.w, pv.h, 10, rgba(col, 0.5), 1.5);
    cornerBrackets(ctx, pv.x - 4, pv.y - 4, pv.w + 8, pv.h + 8, 16, col, 2, 0.85);
    const cg = ctx.createLinearGradient(0, pv.y + pv.h - 40, 0, pv.y + pv.h);
    cg.addColorStop(0, "rgba(4,8,12,0)");
    cg.addColorStop(1, "rgba(4,8,12,0.88)");
    ctx.save();
    rr(ctx, pv.x, pv.y, pv.w, pv.h, 10);
    ctx.clip();
    ctx.fillStyle = cg;
    ctx.fillRect(pv.x, pv.y + pv.h - 40, pv.w, 40);
    ctx.restore();
    txt(ctx, `THEME / ${THEME_INFO[level.theme].en}`, pv.x + 12, pv.y + pv.h - 11, { size: 10.5, weight: 700, font: FONT_TECH, color: rgba(col, 0.95), letterSpacing: 1.6 });
    txt(ctx, "\u5B9E\u65F6\u6218\u533A\u9884\u89C8", pv.x + pv.w - 12, pv.y + pv.h - 11, { size: 11, weight: 500, font: FONT_BODY, color: "rgba(225,235,245,0.78)", align: "right" });
    if (!unlocked) {
      ctx.save();
      rr(ctx, pv.x, pv.y, pv.w, pv.h, 10);
      ctx.clip();
      ctx.fillStyle = "rgba(4,7,11,0.58)";
      ctx.fillRect(pv.x, pv.y, pv.w, pv.h);
      ctx.restore();
      drawLockGlyph(ctx, pv.x + pv.w / 2, pv.y + 58, 16, "rgba(255,190,150,0.88)");
      txt(ctx, "\u5B8C\u6210\u4E0A\u4E00\u884C\u52A8\u540E\u89E3\u9501", pv.x + pv.w / 2, pv.y + 108, { size: 15, weight: 600, font: FONT_BODY, color: "rgba(255,214,190,0.92)", align: "center" });
    }
    const hx = r.x + 44;
    const hw = pv.x - 28 - hx;
    txt(ctx, `${levelCode(level)}  \xB7  ${level.clock}  \xB7  ${level.place}`, hx, r.y + 42, {
      size: 13.5,
      weight: 700,
      font: FONT_BODY,
      color: rgba(col, 0.95),
      letterSpacing: 1.2
    });
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    txt(ctx, level.name, hx, r.y + 104, { size: 60, weight: 400, font: FONT_DISPLAY, color: "#f7fafd" });
    ctx.restore();
    const nameW = measure(ctx, level.name, 60, 400, FONT_DISPLAY);
    const enW = textInline(ctx, level.en, hx, r.y + 138, 15, 700, FONT_TECH, "rgba(184,204,224,0.82)", 2.4);
    ctx.fillStyle = rgba(col, 0.8);
    ctx.fillRect(hx + enW + 14, r.y + 125, 18, 1.5);
    txt(ctx, `\u300C${level.codename}\u300D`, hx + enW + 42, r.y + 139, { size: 22, weight: 400, font: FONT_DISPLAY, color: col });
    void nameW;
    wrapText(ctx, level.tagline, hx, r.y + 172, hw, 25, { size: 16.5, weight: 500, font: FONT_BODY, color: "rgba(212,226,240,0.92)" }, 3);
    rule(r.y + 250);
    const lx = r.x + 44;
    const lw = 500;
    sectionTag(ctx, lx, r.y + 286, "\u884C\u52A8\u7B80\u62A5", "BRIEFING", col);
    let y = r.y + 322;
    for (const p of level.briefing) {
      y = wrapText(ctx, p, lx, y, lw, 27, { size: 16, weight: 500, font: FONT_BODY, color: "rgba(208,223,238,0.93)" }, 3);
      y += 8;
    }
    y += 2;
    const objH = 66;
    fillRR(ctx, lx, y, lw, objH, 8, rgba(col, 0.08));
    strokeRR(ctx, lx, y, lw, objH, 8, rgba(col, 0.32), 1.2);
    ctx.fillStyle = col;
    ctx.fillRect(lx, y + 10, 3, objH - 20);
    txt(ctx, "\u884C\u52A8\u76EE\u6807  /  OBJECTIVE", lx + 18, y + 24, { size: 11.5, weight: 700, font: FONT_TECH, color: rgba(col, 0.95), letterSpacing: 1.6 });
    txt(ctx, level.objective, lx + 18, y + 49, { size: 17, weight: 600, font: FONT_BODY, color: "#f0f6fb", maxWidth: lw - 34 });
    y += objH + 24;
    if (level.rewards.length > 0) {
      txt(ctx, "\u901A\u5173\u5956\u52B1  /  REWARDS", lx, y, { size: 11.5, weight: 700, font: FONT_TECH, color: rgba(col, 0.95), letterSpacing: 1.6 });
      y = wrapText(ctx, level.rewards.join("   \xB7   "), lx, y + 22, lw, 22, { size: 14.5, weight: 500, font: FONT_BODY, color: "rgba(198,216,234,0.88)" }, 2);
    } else if (unlocked) {
      const line1 = app.save.endless.bestWaves > 0 ? `\u5386\u53F2\u6700\u4F73\uFF1A\u7B2C ${app.save.endless.bestWaves} \u6CE2  \xB7  \u6700\u9AD8\u5F97\u5206 ${formatMoney(app.save.endless.bestScore)}  \xB7  \u6700\u9AD8\u51FB\u6BC1 ${formatMoney(app.save.endless.bestKills)}` : "\u5C1A\u65E0\u4F5C\u6218\u8BB0\u5F55  \xB7  \u5168\u5355\u4F4D\u4E0E\u652F\u63F4\u89E3\u9501\uFF0C\u521D\u59CB\u519B\u8D39 $500";
      txt(ctx, line1, lx, y, { size: 15, weight: 600, font: FONT_BODY, color: "rgba(255,220,160,0.9)", maxWidth: lw });
    }
    const rx = r.x + 584;
    const rw = Math.min(454, right - rx);
    sectionTag(ctx, rx, r.y + 286, "\u654C\u60C5\u63D0\u793A", "THREAT INTEL", col);
    let iy = r.y + 318;
    for (let i = 0; i < level.intel.length; i++) {
      const item = level.intel[i];
      const def = ENEMY_DEFS[item.enemy];
      const accent = def.accent;
      fillRR(ctx, rx - 2, iy, 44, 44, 8, rgba(accent, 0.09));
      strokeRR(ctx, rx - 2, iy, 44, 44, 8, rgba(accent, 0.24), 1);
      drawEnemyIconSafe(ctx, item.enemy, rx + 20, iy + 25, item.enemy === "boss" ? 40 : 40, 0, 1, 1);
      txt(ctx, def.name, rx + 56, iy + 19, { size: 20, weight: 400, font: FONT_DISPLAY, color: "#f2f7fb" });
      const kindLabel = def.kind === "boss" ? "\u9996\u9886" : def.kind === "bomber" ? "\u81EA\u7206" : def.kind === "ranged" ? "\u8FDC\u7A0B" : "\u8FD1\u6218";
      txt(ctx, kindLabel, rx + rw, iy + 18, { size: 11.5, weight: 700, font: FONT_BODY, color: rgba(accent, 0.9), align: "right" });
      const endY = wrapText(ctx, item.note, rx + 56, iy + 40, rw - 58, 19.5, { size: 14, weight: 500, font: FONT_BODY, color: "rgba(190,208,226,0.86)" }, 2);
      const rowH = Math.max(54, endY - iy + 6);
      if (i < level.intel.length - 1) {
        line(ctx, rx, iy + rowH - 3, rx + rw, iy + rowH - 3, "rgba(150,195,230,0.09)", 1);
      }
      iy += rowH + 4;
      if (iy > r.y + r.h - 130) break;
    }
    const sy = r.y + r.h - 58;
    const status = !unlocked ? id === "endless" ? "\u901A\u5173\u5168\u90E8 4 \u573A\u6218\u5F79\u540E\u89E3\u9501" : "\u5B8C\u6210\u4E0A\u4E00\u884C\u52A8\u540E\u89E3\u9501" : level.endless ? `\u5DF2\u89E3\u9501 \xB7 \u65E0\u9650\u6CE2\u6B21 \xB7 \u5386\u53F2\u6700\u4F73 ${app.save.endless.bestWaves} \u6CE2` : `\u5DF2\u89E3\u9501 \xB7 \u521D\u59CB\u519B\u8D39 $${level.startFunds} \xB7 \u5171 ${waveTotal(id)} \u6CE2${(app.save.cleared[id]?.stars ?? 0) > 0 ? ` \xB7 \u5386\u53F2\u6700\u4F73 ${app.save.cleared[id]?.stars} \u661F` : ""}`;
    ctx.fillStyle = unlocked ? col : "#ffb08a";
    ctx.beginPath();
    ctx.arc(hx + 5, sy - 5, 4, 0, TAU);
    ctx.fill();
    txt(ctx, status, hx + 18, sy, { size: 15.5, weight: 600, font: FONT_BODY, color: unlocked ? "#e4f0fa" : "#ffc7a8", maxWidth: 660 });
    txt(ctx, "Enter \u5FEB\u901F\u51FA\u51FB   \xB7   Esc \u8FD4\u56DE\u6807\u9898", hx, sy + 25, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(150,172,196,0.66)" });
    drawButton(ctx, app, MISSION_START, { kind: "mission-start" }, {
      label: unlocked ? `\u51FA\u51FB \xB7 ${level.name}` : "\u5C1A\u672A\u89E3\u9501",
      tone: unlocked ? "primary" : "soft",
      align: "center",
      size: 23,
      icon: "chevrons",
      iconRight: unlocked
    });
  }
  function textInline(ctx, s2, x, y, size, weight, font, color, letterSpacing = 0) {
    txt(ctx, s2, x, y, { size, weight, font, color, letterSpacing });
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    const w = ctx.measureText(s2).width + Math.max(0, s2.length - 1) * letterSpacing;
    ctx.restore();
    return w;
  }
  function drawSelect(ctx, app) {
    drawConsoleBackdrop(ctx, app.t);
    drawTopBar(ctx, "\u4F5C\u6218\u5BA4", "OPERATIONS ROOM", "#ffb23e");
    drawButton(ctx, app, SELECT_BACK, { kind: "select-back" }, { label: "\u8FD4\u56DE", tone: "ghost", align: "center", size: 20 });
    drawButton(ctx, app, SELECT_SETTINGS, { kind: "select-settings" }, { label: "\u8BBE\u7F6E", tone: "ghost", align: "center", size: 20 });
    txt(ctx, "\u884C\u52A8\u5217\u8868  /  OPERATIONS", 46, 112, { size: 12, weight: 700, font: FONT_TECH, color: "rgba(255,197,104,0.82)", letterSpacing: 2 });
    txt(ctx, "\u9009\u62E9\u4E00\u9879\u884C\u52A8\u67E5\u770B\u7B80\u62A5", 442, 112, { size: 12.5, weight: 500, font: FONT_BODY, color: "rgba(160,182,206,0.62)", align: "right" });
    for (let i = 0; i < MISSION_ORDER.length; i++) {
      drawMissionCard(ctx, app, MISSION_ORDER[i], i);
    }
    txt(ctx, "\u6218\u5F79\u5168\u4E09\u661F\u65E0\u9700\u89E6\u53D1\u4EFB\u4F55\u8FD1\u9632\u70AE   \xB7   \u65E0\u5C3D\u706B\u7EBF\u6BCF 5 \u6CE2\u91CD\u88C5\u7A81\u88AD\uFF0C\u6BCF 10 \u6CE2\u9996\u9886\u767B\u573A", 46, 858, {
      size: 12,
      weight: 500,
      font: FONT_BODY,
      color: "rgba(140,162,186,0.62)"
    });
    drawSelectBriefing(ctx, app);
  }
  var MAN_PANEL = { x: 44, y: 84, w: 1512, h: 780 };
  var MAN_IN = { x: 72, y: 112, w: 1456, h: 728 };
  var UNIT_HOTKEY = {
    supply: "1",
    rifle: "2",
    gunner: "3",
    shield: "4",
    cryo: "5",
    mine: "6",
    flamer: "7",
    mortar: "8",
    sniper: "9",
    railgun: "0",
    atgm: "Z",
    drone: "C",
    ew: "V",
    tank: "B",
    artillery: "N"
  };
  function drawManualTabs(ctx, app) {
    for (let i = 0; i < MANUAL_TABS.length; i++) {
      const tab = MANUAL_TABS[i];
      const r = tab.rect;
      const active = app.manualTab === i;
      const hit = { kind: "manual-tab", tab: i };
      const hover = isHoverHit(app, hit);
      const down = isPressed(app, hit);
      const dy = down ? 1 : 0;
      ctx.save();
      if (active) {
        ctx.shadowColor = "rgba(255,178,62,0.55)";
        ctx.shadowBlur = 16;
      } else if (hover) {
        ctx.shadowColor = "rgba(98,228,255,0.3)";
        ctx.shadowBlur = 12;
      }
      chamferPath(ctx, r.x, r.y + dy, r.w, r.h, 9);
      if (active) {
        const g = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
        g.addColorStop(0, "#ffd27a");
        g.addColorStop(1, "#ff9b2b");
        ctx.fillStyle = g;
      } else {
        const g = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
        g.addColorStop(0, hover ? "rgba(28,42,57,0.96)" : "rgba(18,28,39,0.92)");
        g.addColorStop(1, "rgba(8,13,20,0.95)");
        ctx.fillStyle = g;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = active ? "rgba(255,240,205,0.9)" : hover ? "rgba(120,200,235,0.55)" : "rgba(150,195,230,0.2)";
      ctx.lineWidth = active ? 1.8 : 1.3;
      ctx.stroke();
      ctx.restore();
      const numW = "01";
      txt(ctx, `0${i + 1}`, r.x + 16, r.y + dy + r.h / 2 + 4.5, {
        size: 11,
        weight: 700,
        font: FONT_TECH,
        color: active ? "rgba(40,24,6,0.65)" : "rgba(160,185,208,0.55)",
        baseline: "alphabetic"
      });
      txt(ctx, tab.label, r.x + r.w / 2 + 4, r.y + dy + r.h / 2 + 8, {
        size: 23,
        weight: 400,
        font: FONT_DISPLAY,
        color: active ? "#1b1105" : hover ? "#f2f8fd" : "#d6e3ef",
        align: "center",
        baseline: "alphabetic"
      });
      txt(ctx, tab.en, r.x + r.w - 14, r.y + dy + r.h / 2 + 4.5, {
        size: 10,
        weight: 700,
        font: FONT_TECH,
        color: active ? "rgba(40,24,6,0.6)" : "rgba(140,168,194,0.6)",
        align: "right",
        letterSpacing: 1.2,
        baseline: "alphabetic"
      });
      if (active) {
        ctx.save();
        ctx.translate(r.x + r.w / 2, r.y + r.h + 9);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "#ffb23e";
        ctx.fillRect(-4.5, -4.5, 9, 9);
        ctx.restore();
      }
    }
  }
  function drawManualFrame(ctx, app, accent) {
    drawConsoleBackdrop(ctx, app.t);
    drawTopBar(ctx, "\u6218\u5730\u624B\u518C", "FIELD MANUAL", "#ffb23e");
    drawButton(ctx, app, MANUAL_BACK, { kind: "manual-back" }, { label: "\u8FD4\u56DE", tone: "ghost", align: "center", size: 20 });
    drawManualTabs(ctx, app);
    keyCap(ctx, 1424, 34, 46, 24, "Esc");
    txt(ctx, "\u8FD4\u56DE\u4E0A\u4E00\u754C\u9762", 1480, 51, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(160,182,206,0.72)" });
    glassPanel(ctx, MAN_PANEL, { accent, cut: 16, glowColor: "rgba(0,0,0,0.5)" });
  }
  function drawUnitManualCard(ctx, unit, x, y, w, h, t, locked) {
    const def = UNIT_DEFS[unit];
    const col = def.accent;
    glassChamfer(ctx, x, y, w, h, col, { cut: 12, dim: locked });
    const icx = x + 52;
    const icy = y + 58;
    const rg = ctx.createRadialGradient(icx, icy, 4, icx, icy, 40);
    rg.addColorStop(0, rgba(col, locked ? 0.1 : 0.24));
    rg.addColorStop(0.65, rgba(col, 0.06));
    rg.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(icx, icy, 39, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = rgba(col, 0.32);
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 5]);
    ctx.lineDashOffset = t * 4;
    ctx.beginPath();
    ctx.arc(icx, icy, 34, 0, TAU);
    ctx.stroke();
    ctx.restore();
    drawUnitIcon(ctx, unit, icx, y + 66, 66, t * 0.4, locked ? 0.45 : 1);
    keyCap(ctx, x + 8, y + 8, 22, 18, UNIT_HOTKEY[unit], false);
    if (locked) {
      fillRR(ctx, x + w - 72, y + 7, 64, 20, 5, "rgba(255,138,124,0.12)");
      strokeRR(ctx, x + w - 72, y + 7, 64, 20, 5, "rgba(255,138,124,0.42)", 1);
      txt(ctx, "\u672A\u89E3\u9501", x + w - 40, y + 21, { size: 11.5, weight: 600, font: FONT_BODY, color: "#ffab9c", align: "center" });
    }
    const tx = x + 122;
    const tw = w - 134;
    txt(ctx, def.name, tx, y + 45, { size: 24, weight: 400, font: FONT_DISPLAY, color: locked ? "#93a5b7" : "#f5f9fc" });
    txt(ctx, def.en, tx, y + 61, { size: 10, weight: 700, font: FONT_TECH, color: rgba(col, locked ? 0.55 : 0.95), letterSpacing: 1.2, maxWidth: tw });
    if (locked) {
      txt(ctx, `\u901A\u5173 ${def.unlockLevel - 1} \u573A\u6218\u5F79\u540E\u89E3\u9501`, tx, y + 84, { size: 12, weight: 600, font: FONT_BODY, color: "#ffb08a", maxWidth: tw });
    } else {
      txt(ctx, def.role, tx, y + 84, { size: 12.5, weight: 600, font: FONT_BODY, color: "rgba(178,198,220,0.76)", maxWidth: tw });
    }
    line(ctx, x + 14, y + 102, x + w - 14, y + 102, "rgba(150,195,230,0.1)", 1);
    wrapText(ctx, def.desc, x + 14, y + 119, w - 28, 16, { size: 12.5, weight: 500, font: FONT_BODY, color: "rgba(206,222,238,0.9)" }, 3);
    const stats = def.stats.slice(0, 3);
    for (let i = 0; i < stats.length; i++) {
      const by = y + 168 + i * 15;
      txt(ctx, stats[i].label, x + 16, by, { size: 12, weight: 500, font: FONT_BODY, color: "rgba(160,182,205,0.78)" });
      txt(ctx, stats[i].value, x + w - 16, by, { size: 12.5, weight: 600, font: FONT_TECH, color: "#e9f2fa", align: "right", maxWidth: w - 110 });
    }
    fillRR(ctx, x + 12, y + h - 30, w - 24, 23, 5, "rgba(255,255,255,0.045)");
    strokeRR(ctx, x + 12, y + h - 30, w - 24, 23, 5, "rgba(150,195,230,0.12)", 1);
    txt(ctx, `\u9020\u4EF7 $${def.cost}`, x + 22, y + h - 13, { size: 13, weight: 700, font: FONT_BODY, color: locked ? "#9aa9b7" : "#ffd479" });
    txt(ctx, `\u51B7\u5374 ${def.cooldown} \u79D2`, x + w - 22, y + h - 13, { size: 12.5, weight: 600, font: FONT_BODY, color: "#b9cde0", align: "right" });
  }
  function drawManualUnits(ctx, app) {
    const gapX = 16;
    const gapY = 14;
    const cw = (MAN_IN.w - 4 * gapX) / 5;
    const ch = (MAN_IN.h - 2 * gapY) / 3;
    for (let i = 0; i < UNIT_ORDER.length; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = MAN_IN.x + col * (cw + gapX);
      const y = MAN_IN.y + row * (ch + gapY);
      drawUnitManualCard(ctx, UNIT_ORDER[i], x, y, cw, ch, app.t, !isUnlockTierAvailable(app.save, UNIT_DEFS[UNIT_ORDER[i]].unlockLevel));
    }
  }
  var ENEMY_KIND_INFO = {
    melee: { label: "\u8FD1\u6218", color: "#a9bccd" },
    bomber: { label: "\u81EA\u7206", color: "#ff9a3c" },
    ranged: { label: "\u8FDC\u7A0B", color: "#c58cff" },
    boss: { label: "\u9996\u9886", color: "#ff6a58" }
  };
  var ENEMY_THREAT = {
    militia: 1,
    shield: 2,
    rider: 2,
    bomber: 3,
    rpg: 3,
    juggernaut: 4,
    elite: 4,
    boss: 5
  };
  function enemyAttackText(def) {
    switch (def.id) {
      case "bomber":
        return "\u81EA\u7206 1000 \xB7 \u8303\u56F4 128";
      case "rpg":
        return "\u706B\u7BAD 140 \xB7 \u8303\u56F4 78";
      case "boss":
        return "\u4E3B\u70AE 340 \xB7 \u5BFC\u5F39 230";
      case "rider":
        return `\u8FD1\u6218 ${def.meleeDps}/\u79D2 \xB7 \u9AD8\u901F`;
      default:
        return `\u8FD1\u6218 ${def.meleeDps}/\u79D2`;
    }
  }
  function drawEnemyManualCard(ctx, enemy, idx, x, y, w, h, t) {
    const def = ENEMY_DEFS[enemy];
    const col = def.accent;
    const cx = x + w / 2;
    glassChamfer(ctx, x, y, w, h, col, { cut: 12 });
    const cyc = y + 56;
    const rg = ctx.createRadialGradient(cx, cyc, 4, cx, cyc, 48);
    rg.addColorStop(0, rgba(col, 0.22));
    rg.addColorStop(0.65, rgba(col, 0.06));
    rg.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(cx, cyc, 48, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = rgba(col, 0.3);
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 5]);
    ctx.lineDashOffset = -t * 4;
    ctx.beginPath();
    ctx.arc(cx, cyc, 42, 0, TAU);
    ctx.stroke();
    ctx.restore();
    drawEnemyIconSafe(ctx, enemy, cx, y + 62, enemy === "boss" ? 112 : 88, t * 0.4, 1, 1);
    txt(ctx, `No.0${idx + 1}`, x + 14, y + 26, { size: 11, weight: 700, font: FONT_TECH, color: "rgba(150,176,200,0.6)", letterSpacing: 1.2 });
    const kind = ENEMY_KIND_INFO[def.kind];
    fillRR(ctx, x + w - 72, y + 12, 58, 22, 5, rgba(kind.color, 0.12));
    strokeRR(ctx, x + w - 72, y + 12, 58, 22, 5, rgba(kind.color, 0.4), 1);
    txt(ctx, kind.label, x + w - 43, y + 27, { size: 12, weight: 600, font: FONT_BODY, color: kind.color, align: "center" });
    txt(ctx, def.name, cx, y + 138, { size: 28, weight: 400, font: FONT_DISPLAY, color: "#f5f9fc", align: "center" });
    txt(ctx, def.en, cx, y + 157, { size: 12, weight: 700, font: FONT_TECH, color: rgba(col, 0.95), align: "center", letterSpacing: 1.6 });
    line(ctx, x + 22, y + 172, x + w - 22, y + 172, "rgba(150,195,230,0.1)", 1);
    wrapText(ctx, def.desc, cx, y + 194, w - 52, 19.5, { size: 14, weight: 500, font: FONT_BODY, color: "rgba(206,222,238,0.9)", align: "center" }, 3);
    const rows = [
      ["\u8010\u4E45", formatMoney(def.hp)],
      ["\u79FB\u52A8\u901F\u5EA6", `${def.speed} / \u79D2`],
      ["\u653B\u51FB\u65B9\u5F0F", enemyAttackText(def)]
    ];
    for (let i = 0; i < rows.length; i++) {
      const by = y + 262 + i * 18.5;
      txt(ctx, rows[i][0], x + 24, by, { size: 13.5, weight: 500, font: FONT_BODY, color: "rgba(160,182,205,0.78)" });
      txt(ctx, rows[i][1], x + w - 24, by, { size: 13.5, weight: 600, font: FONT_BODY, color: "#e9f2fa", align: "right" });
    }
    fillRR(ctx, x + 16, y + h - 42, w - 32, 30, 6, "rgba(255,255,255,0.045)");
    strokeRR(ctx, x + 16, y + h - 42, w - 32, 30, 6, "rgba(150,195,230,0.12)", 1);
    txt(ctx, `\u72D9\u51FB\u4F18\u5148\u7EA7 ${def.priority}`, x + 28, y + h - 21, { size: 13.5, weight: 600, font: FONT_BODY, color: "#c1d4e6" });
    const pipsW = 5 * 13;
    const px1 = x + w - 28 - pipsW + 13;
    for (let i = 0; i < 5; i++) {
      diamond(ctx, px1 + i * 13, y + h - 25, 3.4, i < ENEMY_THREAT[enemy] ? col : "rgba(255,255,255,0.15)");
    }
  }
  function drawManualEnemies(ctx, app) {
    const gapX = 16;
    const gapY = 14;
    const cw = (MAN_IN.w - 3 * gapX) / 4;
    const ch = (MAN_IN.h - gapY) / 2;
    for (let i = 0; i < ENEMY_ORDER.length; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = MAN_IN.x + col * (cw + gapX);
      const y = MAN_IN.y + row * (ch + gapY);
      drawEnemyManualCard(ctx, ENEMY_ORDER[i], i, x, y, cw, ch, app.t);
    }
  }
  var TACTIC_TIPS = [
    {
      title: "\u7ECF\u6D4E\u4F18\u5148\uFF0C\u8865\u7ED9\u8F66\u8D8A\u65E9\u8D8A\u8D5A",
      body: "\u5F00\u5C40\u5148\u5728\u9760\u540E\u7684\u683C\u4F4D\u90E8\u7F72 2\u20134 \u8F86\u8865\u7ED9\u8F66\uFF0C\u9996\u6B21 5 \u79D2\u540E\u5F00\u59CB\u4EA7\u51FA\u3001\u4E4B\u540E\u6BCF 8 \u79D2 +$25\u3002\u8D8A\u65E9\u90E8\u7F72\uFF0C\u6574\u5C40\u53EF\u591A\u51FA\u6570\u767E\u519B\u8D39\u3002"
    },
    {
      title: "\u6784\u7B51\u7EB5\u6DF1\uFF0C\u91CD\u7532\u4E0E\u706B\u70AE\u5206\u5DE5",
      body: "\u76FE\u536B\u4E0E\u4E3B\u6218\u5766\u514B\u5361\u5728\u7B2C 5\u20137 \u5217\u5438\u6536\u4F24\u5BB3\uFF1B\u6B65\u67AA\u5175\u3001\u6DB2\u6C2E\u3001\u72D9\u51FB\u624B\u4E0E\u653B\u9876\u5BFC\u5F39\u7EC4\u653E\u7B2C 2\u20134 \u5217\uFF1B\u8FEB\u51FB\u70AE\u3001\u7535\u78C1\u70AE\u4E0E\u81EA\u884C\u706B\u70AE\u85CF\u7B2C 0\u20131 \u5217\u3002"
    },
    {
      title: "\u4E94\u8DEF\u5206\u5DE5\uFF0C\u4E0D\u7559\u77ED\u677F\u901A\u9053",
      body: "\u6BCF\u6761\u901A\u9053\u81F3\u5C11\u4FDD\u8BC1\u4E00\u540D\u6301\u7EED\u8F93\u51FA\u3002\u91CD\u88C5\u654C\u4EBA\u9891\u7E41\u7684\u901A\u9053\u8865\u72D9\u51FB\u624B\u3001\u5730\u96F7\u4E0E\u7535\u78C1\u70AE\uFF1B\u4E00\u65E6\u67D0\u8DEF\u88AB\u7A81\u7834\uFF0C\u7ACB\u5373\u7528\u7A7A\u88AD\u6216\u8FD1\u9632\u70AE\u515C\u5E95\u3002"
    },
    {
      title: "\u51CF\u901F\u805A\u602A\uFF0C\u8303\u56F4\u706B\u529B\u7FFB\u500D",
      body: "\u6DB2\u6C2E\u6B65\u67AA\u624B\u51CF\u901F 50%\uFF0C\u914D\u5408\u76FE\u536B\u628A\u654C\u7FA4\u538B\u5728\u5C04\u7A0B\u5185\uFF1B\u8FEB\u51FB\u70AE\u3001\u55B7\u706B\u5175\u3001\u81EA\u884C\u706B\u70AE\u4E0E\u7A7A\u88AD\u8986\u76D6\u540C\u4E00\u7247\u533A\u57DF\uFF0C\u8303\u56F4\u4F24\u5BB3\u624D\u80FD\u6253\u6EE1\u3002"
    },
    {
      title: "\u5730\u96F7\u8981\u63D0\u524D\u9884\u57CB",
      body: "\u53CD\u5766\u514B\u5730\u96F7\u57CB\u4E0B 5 \u79D2\u540E\u624D\u5E03\u9632\u5B8C\u6210\uFF0C\u5BF9\u9996\u9886\u9020\u6210 1200 \u4F24\u5BB3\u5E76\u6E05\u9664\u534A\u5F84\u5185\u666E\u901A\u654C\u4EBA\u3002\u5728\u654C\u7FA4\u62B5\u8FBE\u524D 1\u20132 \u683C\u7684\u8DDD\u79BB\u9884\u57CB\uFF0C\u522B\u7B49\u8D34\u8138\u3002"
    },
    {
      title: "\u628A\u652F\u63F4\u7559\u5728\u5173\u952E\u8282\u70B9",
      body: "\u7A7A\u88AD\uFF08Q\uFF09\u7838\u5411\u6700\u5BC6\u96C6\u7684\u654C\u7FA4\uFF1BEMP\uFF08W\uFF09\u762B\u75EA\u5168\u573A 4.5 \u79D2\u5E76\u6253\u65AD\u9996\u9886\u8282\u594F\uFF1B\u6218\u5730\u7EF4\u4FEE\uFF08E\uFF09\u5728\u524D\u6392\u625B\u8FC7\u4E00\u8F6E\u7206\u53D1\u540E\u4F7F\u7528\uFF0C\u907F\u514D\u6CBB\u7597\u6EA2\u51FA\u3002"
    },
    {
      title: "\u8865\u7ED9\u7BB1\u4E0E\u56DE\u6536\u90FD\u662F\u519B\u8D39",
      body: "\u964D\u843D\u4F1E\u8865\u7ED9\u7BB1\u843D\u5730\u540E\u70B9\u51FB\u62FE\u53D6\uFF0C\u4EF7\u503C $25\u2013$100\uFF0C\u53EF\u5728\u8BBE\u7F6E\u91CC\u5F00\u542F\u81EA\u52A8\u62FE\u53D6\u3002\u56DE\u6536\u6A21\u5F0F\uFF08X\uFF09\u64A4\u4E0B\u5355\u4F4D\u8FD4\u8FD8 50% \u519B\u8D39\uFF0C\u65B9\u4FBF\u53CA\u65F6\u6362\u9635\u3002"
    },
    {
      title: "\u8FD1\u9632\u70AE\u4E0E\u5229\u7EF4\u5766",
      body: "\u6BCF\u8DEF\u8FD1\u9632\u70AE\u53EA\u4F1A\u62E6\u622A\u4E00\u6B21\uFF0C\u89E6\u53D1\u540E\u5373\u5931\u53BB\u4E09\u661F\u8D44\u683C\u3002\u5229\u7EF4\u5766\u5728 66% / 33% \u8840\u91CF\u8FDB\u5165\u65B0\u9636\u6BB5\u5E76\u53EC\u5524\u63F4\u519B\uFF0C\u628A EMP \u4E0E\u7A7A\u88AD\u7559\u5230\u6838\u5FC3\u66B4\u9732\u65F6\u3002"
    },
    {
      title: "\u7535\u5B50\u538B\u5236\uFF0C\u8BA9\u9AD8\u79D1\u6280\u654C\u4EBA\u54D1\u706B",
      body: "\u7535\u5B50\u6218\u8F66\u8986\u76D6\u672C\u8DEF\u4E0E\u76F8\u90BB\u4E24\u8DEF\uFF1A\u51BB\u7ED3\u7206\u7834\u5175\u5F15\u4FE1\uFF0C\u8BA9\u706B\u7BAD\u5175\u4E0E\u9996\u9886\u5BFC\u5F39\u65E0\u6CD5\u9501\u5B9A\uFF0C\u5E76\u5468\u671F\u91CA\u653E\u8109\u51B2\u7729\u6655\uFF1B\u88AB EMP \u762B\u75EA\u65F6\u540C\u65F6\u5931\u53BB\u5E72\u6270\u80FD\u529B\u3002"
    },
    {
      title: "\u653B\u9876\u4E0E\u65E0\u4EBA\u8702\u7FA4\uFF0C\u73B0\u4EE3\u4F5C\u6218\u4F53\u7CFB",
      body: "\u653B\u9876\u5BFC\u5F39\u7EC4\u4E13\u6253\u88C5\u7532\uFF08\u76FE\u536B / \u91CD\u88C5\u5175 / \u7CBE\u82F1 / \u9996\u9886 \xD71.6\uFF09\uFF1B\u65E0\u4EBA\u673A\u8702\u7FA4\u5168\u573A\u9501\u5B9A\u6700\u63A5\u8FD1\u9632\u7EBF\u7684\u4E0D\u540C\u76EE\u6807\uFF1B\u81EA\u884C\u706B\u70AE\u4E09\u8F6E\u9F50\u5C04\u81EA\u52A8\u8986\u76D6\u6700\u5BC6\u654C\u7FA4\u3002"
    }
  ];
  var KEY_ROWS = [
    { key: "1 \u2013 0", label: "\u9009\u62E9\u524D 10 \u5F20\u90E8\u7F72\u5355\u4F4D\u5361\uFF08Z\u2013N \u9009\u7B2C 11\u201315 \u5F20\uFF09" },
    { key: "Z C V B N", label: "\u653B\u9876 / \u65E0\u4EBA\u673A / \u7535\u5B50\u6218 / \u5766\u514B / \u81EA\u884C\u706B\u70AE" },
    { key: "Q W E", label: "\u7A7A\u88AD\uFF08\u518D\u70B9\u843D\u70B9\uFF09 / EMP \u8109\u51B2 / \u6218\u5730\u7EF4\u4FEE" },
    { key: "X", label: "\u56DE\u6536\u6A21\u5F0F \xB7 \u70B9\u51FB\u5DF2\u90E8\u7F72\u5355\u4F4D\u8FD4\u8FD8 50% \u519B\u8D39" },
    { key: "\u9F20\u6807\u5DE6\u952E", label: "\u90E8\u7F72\u5355\u4F4D\u3001\u91CA\u653E\u652F\u63F4\u3001\u62FE\u53D6\u8865\u7ED9\u7BB1" },
    { key: "\u9F20\u6807\u53F3\u952E", label: "\u53D6\u6D88\u7A7A\u88AD / \u56DE\u6536 / \u5DF2\u9009\u4E2D\u7684\u5355\u4F4D" },
    { key: "\u7A7A\u683C", label: "\u6682\u505C / \u7EE7\u7EED\u4F5C\u6218" },
    { key: "Esc", label: "\u53D6\u6D88\u5F53\u524D\u64CD\u4F5C\uFF1B\u65E0\u64CD\u4F5C\u65F6\u6253\u5F00\u6682\u505C\u83DC\u5355" },
    { key: "Enter", label: "\u4F5C\u6218\u5BA4\u5FEB\u901F\u51FA\u51FB\uFF1B\u7ED3\u7B97\u754C\u9762\u89E6\u53D1\u4E3B\u6309\u94AE" }
  ];
  var COMBOS = [
    {
      tags: [
        { t: "\u6DB2\u6C2E\u6B65\u67AA\u624B", c: "#62e4ff" },
        { t: "\u81EA\u884C\u706B\u70AE / \u8FEB\u51FB\u70AE", c: "#ffb23e" }
      ],
      title: "\u51CF\u901F\u805A\u602A \xB7 \u8FDC\u7A0B\u8986\u76D6\u62C9\u6EE1",
      desc: "\u6DB2\u6C2E\u51CF\u901F 50% \u628A\u654C\u7FA4\u538B\u5728\u7206\u70B8\u4E2D\u5FC3\uFF0C\u8FEB\u51FB\u70AE\u4E0E\u81EA\u884C\u706B\u70AE\u7684\u4E09\u8F6E\u9F50\u5C04\u6210\u500D\u653E\u5927\u3002"
    },
    {
      tags: [
        { t: "EMP \u8109\u51B2", c: "#9fe8ff" },
        { t: "\u7535\u5B50\u6218\u8F66", c: "#74a8ff" },
        { t: "\u8F68\u9053\u7535\u78C1\u70AE", c: "#b48cff" }
      ],
      title: "\u8F6F\u786C\u538B\u5236 \xB7 \u8D2F\u7A7F\u6574\u6761\u901A\u9053",
      desc: "EMP \u4E0E\u7535\u5B50\u6218\u8F66\u4EE4\u706B\u7BAD\u5175\u3001\u7206\u7834\u5175\u548C\u9996\u9886\u5BFC\u5F39\u762B\u75EA\uFF0C\u7535\u78C1\u70AE\u84C4\u529B\u540E\u8D2F\u7A7F\u6574\u6761\u901A\u9053\u3002"
    },
    {
      tags: [
        { t: "\u653B\u9876\u5BFC\u5F39\u7EC4", c: "#ffb347" },
        { t: "\u65E0\u4EBA\u673A\u8702\u7FA4", c: "#8ce99a" },
        { t: "\u4E3B\u6218\u5766\u514B", c: "#c5d18a" }
      ],
      title: "\u53CD\u88C5\u7532 \xB7 \u5168\u57DF\u8865\u6F0F",
      desc: "\u653B\u9876\u5BF9\u88C5\u7532 \xD71.6\uFF0C\u65E0\u4EBA\u673A\u540C\u65F6\u70B9\u6740\u4E0D\u540C\u76EE\u6807\uFF0C\u4E3B\u6218\u5766\u514B\u51CF\u4F24 35% \u9876\u5728\u524D\u6392\u3002"
    }
  ];
  function tagPill(ctx, text, x, yTop, color) {
    ctx.save();
    ctx.font = `600 12px ${FONT_BODY}`;
    const tw = ctx.measureText(text).width;
    ctx.restore();
    const w = tw + 20;
    fillRR(ctx, x, yTop, w, 22, 4, rgba(color, 0.13));
    strokeRR(ctx, x, yTop, w, 22, 4, rgba(color, 0.45), 1);
    txt(ctx, text, x + 10, yTop + 15.5, { size: 12, weight: 600, font: FONT_BODY, color });
    return w;
  }
  function drawManualTactics(ctx, app) {
    const lw = 938;
    const gapX = 14;
    const gapY = 12;
    const cw = (lw - gapX) / 2;
    const ch = (MAN_IN.h - 4 * gapY) / 5;
    for (let i = 0; i < TACTIC_TIPS.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = MAN_IN.x + col * (cw + gapX);
      const y = MAN_IN.y + row * (ch + gapY);
      const tip = TACTIC_TIPS[i];
      glassChamfer(ctx, x, y, cw, ch, "#ffb23e", { cut: 12 });
      const ng = ctx.createLinearGradient(x + 16, y + 16, x + 66, y + 42);
      ng.addColorStop(0, "rgba(255,178,62,0.22)");
      ng.addColorStop(1, "rgba(255,178,62,0.04)");
      fillRR(ctx, x + 16, y + 12, 42, 26, 6, ng);
      strokeRR(ctx, x + 16, y + 12, 42, 26, 6, "rgba(255,178,62,0.4)", 1);
      txt(ctx, `${i + 1 < 10 ? "0" : ""}${i + 1}`, x + 37, y + 31, { size: 17, weight: 700, font: FONT_TECH, color: "#ffd479", align: "center" });
      txt(ctx, tip.title, x + 68, y + 33, { size: 21, weight: 400, font: FONT_DISPLAY, color: "#f5f9fc", maxWidth: cw - 84 });
      line(ctx, x + 18, y + 46, x + cw - 18, y + 46, "rgba(150,195,230,0.1)", 1);
      wrapText(ctx, tip.body, x + 20, y + 68, cw - 40, 19, { size: 13.5, weight: 500, font: FONT_BODY, color: "rgba(202,219,236,0.9)" }, 3);
    }
    const rx = 1040;
    const rw = 488;
    glassPanel(ctx, { x: rx, y: MAN_IN.y, w: rw, h: 408 }, { accent: "#62e4ff", cut: 12, fillTop: "rgba(13,22,32,0.96)", fillBot: "rgba(7,12,18,0.97)" });
    sectionTag(ctx, rx + 28, MAN_IN.y + 36, "\u64CD\u4F5C\u6307\u5357", "CONTROLS", "#62e4ff");
    line(ctx, rx + 26, MAN_IN.y + 50, rx + rw - 26, MAN_IN.y + 50, "rgba(150,195,230,0.1)", 1);
    for (let i = 0; i < KEY_ROWS.length; i++) {
      const cy = MAN_IN.y + 82 + i * 38;
      const row = KEY_ROWS[i];
      ctx.save();
      ctx.font = `600 12px ${FONT_BODY}`;
      const kw = Math.max(26, ctx.measureText(row.key).width + 16);
      ctx.restore();
      keyCap(ctx, rx + 28, cy - 11, kw, 22, row.key, false);
      txt(ctx, row.label, rx + 138, cy + 5, { size: 13.5, weight: 500, font: FONT_BODY, color: "rgba(212,226,240,0.9)", baseline: "middle", maxWidth: rx + rw - 24 - (rx + 138) });
    }
    const sy = 536;
    const sh = 304;
    glassPanel(ctx, { x: rx, y: sy, w: rw, h: sh }, { accent: "#ffb23e", cut: 12, fillTop: "rgba(16,22,30,0.96)", fillBot: "rgba(7,11,17,0.97)" });
    sectionTag(ctx, rx + 28, sy + 36, "\u6218\u672F\u8054\u52A8", "SYNERGY", "#ffb23e");
    line(ctx, rx + 26, sy + 50, rx + rw - 26, sy + 50, "rgba(150,195,230,0.1)", 1);
    for (let i = 0; i < COMBOS.length; i++) {
      const top = sy + 62 + i * 78;
      const cb = COMBOS[i];
      let px = rx + 28;
      for (let k = 0; k < cb.tags.length; k++) {
        const pw = tagPill(ctx, cb.tags[k].t, px, top, cb.tags[k].c);
        px += pw;
        if (k < cb.tags.length - 1) {
          txt(ctx, "+", px + 7, top + 16, { size: 14, weight: 700, font: FONT_TECH, color: "rgba(255,197,104,0.85)", align: "center" });
          px += 22;
        }
      }
      txt(ctx, cb.title, rx + 28, top + 43, { size: 15.5, weight: 700, font: FONT_BODY, color: "#f0f6fb" });
      txt(ctx, cb.desc, rx + 28, top + 64, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(180,200,220,0.84)", maxWidth: rw - 56 });
      if (i < COMBOS.length - 1) {
        line(ctx, rx + 28, top + 74, rx + rw - 28, top + 74, "rgba(150,195,230,0.08)", 1);
      }
    }
    txt(ctx, "\u6309 Esc \u8FD4\u56DE \xB7 \u70B9\u51FB\u4E0A\u65B9\u6807\u7B7E\u5207\u6362\u624B\u518C\u7AE0\u8282", W / 2, H - 18, { size: 13, weight: 500, font: FONT_BODY, color: "rgba(150,172,196,0.6)", align: "center" });
  }
  function drawManual(ctx, app) {
    const tab = app.manualTab === 1 ? 1 : app.manualTab === 2 ? 2 : 0;
    const accent = tab === 0 ? "#ffb23e" : tab === 1 ? "#ff7a5c" : "#62e4ff";
    drawManualFrame(ctx, app, accent);
    if (tab === 0) drawManualUnits(ctx, app);
    else if (tab === 1) drawManualEnemies(ctx, app);
    else drawManualTactics(ctx, app);
  }

  // src/render/renderer.ts
  function cellAt(x, y) {
    if (x < GRID_X || x >= GRID_RIGHT || y < GRID_Y || y >= GRID_BOTTOM) return null;
    const col = Math.floor((x - GRID_X) / CELL_W);
    const row = Math.floor((y - GRID_Y) / CELL_H);
    if (row < 0 || row > 4 || col < 0 || col > 8) return null;
    return { row, col };
  }
  function hoverCell(app) {
    if (app.screen !== "game" || app.modal !== "none" || !app.pointer.inside || app.hover) return null;
    return cellAt(app.pointer.x, app.pointer.y);
  }
  function drawTag(ctx, text, cx, cy, color, size = 13) {
    ctx.save();
    ctx.font = `600 ${size}px ${FONT_BODY}`;
    const w = ctx.measureText(text).width + 24;
    fillRR(ctx, cx - w / 2, cy - 12, w, 24, 6, "rgba(5,9,14,0.84)");
    strokeRR(ctx, cx - w / 2, cy - 12, w, 24, 6, rgba(color, 0.55), 1);
    txt(ctx, text, cx, cy + size * 0.36, { size, weight: 600, font: FONT_BODY, color, align: "center" });
    ctx.restore();
  }
  function drawChute(ctx, x, topY, t, pid) {
    const sway = Math.sin(t * 2.4 + pid) * 5;
    const apexY = topY - 76;
    ctx.save();
    ctx.strokeStyle = "rgba(235,240,235,0.62)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x - 20, topY - 2);
    ctx.lineTo(x - 34 + sway, apexY + 34);
    ctx.moveTo(x + 20, topY - 2);
    ctx.lineTo(x + 34 + sway, apexY + 34);
    ctx.stroke();
    const cg = ctx.createLinearGradient(x - 36, apexY, x + 36, apexY + 40);
    cg.addColorStop(0, "#d99f4b");
    cg.addColorStop(0.5, "#f6d79a");
    cg.addColorStop(1, "#c98e42");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(x - 36 + sway, apexY + 36);
    ctx.quadraticCurveTo(x - 30 + sway, apexY - 8, x + sway, apexY - 14);
    ctx.quadraticCurveTo(x + 30 + sway, apexY - 8, x + 36 + sway, apexY + 36);
    ctx.quadraticCurveTo(x + 18 + sway, apexY + 26, x + sway, apexY + 32);
    ctx.quadraticCurveTo(x - 18 + sway, apexY + 26, x - 36 + sway, apexY + 36);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(80,50,20,0.5)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + sway, apexY - 13);
    ctx.lineTo(x + sway, apexY + 32);
    ctx.moveTo(x - 18 + sway, apexY - 6);
    ctx.lineTo(x - 14 + sway, apexY + 28);
    ctx.moveTo(x + 18 + sway, apexY - 6);
    ctx.lineTo(x + 14 + sway, apexY + 28);
    ctx.stroke();
    ctx.restore();
  }
  function crateColor(value) {
    return value >= 100 ? "#ffd76a" : value >= 50 ? "#62e4ff" : "#ffb23e";
  }
  function drawCrateBox(ctx, x, baseY, value, t, near, alpha, pid) {
    const col = crateColor(value);
    const w = 46;
    const h = 36;
    const bx = x - w / 2;
    const by = baseY - h - 4;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (value >= 50) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pulse2 = 0.24 + 0.08 * Math.sin(t * 3 + pid);
      const g = ctx.createRadialGradient(x, by + h / 2, 4, x, by + h / 2, 54);
      g.addColorStop(0, rgba(col, pulse2));
      g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g;
      ctx.fillRect(x - 58, by - 18, 116, h + 36);
      ctx.restore();
    }
    const bg = ctx.createLinearGradient(0, by, 0, by + h);
    bg.addColorStop(0, near ? "#415f37" : "#2c4228");
    bg.addColorStop(1, "#152113");
    fillRR(ctx, bx, by, w, h, 5, bg);
    fillRR(ctx, bx, by, w, 9, 4, rgba(col, 0.86));
    ctx.fillStyle = "rgba(0,0,0,0.24)";
    ctx.fillRect(bx + 9, by + 9, 3, h - 9);
    ctx.fillRect(bx + w - 12, by + 9, 3, h - 9);
    ctx.fillStyle = "rgba(255,255,255,0.42)";
    for (const p of [
      [bx + 5, by + 14],
      [bx + w - 5, by + 14],
      [bx + 5, by + h - 5],
      [bx + w - 5, by + h - 5]
    ]) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 1.4, 0, TAU);
      ctx.fill();
    }
    strokeRR(ctx, bx, by, w, h, 5, rgba(col, 0.95), 1.8);
    ctx.strokeStyle = rgba(col, 0.85);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 8, by);
    ctx.lineTo(x - 8, by - 5);
    ctx.lineTo(x + 8, by - 5);
    ctx.lineTo(x + 8, by);
    ctx.stroke();
    txt(ctx, `+$${value}`, x, by + h - 8, {
      size: 15,
      weight: 700,
      font: FONT_TECH,
      color: "#f7fbf4",
      align: "center"
    });
    if (value >= 100) {
      txt(ctx, "\u2605", bx + 9, by + 21, { size: 11, color: "#fff1c2", align: "center" });
    }
    ctx.restore();
  }
  var Renderer = class {
    constructor() {
      this.fx = new Fx();
      this.hud = new Hud();
      this.engRef = null;
    }
    reset(eng) {
      this.engRef = eng;
      this.fx.setEngine(eng);
    }
    render(ctx, app) {
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.filter = "none";
      if (app.screen === "game" && app.engine) {
        this.renderGame(ctx, app, app.engine);
      } else if (app.screen === "title") {
        drawTitle(ctx, app);
        this.renderNonGameChrome(ctx, app);
      } else if (app.screen === "select") {
        drawSelect(ctx, app);
        this.renderNonGameChrome(ctx, app);
      } else if (app.screen === "manual") {
        drawManual(ctx, app);
        this.renderNonGameChrome(ctx, app);
      } else {
        drawTitle(ctx, app);
        this.renderNonGameChrome(ctx, app);
      }
      ctx.restore();
    }
    renderNonGameChrome(ctx, app) {
      if (app.modal === "settings") {
        this.hud.drawSettings(ctx, app);
      } else if (app.modal === "pause") {
        this.hud.drawPause(ctx, app);
      }
      if (app.toast) drawToast(ctx, app, app.modal === "none" ? 854 : 862);
    }
    renderGame(ctx, app, eng) {
      if (this.engRef !== eng) {
        this.engRef = eng;
        this.fx.setEngine(eng);
      }
      const t = app.t;
      const theme = eng.level.theme;
      drawGameBackground(ctx, theme, t);
      const sh = this.fx.shakeOffset(t);
      ctx.save();
      ctx.translate(sh.x, sh.y);
      this.fx.drawGround(ctx, eng, t);
      this.drawEwFields(ctx, eng, t);
      this.drawCrates(ctx, app, eng, t);
      this.drawGroundOverlays(ctx, app, eng, t);
      this.drawActors(ctx, eng, t);
      this.fx.drawAir(ctx, eng, t);
      this.drawTopOverlays(ctx, app, eng, t);
      ctx.restore();
      drawAtmosphere(ctx, theme, t, true);
      this.drawVignette(ctx);
      this.hud.draw(ctx, app);
      if (app.modal === "pause") this.hud.drawPause(ctx, app);
      else if (app.modal === "settings") this.hud.drawSettings(ctx, app);
      else if (app.modal === "result") this.hud.drawResult(ctx, app);
      if (app.toast) drawToast(ctx, app, app.modal === "none" ? 744 : 862);
      this.fx.drawScreenFx(ctx);
    }
    drawVignette(ctx) {
      ctx.save();
      const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.42, W / 2, H * 0.5, H * 1.02);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.3)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    // ---------------------------------------------------------- EW fields
    drawEwFields(ctx, eng, t) {
      for (const u of eng.units) {
        if (u.dead || u.type !== "ew") continue;
        const reachX = u.x - 24;
        const rows = [
          [u.row, 1],
          [u.row - 1, 0.55],
          [u.row + 1, 0.55]
        ];
        for (const [row, strength] of rows) {
          if (row < 0 || row > 4) continue;
          const cy = centerY(row);
          const fade = (0.52 + 0.18 * Math.sin(t * 2.6 + row * 1.3 + u.uid)) * strength;
          ctx.save();
          const g = ctx.createLinearGradient(GRID_X, 0, Math.max(reachX, GRID_X + 1), 0);
          g.addColorStop(0, "rgba(116,168,255,0)");
          g.addColorStop(0.55, `rgba(116,168,255,${0.045 * fade})`);
          g.addColorStop(1, `rgba(116,168,255,${0.17 * fade})`);
          ctx.fillStyle = g;
          ctx.fillRect(GRID_X, cy - CELL_H / 2 + 5, Math.max(0, reachX - GRID_X), CELL_H - 10);
          const sweep = (t * 0.45 + row * 0.17) % 1;
          ctx.fillStyle = `rgba(170,212,255,${0.14 * fade * (1 - sweep)})`;
          const sw = (reachX - GRID_X) * sweep;
          ctx.fillRect(GRID_X + sw, cy - CELL_H / 2 + 8, 3, CELL_H - 16);
          ctx.strokeStyle = `rgba(140,190,255,${0.6 * fade})`;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([8, 7]);
          ctx.lineDashOffset = t * 22;
          ctx.beginPath();
          ctx.moveTo(reachX, cy - CELL_H / 2 + 9);
          ctx.lineTo(reachX, cy + CELL_H / 2 - 16);
          ctx.stroke();
          ctx.setLineDash([]);
          for (let i = 0; i < 3; i++) {
            const ty = cy - 24 + i * 22 + Math.sin(t * 6 + i * 2 + row) * 4;
            ctx.beginPath();
            ctx.moveTo(reachX - 6, ty);
            ctx.lineTo(reachX + 6, ty + Math.sin(t * 11 + i) * 4);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const c = (t * 0.9 + u.uid * 0.13) % 1;
        const rr2 = 20 + c * 72;
        ctx.strokeStyle = `rgba(116,168,255,${0.34 * (1 - c)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(u.x, u.y + 4, rr2, rr2 * 0.38, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }
    // ------------------------------------------------------------- crates
    drawCrates(ctx, app, eng, t) {
      for (const c of eng.pickups) {
        if (c.dead) continue;
        this.drawOneCrate(ctx, app, c, t);
      }
    }
    drawOneCrate(ctx, app, c, t) {
      const falling = c.falling;
      const k = falling ? clamp2(c.t / CRATE_LAND_TIME, 0, 1) : 1;
      const baseY = falling ? c.y - (1 - easeOutCubic(k)) * 270 : c.y;
      const col = crateColor(c.value);
      const bob = falling ? 0 : Math.sin(t * 2.2 + c.pid * 1.7) * 2.2;
      const topY = baseY + bob - 40;
      const near = !falling && app.screen === "game" && app.modal === "none" && !app.result && app.pointer.inside && Math.hypot(app.pointer.x - c.x, app.pointer.y - (topY + 18)) < 62;
      const blink = !falling && c.age > c.life - 2 ? Math.sin(t * 16 + c.pid) > -0.25 ? 1 : 0.35 : 1;
      ctx.save();
      const shScale = falling ? 0.72 + 0.28 * k : 1;
      ctx.globalAlpha = (falling ? 0.42 : 0.72) * blink;
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.ellipse(c.x, c.y + 2, 25 * shScale, 7 * shScale, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
      if (!falling) {
        ctx.save();
        ctx.globalAlpha *= blink;
        const pr = 31 + Math.sin(t * 3.2 + c.pid) * 3;
        ctx.strokeStyle = rgba(col, 0.38);
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -t * 14;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y + 2, pr, pr * 0.32, 0, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      if (falling) {
        drawChute(ctx, c.x, topY, t, c.pid);
      }
      drawCrateBox(ctx, c.x, topY, c.value, t, near, blink, c.pid);
      if (!falling && blink > 0.5) {
        if (near) {
          drawTag(ctx, "\u70B9\u51FB\u62FE\u53D6", c.x, topY - 18, "#ffe0a0", 12.5);
        } else {
          ctx.save();
          ctx.globalAlpha = 0.75 + 0.2 * Math.sin(t * 4 + c.pid);
          const ay = topY - 14 + Math.sin(t * 3.4 + c.pid) * 3;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(c.x - 6, ay - 5);
          ctx.lineTo(c.x + 6, ay - 5);
          ctx.lineTo(c.x, ay + 2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }
    // ------------------------------------------------------------- overlays (ground)
    drawGroundOverlays(ctx, app, eng, t) {
      if (app.result) return;
      const cell = hoverCell(app);
      const inPlay = app.pointer.inside && app.modal === "none" && !app.result;
      if (app.selectedCell) {
        const rx2 = GRID_X + app.selectedCell.col * CELL_W;
        const ry2 = GRID_Y + app.selectedCell.row * CELL_H;
        ctx.save();
        fillRR(ctx, rx2 + 3, ry2 + 3, CELL_W - 6, CELL_H - 6, 8, "rgba(255,178,62,0.07)");
        cornerBrackets(ctx, rx2 + 4, ry2 + 4, CELL_W - 8, CELL_H - 8, 16, "#ffb23e", 2.4, 0.95);
        ctx.restore();
      }
      if (!cell || !inPlay) return;
      const rx = GRID_X + cell.col * CELL_W;
      const ry = GRID_Y + cell.row * CELL_H;
      const u = eng.unitAt(cell.row, cell.col);
      if (app.selectedUnit) {
        const def = UNIT_DEFS[app.selectedUnit];
        const card = eng.getCard(app.selectedUnit);
        const onCd = !!card && card.cd > 0;
        const ok = !u && eng.funds >= def.cost && !onCd;
        const col = ok ? "#7fe08a" : "#ff6a58";
        const pulse2 = 0.5 + 0.5 * Math.sin(t * 6);
        ctx.save();
        fillRR(ctx, rx + 3, ry + 3, CELL_W - 6, CELL_H - 6, 8, rgba(col, 0.11 + 0.05 * pulse2));
        ctx.setLineDash([7, 5]);
        strokeRR(ctx, rx + 5, ry + 5, CELL_W - 10, CELL_H - 10, 8, rgba(col, 0.8), 2);
        ctx.setLineDash([]);
        cornerBrackets(ctx, rx + 5, ry + 5, CELL_W - 10, CELL_H - 10, 14, col, 2.6, 0.95);
        if (!u) {
          ctx.globalAlpha = 0.38 + 0.1 * pulse2;
          drawUnitIcon(ctx, app.selectedUnit, rx + CELL_W / 2, centerY(cell.row) - 2, 88, t, 1);
        }
        ctx.restore();
        if (!u) {
          const label = onCd ? "\u51B7\u5374\u4E2D" : eng.funds < def.cost ? "\u519B\u8D39\u4E0D\u8DB3" : "\u5DE6\u952E\u90E8\u7F72";
          drawTag(ctx, label, rx + CELL_W / 2, ry + CELL_H - 15, ok ? "#a9f0b2" : "#ffa08f", 12.5);
        } else {
          drawTag(ctx, "\u8BE5\u683C\u5DF2\u5360\u7528", rx + CELL_W / 2, ry + CELL_H - 15, "#ffa08f", 12.5);
        }
        return;
      }
      if (app.shovelMode) {
        ctx.save();
        if (u) {
          const pulse2 = 0.5 + 0.5 * Math.sin(t * 6);
          fillRR(ctx, rx + 3, ry + 3, CELL_W - 6, CELL_H - 6, 8, rgba("#ff6a58", 0.14 + 0.06 * pulse2));
          cornerBrackets(ctx, rx + 5, ry + 5, CELL_W - 10, CELL_H - 10, 15, "#ff6a58", 2.6, 0.95);
          ctx.restore();
          const refund = Math.round(UNIT_DEFS[u.type].cost * 0.5);
          drawTag(ctx, `\u70B9\u51FB\u56DE\u6536 +$${refund}`, rx + CELL_W / 2, ry + CELL_H - 15, "#ffb6a6", 12.5);
        } else {
          ctx.setLineDash([5, 6]);
          strokeRR(ctx, rx + 6, ry + 6, CELL_W - 12, CELL_H - 12, 8, "rgba(255,106,88,0.22)", 1.5);
          ctx.setLineDash([]);
          ctx.restore();
        }
        return;
      }
      if (app.targetingSupport === "airstrike") return;
      ctx.save();
      if (u) {
        strokeRR(ctx, rx + 4, ry + 4, CELL_W - 8, CELL_H - 8, 8, "rgba(255,225,180,0.34)", 1.5);
      } else {
        fillRR(ctx, rx + 5, ry + 5, CELL_W - 10, CELL_H - 10, 7, "rgba(255,255,255,0.035)");
        ctx.setLineDash([5, 7]);
        strokeRR(ctx, rx + 5, ry + 5, CELL_W - 10, CELL_H - 10, 7, "rgba(255,255,255,0.13)", 1.2);
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    // ------------------------------------------------------------- actors
    drawActors(ctx, eng, t) {
      const items = [];
      for (const u of eng.units) {
        if (u.dead) continue;
        items.push({ y: u.y, kind: 0, u });
      }
      for (const e of eng.enemies) {
        if (e.dead) continue;
        const extra = e.type === "boss" ? 30 : 0;
        items.push({ y: centerY(e.row) + extra, kind: 1, e });
      }
      items.sort((a, b) => a.y - b.y);
      for (const it of items) {
        if (it.kind === 0 && it.u) drawUnit(ctx, it.u, eng, t);
        else if (it.e) drawEnemy(ctx, it.e, eng, t);
      }
    }
    // ------------------------------------------------------------- overlays (top)
    drawTopOverlays(ctx, app, eng, t) {
      if (app.result) return;
      const p = app.pointer;
      if (!p.inside || app.modal !== "none" || !app.targetingSupport || app.targetingSupport !== "airstrike") return;
      const tx = clamp2(p.x, GRID_X + 56, GRID_RIGHT - 34);
      const ty = clamp2(p.y, GRID_Y + 46, GRID_BOTTOM - 26);
      const pulse2 = 0.5 + 0.5 * Math.sin(t * 5);
      ctx.save();
      ctx.strokeStyle = rgba("#ffb23e", 0.72);
      ctx.lineWidth = 2;
      ctx.setLineDash([11, 8]);
      ctx.lineDashOffset = -t * 34;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 112, 96, 0, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = rgba("#ffb23e", 0.07 + 0.03 * pulse2);
      ctx.beginPath();
      ctx.ellipse(tx, ty, 112, 96, 0, 0, TAU);
      ctx.fill();
      cornerBrackets(ctx, tx - 56, ty - 46, 112, 92, 18, "#ffd27a", 3, 0.95);
      ctx.strokeStyle = rgba("#ffe1a6", 0.9);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(tx, ty, 21 + pulse2 * 3, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(tx - 38, ty);
      ctx.lineTo(tx - 11, ty);
      ctx.moveTo(tx + 11, ty);
      ctx.lineTo(tx + 38, ty);
      ctx.moveTo(tx, ty - 32);
      ctx.lineTo(tx, ty - 11);
      ctx.moveTo(tx, ty + 11);
      ctx.lineTo(tx, ty + 32);
      ctx.stroke();
      ctx.strokeStyle = rgba("#ffb23e", 0.28);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 9]);
      ctx.beginPath();
      ctx.moveTo(GRID_X, ty);
      ctx.lineTo(GRID_RIGHT, ty);
      ctx.moveTo(tx, GRID_Y);
      ctx.lineTo(tx, GRID_BOTTOM);
      ctx.stroke();
      ctx.setLineDash([]);
      txt(ctx, "AIRSTRIKE", tx + 64, ty + 60, {
        size: 12,
        weight: 700,
        font: FONT_TECH,
        color: rgba("#ffd27a", 0.9),
        letterSpacing: 2
      });
      ctx.restore();
      drawTag(ctx, "\u7A7A\u88AD\u843D\u70B9 \xB7 \u5DE6\u952E\u786E\u8BA4", tx, Math.max(GRID_Y + 18, ty - 70), "#ffd27a", 13);
    }
  };

  // src/audio/audio.ts
  function seq(s2) {
    return s2.split(" ").map((x) => x === "." ? null : Number(x));
  }
  function bits(s2) {
    return s2.split(" ").map((x) => Number(x));
  }
  var TRACKS = {
    title: {
      bpm: 78,
      root: 45,
      scale: [0, 2, 3, 5, 7, 8, 10],
      prog: [0, -4, 3, -2],
      bassPat: seq("0 . . . . . . . 0 . . . . . 7 ."),
      leadPat: seq("12 . . . 7 . . . 12 . . . 15 . 12 ."),
      arpPat: seq("0 2 4 2 5 4 2 0 0 2 4 7 5 4 2 0"),
      kick: bits("1 0 0 0 0 0 0 0 1 0 0 0 0 0 0 0"),
      snare: bits("0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"),
      hat: bits("0 0 1 0 0 0 1 0 0 0 1 0 0 0 1 0"),
      bassType: "triangle",
      bassCut: 420,
      bassGain: 0.16,
      leadType: "triangle",
      leadCut: 1600,
      leadGain: 0.055,
      arpType: "sine",
      arpGain: 0.045,
      pad: 1,
      padCut: 720,
      padGain: 0.05,
      drums: 0.55
    },
    dusk: {
      bpm: 108,
      root: 50,
      scale: [0, 2, 3, 5, 7, 8, 10],
      prog: [0, 0, 5, 3],
      bassPat: seq("0 . 0 . 0 . 0 0 0 . 0 . 0 0 . 12"),
      leadPat: seq("12 . 10 12 . 7 5 7 12 . 10 12 15 14 12 10"),
      arpPat: null,
      kick: bits("1 0 0 0 0 0 1 0 1 0 0 0 0 0 1 0"),
      snare: bits("0 0 0 0 1 0 0 0 0 0 0 0 1 0 0 0"),
      hat: bits("0 0 1 0 0 0 1 0 0 0 1 0 0 0 1 0"),
      bassType: "sawtooth",
      bassCut: 460,
      bassGain: 0.13,
      leadType: "sawtooth",
      leadCut: 2e3,
      leadGain: 0.05,
      arpType: "triangle",
      arpGain: 0.035,
      pad: 1,
      padCut: 760,
      padGain: 0.038,
      drums: 0.9
    },
    neon: {
      bpm: 122,
      root: 54,
      scale: [0, 2, 3, 5, 7, 8, 10],
      prog: [0, 4, -2, 3],
      bassPat: seq("0 0 12 0 0 0 12 0 0 0 12 0 0 12 0 12"),
      leadPat: seq("12 . . . 15 . 14 . 19 . . 17 . . 14 ."),
      arpPat: seq("0 2 4 7 4 2 0 2 0 2 4 7 9 7 4 2"),
      kick: bits("1 0 0 0 1 0 0 0 1 0 0 0 1 0 0 0"),
      snare: bits("0 0 0 0 1 0 0 0 0 0 0 0 1 0 0 0"),
      hat: bits("0 0 1 0 0 0 1 0 0 0 1 0 0 0 1 1"),
      bassType: "sawtooth",
      bassCut: 520,
      bassGain: 0.12,
      leadType: "square",
      leadCut: 2100,
      leadGain: 0.04,
      arpType: "square",
      arpGain: 0.03,
      pad: 1,
      padCut: 820,
      padGain: 0.032,
      drums: 1
    },
    snow: {
      bpm: 98,
      root: 52,
      scale: [0, 2, 3, 5, 7, 8, 10],
      prog: [0, 5, 3, -2],
      bassPat: seq("0 . . . . . . . 0 . . . . . 7 ."),
      leadPat: seq("12 . . 19 . . 17 . 15 . . 12 . . 14 ."),
      arpPat: seq("0 . 4 . 7 . 12 . 0 . 4 . 11 . 7 ."),
      kick: bits("1 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0"),
      snare: bits("0 0 0 0 0 0 0 0 1 0 0 0 0 0 0 0"),
      hat: bits("0 0 1 0 0 0 1 0 0 0 1 0 0 0 1 0"),
      bassType: "sine",
      bassCut: 320,
      bassGain: 0.18,
      leadType: "triangle",
      leadCut: 2400,
      leadGain: 0.055,
      arpType: "sine",
      arpGain: 0.05,
      pad: 1,
      padCut: 900,
      padGain: 0.055,
      drums: 0.7
    },
    inferno: {
      bpm: 128,
      root: 48,
      scale: [0, 1, 3, 5, 7, 8, 10],
      prog: [0, 1, -2, 0],
      bassPat: seq("0 0 0 0 0 0 12 0 0 0 0 0 0 12 0 10"),
      leadPat: seq("12 13 12 . 15 12 13 . 12 . 18 17 15 13 12 13"),
      arpPat: null,
      kick: bits("1 0 1 0 0 0 1 0 1 0 1 0 0 0 1 0"),
      snare: bits("0 0 0 0 1 0 0 0 0 0 0 0 1 0 0 0"),
      hat: bits("1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 1"),
      bassType: "sawtooth",
      bassCut: 560,
      bassGain: 0.12,
      leadType: "sawtooth",
      leadCut: 2300,
      leadGain: 0.045,
      arpType: "sawtooth",
      arpGain: 0.03,
      pad: 1,
      padCut: 700,
      padGain: 0.036,
      drums: 1.05
    },
    endless: {
      bpm: 134,
      root: 45,
      scale: [0, 2, 3, 5, 7, 8, 10],
      prog: [0, -2, 3, -4],
      bassPat: seq("0 0 12 0 0 0 12 0 0 0 12 0 0 12 0 12"),
      leadPat: seq("12 . 15 12 . 19 17 15 12 . 15 12 22 19 17 15"),
      arpPat: seq("0 2 4 2 5 4 2 4 0 2 4 2 7 5 4 2"),
      kick: bits("1 0 0 0 1 0 0 0 1 0 0 0 1 0 0 1"),
      snare: bits("0 0 0 0 1 0 0 0 0 0 0 0 1 0 0 0"),
      hat: bits("0 1 1 0 0 1 1 0 0 1 1 0 0 1 1 1"),
      bassType: "sawtooth",
      bassCut: 540,
      bassGain: 0.11,
      leadType: "square",
      leadCut: 2200,
      leadGain: 0.04,
      arpType: "square",
      arpGain: 0.028,
      pad: 1,
      padCut: 820,
      padGain: 0.03,
      drums: 1.05
    }
  };
  function mtof(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }
  var GameAudio = class {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.sfxBus = null;
      this.musicBus = null;
      this.noiseBuf = null;
      this.musicOn = true;
      this.sfxOn = true;
      this.musicVol = 0.62;
      this.sfxVol = 0.8;
      this.wantedTrack = null;
      this.currentTrack = null;
      this.timer = null;
      this.step = 0;
      this.nextStep = 0;
      this.lastPlay = /* @__PURE__ */ new Map();
      this.unlocked = false;
    }
    setSettings(s2) {
      this.musicOn = s2.music;
      this.sfxOn = s2.sfx;
      this.musicVol = s2.musicVol;
      this.sfxVol = s2.sfxVol;
      if (this.ctx && this.musicBus) {
        this.musicBus.gain.setTargetAtTime(this.musicOn ? 0.5 : 0, this.ctx.currentTime, 0.05);
      }
      if (this.ctx && this.sfxBus) {
        this.sfxBus.gain.setTargetAtTime(this.sfxOn ? this.sfxVol * 0.92 : 0, this.ctx.currentTime, 0.03);
      }
    }
    /** Must be called from a user gesture at least once. Safe to call repeatedly. */
    unlock() {
      try {
        if (!this.ctx) this.init();
        if (!this.ctx) return;
        this.unlocked = true;
        if (this.ctx.state === "suspended") {
          void this.ctx.resume().then(() => this.onRunning());
        } else {
          this.onRunning();
        }
      } catch {
      }
    }
    onRunning() {
      if (!this.ctx || this.ctx.state !== "running") return;
      if (this.musicBus) this.musicBus.gain.setTargetAtTime(this.musicOn ? 0.5 : 0, this.ctx.currentTime, 0.08);
      if (this.wantedTrack && this.wantedTrack !== this.currentTrack) this.startTrack(this.wantedTrack);
      else if (!this.timer) this.startScheduler();
    }
    init() {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
      this.master = master;
      const sfxBus = ctx.createGain();
      sfxBus.gain.value = this.sfxOn ? this.sfxVol * 0.92 : 0;
      sfxBus.connect(master);
      this.sfxBus = sfxBus;
      const len = Math.floor(ctx.sampleRate * 1.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    }
    setTrack(track) {
      this.wantedTrack = track;
      if (!this.ctx) return;
      if (track === null) {
        this.stopTrack();
        return;
      }
      if (this.currentTrack === track && this.timer !== null) return;
      this.startTrack(track);
    }
    stopTrack() {
      if (this.timer !== null) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      this.currentTrack = null;
      if (this.musicBus && this.ctx) {
        const bus = this.musicBus;
        bus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        window.setTimeout(() => {
          try {
            bus.disconnect();
          } catch {
          }
        }, 600);
        this.musicBus = null;
      }
    }
    startTrack(track) {
      if (!this.ctx || !this.master) return;
      if (this.timer !== null) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      if (this.musicBus) {
        const old = this.musicBus;
        old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
        window.setTimeout(() => {
          try {
            old.disconnect();
          } catch {
          }
        }, 500);
      }
      const bus = this.ctx.createGain();
      bus.gain.value = 0;
      bus.connect(this.master);
      this.musicBus = bus;
      this.currentTrack = track;
      this.step = 0;
      this.nextStep = this.ctx.currentTime + 0.12;
      this.startScheduler();
    }
    startScheduler() {
      if (this.timer !== null || !this.ctx) return;
      this.timer = window.setInterval(() => this.schedule(), 55);
      this.schedule();
    }
    schedule() {
      const ctx = this.ctx;
      if (!ctx || !this.currentTrack || ctx.state !== "running") return;
      const def = TRACKS[this.currentTrack];
      const stepSec = 60 / def.bpm / 4;
      if (this.nextStep < ctx.currentTime - 0.15) {
        this.nextStep = ctx.currentTime + 0.06;
      }
      let guard = 0;
      while (this.nextStep < ctx.currentTime + 0.2 && guard < 24) {
        guard++;
        if (this.musicOn) this.scheduleStep(def, this.step, this.nextStep, stepSec);
        this.step++;
        this.nextStep += stepSec;
      }
    }
    scheduleStep(def, step, t, stepSec) {
      const bus = this.musicBus;
      const ctx = this.ctx;
      if (!bus || !ctx) return;
      const s2 = step % 16;
      const bar = Math.floor(step / 16);
      const prog = def.prog[bar % def.prog.length];
      const barLen = stepSec * 16;
      const dv = def.drums;
      if (def.kick[s2] > 0) this.kick(bus, t, 0.34 * dv);
      if (def.snare[s2] > 0) this.snareDrum(bus, t, 0.2 * dv);
      if (def.hat[s2] > 0) this.hatDrum(bus, t, 0.07 * dv);
      const b = def.bassPat[s2];
      if (b !== null) {
        const note = 12 + def.root + prog + b;
        this.mTone(bus, t, mtof(note), stepSec * 1.7, def.bassType, def.bassGain, {
          cut: def.bassCut,
          attack: 8e-3
        });
      }
      if (s2 === 0 && def.pad > 0) {
        const chord = [0, 2, 4].map((i) => def.root + prog + def.scale[i] + 12);
        chord.push(def.root + prog + def.scale[2] + 24);
        for (const m of chord) {
          this.padTone(bus, t, mtof(m), barLen * 0.96, def.padCut, def.padGain * def.pad, "sawtooth");
        }
      }
      const l = def.leadPat[s2];
      if (l !== null) {
        const note = 12 + def.root + l + (l >= 12 ? 0 : prog);
        this.mTone(bus, t, mtof(note), stepSec * 2.1, def.leadType, def.leadGain, {
          cut: def.leadCut,
          attack: 0.01
        });
      }
      if (def.arpPat) {
        const a = def.arpPat[s2];
        if (a !== null) {
          const deg = def.scale[(a + bar % 2 * 1) % def.scale.length] + 12 * Math.floor(a / 7);
          const note = 12 + def.root + prog + deg;
          this.mTone(bus, t, mtof(note), stepSec * 1.2, def.arpType, def.arpGain, {
            cut: 2600,
            attack: 6e-3
          });
        }
      }
    }
    // ------------------------------------------------------------- primitives
    tone(dest, t, freq, dur, type, gain, toneOpts) {
      const ctx = this.ctx;
      if (!ctx) return;
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(Math.max(20, freq), t);
      if (toneOpts) {
        if (toneOpts.to !== void 0) o.frequency.exponentialRampToValueAtTime(Math.max(20, toneOpts.to), t + dur);
        if (toneOpts.cutTo !== void 0) o.frequency.exponentialRampToValueAtTime(Math.max(20, toneOpts.cutTo), t + dur);
      }
      const g = ctx.createGain();
      const atk = Math.max(3e-3, toneOpts?.attack ?? 6e-3);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(Math.max(3e-4, gain), t + atk);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      let node = o;
      if (toneOpts?.cut !== void 0) {
        const f = ctx.createBiquadFilter();
        f.type = toneOpts.lp ?? "lowpass";
        f.frequency.setValueAtTime(toneOpts.cut, t);
        if (toneOpts.cutTo !== void 0) f.frequency.exponentialRampToValueAtTime(Math.max(30, toneOpts.cutTo), t + dur);
        f.Q.value = toneOpts.q ?? 0.8;
        o.connect(f);
        node = f;
      }
      node.connect(g);
      g.connect(dest);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    noise(dest, t, dur, gain, type, freq, opts = {}) {
      const ctx = this.ctx;
      if (!ctx || !this.noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.setValueAtTime(Math.max(30, freq), t);
      if (opts.to !== void 0) f.frequency.exponentialRampToValueAtTime(Math.max(30, opts.to), t + dur);
      f.Q.value = opts.q ?? 0.9;
      const g = ctx.createGain();
      const atk = Math.max(2e-3, opts.attack ?? 5e-3);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(Math.max(3e-4, gain), t + atk);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      src.connect(f);
      f.connect(g);
      g.connect(dest);
      src.start(t, Math.random() * 0.4);
      src.stop(t + dur + 0.05);
    }
    // ------------------------------------------------------------ music voices
    mTone(dest, t, freq, dur, type, gain, o) {
      this.tone(dest, t, freq, dur, type, gain, o);
    }
    padTone(dest, t, freq, dur, cut, gain, type) {
      const ctx = this.ctx;
      if (!ctx) return;
      const g = ctx.createGain();
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.35);
      g.gain.setValueAtTime(gain, t + Math.max(0.4, dur - 0.2));
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur + 0.55);
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(cut, t);
      f.Q.value = 0.6;
      f.connect(g);
      g.connect(dest);
      for (const det of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        o.detune.value = det;
        o.connect(f);
        o.start(t);
        o.stop(t + dur + 0.6);
      }
    }
    kick(dest, t, gain) {
      this.tone(dest, t, 150, 0.2, "sine", gain, { to: 42, attack: 4e-3 });
    }
    snareDrum(dest, t, gain) {
      this.noise(dest, t, 0.16, gain, "bandpass", 1900, { q: 0.7 });
      this.tone(dest, t, 200, 0.09, "triangle", gain * 0.5, { to: 120 });
    }
    hatDrum(dest, t, gain) {
      this.noise(dest, t, 0.045, gain, "highpass", 7800);
    }
    // -------------------------------------------------------------------- sfx
    play(name, vol = 1) {
      if (!this.sfxOn) return;
      const ctx = this.ctx;
      const bus = this.sfxBus;
      if (!ctx || !bus || ctx.state !== "running" || !this.unlocked) return;
      const now = ctx.currentTime;
      const minGap = {
        shot: 0.055,
        mg: 0.05,
        cryo: 0.07,
        flame: 0.15,
        melee: 0.08,
        enemyDie: 0.06,
        explosion: 0.07,
        pickup: 0.04,
        deploy: 0.05,
        click: 0.03,
        wave: 0.2,
        tankFire: 0.08,
        artilleryFire: 0.08,
        atgmLaunch: 0.06,
        droneLaunch: 0.05,
        ewPulse: 0.12
      };
      const gap = minGap[name] ?? 0.02;
      const last = this.lastPlay.get(name) ?? -10;
      if (now - last < gap) return;
      this.lastPlay.set(name, now);
      const t = now + 8e-3;
      const v = Math.max(0.05, Math.min(1.5, vol));
      try {
        this.sfx(name, bus, t, v);
      } catch {
      }
    }
    sfx(name, bus, t, v) {
      switch (name) {
        case "click":
          this.tone(bus, t, 720, 0.055, "square", 0.06 * v, { to: 980, cut: 2400 });
          break;
        case "select":
          this.tone(bus, t, 520, 0.07, "triangle", 0.1 * v, { to: 820 });
          break;
        case "error":
          this.tone(bus, t, 240, 0.11, "square", 0.07 * v, { to: 170, cut: 900 });
          this.tone(bus, t + 0.1, 180, 0.13, "square", 0.06 * v, { to: 120, cut: 800 });
          break;
        case "deploy":
          this.noise(bus, t, 0.13, 0.2 * v, "lowpass", 360, { to: 140 });
          this.tone(bus, t, 170, 0.13, "sine", 0.22 * v, { to: 70 });
          this.tone(bus, t + 0.03, 640, 0.05, "square", 0.035 * v, { cut: 1800 });
          break;
        case "salvage":
          this.tone(bus, t, 880, 0.08, "triangle", 0.07 * v, { cut: 2400 });
          this.tone(bus, t + 0.06, 1320, 0.11, "triangle", 0.06 * v, { cut: 2800 });
          this.noise(bus, t, 0.06, 0.08 * v, "bandpass", 1400);
          break;
        case "pickup":
          this.tone(bus, t, 1046, 0.07, "triangle", 0.075 * v, { cut: 3200 });
          this.tone(bus, t + 0.055, 1568, 0.12, "triangle", 0.06 * v, { cut: 3600 });
          break;
        case "crateLand":
          this.tone(bus, t, 150, 0.14, "sine", 0.2 * v, { to: 62 });
          this.noise(bus, t, 0.1, 0.1 * v, "lowpass", 420);
          break;
        case "shot":
          this.noise(bus, t, 0.055, 0.11 * v, "bandpass", 1700, { q: 0.8 });
          this.tone(bus, t, 760, 0.045, "square", 0.035 * v, { to: 240, cut: 2200 });
          break;
        case "mg":
          this.noise(bus, t, 0.04, 0.085 * v, "bandpass", 2200, { q: 0.9 });
          this.tone(bus, t, 620, 0.035, "square", 0.03 * v, { to: 260, cut: 2400 });
          break;
        case "cryo":
          this.noise(bus, t, 0.09, 0.07 * v, "highpass", 3200, { to: 5200 });
          this.tone(bus, t, 1700, 0.07, "sine", 0.03 * v, { to: 2500 });
          break;
        case "flame":
          this.noise(bus, t, 0.2, 0.055 * v, "lowpass", 760, { to: 380, q: 0.6 });
          break;
        case "arm":
          this.tone(bus, t, 1200, 0.04, "square", 0.04 * v, { cut: 2600 });
          this.tone(bus, t + 0.05, 1600, 0.05, "square", 0.035 * v, { cut: 2600 });
          break;
        case "mortarFire":
          this.tone(bus, t, 130, 0.26, "sine", 0.36 * v, { to: 46 });
          this.noise(bus, t, 0.2, 0.2 * v, "lowpass", 480, { to: 140 });
          break;
        case "tankFire":
          this.tone(bus, t, 95, 0.34, "sine", 0.46 * v, { to: 36 });
          this.tone(bus, t, 62, 0.26, "sawtooth", 0.14 * v, { to: 32, cut: 520 });
          this.noise(bus, t, 0.24, 0.26 * v, "lowpass", 1100, { to: 140 });
          this.noise(bus, t, 0.07, 0.16 * v, "highpass", 1900);
          break;
        case "artilleryFire":
          this.tone(bus, t, 108, 0.46, "sine", 0.5 * v, { to: 30 });
          this.noise(bus, t, 0.36, 0.28 * v, "lowpass", 720, { to: 100 });
          this.tone(bus, t + 0.06, 260, 0.05, "square", 0.05 * v, { to: 120, cut: 1400 });
          break;
        case "atgmLaunch":
          this.noise(bus, t, 0.36, 0.16 * v, "bandpass", 520, { to: 2500, q: 0.6, attack: 0.08 });
          this.tone(bus, t, 210, 0.3, "sawtooth", 0.06 * v, { to: 660, cut: 1500 });
          break;
        case "droneLaunch":
          this.tone(bus, t, 840, 0.1, "square", 0.035 * v, { to: 1320, cut: 2600 });
          this.tone(bus, t + 0.08, 1180, 0.09, "triangle", 0.05 * v, { to: 920, cut: 2800 });
          this.noise(bus, t, 0.14, 0.05 * v, "highpass", 2400);
          break;
        case "ewPulse":
          this.tone(bus, t, 1650, 0.36, "sawtooth", 0.11 * v, { to: 170, cut: 2600, cutTo: 420 });
          this.tone(bus, t + 0.04, 78, 0.32, "sine", 0.26 * v, { to: 46 });
          this.noise(bus, t, 0.24, 0.09 * v, "bandpass", 1900, { to: 520, q: 0.5 });
          break;
        case "snipe":
          this.noise(bus, t, 0.09, 0.22 * v, "highpass", 2300);
          this.tone(bus, t, 1500, 0.1, "sawtooth", 0.07 * v, { to: 180, cut: 3200 });
          break;
        case "railCharge":
          this.tone(bus, t, 180, 0.5, "sawtooth", 0.07 * v, { to: 1500, cut: 900, cutTo: 3200, attack: 0.2 });
          break;
        case "railFire":
          this.tone(bus, t, 1700, 0.38, "sine", 0.3 * v, { to: 70 });
          this.tone(bus, t, 90, 0.42, "sawtooth", 0.24 * v, { to: 38, cut: 700 });
          this.noise(bus, t, 0.2, 0.2 * v, "highpass", 2800);
          this.noise(bus, t + 0.02, 0.4, 0.2 * v, "lowpass", 900, { to: 140 });
          break;
        case "explosion":
          this.noise(bus, t, 0.42, 0.4 * v, "lowpass", 1e3, { to: 140 });
          this.tone(bus, t, 120, 0.38, "sine", 0.42 * v, { to: 38 });
          break;
        case "explosionBig":
          this.noise(bus, t, 0.7, 0.5 * v, "lowpass", 1300, { to: 110 });
          this.tone(bus, t, 110, 0.62, "sine", 0.55 * v, { to: 32 });
          this.tone(bus, t, 70, 0.5, "sawtooth", 0.16 * v, { to: 28, cut: 400 });
          break;
        case "melee":
          this.noise(bus, t, 0.05, 0.07 * v, "bandpass", 900);
          this.tone(bus, t, 220, 0.05, "square", 0.035 * v, { to: 110, cut: 900 });
          break;
        case "rocketFire":
          this.noise(bus, t, 0.4, 0.14 * v, "bandpass", 1e3, { to: 380, q: 0.5, attack: 0.03 });
          this.tone(bus, t, 300, 0.35, "sawtooth", 0.05 * v, { to: 700, cut: 1200 });
          break;
        case "airstrikeCall":
          this.tone(bus, t, 880, 0.11, "square", 0.06 * v, { cut: 2400 });
          this.tone(bus, t + 0.13, 660, 0.16, "square", 0.06 * v, { cut: 2200 });
          this.noise(bus, t + 0.15, 0.9, 0.12 * v, "bandpass", 500, { to: 1800, q: 0.4, attack: 0.3 });
          break;
        case "airstrikeBomb":
          this.noise(bus, t, 0.8, 0.5 * v, "lowpass", 1400, { to: 100 });
          this.tone(bus, t, 100, 0.7, "sine", 0.55 * v, { to: 30 });
          break;
        case "cram":
          for (let i = 0; i < 20; i++) {
            const tt = t + i * 0.055;
            this.tone(bus, tt, 150, 0.034, "square", 0.05 * v, { to: 90, cut: 1100 });
            this.noise(bus, tt, 0.034, 0.075 * v, "bandpass", 2400, { q: 0.7 });
          }
          this.tone(bus, t, 420, 0.14, "square", 0.07 * v, { cut: 1800 });
          break;
        case "bossSpawn":
          this.tone(bus, t, 110, 0.9, "sawtooth", 0.22 * v, { to: 62, cut: 520, attack: 0.08 });
          this.tone(bus, t + 0.35, 82, 0.8, "square", 0.12 * v, { to: 55, cut: 420, attack: 0.06 });
          this.noise(bus, t, 0.9, 0.14 * v, "lowpass", 260, { attack: 0.2 });
          break;
        case "bossPhase":
          this.tone(bus, t, 140, 0.5, "sawtooth", 0.22 * v, { to: 70, cut: 700 });
          this.tone(bus, t + 0.18, 105, 0.6, "square", 0.14 * v, { to: 52, cut: 520 });
          this.noise(bus, t, 0.55, 0.26 * v, "lowpass", 900, { to: 120 });
          this.tone(bus, t, 90, 0.5, "sine", 0.34 * v, { to: 34 });
          break;
        case "bossDeath":
          for (let i = 0; i < 5; i++) {
            const tt = t + i * 0.2;
            this.noise(bus, tt, 0.6, 0.36 * v, "lowpass", 1200, { to: 110 });
            this.tone(bus, tt, 110 * (1 - i * 0.08), 0.5, "sine", 0.4 * v, { to: 32 });
          }
          this.tone(bus, t + 1, 70, 1.3, "sawtooth", 0.24 * v, { to: 26, cut: 380 });
          this.noise(bus, t + 1, 1.5, 0.42 * v, "lowpass", 1200, { to: 80 });
          break;
        case "enemyDie":
          this.noise(bus, t, 0.09, 0.09 * v, "bandpass", 1100);
          this.tone(bus, t, 260, 0.09, "square", 0.04 * v, { to: 120, cut: 1100 });
          break;
        case "unitDie":
          this.tone(bus, t, 230, 0.22, "square", 0.1 * v, { to: 90, cut: 800 });
          this.noise(bus, t, 0.22, 0.16 * v, "lowpass", 700, { to: 150 });
          break;
        case "emp":
          this.tone(bus, t, 1500, 0.5, "sawtooth", 0.14 * v, { to: 90, cut: 2400, cutTo: 300 });
          this.tone(bus, t + 0.08, 62, 0.85, "sine", 0.3 * v, { to: 44 });
          this.noise(bus, t, 0.3, 0.14 * v, "highpass", 2400);
          this.noise(bus, t + 0.1, 0.6, 0.1 * v, "bandpass", 800, { q: 0.4 });
          break;
        case "repair":
          [523, 659, 784, 1046].forEach((f, i) => {
            this.tone(bus, t + i * 0.075, f, 0.16, "triangle", 0.075 * v, { cut: 3200 });
          });
          break;
        case "wave":
          this.tone(bus, t, 392, 0.16, "square", 0.045 * v, { cut: 1600 });
          this.tone(bus, t + 0.17, 523, 0.22, "square", 0.045 * v, { cut: 1800 });
          break;
        case "waveFlag":
          for (let i = 0; i < 2; i++) {
            this.tone(bus, t + i * 0.42, 330, 0.34, "sawtooth", 0.09 * v, { cut: 1100, attack: 0.04 });
            this.tone(bus, t + i * 0.42 + 0.2, 440, 0.2, "sawtooth", 0.07 * v, { cut: 1300 });
          }
          break;
        case "victory": {
          const notes = [523, 659, 784, 1046, 784, 1046, 1318, 1568];
          notes.forEach((f, i) => {
            const dur = i === notes.length - 1 ? 0.9 : 0.22;
            this.tone(bus, t + i * 0.16, f, dur, "triangle", 0.11 * v, { cut: 3400 });
            this.tone(bus, t + i * 0.16, f / 2, dur, "sawtooth", 0.045 * v, { cut: 1200 });
          });
          break;
        }
        case "defeat": {
          const notes = [392, 330, 262, 196];
          notes.forEach((f, i) => {
            const dur = i === notes.length - 1 ? 1.1 : 0.42;
            this.tone(bus, t + i * 0.36, f, dur, "sawtooth", 0.1 * v, { cut: 700, to: f * 0.82 });
            this.tone(bus, t + i * 0.36, f / 2, dur, "sine", 0.16 * v);
          });
          this.noise(bus, t, 1.4, 0.1 * v, "lowpass", 300, { attack: 0.4 });
          break;
        }
      }
    }
  };
  var audio = new GameAudio();

  // src/app.ts
  var RESULT_NEXT = "\u4E0B\u4E00\u5173";
  var RESULT_RETRY = "\u518D\u6218\u4E00\u6B21";
  var RESULT_BACK = "\u8FD4\u56DE\u4F5C\u6218\u5BA4";
  var RESULT_MANUAL = "\u6218\u5730\u624B\u518C";
  var WORLD_TOP = 70;
  var WORLD_BOTTOM = 760;
  var App = class {
    constructor(canvas, storage) {
      this.t = 0;
      this.screen = "title";
      this.modal = "none";
      this.manualTab = 0;
      this.manualReturn = "title";
      this.selectedLevel = "level1";
      this.engine = null;
      this.hover = null;
      this.pressed = null;
      this.selectedUnit = null;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.pointer = { x: -1, y: -1, inside: false };
      this.selectedCell = null;
      this.selectedInfo = null;
      this.banner = null;
      this.toast = null;
      this.hint = null;
      this.result = null;
      this.fxHooks = {};
      this.acc = 0;
      this.endTimer = 0;
      this.settingsReturn = "none";
      this.downHit = null;
      this.downKey = "";
      this.draggingSlider = null;
      this.cursor = "";
      this.canvasEl = null;
      this.storage = storage;
      this.save = loadSave(storage);
      const unlocked = MISSION_ORDER.filter((id) => isLevelUnlocked(this.save, id));
      this.selectedLevel = unlocked.length ? unlocked[unlocked.length - 1] : "level1";
      audio.setSettings(this.save.settings);
      audio.setTrack("title");
      this.bindEvents(canvas);
    }
    // ------------------------------------------------------------- lifecycle
    update(dt) {
      this.t += dt;
      if (this.banner) {
        this.banner.t += dt;
        if (this.banner.t >= this.banner.dur) this.banner = null;
      }
      if (this.toast) {
        this.toast.t += dt;
        if (this.toast.t >= this.toast.dur) this.toast = null;
      }
      if (this.pressed && this.t - this.pressed.t > 0.4) this.pressed = null;
      const eng = this.engine;
      if (this.screen === "game" && eng) {
        if (this.result) {
          if (this.modal === "result") this.result.age += dt;
        }
        const canStep = this.modal === "none" && !this.result;
        if (canStep) {
          this.acc += dt;
          let steps = 0;
          while (this.acc >= FIXED_STEP && steps < 6) {
            this.acc -= FIXED_STEP;
            steps++;
            this.stepGame(FIXED_STEP);
            if (this.result) break;
          }
          if (this.acc > FIXED_STEP * 6) this.acc = 0;
          if (this.modal !== "none" || this.result) {
            this.acc = 0;
          } else if (eng.phase !== "playing") {
            this.endTimer += dt;
            if (this.endTimer >= 0.85 && !this.result) this.finishRun();
          } else {
            this.endTimer = 0;
          }
        }
        this.fxHooks.onFrame?.(dt, eng, !this.save.settings.screenShake);
        this.syncSelection();
      } else {
        this.acc = 0;
      }
      this.hint = this.computeHint();
      this.refreshHover();
    }
    stepGame(dt) {
      const eng = this.engine;
      if (!eng) return;
      if (this.result) return;
      eng.update(dt);
      const events = eng.takeEvents();
      if (events.length) {
        this.fxHooks.onEvents?.(events);
        this.handleEvents(events);
      }
    }
    startLevel(id) {
      if (!isLevelUnlocked(this.save, id)) {
        this.showToast("\u8BE5\u884C\u52A8\u5C1A\u672A\u89E3\u9501 \xB7 \u8BF7\u5148\u5B8C\u6210\u4E0A\u4E00\u573A\u6218\u5F79", "#ff8a78");
        audio.play("error", 0.6);
        return;
      }
      const level = LEVELS[id];
      const seed = (Date.now() % 2147483647 ^ Math.floor(Math.random() * 1000000007)) & 2147483647;
      const eng = new Engine(level, { seed, autoPickup: this.save.settings.autoPickup });
      this.selectedLevel = id;
      this.engine = eng;
      this.fxHooks.onEngine?.(eng);
      this.screen = "game";
      this.modal = "none";
      this.result = null;
      this.acc = 0;
      this.endTimer = 0;
      this.settingsReturn = "none";
      this.selectedUnit = null;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.selectedCell = null;
      this.selectedInfo = null;
      this.pressed = null;
      this.downHit = null;
      this.downKey = "";
      this.draggingSlider = null;
      this.banner = { title: level.name, sub: level.objective, color: level.accent, t: 0, dur: 3.2, style: "info" };
      this.toast = null;
      audio.setSettings(this.save.settings);
      audio.setTrack(level.music);
      this.refreshHover();
    }
    // ------------------------------------------------------------- navigation
    goTitle() {
      this.screen = "title";
      this.modal = "none";
      this.engine = null;
      this.result = null;
      this.acc = 0;
      this.endTimer = 0;
      this.selectedUnit = null;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.selectedCell = null;
      this.selectedInfo = null;
      this.banner = null;
      this.pressed = null;
      this.downHit = null;
      audio.setTrack("title");
      this.refreshHover();
    }
    goSelect() {
      this.screen = "select";
      this.modal = "none";
      this.engine = null;
      this.result = null;
      this.acc = 0;
      this.endTimer = 0;
      this.selectedUnit = null;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.selectedCell = null;
      this.selectedInfo = null;
      this.banner = null;
      this.pressed = null;
      this.downHit = null;
      audio.setTrack("title");
      this.refreshHover();
    }
    quitToSelect() {
      const id = this.engine?.level.id;
      if (id) this.selectedLevel = id;
      this.goSelect();
    }
    startSelectedLevel() {
      if (!isLevelUnlocked(this.save, this.selectedLevel)) {
        const idx = CAMPAIGN_IDS.indexOf(this.selectedLevel);
        const prev = idx > 0 ? CAMPAIGN_IDS[idx - 1] : void 0;
        this.showToast(prev ? `\u5B8C\u6210\u300C${LEVELS[prev].name}\u300D\u540E\u89E3\u9501\u8BE5\u884C\u52A8` : "\u8BE5\u884C\u52A8\u5C1A\u672A\u89E3\u9501", "#ff8a78");
        audio.play("error", 0.6);
        return;
      }
      this.startLevel(this.selectedLevel);
    }
    openSettings() {
      this.settingsReturn = this.modal === "settings" ? "none" : this.modal;
      this.modal = "settings";
      this.pressed = null;
      this.downHit = null;
      this.draggingSlider = null;
      this.refreshHover();
    }
    closeSettings() {
      this.modal = this.settingsReturn;
      this.settingsReturn = "none";
      this.draggingSlider = null;
      this.pressed = null;
      this.downHit = null;
      this.refreshHover();
    }
    openManual(from) {
      this.manualReturn = from;
      this.manualTab = 0;
      this.modal = "none";
      this.pressed = null;
      this.downHit = null;
      this.draggingSlider = null;
      this.screen = "manual";
      if (from === "title" || from === "select") audio.setTrack("title");
      this.refreshHover();
    }
    closeManual() {
      const ret = this.manualReturn;
      this.modal = "none";
      this.pressed = null;
      this.downHit = null;
      this.draggingSlider = null;
      if (ret === "pause" && this.engine) {
        this.screen = "game";
        this.modal = "pause";
      } else if (ret === "result" && this.engine && this.result) {
        this.screen = "game";
        this.modal = "result";
      } else if (ret === "select") {
        this.screen = "select";
      } else {
        this.screen = "title";
      }
      this.refreshHover();
    }
    canPause() {
      return !!this.engine && this.screen === "game" && this.modal === "none" && !this.result && this.engine.phase === "playing";
    }
    openPause() {
      if (!this.canPause()) return;
      this.modal = "pause";
      this.pressed = null;
      this.downHit = null;
      this.downKey = "";
      this.acc = 0;
      this.refreshHover();
    }
    pauseIfPlaying() {
      if (this.canPause()) {
        this.modal = "pause";
        this.pressed = null;
        this.downHit = null;
        this.downKey = "";
        this.refreshHover();
      }
    }
    resumeFromPause() {
      if (this.modal !== "pause") return;
      this.modal = "none";
      this.pressed = null;
      this.downHit = null;
      this.downKey = "";
      this.refreshHover();
    }
    // ------------------------------------------------------------- settings
    applySettings(patch) {
      this.save = { ...this.save, settings: { ...this.save.settings, ...patch } };
      writeSave(this.save, this.storage);
      audio.setSettings(this.save.settings);
      if (this.engine) this.engine.setAutoPickup(this.save.settings.autoPickup);
      this.refreshHover();
    }
    toggleSetting(key) {
      const s2 = this.save.settings;
      if (key === "music" || key === "sfx" || key === "autoPickup" || key === "screenShake") {
        const value = !s2[key];
        this.applySettings(key === "music" ? { music: value } : key === "sfx" ? { sfx: value } : key === "autoPickup" ? { autoPickup: value } : { screenShake: value });
        audio.play("click", 0.6);
        if (key === "autoPickup") this.showToast(value ? "\u5DF2\u5F00\u542F\u81EA\u52A8\u62FE\u53D6\u8865\u7ED9\u7BB1" : "\u5DF2\u5173\u95ED\u81EA\u52A8\u62FE\u53D6 \xB7 \u70B9\u51FB\u8865\u7ED9\u7BB1\u624B\u52A8\u62FE\u53D6", "#62e4ff", 1.6);
      }
    }
    applySliderFromX(field, x) {
      const ctrl = SETTINGS_ROWS.find((r) => r.field === field)?.control;
      if (!ctrl) return;
      const v = Math.round(clamp2((x - ctrl.x) / SLIDER_W, 0, 1) * 100) / 100;
      this.applySettings(field === "musicVol" ? { musicVol: v } : { sfxVol: v });
    }
    resetSettings() {
      const def = defaultSave().settings;
      this.save = { ...this.save, settings: def };
      writeSave(this.save, this.storage);
      audio.setSettings(this.save.settings);
      if (this.engine) this.engine.setAutoPickup(this.save.settings.autoPickup);
      this.showToast("\u5DF2\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E", "#62e4ff", 1.5);
      audio.play("click", 0.6);
    }
    // ------------------------------------------------------------- toast / banner
    showToast(text, color = "#ffb23e", dur = 1.9) {
      this.toast = { text, color, t: 0, dur };
    }
    showBanner(title, sub, color, style, dur) {
      this.banner = { title, sub, color, t: 0, dur, style };
    }
    // ------------------------------------------------------------- game actions
    selectUnitCard(unit) {
      const eng = this.engine;
      if (!eng || this.screen !== "game" || this.modal !== "none" || this.result || eng.phase !== "playing") return;
      const def = UNIT_DEFS[unit];
      if (!isUnlockTierAvailable(this.save, def.unlockLevel)) {
        this.showToast(`\u300C${def.name}\u300D\u5C1A\u672A\u89E3\u9501 \xB7 ${unlockHint(def.unlockLevel)}`, "#ff8a78");
        audio.play("error", 0.65);
        return;
      }
      const card = eng.getCard(unit);
      if (card && card.cd > 0) {
        this.showToast(`\u300C${def.name}\u300D\u51B7\u5374\u4E2D \xB7 ${card.cd.toFixed(1)} \u79D2\u540E\u5C31\u7EEA`, "#ffb23e", 1.5);
        audio.play("error", 0.55);
        return;
      }
      if (this.selectedUnit === unit) {
        this.selectedUnit = null;
        audio.play("click", 0.5);
        this.refreshHover();
        return;
      }
      this.selectedUnit = unit;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.selectedCell = null;
      this.selectedInfo = null;
      audio.play("select", 0.7);
      this.refreshHover();
    }
    useSupportCard(id) {
      const eng = this.engine;
      if (!eng || this.screen !== "game" || this.modal !== "none" || this.result || eng.phase !== "playing") return;
      const def = SUPPORT_DEFS[id];
      if (id !== "shovel" && !isUnlockTierAvailable(this.save, def.unlockLevel)) {
        this.showToast(`\u300C${def.name}\u300D\u5C1A\u672A\u89E3\u9501 \xB7 ${unlockHint(def.unlockLevel)}`, "#ff8a78");
        audio.play("error", 0.65);
        return;
      }
      if (id === "shovel") {
        if (this.shovelMode) {
          this.shovelMode = false;
        } else {
          this.shovelMode = true;
          this.targetingSupport = null;
          this.selectedUnit = null;
          this.selectedCell = null;
          this.selectedInfo = null;
        }
        audio.play("click", 0.6);
        this.refreshHover();
        return;
      }
      const st = eng.getSupport(id);
      if (st && st.cd > 0) {
        this.showToast(`\u300C${def.name}\u300D\u51B7\u5374\u4E2D \xB7 ${st.cd.toFixed(1)} \u79D2\u540E\u5C31\u7EEA`, "#ffb23e", 1.5);
        audio.play("error", 0.55);
        return;
      }
      if (eng.funds < def.cost) {
        this.showToast(`\u519B\u8D39\u4E0D\u8DB3 \xB7 \u300C${def.name}\u300D\u9700\u8981 $${def.cost}`, "#ff8a78", 1.6);
        audio.play("error", 0.6);
        return;
      }
      if (id === "airstrike") {
        if (this.targetingSupport === "airstrike") {
          this.targetingSupport = null;
        } else {
          this.targetingSupport = "airstrike";
          this.selectedUnit = null;
          this.shovelMode = false;
          this.selectedCell = null;
          this.selectedInfo = null;
        }
        audio.play("click", 0.6);
        this.refreshHover();
        return;
      }
      const res = eng.tryUseSupport(id);
      if (res.ok) {
        audio.play("click", 0.5);
      } else {
        this.failReason(res.reason, id);
      }
      this.refreshHover();
    }
    confirmAirstrike(x, y) {
      const eng = this.engine;
      if (!eng) return;
      const res = eng.tryUseSupport("airstrike", { x, y });
      if (res.ok) {
        this.targetingSupport = null;
        audio.play("click", 0.5);
      } else {
        this.failReason(res.reason, "airstrike");
      }
      this.refreshHover();
    }
    clearModes() {
      if (this.targetingSupport) {
        this.targetingSupport = null;
        return true;
      }
      if (this.shovelMode) {
        this.shovelMode = false;
        return true;
      }
      if (this.selectedUnit) {
        this.selectedUnit = null;
        return true;
      }
      if (this.selectedCell) {
        this.selectedCell = null;
        this.selectedInfo = null;
        return true;
      }
      return false;
    }
    handleRightClick() {
      if (this.modal !== "none" || this.screen !== "game") return;
      if (this.clearModes()) {
        audio.play("click", 0.45);
        this.refreshHover();
      } else if (this.canPause()) {
        this.openPause();
      }
    }
    failReason(reason, support) {
      let text = "\u64CD\u4F5C\u65E0\u6CD5\u5B8C\u6210";
      switch (reason) {
        case "funds":
          text = "\u519B\u8D39\u4E0D\u8DB3 \xB7 \u5148\u8865\u5145\u7ECF\u6D4E\u6216\u6539\u7528\u66F4\u4FBF\u5B9C\u7684\u5355\u4F4D";
          break;
        case "cooldown":
          text = "\u51B7\u5374\u4E2D \xB7 \u7A0D\u5019\u7247\u523B\u518D\u8BD5";
          break;
        case "occupied":
          text = "\u8BE5\u683C\u5DF2\u6709\u5355\u4F4D \xB7 \u8BF7\u9009\u62E9\u7A7A\u683C\u6216\u5148\u56DE\u6536";
          break;
        case "bounds":
          text = "\u53EA\u80FD\u90E8\u7F72\u5728\u9632\u7EBF\u7F51\u683C\u5185";
          break;
        case "empty":
          text = "\u8BE5\u683C\u6CA1\u6709\u53EF\u56DE\u6536\u7684\u5355\u4F4D";
          break;
        case "noTarget":
          text = support === "repair" ? "\u6CA1\u6709\u9700\u8981\u7EF4\u4FEE\u7684\u5355\u4F4D" : "\u573A\u4E0A\u6CA1\u6709\u53EF\u62E6\u622A\u7684\u76EE\u6807";
          break;
        case "target":
          text = "\u8BF7\u9009\u62E9\u7A7A\u88AD\u843D\u70B9";
          break;
        case "phase":
          text = "\u6218\u6597\u5DF2\u7ECF\u7ED3\u675F";
          break;
        case "locked":
          text = "\u8BE5\u5185\u5BB9\u5C1A\u672A\u89E3\u9501";
          break;
        default:
          text = "\u64CD\u4F5C\u65E0\u6CD5\u5B8C\u6210";
      }
      this.showToast(text, "#ff8a78", 1.7);
      audio.play("error", 0.6);
    }
    onWorldPointerDown(x, y) {
      const eng = this.engine;
      if (!eng || this.screen !== "game" || this.modal !== "none" || this.result || eng.phase !== "playing") return;
      if (y < WORLD_TOP || y > WORLD_BOTTOM) return;
      if (eng.collectPickupAt(x, y)) {
        this.refreshHover();
        return;
      }
      if (this.targetingSupport === "airstrike") {
        this.confirmAirstrike(x, y);
        return;
      }
      const cell = cellAt(x, y);
      if (this.shovelMode) {
        if (!cell) return;
        const u = eng.unitAt(cell.row, cell.col);
        if (!u) {
          this.failReason("empty", "shovel");
          return;
        }
        const res = eng.salvageAt(cell.row, cell.col);
        if (res.ok) {
          if (this.selectedCell && this.selectedCell.row === cell.row && this.selectedCell.col === cell.col) {
            this.selectedCell = null;
            this.selectedInfo = null;
          }
          audio.play("click", 0.5);
        } else {
          this.failReason(res.reason);
        }
        this.syncSelection();
        this.refreshHover();
        return;
      }
      if (this.selectedUnit) {
        if (!cell) {
          this.failReason("bounds");
          return;
        }
        const res = eng.placeUnit(this.selectedUnit, cell.row, cell.col);
        if (res.ok) {
          this.selectedUnit = null;
          this.selectedCell = null;
          this.selectedInfo = null;
          audio.play("click", 0.5);
        } else {
          this.failReason(res.reason);
        }
        this.syncSelection();
        this.refreshHover();
        return;
      }
      if (cell) {
        const u = eng.unitAt(cell.row, cell.col);
        if (u) {
          this.selectedCell = { row: cell.row, col: cell.col };
          this.syncSelection();
          audio.play("click", 0.45);
        } else {
          this.selectedCell = null;
          this.selectedInfo = null;
        }
      } else {
        this.selectedCell = null;
        this.selectedInfo = null;
      }
      this.refreshHover();
    }
    syncSelection() {
      const eng = this.engine;
      if (!eng || !this.selectedCell) {
        this.selectedCell = null;
        this.selectedInfo = null;
        return;
      }
      const u = eng.unitAt(this.selectedCell.row, this.selectedCell.col);
      if (!u) {
        this.selectedCell = null;
        this.selectedInfo = null;
        return;
      }
      const def = UNIT_DEFS[u.type];
      this.selectedInfo = {
        unitId: u.type,
        name: def.name,
        en: def.en,
        role: def.role,
        hp: Math.max(0, Math.ceil(u.hp)),
        maxHp: u.maxHp,
        refund: Math.round(def.cost * SALVAGE_REFUND)
      };
    }
    computeHint() {
      const eng = this.engine;
      if (!eng || this.screen !== "game" || this.modal !== "none" || this.result) return null;
      if (eng.phase !== "playing") return null;
      if (this.targetingSupport === "airstrike") return "\u7A7A\u88AD\u5DF2\u5C31\u7EEA\uFF1A\u79FB\u52A8\u9F20\u6807\u9009\u62E9\u843D\u70B9\uFF0C\u5DE6\u952E\u786E\u8BA4\u6253\u51FB\uFF0C\u53F3\u952E / Esc \u53D6\u6D88";
      if (this.shovelMode) return "\u56DE\u6536\u6A21\u5F0F\uFF1A\u70B9\u51FB\u5DF2\u90E8\u7F72\u7684\u5355\u4F4D\u5C06\u5176\u64A4\u4E0B\u5E76\u8FD4\u8FD8 50% \u519B\u8D39\uFF0C\u53F3\u952E / Esc \u53D6\u6D88";
      if (this.selectedUnit) {
        const def = UNIT_DEFS[this.selectedUnit];
        return `\u90E8\u7F72\u300C${def.name}\u300D($${def.cost})\uFF1A\u70B9\u51FB\u9632\u533A\u7A7A\u683C\u653E\u7F6E \xB7 \u53F3\u952E\u53D6\u6D88`;
      }
      if (this.selectedInfo) {
        return `\u5DF2\u9009\u4E2D\u300C${this.selectedInfo.name}\u300D\xB7 \u8010\u4E45 ${this.selectedInfo.hp}/${this.selectedInfo.maxHp} \xB7 \u6309 X \u56DE\u6536\u8FD4\u8FD8 $${this.selectedInfo.refund} \xB7 \u53F3\u952E\u53D6\u6D88`;
      }
      if (eng.units.length === 0 && eng.time < 14) {
        return "\u5F00\u5C40\u63D0\u793A\uFF1A\u70B9\u51FB\u4E0B\u65B9\u5355\u4F4D\u5361\uFF08\u6216\u6309 1\u20130\uFF09\uFF0C\u518D\u70B9\u9632\u533A\u7A7A\u683C\u90E8\u7F72\u3002\u5EFA\u8BAE\u5148\u653E 2\u20133 \u8F86\u8865\u7ED9\u8F66\u7A33\u4F4F\u519B\u8D39";
      }
      return null;
    }
    // ------------------------------------------------------------- events
    handleEvents(events) {
      for (const ev of events) this.handleEvent(ev);
    }
    handleEvent(ev) {
      const type = String(ev.type ?? "");
      switch (type) {
        case "wave": {
          const eng = this.engine;
          const index = Number(ev.index ?? 0) || (eng ? eng.waveIndex + 1 : 1);
          const tip = typeof ev.tip === "string" ? ev.tip : "";
          const boss = Boolean(ev.boss);
          const flag = Boolean(ev.flag);
          const final = Boolean(ev.final);
          if (boss) {
            this.showBanner("\u5229\u7EF4\u5766\u6765\u88AD", tip || "\u91CD\u578B\u9646\u6218\u5821\u5792\u5DF2\u8FDB\u5165\u6218\u573A \xB7 \u5B88\u4F4F\u6BCF\u4E00\u8DEF\u9632\u7EBF", "#ff6a58", "boss", 4.2);
            audio.play("waveFlag", 0.9);
          } else if (final) {
            this.showBanner("\u6700\u7EC8\u6CE2\u6B21", tip || "\u654C\u519B\u4E3B\u529B\u6B63\u5728\u538B\u4E0A\uFF0C\u5B88\u4F4F\u6700\u540E\u4E00\u8F6E\u51B2\u51FB", "#ffb23e", "wave", 3.8);
            audio.play("waveFlag", 0.9);
          } else if (flag) {
            this.showBanner("\u91CD\u88C5\u6CE2\u6B21", tip || "\u654C\u519B\u589E\u63F4\u6B63\u5728\u903C\u8FD1 \xB7 \u68C0\u67E5\u8584\u5F31\u901A\u9053", "#ffb23e", "wave", 3);
            audio.play("waveFlag", 0.85);
          } else {
            audio.play("wave", 0.6);
            if (tip) this.showBanner(`\u7B2C ${index} \u6CE2`, tip, "#62e4ff", "info", 2.8);
          }
          break;
        }
        case "shot": {
          const kind = String(ev.kind ?? "bullet");
          audio.play(kind === "mg" ? "mg" : kind === "cryo" ? "cryo" : "shot", 0.72);
          break;
        }
        case "flameTick":
          audio.play("flame", 0.42);
          break;
        case "mortarFire":
          audio.play("mortarFire", 0.78);
          break;
        case "atgmLaunch":
          audio.play("atgmLaunch", 0.82);
          break;
        case "droneLaunch":
          audio.play("droneLaunch", 0.6);
          break;
        case "tankFire":
          audio.play("tankFire", 0.9);
          break;
        case "artilleryFire":
          audio.play("artilleryFire", 0.86);
          break;
        case "ewPulse":
          audio.play("ewPulse", 0.72);
          break;
        case "snipe":
          audio.play("snipe", 0.82);
          break;
        case "railCharge":
          audio.play("railCharge", 0.78);
          break;
        case "railFire":
          audio.play("railFire", 0.9);
          break;
        case "mineArmed":
          audio.play("arm", 0.68);
          break;
        case "mineExplode":
          audio.play("explosion", 0.88);
          break;
        case "explosion": {
          const kind = String(ev.kind ?? "");
          if (kind === "mortar") audio.play("explosion", 0.55);
          else if (kind === "artillery") audio.play("explosionBig", 0.72);
          else if (kind === "rocket") audio.play("explosion", 0.72);
          else if (kind === "drone") audio.play("explosion", 0.62);
          else if (kind === "atgm") audio.play("explosionBig", 0.7);
          else if (kind === "tank") audio.play("explosionBig", 0.78);
          else audio.play("explosionBig", 0.8);
          break;
        }
        case "rocketFire":
          audio.play("rocketFire", 0.68);
          break;
        case "meleeHit":
          audio.play("melee", 0.5);
          break;
        case "airstrikeCall":
          audio.play("airstrikeCall", 0.88);
          break;
        case "bombExplode":
          audio.play("airstrikeBomb", 0.9);
          break;
        case "cramStart":
          audio.play("cram", 0.95);
          break;
        case "bossRepel":
          audio.play("railFire", 0.95);
          break;
        case "bossPhase":
          audio.play("bossPhase", 0.95);
          break;
        case "bossSummon":
          audio.play("waveFlag", 0.75);
          break;
        case "bossDeath":
          audio.play("bossDeath", 1);
          break;
        case "bossSpawn":
          audio.play("bossSpawn", 0.95);
          break;
        case "deploy":
          audio.play("deploy", 0.78);
          break;
        case "salvage":
          audio.play("salvage", 0.75);
          break;
        case "pickup":
          audio.play("pickup", 0.82);
          break;
        case "crateLand":
          audio.play("crateLand", 0.55);
          break;
        case "emp":
          audio.play("emp", 0.95);
          break;
        case "repair":
          audio.play("repair", 0.88);
          break;
        case "enemyDie":
          if (!ev.boss) audio.play("enemyDie", 0.48);
          break;
        case "unitDie":
          audio.play("unitDie", 0.72);
          break;
        case "victory":
          audio.play("victory", 0.95);
          break;
        case "defeat":
          audio.play("defeat", 0.95);
          break;
        default:
          break;
      }
    }
    // ------------------------------------------------------------- result
    finishRun() {
      const eng = this.engine;
      if (!eng || this.result) return;
      const summary = eng.summary();
      const level = eng.level;
      let newBest = false;
      let note = null;
      let prevBestWaves = 0;
      let labels = { primary: RESULT_RETRY, secondary: RESULT_BACK, tertiary: RESULT_MANUAL };
      if (level.endless) {
        const rec = recordEndlessResult(this.save, {
          waves: summary.wavesReached,
          kills: summary.kills,
          score: summary.score
        });
        this.save = rec.save;
        writeSave(this.save, this.storage);
        newBest = rec.newBest;
        prevBestWaves = rec.prevBest.bestWaves;
        labels = { primary: RESULT_RETRY, secondary: RESULT_BACK, tertiary: RESULT_MANUAL };
        note = newBest ? `\u65E0\u5C3D\u65B0\u7EAA\u5F55 \xB7 \u5386\u53F2\u6700\u4F73 ${this.save.endless.bestWaves} \u6CE2 / ${formatMoney(this.save.endless.bestScore)} \u5206` : `\u5386\u53F2\u6700\u4F73 ${this.save.endless.bestWaves} \u6CE2 / ${formatMoney(this.save.endless.bestScore)} \u5206`;
      } else {
        const rec = recordCampaignResult(this.save, level.id, {
          victory: summary.victory,
          stars: summary.stars,
          time: summary.time,
          kills: summary.kills
        });
        this.save = rec.save;
        writeSave(this.save, this.storage);
        newBest = rec.newBest;
        if (summary.victory) {
          const idx = CAMPAIGN_IDS.indexOf(level.id);
          const nextId = idx >= 0 ? CAMPAIGN_IDS[idx + 1] : void 0;
          const nextOpen = !!nextId && isLevelUnlocked(this.save, nextId);
          labels = nextOpen ? { primary: RESULT_NEXT, secondary: RESULT_RETRY, tertiary: RESULT_BACK } : { primary: RESULT_BACK, secondary: RESULT_RETRY, tertiary: RESULT_MANUAL };
          if (rec.rewards.length) {
            const rw = rec.rewards.map((r) => r.replace(/^解锁\s*/, "")).join(" / ");
            note = `\u65B0\u89E3\u9501 \xB7 ${rw}`;
          } else if (newBest) note = "\u4F5C\u6218\u8BB0\u5F55\u5DF2\u5237\u65B0 \xB7 \u66F4\u77ED\u7684\u7528\u65F6\u6216\u66F4\u9AD8\u7684\u661F\u7EA7";
          else note = "\u9632\u7EBF\u7A33\u56FA \xB7 \u5C1D\u8BD5\u4E0D\u89E6\u53D1\u8FD1\u9632\u70AE\u62FF\u4E0B\u4E09\u661F\u8BC4\u4EF7";
        } else {
          labels = { primary: RESULT_RETRY, secondary: RESULT_BACK, tertiary: RESULT_MANUAL };
          note = `\u9632\u7EBF\u5728\u7B2C ${Math.max(1, summary.wavesReached)} \u6CE2\u5931\u5B88 \xB7 \u8C03\u6574\u90E8\u7F72\u540E\u518D\u6218`;
        }
      }
      this.result = { summary, level, age: 0, newBest, labels, note, prevBestWaves };
      this.modal = "result";
      this.selectedUnit = null;
      this.targetingSupport = null;
      this.shovelMode = false;
      this.selectedCell = null;
      this.selectedInfo = null;
      this.pressed = null;
      this.downHit = null;
      this.draggingSlider = null;
      this.endTimer = 0;
      this.acc = 0;
      this.refreshHover();
    }
    activateResult(label) {
      const eng = this.engine;
      if (!eng) return;
      audio.play("click", 0.65);
      if (label === RESULT_NEXT) {
        const idx = CAMPAIGN_IDS.indexOf(eng.level.id);
        const nextId = idx >= 0 ? CAMPAIGN_IDS[idx + 1] : void 0;
        if (nextId) {
          this.startLevel(nextId);
          if (this.result) this.goSelect();
        } else {
          this.quitToSelect();
        }
      } else if (label === RESULT_RETRY) {
        this.startLevel(eng.level.id);
      } else if (label === RESULT_BACK) {
        this.quitToSelect();
      } else if (label === RESULT_MANUAL) {
        this.openManual("result");
      }
    }
    // ------------------------------------------------------------- input plumbing
    hitContext() {
      return { screen: this.screen, modal: this.modal, manualTab: this.manualTab, selected: this.selectedLevel };
    }
    refreshHover() {
      const p = this.pointer;
      if (!p.inside) this.hover = null;
      else this.hover = hitTest(this.hitContext(), p.x, p.y);
      this.updateCursor();
    }
    updateCursor() {
      const canvas = this.canvasEl;
      if (!canvas) return;
      let next = "default";
      if (this.hover) next = "pointer";
      else if (this.screen === "game" && this.modal === "none" && (this.selectedUnit || this.targetingSupport || this.shovelMode)) next = "crosshair";
      if (next !== this.cursor) {
        this.cursor = next;
        canvas.style.cursor = next;
      }
    }
    bindEvents(canvas) {
      this.canvasEl = canvas;
      canvas.style.touchAction = "none";
      canvas.addEventListener("contextmenu", (e) => e.preventDefault());
      canvas.addEventListener("pointerdown", (e) => this.onPointerDown(e));
      window.addEventListener("pointermove", (e) => this.onPointerMove(e));
      window.addEventListener("pointerup", (e) => this.onPointerUp(e));
      window.addEventListener("pointercancel", (e) => this.onPointerCancel(e));
      window.addEventListener("keydown", (e) => this.onKeyDown(e));
      window.addEventListener("blur", () => this.pauseIfPlaying());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.pauseIfPlaying();
      });
    }
    toVirtual(clientX, clientY) {
      const canvas = this.canvasEl;
      if (!canvas) return { x: -1, y: -1, inside: false };
      const r = canvas.getBoundingClientRect();
      const x = (clientX - r.left) / Math.max(1, r.width) * W;
      const y = (clientY - r.top) / Math.max(1, r.height) * H;
      const inside = x >= 0 && x <= W && y >= 0 && y <= H;
      return { x, y, inside };
    }
    movePointer(e) {
      const v = this.toVirtual(e.clientX, e.clientY);
      this.pointer.x = v.x;
      this.pointer.y = v.y;
      this.pointer.inside = v.inside;
    }
    onPointerDown(e) {
      audio.unlock();
      this.movePointer(e);
      this.refreshHover();
      if (e.button === 2) {
        this.handleRightClick();
        return;
      }
      if (e.button !== 0) return;
      if (e.pointerType === "mouse") e.preventDefault();
      const hit = this.hover;
      if (hit) {
        const key = hitKey(hit);
        this.pressed = { key, t: this.t };
        this.downHit = hit;
        this.downKey = key;
        if (hit.kind === "settings-slider" && (hit.key === "musicVol" || hit.key === "sfxVol")) {
          this.draggingSlider = hit.key;
          this.applySliderFromX(hit.key, this.pointer.x);
        }
        return;
      }
      this.downHit = null;
      this.downKey = "";
      if (this.screen === "game" && this.modal === "none") {
        this.onWorldPointerDown(this.pointer.x, this.pointer.y);
      }
    }
    onPointerMove(e) {
      this.movePointer(e);
      if (this.draggingSlider) {
        const x = clamp2(this.pointer.x, 0, W);
        this.applySliderFromX(this.draggingSlider, x);
      }
      this.refreshHover();
    }
    onPointerUp(e) {
      if (e.button === 2) return;
      const wasDragging = this.draggingSlider !== null;
      this.movePointer(e);
      if (wasDragging) {
        this.draggingSlider = null;
        this.pressed = null;
        this.downHit = null;
        this.downKey = "";
        this.refreshHover();
        return;
      }
      const downHit = this.downHit;
      const downKey = this.downKey;
      this.downHit = null;
      this.downKey = "";
      this.pressed = null;
      if (!downHit) {
        this.refreshHover();
        return;
      }
      this.refreshHover();
      const upKey = this.hover ? hitKey(this.hover) : "";
      if (upKey && upKey === downKey) {
        this.activate(downHit);
        this.refreshHover();
      }
    }
    onPointerCancel(_e) {
      this.draggingSlider = null;
      this.downHit = null;
      this.downKey = "";
      this.pressed = null;
    }
    activate(hit) {
      switch (hit.kind) {
        case "title-start":
          audio.play("click", 0.7);
          this.goSelect();
          break;
        case "title-manual":
          audio.play("click", 0.7);
          this.openManual("title");
          break;
        case "title-settings":
          audio.play("click", 0.7);
          this.openSettings();
          break;
        case "select-back":
          audio.play("click", 0.6);
          this.goTitle();
          break;
        case "select-settings":
          audio.play("click", 0.6);
          this.openSettings();
          break;
        case "mission-card": {
          const lv = hit.level;
          if (!lv) break;
          if (isLevelUnlocked(this.save, lv)) {
            this.selectedLevel = lv;
            audio.play("select", 0.65);
          } else {
            const idx = CAMPAIGN_IDS.indexOf(lv);
            const prev = idx > 0 ? CAMPAIGN_IDS[idx - 1] : void 0;
            this.showToast(prev ? `\u5B8C\u6210\u300C${LEVELS[prev].name}\u300D\u540E\u89E3\u9501` : "\u8BE5\u884C\u52A8\u5C1A\u672A\u89E3\u9501", "#ff8a78");
            audio.play("error", 0.6);
          }
          break;
        }
        case "mission-start":
          audio.play("click", 0.65);
          this.startSelectedLevel();
          break;
        case "manual-back":
          audio.play("click", 0.55);
          this.closeManual();
          break;
        case "manual-tab":
          if (typeof hit.tab === "number") {
            this.manualTab = clamp2(hit.tab, 0, 2);
            audio.play("click", 0.5);
          }
          break;
        case "settings-close":
          audio.play("click", 0.55);
          this.closeSettings();
          break;
        case "settings-reset":
          this.resetSettings();
          break;
        case "settings-toggle":
          if (hit.key) this.toggleSetting(hit.key);
          break;
        case "settings-slider":
          break;
        case "pause-resume":
          audio.play("click", 0.6);
          this.resumeFromPause();
          break;
        case "pause-restart": {
          audio.play("click", 0.6);
          const id = this.engine?.level.id;
          if (id) this.startLevel(id);
          break;
        }
        case "pause-manual":
          audio.play("click", 0.6);
          this.openManual("pause");
          break;
        case "pause-settings":
          audio.play("click", 0.6);
          this.openSettings();
          break;
        case "pause-quit":
          audio.play("click", 0.6);
          this.quitToSelect();
          break;
        case "result-primary":
        case "result-secondary":
        case "result-tertiary": {
          if (!this.result || this.result.age < 0.35) break;
          const label = hit.kind === "result-primary" ? this.result.labels.primary : hit.kind === "result-secondary" ? this.result.labels.secondary : this.result.labels.tertiary;
          this.activateResult(label);
          break;
        }
        case "top-pause":
          if (this.canPause()) {
            audio.play("click", 0.5);
            this.openPause();
          }
          break;
        case "unit-card":
          if (hit.unit) this.selectUnitCard(hit.unit);
          break;
        case "support-card":
          if (hit.support) this.useSupportCard(hit.support);
          break;
        default:
          break;
      }
    }
    onKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      audio.unlock();
      const k = e.key;
      if (k === "Escape") {
        e.preventDefault();
        if (!e.repeat) this.handleEscape();
        return;
      }
      if (k === " " || k === "Spacebar") {
        e.preventDefault();
        if (!e.repeat) this.handleSpace();
        return;
      }
      if (k === "Enter") {
        e.preventDefault();
        if (!e.repeat) this.handleEnter();
        return;
      }
      if (e.repeat) return;
      if (this.screen === "game" && this.modal === "none" && !this.result) {
        const up = k.toUpperCase();
        if (k.length === 1) {
          const card = UNIT_CARDS.find((c) => c.hotkey === up);
          if (card) {
            this.selectUnitCard(card.unit);
            return;
          }
        }
        if (up === "Q") this.useSupportCard("airstrike");
        else if (up === "W") this.useSupportCard("emp");
        else if (up === "E") this.useSupportCard("repair");
        else if (up === "X") this.useSupportCard("shovel");
      }
    }
    handleEscape() {
      if (this.modal === "settings") {
        audio.play("click", 0.5);
        this.closeSettings();
        return;
      }
      if (this.modal === "pause") {
        audio.play("click", 0.5);
        this.resumeFromPause();
        return;
      }
      if (this.modal === "result") {
        if (this.result && this.engine) {
          const label = this.result.labels.tertiary;
          if (label === RESULT_MANUAL) {
            audio.play("click", 0.55);
            this.openManual("result");
          }
        }
        return;
      }
      if (this.screen === "manual") {
        audio.play("click", 0.55);
        this.closeManual();
        return;
      }
      if (this.screen === "select") {
        audio.play("click", 0.6);
        this.goTitle();
        return;
      }
      if (this.screen === "game") {
        if (this.clearModes()) {
          audio.play("click", 0.45);
          this.refreshHover();
          return;
        }
        if (this.canPause()) {
          audio.play("click", 0.5);
          this.openPause();
        }
      }
    }
    handleSpace() {
      if (this.modal === "pause") {
        audio.play("click", 0.55);
        this.resumeFromPause();
        return;
      }
      if (this.modal === "none" && this.canPause()) {
        audio.play("click", 0.5);
        this.openPause();
      }
    }
    handleEnter() {
      if (this.modal === "settings") {
        audio.play("click", 0.55);
        this.closeSettings();
        return;
      }
      if (this.modal === "pause") {
        audio.play("click", 0.55);
        this.resumeFromPause();
        return;
      }
      if (this.modal === "result") {
        if (this.result && this.result.age >= 0.35) {
          this.activateResult(this.result.labels.primary);
        }
        return;
      }
      if (this.screen === "title") {
        audio.play("click", 0.65);
        this.goSelect();
        return;
      }
      if (this.screen === "select") {
        audio.play("click", 0.65);
        this.startSelectedLevel();
      }
    }
  };

  // src/main.ts
  async function waitForFonts() {
    try {
      const loads = [];
      if (document.fonts && document.fonts.load) {
        loads.push(document.fonts.load('48px "ZCOOL QingKe HuangYou"', "\u94C1\u5E55\u9632\u7EBF"));
        loads.push(document.fonts.load('700 20px "Rajdhani"', "IRON VEIL 0123"));
        loads.push(document.fonts.load('600 16px "Rajdhani"', "IRON"));
      }
      const all = Promise.all(loads).then(() => document.fonts.ready).catch(() => void 0);
      await Promise.race([all, new Promise((resolve) => setTimeout(resolve, 1400))]);
    } catch {
    }
  }
  function boot() {
    const canvas = document.getElementById("game");
    const stage = document.getElementById("stage");
    const bootEl = document.getElementById("boot");
    if (!canvas) throw new Error("canvas #game not found");
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("2D canvas context unavailable");
    const app = new App(canvas);
    const renderer = new Renderer();
    app.fxHooks = {
      onEngine: (eng) => renderer.reset(eng),
      onEvents: (events) => renderer.fx.handle(events),
      onFrame: (dt, eng, muteShake) => {
        renderer.fx.update(dt, eng);
        if (muteShake) renderer.fx.shake = 0;
      }
    };
    window.__IRON_VEIL__ = { app, renderer, audio };
    let dpr = 1;
    const fit = () => {
      const nextDpr = Math.min(1, Math.max(1, window.devicePixelRatio || 1));
      const bw = Math.round(W * nextDpr);
      const bh = Math.round(H * nextDpr);
      if (dpr !== nextDpr || canvas.width !== bw || canvas.height !== bh) {
        dpr = nextDpr;
        canvas.width = bw;
        canvas.height = bh;
      }
      const vw = Math.max(320, window.innerWidth || W);
      const vh = Math.max(240, window.innerHeight || H);
      const scale = Math.min(vw / W, vh / H);
      canvas.style.width = `${Math.round(W * scale)}px`;
      canvas.style.height = `${Math.round(H * scale)}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    const hideBoot = () => {
      if (bootEl) bootEl.classList.add("hidden");
      if (stage) stage.classList.add("ready");
    };
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
      last = now;
      app.update(dt);
      const sx = canvas.width / W;
      const sy = canvas.height / H;
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      renderer.render(ctx, app);
      requestAnimationFrame(frame);
    };
    void waitForFonts().then(() => {
      hideBoot();
      last = performance.now();
      requestAnimationFrame(frame);
    });
    window.addEventListener("error", () => hideBoot());
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => boot());
  } else {
    boot();
  }
})();
//# sourceMappingURL=game.js.map
