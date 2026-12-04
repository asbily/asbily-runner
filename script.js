"use strict";

/* =========================================================
   ASBILY RUNNER - ADVANCED SMOOTH & HAND TOUCH ENGINE
========================================================= */

const $ = (id) => document.getElementById(id);
const canvas = $("gameCanvas");
const ctx = canvas ? canvas.getContext("2d", { alpha: false, desynchronized: true }) : null;

/* =========================================================
   TOP ALERT NOTICE
========================================================= */
function showAlert(title, message, duration = 3500) {
  const box = $("topAlert");
  if (!box) return;

  const titleEl = $("alertTitle");
  const messageEl = $("alertMessage");
  if (titleEl) titleEl.textContent = title;
  if (messageEl) messageEl.textContent = message;

  box.classList.remove("hidden");
  clearTimeout(showAlert.timer);
  showAlert.timer = setTimeout(() => {
    box.classList.add("hidden");
  }, duration);
}

$("alertClose")?.addEventListener("click", () => {
  $("topAlert")?.classList.add("hidden");
});

/* =========================================================
/* =========================================================
   SAFE STORAGE HELPER
========================================================= */
function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

let totalCoins = Number(localStorage.getItem("asbilyTotalCoins") || 0);
let bestScore = Number(localStorage.getItem("asbilyBestScore") || 0);
let bestDistance = Number(localStorage.getItem("asbilyBestDistance") || 0);
let gamesPlayed = Number(localStorage.getItem("asbilyGames") || 0);

let soundEnabled = localStorage.getItem("asbilySound") !== "off";
let musicEnabled = localStorage.getItem("asbilyMusic") !== "off";
let screenShakeEnabled = localStorage.getItem("asbilyShake") !== "off";
let difficulty = localStorage.getItem("asbilyDifficulty") || "normal";
let gameSpeedSetting = localStorage.getItem("asbilyGameSpeed") || "normal"; // slow, normal, fast
let gameMode = localStorage.getItem("asbilyGameMode") || "endless"; // endless, relaxed, coinrush
let perfMode = localStorage.getItem("asbilyPerf") || "high";

// 18 Comprehensive Upgrades
const DEFAULT_UPGRADES = {
  magnet: 1,        // 1..5: Coin magnet pull radius & speed
  shield: 1,        // 1..5: Shield duration & absorbs 2 hits at Lv 4+
  boost: 1,         // 1..5: Controlled boost, invincibility, score
  multiplier: 1,    // 1..5: Multiplies coin values up to 5x
  maxLives: 1,      // 1..5: Up to 7 starting hearts
  doubleJump: false,// boolean: Mid-air second leap
  glider: false,    // boolean: Hold finger/jump in air to glide
  boxSmasher: false,// boolean: Sliding directly destroys ground boxes
  passiveVacuum: 1, // 1..4: Permanent ambient coin pull radius
  slowReflex: 1,    // 1..4: Longer slow-mo & reflex buffer
  headstart: false, // boolean: Start with 250m rocket boost & coins
  comboLegend: 1,   // 1..4: Max combo up to 12x with longer duration
  autoRevive: false,// boolean: Free auto resurrection once per run!
  luckyRadar: 1,    // 1..3: Increases mystery box & heart spawn rates
  highJump: 1,      // 1..3: Extra leap height for effortless clearance
  coinFrenzy: false,// boolean: Golden coin showers every 40 coins
  nearMissCharge: 1,// 1..3: Close dodges recharge shield & give bonus
  discountCard: 1   // 1..3: Slashes all upgrade shop costs up to 35%
};

let upgrades = Object.assign({}, DEFAULT_UPGRADES, safeJsonParse(localStorage.getItem("asbilyUpgrades"), {}));

function saveUpgrades() {
  localStorage.setItem("asbilyUpgrades", JSON.stringify(upgrades));
}

// Characters
// XP & Player Profile State
let playerLevel = Number(localStorage.getItem("asbilyPlayerLevel") || 1);
let playerXp = Number(localStorage.getItem("asbilyPlayerXp") || 0);
let playerName = localStorage.getItem("asbilyPlayerName") || "Runner";
let playerAvatar = localStorage.getItem("asbilyPlayerAvatar") || "🏃";
let goldenKeys = Number(localStorage.getItem("asbilyGoldenKeys") || 0);
let seasonLevel = Number(localStorage.getItem("asbilySeasonLevel") || 1);
let seasonXp = Number(localStorage.getItem("asbilySeasonXp") || 0);
let gameLanguage = localStorage.getItem("asbilyLang") || "en";

function saveProfile() {
  localStorage.setItem("asbilyPlayerLevel", playerLevel);
  localStorage.setItem("asbilyPlayerXp", playerXp);
  localStorage.setItem("asbilyPlayerName", playerName);
  localStorage.setItem("asbilyPlayerAvatar", playerAvatar);
  localStorage.setItem("asbilyGoldenKeys", goldenKeys);
  localStorage.setItem("asbilySeasonLevel", seasonLevel);
  localStorage.setItem("asbilySeasonXp", seasonXp);
  localStorage.setItem("asbilyLang", gameLanguage);
}

function addPlayerXp(amount) {
  playerXp += amount;
  seasonXp += amount;
  const needed = playerLevel * 250;
  if (playerXp >= needed) {
    playerXp -= needed;
    playerLevel++;
    totalCoins += 250;
    hoverboardCount += 1;
    saveHoverboards();
    localStorage.setItem("asbilyTotalCoins", totalCoins);
    soundLevelUp();
    triggerScreenShake();
    addFloatingText("🌟 LEVEL UP! LV. " + playerLevel + " (+250 🪙)", player.x, player.y - 45, "#00f0ff");
    showAlert("Level Up!", "Congratulations! You reached Player Level " + playerLevel + "! Received +250 Coins & +1 Hoverboard!");
  }
  // Season pass progression
  if (seasonXp >= 500 && seasonLevel < 20) {
    seasonXp -= 500;
    seasonLevel++;
  }
  saveProfile();
  updateProfileUI();
}

function updateProfileUI() {
  if ($("playerProfileName")) $("playerProfileName").textContent = playerName;
  if ($("playerAvatarBadge")) $("playerAvatarBadge").textContent = playerAvatar;
  if ($("playerLevelPill")) $("playerLevelPill").textContent = "Lv. " + playerLevel;
  const needed = playerLevel * 250;
  const pct = Math.min(100, Math.round((playerXp / needed) * 100));
  if ($("playerXpFill")) $("playerXpFill").style.width = pct + "%";
  if ($("playerXpText")) $("playerXpText").textContent = playerXp + " / " + needed + " XP";
  if ($("hudPlayerLevel")) $("hudPlayerLevel").textContent = "Lv. " + playerLevel;
  if ($("hudPlayerXp")) $("hudPlayerXp").textContent = "+" + playerXp + " XP";
}

const CHARACTERS = {
  classic: { id: "classic", name: "Classic Runner", icon: "🏃", perk: "Balanced standard runner", cost: 0 },
  ninja: { id: "ninja", name: "Shadow Ninja", icon: "🥷", perk: "Inherent Triple Jump & Swift Movement", cost: 350 },
  cyber: { id: "cyber", name: "Cyber Bot", icon: "🤖", perk: "Built-in Auto Magnetic Coin Pull", cost: 300 },
  astronaut: { id: "astronaut", name: "Cosmic Astro", icon: "👨‍🚀", perk: "Low-Gravity Gliding Jump & Slow Fall", cost: 450 },
  speedy: { id: "speedy", name: "Speedy Girl", icon: "⚡", perk: "Instant Turbo Rocket Start & Sparkle Trail", cost: 500 },
  golden: { id: "golden", name: "Golden King", icon: "👑", perk: "+1 Extra Coin on Every Pickup", cost: 600 },
  titan: { id: "titan", name: "Robo Titan", icon: "🛡️", perk: "Armor plating absorbs 1 crash every 25s!", cost: 750 },
  phoenix: { id: "phoenix", name: "Solar Phoenix", icon: "🦅", perk: "Starts every run with 1 Free Auto-Revive!", cost: 900 },
  dino: { id: "dino", name: "Robo Dino", icon: "🦖", perk: "Stomp shockwave & double Coin Frenzy bonus!", cost: 1100 },
};

let unlockedChars = safeJsonParse(localStorage.getItem("asbilyUnlockedChars"), ["classic"]);
let currentChar = localStorage.getItem("asbilyCurrentChar") || "classic";

function saveCharacters() {
  localStorage.setItem("asbilyUnlockedChars", JSON.stringify(unlockedChars));
  localStorage.setItem("asbilyCurrentChar", currentChar);
}

// PETS & DRONES
const PETS = {
  none: { id: "none", name: "No Pet", icon: "🚫", perk: "Run solo without companion", cost: 0 },
  drone: { id: "drone", name: "Zap-Drone Bot", icon: "🛸", perk: "Hovers overhead & tractor-beams distant coins!", cost: 250 },
  dragon: { id: "dragon", name: "Baby Drake", icon: "🐉", perk: "Breathes fireball blasts that vaporize obstacles to save you!", cost: 350 },
  kitty: { id: "kitty", name: "Cyber Kitty", icon: "🐱", perk: "Generates lucky bonus coins & +20% shield duration", cost: 300 },
  puppy: { id: "puppy", name: "Robo Pup", icon: "🐶", perk: "+50% spawn rate of Mystery Boxes & Power-Ups!", cost: 300 },
  fox: { id: "fox", name: "Mystic Fox", icon: "🦊", perk: "Double XP Aura & Crystal Magnetism", cost: 400 },
  penguin: { id: "penguin", name: "Frost Penguin", icon: "🐧", perk: "Extended Slide Duration & Ice Shield", cost: 350 },
  phoenix: { id: "phoenix", name: "Cosmic Phoenix", icon: "🕊️", perk: "Grants 1 Extra Auto-Revive with Fiery Wings", cost: 500 }
};

let unlockedPets = safeJsonParse(localStorage.getItem("asbilyUnlockedPets"), ["none"]);
let currentPet = localStorage.getItem("asbilyCurrentPet") || "none";

function savePets() {
  localStorage.setItem("asbilyUnlockedPets", JSON.stringify(unlockedPets));
  localStorage.setItem("asbilyCurrentPet", currentPet);
}

// TRAILS
const TRAILS = {
  cyan: { id: "cyan", name: "Neon Cyan Glow", color: "#00f0ff" },
  fire: { id: "fire", name: "Neon Fire Trail", color: "#f97316" },
  sparkle: { id: "sparkle", name: "Sparkle Lightning", color: "#fbbf24" },
  rainbow: { id: "rainbow", name: "Rainbow Prism", color: "#ec4899" },
  golden: { id: "golden", name: "Golden Star", color: "#ffd700" },
  matrix: { id: "matrix", name: "Matrix Code", color: "#10b981" },
  galaxy: { id: "galaxy", name: "Galaxy Starlight", color: "#818cf8" },
  plasma: { id: "plasma", name: "Plasma Violet", color: "#c084fc" },
  ice: { id: "ice", name: "Glacial Frost", color: "#38bdf8" }
};
let currentTrail = localStorage.getItem("asbilyCurrentTrail") || "cyan";
function saveTrail() {
  localStorage.setItem("asbilyCurrentTrail", currentTrail);
}

// HOVERBOARD
let hoverboardCount = Number(localStorage.getItem("asbilyHoverboards") || 2);
let hoverboardActive = false;
let hoverboardTimer = 0;

function saveHoverboards() {
  localStorage.setItem("asbilyHoverboards", hoverboardCount);
}

// JETPACK & TITAN
let jetpackActive = false;
let jetpackTimer = 0;
let titanActive = false;
let titanTimer = 0;
let titanArmorCooldown = 0;

// LUCKY SPIN WHEEL
let lastSpinTime = Number(localStorage.getItem("asbilyLastSpinTime") || 0);

// 7-DAY LOGIN REWARDS
const DAILY_REWARDS = [
  { day: 1, type: "coins", val: 100, icon: "🪙", text: "100 Coins" },
  { day: 2, type: "board", val: 2, icon: "🛹", text: "2 Hoverboards" },
  { day: 3, type: "coins", val: 250, icon: "🪙", text: "250 Coins" },
  { day: 4, type: "mystery", val: 1, icon: "🎁", text: "Mystery Box" },
  { day: 5, type: "coins", val: 500, icon: "🪙", text: "500 Coins" },
  { day: 6, type: "boost", val: 1, icon: "⚡", text: "Super Booster" },
  { day: 7, type: "jackpot", val: 1000, icon: "💎", text: "1,000 COINS JACKPOT!" }
];
let dailyLoginDay = Number(localStorage.getItem("asbilyDailyDay") || 1);
let lastDailyClaimDate = localStorage.getItem("asbilyLastDailyDate") || "";

function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

// 🎯 DAILY QUESTS (3 Active Quests)
const DAILY_QUESTS_KEY = "asbilyDailyQuestsData";
let dailyQuests = [];

function initDailyQuests() {
  const todayKey = getTodayDateKey();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(DAILY_QUESTS_KEY) || "null");
  } catch {}
  if (saved && saved.date === todayKey && Array.isArray(saved.quests) && saved.quests.length === 3) {
    dailyQuests = saved.quests;
  } else {
    dailyQuests = [
      { id: "dq1", title: "এক গেমে ৮০টি কয়েন নাও", desc: "Collect 80 coins in a single run", target: 80, progress: 0, type: "run_coins", reward: 200, trophies: 1, claimed: false },
      { id: "dq2", title: "একটানা ৩টি স্লাইড করো", desc: "Perform 3 obstacle slides in one run", target: 3, progress: 0, type: "run_slides", reward: 150, trophies: 1, claimed: false },
      { id: "dq3", title: "কোনো আঘাত ছাড়া ১২০০ মিটার যাও", desc: "Reach 1,200m without taking any damage", target: 1200, progress: 0, type: "clean_dist", reward: 350, trophies: 2, claimed: false }
    ];
    saveDailyQuests();
  }
}

function saveDailyQuests() {
  localStorage.setItem(DAILY_QUESTS_KEY, JSON.stringify({
    date: getTodayDateKey(),
    quests: dailyQuests
  }));
}

// 👹 CHASER MONSTER / BOSS RUSH
let chaserActive = false;
let chaserDistance = 180; // pixels behind player (danger: <70, catch: <=26)
let chaserRunDist = 0;    // meters survived against boss
const CHASER_TARGET_DIST = 300; // survive 300m to outrun boss
let lastChaserSpawnDist = 0;
let cleanRunDistance = 0;
let consecutiveSlides = 0;
let runJumpsCount = 0;
let outrunBossCount = Number(localStorage.getItem("asbilyOutrunBoss") || 0);

// JUKEBOX SOUNDTRACKS
const JUKEBOX_TRACKS = [
  { id: "synthwave", name: "Cyber Synthwave", style: "80s Retro Melody", icon: "🌆" },
  { id: "techno", name: "Fast Beat / Techno", style: "High-BPM Energy", icon: "⚡" },
  { id: "chiptune", name: "Retro Arcade", style: "8-Bit Square Wave Chiptune", icon: "👾" },
  { id: "lofi", name: "Chill Runner", style: "Smooth Lo-Fi Mellow Beats", icon: "🌙" }
];
let activeMusicTrack = localStorage.getItem("asbilyMusicTrack") || "synthwave";
function saveMusicTrack() {
  localStorage.setItem("asbilyMusicTrack", activeMusicTrack);
}

// Achievements
let claimedAchievements = safeJsonParse(localStorage.getItem("asbilyClaimedAchievements"), []);
function saveAchievements() {
  localStorage.setItem("asbilyClaimedAchievements", JSON.stringify(claimedAchievements));
  localStorage.setItem("asbilyOutrunBoss", outrunBossCount);
}

// Lifetime Missions
const MISSIONS_LIST = [
  { target: 10, type: "coins", desc: "Collect 10 coins", reward: 60 },
  { target: 400, type: "distance", desc: "Run 400 meters", reward: 80 },
  { target: 2, type: "powerups", desc: "Collect 2 power-ups", reward: 100 },
  { target: 3, type: "combo", desc: "Reach Combo x3", reward: 120 },
  { target: 30, type: "coins", desc: "Collect 30 coins", reward: 150 },
  { target: 1000, type: "distance", desc: "Run 1,000 meters", reward: 200 },
  { target: 4, type: "level", desc: "Reach Level 4", reward: 250 },
  { target: 50, type: "coins", desc: "Collect 50 coins in a run", reward: 300 },
  { target: 2500, type: "distance", desc: "Run 2,500 meters", reward: 400 }
];
let missionIndex = Number(localStorage.getItem("asbilyMissionIdx") || 0);

/* =========================================================
   BIOMES & STAGES
========================================================= */
const BIOMES = [
  { level: 1, name: "CYBER CITY", subtitle: "Dawn Metropolis 🏙️", theme: "city", weather: "rain", skyTop: "#0f172a", skyBottom: "#1e1b4b", groundColor: "#020617", floorColor: "#090d16", markColor: "#00f0ff", sunColor: "#00f0ff", creature: "Security Drone" },
  { level: 2, name: "SUNSET SKYLINE", subtitle: "Sunset Metropolis 🌇", theme: "sunset", weather: "fog", skyTop: "#ea580c", skyBottom: "#f43f5e", groundColor: "#1e1b4b", floorColor: "#2e1065", markColor: "#e879f9", sunColor: "#fde047", creature: "Cyber Hover-Bot" },
  { level: 3, name: "DESERT RUINS", subtitle: "Ancient Pyramids 🏜️", theme: "desert", weather: "sand", skyTop: "#f59e0b", skyBottom: "#fef3c7", groundColor: "#78350f", floorColor: "#d97706", markColor: "#fef3c7", sunColor: "#f59e0b", creature: "Ancient Sphinx Probe" },
  { level: 4, name: "ANCIENT JUNGLE", subtitle: "Forbidden Rainforest 🌴", theme: "jungle", weather: "rain", skyTop: "#064e3b", skyBottom: "#022c22", groundColor: "#047857", floorColor: "#065f46", markColor: "#34d399", sunColor: "#10b981", creature: "Jungle Sentinel Bot" },
  { level: 5, name: "VOLCANO FORGE", subtitle: "Magma Caverns 🌋", theme: "volcano", weather: "embers", skyTop: "#450a0a", skyBottom: "#991b1b", groundColor: "#f97316", floorColor: "#290808", markColor: "#fbbf24", sunColor: "#f97316", creature: "Flying Firebat" },
  { level: 6, name: "SNOWY MOUNTAIN", subtitle: "Frozen Alpine Peaks ❄️", theme: "snow", weather: "snow", skyTop: "#0284c7", skyBottom: "#e0f2fe", groundColor: "#0c4a6e", floorColor: "#38bdf8", markColor: "#ffffff", sunColor: "#e0f2fe", creature: "Frost Yeti Bot" },
  { level: 7, name: "NEON CYBERPUNK", subtitle: "Night Cyber Grid 🌆", theme: "city", weather: "rain", skyTop: "#09090b", skyBottom: "#18181b", groundColor: "#000000", floorColor: "#0f172a", markColor: "#ec4899", sunColor: "#00f0ff", creature: "Cyber Enforcer" },
  { level: 8, name: "QUANTUM MATRIX", subtitle: "Digital Dimension 🟩", theme: "matrix", weather: "matrix", skyTop: "#022c22", skyBottom: "#064e3b", groundColor: "#10b981", floorColor: "#022c22", markColor: "#34d399", sunColor: "#10b981", creature: "Glitch Sentinel" },
  { level: 9, name: "COSMIC NEBULA", subtitle: "Zero-Gravity Orbit 🌌", theme: "space", weather: "stars", skyTop: "#09090b", skyBottom: "#311042", groundColor: "#38bdf8", floorColor: "#0f172a", markColor: "#a855f7", sunColor: "#38bdf8", creature: "Alien Seeker Probe" },
  { level: 10, name: "ALIEN WORLD", subtitle: "Extraterrestrial Realm 🪐", theme: "space", weather: "stars", skyTop: "#2e1065", skyBottom: "#4c1d95", groundColor: "#d946ef", floorColor: "#581c87", markColor: "#a855f7", sunColor: "#f43f5e", creature: "Overlord Goliath" }
];

function getBiome(lvl) {
  const idx = Math.min(BIOMES.length - 1, Math.max(0, lvl - 1));
  return BIOMES[idx];
}

/* =========================================================
   CACHED DOM ELEMENTS (ZERO REFLOW JANK)
========================================================= */
const dom = {
  score: $("score"),
  coins: $("coins"),
  level: $("level"),
  hudBiome: $("hudBiome"),
  lives: $("lives"),
  hudHoverboardBtn: $("hudHoverboardBtn"),
  hudHoverboardCount: $("hudHoverboardCount"),
  hoverboardPower: $("hoverboardPower"),
  hoverboardTimer: $("hoverboardTimer"),
  jetpackPower: $("jetpackPower"),
  jetpackTimer: $("jetpackTimer"),
  titanPower: $("titanPower"),
  titanTimer: $("titanTimer"),
  shieldPower: $("shieldPower"),
  shieldTimer: $("shieldTimer"),
  magnetPower: $("magnetPower"),
  magnetTimer: $("magnetTimer"),
  boostPower: $("boostPower"),
  boostTimer: $("boostTimer"),
  slowPower: $("slowPower"),
  slowTimer: $("slowTimer"),
  hudCombo: $("hudCombo"),
  comboText: $("comboText"),
  missionText: $("missionText"),
  missionProgress: $("missionProgress"),
  bestScore: $("bestScore"),
  bestDistance: $("bestDistance"),
  totalCoins: $("totalCoins"),
  spinBadge: $("spinBadge"),
  dailyBadge: $("dailyBadge"),
  chaserHud: $("chaserHud"),
  chaserHudDist: $("chaserHudDist"),
  chaserHudStatus: $("chaserHudStatus"),
  chaserProgressFill: $("chaserProgressFill"),
  hudMusicBtn: $("hudMusicBtn"),
  hudMusicIcon: $("hudMusicIcon"),
  bossHud: $("bossHud"),
  bossAvatar: $("bossAvatar"),
  bossName: $("bossName"),
  bossHpText: $("bossHpText"),
  bossHpFill: $("bossHpFill"),
  timeAttackHud: $("timeAttackHud"),
  timeAttackSec: $("timeAttackSec"),
  freezePower: $("freezePower"),
  freezeTimer: $("freezeTimer"),
  doubleScorePower: $("doubleScorePower"),
  doubleScoreTimer: $("doubleScoreTimer")
};

let lastScore = -1;
let lastCoins = -1;
let lastLevel = -1;
let lastLives = -1;
let lastBiomeName = "";
let lastCombo = -1;
let lastShieldSec = -1;
let lastMagnetSec = -1;
let lastBoostSec = -1;
let lastSlowSec = -1;
let lastMissionPct = -1;

/* =========================================================
   GAME ENGINE STATE
========================================================= */
// --- MASTER FEATURE STATE ---
let freezeTimer = 0;
let doubleScoreTimer = 0;
let timeAttackRemaining = 90;
let timeAttackInterval = null;

// Boss Battle System
let bossActive = false;
let bossHp = 100;
let bossMaxHp = 100;
let bossType = "mech"; // "mech", "dragon", "alien", "golem"
let bossX = 0;
let bossY = 0;
let bossAttackTimer = 0;
let bossProjectiles = [];

function spawnBoss(type = "mech") {
  bossActive = true;
  bossType = type;
  bossHp = 100;
  bossMaxHp = 100;
  bossAttackTimer = 180;
  bossProjectiles = [];
  bossX = window.innerWidth - 140;
  bossY = groundY - 110;

  if (dom.bossHud) dom.bossHud.classList.remove("hidden");
  $("missionBox")?.classList.add("hidden");
  if (dom.bossAvatar) dom.bossAvatar.textContent = type === "dragon" ? "🐲" : (type === "alien" ? "👽" : "🤖");
  if (dom.bossName) dom.bossName.textContent = type === "dragon" ? "MAGMA DRAKE BOSS" : (type === "alien" ? "ALIEN OVERLORD" : "CYBER MECH TITAN");
  if (dom.bossHpText) dom.bossHpText.textContent = bossHp + " / " + bossMaxHp + " HP";
  if (dom.bossHpFill) dom.bossHpFill.style.width = "100%";

  soundBossRoar();
  triggerScreenShake();
  showAlert("⚠️ BOSS ENGAGED!", "Defeat the " + (type === "dragon" ? "Drake Dragon" : "Cyber Mech") + "! Dodge projectile attacks & strike back!");
}

function damageBoss(amount) {
  if (!bossActive) return;
  bossHp = Math.max(0, bossHp - amount);
  if (dom.bossHpText) dom.bossHpText.textContent = bossHp + " / " + bossMaxHp + " HP";
  if (dom.bossHpFill) dom.bossHpFill.style.width = Math.round((bossHp / bossMaxHp) * 100) + "%";
  createParticles(bossX + 40, bossY + 40, 16, "#ef4444");
  soundSmash();

  if (bossHp <= 0) {
    defeatBoss();
  }
}

function defeatBoss() {
  bossActive = false;
  if (dom.bossHud) dom.bossHud.classList.add("hidden");
  $("missionBox")?.classList.remove("hidden");
  totalCoins += 500;
  hoverboardCount += 1;
  saveHoverboards();
  localStorage.setItem("asbilyTotalCoins", totalCoins);
  addPlayerXp(350);
  outrunBossCount++;
  saveAchievements();
  soundLevelUp();
  triggerScreenShake();
  createParticles(bossX + 40, bossY + 40, 45, "#ffd700");
  addFloatingText("🎉 BOSS SLAIN! +500 🪙 +350 XP", player.x, player.y - 45, "#ffd700");
  showAlert("Victory!", "You conquered the Boss! Dropped a Legendary Treasure Chest (+500 🪙, +1 🛹, +350 XP)!");
}

function updateBoss(ts = 1.0, pRect = null) {
  if (!bossActive) return;
  const hitbox = pRect || getPlayerHitbox();
  bossX = window.innerWidth - 130 + Math.sin(frame * 0.08) * 20;
  bossY = groundY - 110 + Math.sin(frame * 0.12) * 15;

  bossAttackTimer -= ts;
  if (bossAttackTimer <= 0) {
    bossAttackTimer = 160 + Math.random() * 80;
    // Launch boss projectile (fireball or plasma orb)
    bossProjectiles.push({
      x: bossX,
      y: groundY - 35 - Math.random() * 55,
      vx: -6.5 - speed * 0.35,
      radius: 14,
      type: bossType === "dragon" ? "fireball" : "laser"
    });
    soundBossRoar();
    addFloatingText("⚠️ INCOMING ATTACK!", bossX - 20, bossY - 15, "#ef4444");
  }

  // Update projectiles
  for (let i = bossProjectiles.length - 1; i >= 0; i--) {
    const p = bossProjectiles[i];
    p.x += p.vx * ts;

    // Check collision with player using circle-to-box collision with accurate player hitbox
    if (circleCollision(p, hitbox)) {
      bossProjectiles.splice(i, 1);
      if (hoverboardActive) {
        hoverboardActive = false;
        hoverboardTimer = 0;
        soundSmash();
        triggerScreenShake();
        addFloatingText("🛹 BOARD SAVED YOU!", player.x, player.y - 30, "#10b981");
      } else if (shieldTimer > 0) {
        shieldTimer = 0;
        soundShieldBreak();
        triggerScreenShake();
        addFloatingText("SHIELD BROKEN!", player.x, player.y - 30, "#ef4444");
      } else {
        lives--;
        cleanDodgeStreak = 0;
        cleanRunDistance = 0;
        soundHit();
        triggerScreenShake();
        vibrate(80);
        addFloatingText("💥 BOSS BLAST! -1 LIFE", player.x, player.y - 30, "#ef4444");
        if (lives <= 0) {
          endGame();
          return;
        }
      }
      continue;
    }

    // Clean dodging projectiles damages boss!
    if (!p.dodged && p.x < player.x - 30) {
      p.dodged = true;
      damageBoss(15);
      addFloatingText("🎯 CLEAN DODGE! -15 BOSS HP", player.x, player.y - 35, "#38bdf8");
    }

    if (p.x < -50) {
      bossProjectiles.splice(i, 1);
    }
  }

  // Companion pet attacks boss!
  if (currentPet === "drone" && frame % 120 === 0) {
    damageBoss(6);
    createParticles(bossX + 30, bossY + 30, 8, "#00f0ff");
  } else if (currentPet === "dragon" && frame % 150 === 0) {
    damageBoss(18);
    createParticles(bossX + 30, bossY + 30, 14, "#f97316");
    soundSmash();
    addFloatingText("🐲 DRAKE STRIKE! -18 HP", bossX, bossY - 20, "#f97316");
  }
}

function drawBoss() {
  if (!bossActive) return;

  ctx.save();
  // Draw projectiles
  for (let p of bossProjectiles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    if (p.type === "fireball") {
      ctx.fillStyle = "#f97316";
      ctx.shadowColor = "#f97316";
    } else {
      ctx.fillStyle = "#ef4444";
      ctx.shadowColor = "#ef4444";
    }
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Draw Boss Chassis
  const bx = bossX;
  const by = bossY;
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath();
  ctx.ellipse(bx + 40, groundY - 2, 45, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  if (bossType === "dragon") {
    ctx.font = "60px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🐲", bx + 40, by + 50);
  } else if (bossType === "alien") {
    ctx.font = "60px Arial";
    ctx.textAlign = "center";
    ctx.fillText("👽", bx + 40, by + 50);
  } else {
    // Cyber Titan Mech
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(bx + 10, by + 10, 60, 65);
    ctx.fillStyle = "#334155";
    ctx.fillRect(bx + 18, by + 18, 44, 25);
    // Glowing eye visor
    ctx.fillStyle = "#ef4444";
    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = 14;
    ctx.fillRect(bx + 24, by + 24, 32, 8);
    ctx.shadowBlur = 0;
    // Shoulder blasters
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(bx + 4, by + 5, 12, 22);
    ctx.fillRect(bx + 64, by + 5, 12, 22);
  }

  ctx.restore();
}

let gameRunning = false;
let paused = false;
let gameOverState = false;
let animationId = null;

let frame = 0;
let score = 0;
let coins = 0;
let level = 1;
let currentBiome = BIOMES[0];
let lives = 3;
let maxLives = 3;
let distance = 0;
let speed = 4.5;

// Powerup Timers
let shieldTimer = 0;
let shieldHitsRemaining = 1;
let magnetTimer = 0;
let boostTimer = 0;
let slowTimer = 0;

let hasRevivedThisRun = false;
let comboMultiplier = 1;
let comboTimer = 0;

let jumpCount = 0;
let runPowerupsCollected = 0;
let cleanDodgeStreak = 0;

let groundY = 0;
let dayTime = 0;

let obstacles = [];
let coinsObjects = [];
let powerupItems = [];
let heartItems = [];
let mysteryBoxes = [];
let particles = [];
let floatingTexts = [];
let weatherParticles = [];
let lightningFlash = 0;

let lastObstacleType = "none";
let lastObstacleSpawnFrame = -100;

// Gradient Cache
const gradientCache = new Map();

function getCachedSkyGradient(biome, height) {
  const key = `${biome.theme}_${height}`;
  let grad = gradientCache.get(key);
  if (!grad && ctx) {
    grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, biome.skyTop);
    grad.addColorStop(1, biome.skyBottom);
    gradientCache.set(key, grad);
  }
  return grad;
}

/* =========================================================
   PLAYER DEFINITION
========================================================= */
const player = {
  x: 100,
  y: 0,
  width: 42,
  height: 55,
  velocityY: 0,
  gravity: 0.75,
  jumpPower: -14,
  jumping: false,
  sliding: false,
  gliding: false,
  animation: 0,
  lane: 1,
  targetX: 100
};

/* =========================================================
   SYNTHESIZER SOUND ENGINE (Web Audio API)
========================================================= */
let audioCtx = null;
let bgmInterval = null;

function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// Global mobile & desktop audio unlocker on first user gesture
const unlockAudioContext = () => {
  initAudio();
  window.removeEventListener("pointerdown", unlockAudioContext);
  window.removeEventListener("keydown", unlockAudioContext);
  window.removeEventListener("touchstart", unlockAudioContext);
};
window.addEventListener("pointerdown", unlockAudioContext, { passive: true });
window.addEventListener("keydown", unlockAudioContext, { passive: true });
window.addEventListener("touchstart", unlockAudioContext, { passive: true });

function playTone(freq, type = "sine", duration = 0.08, startVol = 0.05, endVol = 0.001) {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;

  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(startVol, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, endVol), now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch {}
}

function soundJump() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = "sine";
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.12);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch {}
}

function soundDoubleJump() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.15);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch {}
}

function soundSlide() {
  playTone(210, "triangle", 0.08, 0.04);
}

function soundCoin() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [1046, 1318].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.045);
      gain.gain.setValueAtTime(0.04, now + i * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.08);
    });
  } catch {}
}

function soundHeart() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [400, 600, 800].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.06);
      gain.gain.setValueAtTime(0.07, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.12);
    });
  } catch {}
}

function soundSlow() {
  playTone(180, "sawtooth", 0.25, 0.05);
}

function soundPowerup() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [523, 659, 784, 1046].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now + i * 0.06);
      gain.gain.setValueAtTime(0.06, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.12);
    });
  } catch {}
}

function soundSmash() {
  playTone(160, "square", 0.14, 0.08);
}

function soundHit() {
  playTone(120, "sawtooth", 0.18, 0.08);
}

function soundShieldBreak() {
  playTone(300, "square", 0.2, 0.06);
}

function soundLevelUp() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [523, 659, 784, 1046, 1318].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now + i * 0.07);
      gain.gain.setValueAtTime(0.07, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.15);
    });
  } catch {}
}

function soundGameOver() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    [440, 392, 349, 261].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, now + i * 0.1);
      gain.gain.setValueAtTime(0.05, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.15);
    });
  } catch {}
}

function soundClick() {
  playTone(600, "sine", 0.04, 0.03);
}

/* Multi-Track Background Synthesizer */
let bgmStep = 0;
const TRACK_DATA = {
  synthwave: {
    tempo: 190,
    wave: "sine",
    gain: 0.014,
    notes: [261.63, 329.63, 392.00, 523.25, 220.00, 261.63, 329.63, 440.00, 174.61, 220.00, 261.63, 349.23, 196.00, 246.94, 293.66, 392.00]
  },
  techno: {
    tempo: 135,
    wave: "triangle",
    gain: 0.018,
    notes: [130.81, 130.81, 261.63, 196.00, 130.81, 130.81, 329.63, 261.63, 146.83, 146.83, 293.66, 220.00, 164.81, 196.00, 246.94, 329.63]
  },
  chiptune: {
    tempo: 155,
    wave: "square",
    gain: 0.010,
    notes: [329.63, 329.63, 261.63, 329.63, 392.00, 196.00, 261.63, 196.00, 164.81, 220.00, 246.94, 293.66, 329.63, 261.63, 220.00, 196.00]
  },
  lofi: {
    tempo: 240,
    wave: "sine",
    gain: 0.016,
    notes: [220.00, 261.63, 329.63, 392.00, 196.00, 246.94, 293.66, 349.23, 174.61, 220.00, 261.63, 329.63, 164.81, 196.00, 246.94, 293.66]
  }
};

function startBGM() {
  stopBGM();
  if (!musicEnabled) return;

  const track = TRACK_DATA[activeMusicTrack] || TRACK_DATA.synthwave;

  bgmInterval = setInterval(() => {
    if (!gameRunning || paused || !musicEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const freq = track.notes[bgmStep % track.notes.length];
      bgmStep++;

      if (freq <= 0) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;

      osc.type = track.wave;
      osc.frequency.setValueAtTime(freq, now);

      const noteDuration = (track.tempo / 1000) * 0.85;
      gain.gain.setValueAtTime(track.gain, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + noteDuration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + noteDuration);
    } catch {}
  }, (TRACK_DATA[activeMusicTrack] || TRACK_DATA.synthwave).tempo);
}

function stopBGM() {
  if (bgmInterval) {
    clearInterval(bgmInterval);
    bgmInterval = null;
  }
}

function cycleMusicTrack() {
  const ids = JUKEBOX_TRACKS.map(t => t.id);
  const currIdx = ids.indexOf(activeMusicTrack);
  const nextIdx = (currIdx + 1) % ids.length;
  activeMusicTrack = ids[nextIdx];
  saveMusicTrack();
  if (musicEnabled) startBGM();
  const track = JUKEBOX_TRACKS[nextIdx];
  if (dom.hudMusicIcon) dom.hudMusicIcon.textContent = track.icon;
  addFloatingText("🎵 " + track.name, player.x, player.y - 35, "#38bdf8");
}

function soundThunder() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 0.9);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  } catch {}
}

function soundBossRoar() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.7);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.75);
  } catch {}
}

function vibrate(ms) {
  if ("vibrate" in navigator) {
    navigator.vibrate(ms);
  }
}

function triggerScreenShake() {
  if (!screenShakeEnabled) return;
  const app = $("app");
  if (!app) return;
  app.classList.remove("shake");
  void app.offsetWidth;
  app.classList.add("shake");
}

/* =========================================================
   CANVAS RESIZE, ORIENTATION & MULTI-DEVICE DPI SCALING
========================================================= */
let isLandscape = window.innerWidth > window.innerHeight;

function resizeCanvas() {
  if (!canvas || !ctx) return;

  const dpr = perfMode === "battery" ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  isLandscape = window.innerWidth > window.innerHeight;

  // Responsive ground height depending on screen aspect ratio & orientation:
  // Compact landscape phone (height < 540): 68px from bottom to allow generous jumping clearance
  // Portrait or tablet / TV: 95px from bottom
  const prevGroundY = groundY;
  groundY = window.innerHeight - (isLandscape && window.innerHeight < 540 ? 68 : 95);

  // Responsive player anchor & lane system:
  // Scales smoothly across small mobile (360px), tablet (768px), and 4K TV (3840px)
  const baseAnchorX = Math.max(50, Math.min(window.innerWidth * (isLandscape ? 0.14 : 0.18), 220));
  const laneOffset = isLandscape ? 45 : 38;
  player.targetX = baseAnchorX + (player.lane - 1) * laneOffset;
  player.x = player.targetX;

  // If character was grounded, smoothly stick to new ground level
  if (!player.jumping || player.y >= groundY - player.height) {
    player.y = groundY - player.height;
    if (!player.jumping) player.velocityY = 0;
  } else if (prevGroundY && player.y) {
    // Relative shift during mid-jump orientation flip
    player.y += (groundY - prevGroundY);
  }

  gradientCache.clear();
}

function changeLane(dir) {
  if (!gameRunning || paused) return;
  const newLane = Math.max(0, Math.min(2, player.lane + dir));
  if (newLane !== player.lane) {
    player.lane = newLane;
    const isLand = window.innerWidth > window.innerHeight;
    const baseAnchorX = Math.max(50, Math.min(window.innerWidth * (isLand ? 0.14 : 0.18), 220));
    const laneOffset = isLand ? 45 : 38;
    player.targetX = baseAnchorX + (player.lane - 1) * laneOffset;
    vibrate(12);
  }
}

let resizeRafId = null;
function debouncedResize() {
  if (resizeRafId) cancelAnimationFrame(resizeRafId);
  resizeRafId = requestAnimationFrame(() => {
    resizeCanvas();
    resizeRafId = null;
  });
}

window.addEventListener("resize", debouncedResize, { passive: true });
window.addEventListener("orientationchange", () => {
  setTimeout(resizeCanvas, 50);
  setTimeout(resizeCanvas, 180);
}, { passive: true });

if (window.screen && window.screen.orientation) {
  window.screen.orientation.addEventListener("change", () => {
    setTimeout(resizeCanvas, 50);
    setTimeout(resizeCanvas, 180);
  }, { passive: true });
}

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", debouncedResize, { passive: true });
}

// Mobile-friendly Page Visibility API: Auto-pause when user minimizes or switches apps
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (gameRunning && !paused) {
      togglePause();
    }
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }
  } else {
    if (audioCtx && audioCtx.state === "suspended" && !paused) {
      audioCtx.resume().catch(() => {});
    }
  }
});

resizeCanvas();

/* =========================================================
   SCREENS & MENU
========================================================= */
function hideAllScreens() {
  $("quickMenu")?.classList.add("hidden");
  $("loadingScreen")?.classList.add("hidden");
  $("menuScreen")?.classList.add("hidden");
  $("pauseScreen")?.classList.add("hidden");
  $("gameOverScreen")?.classList.add("hidden");
  $("levelUpBanner")?.classList.add("hidden");
}

function showMenu() {
  hideAllScreens();
  stopBGM();
  $("menuScreen")?.classList.remove("hidden");
  updateMenuStats();
}

function updateMenuStats() {
  if (dom.bestScore) dom.bestScore.textContent = bestScore;
  if (dom.bestDistance) dom.bestDistance.textContent = Math.floor(bestDistance) + "m";
  if (dom.totalCoins) dom.totalCoins.textContent = totalCoins;
  updateUpgradeBadge();
  updateSpinBadge();
  updateDailyBadge();
  updateProfileUI();
}

function updateDailyBadge() {
  const badge = $("dailyBadge");
  if (!badge) return;
  const isClaimedToday = (lastDailyClaimDate === getTodayDateKey());
  if (isClaimedToday) {
    badge.textContent = "DAY " + dailyLoginDay + " ✓";
    badge.style.background = "#10b981";
  } else {
    badge.textContent = "DAY " + dailyLoginDay + " FREE";
    badge.style.background = "#8b5cf6";
  }
}

function startLoading() {
  const duration = 3000; // Exactly 3 seconds (00–03 seconds)
  const startTime = Date.now();
  let completed = false;

  const finishLoading = () => {
    if (completed) return;
    completed = true;
    if (timer) clearInterval(timer);
    if ($("loadingBar")) $("loadingBar").style.width = "100%";
    if ($("loadingText")) $("loadingText").textContent = "Ready!";
    showMenu();
  };

  const timer = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(100, Math.floor((elapsed / duration) * 100));

    if ($("loadingBar")) $("loadingBar").style.width = progress + "%";
    if ($("loadingText")) $("loadingText").textContent = "Loading... " + progress + "%";

    if (elapsed >= duration) {
      finishLoading();
    }
  }, 50);

  // Guaranteed removal at exactly 3000ms regardless of ad or network state
  setTimeout(finishLoading, duration);
}

/* =========================================================
   GAME START / RESET / RESUME / REVIVE
========================================================= */
function calculateMaxLives() {
  let base = 2 + (upgrades.maxLives || 1);
  if (difficulty === "casual") base += 1;
  return base;
}

function resetGame(startStage = (typeof selectedStartBiome !== "undefined" ? selectedStartBiome : 1)) {
  score = 0;
  coins = 0;
  level = Math.max(1, startStage);
  currentBiome = getBiome(level);
  maxLives = calculateMaxLives();
  lives = maxLives;
  distance = (level - 1) * 500;
  // Rebalanced gentle starting speed
  speed = difficulty === "hardcore" ? 5.2 : (difficulty === "casual" ? 4.0 : 4.5);
  frame = 0;

  shieldTimer = 0;
  shieldHitsRemaining = upgrades.shield >= 4 ? 2 : 1;
  magnetTimer = 0;
  boostTimer = 0;
  slowTimer = 0;
  freezeTimer = 0;
  doubleScoreTimer = 0;
  hoverboardActive = false;
  hoverboardTimer = 0;
  jetpackActive = false;
  jetpackTimer = 0;
  titanActive = false;
  titanTimer = 0;
  titanArmorCooldown = 0;
  bossActive = false;
  bossProjectiles = [];
  timeAttackRemaining = 90;
  if (dom.bossHud) dom.bossHud.classList.add("hidden");
  if (dom.timeAttackHud) {
    if (gameMode === "timeattack") {
      dom.timeAttackHud.classList.remove("hidden");
      if (dom.timeAttackSec) dom.timeAttackSec.textContent = "90s";
    } else {
      dom.timeAttackHud.classList.add("hidden");
    }
  }
  weatherParticles = [];
  lightningFlash = 0;

  comboMultiplier = 1;
  comboTimer = 0;
  jumpCount = 0;
  runPowerupsCollected = 0;
  cleanDodgeStreak = 0;
  hasRevivedThisRun = false;
  lastObstacleType = "none";
  lastObstacleSpawnFrame = -100;

  obstacles = [];
  coinsObjects = [];
  powerupItems = [];
  heartItems = [];
  mysteryBoxes = [];
  particles = [];
  floatingTexts = [];

  lastScore = -1;
  lastCoins = -1;
  lastLevel = -1;
  lastLives = -1;
  lastBiomeName = "";
  lastCombo = -1;

  player.x = Math.max(50, window.innerWidth * 0.16);
  player.y = groundY - player.height;
  player.velocityY = 0;
  player.jumping = false;
  player.sliding = false;
  player.gliding = false;
  player.animation = 0;

  dayTime = 0;
  cleanRunDistance = 0;
  consecutiveSlides = 0;
  runJumpsCount = 0;
  chaserActive = (gameMode === "bossrush");
  chaserDistance = 180;
  chaserRunDist = 0;
  lastChaserSpawnDist = 0;
  if (dom.chaserHud) {
    if (chaserActive) {
      dom.chaserHud.classList.remove("hidden");
    } else {
      dom.chaserHud.classList.add("hidden");
    }
  }

  // Character unique start abilities:
  if (currentChar === "speedy") {
    boostTimer = 600; // 10s instant turbo rocket speed boost!
    addFloatingText("⚡ SPEEDY TURBO START!", player.x, player.y - 35, "#facc15");
  } else if (currentChar === "ninja") {
    addFloatingText("🥷 TRIPLE JUMP READY!", player.x, player.y - 35, "#ef4444");
  } else if (currentChar === "astronaut") {
    addFloatingText("👨‍🚀 LOW-GRAVITY READY!", player.x, player.y - 35, "#38bdf8");
  } else if (currentChar === "cyber") {
    addFloatingText("🤖 AUTO-MAGNET ONLINE!", player.x, player.y - 35, "#00f0ff");
  }

  // Headstart upgrade perk!
  if (upgrades.headstart) {
    distance = 250;
    score = 300;
    coins = 35;
    shieldTimer = 240;
    addFloatingText("🚀 ROCKET HEADSTART!", player.x, player.y - 30, "#ffd700");
  }
}

let lastFrameTime = performance.now();

function startGame() {
  initAudio();
  resetGame();

  gameRunning = true;
  paused = false;
  gameOverState = false;

  hideAllScreens();

  $("hud")?.classList.remove("hidden");
  $("controls")?.classList.remove("hidden");
  $("powerups")?.classList.remove("hidden");
  $("missionBox")?.classList.remove("hidden");

  updateUI(true);
  cancelAnimationFrame(animationId);
  lastFrameTime = performance.now();
  gameLoop();
  startBGM();
}

function pauseGame() {
  if (!gameRunning) return;
  paused = true;
  $("pauseScreen")?.classList.remove("hidden");
}

function resumeGame() {
  if (!gameRunning) return;
  paused = false;
  lastFrameTime = performance.now();
  $("pauseScreen")?.classList.add("hidden");
}

function togglePause() {
  if (!gameRunning) return;
  if (paused) resumeGame();
  else pauseGame();
}

function endGame() {
  if (!gameRunning) return;
  gameRunning = false;
  gameOverState = true;
  stopBGM();
  cancelAnimationFrame(animationId);
  soundGameOver();
  triggerScreenShake();

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("asbilyBestScore", bestScore);
  }

  if (distance > bestDistance) {
    bestDistance = distance;
    localStorage.setItem("asbilyBestDistance", bestDistance);
  }

  totalCoins += coins;
  localStorage.setItem("asbilyTotalCoins", totalCoins);

  gamesPlayed++;
  localStorage.setItem("asbilyGames", gamesPlayed);

  $("finalScore").textContent = score;
  $("finalCoins").textContent = coins;
  $("finalDistance").textContent = Math.floor(distance) + "m";
  $("finalLevel").textContent = `${level} (${currentBiome.name})`;
  $("finalBest").textContent = bestScore;

  const reviveBtn = $("reviveBtn");
  if (reviveBtn) {
    if (!hasRevivedThisRun && totalCoins >= 50) {
      reviveBtn.classList.remove("hidden");
    } else {
      reviveBtn.classList.add("hidden");
    }
  }

  const earnedXp = Math.floor(distance * 0.4) + (coins * 2) + Math.floor(score / 40);
  addPlayerXp(earnedXp);
  if ($("finalXp")) $("finalXp").textContent = `+${earnedXp} XP`;

  if (dom.bossHud) dom.bossHud.classList.add("hidden");
  if (dom.chaserHud) dom.chaserHud.classList.add("hidden");
  if (dom.timeAttackHud) dom.timeAttackHud.classList.add("hidden");

  $("hud")?.classList.add("hidden");
  $("controls")?.classList.add("hidden");
  $("powerups")?.classList.add("hidden");
  $("missionBox")?.classList.add("hidden");

  $("gameOverScreen")?.classList.remove("hidden");
}

function revivePlayer() {
  if (hasRevivedThisRun || totalCoins < 50) return;

  totalCoins -= 50;
  localStorage.setItem("asbilyTotalCoins", totalCoins);
  updateMenuStats();

  hasRevivedThisRun = true;
  lives = Math.max(2, Math.floor(maxLives / 2));
  shieldTimer = 360;
  shieldHitsRemaining = 2;

  bossProjectiles = [];
  player.jumping = false;
  player.sliding = false;
  player.gliding = false;
  player.y = groundY - player.height;
  player.velocityY = 0;

  obstacles = obstacles.filter(obs => obs.x > player.x + 380);

  hideAllScreens();
  $("hud")?.classList.remove("hidden");
  $("controls")?.classList.remove("hidden");
  $("powerups")?.classList.remove("hidden");
  $("missionBox")?.classList.remove("hidden");

  addFloatingText("REVIVED!", player.x, player.y - 25, "#0f8a3c");
  soundPowerup();
  vibrate(60);

  gameRunning = true;
  paused = false;
  gameOverState = false;
  cancelAnimationFrame(animationId);
  lastFrameTime = performance.now();
  gameLoop();
  startBGM();
}

/* =========================================================
   LEVEL ADVANCE BANNER
========================================================= */
function triggerLevelBanner(newLevel) {
  const biome = getBiome(newLevel);
  currentBiome = biome;

  const banner = $("levelUpBanner");
  if (banner) {
    banner.classList.remove("hidden");
    if ($("levelBannerTag")) $("levelBannerTag").textContent = `STAGE ${newLevel} UNLOCKED`;
    if ($("levelBannerTitle")) $("levelBannerTitle").textContent = biome.name;
    if ($("levelBannerDesc")) $("levelBannerDesc").textContent = `${biome.subtitle} • Creature: ${biome.creature}`;

    clearTimeout(triggerLevelBanner.timer);
    triggerLevelBanner.timer = setTimeout(() => {
      banner.classList.add("hidden");
    }, 2800);
  }

  soundLevelUp();
  addFloatingText(`STAGE ${newLevel}: ${biome.name}!`, player.x, player.y - 35, "#ffd700");
}

/* =========================================================
   CONTROLS: JUMP, DOUBLE JUMP, SLIDE
========================================================= */
function jump() {
  if (!gameRunning || paused) return;

  const maxJumps = (currentChar === "ninja") ? 3 : ((upgrades.doubleJump || currentChar === "classic") ? 2 : 1);
  const highBonus = upgrades.highJump ? (upgrades.highJump - 1) * 1.5 : 0;
  const effectiveBase = player.jumpPower - highBonus;

  if (player.onPlatform) {
    player.onPlatform = null;
    player.jumping = false;
  }

  if (!player.jumping) {
    jumpCount = 1;
    runJumpsCount++;
    player.jumping = true;
    const baseJump = currentChar === "astronaut" ? -12 - highBonus * 0.7 : effectiveBase;
    player.velocityY = baseJump;

    createParticles(player.x + player.width / 2, player.y + player.height, 6);
    soundJump();
    vibrate(15);
  } else if (jumpCount === 1 && maxJumps >= 2) {
    jumpCount = 2;
    runJumpsCount++;
    const secondJump = currentChar === "astronaut" ? -11 : effectiveBase * 0.88;
    player.velocityY = secondJump;

    createParticles(player.x + player.width / 2, player.y + player.height / 2, 10, "#e63946");
    addFloatingText("DOUBLE JUMP!", player.x, player.y - 20, "#e63946");
    soundDoubleJump();
    vibrate(25);
  } else if (jumpCount === 2 && maxJumps >= 3) {
    jumpCount = 3;
    runJumpsCount++;
    player.velocityY = effectiveBase * 0.84;

    createParticles(player.x + player.width / 2, player.y + player.height / 2, 16, "#ef4444");
    addFloatingText("🥷 TRIPLE JUMP!", player.x, player.y - 25, "#ef4444");
    soundDoubleJump();
    vibrate(35);
  }
}

function slideStart() {
  if (!gameRunning || paused) return;
  if (player.jumping) {
    // Air dive / fast fall: allows player to quickly dive down and slide under low barriers
    player.velocityY = Math.max(player.velocityY, 14);
    player.sliding = true;
    soundSlide();
    createParticles(player.x + player.width / 2, player.y + player.height, 6, "#38bdf8");
    return;
  }
  if (!player.sliding) {
    player.sliding = true;
    consecutiveSlides++;
    soundSlide();
  }
}

function slideEnd() {
  player.sliding = false;
}

/* =========================================================
   SPAWN SYSTEMS: SAFE OBSTACLE PATTERNS & SPACING
========================================================= */
function createObstacle() {
  // Prevent spawning two obstacles back to back too close
  if (frame - lastObstacleSpawnFrame < 45) return;

  const rand = Math.random();
  let type = "box";
  let height = 45;
  let width = 42;
  let y = groundY - height;

  // IMPORTANT: If previous obstacle was a ground box or tall wall,
  // NEVER spawn a hanging obstacle immediately, to avoid the player
  // jumping over the box and colliding inside the hanging box!
  const canSpawnHanging = lastObstacleType !== "box" && lastObstacleType !== "wall" && (frame - lastObstacleSpawnFrame > 65);

  if (canSpawnHanging && rand < 0.35) {
    // Hanging hazard: placed at groundY - 64, height 28 (bottom at groundY - 36).
    // Sliding player (height 28.6px) safely slides under with clearance!
    // Standing player (height 55px) collides if not sliding!
    type = "hanging";
    height = 28;
    width = 48;
    y = groundY - 64;
  } else if (rand < 0.65) {
    // Ground crate (must jump)
    type = "box";
    height = 45;
    width = 42;
    y = groundY - height;
  } else if (rand < 0.85) {
    // Tall pillar
    type = "wall";
    height = 65;
    width = 32;
    y = groundY - height;
  } else {
    // Flying Creature (Drone / Firebat / Vulture / Alien Probe)
    type = "creature";
    height = 34;
    width = 44;
    y = groundY - player.height - 18;
  }

  lastObstacleType = type;
  lastObstacleSpawnFrame = frame;

  obstacles.push({
    x: window.innerWidth + 50,
    y,
    width,
    height,
    type,
    passed: false
  });
}

function createCoin() {
  const y = groundY - 75 - Math.random() * 130;
  coinsObjects.push({
    x: window.innerWidth + 40,
    y,
    radius: 10,
    collected: false
  });
}

function createPowerup() {
  const types = ["shield", "magnet", "boost", "slow", "hoverboard", "jetpack", "titan", "freeze", "doubleScore"];
  const type = types[Math.floor(Math.random() * types.length)];

  powerupItems.push({
    x: window.innerWidth + 50,
    y: groundY - 95 - Math.random() * 85,
    size: 26,
    type
  });
}

function createHeart() {
  heartItems.push({
    x: window.innerWidth + 50,
    y: groundY - 80 - Math.random() * 85,
    size: 24
  });
}

function createMysteryBox() {
  mysteryBoxes.push({
    x: window.innerWidth + 50,
    y: groundY - 90 - Math.random() * 75,
    size: 26
  });
}

/* =========================================================
   PARTICLES & FLOATING TEXTS (WITH STRICT LIMITS)
========================================================= */
function createParticles(x, y, amount = 6, color = "#111111") {
  const maxP = perfMode === "battery" ? 14 : 26;
  if (particles.length > maxP) return;

  const count = perfMode === "battery" ? Math.min(amount, 4) : amount;
  for (let i = 0; i < count; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 5,
      vy: (Math.random() - 0.5) * 5,
      color,
      life: 20 + Math.random() * 8
    });
  }
}

function addFloatingText(text, x, y, color = "#111111") {
  if (floatingTexts.length > 8) floatingTexts.shift();
  floatingTexts.push({
    text,
    x,
    y,
    color,
    opacity: 1,
    life: 42
  });
}

/* =========================================================
   COLLISION DETECTION (SEPARATED FROM VISUAL RENDERING)
========================================================= */
function getPlayerHitbox() {
  const currentHeight = player.sliding ? player.height * 0.52 : player.height;
  const insetX = 6;
  const insetY = player.sliding ? 2 : 4;
  return {
    x: player.x + insetX,
    y: player.y + (player.height - currentHeight) + insetY,
    width: Math.max(16, player.width - insetX * 2),
    height: Math.max(16, currentHeight - insetY * 2)
  };
}

function getObstacleHitbox(obstacle) {
  if (obstacle.type === "creature") {
    const cy = obstacle.y + Math.sin(frame * 0.15) * 5;
    return {
      x: obstacle.x + 6,
      y: cy + 4,
      width: Math.max(16, obstacle.width - 12),
      height: Math.max(14, obstacle.height - 8)
    };
  }
  return {
    x: obstacle.x + 5,
    y: obstacle.y + 4,
    width: Math.max(14, obstacle.width - 10),
    height: Math.max(14, obstacle.height - 6)
  };
}

function rectangleCollision(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function circleCollision(circle, rect) {
  const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));
  const dx = circle.x - closestX;
  const dy = circle.y - closestY;
  return dx * dx + dy * dy < circle.radius * circle.radius;
}

/* =========================================================
   POWERUP ACTIVATION & HOVERBOARD DEPLOY
========================================================= */
function useHoverboard() {
  if (!gameRunning || paused || hoverboardActive) return;
  if (hoverboardCount <= 0) {
    showAlert("No Hoverboard", "Collect hoverboards on track or win them from the Lucky Spin Wheel!");
    return;
  }
  hoverboardCount--;
  saveHoverboards();
  hoverboardActive = true;
  hoverboardTimer = 600;
  addFloatingText("🛹 HOVERBOARD ACTIVE!", player.x, player.y - 30, "#10b981");
  soundPowerup();
  createParticles(player.x + player.width / 2, player.y + player.height, 14, "#10b981");
  updateUI(true);
}

function activatePowerup(type) {
  runPowerupsCollected++;

  const shieldDur = 600 + (upgrades.shield - 1) * 150 + (currentPet === "kitty" ? 100 : 0);
  const magnetDur = 600 + (upgrades.magnet - 1) * 120;
  const boostDur = 420 + (upgrades.boost - 1) * 90 + (currentChar === "cyber" ? 100 : 0);
  const slowDur = 360 + (upgrades.slowReflex - 1) * 100;

  if (type === "shield") {
    shieldTimer = shieldDur;
    shieldHitsRemaining = upgrades.shield >= 4 ? 2 : 1;
    addFloatingText("SHIELD ON!", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "magnet") {
    magnetTimer = magnetDur;
    addFloatingText("MAGNET ON!", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "boost") {
    boostTimer = boostDur;
    addFloatingText("SPEED BOOST!", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "slow") {
    slowTimer = slowDur;
    addFloatingText("⏳ TIME WARP!", player.x, player.y - 25, "#0284c7");
    soundSlow();
  } else if (type === "hoverboard") {
    hoverboardActive = true;
    hoverboardTimer = 600;
    hoverboardCount = Math.max(hoverboardCount, 1);
    addFloatingText("🛹 HOVERBOARD ON!", player.x, player.y - 25, "#10b981");
    soundPowerup();
  } else if (type === "jetpack") {
    jetpackActive = true;
    jetpackTimer = 360;
    // Spawn celestial trail of sky coins
    for (let c = 0; c < 14; c++) {
      coinsObjects.push({
        x: window.innerWidth + 80 + c * 50,
        y: groundY - 170 + Math.sin(c * 0.6) * 20,
        radius: 12,
        collected: false
      });
    }
    addFloatingText("🚀 JETPACK FLIGHT!", player.x, player.y - 25, "#f59e0b");
    soundPowerup();
  } else if (type === "titan") {
    titanActive = true;
    titanTimer = 360;
    addFloatingText("🧪 MEGA TITAN ACTIVE!", player.x, player.y - 25, "#8b5cf6");
    soundPowerup();
  } else if (type === "freeze") {
    freezeTimer = 420;
    addFloatingText("❄️ FROST FREEZE!", player.x, player.y - 25, "#38bdf8");
    soundSlow();
  } else if (type === "doubleScore") {
    doubleScoreTimer = 480;
    addFloatingText("2️⃣ DOUBLE SCORE x2!", player.x, player.y - 25, "#eab308");
    soundPowerup();
  }

  if (gameMode === "timeattack") {
    timeAttackRemaining = Math.min(120, timeAttackRemaining + 5);
    addFloatingText("⏱️ +5s BONUS TIME!", player.x, player.y - 45, "#00f0ff");
  }

  createParticles(player.x + player.width / 2, player.y + player.height / 2, 12);
  vibrate(35);
}

/* =========================================================
   WEATHER SYSTEM & COMPANION PET LOGIC
========================================================= */
function updateWeather(ts = 1.0) {
  const b = currentBiome;
  const theme = b.theme || "city";

  if (perfMode !== "battery" && weatherParticles.length < 32) {
    if (theme === "city") { // Rain
      weatherParticles.push({
        x: Math.random() * (window.innerWidth + 200),
        y: -10,
        vx: -3 - speed * 0.25,
        vy: 12 + Math.random() * 4,
        length: 14 + Math.random() * 8,
        type: "rain"
      });
      if (Math.random() < 0.004) { lightningFlash = 8; soundThunder(); }
    } else if (theme === "volcano") { // Rising ember sparks
      weatherParticles.push({
        x: Math.random() * window.innerWidth,
        y: groundY - 5,
        vx: -1.5 - Math.random() * 2,
        vy: -2 - Math.random() * 3,
        size: 2 + Math.random() * 3,
        life: 55 + Math.random() * 30,
        type: "ember"
      });
    } else if (theme === "snow") { // Snowflakes
      weatherParticles.push({
        x: Math.random() * (window.innerWidth + 80),
        y: -10,
        vx: -1.5 - Math.random() * 1.5,
        vy: 2 + Math.random() * 2.5,
        size: 2.5 + Math.random() * 3,
        type: "snow"
      });
    } else if (theme === "desert") { // Sand dust
      weatherParticles.push({
        x: window.innerWidth + 10,
        y: groundY - 20 - Math.random() * 120,
        vx: -6 - Math.random() * 4,
        vy: (Math.random() - 0.5) * 1.5,
        size: 2 + Math.random() * 3,
        type: "sand"
      });
    } else if (theme === "space") { // Shooting star / cosmic dust
      if (Math.random() < 0.04) {
        weatherParticles.push({
          x: Math.random() * window.innerWidth + 200,
          y: Math.random() * (groundY - 140),
          vx: -12 - Math.random() * 8,
          vy: 6 + Math.random() * 4,
          life: 25,
          type: "star"
        });
      }
    } else if (theme === "temple") { // Golden sacred leaves
      weatherParticles.push({
        x: Math.random() * window.innerWidth,
        y: -10,
        vx: -1 - Math.random() * 2,
        vy: 2.2 + Math.random() * 2,
        size: 3 + Math.random() * 3,
        type: "golden"
      });
    }
  }

  for (let i = weatherParticles.length - 1; i >= 0; i--) {
    const wp = weatherParticles[i];
    wp.x += wp.vx * ts;
    wp.y += wp.vy * ts;

    if (wp.life !== undefined) {
      wp.life -= ts;
      if (wp.life <= 0) { weatherParticles.splice(i, 1); continue; }
    }

    if (wp.y > groundY + 25 || wp.x < -40 || wp.y < -30) {
      weatherParticles.splice(i, 1);
    }
  }

  if (lightningFlash > 0) lightningFlash -= ts;
}

function drawWeather() {
  ctx.save();
  for (let i = 0; i < weatherParticles.length; i++) {
    const wp = weatherParticles[i];
    if (wp.type === "rain") {
      ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wp.x, wp.y);
      ctx.lineTo(wp.x + wp.vx * 1.2, wp.y + wp.length);
      ctx.stroke();
    } else if (wp.type === "ember") {
      ctx.fillStyle = (wp.life % 6 < 3) ? "#f97316" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (wp.type === "snow") {
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (wp.type === "sand") {
      ctx.fillStyle = "rgba(217, 119, 6, 0.4)";
      ctx.fillRect(wp.x, wp.y, wp.size * 3, wp.size);
    } else if (wp.type === "star") {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wp.x, wp.y);
      ctx.lineTo(wp.x + wp.vx * 2, wp.y + wp.vy * 2);
      ctx.stroke();
    } else if (wp.type === "golden") {
      ctx.fillStyle = "rgba(251, 191, 36, 0.75)";
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (lightningFlash > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.45, lightningFlash * 0.08)})`;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    // Realistic lightning bolt across sky
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let lx = window.innerWidth * 0.52;
    let ly = 0;
    ctx.moveTo(lx, ly);
    while (ly < groundY - 30) {
      lx += (Math.random() - 0.5) * 44;
      ly += 22 + Math.random() * 26;
      ctx.lineTo(lx, ly);
    }
    ctx.stroke();
  }
  ctx.restore();
}

let droneTargetCoin = null;
let dragonBlastTarget = null;
let dragonBlastTimer = 0;
let dragonCooldown = 0;

function drawPet() {
  if (!currentPet || currentPet === "none") return;
  const pet = PETS[currentPet];
  if (!pet) return;

  const petX = player.x - 32;
  const petY = player.y - 12 + Math.sin(frame * 0.14) * 8;

  ctx.save();
  // Active Laser Tractor Beam from Drone to coin
  if (currentPet === "drone" && droneTargetCoin && !droneTargetCoin.collected) {
    ctx.strokeStyle = "rgba(0, 240, 255, 0.85)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(petX, petY);
    ctx.lineTo(droneTargetCoin.x, droneTargetCoin.y);
    ctx.stroke();

    ctx.fillStyle = "#00f0ff";
    ctx.beginPath();
    ctx.arc(droneTargetCoin.x, droneTargetCoin.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Blazing Fireball Arc from Dragon to vaporized obstacle
  if (currentPet === "dragon" && dragonBlastTarget && dragonBlastTimer > 0) {
    ctx.strokeStyle = "rgba(249, 115, 22, 0.9)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(petX, petY);
    ctx.lineTo(dragonBlastTarget.x, dragonBlastTarget.y);
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(dragonBlastTarget.x, dragonBlastTarget.y, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Companion avatar with floating animation
  ctx.font = "26px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(pet.icon, petX, petY);

  // Soft ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.15)";
  ctx.beginPath();
  ctx.ellipse(petX, groundY - 4, 12, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawChaserMonster() {
  if (!chaserActive) return;
  const chaserX = player.x - chaserDistance;
  if (chaserX < -160) return;
  const chaserY = groundY - 84;

  ctx.save();
  // Monster ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
  ctx.beginPath();
  ctx.ellipse(chaserX + 28, groundY - 2, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Heavy mechanical stomping legs
  const legCycle = Math.sin(frame * 0.22);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(chaserX + 10 + legCycle * 8, chaserY + 48, 10, 36 - legCycle * 4);
  ctx.fillRect(chaserX + 34 - legCycle * 8, chaserY + 48, 10, 36 + legCycle * 4);

  // Heavy Armored Mech Torso
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(chaserX + 8, chaserY + 16, 46, 42);
  ctx.fillStyle = "#334155";
  ctx.fillRect(chaserX + 12, chaserY + 20, 38, 18);

  // Hazard warning chest stripes
  ctx.fillStyle = "#eab308";
  ctx.fillRect(chaserX + 16, chaserY + 42, 30, 4);
  ctx.fillStyle = "#111111";
  for (let s = 0; s < 30; s += 6) {
    ctx.fillRect(chaserX + 16 + s, chaserY + 42, 3, 4);
  }

  // Dual fiery exhaust thrusters
  ctx.fillStyle = "#475569";
  ctx.fillRect(chaserX + 4, chaserY + 6, 8, 16);
  ctx.fillRect(chaserX + 16, chaserY + 4, 8, 18);
  if (frame % 3 === 0) {
    createParticles(chaserX + 6, chaserY + 6, 1, "#ef4444");
    createParticles(chaserX + 18, chaserY + 4, 1, "#f97316");
  }

  // Menacing Head & Red Eye Visor
  ctx.fillStyle = "#020617";
  ctx.fillRect(chaserX + 26, chaserY, 28, 20);
  ctx.fillStyle = "#ef4444";
  ctx.shadowColor = "#ef4444";
  ctx.shadowBlur = 12;
  ctx.fillRect(chaserX + 38, chaserY + 6, 15, 5);
  ctx.shadowBlur = 0;

  // Mechanical razor claw reaching forward
  ctx.fillStyle = "#64748b";
  ctx.fillRect(chaserX + 46, chaserY + 30 + Math.sin(frame * 0.15) * 6, 18, 6);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(chaserX + 60, chaserY + 28 + Math.sin(frame * 0.15) * 6, 6, 10);

  // Overhead Danger Badge
  ctx.font = "bold 11px sans-serif";
  ctx.fillStyle = "#ef4444";
  ctx.textAlign = "center";
  ctx.fillText("👹 MECH BOSS", chaserX + 32, chaserY - 10);
  ctx.restore();
}

/* =========================================================
   TOUCH/HAND TRACKING STATE (GLIDER & GESTURES)
========================================================= */
let isHandTouching = false;

/* =========================================================
   FRAME-INDEPENDENT UPDATE LOOP (DELTA TIME)
========================================================= */
function update(ts = 1.0) {
  if (!gameRunning || paused) return;

  // Frame delta-time aliases
  const t = ts;
  const deltaTime = ts / 60;
  const dt = deltaTime;

  frame++;

  // Calculate current stage
  const newLevel = Math.floor(distance / 500) + 1;
  if (newLevel !== level) {
    level = newLevel;
    triggerLevelBanner(level);
  }

  // REBALANCED SPEED: Smooth, exciting, but 100% controllable with comfortable reaction time!
  const speedScale = difficulty === "hardcore" ? 0.14 : (difficulty === "casual" ? 0.07 : 0.10);
  let baseSpeed = 4.2 + (level - 1) * speedScale;

  if (gameSpeedSetting === "slow" || gameMode === "relaxed") {
    baseSpeed = Math.min(baseSpeed * 0.88, 4.6);
  } else if (gameSpeedSetting === "fast") {
    baseSpeed = Math.min(baseSpeed * 1.12, 5.6);
  } else {
    baseSpeed = Math.min(baseSpeed, 5.1); // Strict comfortable normal cap!
  }

  let targetSpeed = baseSpeed;
  if (boostTimer > 0) {
    boostTimer -= ts;
    targetSpeed += 0.8;
  }
  if (slowTimer > 0) {
    slowTimer -= ts;
    // Controlled slow-mo: reduces speed comfortably without ever freezing or stalling the game!
    targetSpeed = Math.max(3.2, targetSpeed * 0.75);
  }
  if (hoverboardTimer > 0) {
    hoverboardTimer -= ts;
    if (hoverboardTimer <= 0) hoverboardActive = false;
  }
  if (jetpackTimer > 0) {
    jetpackTimer -= ts;
    if (jetpackTimer <= 0) jetpackActive = false;
  }
  if (titanTimer > 0) {
    titanTimer -= ts;
    if (titanTimer <= 0) titanActive = false;
  }
  if (titanArmorCooldown > 0) titanArmorCooldown -= ts;

  if (freezeTimer > 0) freezeTimer -= ts;
  if (doubleScoreTimer > 0) doubleScoreTimer -= ts;

  if (gameMode === "timeattack") {
    timeAttackRemaining -= (ts / 60);
    if (timeAttackRemaining <= 0) {
      timeAttackRemaining = 0;
      endGame();
      return;
    }
  }

  // Smooth speed transitions to prevent jerky teleportation when slow/boost starts or expires:
  speed += (targetSpeed - speed) * Math.min(1, 0.14 * ts);
  distance += speed * 0.08 * ts;
  cleanRunDistance += speed * 0.08 * ts;

  // Score accumulation
  const baseScoreRate = Math.floor(speed / 4);
  const boostScoreBonus = boostTimer > 0 && upgrades.boost >= 4 ? 2 : 1;
  const hardScoreBonus = difficulty === "hardcore" ? 1.5 : 1;
  const dblScoreBonus = doubleScoreTimer > 0 ? 2 : 1;
  score += Math.floor(baseScoreRate * boostScoreBonus * comboMultiplier * hardScoreBonus * dblScoreBonus * ts);

  // Combo decay
  if (comboTimer > 0) {
    comboTimer -= ts;
    if (comboTimer <= 0 && comboMultiplier > 1) {
      comboMultiplier = 1;
    }
  }

  // Glider ability handling: holding touch in air gently floats down!
  if (upgrades.glider && player.jumping && player.velocityY > 0.5 && isHandTouching) {
    player.gliding = true;
    player.velocityY = Math.min(player.velocityY, 1.6);
  } else {
    player.gliding = false;
  }

  // Jetpack flight vs normal gravity
  if (jetpackActive) {
    player.y = groundY - 170 + Math.sin(frame * 0.12) * 5;
    player.velocityY = 0;
    player.jumping = false;
  } else {
    // Gravity & Physics with delta time
    const effectiveGravity = (currentChar === "astronaut" ? player.gravity * 0.45 : player.gravity) * ts;
    player.velocityY += effectiveGravity;
    player.y += player.velocityY * ts;

    // Ground collision
    if (player.y >= groundY - player.height) {
      player.y = groundY - player.height;
      player.velocityY = 0;
      player.jumping = false;
      player.gliding = false;
      jumpCount = 0;
    }
  }

  // Smooth lane interpolation: snaps cleanly to lane center without getting stuck halfway
  if (Math.abs(player.targetX - player.x) > 0.5) {
    player.x += (player.targetX - player.x) * Math.min(1, 0.24 * ts);
  } else {
    player.x = player.targetX;
  }

  // SYNCHRONIZED PLAYER HITBOX (Single source of truth for ALL collision systems)
  const playerRect = getPlayerHitbox();
  const playerHitbox = playerRect;

  updateWeather(ts);
  updateBoss(ts, playerRect);

  // 🤖 CYBER BOT: Built-in Auto Magnetic Coin Attraction!
  if (currentChar === "cyber" && coinsObjects.length > 0) {
    for (let c of coinsObjects) {
      const cdx = (player.x + player.width / 2) - c.x;
      const cdy = (player.y + player.height / 2) - c.y;
      if (Math.hypot(cdx, cdy) < 165 && !c.collected) {
        c.x += cdx * 0.22;
        c.y += cdy * 0.22;
      }
    }
  }

  // 🛸 DRONE: Automatic Tractor Beam Coin Harvester!
  droneTargetCoin = null;
  if (currentPet === "drone" && coinsObjects.length > 0) {
    for (let c of coinsObjects) {
      const cdx = (player.x + player.width / 2) - c.x;
      const cdy = (player.y + player.height / 2) - c.y;
      if (Math.hypot(cdx, cdy) < 250 && !c.collected) {
        droneTargetCoin = c;
        c.x += cdx * 0.24;
        c.y += cdy * 0.24;
        if (frame % 4 === 0) createParticles(c.x, c.y, 1, "#38bdf8");
        break;
      }
    }
  } else if (currentPet === "kitty" && frame % 550 === 0) {
    coinsObjects.push({
      x: player.x + 90,
      y: groundY - 45,
      radius: 11,
      collected: false
    });
    addFloatingText("🐱 LUCKY COIN!", player.x, player.y - 25, "#f472b6");
  } else if (currentPet === "dragon" && obstacles.length > 0) {
    // 🐉 DRAGON: Periodic projectile and danger defense
    for (let dIdx = 0; dIdx < obstacles.length; dIdx++) {
      const obs = obstacles[dIdx];
      if (obs.x > player.x && obs.x < player.x + 190 && !obs.passed) {
        if (dragonCooldown <= 0) {
          dragonCooldown = 800; // 13s recharge
          dragonBlastTarget = { x: obs.x + obs.width / 2, y: obs.y + obs.height / 2 };
          dragonBlastTimer = 18;
          createParticles(obs.x + obs.width / 2, obs.y + obs.height / 2, 22, "#f97316");
          soundSmash();
          addFloatingText("🐲 DRAKE FIREBLAST!", obs.x, obs.y - 20, "#f97316");
          obstacles.splice(dIdx, 1);
          break;
        }
      }
    }
  }
  if (dragonCooldown > 0) dragonCooldown -= ts;
  if (dragonBlastTimer > 0) dragonBlastTimer -= ts;

  // 👹 CHASER MONSTER / BOSS RUSH SYSTEM!
  if (!chaserActive && distance >= 480 && (distance - lastChaserSpawnDist >= 650 || gameMode === "bossrush")) {
    chaserActive = true;
    chaserDistance = 180;
    chaserRunDist = 0;
    lastChaserSpawnDist = distance;
    soundBossRoar();
    triggerScreenShake();
    dom.chaserHud?.classList.remove("hidden");
    showAlert("⚠️ BOSS CHASER ALERT!", "Gigantic Cyber Mech is pursuing! Dodge obstacles & run!");
  }

  if (chaserActive) {
    chaserRunDist += speed * 0.08 * ts;
    dom.chaserHud?.classList.remove("hidden");
    if (dom.chaserHudDist) dom.chaserHudDist.textContent = Math.round(chaserDistance) + "m";
    if (dom.chaserProgressFill) {
      dom.chaserProgressFill.style.width = Math.min(100, Math.round((chaserRunDist / CHASER_TARGET_DIST) * 100)) + "%";
    }

    if (boostTimer > 0 || hoverboardActive) {
      chaserDistance = Math.min(230, chaserDistance + 0.35 * ts);
    } else {
      chaserDistance = Math.min(220, chaserDistance + 0.05 * ts);
    }

    // Heavy footstep rumbles
    if (frame % 38 === 0 && chaserDistance < 130) {
      triggerScreenShake();
    }

    // Monster strikes if it catches up
    if (chaserDistance <= 26) {
      if (hoverboardActive) {
        hoverboardActive = false;
        hoverboardTimer = 0;
        chaserDistance = 110;
        soundSmash();
        triggerScreenShake();
        addFloatingText("🛹 BOARD SAVED YOU FROM BOSS!", player.x, player.y - 30, "#10b981");
      } else if (shieldTimer > 0) {
        shieldTimer = 0;
        chaserDistance = 110;
        soundShieldBreak();
        triggerScreenShake();
        addFloatingText("🛡️ SHIELD BROKE FROM BOSS!", player.x, player.y - 30, "#ef4444");
      } else {
        lives--;
        cleanDodgeStreak = 0;
        cleanRunDistance = 0;
        chaserDistance = 110;
        soundHit();
        triggerScreenShake();
        vibrate(90);
        addFloatingText("👹 BOSS SMASH! -1 LIFE", player.x, player.y - 30, "#ef4444");
        if (lives <= 0) {
          endGame();
          return;
        }
      }
    }

    // Successfully outrun boss!
    if (chaserRunDist >= CHASER_TARGET_DIST) {
      chaserActive = false;
      lastChaserSpawnDist = distance;
      totalCoins += 350;
      score += 600;
      outrunBossCount++;
      saveAchievements();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      dom.chaserHud?.classList.add("hidden");
      soundLevelUp();
      addFloatingText("🎉 BOSS OUTRUN! +350 🪙", player.x, player.y - 35, "#ffd700");
      showAlert("Boss Escaped!", "Incredible reflexes! You outran the Cyber Mech and earned +350 Coins!");
    }
  }

  // Real-time Daily Quest Checker
  if (frame % 15 === 0) {
    checkDailyQuests();
  }

  /* OBSTACLES */
  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obstacle = obstacles[i];
    // Freeze effect gently slows obstacles by 20%, keeping speed above minimum threshold
    const obsSpeed = freezeTimer > 0 ? Math.max(2.8, speed * 0.80) : speed;
    obstacle.x -= obsSpeed * ts;

    if (obstacle.x + obstacle.width < player.x - 10) {
      obstacle.passed = true;
    }

    // PLATFORM LANDING: If obstacle is elevated/hanging, landing on TOP treats it as a solid platform!
    // Player can run across the top of the box and leap off without falling inside!
    if (obstacle.type === "hanging") {
      const isHorizOver = (player.x + player.width > obstacle.x + 4) && (player.x < obstacle.x + obstacle.width - 4);
      if (isHorizOver) {
        // Falling down onto the top of the crate
        if (player.velocityY >= 0 && (player.y + player.height) >= obstacle.y - 12 && (player.y + player.height) <= obstacle.y + 22) {
          player.y = obstacle.y - player.height;
          player.velocityY = 0;
          player.jumping = false;
          player.onPlatform = obstacle;
          jumpCount = 0;
          createParticles(player.x + player.width / 2, obstacle.y, 3, "#fbbf24");
          continue; // Safe on top platform! Never fall inside!
        }
        // Walking on top of the crate
        if (player.onPlatform === obstacle) {
          player.y = obstacle.y - player.height;
          player.velocityY = 0;
          continue;
        }
      } else if (player.onPlatform === obstacle) {
        // Walked off the edge of the elevated crate
        player.onPlatform = null;
        player.jumping = true;
      }
    }

    // Precise, fair hitboxes cleanly decoupled from visual rendering
    const obstacleHitbox = getObstacleHitbox(obstacle);

    if (rectangleCollision(playerHitbox, obstacleHitbox)) {
      // 0. Jetpack flight bypasses ground obstacles
      if (jetpackActive) continue;

      // 1. Titan crush: obliterates everything in path!
      if (titanActive) {
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 22, "#8b5cf6");
        obstacles.splice(i, 1);
        vibrate(40);
        soundSmash();
        addFloatingText("💥 TITAN CRUSH! +100", player.x, player.y - 25, "#8b5cf6");
        score += 100;
        continue;
      }

      // 2. Hoverboard crash protection! Board sacrifices itself and saves player!
      if (hoverboardActive) {
        hoverboardActive = false;
        hoverboardTimer = 0;
        createParticles(player.x + player.width / 2, player.y + player.height, 24, "#10b981");
        vibrate(50);
        triggerScreenShake();
        soundSmash();
        addFloatingText("🛹 BOARD SAVED YOU!", player.x, player.y - 30, "#10b981");
        obstacles.splice(i, 1);
        shieldTimer = 90; // Brief grace period
        continue;
      }

      // 3. Robo Titan character armor: absorbs 1 hit every 25s
      if (currentChar === "titan" && titanArmorCooldown <= 0) {
        titanArmorCooldown = 1500;
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 16, "#3b82f6");
        vibrate(40);
        soundSmash();
        addFloatingText("🛡️ TITAN ARMOR SMASH!", player.x, player.y - 30, "#3b82f6");
        obstacles.splice(i, 1);
        continue;
      }

      // 4. Boost invulnerability: during boost, player safely plows through everything!
      if (boostTimer > 0) {
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 18, "#ffd700");
        obstacles.splice(i, 1);
        vibrate(30);
        soundSmash();
        addFloatingText("+50 PLOW!", player.x, player.y - 25, "#ffd700");
        score += 50;
        continue;
      }

      // 5. Demolition Slide perk: sliding directly smashes ground boxes!
      if (upgrades.boxSmasher && player.sliding && obstacle.type === "box") {
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 20, "#d97706");
        obstacles.splice(i, 1);
        vibrate(45);
        soundSmash();
        addFloatingText("💥 SMASH! +50", player.x, player.y - 25, "#d97706");
        score += 50;
        continue;
      }

      // 6. Shield protection
      if (shieldTimer > 0) {
        shieldHitsRemaining--;
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 14);
        obstacles.splice(i, 1);
        vibrate(40);
        triggerScreenShake();

        if (shieldHitsRemaining <= 0) {
          shieldTimer = 0;
          soundShieldBreak();
          addFloatingText("SHIELD BROKEN!", player.x, player.y - 25, "#e63946");
        } else {
          soundPowerup();
          addFloatingText("SHIELD ABSORBED!", player.x, player.y - 25, "#111111");
        }
        continue;
      }

      // 6.5 Dragon emergency rescue: vaporizes obstacle and saves runner!
      if (currentPet === "dragon" && dragonCooldown <= 0) {
        dragonCooldown = 800; // 13s recharge
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 22, "#f97316");
        obstacles.splice(i, 1);
        vibrate(40);
        soundSmash();
        addFloatingText("🐲 DRAKE EMERGENCY BLAST!", player.x, player.y - 30, "#f97316");
        continue;
      }

      // 7. Damage taken
      lives--;
      cleanDodgeStreak = 0;
      cleanRunDistance = 0;
      if (chaserActive) {
        chaserDistance = Math.max(30, chaserDistance - 55);
      }
      createParticles(player.x + player.width / 2, player.y + player.height / 2, 16, "#e63946");
      vibrate(80);
      triggerScreenShake();
      soundHit();
      obstacles.splice(i, 1);
      comboMultiplier = 1;

      // Auto-Revive Phoenix perk
      if (lives <= 0 && (upgrades.autoRevive || currentChar === "phoenix") && !hasRevivedThisRun) {
        hasRevivedThisRun = true;
        lives = 2;
        shieldTimer = 240;
        soundPowerup();
        addFloatingText("💚 PHOENIX AUTO-REVIVE!", player.x, player.y - 35, "#10b981");
        vibrate(60);
        continue;
      }

      if (lives <= 0) {
        endGame();
        return;
      }
    }

    if (!obstacle.passed && obstacle.x + obstacle.width < player.x) {
      obstacle.passed = true;
      cleanDodgeStreak++;

      if (cleanDodgeStreak % 8 === 0) {
        if (lives < maxLives) {
          lives++;
          soundHeart();
          addFloatingText("❤️ ADRENALINE HEAL!", player.x, player.y - 30, "#ef4444");
        } else {
          shieldTimer = Math.max(shieldTimer, 240);
          shieldHitsRemaining = 1;
          soundPowerup();
          addFloatingText("🛡️ ADRENALINE SHIELD!", player.x, player.y - 30, "#0284c7");
        }
      }
    }

    if (obstacle.x + obstacle.width < -30) {
      obstacles.splice(i, 1);
    }
  }

  /* COINS */
  // Ambient passive coin vacuum even without magnet powerup!
  const passiveReach = 50 + (upgrades.passiveVacuum - 1) * 45;
  const baseReach = magnetTimer > 0 ? (220 + (upgrades.magnet - 1) * 70) : passiveReach;
  const magnetReach = baseReach * (currentChar === "cybergirl" ? 1.6 : 1.0);

  for (let i = coinsObjects.length - 1; i >= 0; i--) {
    const coin = coinsObjects[i];

    const dx = (player.x + player.width / 2) - coin.x;
    const dy = (player.y + player.height / 2) - coin.y;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d < magnetReach) {
      const pullSpeed = (magnetTimer > 0 ? (0.09 + (upgrades.magnet - 1) * 0.02) : 0.05) * ts;
      coin.x += dx * pullSpeed;
      coin.y += dy * pullSpeed;
    }

    coin.x -= speed * ts;

    if (!coin.collected && circleCollision(coin, playerRect)) {
      coin.collected = true;

      let coinVal = upgrades.multiplier || 1;
      if (currentChar === "golden") coinVal += 1;
      if (currentChar === "dino") coinVal += 1;
      if (difficulty === "hardcore") coinVal *= 2;

      coins += coinVal;
      score += 25 * coinVal * comboMultiplier;

      const maxComboAllowed = 5 + (upgrades.comboLegend - 1) * 2; // Up to 10x with Combo Master!
      comboMultiplier = Math.min(maxComboAllowed, comboMultiplier + 1);
      comboTimer = 140 + (upgrades.comboLegend - 1) * 40;

      createParticles(coin.x, coin.y, 6, "#ffd700");
      addFloatingText(`+${coinVal} 🪙`, coin.x, coin.y - 10, "#ffd700");
      vibrate(15);
      soundCoin();
    }

    if (coin.collected || coin.x < -30) {
      coinsObjects.splice(i, 1);
    }
  }

  /* HEARTS */
  for (let i = heartItems.length - 1; i >= 0; i--) {
    const heart = heartItems[i];
    heart.x -= speed * ts;

    const rect = { x: heart.x - 12, y: heart.y - 12, width: heart.size, height: heart.size };
    if (rectangleCollision(playerRect, rect)) {
      if (lives < maxLives) {
        lives++;
        addFloatingText("❤️ +1 LIFE RESTORED!", player.x, player.y - 30, "#ef4444");
      } else {
        score += 300;
        addFloatingText("+300 MAX LIFE BONUS!", player.x, player.y - 30, "#ef4444");
      }
      createParticles(heart.x, heart.y, 12, "#ef4444");
      vibrate(40);
      soundHeart();
      heartItems.splice(i, 1);
      continue;
    }

    if (heart.x < -40) {
      heartItems.splice(i, 1);
    }
  }

  /* MYSTERY BOXES */
  for (let i = mysteryBoxes.length - 1; i >= 0; i--) {
    const box = mysteryBoxes[i];
    box.x -= speed * ts;

    const rect = { x: box.x, y: box.y, width: box.size, height: box.size };
    if (rectangleCollision(playerRect, rect)) {
      const luck = Math.random();
      if (luck < 0.35 && lives < maxLives) {
        lives++;
        addFloatingText("🎁 LUCKY HEAL! +1 ❤️", player.x, player.y - 30, "#ef4444");
        soundHeart();
      } else if (luck < 0.65) {
        const bonusCoins = 40 + Math.floor(Math.random() * 50);
        coins += bonusCoins;
        addFloatingText(`🎁 JACKPOT! +${bonusCoins} 🪙`, player.x, player.y - 30, "#ffd700");
        soundPowerup();
      } else {
        shieldTimer = 360;
        slowTimer = 300;
        addFloatingText("🎁 SUPER BUFF ACTIVE!", player.x, player.y - 30, "#a855f7");
        soundPowerup();
      }

      createParticles(box.x + box.size / 2, box.y + box.size / 2, 14, "#a855f7");
      vibrate(35);
      mysteryBoxes.splice(i, 1);
      continue;
    }

    if (box.x < -40) {
      mysteryBoxes.splice(i, 1);
    }
  }

  /* POWERUPS SPAWNED */
  for (let i = powerupItems.length - 1; i >= 0; i--) {
    const p = powerupItems[i];
    p.x -= speed * ts;

    const rect = { x: p.x, y: p.y, width: p.size, height: p.size };
    if (rectangleCollision(playerRect, rect)) {
      activatePowerup(p.type);
      powerupItems.splice(i, 1);
      continue;
    }

    if (p.x < -40) {
      powerupItems.splice(i, 1);
    }
  }

  /* TIMERS */
  if (shieldTimer > 0) shieldTimer -= ts;
  if (magnetTimer > 0) magnetTimer -= ts;

  /* SPAWNING PACING */
  const spawnObstacleRate = Math.max(50, 96 - level * 3);
  if (frame % spawnObstacleRate === 0) {
    createObstacle();
  }

  if (frame % 52 === 0) {
    createCoin();
  }

  if (frame % 600 === 0) {
    createPowerup();
  }

  const heartSpawnRate = lives <= 1 ? 550 : 850;
  if (frame % heartSpawnRate === 0 && Math.random() > 0.3) {
    createHeart();
  }

  if (frame % 950 === 0) {
    createMysteryBox();
  }

  /* PARTICLES UPDATE */
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * ts;
    p.y += p.vy * ts;
    p.life -= ts;
    if (p.life <= 0) particles.splice(i, 1);
  }

  /* FLOATING TEXTS UPDATE */
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 1.2 * ts;
    ft.life -= ts;
    ft.opacity = Math.max(0, ft.life / 42);
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }

  player.animation += ts;
  dayTime += 0.0018 * ts;

  if (frame % 10 === 0) {
    checkMissions();
  }

  updateUI(false);
}

/* =========================================================
   DYNAMIC MULTI-STAGE MISSION SYSTEM
========================================================= */
function checkMissions() {
  const currentMission = MISSIONS_LIST[missionIndex % MISSIONS_LIST.length];
  if (!currentMission) return;

  let currentVal = 0;
  if (currentMission.type === "coins") currentVal = coins;
  else if (currentMission.type === "distance") currentVal = Math.floor(distance);
  else if (currentMission.type === "powerups") currentVal = runPowerupsCollected;
  else if (currentMission.type === "level") currentVal = level;
  else if (currentMission.type === "combo") currentVal = comboMultiplier;

  if (currentVal >= currentMission.target) {
    totalCoins += currentMission.reward;
    localStorage.setItem("asbilyTotalCoins", totalCoins);
    showAlert("Mission Complete!", `+${currentMission.reward} Coins!`);
    addFloatingText(`+${currentMission.reward} COINS!`, player.x, player.y - 35, "#ffd700");
    soundLevelUp();
    vibrate(60);

    missionIndex++;
    localStorage.setItem("asbilyMissionIdx", missionIndex);
  }
}

/* =========================================================
   DIRTY-CHECKED UI SYNC
========================================================= */
function updateUI(force = false) {
  if (force || lastScore !== score) {
    if (dom.score) dom.score.textContent = score;
    lastScore = score;
  }

  if (force || lastCoins !== coins) {
    if (dom.coins) dom.coins.textContent = coins;
    lastCoins = coins;
  }

  if (force || lastLevel !== level) {
    if (dom.level) dom.level.textContent = level;
    lastLevel = level;
  }

  if (force || lastBiomeName !== currentBiome.name) {
    if (dom.hudBiome) dom.hudBiome.textContent = currentBiome.name.slice(0, 7);
    lastBiomeName = currentBiome.name;
  }

  if (force || lastLives !== lives) {
    if (dom.lives) dom.lives.textContent = lives;
    lastLives = lives;
  }

  const sSec = Math.ceil(Math.max(0, shieldTimer) / 60);
  if (force || sSec !== lastShieldSec) {
    dom.shieldPower?.classList.toggle("hidden", sSec <= 0);
    if (dom.shieldTimer) dom.shieldTimer.textContent = sSec;
    lastShieldSec = sSec;
  }

  const mSec = Math.ceil(Math.max(0, magnetTimer) / 60);
  if (force || mSec !== lastMagnetSec) {
    dom.magnetPower?.classList.toggle("hidden", mSec <= 0);
    if (dom.magnetTimer) dom.magnetTimer.textContent = mSec;
    lastMagnetSec = mSec;
  }

  const bSec = Math.ceil(Math.max(0, boostTimer) / 60);
  if (force || bSec !== lastBoostSec) {
    dom.boostPower?.classList.toggle("hidden", bSec <= 0);
    if (dom.boostTimer) dom.boostTimer.textContent = bSec;
    lastBoostSec = bSec;
  }

  const slSec = Math.ceil(Math.max(0, slowTimer) / 60);
  if (force || slSec !== lastSlowSec) {
    dom.slowPower?.classList.toggle("hidden", slSec <= 0);
    if (dom.slowTimer) dom.slowTimer.textContent = slSec;
    lastSlowSec = slSec;
  }

  const hbSec = Math.ceil(Math.max(0, hoverboardTimer) / 60);
  dom.hoverboardPower?.classList.toggle("hidden", hbSec <= 0);
  if (dom.hoverboardTimer) dom.hoverboardTimer.textContent = hbSec;

  const jpSec = Math.ceil(Math.max(0, jetpackTimer) / 60);
  dom.jetpackPower?.classList.toggle("hidden", jpSec <= 0);
  if (dom.jetpackTimer) dom.jetpackTimer.textContent = jpSec;

  const ttSec = Math.ceil(Math.max(0, titanTimer) / 60);
  dom.titanPower?.classList.toggle("hidden", ttSec <= 0);
  if (dom.titanTimer) dom.titanTimer.textContent = ttSec;

  const frzSec = Math.ceil(Math.max(0, freezeTimer) / 60);
  dom.freezePower?.classList.toggle("hidden", frzSec <= 0);
  if (dom.freezeTimer) dom.freezeTimer.textContent = frzSec;

  const dblSec = Math.ceil(Math.max(0, doubleScoreTimer) / 60);
  dom.doubleScorePower?.classList.toggle("hidden", dblSec <= 0);
  if (dom.doubleScoreTimer) dom.doubleScoreTimer.textContent = dblSec;

  if (gameMode === "timeattack") {
    dom.timeAttackHud?.classList.remove("hidden");
    if (dom.timeAttackSec) dom.timeAttackSec.textContent = Math.max(0, Math.ceil(timeAttackRemaining)) + "s";
  } else {
    dom.timeAttackHud?.classList.add("hidden");
  }

  if (dom.hudHoverboardBtn) {
    dom.hudHoverboardBtn.classList.toggle("active", hoverboardActive);
    if (dom.hudHoverboardCount) {
      dom.hudHoverboardCount.textContent = `🛹 ${hoverboardCount}`;
    }
  }

  if (force || lastCombo !== comboMultiplier) {
    if (dom.hudCombo) {
      if (comboMultiplier > 1) {
        dom.hudCombo.classList.remove("hidden");
        if (dom.comboText) dom.comboText.textContent = `x${comboMultiplier}`;
      } else {
        dom.hudCombo.classList.add("hidden");
      }
    }
    lastCombo = comboMultiplier;
  }

  if (force || frame % 12 === 0) {
    const currentMission = MISSIONS_LIST[missionIndex % MISSIONS_LIST.length];
    if (currentMission) {
      let currentVal = 0;
      if (currentMission.type === "coins") currentVal = coins;
      else if (currentMission.type === "distance") currentVal = Math.floor(distance);
      else if (currentMission.type === "powerups") currentVal = runPowerupsCollected;
      else if (currentMission.type === "level") currentVal = level;
      else if (currentMission.type === "combo") currentVal = comboMultiplier;

      if (dom.missionText) {
        dom.missionText.textContent = `${currentMission.desc} (${Math.min(currentVal, currentMission.target)}/${currentMission.target}) • +${currentMission.reward}🪙`;
      }

      const pct = Math.floor(Math.min(100, (currentVal / currentMission.target) * 100));
      if (pct !== lastMissionPct && dom.missionProgress) {
        dom.missionProgress.style.width = pct + "%";
        lastMissionPct = pct;
      }
    }
  }
}

/* =========================================================
   CANVAS RENDERING: BACKGROUND & PARALLAX
========================================================= */
function drawBackground() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const b = currentBiome;

  // Dynamic Day-to-Night ambient cycle (smooth progression based on distance)
  const dayCycle = ((distance % 1400) / 1400); // 0..1
  const isNight = (dayCycle > 0.62 || dayCycle < 0.08);
  const isSunset = (dayCycle >= 0.35 && dayCycle <= 0.62);

  ctx.fillStyle = getCachedSkyGradient(b, height);
  ctx.fillRect(0, 0, width, height);

  // Nighttime ambient overlay & twinkling stars
  if (isNight) {
    ctx.fillStyle = "rgba(10, 15, 30, 0.45)";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    for (let i = 0; i < 28; i++) {
      const sx = ((i * 97) % width);
      const sy = ((i * 47) % (groundY - 120));
      const starAlpha = (Math.sin(frame * 0.05 + i) * 0.4 + 0.6);
      ctx.globalAlpha = starAlpha;
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1.0;

    // Glowing Crescent Moon
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(width - 90, 80, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.arc(width - 82, 74, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (isSunset) {
    ctx.fillStyle = "rgba(244, 63, 94, 0.16)";
    ctx.fillRect(0, 0, width, height);

    // Warm setting sun
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.arc(width - 85, 100, 32, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bright sun
    ctx.fillStyle = b.sunColor;
    ctx.beginPath();
    ctx.arc(width - 80, 95, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  const scenerySpeed = frame * speed * 0.15;

  // WORLD 1: 🏙️ CYBERPUNK CITY (Skyscrapers, neon windows, billboards, flying hovercars)
  if (b.theme === "city") {
    // Layer 1: Distant dark towers
    ctx.fillStyle = "#090d16";
    for (let bx = -120; bx < width + 120; bx += 80) {
      const off = (scenerySpeed * 0.4) % 80;
      const bH = 110 + ((bx * 23) % 90);
      ctx.fillRect(bx - off, groundY - bH, 65, bH);
    }
    // Layer 2: Closer skyscrapers with glowing neon windows
    for (let bx = -100; bx < width + 100; bx += 70) {
      const off = scenerySpeed % 70;
      const bH = 75 + ((bx * 31) % 75);
      const bX = bx - off;
      const bY = groundY - bH;
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(bX, bY, 56, bH);

      // Neon Windows
      for (let wy = bY + 10; wy < groundY - 12; wy += 14) {
        for (let wx = bX + 8; wx < bX + 46; wx += 12) {
          if ((wx + wy) % 5 === 0) {
            ctx.fillStyle = (wx % 2 === 0) ? "#00f0ff" : "#ec4899";
            ctx.fillRect(wx, wy, 6, 7);
          }
        }
      }
      // Rooftop antenna & holographic banner
      if (bx % 140 === 0) {
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(bX + 28, bY);
        ctx.lineTo(bX + 28, bY - 20);
        ctx.stroke();
        ctx.fillStyle = "#00f0ff";
        ctx.font = "bold 9px monospace";
        ctx.fillText("CYBER", bX + 28, bY - 24);
      }
    }
    // Flying futuristic hovercars in background sky
    for (let hc = 0; hc < 2; hc++) {
      const carX = ((frame * (1.2 + hc * 0.8) + hc * 300) % (width + 160)) - 80;
      const carY = 65 + hc * 45;
      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(carX, carY, 24, 6);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(carX, carY + 1, 3, 4); // Tail light
      ctx.fillStyle = "#facc15";
      ctx.fillRect(carX + 21, carY + 1, 3, 4); // Headlight
    }
  }
  // WORLD 2: 🏜️ DESERT RUINS & GREAT PYRAMIDS
  else if (b.theme === "desert") {
    // Distant Ancient Great Pyramids with 3D lighting!
    for (let px = -160; px < width + 160; px += 220) {
      const pOff = (scenerySpeed * 0.3) % 220;
      const pyrX = px - pOff;
      const pyrW = 180;
      const pyrH = 135;
      const pyrY = groundY;

      // Lit Golden Slope
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(pyrX, pyrY);
      ctx.lineTo(pyrX + pyrW * 0.45, pyrY - pyrH);
      ctx.lineTo(pyrX + pyrW * 0.45, pyrY);
      ctx.fill();

      // Shaded Bronze Slope
      ctx.fillStyle = "#b45309";
      ctx.beginPath();
      ctx.moveTo(pyrX + pyrW * 0.45, pyrY - pyrH);
      ctx.lineTo(pyrX + pyrW, pyrY);
      ctx.lineTo(pyrX + pyrW * 0.45, pyrY);
      ctx.fill();

      // Golden Capstone (Pyramidion)
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(pyrX + pyrW * 0.40, pyrY - pyrH + 24);
      ctx.lineTo(pyrX + pyrW * 0.45, pyrY - pyrH);
      ctx.lineTo(pyrX + pyrW * 0.50, pyrY - pyrH + 24);
      ctx.fill();
    }
    // Rolling desert sand dunes
    ctx.fillStyle = "#d97706";
    for (let dx = -140; dx < width + 140; dx += 120) {
      const off = scenerySpeed % 120;
      ctx.beginPath();
      ctx.arc(dx + 60 - off, groundY + 45, 95, Math.PI, 0);
      ctx.fill();
    }
    // Palm tree silhouettes
    ctx.fillStyle = "#78350f";
    for (let tx = 80; tx < width + 100; tx += 260) {
      const tOff = (scenerySpeed * 0.7) % 260;
      const tX = tx - tOff;
      ctx.fillRect(tX, groundY - 45, 6, 45);
      ctx.beginPath();
      ctx.arc(tX + 3, groundY - 48, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // WORLD 3: ❄️ SNOWY MOUNTAIN & ICE PEAKS
  else if (b.theme === "snow") {
    // Jagged alpine mountain peaks
    for (let mx = -140; mx < width + 140; mx += 140) {
      const mOff = (scenerySpeed * 0.35) % 140;
      const mX = mx - mOff;
      const mH = 130 + ((mx * 19) % 50);
      // Mountain base
      ctx.fillStyle = "#0369a1";
      ctx.beginPath();
      ctx.moveTo(mX, groundY);
      ctx.lineTo(mX + 70, groundY - mH);
      ctx.lineTo(mX + 140, groundY);
      ctx.fill();
      // Glistening Snow Cap
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(mX + 45, groundY - mH * 0.65);
      ctx.lineTo(mX + 70, groundY - mH);
      ctx.lineTo(mX + 95, groundY - mH * 0.65);
      ctx.lineTo(mX + 80, groundY - mH * 0.58);
      ctx.lineTo(mX + 70, groundY - mH * 0.62);
      ctx.lineTo(mX + 60, groundY - mH * 0.58);
      ctx.fill();
    }
    // Snow-frosted evergreen pine trees
    for (let px = -60; px < width + 60; px += 95) {
      const pOff = scenerySpeed % 95;
      const treeX = px - pOff;
      ctx.fillStyle = "#064e3b";
      ctx.beginPath();
      ctx.moveTo(treeX, groundY);
      ctx.lineTo(treeX + 15, groundY - 55);
      ctx.lineTo(treeX + 30, groundY);
      ctx.fill();
      // Snow on tree branches
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(treeX + 5, groundY - 26);
      ctx.lineTo(treeX + 15, groundY - 55);
      ctx.lineTo(treeX + 25, groundY - 26);
      ctx.fill();
    }
  }
  // WORLD 4: 🌋 MAGMA CAVERNS
  else if (b.theme === "volcano") {
    ctx.fillStyle = "#1c0a0a";
    for (let px = -120; px < width + 120; px += 110) {
      const offset = scenerySpeed % 110;
      ctx.beginPath();
      ctx.moveTo(px - offset, groundY);
      ctx.lineTo(px + 55 - offset, groundY - 110);
      ctx.lineTo(px + 110 - offset, groundY);
      ctx.closePath();
      ctx.fill();
    }
  }
  // WORLD 5: 🌌 COSMIC NEBULA
  else if (b.theme === "space") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    for (let i = 0; i < 20; i++) {
      const sx = ((i * 127) % width);
      const sy = ((i * 59) % (groundY - 100));
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.beginPath();
    ctx.arc(width - 80, 100, 24, 0, Math.PI * 2);
    ctx.fillStyle = "#818cf8";
    ctx.fill();
    ctx.strokeStyle = "rgba(192, 132, 252, 0.6)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // WORLD 6: 🏛️ GOLDEN TEMPLE
  else if (b.theme === "temple") {
    ctx.fillStyle = "#ca8a04";
    for (let colX = -60; colX < width + 60; colX += 90) {
      const cOff = scenerySpeed % 90;
      ctx.fillRect(colX - cOff, groundY - 90, 18, 90);
      ctx.fillRect(colX - cOff - 4, groundY - 95, 26, 6);
    }
  }
  // WORLD 7: 🟩 QUANTUM MATRIX
  else if (b.theme === "matrix") {
    ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
    ctx.font = "12px monospace";
    for (let mx = 10; mx < width; mx += 50) {
      const charY = ((frame * 3 + mx * 7) % (groundY - 50));
      ctx.fillText("01", mx, charY);
    }
  }

  // Ground and road surface
  ctx.fillStyle = b.groundColor;
  ctx.fillRect(0, groundY, width, 5);

  ctx.fillStyle = b.floorColor;
  ctx.fillRect(0, groundY + 5, width, height - groundY);

  ctx.strokeStyle = b.markColor;
  ctx.lineWidth = 3;
  for (let x = -80; x < width + 80; x += 80) {
    const offset = (frame * speed * 1.5) % 80;
    ctx.beginPath();
    ctx.moveTo(x - offset, groundY + 45);
    ctx.lineTo(x + 35 - offset, groundY + 45);
    ctx.stroke();
  }
}

/* =========================================================
   CANVAS RENDERING: PLAYER & GLIDER (ADAPTIVE VISIBILITY)
========================================================= */
function getPlayerRimColor(bodyColor) {
  const theme = currentBiome?.theme || "city";
  const isDarkChar = (bodyColor === "#111111" || bodyColor === "#0f172a" || bodyColor === "#334155" || bodyColor === "#047857");

  if (theme === "snow" || theme === "desert") {
    // In bright snowy or desert biomes, ensure crisp dark contrast rim
    return isDarkChar ? "rgba(15, 23, 42, 0.90)" : "rgba(15, 23, 42, 0.85)";
  } else if (theme === "city" || theme === "space" || theme === "volcano" || theme === "matrix") {
    // In dark neon, space, or magma biomes, luminous rim guarantees character pops against dark roads
    return isDarkChar ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.80)";
  }
  return isDarkChar ? "rgba(255, 255, 255, 0.88)" : "rgba(15, 23, 42, 0.82)";
}

function drawPlayer() {
  const x = player.x;
  const y = player.y;
  const currentHeight = player.sliding ? player.height * 0.52 : player.height;

  let bodyColor = "#111111";
  if (currentChar === "golden") bodyColor = "#d4af37";
  else if (currentChar === "cyber") bodyColor = "#0f172a";
  else if (currentChar === "astronaut") bodyColor = "#e2e8f0";
  else if (currentChar === "titan") bodyColor = "#334155";
  else if (currentChar === "cybergirl") bodyColor = "#db2777";
  else if (currentChar === "phoenix") bodyColor = "#d97706";
  else if (currentChar === "dino") bodyColor = "#047857";

  const rimColor = getPlayerRimColor(bodyColor);

  // CUSTOM RUNNING TRAIL PARTICLES
  if (gameRunning && !paused && frame % 3 === 0) {
    const trailDef = TRAILS[currentTrail] || TRAILS.cyan;
    createParticles(x - 4, y + currentHeight - 6, 1, trailDef.color);
  }

  // HOVERBOARD UNDER FEET
  if (hoverboardActive) {
    ctx.save();
    ctx.fillStyle = "#10b981";
    ctx.shadowColor = "#34d399";
    ctx.shadowBlur = 10;
    const boardY = y + currentHeight + 3;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x - 12, boardY, player.width + 24, 7, 4) : ctx.rect(x - 12, boardY, player.width + 24, 7);
    ctx.fill();

    // Thruster flames
    ctx.fillStyle = (frame % 4 < 2) ? "#38bdf8" : "#06b6d4";
    ctx.fillRect(x - 14, boardY + 1, 5, 5);
    ctx.fillRect(x + player.width + 9, boardY + 1, 5, 5);
    ctx.restore();
  }

  // JETPACK BOOSTER
  if (jetpackActive) {
    ctx.save();
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x - 11, y + 10, 9, 22);
    // Exhaust fire
    ctx.fillStyle = (frame % 4 < 2) ? "#f59e0b" : "#ef4444";
    ctx.beginPath();
    ctx.moveTo(x - 11, y + 32);
    ctx.lineTo(x - 6.5, y + 44 + Math.random() * 8);
    ctx.lineTo(x - 2, y + 32);
    ctx.fill();
    ctx.restore();
  }

  // MEGA TITAN PULSING AURA
  if (titanActive) {
    ctx.save();
    ctx.strokeStyle = "rgba(168, 85, 247, 0.8)";
    ctx.lineWidth = 4;
    ctx.shadowColor = "#a855f7";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(x + player.width / 2, y + player.height / 2, 42 + Math.sin(frame * 0.2) * 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // GLIDER PARACHUTE / WING (When gliding in air)
  if (player.gliding) {
    ctx.save();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(x + player.width / 2, y - 28, 26, Math.PI, 0);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + player.width / 2 - 24, y - 28);
    ctx.lineTo(x + player.width / 2, y - 10);
    ctx.lineTo(x + player.width / 2 + 24, y - 28);
    ctx.stroke();
    ctx.restore();
  }

  /* ADAPTIVE CONTRAST OUTLINE (HEAD & TORSO) */
  ctx.save();
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x + 4, y + 9, player.width - 8, currentHeight - 8);

  ctx.beginPath();
  ctx.arc(x + player.width / 2, y - 8, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  /* BODY */
  ctx.fillStyle = bodyColor;
  ctx.fillRect(x + 5, y + 10, player.width - 10, currentHeight - 10);

  /* HEAD */
  ctx.beginPath();
  ctx.arc(x + player.width / 2, y - 8, 15, 0, Math.PI * 2);
  ctx.fill();

  /* DETAILS */
  if (currentChar === "cyber") {
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(x + player.width / 2 - 2, y - 13, 14, 5);
  } else if (currentChar === "golden") {
    ctx.fillStyle = "#ffd700";
    ctx.beginPath();
    ctx.moveTo(x + player.width / 2 - 8, y - 22);
    ctx.lineTo(x + player.width / 2 - 4, y - 18);
    ctx.lineTo(x + player.width / 2, y - 24);
    ctx.lineTo(x + player.width / 2 + 4, y - 18);
    ctx.lineTo(x + player.width / 2 + 8, y - 22);
    ctx.lineTo(x + player.width / 2 + 8, y - 16);
    ctx.lineTo(x + player.width / 2 - 8, y - 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 5, y - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (currentChar === "ninja") {
    ctx.fillStyle = "#e63946";
    ctx.fillRect(x + 2, y + 6, player.width - 4, 5);
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 8);
    ctx.lineTo(x - 14, y + 6 + Math.sin(player.animation * 0.4) * 4);
    ctx.lineTo(x - 10, y + 14 + Math.sin(player.animation * 0.4) * 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + player.width / 2 + 3, y - 11, 4, 2.5);
  } else if (currentChar === "astronaut") {
    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 3, y - 8, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + player.width / 2 + 4, y - 11, 3, 3);
  } else if (currentChar === "titan") {
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(x + player.width / 2 - 2, y - 12, 13, 4);
    ctx.fillStyle = "#64748b";
    ctx.fillRect(x + 3, y + 12, player.width - 6, 6);
  } else if (currentChar === "cybergirl") {
    ctx.fillStyle = "#f472b6";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 - 8, y - 16, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 5, y - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (currentChar === "phoenix") {
    ctx.fillStyle = "#ea580c";
    ctx.beginPath();
    ctx.moveTo(x + player.width / 2 - 6, y - 16);
    ctx.lineTo(x + player.width / 2 - 2, y - 26);
    ctx.lineTo(x + player.width / 2 + 4, y - 18);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 5, y - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (currentChar === "dino") {
    ctx.fillStyle = "#10b981";
    for (let sp = 0; sp < 3; sp++) {
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 12 + sp * 8);
      ctx.lineTo(x - 5, y + 16 + sp * 8);
      ctx.lineTo(x + 2, y + 20 + sp * 8);
      ctx.fill();
    }
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 5, y - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + player.width / 2 + 5, y - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ARMS WITH ADAPTIVE CONTRAST OUTLINE */
  ctx.lineCap = "round";

  if (player.sliding) {
    // Contrast underlay
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 22);
    ctx.lineTo(x - 5, y + 28);
    ctx.stroke();

    // Foreground arm
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 22);
    ctx.lineTo(x - 5, y + 28);
    ctx.stroke();
  } else {
    const arm = Math.sin(player.animation * 0.35) * 7;
    // Contrast underlay for both arms
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 20);
    ctx.lineTo(x - 3, y + 28 + arm);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + player.width - 8, y + 20);
    ctx.lineTo(x + player.width + 3, y + 28 - arm);
    ctx.stroke();

    // Foreground arms
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 20);
    ctx.lineTo(x - 3, y + 28 + arm);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + player.width - 8, y + 20);
    ctx.lineTo(x + player.width + 3, y + 28 - arm);
    ctx.stroke();
  }

  /* LEGS WITH ADAPTIVE CONTRAST OUTLINE */
  if (!player.sliding) {
    const leg = player.jumping ? 0 : Math.sin(player.animation * 0.35) * 6;
    // Contrast underlay
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(x + 13, y + currentHeight);
    ctx.lineTo(x + 8 + leg, y + currentHeight + 14);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + player.width - 13, y + currentHeight);
    ctx.lineTo(x + player.width - 8 - leg, y + currentHeight + 14);
    ctx.stroke();

    // Foreground legs
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 13, y + currentHeight);
    ctx.lineTo(x + 8 + leg, y + currentHeight + 14);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + player.width - 13, y + currentHeight);
    ctx.lineTo(x + player.width - 8 - leg, y + currentHeight + 14);
    ctx.stroke();
  }

  /* SHIELD EFFECT */
  if (shieldTimer > 0) {
    ctx.strokeStyle = upgrades.shield >= 4 ? "#0284c7" : "#111111";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x + player.width / 2, y + player.height / 2, 38, 0, Math.PI * 2);
    ctx.stroke();
  }

  /* SPEED BOOST TRAIL */
  if (boostTimer > 0) {
    ctx.strokeStyle = currentChar === "cyber" ? "rgba(0, 240, 255, 0.4)" : "rgba(17, 17, 17, 0.25)";
    ctx.lineWidth = 3;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x - i * 12, y + 16 + i * 7);
      ctx.lineTo(x - i * 28, y + 16 + i * 7);
      ctx.stroke();
    }
  }
}

/* =========================================================
   CANVAS RENDERING: OBSTACLES (FAIR HANGING BOX & WIRES)
========================================================= */
function drawObstacles() {
  obstacles.forEach((obstacle) => {
    ctx.fillStyle = "#111111";

    if (obstacle.type === "hanging") {
      // Elevated platform crate: solid walkable top surface & slide clearance underneath
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

      // Bright landing top platform strip (indicates safe walkable surface)
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, 4);

      // Warning hazard stripes
      ctx.fillStyle = "#f59e0b";
      for (let sx = obstacle.x + 4; sx < obstacle.x + obstacle.width - 6; sx += 10) {
        ctx.fillRect(sx, obstacle.y + 6, 5, obstacle.height - 10);
      }

      // Amber warning beacon
      ctx.fillStyle = frame % 20 < 10 ? "#ef4444" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(obstacle.x + obstacle.width / 2, obstacle.y + 7, 3, 0, Math.PI * 2);
      ctx.fill();

      // Thin cable from ceiling (purely visual)
      ctx.strokeStyle = "rgba(100, 116, 139, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(obstacle.x + obstacle.width / 2, 0);
      ctx.lineTo(obstacle.x + obstacle.width / 2, obstacle.y);
      ctx.stroke();

    } else if (obstacle.type === "creature") {
      const cy = obstacle.y + Math.sin(frame * 0.15) * 5;

      ctx.fillStyle = currentBiome.theme === "volcano" ? "#ef4444" : "#1e293b";
      ctx.beginPath();
      ctx.ellipse(obstacle.x + obstacle.width / 2, cy + obstacle.height / 2, obstacle.width / 2, obstacle.height / 2.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = currentBiome.theme === "matrix" ? "#34d399" : (currentBiome.theme === "volcano" ? "#fbbf24" : "#00f0ff");
      ctx.beginPath();
      ctx.arc(obstacle.x + 12, cy + obstacle.height / 2, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(obstacle.x + obstacle.width / 2, cy);
      ctx.lineTo(obstacle.x + obstacle.width + 6, cy - 8 + Math.sin(frame * 0.3) * 6);
      ctx.stroke();

    } else {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(obstacle.x + 6, obstacle.y + 7, obstacle.width - 12, 4);
    }
  });
}

function drawCoins() {
  coinsObjects.forEach((coin) => {
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#f59e0b";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.radius - 3, 0, Math.PI * 2);
    ctx.fillStyle = "#fbbf24";
    ctx.fill();

    ctx.fillStyle = "#d97706";
    ctx.font = "bold 10px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("¢", coin.x, coin.y);
  });
}

function drawHearts() {
  heartItems.forEach((h) => {
    ctx.save();
    ctx.translate(h.x, h.y);

    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(-12, -10, -14, 4, 0, 16);
    ctx.bezierCurveTo(14, 4, 12, -10, 0, 4);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.beginPath();
    ctx.arc(-4, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });
}

function drawMysteryBoxes() {
  mysteryBoxes.forEach((box) => {
    ctx.fillStyle = "#8b5cf6";
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(box.x, box.y, box.size, box.size, 6) : ctx.rect(box.x, box.y, box.size, box.size);
    ctx.fill();

    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(box.x + box.size / 2 - 2, box.y, 4, box.size);
    ctx.fillRect(box.x, box.y + box.size / 2 - 2, box.size, 4);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", box.x + box.size / 2, box.y + box.size / 2);
  });
}

function drawPowerups() {
  powerupItems.forEach((p) => {
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(p.x, p.y, p.size, p.size, 6) : ctx.rect(p.x, p.y, p.size, p.size);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const icon = p.type === "shield" ? "🛡" : p.type === "magnet" ? "🧲" : (p.type === "boost" ? "⚡" : p.type === "slow" ? "⏳" : p.type === "hoverboard" ? "🛹" : p.type === "jetpack" ? "🚀" : "🧪");
    ctx.fillText(icon, p.x + p.size / 2, p.y + p.size / 2);
  });
}

function drawParticles() {
  particles.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.life / 25);
    ctx.fillStyle = p.color || "#111111";
    ctx.fillRect(p.x, p.y, 4, 4);
  });
  ctx.globalAlpha = 1;
}

function drawFloatingTexts() {
  floatingTexts.forEach((ft) => {
    ctx.save();
    ctx.globalAlpha = ft.opacity;
    ctx.fillStyle = ft.color;
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });
}

function drawTouchFeedback() {
  if (!touchVisualActive) return;
  ctx.save();
  ctx.strokeStyle = "rgba(255, 215, 0, 0.7)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(touchVisualX, touchVisualY, 24, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 215, 0, 0.25)";
  ctx.beginPath();
  ctx.arc(touchVisualX, touchVisualY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  if (!ctx) return;

  drawBackground();
  drawWeather();
  drawCoins();
  drawHearts();
  drawMysteryBoxes();
  drawPowerups();
  drawObstacles();
  drawBoss();
  drawChaserMonster();
  drawParticles();
  drawPet();
  drawPlayer();
  drawFloatingTexts();
  drawTouchFeedback();
}

/* =========================================================
   DELTA-TIME GAME LOOP
========================================================= */
function gameLoop(now = performance.now()) {
  if (!gameRunning) return;

  const t = typeof now === "number" && !isNaN(now) ? now : performance.now();
  const time = t;

  pollGamepads();

  const rawDelta = (t - lastFrameTime) / 1000;
  lastFrameTime = t;

  // Bounded delta-time: prevents frame drop or tab-switch speed spikes!
  const dt = Math.min(Math.max(rawDelta, 0.005), 0.022);
  const timeScale = dt * 60;

  if (!paused) {
    update(timeScale);
    draw();
  }

  animationId = requestAnimationFrame(gameLoop);
}

/* =========================================================
   MODAL WINDOW & SYSTEM CONTENT
========================================================= */
function openModal(title, content) {
  $("modalTitle").textContent = title;
  $("modalContent").innerHTML = content;
  $("modal")?.classList.remove("hidden");
}

function closeModal() {
  $("modal")?.classList.add("hidden");
}

/* =========================================================
   ⚡ UPGRADES & SHOP MENU (18 COMPREHENSIVE UPGRADES & TABS)
========================================================= */
let upgradeActiveTab = "all";

function getDiscountMultiplier() {
  if (upgrades.discountCard >= 3) return 0.65;
  if (upgrades.discountCard >= 2) return 0.75;
  if (upgrades.discountCard >= 1) return 0.85;
  return 1.0;
}

const UPGRADES_CONFIG = [
  // SURVIVAL
  { id: "maxLives", name: "❤️ Max Health Hearts", cat: "survival", max: 5, costs: [0, 300, 600, 1100, 1800], desc: "Start every run with up to 7 hearts for ultimate endurance." },
  { id: "shield", name: "🛡️ Shield Armor", cat: "survival", max: 5, costs: [0, 120, 250, 500, 900], desc: "Extended duration; absorbs 2 full hits before breaking at Lv 4+." },
  { id: "autoRevive", name: "💚 Auto-Revive Phoenix", cat: "survival", boolean: true, cost: 480, desc: "Automatically resurrects with 2 hearts once per run for FREE!" },
  { id: "slowReflex", name: "⏳ Slow-Mo Reflexes", cat: "survival", max: 4, costs: [0, 150, 320, 650], desc: "Extends Time Warp duration and expands dodging reflex time." },
  { id: "nearMissCharge", name: "🛡️ Near-Miss Reflector", cat: "survival", max: 3, costs: [0, 180, 420], desc: "Grazing obstacles awards +50 score and recharges your shield!" },

  // COINS & LOOT
  { id: "magnet", name: "🧲 Coin Magnet Power", cat: "coins", max: 5, costs: [0, 100, 200, 400, 750], desc: "Increases coin pull radius up to 600px and suction speed." },
  { id: "multiplier", name: "🪙 Coin Multiplier", cat: "coins", max: 5, costs: [0, 150, 300, 600, 1200], desc: "Increases coins earned per pickup from 1x up to 5x!" },
  { id: "passiveVacuum", name: "🌀 Ambient Vacuum", cat: "coins", max: 4, costs: [0, 140, 300, 650], desc: "Permanent ambient magnetic field pulls coins within 200px." },
  { id: "coinFrenzy", name: "🌟 Coin Rush Frenzy", cat: "coins", boolean: true, cost: 450, desc: "Every 40 coins collected unleashes a 5-second golden coin shower!" },
  { id: "luckyRadar", name: "🎁 Lucky Box Radar", cat: "coins", max: 3, costs: [0, 180, 380], desc: "Increases spawn chance of Mystery Boxes and Health Hearts." },
  { id: "discountCard", name: "💰 Golden Discount Card", cat: "coins", max: 3, costs: [0, 220, 500], desc: "Permanently slashes all upgrade shop costs by 15%, 25%, 35%!" },

  // AGILITY & MOVEMENT
  { id: "doubleJump", name: "✨ Double Jump Ability", cat: "agility", boolean: true, cost: 250, desc: "Perform an acrobatic second leap mid-air to clear obstacles." },
  { id: "glider", name: "🪂 Parachute Glider Wing", cat: "agility", boolean: true, cost: 320, desc: "Hold finger or swipe up in mid-air to float gently over danger." },
  { id: "highJump", name: "🦘 High Leap Spring", cat: "agility", max: 3, costs: [0, 160, 360], desc: "Increases jump height by up to 35% for effortless clearance." },
  { id: "boxSmasher", name: "💥 Demolition Smasher", cat: "agility", boolean: true, cost: 380, desc: "Sliding directly crushes ground boxes for +50 bonus score!" },
  { id: "boost", name: "⚡ Boost Overdrive", cat: "agility", max: 5, costs: [0, 100, 220, 450, 800], desc: "Controlled turbo speed, complete invincibility, and 2x score." },
  { id: "headstart", name: "🚀 Rocket Headstart", cat: "agility", boolean: true, cost: 420, desc: "Launch 250m ahead into the stage with free +35 coins!" },
  { id: "comboLegend", name: "💫 Combo Legend", cat: "agility", max: 4, costs: [0, 180, 400, 850], desc: "Increases maximum combo multiplier up to 12x with slower decay." }
];

function updateUpgradeBadge() {
  const badge = $("upgradeBadge");
  if (!badge) return;
  const discount = getDiscountMultiplier();
  let affordableCount = 0;

  for (const cfg of UPGRADES_CONFIG) {
    if (cfg.boolean) {
      if (!upgrades[cfg.id]) {
        const finalCost = Math.round(cfg.cost * discount);
        if (totalCoins >= finalCost) affordableCount++;
      }
    } else {
      const curLvl = upgrades[cfg.id] || 1;
      if (curLvl < cfg.max) {
        const baseCost = cfg.costs[curLvl];
        const finalCost = Math.round(baseCost * discount);
        if (totalCoins >= finalCost) affordableCount++;
      }
    }
  }

  if (affordableCount > 0) {
    badge.textContent = `${affordableCount} UP`;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function showUpgrades(selectedTab = upgradeActiveTab) {
  upgradeActiveTab = selectedTab;
  const discount = getDiscountMultiplier();

  function renderDots(current, max) {
    let html = '<div class="upgrade-level-dots">';
    for (let i = 1; i <= max; i++) {
      html += `<span class="level-dot ${i <= current ? 'active' : ''}"></span>`;
    }
    html += '</div>';
    return html;
  }

  const filtered = UPGRADES_CONFIG.filter(u => selectedTab === "all" || u.cat === selectedTab);

  let cardsHtml = "";
  for (const item of filtered) {
    if (item.boolean) {
      const isUnlocked = !!upgrades[item.id];
      const finalCost = Math.round(item.cost * discount);
      cardsHtml += `
        <div class="upgrade-card">
          <div class="upgrade-header">
            <span class="upgrade-title">${item.name}</span>
            <span class="upgrade-title">${isUnlocked ? '✅' : '🔒'}</span>
          </div>
          <div class="upgrade-desc">${item.desc}</div>
          <div class="upgrade-action-row">
            <span>${isUnlocked ? 'Unlocked' : 'Locked'}</span>
            <button class="upgrade-btn" data-upg-bool="${item.id}" data-cost="${finalCost}" ${isUnlocked ? 'disabled' : ''}>
              ${isUnlocked ? 'UNLOCKED' : `UNLOCK (${finalCost} 🪙)`}
            </button>
          </div>
        </div>
      `;
    } else {
      const curLvl = upgrades[item.id] || 1;
      const isMax = curLvl >= item.max;
      const baseCost = isMax ? 0 : item.costs[curLvl];
      const finalCost = Math.round(baseCost * discount);

      cardsHtml += `
        <div class="upgrade-card">
          <div class="upgrade-header">
            <span class="upgrade-title">${item.name}</span>
            ${renderDots(curLvl, item.max)}
          </div>
          <div class="upgrade-desc">${item.desc}</div>
          <div class="upgrade-action-row">
            <span>Level ${curLvl}/${item.max}</span>
            <button class="upgrade-btn" data-upg-tier="${item.id}" data-cost="${finalCost}" ${isMax ? 'disabled' : ''}>
              ${isMax ? 'MAX LEVEL' : `UPGRADE (${finalCost} 🪙)`}
            </button>
          </div>
        </div>
      `;
    }
  }

  const html = `
    <div class="shop-coins-header">
      <span>Total Coins:</span>
      <strong>${totalCoins} 🪙</strong>
      ${discount < 1.0 ? `<small style="color:#ffd700; margin-left:6px;">(-${Math.round((1 - discount) * 100)}% Discount)</small>` : ''}
    </div>

    <!-- CATEGORY TABS -->
    <div class="upgrade-tabs">
      <button class="tab-btn ${selectedTab === 'all' ? 'active' : ''}" data-tab="all">🌟 ALL (18)</button>
      <button class="tab-btn ${selectedTab === 'survival' ? 'active' : ''}" data-tab="survival">🛡️ SURVIVAL (5)</button>
      <button class="tab-btn ${selectedTab === 'coins' ? 'active' : ''}" data-tab="coins">🪙 COINS (6)</button>
      <button class="tab-btn ${selectedTab === 'agility' ? 'active' : ''}" data-tab="agility">⚡ AGILITY (7)</button>
    </div>

    <div class="upgrades-list">
      ${cardsHtml}
    </div>
  `;

  openModal("⚡ Upgrades & Power", html);

  // Bind category tabs
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      soundClick();
      showUpgrades(tab);
    });
  });

  // Bind tier upgrades
  document.querySelectorAll("[data-upg-tier]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-upg-tier");
      const cost = Number(btn.getAttribute("data-cost"));
      const cfg = UPGRADES_CONFIG.find(u => u.id === id);
      if (!cfg) return;

      const curLvl = upgrades[id] || 1;
      if (curLvl >= cfg.max) return;

      if (totalCoins < cost) {
        showAlert("Not Enough Coins", `You need ${cost} coins!`);
        return;
      }

      totalCoins -= cost;
      upgrades[id] = curLvl + 1;
      saveUpgrades();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      updateUpgradeBadge();
      soundPowerup();
      showUpgrades(selectedTab);
    });
  });

  // Bind boolean upgrades
  document.querySelectorAll("[data-upg-bool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-upg-bool");
      const cost = Number(btn.getAttribute("data-cost"));
      if (upgrades[id]) return;

      if (totalCoins < cost) {
        showAlert("Not Enough Coins", `You need ${cost} coins!`);
        return;
      }

      totalCoins -= cost;
      upgrades[id] = true;
      saveUpgrades();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      updateUpgradeBadge();
      soundPowerup();
      showUpgrades(selectedTab);
    });
  });
}

/* =========================================================
   👤 CHARACTERS & TRAILS WARDROBE
========================================================= */
let characterTab = "chars"; // "chars" or "trails"

function showCharacters() {
  let tabsHtml = `
    <div class="shop-tabs">
      <button class="tab-btn ${characterTab === 'chars' ? 'active' : ''}" id="tabChars">👤 RUNNERS</button>
      <button class="tab-btn ${characterTab === 'trails' ? 'active' : ''}" id="tabTrails">✨ TRAILS</button>
    </div>
    <div class="shop-coins-header">
      <span>Total Coins:</span>
      <strong>${totalCoins} 🪙</strong>
    </div>
  `;

  if (characterTab === "chars") {
    tabsHtml += `<div class="characters-grid">`;
    for (const key in CHARACTERS) {
      const char = CHARACTERS[key];
      const isUnlocked = unlockedChars.includes(char.id);
      const isSelected = currentChar === char.id;

      tabsHtml += `
        <div class="char-card ${isSelected ? 'selected' : ''}">
          <div class="char-avatar-box">${char.icon}</div>
          <div class="char-info">
            <div class="char-name">${char.name}</div>
            <div class="char-perk">${char.perk}</div>
          </div>
          ${
            isSelected
              ? '<button class="char-btn active-btn">ACTIVE</button>'
              : isUnlocked
              ? `<button class="char-btn equip-btn" data-char="${char.id}">EQUIP</button>`
              : `<button class="char-btn unlock-btn" data-unlock="${char.id}">UNLOCK (${char.cost}🪙)</button>`
          }
        </div>
      `;
    }
    tabsHtml += `</div>`;
  } else {
    tabsHtml += `<div class="trails-grid">`;
    for (const key in TRAILS) {
      const tr = TRAILS[key];
      const isSelected = currentTrail === tr.id;
      tabsHtml += `
        <div class="trail-card ${isSelected ? 'selected' : ''}" data-trail="${tr.id}">
          <div class="trail-preview" style="background: ${tr.color};"></div>
          <div class="trail-name">${tr.name}</div>
          ${isSelected ? '<span class="track-status-badge" style="background:#111;color:#fff;">EQUIPPED</span>' : '<button class="char-btn equip-btn">EQUIP</button>'}
        </div>
      `;
    }
    tabsHtml += `</div>`;
  }

  openModal("👤 Characters & Wardrobe", tabsHtml);

  $("tabChars")?.addEventListener("click", () => {
    characterTab = "chars";
    soundClick();
    showCharacters();
  });

  $("tabTrails")?.addEventListener("click", () => {
    characterTab = "trails";
    soundClick();
    showCharacters();
  });

  document.querySelectorAll("[data-char]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-char");
      currentChar = id;
      saveCharacters();
      soundClick();
      showCharacters();
    });
  });

  document.querySelectorAll("[data-trail]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-trail");
      currentTrail = id;
      saveTrail();
      soundClick();
      showCharacters();
    });
  });

  document.querySelectorAll("[data-unlock]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-unlock");
      const char = CHARACTERS[id];
      if (totalCoins < char.cost) {
        showAlert("Not Enough Coins", `You need ${char.cost} coins to unlock!`);
        return;
      }
      totalCoins -= char.cost;
      unlockedChars.push(id);
      currentChar = id;
      saveCharacters();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showCharacters();
    });
  });
}

/* =========================================================
   🐾 COMPANION PETS & DRONES
========================================================= */
function showPets() {
  let html = `
    <div class="shop-coins-header">
      <span>Total Coins:</span>
      <strong>${totalCoins} 🪙</strong>
    </div>
    <div class="pets-grid">
  `;

  for (const key in PETS) {
    const pet = PETS[key];
    const isUnlocked = unlockedPets.includes(pet.id);
    const isSelected = currentPet === pet.id;

    html += `
      <div class="pet-card ${isSelected ? 'selected' : ''}">
        <div class="pet-avatar-box">${pet.icon}</div>
        <div class="pet-info">
          <div class="pet-name">${pet.name}</div>
          <div class="pet-perk">${pet.perk}</div>
        </div>
        ${
          isSelected
            ? '<button class="char-btn active-btn">ACTIVE</button>'
            : isUnlocked
            ? `<button class="char-btn equip-btn" data-pet="${pet.id}">EQUIP</button>`
            : `<button class="char-btn unlock-btn" data-unlock-pet="${pet.id}">UNLOCK (${pet.cost}🪙)</button>`
        }
      </div>
    `;
  }
  html += `</div>`;

  openModal("🐾 Companion Pets & Drones", html);

  document.querySelectorAll("[data-pet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-pet");
      currentPet = id;
      savePets();
      soundClick();
      showPets();
    });
  });

  document.querySelectorAll("[data-unlock-pet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-unlock-pet");
      const pet = PETS[id];
      if (totalCoins < pet.cost) {
        showAlert("Not Enough Coins", `You need ${pet.cost} coins to unlock!`);
        return;
      }
      totalCoins -= pet.cost;
      unlockedPets.push(id);
      currentPet = id;
      savePets();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showPets();
    });
  });
}

/* =========================================================
   🎡 LUCKY SPIN WHEEL
========================================================= */
const WHEEL_PRIZES = [
  { text: "100 🪙", type: "coins", val: 100, color: "#3b82f6" },
  { text: "🛹 Hoverboard", type: "board", val: 1, color: "#10b981" },
  { text: "250 🪙", type: "coins", val: 250, color: "#f59e0b" },
  { text: "🎁 Mystery Box", type: "mystery", val: 1, color: "#8b5cf6" },
  { text: "500 🪙", type: "coins", val: 500, color: "#ec4899" },
  { text: "🛡️ Max Shield", type: "shield", val: 1, color: "#06b6d4" },
  { text: "💎 1,000 JACKPOT!", type: "coins", val: 1000, color: "#eab308" },
  { text: "🐾 150 Snack", type: "coins", val: 150, color: "#6366f1" }
];

let isWheelSpinning = false;
let wheelRotation = 0;

function showLuckySpin() {
  const isFree = (Date.now() - lastSpinTime > 2 * 60 * 60 * 1000) || lastSpinTime === 0;

  const html = `
    <div class="wheel-container">
      <div class="wheel-canvas-box">
        <div class="wheel-pointer"></div>
        <canvas id="wheelCanvas" width="260" height="260" style="max-width: 100%; height: auto; aspect-ratio: 1 / 1;"></canvas>
      </div>

      <div class="wheel-action-box">
        <button id="spinActionBtn" class="spin-btn-action" ${isWheelSpinning ? 'disabled' : ''}>
          ${isFree ? '🎡 FREE SPIN!' : '🎡 SPIN (50 🪙)'}
        </button>
        <small style="color: #334155; font-size: 12px; font-weight: 600;">
          ${isFree ? 'Free spin available now!' : 'Next free spin in 2 hours or spin with 50 coins'}
        </small>
        <div id="wheelResultBox"></div>
      </div>
    </div>
  `;

  openModal("🎡 Lucky Spin Wheel", html);

  renderWheel(wheelRotation);

  $("spinActionBtn")?.addEventListener("click", () => {
    if (isWheelSpinning) return;
    const canSpinFree = (Date.now() - lastSpinTime > 2 * 60 * 60 * 1000) || lastSpinTime === 0;
    if (!canSpinFree && totalCoins < 50) {
      showAlert("Not Enough Coins", "You need 50 coins to spin, or wait for the free spin timer!");
      return;
    }

    if (!canSpinFree) {
      totalCoins -= 50;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
    } else {
      lastSpinTime = Date.now();
      localStorage.setItem("asbilyLastSpinTime", lastSpinTime);
      updateSpinBadge();
    }

    isWheelSpinning = true;
    $("spinActionBtn").disabled = true;
    $("wheelResultBox").innerHTML = "";

    // Pick target prize
    const targetIdx = Math.floor(Math.random() * WHEEL_PRIZES.length);
    const sliceAngle = (Math.PI * 2) / WHEEL_PRIZES.length;
    const fullSpins = 5 + Math.floor(Math.random() * 3);
    const targetRotation = wheelRotation + (fullSpins * Math.PI * 2) + (WHEEL_PRIZES.length - targetIdx) * sliceAngle - (sliceAngle / 2);

    const startRot = wheelRotation;
    const totalDist = targetRotation - startRot;
    const duration = 3800;
    const startTime = performance.now();
    let lastSoundTick = -1;

    function animWheel(now = performance.now()) {
      const currentTime = typeof now === "number" && !isNaN(now) ? now : performance.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - progress, 3);
      wheelRotation = startRot + totalDist * ease;

      const currentWedge = Math.floor((wheelRotation / sliceAngle) % WHEEL_PRIZES.length);
      if (currentWedge !== lastSoundTick) {
        lastSoundTick = currentWedge;
        playTone(500 + (currentWedge * 30), "sine", 0.03, 0.02);
      }

      renderWheel(wheelRotation);

      if (progress < 1) {
        requestAnimationFrame(animWheel);
      } else {
        isWheelSpinning = false;
        const prize = WHEEL_PRIZES[targetIdx];
        handleWheelWin(prize);
        if ($("spinActionBtn")) $("spinActionBtn").disabled = false;
      }
    }

    requestAnimationFrame(animWheel);
  });
}

function renderWheel(rotation) {
  const wCanvas = $("wheelCanvas");
  if (!wCanvas) return;
  const wctx = wCanvas.getContext("2d");
  if (!wctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 260;
  if (wCanvas.width !== Math.floor(size * dpr)) {
    wCanvas.width = Math.floor(size * dpr);
    wCanvas.height = Math.floor(size * dpr);
  }
  wCanvas.style.width = size + "px";
  wCanvas.style.height = size + "px";

  wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  wctx.clearRect(0, 0, size, size);

  const cx = 130;
  const cy = 130;
  const radius = 120;
  const numSlices = WHEEL_PRIZES.length;
  const sliceAngle = (Math.PI * 2) / numSlices;

  wctx.save();
  wctx.translate(cx, cy);
  wctx.rotate(rotation);

  for (let i = 0; i < numSlices; i++) {
    const prize = WHEEL_PRIZES[i];
    const angle = i * sliceAngle;

    wctx.beginPath();
    wctx.moveTo(0, 0);
    wctx.arc(0, 0, radius, angle, angle + sliceAngle);
    wctx.fillStyle = prize.color;
    wctx.fill();
    wctx.strokeStyle = "#ffffff";
    wctx.lineWidth = 2;
    wctx.stroke();

    wctx.save();
    wctx.rotate(angle + sliceAngle / 2);
    wctx.textAlign = "right";
    wctx.fillStyle = "#ffffff";
    wctx.font = "bold 11px Arial";
    wctx.shadowColor = "rgba(0,0,0,0.6)";
    wctx.shadowBlur = 3;
    wctx.fillText(prize.text, radius - 14, 4);
    wctx.restore();
  }

  wctx.beginPath();
  wctx.arc(0, 0, 20, 0, Math.PI * 2);
  wctx.fillStyle = "#111111";
  wctx.fill();
  wctx.strokeStyle = "#ffffff";
  wctx.lineWidth = 3;
  wctx.stroke();

  wctx.fillStyle = "#ffd700";
  wctx.font = "bold 13px Arial";
  wctx.textAlign = "center";
  wctx.textBaseline = "middle";
  wctx.fillText("★", 0, 1);

  wctx.restore();
}

function handleWheelWin(prize) {
  soundPowerup();
  vibrate(60);

  if (prize.type === "coins") {
    totalCoins += prize.val;
  } else if (prize.type === "board") {
    hoverboardCount += prize.val;
    saveHoverboards();
  } else if (prize.type === "shield") {
    totalCoins += 150;
  } else if (prize.type === "mystery") {
    totalCoins += 200;
  }
  localStorage.setItem("asbilyTotalCoins", totalCoins);
  updateMenuStats();

  const resBox = $("wheelResultBox");
  if (resBox) {
    resBox.innerHTML = `
      <div class="wheel-win-alert">
        🎉 You won: <strong>${prize.text}</strong>!
      </div>
    `;
  }
}

function updateSpinBadge() {
  const isFree = (Date.now() - lastSpinTime > 2 * 60 * 60 * 1000) || lastSpinTime === 0;
  const badge = $("spinBadge");
  if (badge) {
    badge.classList.toggle("hidden", !isFree);
  }
}

/* =========================================================
   🎵 JUKEBOX SOUNDTRACK SELECTOR
========================================================= */
function showJukebox() {
  let html = `
    <p style="font-size: 13px; color: #334155; font-weight: 500; margin-bottom: 12px;">
      Select your favorite synthesized soundtrack to play during your runs:
    </p>
    <div class="jukebox-list">
  `;

  JUKEBOX_TRACKS.forEach((track) => {
    const isActive = activeMusicTrack === track.id;
    html += `
      <div class="track-card ${isActive ? 'active-track' : ''}" data-track="${track.id}">
        <div class="track-icon">${track.icon}</div>
        <div class="track-info">
          <div class="track-title">${track.name}</div>
          <div class="track-style">${track.style}</div>
        </div>
        <div class="track-status-badge">
          ${isActive ? 'ACTIVE' : 'SELECT'}
        </div>
      </div>
    `;
  });

  html += `</div>`;

  openModal("🎵 In-Game Jukebox", html);

  document.querySelectorAll("[data-track]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-track");
      activeMusicTrack = id;
      saveMusicTrack();
      soundClick();
      if (musicEnabled) {
        startBGM();
      }
      showJukebox();
    });
  });
}

/* =========================================================
   🎁 7-DAY DAILY LOGIN REWARDS MODAL
========================================================= */
function showDailyRewards() {
  const todayKey = getTodayDateKey();
  const isClaimedToday = (lastDailyClaimDate === todayKey);

  let grid = '<div class="daily-calendar-grid">';
  DAILY_REWARDS.forEach((rew) => {
    const isPast = rew.day < dailyLoginDay || (rew.day === dailyLoginDay && isClaimedToday);
    const isCurrent = (rew.day === dailyLoginDay && !isClaimedToday);
    const isLocked = rew.day > dailyLoginDay;
    const isJackpot = rew.day === 7;

    grid += '<div class="daily-day-card ' + (isPast ? 'claimed' : '') + ' ' + (isCurrent ? 'today' : '') + ' ' + (isLocked ? 'locked' : '') + ' ' + (isJackpot ? 'jackpot-day' : '') + '">' +
      '<span class="daily-day-num">DAY ' + rew.day + '</span>' +
      '<div class="daily-reward-icon">' + rew.icon + '</div>' +
      '<span class="daily-reward-val">' + rew.text + '</span>' +
    '</div>';
  });
  grid += '</div>';

  const btnHtml = isClaimedToday
    ? '<button class="daily-claim-btn" disabled>COME BACK TOMORROW FOR DAY ' + ((dailyLoginDay % 7) + 1) + '</button>'
    : '<button id="dailyClaimNowBtn" class="daily-claim-btn">🎁 CLAIM DAY ' + dailyLoginDay + ' REWARD!</button>';

  openModal("🎁 7-Day Login Rewards", 
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-6px;">' +
      'Log in every day to claim free coins, hoverboards, super boosters, and the Day 7 1,000 Coin JACKPOT!' +
    '</p>' +
    grid + btnHtml
  );

  $("dailyClaimNowBtn")?.addEventListener("click", () => {
    if (isClaimedToday) return;
    const rew = DAILY_REWARDS.find(r => r.day === dailyLoginDay) || DAILY_REWARDS[0];
    lastDailyClaimDate = todayKey;
    localStorage.setItem("asbilyLastDailyDate", lastDailyClaimDate);

    if (rew.type === "coins" || rew.type === "jackpot") {
      totalCoins += rew.val;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
    } else if (rew.type === "board") {
      hoverboardCount += rew.val;
      saveHoverboards();
    } else if (rew.type === "mystery") {
      totalCoins += 150;
      hoverboardCount += 1;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      saveHoverboards();
    } else if (rew.type === "boost") {
      totalCoins += 200;
      hoverboardCount += 1;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      saveHoverboards();
    }

    if (dailyLoginDay === 7) {
      if (!unlockedPets.includes("dragon")) {
        unlockedPets.push("dragon");
        savePets();
      }
    }

    dailyLoginDay = (dailyLoginDay % 7) + 1;
    localStorage.setItem("asbilyDailyDay", dailyLoginDay);

    soundPowerup();
    vibrate(60);
    showAlert("Reward Claimed!", "You received " + rew.text + "!");
    updateMenuStats();
    showDailyRewards();
  });
}

/* =========================================================
   🎯 MISSIONS & 3 DAILY QUESTS MODAL
========================================================= */
let missionsTab = "daily";

function checkDailyQuests() {
  initDailyQuests();
  let updated = false;
  for (let q of dailyQuests) {
    if (q.claimed) continue;
    let oldProg = q.progress;
    if (q.type === "run_coins") {
      q.progress = Math.max(q.progress, Math.min(q.target, coins));
    } else if (q.type === "run_slides") {
      q.progress = Math.max(q.progress, Math.min(q.target, consecutiveSlides));
    } else if (q.type === "clean_dist") {
      q.progress = Math.max(q.progress, Math.min(q.target, Math.floor(cleanRunDistance)));
    }
    if (q.progress !== oldProg) updated = true;
    if (q.progress >= q.target && !q.notified) {
      q.notified = true;
      updated = true;
      soundLevelUp();
      addFloatingText("🎯 QUEST READY!", player.x, player.y - 35, "#ffd700");
    }
  }
  if (updated) saveDailyQuests();
}

function showMissions() {
  initDailyQuests();

  let html = '<div class="missions-tabs">' +
    '<button class="tab-btn ' + (missionsTab === "daily" ? "active" : "") + '" id="tabDailyMissions">📅 3 DAILY QUESTS</button>' +
    '<button class="tab-btn ' + (missionsTab === "lifetime" ? "active" : "") + '" id="tabLifetimeMissions">🌟 LIFETIME MISSIONS</button>' +
  '</div>';

  if (missionsTab === "daily") {
    html += '<div style="font-size:12px; color:#334155; font-weight:600; margin-bottom:10px;">Three fresh challenges generated daily. Complete them for coins and trophies!</div>';
    dailyQuests.forEach((q) => {
      const isDone = q.progress >= q.target;
      const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
      html += '<div class="quest-item">' +
        '<div class="quest-header">' +
          '<span>' + q.title + '</span>' +
          '<span style="color:#b45309; font-weight:900;">+' + q.reward + ' 🪙</span>' +
        '</div>' +
        '<small style="color:#334155; font-size:12px; font-weight:600;">' + q.desc + '</small>' +
        '<div class="quest-bar">' +
          '<div class="quest-fill" style="width: ' + pct + '%;"></div>' +
        '</div>' +
        '<div class="quest-footer">' +
          '<span>' + q.progress + ' / ' + q.target + '</span>' +
          (q.claimed
            ? '<button class="claim-btn claimed" disabled>CLAIMED</button>'
            : isDone
            ? '<button class="claim-btn" data-claim-quest="' + q.id + '">CLAIM +' + q.reward + '🪙</button>'
            : '<span style="color:#334155; font-weight:800; font-size:11px; background:#f1f5f9; padding:2px 7px; border-radius:6px; border:1px solid #cbd5e1;">IN PROGRESS</span>'
          ) +
        '</div>' +
      '</div>';
    });
  } else {
    MISSIONS_LIST.forEach((m, idx) => {
      const isDone = idx < missionIndex;
      const isCurrent = idx === (missionIndex % MISSIONS_LIST.length);
      html += '<div class="modal-row" style="' + (isCurrent ? 'border: 2px solid #111111;' : '') + '">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<strong>' + (isDone ? "✅ " : isCurrent ? "👉 " : "🔒 ") + m.desc + '</strong>' +
          '<span style="font-size:12px; font-weight:800; color:#d97706;">+' + m.reward + ' 🪙</span>' +
        '</div>' +
        '<small>' + (isDone ? "Completed" : isCurrent ? "Active Mission" : "Upcoming") + '</small>' +
      '</div>';
    });
  }

  openModal("🎯 Missions & Quests", html);

  $("tabDailyMissions")?.addEventListener("click", () => {
    missionsTab = "daily";
    soundClick();
    showMissions();
  });

  $("tabLifetimeMissions")?.addEventListener("click", () => {
    missionsTab = "lifetime";
    soundClick();
    showMissions();
  });

  document.querySelectorAll("[data-claim-quest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.getAttribute("data-claim-quest");
      const quest = dailyQuests.find(q => q.id === qId);
      if (!quest || quest.claimed) return;
      quest.claimed = true;
      totalCoins += quest.reward;
      saveDailyQuests();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showMissions();
    });
  });
}

/* =========================================================
   🏆 ACHIEVEMENTS & TROPHY BADGES (BRONZE, SILVER, GOLD, DIAMOND)
========================================================= */
const ACHIEVEMENTS_DATA = [
  { id: "air_master", title: "Air Master", desc: "Perform 50 Double/Triple Jumps in air", medal: "silver", badge: "🥈 SILVER", reward: 300, req: () => runJumpsCount >= 50 },
  { id: "coin_king", title: "Coin King", desc: "Accumulate 5,000 total gold coins", medal: "gold", badge: "🥇 GOLD", reward: 600, req: () => totalCoins >= 5000 },
  { id: "invincible", title: "Invincible Runner", desc: "Run 1,200m+ without taking any damage", medal: "diamond", badge: "💎 DIAMOND", reward: 800, req: () => cleanRunDistance >= 1200 || bestDistance >= 1200 },
  { id: "chaser_slayer", title: "Monster Mech Slayer", desc: "Successfully outrun the Giant Cyber Mech Chaser", medal: "gold", badge: "🥇 GOLD", reward: 400, req: () => outrunBossCount >= 1 },
  { id: "world_traveler", title: "World Explorer", desc: "Reach Stage 3 (Snowy Peaks) or beyond", medal: "silver", badge: "🥈 SILVER", reward: 350, req: () => bestDistance >= 1200 },
  { id: "pet_whisperer", title: "Companion Master", desc: "Equip a Drone or Dragon pet companion", medal: "bronze", badge: "🥉 BRONZE", reward: 200, req: () => currentPet !== "none" },
  { id: "first_run", title: "First Steps", desc: "Play your first game", medal: "bronze", badge: "🥉 BRONZE", reward: 100, req: () => gamesPlayed >= 1 }
];

function showAchievements() {
  let rows = "";
  ACHIEVEMENTS_DATA.forEach((ach) => {
    const isClaimed = claimedAchievements.includes(ach.id);
    const isCompleted = ach.req();

    rows += '<div class="modal-row">' +
      '<div style="display:flex; justify-content:space-between; align-items:center;">' +
        '<div style="display:flex; align-items:center; gap:6px;">' +
          '<span class="medal-badge medal-' + ach.medal + '">' + ach.badge + '</span>' +
          '<strong>' + ach.title + '</strong>' +
        '</div>' +
        '<span style="font-size:12px; font-weight:800; color:#d97706;">+' + ach.reward + ' 🪙</span>' +
      '</div>' +
      '<small style="margin-top:4px; display:block;">' + ach.desc + '</small>' +
      '<div style="margin-top:6px;">' +
        (isClaimed
          ? '<button class="claim-btn claimed" disabled>CLAIMED</button>'
          : isCompleted
          ? '<button class="claim-btn" data-claim="' + ach.id + '">CLAIM +' + ach.reward + ' 🪙</button>'
          : '<button class="claim-btn claimed" disabled>LOCKED</button>'
        ) +
      '</div>' +
    '</div>';
  });

  openModal("🏆 Achievements & Trophies", rows);

  document.querySelectorAll("[data-claim]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-claim");
      const ach = ACHIEVEMENTS_DATA.find((a) => a.id === id);
      if (!ach || claimedAchievements.includes(id)) return;

      claimedAchievements.push(id);
      totalCoins += ach.reward;
      saveAchievements();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showAchievements();
    });
  });
}
/* =========================================================
   📊 STATISTICS
========================================================= */
function showStatistics() {
  openModal(
    "📊 Statistics",
    `
      <div class="modal-row">
        <strong>Games Played</strong>
        <small>${gamesPlayed}</small>
      </div>
      <div class="modal-row">
        <strong>Best Score</strong>
        <small>${bestScore}</small>
      </div>
      <div class="modal-row">
        <strong>Best Distance</strong>
        <small>${Math.floor(bestDistance)}m</small>
      </div>
      <div class="modal-row">
        <strong>Total Coins Accumulated</strong>
        <small>${totalCoins}</small>
      </div>
      <div class="modal-row">
        <strong>Active Character</strong>
        <small>${CHARACTERS[currentChar]?.name || 'Classic Runner'}</small>
      </div>
      <div class="modal-row">
        <strong>Difficulty Mode</strong>
        <small style="text-transform: capitalize;">${difficulty}</small>
      </div>
      <div class="modal-row">
        <strong>Performance Setting</strong>
        <small>${perfMode === "high" ? "High Quality (60-120 FPS)" : "Battery Saver (Max FPS)"}</small>
      </div>
    `
  );
}


/* =========================================================
   🗺️ WORLD MAP MODAL (10 WORLDS PROGRESSION)
========================================================= */
let selectedStartBiome = 1;

function showWorldMap() {
  let grid = '<div class="world-map-grid">';
  BIOMES.forEach((b) => {
    const isUnlocked = bestDistance >= (b.level - 1) * 450 || b.level === 1;
    const isCurrent = (b.level === selectedStartBiome);
    grid += '<div class="world-map-node ' + (isUnlocked ? "unlocked" : "locked") + ' ' + (isCurrent ? "current" : "") + '" data-biome-lvl="' + b.level + '">' +
      '<div class="world-node-title">' +
        '<span>' + b.name + '</span>' +
        '<span>' + (isUnlocked ? "✓" : "🔒 " + (b.level - 1) * 450 + "m") + '</span>' +
      '</div>' +
      '<div class="world-node-sub">' + b.subtitle + '</div>' +
      '<div class="world-node-perk">Hazard: ' + b.creature + '</div>' +
    '</div>';
  });
  grid += '</div>';

  openModal("🗺️ World Map & Stages", 
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-6px;">Explore 10 unique cyber worlds. Reach new distance milestones to unlock each realm!</p>' +
    grid +
    '<div style="margin-top:14px;"><button class="daily-claim-btn" id="startSelectedWorldBtn">▶ PLAY STAGE ' + selectedStartBiome + '</button></div>'
  );

  document.querySelectorAll("[data-biome-lvl]").forEach((node) => {
    node.addEventListener("click", () => {
      const lvl = Number(node.getAttribute("data-biome-lvl"));
      const isUnlocked = bestDistance >= (lvl - 1) * 450 || lvl === 1;
      if (!isUnlocked) {
        showAlert("Locked Realm", "Reach " + (lvl - 1) * 450 + " meters in a run to unlock this world!");
        return;
      }
      selectedStartBiome = lvl;
      soundClick();
      showWorldMap();
    });
  });

  $("startSelectedWorldBtn")?.addEventListener("click", () => {
    closeModal();
    soundClick();
    startGame();
  });
}

/* =========================================================
   🏅 SEASON 1 PASS: CYBER ODYSSEY
========================================================= */
function showSeasonPass() {
  let tiersHtml = '<div class="season-tier-grid">';
  for (let tier = 1; tier <= 20; tier++) {
    const isUnlocked = seasonLevel >= tier;
    const rewardCoins = tier * 100;
    const rewardItem = tier % 5 === 0 ? "🛹 2 Boards" : (tier === 20 ? "✨ Plasma Trail" : "+" + rewardCoins + " 🪙");
    tiersHtml += '<div class="season-tier-row ' + (isUnlocked ? "unlocked" : "") + '">' +
      '<span class="tier-num">TIER ' + tier + '</span>' +
      '<div class="tier-reward-box">' +
        '<span>' + (tier === 20 ? "💎" : (tier % 5 === 0 ? "🛹" : "🪙")) + ' ' + rewardItem + '</span>' +
      '</div>' +
      '<div>' + (isUnlocked ? '<span style="color:#15803d;font-weight:900;font-size:11px;background:#f0fdf4;padding:2px 6px;border-radius:6px;border:1px solid #86efac;">UNLOCKED</span>' : '<span style="color:#334155;font-size:11px;font-weight:800;background:#f1f5f9;padding:2px 6px;border-radius:6px;border:1px solid #cbd5e1;">🔒 500 XP</span>') + '</div>' +
    '</div>';
  }
  tiersHtml += '</div>';

  openModal("🏅 Season 1: Cyber Odyssey",
    '<div class="season-pass-header">' +
      '<div class="season-pass-title">CYBER ODYSSEY • PASS</div>' +
      '<small style="opacity:0.85;">Current Season Level: ' + seasonLevel + ' / 20 • ' + seasonXp + '/500 Season XP</small>' +
    '</div>' +
    tiersHtml
  );
}

/* =========================================================
   🥇 GLOBAL & WEEKLY LEADERBOARDS
========================================================= */
function showLeaderboard() {
  const mockRunners = [
    { rank: 1, name: "NeonPhantom", avatar: "🥷", score: Math.max(bestScore + 1200, 18500), dist: "4,210m" },
    { rank: 2, name: "CyberViper", avatar: "🤖", score: Math.max(bestScore + 400, 14200), dist: "3,180m" },
    { rank: 3, name: playerName + " (You)", avatar: playerAvatar, score: bestScore, dist: Math.floor(bestDistance) + "m", isPlayer: true },
    { rank: 4, name: "SolarAstro", avatar: "👨‍🚀", score: 9800, dist: "2,450m" },
    { rank: 5, name: "BlazeRunner", avatar: "⚡", score: 7600, dist: "1,920m" },
    { rank: 6, name: "PixelKnight", avatar: "🛡️", score: 5400, dist: "1,450m" }
  ];

  let listHtml = '<div class="leaderboard-list">';
  mockRunners.forEach((r) => {
    const rankClass = r.rank === 1 ? "rank-gold" : (r.rank === 2 ? "rank-silver" : (r.rank === 3 ? "rank-bronze" : ""));
    listHtml += '<div class="leaderboard-row ' + (r.isPlayer ? "player-row" : "") + '">' +
      '<span class="leaderboard-rank ' + rankClass + '">#' + r.rank + '</span>' +
      '<div class="leaderboard-runner">' +
        '<span>' + r.avatar + '</span>' +
        '<strong>' + r.name + '</strong>' +
      '</div>' +
      '<div style="text-align:right;">' +
        '<div class="leaderboard-score">' + r.score.toLocaleString() + ' pts</div>' +
        '<small style="color:#334155;font-size:11px;font-weight:700;">' + r.dist + '</small>' +
      '</div>' +
    '</div>';
  });
  listHtml += '</div>';

  openModal("🥇 Leaderboards",
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-6px;">Global high scores for Season 1. Run further and beat the top runners!</p>' +
    listHtml
  );
}

/* =========================================================
   👤 PLAYER PROFILE & CUSTOMIZATION
========================================================= */
function showProfile() {
  const avatars = ["🏃", "🥷", "🤖", "👨‍🚀", "⚡", "👑", "🛡️", "🦅", "🦖", "👽"];
  let avHtml = '<div class="profile-avatar-picker">';
  avatars.forEach((av) => {
    avHtml += '<div class="avatar-choice ' + (playerAvatar === av ? "selected" : "") + '" data-avatar="' + av + '">' + av + '</div>';
  });
  avHtml += '</div>';

  const html = '<div style="text-align:left;">' +
    '<label style="font-size:12px; font-weight:800; color:#1e293b;">RUNNER HANDLE:</label>' +
    '<input type="text" id="runnerNameInput" value="' + playerName + '" maxlength="16" style="width:100%; padding:10px; border:2px solid #e2e8f0; border-radius:10px; font-weight:800; font-size:14px; margin-top:4px;" />' +
    '<label style="font-size:12px; font-weight:800; color:#1e293b; margin-top:12px; display:block;">CHOOSE AVATAR:</label>' +
    avHtml +
    '<div class="modal-row" style="margin-top:10px;">' +
      '<strong>Player Level</strong>' +
      '<small>Lv. ' + playerLevel + ' (' + playerXp + ' XP)</small>' +
    '</div>' +
    '<div class="modal-row">' +
      '<strong>Season Level</strong>' +
      '<small>Season 1 • Tier ' + seasonLevel + '</small>' +
    '</div>' +
    '<div class="modal-row">' +
      '<strong>Golden Keys Collected</strong>' +
      '<small>🔑 ' + goldenKeys + ' Keys</small>' +
    '</div>' +
    '<button class="daily-claim-btn" id="saveProfileBtn">SAVE PROFILE</button>' +
  '</div>';

  openModal("👤 Player Profile", html);

  document.querySelectorAll("[data-avatar]").forEach((el) => {
    el.addEventListener("click", () => {
      playerAvatar = el.getAttribute("data-avatar");
      soundClick();
      showProfile();
    });
  });

  $("saveProfileBtn")?.addEventListener("click", () => {
    const val = $("runnerNameInput")?.value.trim();
    if (val) playerName = val;
    saveProfile();
    updateProfileUI();
    soundPowerup();
    closeModal();
    showAlert("Profile Saved", "Your runner profile was successfully updated!");
  });
}

/* =========================================================
   ⚙ SETTINGS & OPTIONS
========================================================= */
function showSettings() {
  const isBn = gameLanguage === "bn";
  const html = '<div style="text-align:left;">' +
    '<div class="modal-row">' +
      '<div><strong>' + (isBn ? "ভাষা (Language)" : "Language") + '</strong><br><small>' + (isBn ? "বাংলা এবং ইংরেজি নির্বাচন করুন" : "Toggle English / Bengali UI") + '</small></div>' +
      '<button class="small-btn" id="langToggleBtn" style="padding:6px 12px; font-weight:800;">' + (isBn ? "🇧🇩 বাংলা" : "🇺🇸 English") + '</button>' +
    '</div>' +
    '<div class="modal-row">' +
      '<div><strong>' + (isBn ? "সাউন্ড এফেক্টস (SFX)" : "Sound Effects") + '</strong><br><small>Jump, coin, smash audio</small></div>' +
      '<button class="small-btn" id="sfxToggleBtn" style="padding:6px 12px; font-weight:800;">' + (soundEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row">' +
      '<div><strong>' + (isBn ? "মিউজিক (BGM)" : "Music Synth") + '</strong><br><small>Synthesized soundtrack</small></div>' +
      '<button class="small-btn" id="musicToggleBtn" style="padding:6px 12px; font-weight:800;">' + (musicEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row">' +
      '<div><strong>' + (isBn ? "স্ক্রিন কাঁপানো (Shake)" : "Screen Shake") + '</strong><br><small>Impact rumble feedback</small></div>' +
      '<button class="small-btn" id="shakeToggleBtn" style="padding:6px 12px; font-weight:800;">' + (screenShakeEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row">' +
      '<div><strong>' + (isBn ? "গ্রাফিক্স কোয়ালিটি" : "Graphics & FPS") + '</strong><br><small>60 FPS / Battery mode</small></div>' +
      '<button class="small-btn" id="perfToggleBtn" style="padding:6px 12px; font-weight:800;">' + (perfMode === "high" ? "60 FPS" : "BATTERY") + '</button>' +
    '</div>' +
    '<div class="modal-row" style="border:1.5px solid #ef4444; border-radius:12px; padding:10px; margin-top:14px; background:#fef2f2;">' +
      '<div><strong style="color:#ef4444;">' + (isBn ? "ডাটা রিসেট (Reset Progress)" : "Reset Progress") + '</strong><br><small style="color:#991b1b;">Wipe all coins and restart fresh</small></div>' +
      '<button class="small-btn" id="resetDataBtn" style="background:#ef4444; color:#fff; border:none; padding:6px 12px; font-weight:800;">RESET</button>' +
    '</div>' +
  '</div>';

  openModal(isBn ? "⚙ সেটিংস (Settings)" : "⚙ Settings", html);

  $("langToggleBtn")?.addEventListener("click", () => {
    gameLanguage = gameLanguage === "en" ? "bn" : "en";
    saveProfile();
    soundClick();
    showSettings();
  });

  $("sfxToggleBtn")?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("asbilySound", soundEnabled ? "on" : "off");
    soundClick();
    showSettings();
  });

  $("musicToggleBtn")?.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    localStorage.setItem("asbilyMusic", musicEnabled ? "on" : "off");
    if (musicEnabled) startBGM();
    else stopBGM();
    soundClick();
    showSettings();
  });

  $("shakeToggleBtn")?.addEventListener("click", () => {
    screenShakeEnabled = !screenShakeEnabled;
    localStorage.setItem("asbilyShake", screenShakeEnabled ? "on" : "off");
    soundClick();
    showSettings();
  });

  $("perfToggleBtn")?.addEventListener("click", () => {
    perfMode = perfMode === "high" ? "battery" : "high";
    localStorage.setItem("asbilyPerf", perfMode);
    resizeCanvas();
    soundClick();
    showSettings();
  });

  $("resetDataBtn")?.addEventListener("click", () => {
    let confirmed = false;
    try {
      confirmed = typeof window.confirm === "function" ? window.confirm("Are you sure you want to reset all progress and coins?") : true;
    } catch (_) {
      confirmed = true;
    }
    if (confirmed) {
      localStorage.clear();
      if (typeof window.location?.reload === "function") {
        window.location.reload();
      } else {
        totalCoins = 0;
        bestScore = 0;
        bestDistance = 0;
        updateMenuStats();
        closeModal();
      }
    }
  });
  return;
}

function oldSettings() {
  openModal(
    "⚙ Options & Settings",
    `
      <!-- GAME SPEED / PACING -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>Runner Speed</strong>
            <small>Adjust running pace for comfortable control</small>
          </div>
          <select id="selectGameSpeed" class="setting-select">
            <option value="slow" ${gameSpeedSetting === "slow" ? "selected" : ""}>Relaxed / Smooth (Easy)</option>
            <option value="normal" ${gameSpeedSetting === "normal" ? "selected" : ""}>Normal (Balanced)</option>
            <option value="fast" ${gameSpeedSetting === "fast" ? "selected" : ""}>Fast (High Stakes)</option>
          </select>
        </div>
      </div>

      <!-- DIFFICULTY -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>Difficulty Mode</strong>
            <small>Casual (softer speed + heart), Normal, or Hardcore</small>
          </div>
          <select id="selectDifficulty" class="setting-select">
            <option value="casual" ${difficulty === "casual" ? "selected" : ""}>Casual ❤️</option>
            <option value="normal" ${difficulty === "normal" ? "selected" : ""}>Normal ⚡</option>
            <option value="hardcore" ${difficulty === "hardcore" ? "selected" : ""}>Hardcore 🔥 (2x Coins)</option>
          </select>
        </div>
      </div>

      <!-- PERFORMANCE -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>Performance Mode</strong>
            <small>Fast 60-120+ FPS vs Battery Saver</small>
          </div>
          <select id="selectPerf" class="setting-select">
            <option value="high" ${perfMode === "high" ? "selected" : ""}>High Quality (60-120 FPS)</option>
            <option value="battery" ${perfMode === "battery" ? "selected" : ""}>Battery Saver (Ultra Fast)</option>
          </select>
        </div>
      </div>

      <!-- SCREEN SHAKE -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Screen Shake FX</strong>
          <button id="toggleShake" class="small-btn" style="min-width:60px;">
            ${screenShakeEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <!-- SOUND FX -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Sound Effects (SFX)</strong>
          <button id="toggleSound" class="small-btn" style="min-width:60px;">
            ${soundEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <!-- MUSIC -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Music (Chiptune BGM)</strong>
          <button id="toggleMusic" class="small-btn" style="min-width:60px;">
            ${musicEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <!-- RESET -->
      <div class="modal-row">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>Reset Progress</strong>
            <small>Clears all scores, coins & upgrades</small>
          </div>
          <button id="resetProgress" class="small-btn" style="color:#e63946;">
            RESET
          </button>
        </div>
      </div>
    `
  );

  $("selectGameSpeed")?.addEventListener("change", (e) => {
    gameSpeedSetting = e.target.value;
    localStorage.setItem("asbilyGameSpeed", gameSpeedSetting);
  });

  $("selectDifficulty")?.addEventListener("change", (e) => {
    difficulty = e.target.value;
    localStorage.setItem("asbilyDifficulty", difficulty);
  });

  $("selectPerf")?.addEventListener("change", (e) => {
    perfMode = e.target.value;
    localStorage.setItem("asbilyPerf", perfMode);
    resizeCanvas();
  });

  $("toggleShake")?.addEventListener("click", () => {
    screenShakeEnabled = !screenShakeEnabled;
    localStorage.setItem("asbilyShake", screenShakeEnabled ? "on" : "off");
    showSettings();
  });

  $("toggleSound")?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("asbilySound", soundEnabled ? "on" : "off");
    showSettings();
  });

  $("toggleMusic")?.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    localStorage.setItem("asbilyMusic", musicEnabled ? "on" : "off");
    if (!musicEnabled) stopBGM();
    else if (gameRunning && !paused) startBGM();
    showSettings();
  });

  $("resetProgress")?.addEventListener("click", () => {
    let confirmed = false;
    try {
      confirmed = typeof window.confirm === "function" ? window.confirm("Are you sure you want to reset all game data?") : true;
    } catch (_) {
      confirmed = true;
    }
    if (!confirmed) return;

    localStorage.clear();
    bestScore = 0;
    bestDistance = 0;
    totalCoins = 0;
    gamesPlayed = 0;
    upgrades = Object.assign({}, DEFAULT_UPGRADES);
    unlockedChars = ["classic"];
    currentChar = "classic";
    claimedAchievements = [];
    missionIndex = 0;

    updateMenuStats();
    closeModal();
    showAlert("Progress Reset", "All data has been reset successfully.");
  });
}

/* =========================================================
   🕹️ GAME MODES MENU
========================================================= */
function showGameModes() {
  const modes = [
    { id: "endless", title: "🏃 Classic Endless", desc: "Standard runner experience with dynamic biomes, live weather events, and chaser encounters." },
    { id: "timeattack", title: "⏱️ Time Attack", desc: "90-second sprint! Distance is score; collect clocks to add +5s bonus time!" },
    { id: "coinrush", title: "🪙 Coin Rush Frenzy", desc: "Double coin clusters, extra power-up spawns, and bonus multiplier frenzy everywhere!" },
    { id: "bossrush", title: "👹 Boss Rush Mode", desc: "A continuous gauntlet of Cyber Mechs, Magma Drakes, and Alien Overlords back to back!" },
    { id: "nohit", title: "🛡️ No-Hit Master", desc: "1 single collision = Game Over! Extreme reflex test with 3x score multiplier!" },
    { id: "relaxed", title: "🌴 Zen / Casual", desc: "Gentle starting speed, +1 extra heart, and spacious obstacle clearance. Smooth & scenic!" },
    { id: "dailychallenge", title: "📅 Daily Challenge", desc: "Special daily challenge modifier with big +500 coin bounty upon completion!" }
  ];
  let html = '<div style="margin-top:6px;">';
  for (const m of modes) {
    const isSel = gameMode === m.id;
    html += `
      <div class="mode-card ${isSel ? 'selected' : ''}" data-mode="${m.id}">
        <strong>
          <span>${m.title}</span>
          ${isSel ? '<span style="color:#0f8a3c; font-size:12px;">ACTIVE</span>' : ''}
        </strong>
        <small>${m.desc}</small>
      </div>
    `;
  }
  html += `</div>`;

  openModal("🕹️ Game Modes", html);

  document.querySelectorAll("[data-mode]").forEach(card => {
    card.addEventListener("click", () => {
      gameMode = card.getAttribute("data-mode");
      localStorage.setItem("asbilyGameMode", gameMode);
      soundClick();
      showGameModes();
    });
  });
}

/* =========================================================
   CONTROLLER & SMART TV BADGE NOTIFICATION
========================================================= */
function showControllerBadge(text, icon = "🎮") {
  const badge = $("controllerBadge");
  if (!badge) return;
  const iconEl = $("controllerBadgeIcon");
  const textEl = $("controllerBadgeText");
  if (iconEl) iconEl.textContent = icon;
  if (textEl) textEl.textContent = text;
  badge.classList.remove("hidden");
  clearTimeout(showControllerBadge.timer);
  showControllerBadge.timer = setTimeout(() => {
    badge.classList.add("hidden");
  }, 2600);
}

/* =========================================================
   SMART TV D-PAD FOCUS & SPATIAL NAVIGATION
========================================================= */
let tvInteracted = false;

function getFocusableElements() {
  const modal = $("modal");
  if (modal && !modal.classList.contains("hidden")) {
    return Array.from(modal.querySelectorAll("button:not([disabled]):not(.hidden), select, [tabindex='0']"));
  }
  const screens = ["#pauseScreen", "#gameOverScreen", "#menuScreen"];
  for (const sel of screens) {
    const el = $(sel.slice(1));
    if (el && !el.classList.contains("hidden")) {
      return Array.from(el.querySelectorAll("button:not([disabled]):not(.hidden), select, [tabindex='0']"));
    }
  }
  return [];
}

function navigateTVFocus(dir = 1) {
  if (!tvInteracted) {
    tvInteracted = true;
    showControllerBadge("TV Remote Navigation Active", "📺");
  }
  const items = getFocusableElements();
  if (items.length === 0) return;
  let curIdx = items.indexOf(document.activeElement);
  if (curIdx === -1) {
    items[0].focus();
    return;
  }
  let nextIdx = (curIdx + dir + items.length) % items.length;
  items[nextIdx].focus();
  items[nextIdx].scrollIntoView({ block: "nearest", behavior: "smooth" });
  soundClick();
}

function handleTVSelect() {
  const active = document.activeElement;
  if (active && typeof active.click === "function") {
    active.click();
    soundClick();
  }
}

function handleTVBack() {
  if (!$("modal")?.classList.contains("hidden")) {
    closeModal();
  } else if (!$("pauseScreen")?.classList.contains("hidden")) {
    resumeGame();
  } else if (!$("gameOverScreen")?.classList.contains("hidden")) {
    showMenu();
  }
}

/* =========================================================
   SMART TV REMOTE & KEYBOARD INPUT (SAMSUNG, LG, ANDROID TV)
========================================================= */
const TV_KEYCODES = {
  UP: [38, 19],
  DOWN: [40, 20],
  LEFT: [37, 21],
  RIGHT: [39, 22],
  SELECT: [13, 23, 66],
  BACK: [27, 4, 8, 461, 10009],
  PLAY_PAUSE: [179, 85]
};

document.addEventListener("keydown", (event) => {
  const code = event.keyCode || event.which;
  const key = event.key;

  if (
    TV_KEYCODES.UP.includes(code) ||
    TV_KEYCODES.DOWN.includes(code) ||
    TV_KEYCODES.LEFT.includes(code) ||
    TV_KEYCODES.RIGHT.includes(code) ||
    TV_KEYCODES.SELECT.includes(code) ||
    TV_KEYCODES.BACK.includes(code) ||
    TV_KEYCODES.PLAY_PAUSE.includes(code)
  ) {
    if (!tvInteracted && !gameRunning) {
      tvInteracted = true;
      showControllerBadge("Smart TV / Remote Active", "📺");
    }
  }

  // --- IN-GAMEPLAY ACTIONS ---
  if (gameRunning && !paused) {
    if (
      event.code === "Space" ||
      key === "ArrowUp" ||
      key === "Up" ||
      event.code === "KeyW" ||
      TV_KEYCODES.UP.includes(code)
    ) {
      event.preventDefault();
      isHandTouching = true;
      jump();
      return;
    }

    if (
      key === "ArrowDown" ||
      key === "Down" ||
      event.code === "KeyS" ||
      TV_KEYCODES.DOWN.includes(code)
    ) {
      event.preventDefault();
      slideStart();
      return;
    }

    if (
      key === "ArrowLeft" ||
      key === "Left" ||
      event.code === "KeyA" ||
      TV_KEYCODES.LEFT.includes(code)
    ) {
      event.preventDefault();
      changeLane(-1);
      return;
    }

    if (
      key === "ArrowRight" ||
      key === "Right" ||
      event.code === "KeyD" ||
      TV_KEYCODES.RIGHT.includes(code)
    ) {
      event.preventDefault();
      changeLane(1);
      return;
    }

    if (
      event.code === "Escape" ||
      key === "Back" ||
      key === "BrowserBack" ||
      event.code === "KeyP" ||
      TV_KEYCODES.BACK.includes(code) ||
      TV_KEYCODES.PLAY_PAUSE.includes(code)
    ) {
      event.preventDefault();
      togglePause();
      return;
    }

    if (event.code === "KeyH" || event.code === "KeyB") {
      event.preventDefault();
      useHoverboard();
      return;
    }
  } else {
    // --- MENU / MODAL / GAME OVER NAVIGATION ---
    if (
      key === "ArrowUp" ||
      key === "ArrowLeft" ||
      TV_KEYCODES.UP.includes(code) ||
      TV_KEYCODES.LEFT.includes(code)
    ) {
      event.preventDefault();
      navigateTVFocus(-1);
      return;
    }

    if (
      key === "ArrowDown" ||
      key === "ArrowRight" ||
      TV_KEYCODES.DOWN.includes(code) ||
      TV_KEYCODES.RIGHT.includes(code)
    ) {
      event.preventDefault();
      navigateTVFocus(1);
      return;
    }

    if (
      event.code === "Space" ||
      event.code === "Enter" ||
      key === "Select" ||
      TV_KEYCODES.SELECT.includes(code)
    ) {
      event.preventDefault();
      handleTVSelect();
      return;
    }

    if (
      event.code === "Escape" ||
      key === "Back" ||
      key === "BrowserBack" ||
      TV_KEYCODES.BACK.includes(code)
    ) {
      event.preventDefault();
      handleTVBack();
      return;
    }
  }
});

document.addEventListener("keyup", (event) => {
  const code = event.keyCode || event.which;
  const key = event.key;

  if (
    event.code === "Space" ||
    key === "ArrowUp" ||
    key === "Up" ||
    event.code === "KeyW" ||
    TV_KEYCODES.UP.includes(code)
  ) {
    isHandTouching = false;
  }

  if (
    key === "ArrowDown" ||
    key === "Down" ||
    event.code === "KeyS" ||
    TV_KEYCODES.DOWN.includes(code)
  ) {
    slideEnd();
  }
});

/* =========================================================
   GAMEPAD API SUPPORT (XBOX, PLAYSTATION, BLUETOOTH)
========================================================= */
let lastGamepadState = {};
let gamepadMenuDebounce = 0;

window.addEventListener("gamepadconnected", (e) => {
  showControllerBadge(`${e.gamepad.id.slice(0, 22)} Connected`, "🎮");
});

window.addEventListener("gamepaddisconnected", () => {
  showControllerBadge("Gamepad Disconnected", "🎮");
});

function pollGamepads() {
  if (!navigator.getGamepads) return;
  const gamepads = navigator.getGamepads();
  if (!gamepads) return;

  for (let i = 0; i < gamepads.length; i++) {
    const gp = gamepads[i];
    if (!gp) continue;

    const btnJump = gp.buttons[0]?.pressed || gp.buttons[12]?.pressed || gp.buttons[3]?.pressed;
    const btnSlide = gp.buttons[1]?.pressed || gp.buttons[13]?.pressed || gp.buttons[2]?.pressed || gp.buttons[7]?.pressed;
    const btnPause = gp.buttons[9]?.pressed || gp.buttons[8]?.pressed;
    const stickY = gp.axes[1] || 0;

    if (gameRunning && !paused) {
      if ((btnJump || stickY < -0.55) && !lastGamepadState.jump) {
        jump();
        isHandTouching = true;
        lastGamepadState.jump = true;
      } else if (!btnJump && stickY >= -0.55) {
        lastGamepadState.jump = false;
        isHandTouching = false;
      }

      if (btnSlide || stickY > 0.55) {
        if (!player.sliding) slideStart();
      } else if (player.sliding && !btnSlide && stickY <= 0.55) {
        slideEnd();
      }

      const stickX = gp.axes[0] || 0;
      const btnLeft = gp.buttons[14]?.pressed;
      const btnRight = gp.buttons[15]?.pressed;

      if ((btnLeft || stickX < -0.55) && !lastGamepadState.left) {
        changeLane(-1);
        lastGamepadState.left = true;
      } else if (!btnLeft && stickX >= -0.55) {
        lastGamepadState.left = false;
      }

      if ((btnRight || stickX > 0.55) && !lastGamepadState.right) {
        changeLane(1);
        lastGamepadState.right = true;
      } else if (!btnRight && stickX <= 0.55) {
        lastGamepadState.right = false;
      }

      if (btnPause && !lastGamepadState.pause) {
        togglePause();
        lastGamepadState.pause = true;
      } else if (!btnPause) {
        lastGamepadState.pause = false;
      }
    } else {
      const now = Date.now();
      if (now - gamepadMenuDebounce > 190) {
        if (gp.buttons[12]?.pressed || gp.buttons[14]?.pressed || stickY < -0.5) {
          navigateTVFocus(-1);
          gamepadMenuDebounce = now;
        } else if (gp.buttons[13]?.pressed || gp.buttons[15]?.pressed || stickY > 0.5) {
          navigateTVFocus(1);
          gamepadMenuDebounce = now;
        }
      }

      if (btnJump && !lastGamepadState.select) {
        handleTVSelect();
        lastGamepadState.select = true;
      } else if (!btnJump) {
        lastGamepadState.select = false;
      }

      if (btnSlide && !lastGamepadState.back) {
        handleTVBack();
        lastGamepadState.back = true;
      } else if (!btnSlide) {
        lastGamepadState.back = false;
      }
    }
  }
}

// Menu polling for gamepads
setInterval(() => {
  if (!gameRunning || paused) {
    pollGamepads();
  }
}, 50);

/* =========================================================
   MULTI-DEVICE TOUCH & DIRECT HAND GESTURE SYSTEM
   (MOBILE, TABLET, TOUCHSCREENS & POINTERS)
========================================================= */
let touchStartY = 0;
let touchStartX = 0;
let touchMoved = false;
let touchVisualX = 0;
let touchVisualY = 0;
let touchVisualActive = false;
let screenPointerId = null;

window.addEventListener("pointerdown", (e) => {
  if (!gameRunning || paused) return;
  if (e.target.closest("#controls, #pauseBtn, #modal, .screen, #hud, #quickMenu")) return;

  screenPointerId = e.pointerId;
  touchStartY = e.clientY;
  touchStartX = e.clientX;
  touchVisualX = e.clientX;
  touchVisualY = e.clientY;
  touchVisualActive = true;
  touchMoved = false;
  isHandTouching = true;
}, { passive: true });

window.addEventListener("pointermove", (e) => {
  if (!gameRunning || paused || !isHandTouching) return;
  if (e.target.closest("#controls, #pauseBtn, #modal, .screen, #hud, #quickMenu")) return;

  touchVisualX = e.clientX;
  touchVisualY = e.clientY;

  const currentY = e.clientY;
  const currentX = e.clientX;
  const diffY = touchStartY - currentY;
  const diffX = Math.abs(touchStartX - currentX);

  // DIRECT VERTICAL HAND DRAG:
  // Dragging finger/hand UP moves/jumps player up; dragging DOWN slides/lowers player down!
  if (Math.abs(diffY) > 12 && Math.abs(diffY) >= diffX * 0.65) {
    touchMoved = true;
    if (diffY > 12) {
      // DRAG HAND UP -> JUMP / FLY HIGHER
      jump();
      touchStartY = currentY;
    } else if (diffY < -12) {
      // DRAG HAND DOWN -> SLIDE / FAST-FALL DOWN
      if (player.jumping) {
        player.velocityY = Math.max(player.velocityY, 11); // Fast drop to ground
      }
      slideStart();
      touchStartY = currentY;
    }
  }
}, { passive: true });

window.addEventListener("pointerup", (e) => {
  if (screenPointerId !== null && e.pointerId !== screenPointerId) return;
  screenPointerId = null;
  isHandTouching = false;
  touchVisualActive = false;

  if (player.sliding && !slideBtn?.classList.contains("active")) {
    slideEnd();
  }

  // Tablet & Mobile Dual-Zone Tap when tapping without dragging:
  // Right half = Jump, Left half = Slide
  if (!touchMoved && gameRunning && !paused) {
    if (e.target.closest("#controls, #pauseBtn, #modal, .screen, #hud, #quickMenu")) return;
    const tapX = e.clientX;
    const tapY = e.clientY;

    if (tapX > window.innerWidth * 0.45) {
      jump();
    } else if (tapY > window.innerHeight * 0.35) {
      slideStart();
      setTimeout(() => {
        if (!slideBtn?.classList.contains("active")) slideEnd();
      }, 280);
    } else {
      jump();
    }
  }
}, { passive: true });

window.addEventListener("pointercancel", (e) => {
  if (screenPointerId === e.pointerId) {
    screenPointerId = null;
    isHandTouching = false;
    touchVisualActive = false;
    if (player.sliding && !slideBtn?.classList.contains("active")) slideEnd();
  }
});

// On-screen buttons (Zero latency pointer handlers with Pointer Capture)
const jumpBtn = $("jumpBtn");
const slideBtn = $("slideBtn");

if (jumpBtn) {
  jumpBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    try { jumpBtn.setPointerCapture(e.pointerId); } catch (_) {}
    jumpBtn.classList.add("active");
    isHandTouching = true;
    jump();
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (_) {}
  }, { passive: false });

  jumpBtn.addEventListener("pointerup", (e) => {
    e.preventDefault();
    try { jumpBtn.releasePointerCapture(e.pointerId); } catch (_) {}
    jumpBtn.classList.remove("active");
    isHandTouching = false;
  }, { passive: false });

  jumpBtn.addEventListener("pointercancel", () => {
    jumpBtn.classList.remove("active");
    isHandTouching = false;
  });
}

if (slideBtn) {
  slideBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    try { slideBtn.setPointerCapture(e.pointerId); } catch (_) {}
    slideBtn.classList.add("active");
    slideStart();
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (_) {}
  }, { passive: false });

  slideBtn.addEventListener("pointerup", (e) => {
    e.preventDefault();
    try { slideBtn.releasePointerCapture(e.pointerId); } catch (_) {}
    slideBtn.classList.remove("active");
    slideEnd();
  }, { passive: false });

  slideBtn.addEventListener("pointercancel", () => {
    slideBtn.classList.remove("active");
    slideEnd();
  });
}

/* =========================================================
   BUTTON BINDINGS
========================================================= */
$("startBtn")?.addEventListener("click", () => {
  soundClick();
  startGame();
});

$("restartBtn")?.addEventListener("click", () => {
  soundClick();
  startGame();
});

$("reviveBtn")?.addEventListener("click", () => {
  revivePlayer();
});

$("pauseBtn")?.addEventListener("click", togglePause);
$("resumeBtn")?.addEventListener("click", resumeGame);

$("pauseMenuBtn")?.addEventListener("click", () => {
  gameRunning = false;
  cancelAnimationFrame(animationId);
  $("pauseScreen")?.classList.add("hidden");
  $("hud")?.classList.add("hidden");
  $("controls")?.classList.add("hidden");
  $("powerups")?.classList.add("hidden");
  $("missionBox")?.classList.add("hidden");
  showMenu();
});

$("gameOverMenuBtn")?.addEventListener("click", showMenu);

$("upgradesBtn")?.addEventListener("click", () => {
  soundClick();
  showUpgrades();
});

$("charactersBtn")?.addEventListener("click", () => {
  soundClick();
  showCharacters();
});

$("modesBtn")?.addEventListener("click", () => {
  soundClick();
  showGameModes();
});

$("missionsBtn")?.addEventListener("click", () => {
  soundClick();
  showMissions();
});

$("achievementBtn")?.addEventListener("click", () => {
  soundClick();
  showAchievements();
});

$("statsBtn")?.addEventListener("click", () => {
  soundClick();
  showStatistics();
});

$("settingsBtn")?.addEventListener("click", () => {
  soundClick();
  showSettings();
});

$("worldMapBtn")?.addEventListener("click", () => {
  soundClick();
  showWorldMap();
});

$("seasonBtn")?.addEventListener("click", () => {
  soundClick();
  showSeasonPass();
});

$("leaderboardBtn")?.addEventListener("click", () => {
  soundClick();
  showLeaderboard();
});

$("profileBtn")?.addEventListener("click", () => {
  soundClick();
  showProfile();
});

$("playerProfileCard")?.addEventListener("click", () => {
  soundClick();
  showProfile();
});

$("spinBtn")?.addEventListener("click", () => {
  soundClick();
  showLuckySpin();
});

$("dailyRewardBtn")?.addEventListener("click", () => {
  soundClick();
  showDailyRewards();
});

$("petsBtn")?.addEventListener("click", () => {
  soundClick();
  showPets();
});

$("jukeboxBtn")?.addEventListener("click", () => {
  soundClick();
  showJukebox();
});

$("hudMusicBtn")?.addEventListener("click", () => {
  soundClick();
  cycleMusicTrack();
});

/* =========================================================
   HUD HOVERBOARD & QUICK OPTIONS CONTROLLER
========================================================= */
$("hudHoverboardBtn")?.addEventListener("click", () => {
  soundClick();
  useHoverboard();
});

function updateQuickMenuButtons() {
  const soundBtn = $("quickSoundBtn");
  if (soundBtn) {
    soundBtn.textContent = soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
  }
  const shakeBtn = $("quickShakeBtn");
  if (shakeBtn) {
    shakeBtn.textContent = screenShakeEnabled ? "📳 Shake: ON" : "📳 Shake: OFF";
  }
}

function toggleQuickMenu() {
  const qm = $("quickMenu");
  if (!qm) return;
  const isHidden = qm.classList.contains("hidden");
  if (isHidden) {
    updateQuickMenuButtons();
    qm.classList.remove("hidden");
  } else {
    qm.classList.add("hidden");
  }
}

function closeQuickMenu() {
  $("quickMenu")?.classList.add("hidden");
}

$("hudMoreBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  soundClick();
  toggleQuickMenu();
});

$("quickMenuClose")?.addEventListener("click", () => {
  soundClick();
  closeQuickMenu();
});

$("quickSoundBtn")?.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem("asbilySound", soundEnabled ? "on" : "off");
  soundClick();
  updateQuickMenuButtons();
});

$("quickShakeBtn")?.addEventListener("click", () => {
  screenShakeEnabled = !screenShakeEnabled;
  localStorage.setItem("asbilyShake", screenShakeEnabled ? "on" : "off");
  soundClick();
  updateQuickMenuButtons();
});

$("quickStatsBtn")?.addEventListener("click", () => {
  closeQuickMenu();
  soundClick();
  pauseGame();
  showStatistics();
});

$("quickMissionsBtn")?.addEventListener("click", () => {
  closeQuickMenu();
  soundClick();
  pauseGame();
  showMissions();
});

$("modalClose")?.addEventListener("click", closeModal);

$("modal")?.addEventListener("click", (event) => {
  if (event.target === $("modal")) {
    closeModal();
  }
});

/* =========================================================
   INITIALIZATION
========================================================= */
if (!canvas || !ctx) {
  showAlert("Game Error", "Canvas context could not be loaded.");
} else {
  startLoading();
}