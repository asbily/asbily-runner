"use strict";

/* =========================================================
   ASBILY RUNNER - ADVANCED SMOOTH & HAND TOUCH ENGINE
========================================================= */

const $ = (id) => document.getElementById(id);
const canvas = $("gameCanvas");
const ctx = canvas ? canvas.getContext("2d", { alpha: false, desynchronized: true }) : null;

const TAC_SVG = {
  runner: '<path d="M12 2L4 6v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V6l-8-4z"/><circle cx="12" cy="11" r="3"/>',
  ninja: '<polygon points="12 2 19 8 16 20 8 20 5 8 12 2"/><line x1="8" y1="10" x2="16" y2="10"/>',
  cyber: '<rect x="4" y="5" width="16" height="14" rx="3"/><line x1="7" y1="11" x2="17" y2="11"/><line x1="9" y1="15" x2="15" y2="15"/>',
  astro: '<circle cx="12" cy="12" r="9"/><path d="M7 10c2-2 8-2 10 0v3c-2 2-8 2-10 0v-3z"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  crown: '<path d="M3 18h18l-2-10-4 4-3-6-3 6-4-4-2 10z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  phoenix: '<path d="M12 3l4 6 5-2-3 7 2 5-8-3-8 3 2-5-3-7 5 2 4-6z"/>',
  dino: '<polygon points="4 18 8 6 14 4 20 9 16 14 19 18 4 18"/>',
  alien: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/>',
  none: '<circle cx="12" cy="12" r="9"/><line x1="5" y1="19" x2="19" y2="5"/>',
  drone: '<circle cx="12" cy="12" r="4"/><path d="M4 4l4 4M20 4l-4 4M4 20l4-4M20 20l-4-4"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/>',
  dragon: '<path d="M12 3l7 5-3 6 3 6-7-3-7 3 3-6-3-6 7-5z"/>',
  kitty: '<path d="M5 9l2-5 4 3h2l4-3 2 5v7a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5V9z"/><line x1="9" y1="13" x2="11" y2="13"/><line x1="13" y1="13" x2="15" y2="13"/>',
  puppy: '<path d="M4 8l3-4 3 3h4l3-3 3 4-1 8a5 5 0 0 1-5 4h-4a5 5 0 0 1-5-4L4 8z"/>',
  fox: '<polygon points="4 6 9 10 15 10 20 6 18 16 12 20 6 16 4 6"/>',
  penguin: '<rect x="6" y="4" width="12" height="16" rx="6"/><path d="M9 11h6M10 15h4"/>',
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  board: '<path d="M2 15h20l-2 4H4l-2-4z"/><path d="M7 15V9h10v6"/>',
  mystery: '<rect x="4" y="4" width="16" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/>',
  boost: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  diamond: '<polygon points="12 2 22 9 12 22 2 9 12 2"/><line x1="2" y1="9" x2="22" y2="9"/>',
  city: '<rect x="3" y="8" width="6" height="13"/><rect x="10" y="3" width="6" height="18"/><rect x="17" y="11" width="4" height="10"/>',
  gamepad: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  tv: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3"/>',
  heart: '<path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8 4c2 0 3.5 1 4 2.5C12.5 5 14 4 16 4c3.5 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5z"/>',
  magnet: '<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
};

const LEGACY_AVATAR_MAP = {
  "🏃": "runner",
  "🥷": "ninja",
  "🤖": "cyber",
  "👨‍🚀": "astro",
  "⚡": "bolt",
  "👑": "crown",
  "🛡️": "shield",
  "🦅": "phoenix",
  "🦖": "dino",
  "👽": "alien"
};

function resolveAvatarKey(val) {
  if (!val) return "runner";
  if (TAC_SVG[val]) return val;
  return LEGACY_AVATAR_MAP[val] || "runner";
}

function tacIcon(key, cls = "tac-ico") {
  const path = TAC_SVG[resolveAvatarKey(key)] || TAC_SVG.runner;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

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

let adProgress = safeJsonParse(localStorage.getItem("asbilyAdProgress"), {});
let lastDailyAdDate = localStorage.getItem("asbilyLastDailyAdDate") || "";

function saveAdProgress() {
  localStorage.setItem("asbilyAdProgress", JSON.stringify(adProgress));
}

function getAdProgress(key) {
  return Number(adProgress[key] || 0);
}

// Characters
// XP & Player Profile State
let playerLevel = Number(localStorage.getItem("asbilyPlayerLevel") || 1);
let playerXp = Number(localStorage.getItem("asbilyPlayerXp") || 0);
let playerName = localStorage.getItem("asbilyPlayerName") || "Runner";
let playerAvatar = resolveAvatarKey(localStorage.getItem("asbilyPlayerAvatar") || "runner");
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
    addFloatingText("LEVEL UP! LV. " + playerLevel + " (+250 CR)", player.x, player.y - 45, "#00f0ff");
    showAlert("Level Up!", "Congratulations! You reached Player Level " + playerLevel + "! Received +250 Credits & +1 Hoverboard!");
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
  if ($("playerAvatarBadge")) $("playerAvatarBadge").innerHTML = tacIcon(playerAvatar, "tac-ico-lg");
  if ($("playerLevelPill")) $("playerLevelPill").textContent = "Lv. " + playerLevel;
  const needed = playerLevel * 250;
  const pct = Math.min(100, Math.round((playerXp / needed) * 100));
  if ($("playerXpFill")) $("playerXpFill").style.width = pct + "%";
  if ($("playerXpText")) $("playerXpText").textContent = playerXp + " / " + needed + " XP";
  if ($("hudPlayerLevel")) $("hudPlayerLevel").textContent = "Lv. " + playerLevel;
  if ($("hudPlayerXp")) $("hudPlayerXp").textContent = "+" + playerXp + " XP";
}

const CHARACTERS = {
  classic: { id: "classic", name: "Vanguard MK-I", icon: "runner", perk: "Balanced tactical exo-suit runner", cost: 0 },
  ninja: { id: "ninja", name: "Shadow Ronin", icon: "ninja", perk: "Inherent Triple Jump & Stealth Mobility", cost: 350, adCost: 2 },
  cyber: { id: "cyber", name: "Cyber Unit X", icon: "cyber", perk: "Built-in Auto Magnetic Credit Pull", cost: 300, adCost: 2 },
  astronaut: { id: "astronaut", name: "Orbital EVA", icon: "astro", perk: "Low-Gravity Gliding Jump & Slow Fall", cost: 450, adCost: 2 },
  speedy: { id: "speedy", name: "Volt Striker", icon: "bolt", perk: "Instant Turbo Rocket Start & Plasma Trail", cost: 500, adCost: 2 },
  golden: { id: "golden", name: "Aegis Sovereign", icon: "crown", perk: "+1 Extra Credit on Every Pickup", cost: 600, adCost: 2 },
  titan: { id: "titan", name: "Iron Juggernaut", icon: "shield", perk: "Reactive armor absorbs 1 crash every 25s", cost: 750, adCost: 2 },
  phoenix: { id: "phoenix", name: "Solar Valkyrie", icon: "phoenix", perk: "Starts every run with 1 Free Auto-Revive", cost: 0, adOnly: true, adCost: 3 },
  dino: { id: "dino", name: "Apex Cyber-Rex", icon: "dino", perk: "Shockwave impact & double Credit Frenzy", cost: 0, adOnly: true, adCost: 3 },
};

let unlockedChars = safeJsonParse(localStorage.getItem("asbilyUnlockedChars"), ["classic"]);
let currentChar = localStorage.getItem("asbilyCurrentChar") || "classic";

function saveCharacters() {
  localStorage.setItem("asbilyUnlockedChars", JSON.stringify(unlockedChars));
  localStorage.setItem("asbilyCurrentChar", currentChar);
}

// COMPANION DRONES & TACTICAL UNITS
const PETS = {
  none: { id: "none", name: "No Unit", icon: "none", perk: "Run solo without tactical drone support", cost: 0 },
  drone: { id: "drone", name: "Interceptor Drone", icon: "drone", perk: "Hovers overhead & tractor-beams distant credits", cost: 250, adCost: 2 },
  dragon: { id: "dragon", name: "Pyro-Wyvern Unit", icon: "dragon", perk: "Fires plasma blasts to vaporize obstacles", cost: 0, adOnly: true, adCost: 2 },
  kitty: { id: "kitty", name: "Panther Recon", icon: "kitty", perk: "Generates bonus credits & +20% shield duration", cost: 300, adCost: 2 },
  puppy: { id: "puppy", name: "K-9 Cyber Hound", icon: "puppy", perk: "+50% spawn rate of Supply Crates & Power-Cores", cost: 300, adCost: 2 },
  fox: { id: "fox", name: "Kitsune Telemetry", icon: "fox", perk: "Double XP Aura & Credit Magnetism", cost: 400, adCost: 2 },
  penguin: { id: "penguin", name: "Cryo Sentinel", icon: "penguin", perk: "Extended Slide Duration & Cryo Shield", cost: 350, adCost: 2 },
  phoenix: { id: "phoenix", name: "Solar Guardian", icon: "phoenix", perk: "Grants 1 Extra Auto-Revive with Plasma Wings", cost: 0, adOnly: true, adCost: 2 }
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

// LUCKY SPIN WHEEL (2-hour cycle: 1st Free, 2nd & 3rd Coins+Ad, 4th+ Ads Only)
const SPIN_COOLDOWN_MS = 2 * 60 * 60 * 1000;
let lastSpinTime = Number(localStorage.getItem("asbilyLastSpinTime") || 0);
const storedSpinCycle = localStorage.getItem("asbilySpinCycleCount");
let spinCycleCount = storedSpinCycle !== null
  ? Number(storedSpinCycle || 0)
  : (lastSpinTime > 0 && Date.now() - lastSpinTime <= SPIN_COOLDOWN_MS ? 1 : 0);

// 7-DAY LOGIN REWARDS
const DAILY_REWARDS = [
  { day: 1, type: "coins", val: 100, icon: "coin", text: "100 Credits" },
  { day: 2, type: "board", val: 2, icon: "board", text: "2 Hoverboards" },
  { day: 3, type: "coins", val: 250, icon: "coin", text: "250 Credits" },
  { day: 4, type: "mystery", val: 1, icon: "mystery", text: "Supply Crate" },
  { day: 5, type: "coins", val: 500, icon: "coin", text: "500 Credits" },
  { day: 6, type: "boost", val: 1, icon: "boost", text: "Overdrive Core" },
  { day: 7, type: "jackpot", val: 1000, icon: "diamond", text: "1,000 CR JACKPOT" }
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
  { id: "synthwave", name: "Cyber Synthwave", style: "80s Retro Synth", icon: "city" },
  { id: "techno", name: "Fast Beat / Techno", style: "High-BPM Energy", icon: "bolt" },
  { id: "chiptune", name: "Retro Arcade", style: "8-Bit Pulse Matrix", icon: "gamepad" },
  { id: "lofi", name: "Chill Runner", style: "Smooth Ambient Pulse", icon: "moon" }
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
  { target: 10, type: "coins", desc: "Collect 10 credits", reward: 60 },
  { target: 400, type: "distance", desc: "Run 400 meters", reward: 80 },
  { target: 2, type: "powerups", desc: "Collect 2 power-cores", reward: 100 },
  { target: 3, type: "combo", desc: "Reach Combo x3", reward: 120 },
  { target: 30, type: "coins", desc: "Collect 30 credits", reward: 150 },
  { target: 1000, type: "distance", desc: "Run 1,000 meters", reward: 200 },
  { target: 4, type: "level", desc: "Reach Level 4", reward: 250 },
  { target: 50, type: "coins", desc: "Collect 50 credits in a run", reward: 300 },
  { target: 2500, type: "distance", desc: "Run 2,500 meters", reward: 400 }
];
let missionIndex = Number(localStorage.getItem("asbilyMissionIdx") || 0);

/* =========================================================
   BIOMES & STAGES
========================================================= */
const BIOMES = [
  { level: 1, name: "CYBER CITY", subtitle: "Dawn Metropolis", theme: "city", weather: "rain", skyTop: "#0f172a", skyBottom: "#1e1b4b", groundColor: "#020617", floorColor: "#090d16", markColor: "#00f0ff", sunColor: "#00f0ff", creature: "Security Drone" },
  { level: 2, name: "SUNSET SKYLINE", subtitle: "Sunset Metropolis", theme: "sunset", weather: "fog", skyTop: "#ea580c", skyBottom: "#f43f5e", groundColor: "#1e1b4b", floorColor: "#2e1065", markColor: "#e879f9", sunColor: "#fde047", creature: "Cyber Hover-Bot" },
  { level: 3, name: "DESERT RUINS", subtitle: "Ancient Pyramids", theme: "desert", weather: "sand", skyTop: "#f59e0b", skyBottom: "#fef3c7", groundColor: "#78350f", floorColor: "#d97706", markColor: "#fef3c7", sunColor: "#f59e0b", creature: "Ancient Sphinx Probe" },
  { level: 4, name: "ANCIENT JUNGLE", subtitle: "Forbidden Rainforest", theme: "jungle", weather: "rain", skyTop: "#064e3b", skyBottom: "#022c22", groundColor: "#047857", floorColor: "#065f46", markColor: "#34d399", sunColor: "#10b981", creature: "Jungle Sentinel Bot" },
  { level: 5, name: "VOLCANO FORGE", subtitle: "Magma Caverns", theme: "volcano", weather: "embers", skyTop: "#450a0a", skyBottom: "#991b1b", groundColor: "#f97316", floorColor: "#290808", markColor: "#fbbf24", sunColor: "#f97316", creature: "Magma Interceptor" },
  { level: 6, name: "SNOWY MOUNTAIN", subtitle: "Frozen Alpine Peaks", theme: "snow", weather: "snow", skyTop: "#0284c7", skyBottom: "#e0f2fe", groundColor: "#0c4a6e", floorColor: "#38bdf8", markColor: "#ffffff", sunColor: "#e0f2fe", creature: "Cryo Sentinel Drone" },
  { level: 7, name: "NEON CYBERPUNK", subtitle: "Night Cyber Grid", theme: "city", weather: "rain", skyTop: "#09090b", skyBottom: "#18181b", groundColor: "#000000", floorColor: "#0f172a", markColor: "#ec4899", sunColor: "#00f0ff", creature: "Cyber Enforcer" },
  { level: 8, name: "QUANTUM MATRIX", subtitle: "Digital Dimension", theme: "matrix", weather: "matrix", skyTop: "#022c22", skyBottom: "#064e3b", groundColor: "#10b981", floorColor: "#022c22", markColor: "#34d399", sunColor: "#10b981", creature: "Glitch Sentinel" },
  { level: 9, name: "COSMIC NEBULA", subtitle: "Zero-Gravity Orbit", theme: "space", weather: "stars", skyTop: "#09090b", skyBottom: "#311042", groundColor: "#38bdf8", floorColor: "#0f172a", markColor: "#a855f7", sunColor: "#38bdf8", creature: "Orbital Seeker Probe" },
  { level: 10, name: "ALIEN WORLD", subtitle: "Extraterrestrial Realm", theme: "space", weather: "stars", skyTop: "#2e1065", skyBottom: "#4c1d95", groundColor: "#d946ef", floorColor: "#581c87", markColor: "#a855f7", sunColor: "#f43f5e", creature: "Overlord Goliath" }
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
let lastHoverboardSec = -1;
let lastHoverboardCount = -1;
let lastHoverboardActive = null;
let lastJetpackSec = -1;
let lastTitanSec = -1;
let lastFreezeSec = -1;
let lastDoubleScoreSec = -1;
let lastTimeAttackSec = -1;
let lastMissionPct = -1;
let lastMissionStr = "";

/* =========================================================
   GAME ENGINE STATE
========================================================= */
// --- MASTER FEATURE STATE ---
let freezeTimer = 0;
let doubleScoreTimer = 0;
let timeAttackRemaining = 90;
let timeAttackInterval = null;
let coinFrenzyCounter = 0;
let coinFrenzyTimer = 0;
let dailyOpCompletedRun = false;

// Boss Battle System
let bossActive = false;
let bossHp = 100;
let bossMaxHp = 100;
let bossType = "mech"; // "mech", "dragon", "alien", "golem"
let bossX = 0;
let bossY = 0;
let bossAttackTimer = 0;
let bossProjectiles = [];
let nextBossLevel = 3;
let lastBossRushDist = 0;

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
  if (dom.bossAvatar) dom.bossAvatar.innerHTML = tacIcon(type === "dragon" ? "dragon" : (type === "alien" ? "alien" : "cyber"), "tac-ico");
  if (dom.bossName) dom.bossName.textContent = type === "dragon" ? "PYRO-WYVERN SIEGE UNIT" : (type === "alien" ? "ORBITAL DREADNOUGHT" : "CYBER MECH TITAN");
  if (dom.bossHpText) dom.bossHpText.textContent = bossHp + " / " + bossMaxHp + " HP";
  if (dom.bossHpFill) dom.bossHpFill.style.width = "100%";

  soundBossRoar();
  triggerScreenShake();
  showAlert("BOSS ENGAGED", "Engage the " + (type === "dragon" ? "Pyro-Wyvern Unit" : type === "alien" ? "Orbital Dreadnought" : "Cyber Mech Titan") + ". Dodge plasma volleys to counter-strike!");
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
  addFloatingText("BOSS NEUTRALIZED +500 CR +350 XP", player.x, player.y - 45, "#ffd700");
  showAlert("TARGET NEUTRALIZED", "Boss defeated! Recovered +500 Credits, +1 Hoverboard, and +350 XP.");
  levelsCompletedThisRun++;
}

function updateBoss(ts = 1.0, pRect = null) {
  if (!bossActive) return;
  const hitbox = pRect || getPlayerHitbox();
  bossX = window.innerWidth - 130 + Math.sin(frame * 0.08) * 20;
  bossY = groundY - 110 + Math.sin(frame * 0.12) * 15;

  bossAttackTimer -= ts;
  if (bossAttackTimer <= 0) {
    bossAttackTimer = 160 + Math.random() * 80;
    bossProjectiles.push({
      x: bossX,
      y: groundY - 35 - Math.random() * 55,
      vx: -6.5 - speed * 0.35,
      radius: 14,
      type: bossType === "dragon" ? "fireball" : "laser"
    });
    soundBossRoar();
    addFloatingText("INCOMING VOLLEY!", bossX - 20, bossY - 15, "#ef4444");
  }

  for (let i = bossProjectiles.length - 1; i >= 0; i--) {
    const p = bossProjectiles[i];
    p.x += p.vx * ts;

    if (circleCollision(p, hitbox)) {
      bossProjectiles.splice(i, 1);
      if (hoverboardActive) {
        hoverboardActive = false;
        hoverboardTimer = 0;
        soundSmash();
        triggerScreenShake();
        addFloatingText("BOARD ABSORBED HIT!", player.x, player.y - 30, "#10b981");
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
        addFloatingText("PLASMA IMPACT! -1 HP", player.x, player.y - 30, "#ef4444");
        if (lives <= 0) {
          endGame();
          return;
        }
      }
      continue;
    }

    if (!p.dodged && p.x < player.x - 30) {
      p.dodged = true;
      damageBoss(15);
      addFloatingText("EVASION COUNTER -15 HP", player.x, player.y - 35, "#38bdf8");
    }

    if (p.x < -50) {
      bossProjectiles.splice(i, 1);
    }
  }

  if (currentPet === "drone" && frame % 120 === 0) {
    damageBoss(6);
    createParticles(bossX + 30, bossY + 30, 8, "#00f0ff");
  } else if (currentPet === "dragon" && frame % 150 === 0) {
    damageBoss(18);
    createParticles(bossX + 30, bossY + 30, 14, "#f97316");
    soundSmash();
    addFloatingText("WYVERN STRIKE -18 HP", bossX, bossY - 20, "#f97316");
  }
}

function drawBoss() {
  if (!bossActive) return;

  ctx.save();
  // Energy projectiles with plasma core
  for (let p of bossProjectiles) {
    ctx.save();
    const isFire = p.type === "fireball";
    const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.radius);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.45, isFire ? "#f97316" : "#ef4444");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Motion wake
    ctx.strokeStyle = isFire ? "rgba(249,115,22,0.7)" : "rgba(239,68,68,0.7)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 22, p.y);
    ctx.stroke();
    ctx.restore();
  }

  const bx = bossX;
  const by = bossY;

  // Dynamic ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.38)";
  ctx.beginPath();
  ctx.ellipse(bx + 40, groundY - 2, 48, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  if (bossType === "dragon") {
    // PYRO-WYVERN SIEGE UNIT (Articulated Cyber-Dragon)
    const wingFlap = Math.sin(frame * 0.16) * 16;

    // Swept metallic wing
    ctx.fillStyle = "#7f1d1d";
    ctx.beginPath();
    ctx.moveTo(bx + 42, by + 28);
    ctx.lineTo(bx + 84, by - 14 + wingFlap);
    ctx.lineTo(bx + 96, by + 16 + wingFlap * 0.6);
    ctx.lineTo(bx + 68, by + 38);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Armored fuselage
    const hullGrad = ctx.createLinearGradient(bx + 10, by + 18, bx + 75, by + 62);
    hullGrad.addColorStop(0, "#1e293b");
    hullGrad.addColorStop(0.5, "#450a0a");
    hullGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(bx + 6, by + 36);
    ctx.lineTo(bx + 32, by + 18);
    ctx.lineTo(bx + 72, by + 24);
    ctx.lineTo(bx + 82, by + 48);
    ctx.lineTo(bx + 48, by + 62);
    ctx.lineTo(bx + 16, by + 54);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Armored jaw & molten plasma core
    ctx.fillStyle = "#f97316";
    setGlow("#f97316", 14);
    ctx.beginPath();
    ctx.moveTo(bx + 4, by + 38);
    ctx.lineTo(bx + 26, by + 33);
    ctx.lineTo(bx + 22, by + 45);
    ctx.closePath();
    ctx.fill();

    // Targeting optic slit
    ctx.fillStyle = "#fde047";
    ctx.fillRect(bx + 22, by + 25, 14, 4);
    ctx.shadowBlur = 0;

    // Dorsal armor horns
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(bx + 36, by + 18);
    ctx.lineTo(bx + 54, by + 4);
    ctx.lineTo(bx + 48, by + 21);
    ctx.closePath();
    ctx.fill();
  } else if (bossType === "alien") {
    // ORBITAL DREADNOUGHT CRAFT
    const pulse = Math.sin(frame * 0.1) * 4;

    // Outer plasma stabilizer ring
    ctx.strokeStyle = "rgba(168, 85, 247, 0.7)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(bx + 42, by + 38, 44 + pulse * 0.4, 15, -0.1, 0, Math.PI * 2);
    ctx.stroke();

    // Obsidian hull
    const alienGrad = ctx.createLinearGradient(bx + 10, by + 10, bx + 75, by + 64);
    alienGrad.addColorStop(0, "#312e81");
    alienGrad.addColorStop(0.5, "#0f172a");
    alienGrad.addColorStop(1, "#4c1d95");
    ctx.fillStyle = alienGrad;
    ctx.beginPath();
    ctx.moveTo(bx + 4, by + 38);
    ctx.lineTo(bx + 32, by + 12);
    ctx.lineTo(bx + 70, by + 16);
    ctx.lineTo(bx + 82, by + 38);
    ctx.lineTo(bx + 68, by + 62);
    ctx.lineTo(bx + 24, by + 58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Glowing plasma eye core
    ctx.fillStyle = "#ef4444";
    setGlow("#ef4444", 16);
    ctx.beginPath();
    ctx.arc(bx + 34, by + 38, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(bx + 32, by + 36, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Twin forward ion emitters
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(bx + 2, by + 28, 12, 4);
    ctx.fillRect(bx + 2, by + 44, 12, 4);
  } else {
    // CYBER MECH TITAN (Heavy Tactical Armor)
    const mechGrad = ctx.createLinearGradient(bx + 10, by + 8, bx + 72, by + 76);
    mechGrad.addColorStop(0, "#1e293b");
    mechGrad.addColorStop(0.5, "#0f172a");
    mechGrad.addColorStop(1, "#020617");

    // Torso chassis
    ctx.fillStyle = mechGrad;
    ctx.fillRect(bx + 12, by + 10, 58, 66);
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx + 12, by + 10, 58, 66);

    // Chest armor plate
    ctx.fillStyle = "#334155";
    ctx.fillRect(bx + 18, by + 18, 46, 26);

    // Glowing crimson targeting visor
    ctx.fillStyle = "#ef4444";
    setGlow("#ef4444", 14);
    ctx.fillRect(bx + 20, by + 25, 34, 7);
    ctx.shadowBlur = 0;

    // Chest reactor core
    ctx.fillStyle = "#38bdf8";
    setGlow("#38bdf8", 10);
    ctx.beginPath();
    ctx.arc(bx + 41, by + 56, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Dual shoulder railguns
    ctx.fillStyle = "#475569";
    ctx.fillRect(bx + 2, by + 6, 16, 22);
    ctx.fillRect(bx + 64, by + 6, 16, 22);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(bx, by + 10, 6, 5);
    ctx.fillRect(bx, by + 18, 6, 5);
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
let hasDoubledCoinsThisRun = false;
let hasPauseAdGiftThisRun = false;
let runMissionCompleted = false;
let lastCompletedMissionDesc = "";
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
  const key = `sky_${biome.level}_${height}`;
  let grad = gradientCache.get(key);
  if (!grad && ctx) {
    grad = ctx.createLinearGradient(0, 0, 0, Math.max(1, groundY || height));
    grad.addColorStop(0, biome.skyTop);
    grad.addColorStop(0.68, biome.skyBottom);
    grad.addColorStop(1, biome.floorColor);
    gradientCache.set(key, grad);
  }
  return grad;
}

function getCachedFloorGradient(biome, gY, height) {
  const key = `floor_${biome.level}_${Math.round(gY)}_${height}`;
  let grad = gradientCache.get(key);
  if (!grad && ctx) {
    grad = ctx.createLinearGradient(0, gY, 0, Math.max(gY + 10, height));
    grad.addColorStop(0, biome.floorColor);
    grad.addColorStop(0.32, biome.groundColor);
    grad.addColorStop(1, "#020617");
    gradientCache.set(key, grad);
  }
  return grad;
}

function getCachedSunsetGradient(gY) {
  const key = `sunset_${Math.round(gY)}`;
  let grad = gradientCache.get(key);
  if (!grad && ctx) {
    grad = ctx.createLinearGradient(0, gY * 0.35, 0, gY);
    grad.addColorStop(0, "rgba(244, 63, 94, 0)");
    grad.addColorStop(1, "rgba(249, 115, 22, 0.24)");
    gradientCache.set(key, grad);
  }
  return grad;
}

function setGlow(color, blur) {
  if (perfMode === "battery") {
    ctx.shadowBlur = 0;
    return;
  }
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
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
  if (dom.hudMusicIcon) dom.hudMusicIcon.innerHTML = tacIcon(track.icon, "tac-ico");
  addFloatingText("BGM: " + track.name, player.x, player.y - 35, "#38bdf8");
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
/* =========================================================
   UNITY ADS (ANDROID FULL-SCREEN + BOTTOM BANNER) & ADSTERRA CONTROLLER
========================================================= */
let levelsCompletedThisRun = 0;
let gameOverInterstitialTimer = null;

const UnityBridge = {
  hasNativeBridge() {
    return typeof window.AndroidAds !== "undefined" && window.AndroidAds !== null;
  },
  notifyScreen(screen) {
    try {
      if (this.hasNativeBridge() && typeof window.AndroidAds.onScreenChanged === "function") {
        window.AndroidAds.onScreenChanged(String(screen));
      }
      if (this.hasNativeBridge() && typeof window.AndroidAds.isUnityBannerActive === "function") {
        document.body.classList.toggle("unity-banner-active", Boolean(window.AndroidAds.isUnityBannerActive()));
      }
    } catch (_) {}
  },
  onRunFinished(currentLevel, completedCount) {
    try {
      if (!this.hasNativeBridge()) return;
      if (completedCount > 0 && typeof window.AndroidAds.onLevelComplete === "function") {
        window.AndroidAds.onLevelComplete(Number(currentLevel) || 1, Number(completedCount) || 0);
      } else if (typeof window.AndroidAds.onGameOver === "function") {
        window.AndroidAds.onGameOver(Number(currentLevel) || 1);
      }
    } catch (_) {}
  }
};

window.__onUnityBannerStateChanged = function (active) {
  document.body.classList.toggle("unity-banner-active", Boolean(active));
};

const ADSTERRA_CONFIG = {
  bannerKey: "bd98fe4815a113f913e44b6bc31b5613",
  invokeUrl: "https://www.highrevenueformat.com/bd98fe4815a113f913e44b6bc31b5613/invoke.js",
  minRewardWaitSeconds: 12,
  maxRewardWaitSeconds: 65
};

function isAppOnline() {
  try {
    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.isNetworkOnline === "function") {
      return Boolean(window.AndroidAds.isNetworkOnline());
    }
  } catch (_) {}
  return typeof navigator === "undefined" || navigator.onLine !== false;
}

const AdsterraRewards = {
  activeSession: null,
  pendingNativeSession: null,
  countdownTimer: null,
  initialized: false,
  messageListenerBound: false,
  bannerRefreshTimestamps: {},
  sessionViewCount: 0,

  buildBannerHtml(slotId = "") {
    const k = ADSTERRA_CONFIG.bannerKey;
    const url = ADSTERRA_CONFIG.invokeUrl;
    const safeId = String(slotId || "").replace(/[^a-zA-Z0-9_-]/g, "");
    return `<!DOCTYPE html><html><body style='margin:0;padding:0;overflow:hidden;background:transparent;'><script>var _sid='${safeId}',_reported=false;function _post(st){if(_reported)return;_reported=true;try{window.parent.postMessage({type:'asbilyAdStatus',slotId:_sid,status:st},'*');}catch(_){}}window.onerror=function(){return true;};var atOptions={key:'${k}',format:'iframe',height:250,width:300,params:{}};<\/script><script src='${url}' onload="setTimeout(function(){var ok=!!document.querySelector('iframe,img,a,ins,div');_post(ok?'loaded':'empty');},1200)" onerror="_post('error')"><\/script><script>setTimeout(function(){if(!_reported){var ok=!!document.querySelector('iframe,img,a,ins,div');_post(ok?'loaded':'empty');}},5000);<\/script></body></html>`;
  },

  clearBannerSlot(containerId) {
    const container = $(containerId);
    if (!container) return;
    container.classList.remove("ad-load-empty");
    const frameEl = container.querySelector("iframe.ad-frame");
    if (frameEl && frameEl.getAttribute("srcdoc")) {
      try {
        frameEl.removeAttribute("srcdoc");
      } catch (_) {}
    }
  },

  clearAllScreenBanners(exceptId = "") {
    ["loadingAdContainer", "menuAdContainer", "pauseAdContainer", "gameOverAdContainer", "modalAdContainer"].forEach((id) => {
      if (id !== exceptId) this.clearBannerSlot(id);
    });
  },

  syncOfflineBannerVisibility() {
    const online = isAppOnline();
    ["loadingAdContainer", "menuAdContainer", "pauseAdContainer", "gameOverAdContainer", "modalAdContainer"].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.classList.toggle("ad-offline-hidden", !online);
      if (!online) this.clearBannerSlot(id);
    });
  },

  refreshBannerSlot(containerId, minIntervalMs = 45000) {
    const container = $(containerId);
    if (!container) return;
    if (
      document.body.classList.contains("unity-banner-active") &&
      ["menuAdContainer", "pauseAdContainer", "gameOverAdContainer", "modalAdContainer"].includes(containerId)
    ) {
      this.clearBannerSlot(containerId);
      return;
    }
    if (!isAppOnline()) {
      container.classList.add("ad-offline-hidden");
      this.clearBannerSlot(containerId);
      return;
    }
    container.classList.remove("ad-offline-hidden");
    const frameEl = container.querySelector("iframe.ad-frame");
    if (!frameEl) return;
    const now = Date.now();
    const last = Number(this.bannerRefreshTimestamps[containerId] || 0);
    const hasSrc = Boolean(frameEl.getAttribute("srcdoc"));
    if (hasSrc && last && now - last < minIntervalMs) return;
    container.classList.remove("ad-load-empty");
    this.bannerRefreshTimestamps[containerId] = now;
    requestAnimationFrame(() => {
      try {
        frameEl.srcdoc = this.buildBannerHtml(containerId);
      } catch (_) {}
    });
  },

  handleModalAdFallback() {
    if (!this.activeSession) return;
    const slotEl = $("adRewardSlot");
    if (slotEl && !slotEl.querySelector(".ad-slot-status-box")) {
      slotEl.innerHTML = `<div class="ad-slot-status-box"><strong>Sponsored Bonus Ready</strong><small>Ad preview could not load on this connection. Complete the short countdown below to claim your reward.</small></div>`;
    }
    if (this.activeSession.remaining > 12) {
      this.activeSession.remaining = 12;
      this.activeSession.waitTotal = Math.max(12, (this.activeSession.elapsed || 0) + 12);
      const claimBtn = $("adRewardClaimBtn");
      if (claimBtn && claimBtn.disabled) {
        claimBtn.textContent = `WAIT ${this.formatCountdown(this.activeSession.remaining)}...`;
      }
      const descEl = $("adRewardDesc");
      if (descEl) {
        descEl.textContent = `${this.activeSession.baseDesc || "Complete this short wait to unlock your gift."} (${this.formatCountdown(this.activeSession.remaining)} left)`;
      }
      const fillEl = $("adRewardProgressFill");
      if (fillEl) {
        const pct = Math.min(99, Math.max(0, Math.round(((this.activeSession.waitTotal - this.activeSession.remaining) / this.activeSession.waitTotal) * 100)));
        fillEl.style.width = `${pct}%`;
      }
    }
  },

  getWaitSeconds(session = {}) {
    if (typeof session.waitSeconds === "number" && session.waitSeconds >= ADSTERRA_CONFIG.minRewardWaitSeconds) {
      return Math.min(ADSTERRA_CONFIG.maxRewardWaitSeconds, Math.round(session.waitSeconds));
    }
    const text = `${session.title || ""} ${session.claimLabel || ""}`.toLowerCase();
    let base = 12;
    if (text.includes("revive") || text.includes("continue")) {
      base = 28;
    } else if (text.includes("2x") || text.includes("double") || text.includes("trial")) {
      base = 22;
    } else if (text.includes("daily") || text.includes("spin") || text.includes("gift drop") || text.includes("hoverboard")) {
      base = 18;
    } else if (text.includes("unlock") || text.includes("boost") || text.includes("supply") || text.includes("sponsor")) {
      base = 15;
    }
    const escalation = Math.min(35, this.sessionViewCount * 5);
    const jitter = (this.sessionViewCount % 3) * 3;
    return Math.min(
      ADSTERRA_CONFIG.maxRewardWaitSeconds,
      Math.max(ADSTERRA_CONFIG.minRewardWaitSeconds, base + escalation + jitter)
    );
  },

  formatCountdown(sec) {
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${m}m ${String(s).padStart(2, "0")}s`;
    }
    return `${sec}s`;
  },

  init() {
    if (this.initialized) return;
    this.initialized = true;
    $("adRewardClose")?.addEventListener("click", () => {
      soundClick();
      this.close(false);
    });
    $("adRewardClaimBtn")?.addEventListener("click", () => {
      if (!this.activeSession || $("adRewardClaimBtn")?.disabled) return;
      soundPowerup();
      this.close(true);
    });
    if (!this.messageListenerBound) {
      this.messageListenerBound = true;
      window.addEventListener("message", (event) => {
        const data = event && event.data;
        if (!data || data.type !== "asbilyAdStatus") return;
        const slotId = String(data.slotId || "");
        const status = String(data.status || "");
        if (!slotId) return;

        if (slotId === "adRewardSlot") {
          if ((status === "error" || status === "empty") && this.activeSession) {
            this.handleModalAdFallback();
          }
          return;
        }

        const container = $(slotId);
        if (!container) return;
        if (status === "loaded") {
          container.classList.remove("ad-load-empty");
        } else if (status === "error" || status === "empty") {
          container.classList.add("ad-load-empty");
        }
      });
    }
  },

  open(session) {
    this.init();
    if (!session) return;
    if (gameRunning && !paused) return;
    if (!isAppOnline()) {
      showAlert("Connection Required", "Connect to the internet to load the ad and claim your gift.");
      return;
    }

    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.showFullScreenGiftAd === "function") {
      if (this.pendingNativeSession) return;
      clearTimeout(gameOverInterstitialTimer);
      this.pendingNativeSession = session;
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
      try {
        window.AndroidAds.showFullScreenGiftAd();
        return;
      } catch (_) {
        this.pendingNativeSession = null;
      }
    }

    this.openAdsterraModal(session);
  },

  openAdsterraModal(session) {
    const { title, desc, claimLabel = "CLAIM GIFT", rewardFn } = session || {};
    const modalEl = $("adRewardModal");
    const slotEl = $("adRewardSlot");
    const titleEl = $("adRewardTitle");
    const descEl = $("adRewardDesc");
    const claimBtn = $("adRewardClaimBtn");
    const fillEl = $("adRewardProgressFill");

    if (!modalEl || !slotEl || !claimBtn) {
      if (typeof rewardFn === "function") rewardFn();
      return;
    }

    clearInterval(this.countdownTimer);
    const waitTotal = this.getWaitSeconds(session);
    this.sessionViewCount += 1;

    const baseDesc = desc || "View this sponsored ad to unlock your gift.";
    this.activeSession = {
      claimLabel,
      rewardFn,
      baseDesc,
      waitTotal,
      remaining: waitTotal,
      elapsed: 0
    };

    if (titleEl) titleEl.textContent = title || "Watch Ad for Gift";
    if (descEl) {
      descEl.textContent = `${baseDesc} (${this.formatCountdown(waitTotal)} required)`;
    }
    if (fillEl) fillEl.style.width = "0%";

    slotEl.innerHTML = "";
    const frameEl = document.createElement("iframe");
    frameEl.className = "ad-frame";
    frameEl.width = "300";
    frameEl.height = "250";
    frameEl.frameBorder = "0";
    frameEl.scrolling = "no";
    frameEl.title = "Sponsored Adsterra Advertisement";
    frameEl.style.cssText = "border:0;width:300px;height:250px;display:block;margin:0 auto;overflow:hidden;";
    frameEl.srcdoc = this.buildBannerHtml("adRewardSlot");
    slotEl.appendChild(frameEl);

    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }

    modalEl.classList.remove("hidden");

    claimBtn.disabled = true;
    claimBtn.textContent = `WAIT ${this.formatCountdown(waitTotal)}...`;

    this.countdownTimer = setInterval(() => {
      if (!this.activeSession) return;
      if (typeof document !== "undefined" && document.hidden) return;
      this.activeSession.remaining -= 1;
      this.activeSession.elapsed += 1;
      const rem = this.activeSession.remaining;
      const total = Math.max(1, this.activeSession.waitTotal);
      if (fillEl) {
        const pct = rem <= 0 ? 100 : Math.min(99, Math.max(0, Math.round(((total - rem) / total) * 100)));
        fillEl.style.width = `${pct}%`;
      }
      if (rem > 0) {
        claimBtn.textContent = `WAIT ${this.formatCountdown(rem)}...`;
      } else {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
        claimBtn.disabled = false;
        claimBtn.textContent = claimLabel;
      }
    }, 1000);
  },

  close(grantReward = false) {
    clearInterval(this.countdownTimer);
    this.countdownTimer = null;
    this.pendingNativeSession = null;
    const session = this.activeSession;
    this.activeSession = null;

    $("adRewardModal")?.classList.add("hidden");
    const slotEl = $("adRewardSlot");
    if (slotEl) slotEl.innerHTML = "";
    const fillEl = $("adRewardProgressFill");
    if (fillEl) fillEl.style.width = "0%";

    if (audioCtx && audioCtx.state === "suspended" && (!gameRunning || !paused)) {
      audioCtx.resume().catch(() => {});
    }

    if (grantReward && session && typeof session.rewardFn === "function") {
      session.rewardFn();
    }
  }
};

window.__onUnityFullScreenAdResult = function (granted, message, useFallback) {
  const session = AdsterraRewards.pendingNativeSession;
  AdsterraRewards.pendingNativeSession = null;

  if (audioCtx && audioCtx.state === "suspended" && (!gameRunning || !paused)) {
    audioCtx.resume().catch(() => {});
  }

  if (!session) return;

  if (granted === true) {
    soundPowerup();
    if (typeof session.rewardFn === "function") {
      session.rewardFn();
    }
    return;
  }

  if (useFallback === true) {
    AdsterraRewards.openAdsterraModal(session);
    return;
  }

  if (message) {
    showAlert("Unity Ads", String(message));
  }
};

function updateWatchAdButton() {
  const watchBtn = $("watchAdReviveBtn");
  if (watchBtn) {
    if (!hasRevivedThisRun && gameOverState) {
      watchBtn.classList.remove("hidden");
      watchBtn.style.opacity = "1";
    } else {
      watchBtn.classList.add("hidden");
    }
  }
  const doubleBtn = $("watchAdDoubleCoinsBtn");
  if (doubleBtn) {
    if (gameOverState && coins > 0 && !hasDoubledCoinsThisRun) {
      doubleBtn.classList.remove("hidden");
      doubleBtn.innerHTML = `<svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> WATCH AD: 2X CREDITS (+${coins.toLocaleString()} CR)`;
    } else {
      doubleBtn.classList.add("hidden");
    }
  }
}

function hideAllScreens() {
  $("quickMenu")?.classList.add("hidden");
  $("loadingScreen")?.classList.add("hidden");
  $("menuScreen")?.classList.add("hidden");
  $("pauseScreen")?.classList.add("hidden");
  $("gameOverScreen")?.classList.add("hidden");
  $("levelUpBanner")?.classList.add("hidden");
  $("hud")?.classList.add("hidden");
  $("controls")?.classList.add("hidden");
  $("powerups")?.classList.add("hidden");
  $("missionBox")?.classList.add("hidden");
  $("bossHud")?.classList.add("hidden");
  $("chaserHud")?.classList.add("hidden");
  $("timeAttackHud")?.classList.add("hidden");
}

function showMenu() {
  clearTimeout(gameOverInterstitialTimer);
  AdsterraRewards.pendingNativeSession = null;
  hideAllScreens();
  stopBGM();
  $("menuScreen")?.classList.remove("hidden");
  updateMenuStats();
  AdsterraRewards.clearAllScreenBanners("menuAdContainer");
  AdsterraRewards.refreshBannerSlot("menuAdContainer");
  UnityBridge.notifyScreen("home");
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
  UnityBridge.notifyScreen("loading");
  AdsterraRewards.syncOfflineBannerVisibility();
  AdsterraRewards.refreshBannerSlot("loadingAdContainer", 0);

  const taglines = [
    "Run Your Way. Rule the Run.",
    "Run. Rise. Conquer.",
    "Every Run. A New Adventure.",
    "Chase the Rush. Own the Run.",
    "Run Fast. Dream Bigger.",
    "Beyond the Run.",
    "The Run Never Ends.",
    "One Run. Endless Adventure.",
    "Run Into the Unknown.",
    "Your Run. Your Legend."
  ];

  const taglineElement = $("loadingTagline");
  if (taglineElement) {
    const lastTagline = localStorage.getItem("asbilyRunnerLastTagline");
    const availableTaglines = taglines.filter((tagline) => tagline !== lastTagline);
    const selectedTagline = availableTaglines[Math.floor(Math.random() * availableTaglines.length)];
    taglineElement.textContent = selectedTagline;
    localStorage.setItem("asbilyRunnerLastTagline", selectedTagline);
  }

  const loadingTextEl = $("loadingText");
  const loadingPercentEl = $("loadingPercent");
  const loaderFillEl = $("loaderFill");

  const loadingDots = ["LOADING.", "LOADING..", "LOADING..."];
  let dotIndex = 0;

  if (loadingTextEl) loadingTextEl.textContent = loadingDots[0];
  const dotsInterval = setInterval(() => {
    dotIndex = (dotIndex + 1) % loadingDots.length;
    if (loadingTextEl) loadingTextEl.textContent = loadingDots[dotIndex];
  }, 350);

  const duration = 1500; // Snappy 1.5s boot online & offline
  const startTime = performance.now();
  let completed = false;

  const finishLoading = () => {
    if (completed) return;
    completed = true;
    clearInterval(dotsInterval);
    if (loadingPercentEl) loadingPercentEl.textContent = "100%";
    if (loaderFillEl) loaderFillEl.style.width = "100%";
    if (loadingTextEl) loadingTextEl.textContent = "READY";
    showMenu();
  };

  function updateLoading(currentTime) {
    if (completed) return;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const percentage = Math.floor(progress * 100);

    if (loadingPercentEl) loadingPercentEl.textContent = percentage + "%";
    if (loaderFillEl) loaderFillEl.style.width = percentage + "%";

    if (progress < 1) {
      requestAnimationFrame(updateLoading);
    } else {
      finishLoading();
    }
  }

  requestAnimationFrame(updateLoading);

  // Guaranteed completion at duration even if requestAnimationFrame is throttled
  setTimeout(finishLoading, duration);
}

/* =========================================================
   GAME START / RESET / RESUME / REVIVE
========================================================= */
function calculateMaxLives() {
  if (gameMode === "nohit") return 1;
  let base = 2 + (upgrades.maxLives || 1);
  if (difficulty === "casual" || gameMode === "relaxed") base += 1;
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
  speed = difficulty === "hardcore" ? 5.2 : (difficulty === "casual" || gameMode === "relaxed" ? 4.0 : 4.5);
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
  coinFrenzyCounter = 0;
  coinFrenzyTimer = 0;
  dailyOpCompletedRun = false;
  bossActive = false;
  bossProjectiles = [];
  nextBossLevel = level + 2;
  lastBossRushDist = distance;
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
  hasDoubledCoinsThisRun = false;
  hasPauseAdGiftThisRun = false;
  levelsCompletedThisRun = 0;
  runMissionCompleted = false;
  lastCompletedMissionDesc = "";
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
  lastShieldSec = -1;
  lastMagnetSec = -1;
  lastBoostSec = -1;
  lastSlowSec = -1;
  lastHoverboardSec = -1;
  lastHoverboardCount = -1;
  lastHoverboardActive = null;
  lastJetpackSec = -1;
  lastTitanSec = -1;
  lastFreezeSec = -1;
  lastDoubleScoreSec = -1;
  lastTimeAttackSec = -1;
  lastMissionPct = -1;
  lastMissionStr = "";

  player.lane = 1;
  const baseAnchorX = Math.max(50, Math.min(window.innerWidth * (isLandscape ? 0.14 : 0.18), 220));
  player.targetX = baseAnchorX;
  player.x = baseAnchorX;
  player.y = groundY - player.height;
  player.velocityY = 0;
  player.jumping = false;
  player.sliding = false;
  player.gliding = false;
  player.onPlatform = null;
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
    addFloatingText("TURBO OVERDRIVE ACTIVE", player.x, player.y - 35, "#facc15");
  } else if (currentChar === "ninja") {
    addFloatingText("TRIPLE JUMP ONLINE", player.x, player.y - 35, "#ef4444");
  } else if (currentChar === "astronaut") {
    addFloatingText("LOW-GRAVITY FLIGHT READY", player.x, player.y - 35, "#38bdf8");
  } else if (currentChar === "cyber") {
    addFloatingText("AUTO-MAGNET ONLINE", player.x, player.y - 35, "#00f0ff");
  }

  if (gameMode === "nohit") {
    addFloatingText("NO-HIT PROTOCOL (3X SCORE)", player.x, player.y - 52, "#ef4444");
  } else if (gameMode === "coinrush") {
    addFloatingText("CREDIT RUSH FRENZY!", player.x, player.y - 52, "#fbbf24");
  } else if (gameMode === "dailychallenge") {
    addFloatingText("DAILY OP: REACH 500M (+500 CR)", player.x, player.y - 52, "#a855f7");
  }

  // Headstart upgrade perk!
  if (upgrades.headstart) {
    distance = Math.max(distance, 250);
    score = 300;
    coins = 35;
    shieldTimer = 240;
    addFloatingText("ROCKET HEADSTART", player.x, player.y - 30, "#ffd700");
  }
}

let lastFrameTime = performance.now();

function startGame() {
  clearTimeout(gameOverInterstitialTimer);
  AdsterraRewards.close(false);
  AdsterraRewards.clearAllScreenBanners();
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
  if (gameMode === "timeattack") dom.timeAttackHud?.classList.remove("hidden");
  if (chaserActive) dom.chaserHud?.classList.remove("hidden");

  UnityBridge.notifyScreen("gameplay");

  updateUI(true);
  cancelAnimationFrame(animationId);
  lastFrameTime = performance.now();
  gameLoop();
  startBGM();
}

function pauseGame() {
  if (!gameRunning) return;
  paused = true;
  const pauseScreen = $("pauseScreen");
  if (pauseScreen) {
    pauseScreen.classList.remove("hidden");
    pauseScreen.scrollTop = 0;
  }
  const pauseAdBtn = $("pauseAdGiftBtn");
  if (pauseAdBtn) {
    pauseAdBtn.disabled = hasPauseAdGiftThisRun;
    pauseAdBtn.innerHTML = hasPauseAdGiftThisRun
      ? "SUPPLY CLAIMED THIS RUN ✓"
      : '<svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> WATCH AD (+1 BOARD &amp; +25 CR)';
  }
  AdsterraRewards.refreshBannerSlot("pauseAdContainer");
  UnityBridge.notifyScreen("pause");
}

function resumeGame() {
  if (!gameRunning) return;
  paused = false;
  lastFrameTime = performance.now();
  $("pauseScreen")?.classList.add("hidden");
  AdsterraRewards.clearBannerSlot("pauseAdContainer");
  UnityBridge.notifyScreen("gameplay");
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

  const previousBest = bestScore;
  const isNewRecord = score > previousBest && score > 0;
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

  if ($("finalScore")) $("finalScore").textContent = score.toLocaleString();
  if ($("finalCoins")) $("finalCoins").textContent = coins.toLocaleString();
  if ($("finalDistance")) $("finalDistance").textContent = Math.floor(distance) + "m";
  if ($("finalLevel")) $("finalLevel").textContent = `${level} (${currentBiome.name})`;
  if ($("finalBest")) $("finalBest").textContent = bestScore.toLocaleString();

  const newRecordBadge = $("newRecordBadge");
  if (newRecordBadge) {
    newRecordBadge.style.display = isNewRecord ? "inline-block" : "none";
  }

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

  const xpForNextLevel = playerLevel * 250;
  const xpPct = Math.min(100, Math.floor((playerXp / xpForNextLevel) * 100));
  if ($("xpProgressText")) $("xpProgressText").textContent = `${playerXp} / ${xpForNextLevel} XP`;
  if ($("xpBarFill")) {
    $("xpBarFill").style.width = "0%";
    setTimeout(() => {
      if ($("xpBarFill")) $("xpBarFill").style.width = xpPct + "%";
    }, 300);
  }

  const missionNameEl = $("gameOverMissionName");
  const missionStatusEl = $("gameOverMissionStatus");
  if (missionNameEl && missionStatusEl) {
    if (runMissionCompleted && lastCompletedMissionDesc) {
      missionNameEl.textContent = lastCompletedMissionDesc;
      missionStatusEl.textContent = "COMPLETED";
      missionStatusEl.className = "mission-status status-completed";
    } else {
      const currentMission = MISSIONS_LIST[missionIndex % MISSIONS_LIST.length];
      if (currentMission) {
        let currentVal = 0;
        if (currentMission.type === "coins") currentVal = coins;
        else if (currentMission.type === "distance") currentVal = Math.floor(distance);
        else if (currentMission.type === "powerups") currentVal = runPowerupsCollected;
        else if (currentMission.type === "level") currentVal = level;
        else if (currentMission.type === "combo") currentVal = comboMultiplier;
        missionNameEl.textContent = `${currentMission.desc} (${Math.min(currentVal, currentMission.target)}/${currentMission.target})`;
      }
      missionStatusEl.textContent = "IN PROGRESS";
      missionStatusEl.className = "mission-status status-progress";
    }
  }

  if (dom.bossHud) dom.bossHud.classList.add("hidden");
  if (dom.chaserHud) dom.chaserHud.classList.add("hidden");
  if (dom.timeAttackHud) dom.timeAttackHud.classList.add("hidden");

  $("hud")?.classList.add("hidden");
  $("controls")?.classList.add("hidden");
  $("powerups")?.classList.add("hidden");
  $("missionBox")?.classList.add("hidden");

  const gameOverScreen = $("gameOverScreen");
  if (gameOverScreen) {
    gameOverScreen.classList.remove("hidden");
    gameOverScreen.scrollTop = 0;
  }

  updateWatchAdButton();
  AdsterraRewards.refreshBannerSlot("gameOverAdContainer");
  UnityBridge.notifyScreen("gameover");

  clearTimeout(gameOverInterstitialTimer);
  const completedInRun = levelsCompletedThisRun;
  const reachedLevel = level;
  gameOverInterstitialTimer = setTimeout(() => {
    if (gameOverState && !AdsterraRewards.pendingNativeSession) {
      UnityBridge.onRunFinished(reachedLevel, completedInRun);
    }
  }, 650);
}

function applyReviveState(labelText) {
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

  clearTimeout(gameOverInterstitialTimer);
  hideAllScreens();
  $("hud")?.classList.remove("hidden");
  $("controls")?.classList.remove("hidden");
  $("powerups")?.classList.remove("hidden");
  $("missionBox")?.classList.remove("hidden");

  addFloatingText(labelText, player.x, player.y - 25, "#0f8a3c");
  soundPowerup();
  vibrate(60);

  gameRunning = true;
  paused = false;
  gameOverState = false;
  UnityBridge.notifyScreen("gameplay");
  cancelAnimationFrame(animationId);
  lastFrameTime = performance.now();
  gameLoop();
  startBGM();
}

function revivePlayer() {
  if (hasRevivedThisRun || totalCoins < 50) return;

  totalCoins -= 50;
  localStorage.setItem("asbilyTotalCoins", totalCoins);
  updateMenuStats();

  applyReviveState("REVIVED!");
}

function revivePlayerWithReward() {
  if (hasRevivedThisRun) return;
  totalCoins += 15;
  localStorage.setItem("asbilyTotalCoins", totalCoins);
  updateMenuStats();
  applyReviveState("EXTRA LIFE +15 CR!");
}

/* =========================================================
   LEVEL ADVANCE BANNER
========================================================= */
function triggerLevelBanner(newLevel) {
  if (newLevel > 1) {
    levelsCompletedThisRun++;
  }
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
    addFloatingText("TRIPLE JUMP!", player.x, player.y - 25, "#ef4444");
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
  addFloatingText("HOVERBOARD ACTIVE", player.x, player.y - 30, "#10b981");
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
    addFloatingText("SHIELD ONLINE", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "magnet") {
    magnetTimer = magnetDur;
    addFloatingText("MAGNET ONLINE", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "boost") {
    boostTimer = boostDur;
    addFloatingText("OVERDRIVE BOOST", player.x, player.y - 25, "#111111");
    soundPowerup();
  } else if (type === "slow") {
    slowTimer = slowDur;
    addFloatingText("TIME WARP", player.x, player.y - 25, "#0284c7");
    soundSlow();
  } else if (type === "hoverboard") {
    hoverboardActive = true;
    hoverboardTimer = 600;
    hoverboardCount = Math.max(hoverboardCount, 1);
    addFloatingText("HOVERBOARD DEPLOYED", player.x, player.y - 25, "#10b981");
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
    addFloatingText("JETPACK FLIGHT", player.x, player.y - 25, "#f59e0b");
    soundPowerup();
  } else if (type === "titan") {
    titanActive = true;
    titanTimer = 360;
    addFloatingText("MEGA TITAN ACTIVE", player.x, player.y - 25, "#8b5cf6");
    soundPowerup();
  } else if (type === "freeze") {
    freezeTimer = 420;
    addFloatingText("FROST FREEZE", player.x, player.y - 25, "#38bdf8");
    soundSlow();
  } else if (type === "doubleScore") {
    doubleScoreTimer = 480;
    addFloatingText("SCORE MULTIPLIER 2X", player.x, player.y - 25, "#eab308");
    soundPowerup();
  }

  if (gameMode === "timeattack") {
    timeAttackRemaining = Math.min(120, timeAttackRemaining + 5);
    addFloatingText("+5s BONUS TIME", player.x, player.y - 45, "#00f0ff");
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

  if (perfMode !== "battery" && weatherParticles.length < 36) {
    if (theme === "city" || theme === "jungle") { // Slanted atmospheric rainfall
      weatherParticles.push({
        x: Math.random() * (window.innerWidth + 240),
        y: -12,
        vx: -3.5 - speed * 0.28,
        vy: 14 + Math.random() * 5,
        length: 16 + Math.random() * 10,
        alpha: theme === "jungle" ? 0.38 : 0.52,
        type: "rain"
      });
      if (theme === "city" && Math.random() < 0.004) { lightningFlash = 8; soundThunder(); }
    } else if (theme === "sunset") { // Warm atmospheric sun-motes
      weatherParticles.push({
        x: window.innerWidth + 10,
        y: Math.random() * (groundY - 20),
        vx: -2.2 - speed * 0.14,
        vy: (Math.random() - 0.5) * 0.6,
        size: 1.2 + Math.random() * 1.8,
        life: 80 + Math.random() * 40,
        type: "mote"
      });
    } else if (theme === "volcano") { // Rising incandescent ash & ember sparks
      weatherParticles.push({
        x: Math.random() * window.innerWidth,
        y: groundY - 4,
        vx: -1.8 - Math.random() * 2.5,
        vy: -1.8 - Math.random() * 3.2,
        size: 1.5 + Math.random() * 2.4,
        life: 55 + Math.random() * 35,
        type: "ember"
      });
    } else if (theme === "snow") { // Wind-swept alpine snow flurries
      weatherParticles.push({
        x: Math.random() * (window.innerWidth + 120),
        y: -10,
        vx: -2.4 - speed * 0.12 - Math.random() * 1.4,
        vy: 2.2 + Math.random() * 2.6,
        size: 1.5 + Math.random() * 2.2,
        type: "snow"
      });
    } else if (theme === "desert") { // Fine wind-blown desert dust & grit streaks
      weatherParticles.push({
        x: window.innerWidth + 20,
        y: groundY - 12 - Math.random() * 140,
        vx: -7 - speed * 0.35 - Math.random() * 4,
        vy: (Math.random() - 0.5) * 1.1,
        size: 1.2 + Math.random() * 1.8,
        type: "sand"
      });
    } else if (theme === "matrix") { // Subtle quantum telemetry sparks
      weatherParticles.push({
        x: Math.random() * window.innerWidth,
        y: -10,
        vx: -speed * 0.08,
        vy: 5 + Math.random() * 4,
        size: 1.5 + Math.random() * 1.5,
        life: 65,
        type: "matrixSpark"
      });
    } else if (theme === "space") { // Shooting star / orbital micro-meteoroid
      if (Math.random() < 0.05) {
        weatherParticles.push({
          x: Math.random() * window.innerWidth + 200,
          y: Math.random() * Math.max(40, groundY - 140),
          vx: -14 - Math.random() * 8,
          vy: 5 + Math.random() * 4,
          life: 24,
          type: "star"
        });
      }
    } else if (theme === "temple") { // Atmospheric dust motes
      weatherParticles.push({
        x: Math.random() * window.innerWidth,
        y: -10,
        vx: -1.4 - Math.random() * 1.8,
        vy: 1.8 + Math.random() * 1.6,
        size: 1.6 + Math.random() * 1.8,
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

    if (wp.y > groundY + 25 || wp.x < -50 || wp.y < -30) {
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
      ctx.strokeStyle = `rgba(186, 230, 253, ${wp.alpha || 0.5})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(wp.x, wp.y);
      ctx.lineTo(wp.x + wp.vx * 1.15, wp.y + wp.length);
      ctx.stroke();
    } else if (wp.type === "ember") {
      const fade = Math.min(1, (wp.life || 30) / 35);
      ctx.fillStyle = (Math.floor(wp.life || 0) % 6 < 3)
        ? `rgba(249, 115, 22, ${(0.88 * fade).toFixed(2)})`
        : `rgba(253, 224, 71, ${(0.9 * fade).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (wp.type === "snow") {
      ctx.fillStyle = "rgba(241, 245, 249, 0.78)";
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (wp.type === "sand") {
      ctx.fillStyle = "rgba(253, 230, 138, 0.24)";
      ctx.fillRect(wp.x, wp.y, wp.size * 7, 1.2);
    } else if (wp.type === "mote") {
      const fade = Math.min(1, (wp.life || 30) / 40);
      ctx.fillStyle = `rgba(254, 215, 170, ${(0.42 * fade).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (wp.type === "matrixSpark") {
      ctx.fillStyle = "rgba(52, 211, 153, 0.45)";
      ctx.fillRect(wp.x, wp.y, 1.5, wp.size * 4);
    } else if (wp.type === "star") {
      ctx.strokeStyle = "rgba(226, 232, 240, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wp.x, wp.y);
      ctx.lineTo(wp.x + wp.vx * 2.2, wp.y + wp.vy * 2.2);
      ctx.stroke();
    } else if (wp.type === "golden") {
      ctx.fillStyle = "rgba(251, 191, 36, 0.55)";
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

  const petX = player.x - 34;
  const petY = player.y - 14 + Math.sin(frame * 0.14) * 7;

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

  // Blazing Plasma Arc from Pyro-Wyvern to vaporized obstacle
  if (currentPet === "dragon" && dragonBlastTarget && dragonBlastTimer > 0) {
    ctx.strokeStyle = "rgba(249, 115, 22, 0.92)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(petX + 10, petY);
    ctx.lineTo(dragonBlastTarget.x, dragonBlastTarget.y);
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(dragonBlastTarget.x, dragonBlastTarget.y, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(petX, groundY - 4, 12, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Palette per tactical companion unit
  const palette = {
    drone:   { hull: "#0f172a", trim: "#334155", glow: "#00f0ff" },
    dragon:  { hull: "#450a0a", trim: "#991b1b", glow: "#f97316" },
    kitty:   { hull: "#1e1b4b", trim: "#4338ca", glow: "#ec4899" },
    puppy:   { hull: "#1e293b", trim: "#475569", glow: "#f59e0b" },
    fox:     { hull: "#431407", trim: "#c2410c", glow: "#fbbf24" },
    penguin: { hull: "#0c4a6e", trim: "#0284c7", glow: "#38bdf8" },
    phoenix: { hull: "#451a03", trim: "#d97706", glow: "#fde047" }
  }[currentPet] || { hull: "#0f172a", trim: "#334155", glow: "#00f0ff" };

  ctx.translate(petX, petY);

  // Engine thruster plume
  const flameLen = 7 + (frame % 4) * 1.5;
  ctx.fillStyle = palette.glow;
  ctx.beginPath();
  ctx.moveTo(-10, -2);
  ctx.lineTo(-10 - flameLen, 0);
  ctx.lineTo(-10, 2);
  ctx.closePath();
  ctx.fill();

  // Swept tactical wings or rotors
  if (currentPet === "dragon" || currentPet === "phoenix") {
    const flap = Math.sin(frame * 0.3) * 5;
    ctx.fillStyle = palette.trim;
    ctx.beginPath();
    ctx.moveTo(-4, -3);
    ctx.lineTo(-14, -14 + flap);
    ctx.lineTo(4, -5);
    ctx.closePath();
    ctx.fill();
  } else if (currentPet === "drone") {
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-11, -9);
    ctx.lineTo(11, -9);
    ctx.stroke();
    ctx.fillStyle = (frame % 2 === 0) ? "rgba(0,240,255,0.65)" : "rgba(255,255,255,0.35)";
    ctx.fillRect(-14, -11, 10, 2);
    ctx.fillRect(4, -11, 10, 2);
  } else {
    // Sleek cyber-ears / dorsal stabilizer fins
    ctx.fillStyle = palette.trim;
    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.lineTo(-9, -13);
    ctx.lineTo(0, -7);
    ctx.moveTo(2, -7);
    ctx.lineTo(7, -13);
    ctx.lineTo(8, -5);
    ctx.fill();
  }

  // Armored beveled chassis
  const hullGrad = ctx.createLinearGradient(-12, -9, 12, 9);
  hullGrad.addColorStop(0, palette.trim);
  hullGrad.addColorStop(1, palette.hull);
  ctx.fillStyle = hullGrad;
  ctx.beginPath();
  ctx.moveTo(-12, -4);
  ctx.lineTo(-5, -9);
  ctx.lineTo(9, -7);
  ctx.lineTo(14, 0);
  ctx.lineTo(9, 7);
  ctx.lineTo(-7, 8);
  ctx.lineTo(-12, 3);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Illuminated tactical optic visor
  ctx.fillStyle = palette.glow;
  setGlow(palette.glow, 8);
  ctx.fillRect(3, -3, 8, 3);
  ctx.shadowBlur = 0;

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

  // Heavy Armored Mech Torso with Metallic Gradient
  const mechGrad = ctx.createLinearGradient(chaserX + 8, chaserY + 16, chaserX + 54, chaserY + 58);
  mechGrad.addColorStop(0, "#1e293b");
  mechGrad.addColorStop(1, "#020617");
  ctx.fillStyle = mechGrad;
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
  setGlow("#ef4444", 12);
  ctx.fillRect(chaserX + 38, chaserY + 6, 15, 5);
  ctx.shadowBlur = 0;

  // Mechanical razor claw reaching forward
  ctx.fillStyle = "#64748b";
  ctx.fillRect(chaserX + 46, chaserY + 30 + Math.sin(frame * 0.15) * 6, 18, 6);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(chaserX + 60, chaserY + 28 + Math.sin(frame * 0.15) * 6, 6, 10);

  // Tactical Target Lock Badge
  ctx.font = "900 10px sans-serif";
  ctx.fillStyle = "#ef4444";
  ctx.textAlign = "center";
  ctx.fillText("THREAT // MECH-01", chaserX + 32, chaserY - 10);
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
  const modeScoreBonus = gameMode === "nohit" ? 3 : (gameMode === "coinrush" ? 1.5 : 1);
  const dblScoreBonus = doubleScoreTimer > 0 ? 2 : 1;
  score += Math.floor(baseScoreRate * boostScoreBonus * comboMultiplier * hardScoreBonus * modeScoreBonus * dblScoreBonus * ts);

  // Daily Operation Bounty: reaching 500m in Daily Operation awards +500 CR once per day (or run bounty)
  if (gameMode === "dailychallenge" && !dailyOpCompletedRun && distance >= 500) {
    dailyOpCompletedRun = true;
    totalCoins += 500;
    localStorage.setItem("asbilyTotalCoins", totalCoins);
    soundLevelUp();
    addFloatingText("DAILY OP COMPLETE! +500 CR", player.x, player.y - 45, "#a855f7");
    showAlert("Daily Operation Complete!", "500m tactical objective cleared! Awarded +500 Credits!");
  }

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

  // CYBER BOT: Built-in Auto Magnetic Coin Attraction
  if (currentChar === "cyber" && coinsObjects.length > 0) {
    const pullFactor = Math.min(1, 0.22 * ts);
    for (let c of coinsObjects) {
      const cdx = (player.x + player.width / 2) - c.x;
      const cdy = (player.y + player.height / 2) - c.y;
      if (Math.hypot(cdx, cdy) < 165 && !c.collected) {
        c.x += cdx * pullFactor;
        c.y += cdy * pullFactor;
      }
    }
  }

  // INTERCEPTOR DRONE: Automatic Tractor Beam Coin Harvester
  droneTargetCoin = null;
  if (currentPet === "drone" && coinsObjects.length > 0) {
    const dronePull = Math.min(1, 0.24 * ts);
    for (let c of coinsObjects) {
      const cdx = (player.x + player.width / 2) - c.x;
      const cdy = (player.y + player.height / 2) - c.y;
      if (Math.hypot(cdx, cdy) < 250 && !c.collected) {
        droneTargetCoin = c;
        c.x += cdx * dronePull;
        c.y += cdy * dronePull;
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
    addFloatingText("RECON CREDIT DROP!", player.x, player.y - 25, "#f472b6");
  } else if (currentPet === "dragon" && obstacles.length > 0) {
    // PYRO-WYVERN: Periodic projectile and danger defense
    for (let dIdx = 0; dIdx < obstacles.length; dIdx++) {
      const obs = obstacles[dIdx];
      if (obs.x > player.x && obs.x < player.x + 190 && !obs.passed) {
        if (dragonCooldown <= 0) {
          dragonCooldown = 800; // 13s recharge
          dragonBlastTarget = { x: obs.x + obs.width / 2, y: obs.y + obs.height / 2 };
          dragonBlastTimer = 18;
          createParticles(obs.x + obs.width / 2, obs.y + obs.height / 2, 22, "#f97316");
          soundSmash();
          addFloatingText("WYVERN FIREBLAST!", obs.x, obs.y - 20, "#f97316");
          obstacles.splice(dIdx, 1);
          break;
        }
      }
    }
  }
  if (dragonCooldown > 0) dragonCooldown -= ts;
  if (dragonBlastTimer > 0) dragonBlastTimer -= ts;

  // BOSS BATTLE TRIGGER (Milestone levels or Boss Rush)
  const bossCycle = ["mech", "dragon", "alien"];
  if (!bossActive && !chaserActive) {
    if (gameMode === "bossrush" && distance - lastBossRushDist >= 320 && distance >= 180) {
      lastBossRushDist = distance;
      spawnBoss(bossCycle[Math.floor(distance / 320) % bossCycle.length]);
    } else if (level >= nextBossLevel) {
      nextBossLevel = level + 3;
      spawnBoss(bossCycle[(level - 1) % bossCycle.length]);
    }
  }

  // CHASER MONSTER / PURSUIT SYSTEM
  if (!chaserActive && !bossActive && distance >= 480 && (distance - lastChaserSpawnDist >= 650 || gameMode === "bossrush")) {
    chaserActive = true;
    chaserDistance = 180;
    chaserRunDist = 0;
    lastChaserSpawnDist = distance;
    soundBossRoar();
    triggerScreenShake();
    dom.chaserHud?.classList.remove("hidden");
    showAlert("ALERT: MECH CHASER", "Heavy Cyber Mech pursuing! Maintain velocity & evade obstacles.");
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
        addFloatingText("BOARD ABSORBED IMPACT", player.x, player.y - 30, "#10b981");
      } else if (shieldTimer > 0) {
        shieldTimer = 0;
        chaserDistance = 110;
        soundShieldBreak();
        triggerScreenShake();
        addFloatingText("SHIELD BROKEN", player.x, player.y - 30, "#ef4444");
      } else {
        lives--;
        cleanDodgeStreak = 0;
        cleanRunDistance = 0;
        chaserDistance = 110;
        soundHit();
        triggerScreenShake();
        vibrate(90);
        addFloatingText("MECH IMPACT! -1 VITAL", player.x, player.y - 30, "#ef4444");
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
      addFloatingText("CHASER OUTRUN! +350 CR", player.x, player.y - 35, "#ffd700");
      showAlert("Pursuit Evaded", "Cyber Mech outrun. Awarded +350 Credits!");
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

    // Track near-miss proximity while obstacle is crossing player's X window
    if (!obstacle.nearMissAwarded && obstacle.x < player.x + player.width + 12 && obstacle.x + obstacle.width > player.x - 12) {
      const gapY = Math.min(
        Math.abs((player.y + player.height) - obstacle.y),
        Math.abs(player.y - (obstacle.y + obstacle.height))
      );
      if (gapY < 32) obstacle.wasNearMiss = true;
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
        addFloatingText("TITAN CRUSH! +100", player.x, player.y - 25, "#8b5cf6");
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
        addFloatingText("BOARD IMPACT ABSORBED", player.x, player.y - 30, "#10b981");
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
        addFloatingText("TITAN ARMOR SMASH!", player.x, player.y - 30, "#3b82f6");
        obstacles.splice(i, 1);
        continue;
      }

      // 4. Boost invulnerability: during boost, player safely plows through everything!
      if (boostTimer > 0) {
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 18, "#ffd700");
        obstacles.splice(i, 1);
        vibrate(30);
        soundSmash();
        addFloatingText("+50 OVERDRIVE", player.x, player.y - 25, "#ffd700");
        score += 50;
        continue;
      }

      // 5. Demolition Slide perk: sliding directly smashes ground boxes!
      if (upgrades.boxSmasher && player.sliding && obstacle.type === "box") {
        createParticles(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, 20, "#d97706");
        obstacles.splice(i, 1);
        vibrate(45);
        soundSmash();
        addFloatingText("BREACH! +50", player.x, player.y - 25, "#d97706");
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
        addFloatingText("WYVERN EMERGENCY BLAST", player.x, player.y - 30, "#f97316");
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

      // Auto-Revive Phoenix perk (disabled in strict No-Hit Protocol)
      if (lives <= 0 && gameMode !== "nohit" && (upgrades.autoRevive || currentChar === "phoenix" || currentPet === "phoenix") && !hasRevivedThisRun) {
        hasRevivedThisRun = true;
        lives = 2;
        shieldTimer = 240;
        soundPowerup();
        addFloatingText("PHOENIX AUTO-REVIVE!", player.x, player.y - 35, "#10b981");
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

      // Near-Miss Reflector upgrade
      if (obstacle.wasNearMiss && !obstacle.nearMissAwarded) {
        obstacle.nearMissAwarded = true;
        const nmLevel = upgrades.nearMissCharge || 1;
        const nmBonus = 50 * nmLevel;
        score += nmBonus;
        if (nmLevel >= 2 || shieldTimer > 0) {
          shieldTimer = Math.min(600, shieldTimer + 45 * nmLevel);
          shieldHitsRemaining = Math.max(shieldHitsRemaining, upgrades.shield >= 4 ? 2 : 1);
        }
        addFloatingText(`NEAR-MISS +${nmBonus}`, player.x, player.y - 42, "#38bdf8");
      }

      if (cleanDodgeStreak % 8 === 0 && gameMode !== "nohit") {
        if (lives < maxLives) {
          lives++;
          soundHeart();
          addFloatingText("ADRENALINE RESTORE +1", player.x, player.y - 30, "#ef4444");
        } else {
          shieldTimer = Math.max(shieldTimer, 240);
          shieldHitsRemaining = 1;
          soundPowerup();
          addFloatingText("ADRENALINE SHIELD", player.x, player.y - 30, "#0284c7");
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
  const magnetReach = baseReach * (currentChar === "cyber" ? 1.6 : 1.0);

  for (let i = coinsObjects.length - 1; i >= 0; i--) {
    const coin = coinsObjects[i];

    const dx = (player.x + player.width / 2) - coin.x;
    const dy = (player.y + player.height / 2) - coin.y;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d < magnetReach) {
      const pullSpeed = Math.min(1, (magnetTimer > 0 ? (0.09 + (upgrades.magnet - 1) * 0.02) : 0.05) * ts);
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
      if (gameMode === "coinrush") coinVal += 1;

      coins += coinVal;
      score += 25 * coinVal * comboMultiplier;

      // Credit Rush Protocol (coinFrenzy) & Dino double frenzy
      if (upgrades.coinFrenzy || currentChar === "dino") {
        coinFrenzyCounter += coinVal;
        const threshold = currentChar === "dino" ? 25 : 40;
        if (coinFrenzyCounter >= threshold) {
          coinFrenzyCounter = 0;
          coinFrenzyTimer = 300; // 5-second golden coin shower
          addFloatingText("CREDIT RUSH SHOWER!", player.x, player.y - 45, "#ffd700");
          soundLevelUp();
        }
      }

      const maxComboAllowed = 5 + (upgrades.comboLegend - 1) * 2; // Up to 11x/12x with Combo Master!
      comboMultiplier = Math.min(maxComboAllowed, comboMultiplier + 1);
      comboTimer = 140 + (upgrades.comboLegend - 1) * 40;

      createParticles(coin.x, coin.y, 6, "#ffd700");
      addFloatingText(`+${coinVal} CR`, coin.x, coin.y - 10, "#ffd700");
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
      if (gameMode !== "nohit" && lives < maxLives) {
        lives++;
        addFloatingText("+1 VITAL RESTORED", player.x, player.y - 30, "#ef4444");
      } else {
        score += 300;
        addFloatingText("+300 MAX VITAL BONUS", player.x, player.y - 30, "#ef4444");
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
      if (luck < 0.35 && gameMode !== "nohit" && lives < maxLives) {
        lives++;
        addFloatingText("CRATE: +1 VITAL", player.x, player.y - 30, "#ef4444");
        soundHeart();
      } else if (luck < 0.65) {
        const bonusCoins = 40 + Math.floor(Math.random() * 50);
        coins += bonusCoins;
        addFloatingText(`CRATE: +${bonusCoins} CR`, player.x, player.y - 30, "#ffd700");
        soundPowerup();
      } else {
        shieldTimer = 360;
        slowTimer = 300;
        addFloatingText("OVERCHARGE BUFF ACTIVE", player.x, player.y - 30, "#a855f7");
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
  if (coinFrenzyTimer > 0) {
    coinFrenzyTimer -= ts;
    if (frame % 10 === 0 && coinsObjects.length < 45) {
      coinsObjects.push({
        x: window.innerWidth + 40,
        y: groundY - 65 - Math.sin(frame * 0.25) * 40 - Math.random() * 45,
        radius: 10,
        collected: false
      });
    }
  }

  /* SPAWNING PACING */
  const baseObsRate = Math.max(50, 96 - level * 3);
  const spawnObstacleRate = gameMode === "relaxed" ? Math.round(baseObsRate * 1.25) : baseObsRate;
  if (frame % spawnObstacleRate === 0) {
    createObstacle();
  }

  const coinSpawnMod = gameMode === "coinrush" ? 28 : 52;
  if (frame % coinSpawnMod === 0) {
    createCoin();
    if (gameMode === "coinrush" && coinsObjects.length < 40) {
      coinsObjects.push({
        x: window.innerWidth + 72,
        y: groundY - 75 - Math.random() * 120,
        radius: 10,
        collected: false
      });
    }
  }

  const pUpMod = gameMode === "coinrush" ? 420 : 600;
  if (frame % pUpMod === 0) {
    createPowerup();
  }

  const radarLvl = upgrades.luckyRadar || 1;
  const puppyBoost = currentPet === "puppy" ? 0.72 : 1.0;
  const baseHeartRate = lives <= 1 ? 550 : 850;
  const heartSpawnRate = Math.max(260, Math.round((baseHeartRate - (radarLvl - 1) * 110) * puppyBoost));
  if (gameMode !== "nohit" && frame % heartSpawnRate === 0 && Math.random() > 0.25) {
    createHeart();
  }

  const mysterySpawnRate = Math.max(380, Math.round((950 - (radarLvl - 1) * 160) * puppyBoost));
  if (frame % mysterySpawnRate === 0) {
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

    runMissionCompleted = true;
    lastCompletedMissionDesc = currentMission.desc;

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
  if (force || hbSec !== lastHoverboardSec) {
    dom.hoverboardPower?.classList.toggle("hidden", hbSec <= 0);
    if (dom.hoverboardTimer) dom.hoverboardTimer.textContent = hbSec;
    lastHoverboardSec = hbSec;
  }

  const jpSec = Math.ceil(Math.max(0, jetpackTimer) / 60);
  if (force || jpSec !== lastJetpackSec) {
    dom.jetpackPower?.classList.toggle("hidden", jpSec <= 0);
    if (dom.jetpackTimer) dom.jetpackTimer.textContent = jpSec;
    lastJetpackSec = jpSec;
  }

  const ttSec = Math.ceil(Math.max(0, titanTimer) / 60);
  if (force || ttSec !== lastTitanSec) {
    dom.titanPower?.classList.toggle("hidden", ttSec <= 0);
    if (dom.titanTimer) dom.titanTimer.textContent = ttSec;
    lastTitanSec = ttSec;
  }

  const frzSec = Math.ceil(Math.max(0, freezeTimer) / 60);
  if (force || frzSec !== lastFreezeSec) {
    dom.freezePower?.classList.toggle("hidden", frzSec <= 0);
    if (dom.freezeTimer) dom.freezeTimer.textContent = frzSec;
    lastFreezeSec = frzSec;
  }

  const dblSec = Math.ceil(Math.max(0, doubleScoreTimer) / 60);
  if (force || dblSec !== lastDoubleScoreSec) {
    dom.doubleScorePower?.classList.toggle("hidden", dblSec <= 0);
    if (dom.doubleScoreTimer) dom.doubleScoreTimer.textContent = dblSec;
    lastDoubleScoreSec = dblSec;
  }

  if (gameMode === "timeattack") {
    const taSec = Math.max(0, Math.ceil(timeAttackRemaining));
    if (force || taSec !== lastTimeAttackSec) {
      dom.timeAttackHud?.classList.remove("hidden");
      if (dom.timeAttackSec) dom.timeAttackSec.textContent = taSec + "s";
      lastTimeAttackSec = taSec;
    }
  } else if (force || lastTimeAttackSec !== -999) {
    dom.timeAttackHud?.classList.add("hidden");
    lastTimeAttackSec = -999;
  }

  if (dom.hudHoverboardBtn) {
    if (force || lastHoverboardActive !== hoverboardActive) {
      dom.hudHoverboardBtn.classList.toggle("active", hoverboardActive);
      lastHoverboardActive = hoverboardActive;
    }
    if ((force || lastHoverboardCount !== hoverboardCount) && dom.hudHoverboardCount) {
      dom.hudHoverboardCount.textContent = String(hoverboardCount);
      lastHoverboardCount = hoverboardCount;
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

      const missionDisplay = `${currentMission.desc} (${Math.min(currentVal, currentMission.target)}/${currentMission.target}) • +${currentMission.reward} CR`;
      if ((force || missionDisplay !== lastMissionStr) && dom.missionText) {
        dom.missionText.textContent = missionDisplay;
        lastMissionStr = missionDisplay;
      }

      const pct = Math.floor(Math.min(100, (currentVal / currentMission.target) * 100));
      if ((force || pct !== lastMissionPct) && dom.missionProgress) {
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
  const theme = b.theme || "city";
  const gY = groundY;

  // Dynamic Day-to-Night atmospheric progression
  const dayCycle = ((distance % 1400) / 1400);
  const isNight = (dayCycle > 0.62 || dayCycle < 0.08);
  const isSunset = (dayCycle >= 0.35 && dayCycle <= 0.62);

  // 1. MULTI-STOP ATMOSPHERIC SKY
  ctx.fillStyle = getCachedSkyGradient(b, height);
  ctx.fillRect(0, 0, width, height);

  // Upper atmospheric depth / night tint
  if (isNight && theme !== "space" && theme !== "matrix") {
    ctx.fillStyle = "rgba(4, 9, 24, 0.42)";
    ctx.fillRect(0, 0, width, gY);
  } else if (isSunset && theme !== "space" && theme !== "volcano") {
    ctx.fillStyle = getCachedSunsetGradient(gY);
    ctx.fillRect(0, 0, width, gY);
  }

  // Subtle upper cloud / haze strata for realism
  if (theme !== "space" && theme !== "matrix") {
    const cloudDrift = (frame * speed * 0.018) % (width + 320);
    ctx.save();
    for (let c = 0; c < 4; c++) {
      const cx = ((c * 310 - cloudDrift + width + 320) % (width + 320)) - 160;
      const cy = 48 + (c % 3) * 34;
      const cw = 150 + (c % 2) * 70;
      const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, cw * 0.6);
      const hazeCol = isSunset ? "rgba(253, 186, 116, 0.09)" : isNight ? "rgba(148, 163, 184, 0.06)" : "rgba(255, 255, 255, 0.11)";
      cg.addColorStop(0, hazeCol);
      cg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 2. CELESTIAL BODIES & VOLUMETRIC CORONA
  const celestialX = width * 0.82;
  const celestialY = Math.max(72, gY * 0.22);

  if (isNight || theme === "space") {
    // Deep variable-magnitude starfield
    const starCount = theme === "space" ? 60 : 34;
    for (let i = 0; i < starCount; i++) {
      const sx = ((i * 137 + Math.floor(frame * 0.04 * (1 + (i % 3) * 0.3))) % width);
      const sy = ((i * 61) % Math.max(60, gY - 85));
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.03 + i * 1.7));
      const sz = (i % 7 === 0) ? 2.1 : 1.3;
      ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(2)})`;
      ctx.fillRect(sx, sy, sz, sz);
    }

    if (theme !== "space") {
      // Volumetric lunar halo + realistically shaded Moon
      const moonCorona = ctx.createRadialGradient(celestialX, celestialY, 10, celestialX, celestialY, 72);
      moonCorona.addColorStop(0, "rgba(226, 232, 240, 0.28)");
      moonCorona.addColorStop(0.5, "rgba(148, 163, 184, 0.08)");
      moonCorona.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = moonCorona;
      ctx.beginPath();
      ctx.arc(celestialX, celestialY, 72, 0, Math.PI * 2);
      ctx.fill();

      const moonDisc = ctx.createRadialGradient(celestialX - 7, celestialY - 7, 2, celestialX, celestialY, 22);
      moonDisc.addColorStop(0, "#f8fafc");
      moonDisc.addColorStop(0.75, "#cbd5e1");
      moonDisc.addColorStop(1, "#64748b");
      ctx.fillStyle = moonDisc;
      ctx.beginPath();
      ctx.arc(celestialX, celestialY, 21, 0, Math.PI * 2);
      ctx.fill();

      // Subtle lunar maria shading
      ctx.fillStyle = "rgba(51, 65, 85, 0.22)";
      ctx.beginPath();
      ctx.arc(celestialX - 5, celestialY + 3, 5, 0, Math.PI * 2);
      ctx.arc(celestialX + 6, celestialY - 5, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme !== "matrix" && theme !== "volcano") {
    // Solar corona & atmospheric bloom
    const sunY = isSunset ? Math.max(92, gY * 0.34) : celestialY;
    const coronaRadius = isSunset ? 120 : 95;
    const sunGlow = ctx.createRadialGradient(celestialX, sunY, 8, celestialX, sunY, coronaRadius);
    sunGlow.addColorStop(0, isSunset ? "rgba(254, 240, 138, 0.9)" : "rgba(255, 255, 255, 0.85)");
    sunGlow.addColorStop(0.28, isSunset ? "rgba(249, 115, 22, 0.42)" : "rgba(186, 230, 253, 0.32)");
    sunGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(celestialX, sunY, coronaRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isSunset ? "#fde68a" : "#ffffff";
    ctx.beginPath();
    ctx.arc(celestialX, sunY, isSunset ? 24 : 18, 0, Math.PI * 2);
    ctx.fill();
  }

  const scenerySpeed = frame * speed * 0.16;

  // 3. BIOME-SPECIFIC MULTI-LAYER REALISTIC PARALLAX
  if (theme === "city" || theme === "sunset") {
    const isSunsetTheme = (theme === "sunset");
    const farColor = isSunsetTheme ? "#2e1065" : "#070b14";
    const midColor = isSunsetTheme ? "#1e1b4b" : "#0f172a";
    const towerRim = isSunsetTheme ? "rgba(251, 146, 60, 0.45)" : `${b.markColor}66`;

    // Sweeping distant atmospheric searchlight beams
    if (!isSunsetTheme) {
      ctx.save();
      for (let sb = 0; sb < 2; sb++) {
        const beamX = width * (0.28 + sb * 0.48);
        const angle = Math.sin(frame * 0.015 + sb * 2.1) * 0.32;
        const beamGrad = ctx.createLinearGradient(beamX, gY, beamX + Math.sin(angle) * 260, 20);
        beamGrad.addColorStop(0, "rgba(56, 189, 248, 0.12)");
        beamGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(beamX - 8, gY);
        ctx.lineTo(beamX + Math.sin(angle) * 260 - 44, 10);
        ctx.lineTo(beamX + Math.sin(angle) * 260 + 44, 10);
        ctx.lineTo(beamX + 8, gY);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Layer 1: Distant megacity monolith skyline
    const farOff = (scenerySpeed * 0.32) % 92;
    ctx.fillStyle = farColor;
    for (let bx = -120; bx < width + 140; bx += 92) {
      const idx = Math.abs(Math.floor(bx / 92));
      const bH = 125 + ((idx * 53) % 115);
      const x = bx - farOff;
      const y = gY - bH;
      ctx.fillRect(x, y, 78, bH);
      // Stepped crown & spire
      ctx.fillRect(x + 14, y - 16, 50, 16);
      if (idx % 3 === 0) {
        ctx.fillRect(x + 37, y - 44, 3, 28);
        // Blinking aviation strobe
        if (Math.floor(frame / 28 + idx) % 2 === 0) {
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(x + 37, y - 46, 3, 3);
          ctx.fillStyle = farColor;
        }
      }
    }

    // Distant elevated monorail / suspension bridge deck
    ctx.fillStyle = isSunsetTheme ? "rgba(30, 27, 75, 0.85)" : "rgba(15, 23, 42, 0.88)";
    ctx.fillRect(0, gY - 58, width, 6);
    const bridgeOff = (scenerySpeed * 0.55) % 140;
    for (let px = -140; px < width + 140; px += 140) {
      ctx.fillRect(px - bridgeOff, gY - 58, 9, 58);
    }

    // Layer 2: Closer high-detail architectural skyscrapers with glass reflections & micro-windows
    const midOff = (scenerySpeed * 0.85) % 86;
    for (let bx = -100; bx < width + 120; bx += 86) {
      const idx = Math.abs(Math.floor(bx / 86));
      const bH = 85 + ((idx * 41) % 95);
      const bW = 68;
      const bX = bx - midOff;
      const bY = gY - bH;

      // Building body with subtle directional shading
      ctx.fillStyle = midColor;
      ctx.fillRect(bX, bY, bW, bH);

      // Sun/Neon side edge rim highlight
      ctx.fillStyle = towerRim;
      ctx.fillRect(bX + bW - 2, bY, 2, bH);

      // Diagonal glass curtain-wall sheen
      ctx.fillStyle = isSunsetTheme ? "rgba(253, 186, 116, 0.08)" : "rgba(148, 163, 184, 0.07)";
      ctx.beginPath();
      ctx.moveTo(bX, bY + 18);
      ctx.lineTo(bX + bW, bY);
      ctx.lineTo(bX + bW, bY + 26);
      ctx.lineTo(bX, bY + 44);
      ctx.closePath();
      ctx.fill();

      // Micro-lit architectural window grid
      for (let wy = bY + 10; wy < gY - 12; wy += 10) {
        const rowSeed = (idx * 17 + wy) % 7;
        for (let wx = bX + 7; wx < bX + bW - 10; wx += 9) {
          if (((wx * 3 + wy * 5 + idx) % 11) < 4) {
            ctx.fillStyle = isSunsetTheme
              ? (rowSeed < 2 ? "rgba(253, 224, 71, 0.75)" : "rgba(251, 146, 60, 0.45)")
              : (rowSeed === 0 ? `${b.markColor}cc` : "rgba(186, 230, 253, 0.35)");
            ctx.fillRect(wx, wy, 5, 4);
          }
        }
      }

      // Rooftop HVAC & horizontal neon trim strip (no text!)
      ctx.fillStyle = "#334155";
      ctx.fillRect(bX + 10, bY - 6, 20, 6);
      if (idx % 2 === 0) {
        ctx.fillStyle = b.markColor;
        ctx.fillRect(bX + 4, bY + 3, bW - 8, 2);
      }
    }

    // Layer 3: Sleek high-speed aerial traffic with light-trails
    for (let hc = 0; hc < 3; hc++) {
      const dir = hc % 2 === 0 ? 1 : -1;
      const laneSpd = 1.8 + hc * 0.9;
      const rawX = (frame * laneSpd + hc * 280) % (width + 240);
      const carX = dir > 0 ? rawX - 120 : width + 120 - rawX;
      const carY = Math.max(46, gY - 145 - hc * 34);

      // Motion streak trail
      const trailLen = 46;
      const trailGrad = ctx.createLinearGradient(carX, carY, carX - dir * trailLen, carY);
      trailGrad.addColorStop(0, dir > 0 ? "rgba(244, 63, 94, 0.7)" : "rgba(56, 189, 248, 0.75)");
      trailGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(carX, carY + 2);
      ctx.lineTo(carX - dir * trailLen, carY + 2);
      ctx.stroke();

      // Aerodynamic fuselage
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(carX - 10, carY + 3);
      ctx.lineTo(carX + 10, carY + 3);
      ctx.lineTo(carX + dir * 6, carY);
      ctx.lineTo(carX - dir * 7, carY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = dir > 0 ? "#f8fafc" : "#ef4444";
      ctx.fillRect(carX + dir * 8, carY + 1, 3, 2);
    }
  }
  else if (theme === "desert") {
    // Layer 1: Distant atmospheric sandstone mesas & stepped dunes
    const mesaOff = (scenerySpeed * 0.2) % 260;
    ctx.fillStyle = "rgba(146, 64, 14, 0.42)";
    for (let mx = -260; mx < width + 260; mx += 260) {
      const x = mx - mesaOff;
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.lineTo(x + 42, gY - 82);
      ctx.lineTo(x + 125, gY - 84);
      ctx.lineTo(x + 168, gY - 46);
      ctx.lineTo(x + 218, gY - 48);
      ctx.lineTo(x + 260, gY);
      ctx.closePath();
      ctx.fill();
    }

    // Layer 2: Realistic multi-faceted Great Pyramids with masonry courses
    const pyrOff = (scenerySpeed * 0.36) % 270;
    for (let px = -220; px < width + 240; px += 270) {
      const pyrX = px - pyrOff;
      const pyrW = 210;
      const pyrH = 148;
      const apexX = pyrX + pyrW * 0.42;
      const apexY = gY - pyrH;

      // Sunlit limestone face
      const litGrad = ctx.createLinearGradient(pyrX, apexY, apexX, gY);
      litGrad.addColorStop(0, "#fbbf24");
      litGrad.addColorStop(1, "#b45309");
      ctx.fillStyle = litGrad;
      ctx.beginPath();
      ctx.moveTo(pyrX, gY);
      ctx.lineTo(apexX, apexY);
      ctx.lineTo(pyrX + pyrW * 0.48, gY);
      ctx.closePath();
      ctx.fill();

      // Deep shaded face
      const shadGrad = ctx.createLinearGradient(apexX, apexY, pyrX + pyrW, gY);
      shadGrad.addColorStop(0, "#92400e");
      shadGrad.addColorStop(1, "#451a03");
      ctx.fillStyle = shadGrad;
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(pyrX + pyrW, gY);
      ctx.lineTo(pyrX + pyrW * 0.48, gY);
      ctx.closePath();
      ctx.fill();

      // Subtle carved stone masonry courses
      ctx.strokeStyle = "rgba(69, 26, 3, 0.25)";
      ctx.lineWidth = 1;
      for (let sy = apexY + 24; sy < gY; sy += 16) {
        const t = (sy - apexY) / pyrH;
        const leftX = apexX - (apexX - pyrX) * t;
        const rightX = apexX + (pyrX + pyrW - apexX) * t;
        ctx.beginPath();
        ctx.moveTo(leftX, sy);
        ctx.lineTo(rightX, sy);
        ctx.stroke();
      }
    }

    // Layer 3: Sculpted rolling sand dunes with windward shadow crests
    const duneOff = (scenerySpeed * 0.65) % 240;
    for (let dx = -240; dx < width + 240; dx += 240) {
      const x = dx - duneOff;
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.quadraticCurveTo(x + 95, gY - 54, x + 240, gY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(120, 53, 15, 0.52)";
      ctx.beginPath();
      ctx.moveTo(x + 95, gY - 27);
      ctx.quadraticCurveTo(x + 150, gY - 12, x + 240, gY);
      ctx.lineTo(x + 95, gY);
      ctx.closePath();
      ctx.fill();
    }

    // Layer 4: Detailed curved date-palm silhouettes (curved trunk + arched fronds, NOT circles)
    const palmOff = (scenerySpeed * 0.9) % 310;
    for (let tx = 40; tx < width + 310; tx += 310) {
      const baseX = tx - palmOff;
      const topX = baseX + 12;
      const topY = gY - 66;

      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(baseX, gY);
      ctx.quadraticCurveTo(baseX + 2, gY - 34, topX, topY);
      ctx.stroke();

      ctx.strokeStyle = "#3f2e12";
      ctx.lineWidth = 2.2;
      const frondAngles = [-2.5, -1.9, -1.2, -0.4, 0.3];
      for (let fa = 0; fa < frondAngles.length; fa++) {
        const a = frondAngles[fa];
        const fx = topX + Math.cos(a) * 26;
        const fy = topY + Math.sin(a) * 20 + 6;
        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(topX + Math.cos(a) * 14, topY + Math.sin(a) * 14 - 4, fx, fy);
        ctx.stroke();
      }
    }
  }
  else if (theme === "jungle") {
    // Layer 1: Misty tropical mountain canopy ridges
    const ridgeOff = (scenerySpeed * 0.25) % 220;
    ctx.fillStyle = "rgba(6, 78, 59, 0.55)";
    for (let rx = -220; rx < width + 220; rx += 220) {
      const x = rx - ridgeOff;
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.quadraticCurveTo(x + 65, gY - 140, x + 135, gY - 95);
      ctx.quadraticCurveTo(x + 185, gY - 125, x + 220, gY);
      ctx.closePath();
      ctx.fill();
    }

    // Volumetric emerald light shafts piercing canopy mist
    ctx.save();
    for (let ls = 0; ls < 3; ls++) {
      const lx = ((ls * 260 - (scenerySpeed * 0.4) % 260) + width) % width;
      const rayGrad = ctx.createLinearGradient(lx, 0, lx + 80, gY);
      rayGrad.addColorStop(0, "rgba(52, 211, 153, 0.14)");
      rayGrad.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx + 42, 0);
      ctx.lineTo(lx + 115, gY);
      ctx.lineTo(lx + 45, gY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Layer 2: Overgrown ancient stone temple ruins & stepped ziggurats
    const ruinOff = (scenerySpeed * 0.5) % 290;
    for (let zx = -200; zx < width + 260; zx += 290) {
      const x = zx - ruinOff;
      ctx.fillStyle = "#064e3b";
      ctx.fillRect(x, gY - 58, 96, 58);
      ctx.fillRect(x + 14, gY - 84, 68, 26);
      ctx.fillRect(x + 28, gY - 104, 40, 20);
      ctx.fillStyle = "rgba(52, 211, 153, 0.25)";
      ctx.fillRect(x + 42, gY - 96, 12, 12);
    }

    // Layer 3: Multi-layered giant rainforest canopy silhouettes & hanging vines
    const treeOff = (scenerySpeed * 0.85) % 130;
    for (let tx = -130; tx < width + 130; tx += 130) {
      const idx = Math.abs(Math.floor(tx / 130));
      const x = tx - treeOff;
      const tH = 85 + ((idx * 37) % 45);
      // Buttress trunk
      ctx.fillStyle = "#022c22";
      ctx.beginPath();
      ctx.moveTo(x + 14, gY);
      ctx.lineTo(x + 21, gY - tH);
      ctx.lineTo(x + 29, gY - tH);
      ctx.lineTo(x + 38, gY);
      ctx.closePath();
      ctx.fill();

      // Layered jagged canopy crown
      ctx.fillStyle = "#065f46";
      ctx.beginPath();
      ctx.moveTo(x - 16, gY - tH + 14);
      ctx.quadraticCurveTo(x + 25, gY - tH - 36, x + 66, gY - tH + 14);
      ctx.quadraticCurveTo(x + 25, gY - tH + 26, x - 16, gY - tH + 14);
      ctx.fill();

      // Hanging vine
      ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + 46, gY - tH + 14);
      ctx.quadraticCurveTo(x + 48 + Math.sin(frame * 0.04 + idx) * 4, gY - tH * 0.45, x + 44, gY - 16);
      ctx.stroke();
    }
  }
  else if (theme === "volcano") {
    // Horizon magma atmospheric under-glow
    const magmaGlow = ctx.createLinearGradient(0, gY - 140, 0, gY);
    magmaGlow.addColorStop(0, "rgba(234, 88, 12, 0)");
    magmaGlow.addColorStop(1, "rgba(239, 68, 68, 0.38)");
    ctx.fillStyle = magmaGlow;
    ctx.fillRect(0, gY - 140, width, 140);

    // Layer 1: Jagged obsidian caldera mountain range
    const farOff = (scenerySpeed * 0.34) % 180;
    for (let px = -180; px < width + 180; px += 180) {
      const idx = Math.abs(Math.floor(px / 180));
      const x = px - farOff;
      const peakH = 128 + ((idx * 43) % 52);

      // Dark basalt shadow body
      ctx.fillStyle = "#1a0606";
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.lineTo(x + 62, gY - peakH * 0.72);
      ctx.lineTo(x + 88, gY - peakH);
      ctx.lineTo(x + 112, gY - peakH * 0.85);
      ctx.lineTo(x + 180, gY);
      ctx.closePath();
      ctx.fill();

      // Glowing volcanic crater rim & branching lava fissure
      ctx.strokeStyle = "rgba(249, 115, 22, 0.75)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 88, gY - peakH + 4);
      ctx.lineTo(x + 82, gY - peakH * 0.6);
      ctx.lineTo(x + 95, gY - peakH * 0.32);
      ctx.lineTo(x + 86, gY);
      ctx.stroke();
    }

    // Layer 2: Closer cracked basalt ridge & thermal forge pylons
    const nearOff = (scenerySpeed * 0.75) % 160;
    for (let px = -160; px < width + 160; px += 160) {
      const x = px - nearOff;
      ctx.fillStyle = "#0f0404";
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.lineTo(x + 48, gY - 62);
      ctx.lineTo(x + 96, gY - 48);
      ctx.lineTo(x + 160, gY);
      ctx.closePath();
      ctx.fill();
    }
  }
  else if (theme === "snow") {
    // Layer 1: High-altitude faceted alpine peaks with directional sunlit snow vs glacial shadow
    const farOff = (scenerySpeed * 0.28) % 210;
    for (let mx = -210; mx < width + 210; mx += 210) {
      const idx = Math.abs(Math.floor(mx / 210));
      const x = mx - farOff;
      const mH = 142 + ((idx * 39) % 58);
      const peakX = x + 102;
      const peakY = gY - mH;

      // Sunlit left glacial slope
      const snowLit = ctx.createLinearGradient(x, peakY, peakX, gY);
      snowLit.addColorStop(0, "#f8fafc");
      snowLit.addColorStop(0.55, "#bae6fd");
      snowLit.addColorStop(1, "#0284c7");
      ctx.fillStyle = snowLit;
      ctx.beginPath();
      ctx.moveTo(x, gY);
      ctx.lineTo(x + 56, gY - mH * 0.58);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(peakX - 8, gY);
      ctx.closePath();
      ctx.fill();

      // Deep shadowed right granite slope
      const snowShad = ctx.createLinearGradient(peakX, peakY, x + 210, gY);
      snowShad.addColorStop(0, "#0369a1");
      snowShad.addColorStop(1, "#0c4a6e");
      ctx.fillStyle = snowShad;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(x + 158, gY - mH * 0.48);
      ctx.lineTo(x + 210, gY);
      ctx.lineTo(peakX - 8, gY);
      ctx.closePath();
      ctx.fill();
    }

    // Layer 2: Multi-tiered frosted alpine spruce forest (layered boughs, NOT single triangles)
    const pineOff = (scenerySpeed * 0.8) % 88;
    for (let px = -88; px < width + 88; px += 88) {
      const idx = Math.abs(Math.floor(px / 88));
      const x = px - pineOff;
      const treeH = 54 + ((idx * 17) % 24);
      const cx = x + 22;

      for (let tier = 0; tier < 3; tier++) {
        const ty = gY - tier * (treeH * 0.28);
        const tw = 22 - tier * 5;
        const th = treeH * 0.42;
        ctx.fillStyle = "#064e3b";
        ctx.beginPath();
        ctx.moveTo(cx - tw, ty);
        ctx.lineTo(cx, ty - th);
        ctx.lineTo(cx + tw, ty);
        ctx.closePath();
        ctx.fill();

        // Frost crest on upper edge
        ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
        ctx.beginPath();
        ctx.moveTo(cx - tw * 0.55, ty - th * 0.45);
        ctx.lineTo(cx, ty - th);
        ctx.lineTo(cx + tw * 0.45, ty - th * 0.5);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  else if (theme === "matrix") {
    // Layer 1: Vanishing-point perspective cyber grid on upper backdrop
    const vpX = width * 0.5;
    const vpY = gY * 0.38;
    ctx.strokeStyle = "rgba(16, 185, 129, 0.14)";
    ctx.lineWidth = 1;
    for (let gx = -width; gx <= width * 2; gx += 90) {
      ctx.beginPath();
      ctx.moveTo(vpX, vpY);
      ctx.lineTo(gx, gY);
      ctx.stroke();
    }
    for (let gy = vpY + 24; gy < gY; gy += 28) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    // Layer 2: Server monolith towers & crisp vertical data conduits
    const monoOff = (scenerySpeed * 0.55) % 120;
    for (let mx = -120; mx < width + 120; mx += 120) {
      const idx = Math.abs(Math.floor(mx / 120));
      const x = mx - monoOff;
      const mH = 110 + ((idx * 31) % 70);
      ctx.fillStyle = "rgba(2, 44, 34, 0.72)";
      ctx.fillRect(x, gY - mH, 54, mH);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.38)";
      ctx.strokeRect(x, gY - mH, 54, mH);

      // Glowing hex/binary telemetry strip
      ctx.fillStyle = "rgba(52, 211, 153, 0.42)";
      ctx.font = "600 10px monospace";
      const codeY = ((frame * 2.4 + idx * 47) % Math.max(40, mH - 16));
      ctx.fillText(idx % 2 === 0 ? "0xAF" : "1011", x + 12, gY - mH + 14 + codeY);
    }
  }
  else if (theme === "space") {
    // Layer 1: Deep translucent radial cosmic nebulae
    const neb1 = ctx.createRadialGradient(width * 0.25, gY * 0.35, 10, width * 0.25, gY * 0.35, 220);
    neb1.addColorStop(0, "rgba(139, 92, 246, 0.28)");
    neb1.addColorStop(0.55, "rgba(56, 189, 248, 0.10)");
    neb1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, width, gY);

    // Layer 2: Ringed Gas Giant Planet with terminator shadow & tilted ring plane
    const planetX = width * 0.76;
    const planetY = Math.max(88, gY * 0.30);
    const planetR = 40;

    // Back ring arc
    ctx.save();
    ctx.translate(planetX, planetY);
    ctx.rotate(-0.28);
    ctx.strokeStyle = "rgba(196, 181, 253, 0.42)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 15, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Shaded planetary sphere
    const pGrad = ctx.createRadialGradient(planetX - 16, planetY - 14, 4, planetX, planetY, planetR);
    pGrad.addColorStop(0, b.sunColor || "#38bdf8");
    pGrad.addColorStop(0.65, "#4c1d95");
    pGrad.addColorStop(1, "#09090b");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetR, 0, Math.PI * 2);
    ctx.fill();

    // Front ring arc
    ctx.save();
    ctx.translate(planetX, planetY);
    ctx.rotate(-0.28);
    ctx.strokeStyle = "rgba(221, 214, 254, 0.65)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 15, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    // Layer 3: Distant jagged asteroid field silhouettes
    const astOff = (scenerySpeed * 0.45) % 190;
    ctx.fillStyle = "#1e1b4b";
    for (let ax = -190; ax < width + 190; ax += 190) {
      const idx = Math.abs(Math.floor(ax / 190));
      const x = ax - astOff;
      const y = gY - 46 - ((idx * 29) % 34);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 18, y - 14);
      ctx.lineTo(x + 38, y - 6);
      ctx.lineTo(x + 32, y + 14);
      ctx.lineTo(x + 8, y + 16);
      ctx.closePath();
      ctx.fill();
    }
  }
  else if (theme === "temple") {
    const cOff = (scenerySpeed * 0.6) % 110;
    for (let colX = -110; colX < width + 110; colX += 110) {
      const x = colX - cOff;
      ctx.fillStyle = "#854d0e";
      ctx.fillRect(x, gY - 105, 20, 105);
      ctx.fillStyle = "#ca8a04";
      ctx.fillRect(x - 5, gY - 112, 30, 8);
      ctx.fillRect(x + 3, gY - 105, 4, 105);
    }
  }

  // Horizon atmospheric blending mist (separates background depth from foreground gameplay!)
  const horizonMist = ctx.createLinearGradient(0, gY - 42, 0, gY);
  horizonMist.addColorStop(0, "rgba(0, 0, 0, 0)");
  horizonMist.addColorStop(1, "rgba(15, 23, 42, 0.46)");
  ctx.fillStyle = horizonMist;
  ctx.fillRect(0, gY - 42, width, 42);

  // 4. HIGH-TECH TACTICAL TRACK & ROAD DECK
  ctx.fillStyle = getCachedFloorGradient(b, gY, height);
  ctx.fillRect(0, gY, width, height - gY);

  // Metallic rail edge + luminous biome accent line
  ctx.fillStyle = b.groundColor;
  ctx.fillRect(0, gY, width, 6);
  ctx.fillStyle = b.markColor;
  ctx.fillRect(0, gY, width, 2);

  // Perspective deck expansion joints & high-speed kinetic lane chevrons
  const roadOff = (frame * speed * 1.5) % 90;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1.5;
  for (let x = -90; x < width + 90; x += 90) {
    const jx = x - roadOff;
    ctx.beginPath();
    ctx.moveTo(jx, gY + 6);
    ctx.lineTo(jx - 26, height);
    ctx.stroke();
  }

  // Luminous road lane markers
  ctx.fillStyle = b.markColor;
  ctx.globalAlpha = 0.72;
  for (let x = -90; x < width + 90; x += 90) {
    const mx = x - roadOff;
    ctx.beginPath();
    ctx.moveTo(mx, gY + 34);
    ctx.lineTo(mx + 34, gY + 34);
    ctx.lineTo(mx + 26, gY + 38);
    ctx.lineTo(mx - 8, gY + 38);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;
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
  const cx = x + player.width / 2;
  const currentHeight = player.sliding ? player.height * 0.52 : player.height;
  const feetY = y + currentHeight + (player.sliding ? 0 : 12);

  // Armor material & visor profile per character
  const skins = {
    classic:   { top: "#334155", bot: "#0f172a", trim: "#64748b", visor: "#38bdf8" },
    speedy:    { top: "#1e293b", bot: "#020617", trim: "#f59e0b", visor: "#facc15" },
    ninja:     { top: "#1f2937", bot: "#090d16", trim: "#dc2626", visor: "#ef4444" },
    cyber:     { top: "#1e293b", bot: "#020617", trim: "#0284c7", visor: "#00f0ff" },
    astronaut: { top: "#f1f5f9", bot: "#94a3b8", trim: "#0284c7", visor: "#fbbf24" },
    golden:    { top: "#f59e0b", bot: "#78350f", trim: "#fef08a", visor: "#ffffff" },
    titan:     { top: "#475569", bot: "#0f172a", trim: "#38bdf8", visor: "#38bdf8" },
    cybergirl: { top: "#be185d", bot: "#500724", trim: "#f472b6", visor: "#00f0ff" },
    phoenix:   { top: "#ea580c", bot: "#7c2d12", trim: "#fde047", visor: "#fef08a" },
    dino:      { top: "#059669", bot: "#064e3b", trim: "#34d399", visor: "#facc15" }
  };
  const skin = skins[currentChar] || skins.classic;
  const rimColor = getPlayerRimColor(skin.bot);

  // CUSTOM RUNNING TRAIL PARTICLES
  if (gameRunning && !paused && frame % 3 === 0) {
    const trailDef = TRAILS[currentTrail] || TRAILS.cyan;
    createParticles(x - 4, y + currentHeight - 6, 1, trailDef.color);
  }

  ctx.save();

  // DYNAMIC GROUND SHADOW
  const airDist = Math.max(0, groundY - feetY);
  const shadowScale = Math.max(0.32, 1 - airDist / 260);
  ctx.fillStyle = `rgba(0, 0, 0, ${(0.36 * shadowScale).toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(cx, groundY + 1, 20 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // MAG-LEV HOVERBOARD UNDER FEET
  if (hoverboardActive) {
    const boardY = y + currentHeight + (player.sliding ? 2 : 9);
    const hbGrad = ctx.createLinearGradient(x - 14, boardY, x + player.width + 14, boardY + 8);
    hbGrad.addColorStop(0, "#059669");
    hbGrad.addColorStop(0.5, "#34d399");
    hbGrad.addColorStop(1, "#047857");
    ctx.fillStyle = hbGrad;
    setGlow("#10b981", 12);
    ctx.beginPath();
    ctx.moveTo(x - 16, boardY + 2);
    ctx.lineTo(x - 8, boardY);
    ctx.lineTo(x + player.width + 14, boardY);
    ctx.lineTo(x + player.width + 18, boardY + 4);
    ctx.lineTo(x + player.width + 10, boardY + 7);
    ctx.lineTo(x - 12, boardY + 7);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Repulsor flames
    ctx.fillStyle = (frame % 4 < 2) ? "#38bdf8" : "#00f0ff";
    ctx.fillRect(x - 20, boardY + 2, 7, 3);
    ctx.fillRect(x - 2, boardY + 7, 10, 2);
    ctx.fillRect(x + player.width - 6, boardY + 7, 10, 2);
  }

  // TITANIUM TWIN-TURBINE JETPACK
  if (jetpackActive) {
    const jpGrad = ctx.createLinearGradient(x - 13, y + 8, x - 2, y + 32);
    jpGrad.addColorStop(0, "#94a3b8");
    jpGrad.addColorStop(1, "#334155");
    ctx.fillStyle = jpGrad;
    ctx.fillRect(x - 13, y + 8, 11, 24);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x - 12, y + 11, 9, 4);
    // Multi-stage afterburner flame
    const jLen = 14 + Math.random() * 10;
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 32);
    ctx.lineTo(x - 7.5, y + 32 + jLen);
    ctx.lineTo(x - 3, y + 32);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 32);
    ctx.lineTo(x - 7.5, y + 32 + jLen * 0.55);
    ctx.lineTo(x - 5, y + 32);
    ctx.fill();
  }

  // MEGA TITAN PLASMA SHOCK-RING
  if (titanActive) {
    ctx.strokeStyle = "rgba(168, 85, 247, 0.85)";
    ctx.lineWidth = 3.5;
    setGlow("#a855f7", 16);
    ctx.beginPath();
    ctx.arc(cx, y + player.height / 2, 42 + Math.sin(frame * 0.2) * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  // STEALTH DELTA-WING TACTICAL GLIDER
  if (player.gliding) {
    const gGrad = ctx.createLinearGradient(cx - 32, y - 34, cx + 32, y - 16);
    gGrad.addColorStop(0, "#0284c7");
    gGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = gGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 32, y - 22);
    ctx.lineTo(cx + 4, y - 36);
    ctx.lineTo(cx + 34, y - 20);
    ctx.lineTo(cx + 2, y - 24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 22, y - 22);
    ctx.lineTo(cx - 2, y + 6);
    ctx.moveTo(cx + 22, y - 22);
    ctx.lineTo(cx + 4, y + 6);
    ctx.stroke();
  }

  const runPhase = player.jumping ? 0.6 : player.animation * 0.38;
  const stride = Math.sin(runPhase);
  const bob = player.sliding ? 0 : Math.abs(Math.cos(runPhase)) * 2.2;

  // BACK LEG (Articulated thigh + knee + shin + armored boot)
  if (!player.sliding) {
    const hipX = cx - 2;
    const hipY = y + currentHeight - 4 - bob;
    const kneeX = hipX - stride * 8 + 2;
    const kneeY = hipY + 9;
    const ankleX = hipX - stride * 13 - 2;
    const ankleY = hipY + 17;

    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(ankleX, ankleY);
    ctx.stroke();

    ctx.strokeStyle = skin.bot;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = skin.trim;
    ctx.fillRect(ankleX - 2, ankleY - 1, 8, 4);
  }

  // BACK ARM (Articulated shoulder -> elbow -> gauntlet)
  if (!player.sliding) {
    const shX = cx - 2;
    const shY = y + 15 - bob;
    const elbX = shX + stride * 7 - 3;
    const elbY = shY + 8;
    const handX = elbX + stride * 4 + 5;
    const handY = elbY + 6;

    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(shX, shY);
    ctx.lineTo(elbX, elbY);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    ctx.strokeStyle = skin.bot;
    ctx.lineWidth = 4.2;
    ctx.stroke();
  }

  // ARMORED TORSO & REACTOR CHESTPLATE
  const torsoTop = y + 9 - bob;
  const torsoH = currentHeight - 10;
  const lean = player.sliding ? -6 : 4;

  const torsoGrad = ctx.createLinearGradient(x + 4, torsoTop, x + player.width - 4, torsoTop + torsoH);
  torsoGrad.addColorStop(0, skin.top);
  torsoGrad.addColorStop(1, skin.bot);

  ctx.fillStyle = torsoGrad;
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 6 + lean, torsoTop);
  ctx.lineTo(x + player.width - 5 + lean, torsoTop + 2);
  ctx.lineTo(x + player.width - 7, torsoTop + torsoH);
  ctx.lineTo(x + 7, torsoTop + torsoH);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Chest armor plate + glowing reactor core
  ctx.fillStyle = skin.trim;
  ctx.fillRect(x + 9 + lean * 0.6, torsoTop + 5, player.width - 18, 4);
  ctx.fillStyle = skin.visor;
  setGlow(skin.visor, 7);
  ctx.beginPath();
  ctx.moveTo(cx + lean * 0.5 + 3, torsoTop + 13);
  ctx.arc(cx + lean * 0.5 + 3, torsoTop + 13, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // TACTICAL HELMET / HEADGEAR WITH VISOR OPTIC
  const headX = cx + lean * 0.75;
  const headY = y - 6 - bob;
  const headGrad = ctx.createLinearGradient(headX - 13, headY - 13, headX + 13, headY + 13);
  headGrad.addColorStop(0, skin.top);
  headGrad.addColorStop(1, skin.bot);

  ctx.fillStyle = headGrad;
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(headX - 12, headY + 6);
  ctx.lineTo(headX - 13, headY - 6);
  ctx.lineTo(headX - 5, headY - 13);
  ctx.lineTo(headX + 10, headY - 12);
  ctx.lineTo(headX + 14, headY - 2);
  ctx.lineTo(headX + 11, headY + 9);
  ctx.lineTo(headX - 8, headY + 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Illuminated Tactical Visor Slit (No cartoon dot eyes)
  ctx.fillStyle = skin.visor;
  setGlow(skin.visor, 8);
  ctx.beginPath();
  ctx.moveTo(headX - 1, headY - 5);
  ctx.lineTo(headX + 13, headY - 4);
  ctx.lineTo(headX + 12, headY + 1);
  ctx.lineTo(headX + 1, headY + 1);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  // Character-specific tactical gear details
  if (currentChar === "ninja") {
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(headX - 13, headY - 8, 25, 4);
    ctx.beginPath();
    ctx.moveTo(headX - 12, headY - 6);
    ctx.lineTo(headX - 27, headY - 8 + Math.sin(player.animation * 0.4) * 5);
    ctx.lineTo(headX - 23, headY + 1 + Math.sin(player.animation * 0.4) * 5);
    ctx.closePath();
    ctx.fill();
  } else if (currentChar === "golden") {
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.moveTo(headX - 6, headY - 13);
    ctx.lineTo(headX, headY - 21);
    ctx.lineTo(headX + 7, headY - 12);
    ctx.closePath();
    ctx.fill();
  } else if (currentChar === "cyber" || currentChar === "titan") {
    ctx.fillStyle = skin.visor;
    ctx.fillRect(headX - 11, headY - 17, 3, 6);
  } else if (currentChar === "phoenix") {
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.moveTo(headX - 8, headY - 12);
    ctx.lineTo(headX - 20, headY - 20);
    ctx.lineTo(headX + 2, headY - 13);
    ctx.closePath();
    ctx.fill();
  } else if (currentChar === "dino") {
    ctx.fillStyle = "#34d399";
    for (let sp = 0; sp < 3; sp++) {
      ctx.beginPath();
      ctx.moveTo(x + 4, torsoTop + 3 + sp * 9);
      ctx.lineTo(x - 5, torsoTop + 7 + sp * 9);
      ctx.lineTo(x + 4, torsoTop + 11 + sp * 9);
      ctx.fill();
    }
  }

  // FRONT LEG (Articulated or Extended Slide)
  if (player.sliding) {
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + player.width - 8, y + currentHeight - 4);
    ctx.lineTo(x + player.width + 14, y + currentHeight + 2);
    ctx.stroke();
    ctx.strokeStyle = skin.top;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = skin.trim;
    ctx.fillRect(x + player.width + 10, y + currentHeight - 2, 7, 5);
  } else {
    const hipX = cx + 2;
    const hipY = y + currentHeight - 4 - bob;
    const kneeX = hipX + stride * 8 + 3;
    const kneeY = hipY + 9;
    const ankleX = hipX + stride * 13;
    const ankleY = hipY + 17;

    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 7.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(ankleX, ankleY);
    ctx.stroke();

    ctx.strokeStyle = skin.top;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = skin.trim;
    ctx.fillRect(ankleX - 2, ankleY - 1, 9, 4);
  }

  // FRONT ARM (Articulated)
  if (player.sliding) {
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 9, y + 17);
    ctx.lineTo(x - 7, y + 23);
    ctx.stroke();
    ctx.strokeStyle = skin.top;
    ctx.lineWidth = 4.2;
    ctx.stroke();
  } else {
    const shX = cx + 2 + lean * 0.4;
    const shY = y + 14 - bob;
    const elbX = shX - stride * 7 - 2;
    const elbY = shY + 8;
    const handX = elbX - stride * 4 + 6;
    const handY = elbY + 5;

    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(shX, shY);
    ctx.lineTo(elbX, elbY);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    ctx.strokeStyle = skin.top;
    ctx.lineWidth = 4.2;
    ctx.stroke();

    // Shoulder pauldron
    ctx.fillStyle = skin.trim;
    ctx.beginPath();
    ctx.arc(shX, shY, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // SEGMENTED HEX ENERGY SHIELD
  if (shieldTimer > 0) {
    const shieldCol = upgrades.shield >= 4 ? "#38bdf8" : "#0ea5e9";
    ctx.strokeStyle = shieldCol;
    setGlow(shieldCol, 12);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, y + player.height / 2, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // SUPERSONIC BOOST SHOCK-LINES
  if (boostTimer > 0) {
    ctx.strokeStyle = "rgba(0, 240, 255, 0.55)";
    ctx.lineWidth = 2.5;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x - i * 12, y + 10 + i * 9);
      ctx.lineTo(x - i * 32, y + 10 + i * 9);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/* =========================================================
   CANVAS RENDERING: OBSTACLES (METALLIC BARRIERS & DRONES)
========================================================= */
function drawObstacles() {
  obstacles.forEach((obstacle) => {
    ctx.save();

    if (obstacle.type === "hanging") {
      // Metallic elevated platform crate
      const pGrad = ctx.createLinearGradient(obstacle.x, obstacle.y, obstacle.x, obstacle.y + obstacle.height);
      pGrad.addColorStop(0, "#334155");
      pGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = pGrad;
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

      // Walkable top rail
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, 4);

      // Hazard chevrons
      ctx.fillStyle = "#f59e0b";
      for (let sx = obstacle.x + 5; sx < obstacle.x + obstacle.width - 7; sx += 10) {
        ctx.fillRect(sx, obstacle.y + 7, 5, obstacle.height - 11);
      }

      // Beacon strobe
      ctx.fillStyle = frame % 20 < 10 ? "#ef4444" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(obstacle.x + obstacle.width / 2, obstacle.y + 7, 3, 0, Math.PI * 2);
      ctx.fill();

      // Ceiling support cable
      ctx.strokeStyle = "rgba(148, 163, 184, 0.75)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(obstacle.x + obstacle.width / 2, 0);
      ctx.lineTo(obstacle.x + obstacle.width / 2, obstacle.y);
      ctx.stroke();

    } else if (obstacle.type === "creature") {
      const cy = obstacle.y + Math.sin(frame * 0.15) * 5;
      const dcx = obstacle.x + obstacle.width / 2;
      const dcy = cy + obstacle.height / 2;

      // Angular Recon Drone fuselage
      const dGrad = ctx.createLinearGradient(obstacle.x, cy, obstacle.x + obstacle.width, cy + obstacle.height);
      dGrad.addColorStop(0, currentBiome.theme === "volcano" ? "#991b1b" : "#334155");
      dGrad.addColorStop(1, "#020617");
      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.moveTo(obstacle.x, dcy);
      ctx.lineTo(obstacle.x + 12, cy + 4);
      ctx.lineTo(obstacle.x + obstacle.width - 6, cy + 4);
      ctx.lineTo(obstacle.x + obstacle.width, dcy);
      ctx.lineTo(obstacle.x + obstacle.width - 8, cy + obstacle.height - 4);
      ctx.lineTo(obstacle.x + 12, cy + obstacle.height - 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Scanner optic lens
      const lensCol = currentBiome.theme === "matrix" ? "#34d399" : (currentBiome.theme === "volcano" ? "#fbbf24" : "#ef4444");
      ctx.fillStyle = lensCol;
      setGlow(lensCol, 8);
      ctx.beginPath();
      ctx.arc(obstacle.x + 12, dcy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Twin high-speed rotor blur
      ctx.strokeStyle = "rgba(226, 232, 240, 0.85)";
      ctx.lineWidth = 2;
      const rSpan = (frame % 2 === 0) ? 14 : 9;
      ctx.beginPath();
      ctx.moveTo(dcx - rSpan, cy + 1);
      ctx.lineTo(dcx + rSpan, cy + 1);
      ctx.stroke();

    } else {
      // Metallic Reinforced Ground Barrier / Monolith
      const bGrad = ctx.createLinearGradient(obstacle.x, obstacle.y, obstacle.x + obstacle.width, obstacle.y + obstacle.height);
      bGrad.addColorStop(0, "#334155");
      bGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = bGrad;
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(obstacle.x + 0.5, obstacle.y + 0.5, obstacle.width - 1, obstacle.height - 1);

      // Glowing laser warning bar
      ctx.fillStyle = "#ef4444";
      setGlow("#ef4444", 6);
      ctx.fillRect(obstacle.x + 4, obstacle.y + 6, obstacle.width - 8, 4);
      ctx.shadowBlur = 0;

      // Steel rivets
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(obstacle.x + 4, obstacle.y + obstacle.height - 8, 3, 3);
      ctx.fillRect(obstacle.x + obstacle.width - 7, obstacle.y + obstacle.height - 8, 3, 3);
    }

    ctx.restore();
  });
}

function drawCoins() {
  coinsObjects.forEach((coin) => {
    const spinScale = Math.max(0.28, Math.abs(Math.cos(frame * 0.1 + coin.x * 0.02)));
    const rx = coin.radius * spinScale;
    const ry = coin.radius;

    ctx.save();
    ctx.translate(coin.x, coin.y);

    // Metallic rim
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#d97706";
    ctx.fill();

    // Inner gold face
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(1.5, rx - 2.2), ry - 2.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fbbf24";
    ctx.fill();

    // Specular crest diamond
    if (rx > 4) {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(0, -4.5);
      ctx.lineTo(rx * 0.42, 0);
      ctx.lineTo(0, 4.5);
      ctx.lineTo(-rx * 0.42, 0);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  });
}

function drawHearts() {
  heartItems.forEach((h) => {
    ctx.save();
    ctx.translate(h.x, h.y);

    // Hexagonal Vital Core module
    ctx.fillStyle = "#dc2626";
    setGlow("#ef4444", 10);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const px = Math.cos(a) * 12;
      const py = Math.sin(a) * 12;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = "#fca5a5";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Crisp medical vital cross
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-2, -6, 4, 12);
    ctx.fillRect(-6, -2, 12, 4);

    ctx.restore();
  });
}

function drawMysteryBoxes() {
  mysteryBoxes.forEach((box) => {
    ctx.save();
    const s = box.size;
    const cx = box.x + s / 2;
    const cy = box.y + s / 2;

    // Titanium armored supply crate
    const cGrad = ctx.createLinearGradient(box.x, box.y, box.x + s, box.y + s);
    cGrad.addColorStop(0, "#4c1d95");
    cGrad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(box.x, box.y, s, s, 5) : ctx.rect(box.x, box.y, s, s);
    ctx.fill();

    ctx.strokeStyle = "#a78bfa";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Cross bracing
    ctx.fillStyle = "#6d28d9";
    ctx.fillRect(cx - 2, box.y + 2, 4, s - 4);
    ctx.fillRect(box.x + 2, cy - 2, s - 4, 4);

    // Glowing Energy Lock Core
    ctx.fillStyle = "#38bdf8";
    setGlow("#38bdf8", 8);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 5);
    ctx.lineTo(cx + 5, cy);
    ctx.lineTo(cx, cy + 5);
    ctx.lineTo(cx - 5, cy);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  });
}

function drawPowerups() {
  const colors = {
    shield: "#0ea5e9",
    magnet: "#ec4899",
    boost: "#f59e0b",
    slow: "#06b6d4",
    hoverboard: "#10b981",
    jetpack: "#f97316",
    titan: "#8b5cf6",
    freeze: "#38bdf8",
    doubleScore: "#eab308"
  };

  powerupItems.forEach((p) => {
    ctx.save();
    const s = p.size;
    const cx = p.x + s / 2;
    const cy = p.y + s / 2;
    const accent = colors[p.type] || "#38bdf8";

    // Dark tactical housing with glowing rim
    ctx.fillStyle = "#0f172a";
    setGlow(accent, 10);
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(p.x, p.y, s, s, 6) : ctx.rect(p.x, p.y, s, s);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vector glyph per tactical power-core
    ctx.strokeStyle = "#ffffff";
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (p.type === "shield") {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 7);
      ctx.lineTo(cx + 6, cy - 4);
      ctx.lineTo(cx + 5, cy + 3);
      ctx.lineTo(cx, cy + 7);
      ctx.lineTo(cx - 5, cy + 3);
      ctx.lineTo(cx - 6, cy - 4);
      ctx.closePath();
      ctx.stroke();
    } else if (p.type === "magnet") {
      ctx.beginPath();
      ctx.arc(cx, cy - 1, 5, Math.PI, 0, false);
      ctx.moveTo(cx - 5, cy - 1);
      ctx.lineTo(cx - 5, cy + 5);
      ctx.moveTo(cx + 5, cy - 1);
      ctx.lineTo(cx + 5, cy + 5);
      ctx.stroke();
    } else if (p.type === "boost") {
      ctx.beginPath();
      ctx.moveTo(cx + 2, cy - 7);
      ctx.lineTo(cx - 4, cy + 1);
      ctx.lineTo(cx, cy + 1);
      ctx.lineTo(cx - 2, cy + 7);
      ctx.lineTo(cx + 4, cy - 1);
      ctx.lineTo(cx, cy - 1);
      ctx.closePath();
      ctx.fill();
    } else if (p.type === "slow") {
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.moveTo(cx, cy - 3);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 3, cy + 2);
      ctx.stroke();
    } else if (p.type === "hoverboard") {
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy + 2);
      ctx.lineTo(cx + 7, cy + 2);
      ctx.lineTo(cx + 5, cy + 5);
      ctx.lineTo(cx - 5, cy + 5);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 3);
      ctx.lineTo(cx, cy - 6);
      ctx.lineTo(cx + 4, cy - 3);
      ctx.stroke();
    } else if (p.type === "jetpack") {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 7);
      ctx.lineTo(cx + 5, cy + 4);
      ctx.lineTo(cx, cy + 1);
      ctx.lineTo(cx - 5, cy + 4);
      ctx.closePath();
      ctx.fill();
    } else if (p.type === "freeze") {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 7); ctx.lineTo(cx, cy + 7);
      ctx.moveTo(cx - 7, cy); ctx.lineTo(cx + 7, cy);
      ctx.moveTo(cx - 5, cy - 5); ctx.lineTo(cx + 5, cy + 5);
      ctx.moveTo(cx + 5, cy - 5); ctx.lineTo(cx - 5, cy + 5);
      ctx.stroke();
    } else if (p.type === "doubleScore") {
      ctx.font = "900 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("2X", cx, cy + 1);
    } else {
      // Titan Hexagon Core
      ctx.beginPath();
      ctx.moveTo(cx, cy - 7);
      ctx.lineTo(cx + 6, cy - 3);
      ctx.lineTo(cx + 6, cy + 3);
      ctx.lineTo(cx, cy + 7);
      ctx.lineTo(cx - 6, cy + 3);
      ctx.lineTo(cx - 6, cy - 3);
      ctx.closePath();
      ctx.stroke();
    }

    ctx.restore();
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
  const modalEl = $("modal");
  if (modalEl) {
    modalEl.classList.remove("hidden");
    const box = modalEl.querySelector(".modal-box");
    if (box) box.scrollTop = 0;
  }
  AdsterraRewards.refreshBannerSlot("modalAdContainer");
  UnityBridge.notifyScreen("modal");
}

function closeModal() {
  $("modal")?.classList.add("hidden");
  AdsterraRewards.clearBannerSlot("modalAdContainer");
  if (gameOverState) {
    UnityBridge.notifyScreen("gameover");
  } else if (paused) {
    UnityBridge.notifyScreen("pause");
  } else if (!gameRunning) {
    UnityBridge.notifyScreen("home");
  } else {
    UnityBridge.notifyScreen("gameplay");
  }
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
  { id: "maxLives", name: "Vital Capacity Core", icon: "heart", cat: "survival", max: 5, costs: [0, 300, 600, 1100, 1800], adCost: 2, desc: "Start every run with up to 7 vitals for maximum endurance." },
  { id: "shield", name: "Reactive Shield Armor", icon: "shield", cat: "survival", max: 5, costs: [0, 120, 250, 500, 900], adCost: 2, desc: "Extended duration; absorbs 2 full impacts before breaking at Lv 4+." },
  { id: "autoRevive", name: "Phoenix Auto-Revive", icon: "phoenix", cat: "survival", boolean: true, cost: 0, adOnly: true, adCost: 2, desc: "Automatically resurrects with 2 vitals once per run." },
  { id: "slowReflex", name: "Chrono Reflex Matrix", icon: "clock", cat: "survival", max: 4, costs: [0, 150, 320, 650], adCost: 2, desc: "Extends Time Warp duration and expands tactical reaction window." },
  { id: "nearMissCharge", name: "Near-Miss Reflector", icon: "shield", cat: "survival", max: 3, costs: [0, 180, 420], adCost: 2, desc: "Grazing obstacles awards +50 score and recharges your shield." },

  // COINS & LOOT
  { id: "magnet", name: "Credit Magnet Array", icon: "magnet", cat: "coins", max: 5, costs: [0, 100, 200, 400, 750], adCost: 2, desc: "Increases credit pull radius up to 600px and attraction velocity." },
  { id: "multiplier", name: "Credit Multiplier", icon: "coin", cat: "coins", max: 5, costs: [0, 150, 300, 600, 1200], adCost: 2, desc: "Increases credits earned per pickup from 1x up to 5x." },
  { id: "passiveVacuum", name: "Ambient Field Vacuum", icon: "target", cat: "coins", max: 4, costs: [0, 140, 300, 650], adCost: 2, desc: "Permanent ambient magnetic field pulls credits within 200px." },
  { id: "coinFrenzy", name: "Credit Rush Protocol", icon: "bolt", cat: "coins", boolean: true, cost: 0, adOnly: true, adCost: 2, desc: "Every 40 credits collected unleashes a 5-second bonus shower." },
  { id: "luckyRadar", name: "Supply Crate Radar", icon: "mystery", cat: "coins", max: 3, costs: [0, 180, 380], adCost: 2, desc: "Increases spawn rate of Supply Crates and Vital Cores." },
  { id: "discountCard", name: "Tactical Trade Pass", icon: "diamond", cat: "coins", max: 3, costs: [0, 220, 500], adCost: 2, desc: "Permanently reduces upgrade armory costs by 15%, 25%, 35%." },

  // AGILITY & MOVEMENT
  { id: "doubleJump", name: "Dual Thruster Jump", icon: "boost", cat: "agility", boolean: true, cost: 250, adCost: 2, desc: "Perform an aerodynamic second leap mid-air to clear barriers." },
  { id: "glider", name: "Delta Wing Glider", icon: "board", cat: "agility", boolean: true, cost: 320, adCost: 2, desc: "Hold input in mid-air to deploy stealth delta-wing glide." },
  { id: "highJump", name: "Kinetic Leap Servos", icon: "rocket", cat: "agility", max: 3, costs: [0, 160, 360], adCost: 2, desc: "Increases jump altitude by up to 35% for high clearance." },
  { id: "boxSmasher", name: "Breach Slide Ram", icon: "bolt", cat: "agility", boolean: true, cost: 380, adCost: 2, desc: "Sliding directly breaches ground barriers for +50 bonus score." },
  { id: "boost", name: "Overdrive Thrusters", icon: "rocket", cat: "agility", max: 5, costs: [0, 100, 220, 450, 800], adCost: 2, desc: "Controlled turbo velocity, invulnerability, and 2x score." },
  { id: "headstart", name: "Rocket Headstart", icon: "rocket", cat: "agility", boolean: true, cost: 0, adOnly: true, adCost: 2, desc: "Launch 250m ahead into the sector with +35 starting credits." },
  { id: "comboLegend", name: "Combo Matrix Core", icon: "star", cat: "agility", max: 4, costs: [0, 180, 400, 850], adCost: 2, desc: "Increases maximum combo multiplier up to 12x with slower decay." }
];

function updateUpgradeBadge() {
  const badge = $("upgradeBadge");
  if (!badge) return;
  const discount = getDiscountMultiplier();
  let affordableCount = 0;

  for (const cfg of UPGRADES_CONFIG) {
    if (cfg.adOnly) continue;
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
    const adReq = item.adCost || 2;
    if (item.boolean) {
      const isUnlocked = !!upgrades[item.id];
      const finalCost = Math.round((item.cost || 0) * discount);
      const prog = getAdProgress(`upg:${item.id}`);
      const actionHtml = isUnlocked
        ? `<button class="upgrade-btn" disabled>UNLOCKED</button>`
        : item.adOnly
          ? `<button class="ad-action-btn" data-ad-upg-bool="${item.id}">WATCH AD (${prog}/${adReq}) +15 CR</button>`
          : `<button class="upgrade-btn" data-upg-bool="${item.id}" data-cost="${finalCost}">UNLOCK (${finalCost} CR)</button>`;
      cardsHtml += `
        <div class="upgrade-card">
          <div class="upgrade-header">
            <span class="upgrade-title">${tacIcon(item.icon || "bolt", "tac-ico-sm")} ${item.name}${item.adOnly ? '<span class="ad-only-badge">AD ONLY</span>' : ''}</span>
            <span class="upgrade-title">${isUnlocked ? tacIcon("check", "tac-ico-sm") : tacIcon("lock", "tac-ico-sm")}</span>
          </div>
          <div class="upgrade-desc">${item.desc}</div>
          <div class="upgrade-action-row">
            <span>${isUnlocked ? 'Unlocked' : (item.adOnly ? 'Watch Ads to Unlock' : 'Coins Only')}</span>
            ${actionHtml}
          </div>
        </div>
      `;
    } else {
      const curLvl = upgrades[item.id] || 1;
      const isMax = curLvl >= item.max;
      const baseCost = isMax ? 0 : item.costs[curLvl];
      const finalCost = Math.round(baseCost * discount);
      const actionHtml = isMax
        ? `<button class="upgrade-btn" disabled>MAX LEVEL</button>`
        : `<button class="upgrade-btn" data-upg-tier="${item.id}" data-cost="${finalCost}">UPGRADE (${finalCost} CR)</button>`;

      cardsHtml += `
        <div class="upgrade-card">
          <div class="upgrade-header">
            <span class="upgrade-title">${tacIcon(item.icon || "bolt", "tac-ico-sm")} ${item.name}</span>
            ${renderDots(curLvl, item.max)}
          </div>
          <div class="upgrade-desc">${item.desc}</div>
          <div class="upgrade-action-row">
            <span>Level ${curLvl}/${item.max}</span>
            ${actionHtml}
          </div>
        </div>
      `;
    }
  }

  const html = `
    <div class="shop-coins-header">
      <span>Total Credits:</span>
      <strong>${totalCoins.toLocaleString()} CR</strong>
      ${discount < 1.0 ? `<small style="color:#ffd700; margin-left:6px;">(-${Math.round((1 - discount) * 100)}% Discount)</small>` : ''}
    </div>

    <div class="shop-ad-gift-banner">
      <div>
        <strong>Sponsored Gift Drop <span class="ad-only-badge">AD ONLY</span></strong>
        <small>Watch a short ad to claim +50 CR &amp; +1 Hoverboard gift!</small>
      </div>
      <button id="shopAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>
    </div>

    <!-- CATEGORY TABS -->
    <div class="upgrade-tabs">
      <button class="tab-btn ${selectedTab === 'all' ? 'active' : ''}" data-tab="all">${tacIcon("star", "tac-ico-sm")} ALL (18)</button>
      <button class="tab-btn ${selectedTab === 'survival' ? 'active' : ''}" data-tab="survival">${tacIcon("shield", "tac-ico-sm")} SURVIVAL (5)</button>
      <button class="tab-btn ${selectedTab === 'coins' ? 'active' : ''}" data-tab="coins">${tacIcon("coin", "tac-ico-sm")} CREDITS (6)</button>
      <button class="tab-btn ${selectedTab === 'agility' ? 'active' : ''}" data-tab="agility">${tacIcon("bolt", "tac-ico-sm")} AGILITY (7)</button>
    </div>

    <div class="upgrades-list">
      ${cardsHtml}
    </div>
  `;

  openModal("Upgrades & Armory", html);

  $("shopAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Sponsored Gift Drop",
      desc: "Watch this short ad to claim +50 Credits and +1 Hoverboard!",
      claimLabel: "CLAIM +50 CR & +1 BOARD",
      rewardFn: () => {
        totalCoins += 50;
        hoverboardCount += 1;
        saveHoverboards();
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        updateUpgradeBadge();
        showAlert("Gift Claimed!", "Received +50 Credits and +1 Hoverboard!");
        showUpgrades(selectedTab);
      }
    });
  });

  // Bind category tabs
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      soundClick();
      showUpgrades(tab);
    });
  });

  // Bind tier upgrades (coin purchase + small cashback gift)
  document.querySelectorAll("[data-upg-tier]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-upg-tier");
      const cost = Number(btn.getAttribute("data-cost"));
      const cfg = UPGRADES_CONFIG.find(u => u.id === id);
      if (!cfg) return;

      const curLvl = upgrades[id] || 1;
      if (curLvl >= cfg.max) return;

      if (totalCoins < cost) {
        showAlert("Not Enough Coins", `Need ${cost} CR! Play runs or tap Sponsored Gift Drop (+50 CR) above.`);
        return;
      }

      totalCoins = totalCoins - cost + 10;
      upgrades[id] = curLvl + 1;
      delete adProgress[`upg:${id}`];
      saveAdProgress();
      saveUpgrades();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      updateUpgradeBadge();
      soundPowerup();
      showAlert("Upgrade Acquired!", `${cfg.name} upgraded! Small gift: +10 CR cashback!`);
      showUpgrades(selectedTab);
    });
  });

  // Bind boolean upgrades (coin purchase + small cashback gift)
  document.querySelectorAll("[data-upg-bool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-upg-bool");
      const cost = Number(btn.getAttribute("data-cost"));
      const cfg = UPGRADES_CONFIG.find(u => u.id === id);
      if (!cfg || cfg.adOnly || upgrades[id]) return;

      if (totalCoins < cost) {
        showAlert("Not Enough Coins", `Need ${cost} CR! Play runs or tap Sponsored Gift Drop (+50 CR) above.`);
        return;
      }

      totalCoins = totalCoins - cost + 10;
      upgrades[id] = true;
      delete adProgress[`upg:${id}`];
      saveAdProgress();
      saveUpgrades();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      updateUpgradeBadge();
      soundPowerup();
      showAlert("Upgrade Unlocked!", `${cfg.name} unlocked! Small gift: +10 CR cashback!`);
      showUpgrades(selectedTab);
    });
  });

  // Bind Ad tier upgrades (+15 CR gift per ad)
  document.querySelectorAll("[data-ad-upg-tier]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-ad-upg-tier");
      const cfg = UPGRADES_CONFIG.find(u => u.id === id);
      if (!cfg) return;
      const curLvl = upgrades[id] || 1;
      if (curLvl >= cfg.max) return;
      const adReq = cfg.adCost || 2;
      soundClick();
      AdsterraRewards.open({
        title: `Upgrade ${cfg.name}`,
        desc: `Watch this short ad to gain +15 CR gift and advance ${cfg.name} (${getAdProgress(`upg:${id}`) + 1}/${adReq}).`,
        claimLabel: "CLAIM PROGRESS +15 CR",
        rewardFn: () => {
          const nextProg = getAdProgress(`upg:${id}`) + 1;
          totalCoins += 15;
          if (nextProg >= adReq) {
            upgrades[id] = Math.min(cfg.max, (upgrades[id] || 1) + 1);
            delete adProgress[`upg:${id}`];
            saveUpgrades();
            showAlert("Upgrade Complete!", `${cfg.name} upgraded +1 level & +15 CR gift received!`);
          } else {
            adProgress[`upg:${id}`] = nextProg;
            showAlert("Gift & Progress!", `+15 CR gift received! (${nextProg}/${adReq} ads watched)`);
          }
          saveAdProgress();
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          updateUpgradeBadge();
          showUpgrades(selectedTab);
        }
      });
    });
  });

  // Bind Ad boolean unlocks (+15 CR gift per ad)
  document.querySelectorAll("[data-ad-upg-bool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-ad-upg-bool");
      const cfg = UPGRADES_CONFIG.find(u => u.id === id);
      if (!cfg || upgrades[id]) return;
      const adReq = cfg.adCost || 2;
      soundClick();
      AdsterraRewards.open({
        title: `Unlock ${cfg.name}`,
        desc: `Watch this short ad to claim +15 CR gift and progress toward unlocking ${cfg.name} (${getAdProgress(`upg:${id}`) + 1}/${adReq}).`,
        claimLabel: "CLAIM PROGRESS +15 CR",
        rewardFn: () => {
          const nextProg = getAdProgress(`upg:${id}`) + 1;
          totalCoins += 15;
          if (nextProg >= adReq) {
            upgrades[id] = true;
            delete adProgress[`upg:${id}`];
            saveUpgrades();
            showAlert("Unlocked via Ad!", `${cfg.name} is now unlocked! +15 CR gift received!`);
          } else {
            adProgress[`upg:${id}`] = nextProg;
            showAlert("Gift & Progress!", `+15 CR gift received! (${nextProg}/${adReq} ads watched)`);
          }
          saveAdProgress();
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          updateUpgradeBadge();
          showUpgrades(selectedTab);
        }
      });
    });
  });
}

/* =========================================================
   CHARACTERS & TRAILS WARDROBE
========================================================= */
let characterTab = "chars"; // "chars" or "trails"

function showCharacters() {
  let tabsHtml = `
    <div class="shop-tabs">
      <button class="tab-btn ${characterTab === 'chars' ? 'active' : ''}" id="tabChars">${tacIcon("runner", "tac-ico-sm")} RUNNERS</button>
      <button class="tab-btn ${characterTab === 'trails' ? 'active' : ''}" id="tabTrails">${tacIcon("bolt", "tac-ico-sm")} TRAILS</button>
    </div>
    <div class="shop-coins-header">
      <span>Total Credits:</span>
      <strong>${totalCoins.toLocaleString()} CR</strong>
    </div>
    ${characterTab === "chars" ? `
    <div class="shop-ad-gift-banner">
      <div>
        <strong>Runner Credit Drop <span class="ad-only-badge">AD ONLY</span></strong>
        <small>Watch a short ad for +50 CR toward any runner!</small>
      </div>
      <button id="charAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>
    </div>` : `
    <div class="shop-ad-gift-banner">
      <div>
        <strong>Trail Bonus Drop <span class="ad-only-badge">AD GIFT</span></strong>
        <small>Watch a short ad for +40 CR while customizing trails!</small>
      </div>
      <button id="trailAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>
    </div>`}
  `;

  if (characterTab === "chars") {
    tabsHtml += `<div class="characters-grid">`;
    for (const key in CHARACTERS) {
      const char = CHARACTERS[key];
      const isUnlocked = unlockedChars.includes(char.id);
      const isSelected = currentChar === char.id;
      const adReq = char.adCost || 2;
      const prog = getAdProgress(`char:${char.id}`);

      let buttonsHtml = "";
      if (isSelected) {
        buttonsHtml = '<button class="char-btn active-btn">ACTIVE</button>';
      } else if (isUnlocked) {
        buttonsHtml = `<button class="char-btn equip-btn" data-char="${char.id}">EQUIP</button>`;
      } else if (char.adOnly) {
        buttonsHtml = `<button class="char-btn ad-unlock-btn" data-ad-unlock-char="${char.id}">WATCH AD (${prog}/${adReq}) +20 CR</button>`;
      } else {
        buttonsHtml = `<button class="char-btn unlock-btn" data-unlock="${char.id}">UNLOCK (${char.cost} CR)</button>`;
      }

      tabsHtml += `
        <div class="char-card ${isSelected ? 'selected' : ''}">
          <div class="char-avatar-box">${tacIcon(char.icon, "tac-ico-lg")}</div>
          <div class="char-info" style="min-width:0;">
            <div class="char-name">${char.name}${char.adOnly ? '<span class="ad-only-badge">AD ONLY</span>' : ''}</div>
            <div class="char-perk">${char.perk}</div>
          </div>
          ${buttonsHtml}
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

  openModal("Exo-Units & Trails", tabsHtml);

  $("charAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Runner Credit Drop",
      desc: "Watch this short ad to claim +50 Credits for your runner fund!",
      claimLabel: "CLAIM +50 CR",
      rewardFn: () => {
        totalCoins += 50;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Gift Claimed!", "Received +50 Credits!");
        showCharacters();
      }
    });
  });

  $("trailAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Trail Bonus Drop",
      desc: "Watch this quick 12s ad to claim +40 Credits!",
      claimLabel: "CLAIM +40 CR",
      waitSeconds: 12,
      rewardFn: () => {
        totalCoins += 40;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Gift Claimed!", "Received +40 Credits!");
        showCharacters();
      }
    });
  });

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
      if (!char || char.adOnly) return;
      if (totalCoins < char.cost) {
        showAlert("Not Enough Coins", `Need ${char.cost} CR! Play runs or tap Runner Credit Drop (+50 CR) above.`);
        return;
      }
      totalCoins = totalCoins - char.cost + 10;
      unlockedChars.push(id);
      currentChar = id;
      delete adProgress[`char:${id}`];
      saveAdProgress();
      saveCharacters();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showAlert("Runner Unlocked!", `${char.name} equipped! Small gift: +10 CR cashback!`);
      showCharacters();
    });
  });

  document.querySelectorAll("[data-ad-unlock-char]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-ad-unlock-char");
      const char = CHARACTERS[id];
      if (!char || unlockedChars.includes(id)) return;
      const adReq = char.adCost || 2;
      const giftAmt = char.adOnly ? 20 : 15;
      soundClick();
      AdsterraRewards.open({
        title: `Unlock ${char.name}`,
        desc: `Watch this short ad to claim +${giftAmt} CR gift and progress toward unlocking ${char.name} (${getAdProgress(`char:${id}`) + 1}/${adReq}).`,
        claimLabel: `CLAIM +${giftAmt} CR & PROGRESS`,
        rewardFn: () => {
          const nextProg = getAdProgress(`char:${id}`) + 1;
          totalCoins += giftAmt;
          if (nextProg >= adReq) {
            unlockedChars.push(id);
            currentChar = id;
            delete adProgress[`char:${id}`];
            saveCharacters();
            showAlert("Runner Unlocked!", `${char.name} unlocked via Ads & +${giftAmt} CR gift claimed!`);
          } else {
            adProgress[`char:${id}`] = nextProg;
            showAlert("Gift & Progress!", `+${giftAmt} CR gift received! (${nextProg}/${adReq} ads watched)`);
          }
          saveAdProgress();
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          showCharacters();
        }
      });
    });
  });
}

/* =========================================================
   COMPANION DRONES & TACTICAL UNITS
========================================================= */
function showPets() {
  let html = `
    <div class="shop-coins-header">
      <span>Total Credits:</span>
      <strong>${totalCoins.toLocaleString()} CR</strong>
    </div>
    <div class="shop-ad-gift-banner">
      <div>
        <strong>Drone Credit Drop <span class="ad-only-badge">AD ONLY</span></strong>
        <small>Watch a short ad for +50 CR toward any tactical drone!</small>
      </div>
      <button id="petAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>
    </div>
    <div class="pets-grid">
  `;

  for (const key in PETS) {
    const pet = PETS[key];
    const isUnlocked = unlockedPets.includes(pet.id);
    const isSelected = currentPet === pet.id;
    const adReq = pet.adCost || 2;
    const prog = getAdProgress(`pet:${pet.id}`);

    let buttonsHtml = "";
    if (isSelected) {
      buttonsHtml = '<button class="char-btn active-btn">ACTIVE</button>';
    } else if (isUnlocked) {
      buttonsHtml = `<button class="char-btn equip-btn" data-pet="${pet.id}">EQUIP</button>`;
    } else if (pet.adOnly) {
      buttonsHtml = `<button class="char-btn ad-unlock-btn" data-ad-unlock-pet="${pet.id}">WATCH AD (${prog}/${adReq}) +20 CR</button>`;
    } else {
      buttonsHtml = `<button class="char-btn unlock-btn" data-unlock-pet="${pet.id}">UNLOCK (${pet.cost} CR)</button>`;
    }

    html += `
      <div class="pet-card ${isSelected ? 'selected' : ''}">
        <div class="pet-avatar-box">${tacIcon(pet.icon, "tac-ico-lg")}</div>
        <div class="pet-info" style="min-width:0;">
          <div class="pet-name">${pet.name}${pet.adOnly ? '<span class="ad-only-badge">AD ONLY</span>' : ''}</div>
          <div class="pet-perk">${pet.perk}</div>
        </div>
        ${buttonsHtml}
      </div>
    `;
  }
  html += `</div>`;

  openModal("Companion Drones & Units", html);

  $("petAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Drone Credit Drop",
      desc: "Watch this short ad to claim +50 Credits for your drone fund!",
      claimLabel: "CLAIM +50 CR",
      rewardFn: () => {
        totalCoins += 50;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Gift Claimed!", "Received +50 Credits!");
        showPets();
      }
    });
  });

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
      if (!pet || pet.adOnly) return;
      if (totalCoins < pet.cost) {
        showAlert("Not Enough Coins", `Need ${pet.cost} CR! Play runs or tap Drone Credit Drop (+50 CR) above.`);
        return;
      }
      totalCoins = totalCoins - pet.cost + 10;
      unlockedPets.push(id);
      currentPet = id;
      delete adProgress[`pet:${id}`];
      saveAdProgress();
      savePets();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      soundPowerup();
      showAlert("Drone Unlocked!", `${pet.name} deployed! Small gift: +10 CR cashback!`);
      showPets();
    });
  });

  document.querySelectorAll("[data-ad-unlock-pet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-ad-unlock-pet");
      const pet = PETS[id];
      if (!pet || unlockedPets.includes(id)) return;
      const adReq = pet.adCost || 2;
      const giftAmt = pet.adOnly ? 20 : 15;
      soundClick();
      AdsterraRewards.open({
        title: `Unlock ${pet.name}`,
        desc: `Watch this short ad to claim +${giftAmt} CR gift and progress toward ${pet.name} (${getAdProgress(`pet:${id}`) + 1}/${adReq}).`,
        claimLabel: `CLAIM +${giftAmt} CR & PROGRESS`,
        rewardFn: () => {
          const nextProg = getAdProgress(`pet:${id}`) + 1;
          totalCoins += giftAmt;
          if (nextProg >= adReq) {
            unlockedPets.push(id);
            currentPet = id;
            delete adProgress[`pet:${id}`];
            savePets();
            showAlert("Drone Unlocked!", `${pet.name} unlocked via Ads & +${giftAmt} CR gift claimed!`);
          } else {
            adProgress[`pet:${id}`] = nextProg;
            showAlert("Gift & Progress!", `+${giftAmt} CR gift received! (${nextProg}/${adReq} ads watched)`);
          }
          saveAdProgress();
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          showPets();
        }
      });
    });
  });
}

/* =========================================================
   TACTICAL SPIN WHEEL
========================================================= */
const WHEEL_PRIZES = [
  { text: "100 CR", type: "coins", val: 100, color: "#3b82f6" },
  { text: "Hoverboard", type: "board", val: 1, color: "#10b981" },
  { text: "250 CR", type: "coins", val: 250, color: "#f59e0b" },
  { text: "Supply Crate", type: "mystery", val: 1, color: "#8b5cf6" },
  { text: "500 CR", type: "coins", val: 500, color: "#ec4899" },
  { text: "Max Shield", type: "shield", val: 1, color: "#06b6d4" },
  { text: "1,000 JACKPOT", type: "coins", val: 1000, color: "#eab308" },
  { text: "150 Bonus", type: "coins", val: 150, color: "#6366f1" }
];

let isWheelSpinning = false;
let wheelRotation = 0;

function startWheelSpin(onFinished) {
  if (isWheelSpinning) return;
  isWheelSpinning = true;
  if ($("spinActionBtn")) $("spinActionBtn").disabled = true;
  if ($("adSpinActionBtn")) $("adSpinActionBtn").disabled = true;
  if ($("wheelResultBox")) $("wheelResultBox").innerHTML = "";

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
      if (typeof onFinished === "function") onFinished();
    }
  }

  requestAnimationFrame(animWheel);
}

function formatSpinCooldown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${Math.max(1, m)}m`;
}

function getSpinCycleState() {
  const now = Date.now();
  if (lastSpinTime === 0 || now - lastSpinTime > SPIN_COOLDOWN_MS) {
    if (spinCycleCount !== 0) {
      spinCycleCount = 0;
      localStorage.setItem("asbilySpinCycleCount", "0");
    }
  }
  const remainingMs = lastSpinTime > 0 ? Math.max(0, SPIN_COOLDOWN_MS - (now - lastSpinTime)) : 0;
  const count = Math.max(0, Number(spinCycleCount) || 0);
  return {
    count,
    isFree: count === 0,
    canUseCoins: count === 1 || count === 2,
    adsOnly: count >= 3,
    remainingMs
  };
}

function advanceSpinCycle(wasFreeSpin = false) {
  if (wasFreeSpin || lastSpinTime === 0 || Date.now() - lastSpinTime > SPIN_COOLDOWN_MS) {
    lastSpinTime = Date.now();
    localStorage.setItem("asbilyLastSpinTime", String(lastSpinTime));
    spinCycleCount = 1;
  } else {
    spinCycleCount = Math.max(1, Number(spinCycleCount) || 0) + 1;
  }
  localStorage.setItem("asbilySpinCycleCount", String(spinCycleCount));
  updateSpinBadge();
}

function showLuckySpin() {
  const state = getSpinCycleState();
  const buildHintText = (s) => {
    if (s.isFree) {
      return "1st Spin is FREE! After this, Spins 2 & 3 offer 50 CR or Watch Ad.";
    }
    if (s.count === 1) {
      return `Spin #2: Use 50 CR or watch a 12s ad for a bonus spin + 20 CR! (Free reset in ${formatSpinCooldown(s.remainingMs)})`;
    }
    if (s.count === 2) {
      return `Spin #3: Use 50 CR or watch a 12s ad! From Spin #4 it is Ads Only until Free reset (${formatSpinCooldown(s.remainingMs)}).`;
    }
    return `Spin #${s.count + 1} (Ads Only): Watch an ad to spin + 20 CR! Free Spin resets in ${formatSpinCooldown(s.remainingMs)}.`;
  };

  const html = `
    <div class="wheel-container">
      <div class="wheel-canvas-box">
        <div class="wheel-pointer"></div>
        <canvas id="wheelCanvas" width="260" height="260" style="max-width: 100%; height: auto; aspect-ratio: 1 / 1;"></canvas>
      </div>

      <div class="wheel-action-box">
        <button id="spinActionBtn" class="spin-btn-action ${state.adsOnly ? 'hidden' : ''}" ${isWheelSpinning ? 'disabled' : ''}>
          ${state.isFree ? 'FREE SPIN' : 'SPIN (50 CR)'}
        </button>
        <button id="adSpinActionBtn" class="ad-spin-btn ${state.isFree ? 'hidden' : ''}" ${isWheelSpinning ? 'disabled' : ''}>
          ${state.adsOnly ? 'WATCH AD FOR SPIN (+20 CR)' : 'WATCH AD FOR GIFT SPIN (+20 CR)'}
        </button>
        <small id="spinHintText" style="color: #334155; font-size: 12px; font-weight: 600;">
          ${buildHintText(state)}
        </small>
        <div id="wheelResultBox"></div>
      </div>
    </div>
  `;

  openModal("Lucky Spin Wheel", html);

  renderWheel(wheelRotation);

  const syncSpinControls = () => {
    const s = getSpinCycleState();
    const spinBtn = $("spinActionBtn");
    const adBtn = $("adSpinActionBtn");
    const hint = $("spinHintText");
    if (spinBtn) {
      spinBtn.disabled = isWheelSpinning;
      spinBtn.classList.toggle("hidden", s.adsOnly);
      spinBtn.textContent = s.isFree ? "FREE SPIN" : "SPIN (50 CR)";
    }
    if (adBtn) {
      adBtn.disabled = isWheelSpinning;
      adBtn.classList.toggle("hidden", s.isFree);
      adBtn.textContent = s.adsOnly ? "WATCH AD FOR SPIN (+20 CR)" : "WATCH AD FOR GIFT SPIN (+20 CR)";
    }
    if (hint) {
      hint.textContent = buildHintText(s);
    }
  };

  $("spinActionBtn")?.addEventListener("click", () => {
    if (isWheelSpinning) return;
    const s = getSpinCycleState();
    if (s.adsOnly) {
      syncSpinControls();
      return;
    }
    if (!s.isFree && totalCoins < 50) {
      showAlert("Not Enough Coins", "Need 50 CR or tap 'WATCH AD FOR GIFT SPIN' below!");
      return;
    }

    if (!s.isFree) {
      totalCoins -= 50;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      advanceSpinCycle(false);
    } else {
      advanceSpinCycle(true);
    }

    startWheelSpin(syncSpinControls);
    syncSpinControls();
  });

  $("adSpinActionBtn")?.addEventListener("click", () => {
    if (isWheelSpinning) return;
    const s = getSpinCycleState();
    soundClick();
    AdsterraRewards.open({
      title: s.adsOnly ? "Lucky Spin Ad Unlock" : "Lucky Spin Gift Ad",
      desc: s.canUseCoins
        ? "Watch this quick 12s ad to unlock a free Lucky Spin + a +20 CR gift!"
        : "Watch this sponsored ad to keep spinning + claim a +20 CR bonus!",
      claimLabel: "SPIN WHEEL +20 CR GIFT",
      waitSeconds: s.canUseCoins ? 12 : undefined,
      rewardFn: () => {
        totalCoins += 20;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        advanceSpinCycle(false);
        startWheelSpin(syncSpinControls);
        syncSpinControls();
      }
    });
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
  wctx.beginPath();
  wctx.moveTo(0, -8);
  wctx.lineTo(2.5, -2.5);
  wctx.lineTo(8, 0);
  wctx.lineTo(2.5, 2.5);
  wctx.lineTo(0, 8);
  wctx.lineTo(-2.5, 2.5);
  wctx.lineTo(-8, 0);
  wctx.lineTo(-2.5, -2.5);
  wctx.closePath();
  wctx.fill();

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
        Awarded: <strong>${prize.text}</strong>
      </div>
    `;
  }
}

function updateSpinBadge() {
  const isFree = getSpinCycleState().isFree;
  const badge = $("spinBadge");
  if (badge) {
    badge.classList.toggle("hidden", !isFree);
  }
}

/* =========================================================
   JUKEBOX SOUNDTRACK SELECTOR
========================================================= */
function showJukebox() {
  let html = `
    <p style="font-size: 13px; color: #334155; font-weight: 500; margin-bottom: 12px;">
      Select your synthesized soundtrack for deployment runs:
    </p>
    <div class="jukebox-list">
  `;

  JUKEBOX_TRACKS.forEach((track) => {
    const isActive = activeMusicTrack === track.id;
    html += `
      <div class="track-card ${isActive ? 'active-track' : ''}" data-track="${track.id}">
        <div class="track-icon">${tacIcon(track.icon, "tac-ico")}</div>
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

  html += `</div>
    <div class="shop-ad-gift-banner" style="margin-top:14px; margin-bottom:0;">
      <div>
        <strong>Radio Sponsor Drop <span class="ad-only-badge">AD GIFT</span></strong>
        <small>Watch a short ad to claim +35 Credits while listening!</small>
      </div>
      <button id="jukeboxAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>
    </div>`;

  openModal("In-Game Jukebox", html);

  $("jukeboxAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Radio Sponsor Drop",
      desc: "Watch this quick 12s ad to claim +35 Credits!",
      claimLabel: "CLAIM +35 CR",
      waitSeconds: 12,
      rewardFn: () => {
        totalCoins += 35;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Gift Claimed!", "Received +35 Credits from Radio Sponsor!");
        showJukebox();
      }
    });
  });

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
   7-DAY DAILY LOGIN REWARDS MODAL
========================================================= */
function showDailyRewards() {
  const todayKey = getTodayDateKey();
  const isClaimedToday = (lastDailyClaimDate === todayKey);
  const isAdGiftClaimedToday = (lastDailyAdDate === todayKey);

  let grid = '<div class="daily-calendar-grid">';
  DAILY_REWARDS.forEach((rew) => {
    const isPast = rew.day < dailyLoginDay || (rew.day === dailyLoginDay && isClaimedToday);
    const isCurrent = (rew.day === dailyLoginDay && !isClaimedToday);
    const isLocked = rew.day > dailyLoginDay;
    const isJackpot = rew.day === 7;

    grid += '<div class="daily-day-card ' + (isPast ? 'claimed' : '') + ' ' + (isCurrent ? 'today' : '') + ' ' + (isLocked ? 'locked' : '') + ' ' + (isJackpot ? 'jackpot-day' : '') + '">' +
      '<span class="daily-day-num">DAY ' + rew.day + '</span>' +
      '<div class="daily-reward-icon">' + tacIcon(rew.icon, "tac-ico-lg") + '</div>' +
      '<span class="daily-reward-val">' + rew.text + '</span>' +
    '</div>';
  });
  grid += '</div>';

  const btnHtml = isClaimedToday
    ? '<button class="daily-claim-btn" disabled>COME BACK TOMORROW FOR DAY ' + ((dailyLoginDay % 7) + 1) + '</button>'
    : '<button id="dailyClaimNowBtn" class="daily-claim-btn">CLAIM DAY ' + dailyLoginDay + ' REWARD</button>';

  const adGiftBtnHtml = isAdGiftClaimedToday
    ? '<button class="ad-spin-btn" style="margin:8px auto 0;display:block;" disabled>DAILY AD GIFT CLAIMED ✓</button>'
    : '<button id="dailyAdGiftBtn" class="ad-spin-btn" style="margin:8px auto 0;display:block;">WATCH AD FOR EXTRA GIFT (+30 CR &amp; +1 BOARD)</button>';

  openModal("7-Day Login Rewards",
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-6px;">' +
      'Log in every day to claim free coins, hoverboards, super boosters, and the Day 7 1,000 Coin JACKPOT!' +
    '</p>' +
    grid + btnHtml + adGiftBtnHtml
  );

  $("dailyAdGiftBtn")?.addEventListener("click", () => {
    if (isAdGiftClaimedToday) return;
    soundClick();
    AdsterraRewards.open({
      title: "Daily Bonus Ad Gift",
      desc: "Watch this short ad to claim your daily extra gift (+30 Credits & +1 Hoverboard)!",
      claimLabel: "CLAIM +30 CR & +1 BOARD",
      rewardFn: () => {
        lastDailyAdDate = todayKey;
        localStorage.setItem("asbilyLastDailyAdDate", lastDailyAdDate);
        totalCoins += 30;
        hoverboardCount += 1;
        saveHoverboards();
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Daily Gift Claimed!", "Received +30 Credits and +1 Hoverboard!");
        showDailyRewards();
      }
    });
  });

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
   MISSIONS & 3 DAILY QUESTS MODAL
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
      addFloatingText("QUEST COMPLETE", player.x, player.y - 35, "#ffd700");
    }
  }
  if (updated) saveDailyQuests();
}

function showMissions() {
  initDailyQuests();

  let html = '<div class="shop-ad-gift-banner">' +
    '<div>' +
      '<strong>Sponsored Mission Supply <span class="ad-only-badge">AD GIFT</span></strong>' +
      '<small>Watch a short ad for +40 CR &amp; +150 Player XP boost!</small>' +
    '</div>' +
    '<button id="missionAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
  '</div>' +
  '<div class="missions-tabs">' +
    '<button class="tab-btn ' + (missionsTab === "daily" ? "active" : "") + '" id="tabDailyMissions">' + tacIcon("target", "tac-ico-sm") + ' 3 DAILY QUESTS</button>' +
    '<button class="tab-btn ' + (missionsTab === "lifetime" ? "active" : "") + '" id="tabLifetimeMissions">' + tacIcon("star", "tac-ico-sm") + ' LIFETIME MISSIONS</button>' +
  '</div>';

  if (missionsTab === "daily") {
    html += '<div style="font-size:12px; color:#334155; font-weight:600; margin-bottom:10px;">Three fresh challenges generated daily. Complete them for credits and trophies!</div>';
    dailyQuests.forEach((q) => {
      const isDone = q.progress >= q.target;
      const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
      html += '<div class="quest-item">' +
        '<div class="quest-header">' +
          '<span>' + q.title + '</span>' +
          '<span style="color:#b45309; font-weight:900;">+' + q.reward + ' CR</span>' +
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
            ? '<div class="quest-claim-group"><button class="claim-btn" data-claim-quest="' + q.id + '">CLAIM +' + q.reward + '</button><button class="claim-ad-btn" data-ad-claim-quest="' + q.id + '">2X (AD)</button></div>'
            : '<span style="color:#334155; font-weight:800; font-size:11px; background:#f1f5f9; padding:2px 7px; border-radius:6px; border:1px solid #cbd5e1;">IN PROGRESS</span>'
          ) +
        '</div>' +
      '</div>';
    });
  } else {
    MISSIONS_LIST.forEach((m, idx) => {
      const isDone = idx < missionIndex;
      const isCurrent = idx === (missionIndex % MISSIONS_LIST.length);
      const statusIcon = isDone ? tacIcon("check", "tac-ico-sm") : (isCurrent ? tacIcon("target", "tac-ico-sm") : tacIcon("lock", "tac-ico-sm"));
      html += '<div class="modal-row" style="' + (isCurrent ? 'border: 2px solid #111111;' : '') + '">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<strong style="display:inline-flex;align-items:center;gap:6px;">' + statusIcon + ' ' + m.desc + '</strong>' +
          '<span style="font-size:12px; font-weight:800; color:#d97706;">+' + m.reward + ' CR</span>' +
        '</div>' +
        '<small>' + (isDone ? "Completed" : isCurrent ? "Active Mission" : "Upcoming") + '</small>' +
      '</div>';
    });
  }

  openModal("Missions & Quests", html);

  $("missionAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Sponsored Mission Supply",
      desc: "Watch this short ad to claim +40 Credits & +150 Player XP!",
      claimLabel: "CLAIM +40 CR & +150 XP",
      rewardFn: () => {
        totalCoins += 40;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        addPlayerXp(150);
        updateMenuStats();
        showAlert("Supply Claimed!", "Received +40 Credits and +150 Player XP!");
        showMissions();
      }
    });
  });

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

  document.querySelectorAll("[data-ad-claim-quest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.getAttribute("data-ad-claim-quest");
      const quest = dailyQuests.find(q => q.id === qId);
      if (!quest || quest.claimed) return;
      soundClick();
      AdsterraRewards.open({
        title: "2X Daily Quest Bonus",
        desc: `Watch this short ad to claim DOUBLE reward (+${quest.reward * 2} Credits)!`,
        claimLabel: `CLAIM +${quest.reward * 2} CR`,
        rewardFn: () => {
          if (quest.claimed) return;
          quest.claimed = true;
          totalCoins += quest.reward * 2;
          saveDailyQuests();
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          showAlert("2X Quest Reward!", `Claimed +${quest.reward * 2} Credits!`);
          showMissions();
        }
      });
    });
  });
}

/* =========================================================
   ACHIEVEMENTS & TROPHY BADGES (BRONZE, SILVER, GOLD, DIAMOND)
========================================================= */
const ACHIEVEMENTS_DATA = [
  { id: "air_master", title: "Air Master", desc: "Perform 50 Double/Triple Jumps in air", medal: "silver", badge: "SILVER", reward: 300, req: () => runJumpsCount >= 50 },
  { id: "coin_king", title: "Credit Magnate", desc: "Accumulate 5,000 total credits", medal: "gold", badge: "GOLD", reward: 600, req: () => totalCoins >= 5000 },
  { id: "invincible", title: "Invincible Runner", desc: "Run 1,200m+ without taking any damage", medal: "diamond", badge: "DIAMOND", reward: 800, req: () => cleanRunDistance >= 1200 || bestDistance >= 1200 },
  { id: "chaser_slayer", title: "Mech Slayer", desc: "Successfully outrun the Heavy Cyber Mech Chaser", medal: "gold", badge: "GOLD", reward: 400, req: () => outrunBossCount >= 1 },
  { id: "world_traveler", title: "Sector Explorer", desc: "Reach Stage 3 (Desert Ruins) or beyond", medal: "silver", badge: "SILVER", reward: 350, req: () => bestDistance >= 1200 },
  { id: "pet_whisperer", title: "Tactical Operator", desc: "Equip a Drone or Wyvern companion unit", medal: "bronze", badge: "BRONZE", reward: 200, req: () => currentPet !== "none" },
  { id: "first_run", title: "First Deployment", desc: "Complete your first run", medal: "bronze", badge: "BRONZE", reward: 100, req: () => gamesPlayed >= 1 }
];

function showAchievements() {
  let rows = '<div class="shop-ad-gift-banner">' +
    '<div>' +
      '<strong>Sponsored Trophy Bonus <span class="ad-only-badge">AD GIFT</span></strong>' +
      '<small>Watch a short ad for +50 Bonus Credits!</small>' +
    '</div>' +
    '<button id="achAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
  '</div>';
  ACHIEVEMENTS_DATA.forEach((ach) => {
    const isClaimed = claimedAchievements.includes(ach.id);
    const isCompleted = ach.req();

    rows += '<div class="modal-row">' +
      '<div style="display:flex; justify-content:space-between; align-items:center;">' +
        '<div style="display:flex; align-items:center; gap:6px;">' +
          '<span class="medal-badge medal-' + ach.medal + '">' + ach.badge + '</span>' +
          '<strong>' + ach.title + '</strong>' +
        '</div>' +
        '<span style="font-size:12px; font-weight:800; color:#d97706;">+' + ach.reward + ' CR</span>' +
      '</div>' +
      '<small style="margin-top:4px; display:block;">' + ach.desc + '</small>' +
      '<div style="margin-top:6px;">' +
        (isClaimed
          ? '<button class="claim-btn claimed" disabled>CLAIMED</button>'
          : isCompleted
          ? '<button class="claim-btn" data-claim="' + ach.id + '">CLAIM +' + ach.reward + ' CR</button>'
          : '<button class="claim-btn claimed" disabled>LOCKED</button>'
        ) +
      '</div>' +
    '</div>';
  });

  openModal("Achievements & Trophies", rows);

  $("achAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Sponsored Trophy Bonus",
      desc: "Watch this quick 12s ad to claim +50 Bonus Credits!",
      claimLabel: "CLAIM +50 CR",
      waitSeconds: 12,
      rewardFn: () => {
        totalCoins += 50;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Trophy Bonus!", "Received +50 Bonus Credits!");
        showAchievements();
      }
    });
  });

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
   STATISTICS
========================================================= */
function showStatistics() {
  openModal(
    "Telemetry & Statistics",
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
   WORLD MAP MODAL (10 WORLDS PROGRESSION)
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
        '<span style="display:inline-flex;align-items:center;gap:4px;">' + (isUnlocked ? tacIcon("check", "tac-ico-sm") : tacIcon("lock", "tac-ico-sm") + ' ' + (b.level - 1) * 450 + "m") + '</span>' +
      '</div>' +
      '<div class="world-node-sub">' + b.subtitle + '</div>' +
      '<div class="world-node-perk">Threat: ' + b.creature + '</div>' +
      (!isUnlocked ? '<button type="button" class="world-trial-btn" data-trial-biome="' + b.level + '">TRIAL DEPLOY (WATCH AD)</button>' : '') +
    '</div>';
  });
  grid += '</div>';

  openModal("World Map & Sectors",
    '<div class="shop-ad-gift-banner">' +
      '<div>' +
        '<strong>Sector Recon Supply <span class="ad-only-badge">AD GIFT</span></strong>' +
        '<small>Watch a short ad for +40 CR &amp; +1 Hoverboard!</small>' +
      '</div>' +
      '<button id="worldAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
    '</div>' +
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-2px;">Explore 10 unique cyber sectors. Watch an ad to trial-deploy locked zones immediately!</p>' +
    grid +
    '<div style="margin-top:14px;"><button class="daily-claim-btn" id="startSelectedWorldBtn">DEPLOY STAGE ' + selectedStartBiome + '</button></div>'
  );

  $("worldAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Sector Recon Supply",
      desc: "Watch this short ad to claim +40 Credits & +1 Hoverboard!",
      claimLabel: "CLAIM +40 CR & +1 BOARD",
      rewardFn: () => {
        totalCoins += 40;
        hoverboardCount += 1;
        saveHoverboards();
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Recon Supply Claimed!", "Received +40 Credits and +1 Hoverboard!");
        showWorldMap();
      }
    });
  });

  document.querySelectorAll("[data-trial-biome]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const lvl = Number(btn.getAttribute("data-trial-biome"));
      const biome = getBiome(lvl);
      soundClick();
      AdsterraRewards.open({
        title: `Trial Deploy: ${biome.name}`,
        desc: `Watch this short ad for a 1-run trial deployment straight into Stage ${lvl} (${biome.name}) +15 CR!`,
        claimLabel: `DEPLOY STAGE ${lvl} +15 CR`,
        rewardFn: () => {
          totalCoins += 15;
          localStorage.setItem("asbilyTotalCoins", totalCoins);
          updateMenuStats();
          const prevSelected = selectedStartBiome;
          selectedStartBiome = lvl;
          closeModal();
          startGame();
          selectedStartBiome = prevSelected;
        }
      });
    });
  });

  document.querySelectorAll("[data-biome-lvl]").forEach((node) => {
    node.addEventListener("click", () => {
      const lvl = Number(node.getAttribute("data-biome-lvl"));
      const isUnlocked = bestDistance >= (lvl - 1) * 450 || lvl === 1;
      if (!isUnlocked) {
        showAlert("Locked Sector", "Reach " + (lvl - 1) * 450 + "m to unlock permanently, or tap 'TRIAL DEPLOY (WATCH AD)'!");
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
   SEASON 1 PASS: CYBER ODYSSEY
========================================================= */
function showSeasonPass() {
  let tiersHtml = '<div class="season-tier-grid">';
  for (let tier = 1; tier <= 20; tier++) {
    const isUnlocked = seasonLevel >= tier;
    const rewardCoins = tier * 100;
    const rewardItem = tier % 5 === 0 ? "2 Hoverboards" : (tier === 20 ? "Plasma Trail" : "+" + rewardCoins + " CR");
    const rewardIco = tier === 20 ? tacIcon("diamond", "tac-ico-sm") : (tier % 5 === 0 ? tacIcon("board", "tac-ico-sm") : tacIcon("coin", "tac-ico-sm"));
    tiersHtml += '<div class="season-tier-row ' + (isUnlocked ? "unlocked" : "") + '">' +
      '<span class="tier-num">TIER ' + tier + '</span>' +
      '<div class="tier-reward-box">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;">' + rewardIco + ' ' + rewardItem + '</span>' +
      '</div>' +
      '<div>' + (isUnlocked ? '<span style="color:#15803d;font-weight:900;font-size:11px;background:#f0fdf4;padding:2px 6px;border-radius:6px;border:1px solid #86efac;">UNLOCKED</span>' : '<span style="color:#334155;font-size:11px;font-weight:800;background:#f1f5f9;padding:2px 6px;border-radius:6px;border:1px solid #cbd5e1;display:inline-flex;align-items:center;gap:4px;">' + tacIcon("lock", "tac-ico-sm") + ' 500 XP</span>') + '</div>' +
    '</div>';
  }
  tiersHtml += '</div>';

  openModal("Season 1: Cyber Odyssey",
    '<div class="season-pass-header">' +
      '<div class="season-pass-title">CYBER ODYSSEY • PASS</div>' +
      '<small style="opacity:0.85;">Current Season Level: ' + seasonLevel + ' / 20 • ' + seasonXp + '/500 Season XP</small>' +
    '</div>' +
    '<div class="shop-ad-gift-banner">' +
      '<div>' +
        '<strong>Sponsored Season XP Boost <span class="ad-only-badge">AD GIFT</span></strong>' +
        '<small>Watch a short ad for +200 Season XP &amp; +35 CR!</small>' +
      '</div>' +
      '<button id="seasonAdXpBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
    '</div>' +
    tiersHtml
  );

  $("seasonAdXpBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Season XP Booster",
      desc: "Watch this short ad to claim +200 Season XP & +35 Credits!",
      claimLabel: "CLAIM +200 XP & +35 CR",
      rewardFn: () => {
        totalCoins += 35;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        addPlayerXp(200);
        updateMenuStats();
        showAlert("Season Boost!", "Received +200 Season XP and +35 Credits!");
        showSeasonPass();
      }
    });
  });
}

/* =========================================================
   GLOBAL & WEEKLY LEADERBOARDS
========================================================= */
function showLeaderboard() {
  const mockRunners = [
    { rank: 1, name: "NeonPhantom", avatar: "ninja", score: Math.max(bestScore + 1200, 18500), dist: "4,210m" },
    { rank: 2, name: "CyberViper", avatar: "cyber", score: Math.max(bestScore + 400, 14200), dist: "3,180m" },
    { rank: 3, name: playerName + " (You)", avatar: resolveAvatarKey(playerAvatar), score: bestScore, dist: Math.floor(bestDistance) + "m", isPlayer: true },
    { rank: 4, name: "SolarAstro", avatar: "astro", score: 9800, dist: "2,450m" },
    { rank: 5, name: "BlazeRunner", avatar: "bolt", score: 7600, dist: "1,920m" },
    { rank: 6, name: "PixelKnight", avatar: "shield", score: 5400, dist: "1,450m" }
  ];

  let listHtml = '<div class="leaderboard-list">';
  mockRunners.forEach((r) => {
    const rankClass = r.rank === 1 ? "rank-gold" : (r.rank === 2 ? "rank-silver" : (r.rank === 3 ? "rank-bronze" : ""));
    listHtml += '<div class="leaderboard-row ' + (r.isPlayer ? "player-row" : "") + '">' +
      '<span class="leaderboard-rank ' + rankClass + '">#' + r.rank + '</span>' +
      '<div class="leaderboard-runner">' +
        '<span style="display:inline-flex;align-items:center;">' + tacIcon(r.avatar, "tac-ico") + '</span>' +
        '<strong>' + r.name + '</strong>' +
      '</div>' +
      '<div style="text-align:right;">' +
        '<div class="leaderboard-score">' + r.score.toLocaleString() + ' pts</div>' +
        '<small style="color:#334155;font-size:11px;font-weight:700;">' + r.dist + '</small>' +
      '</div>' +
    '</div>';
  });
  listHtml += '</div>';

  openModal("Global Leaderboards",
    '<p style="font-size:12px; color:#334155; font-weight:600; margin-top:-6px;">Global high scores for Season 1. Push further and outperform top operatives.</p>' +
    '<div class="shop-ad-gift-banner">' +
      '<div>' +
        '<strong>Sponsor Rank Bonus <span class="ad-only-badge">AD GIFT</span></strong>' +
        '<small>Watch a short ad for +45 CR &amp; +120 XP!</small>' +
      '</div>' +
      '<button id="leaderboardAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
    '</div>' +
    listHtml
  );

  $("leaderboardAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Sponsor Rank Bonus",
      desc: "Watch this short ad to claim +45 Credits & +120 Player XP!",
      claimLabel: "CLAIM +45 CR & +120 XP",
      rewardFn: () => {
        totalCoins += 45;
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        addPlayerXp(120);
        updateMenuStats();
        showAlert("Sponsor Bonus!", "Received +45 Credits and +120 Player XP!");
        showLeaderboard();
      }
    });
  });
}

/* =========================================================
   PLAYER PROFILE & CUSTOMIZATION
========================================================= */
function showProfile() {
  const avatars = ["runner", "ninja", "cyber", "astro", "bolt", "crown", "shield", "phoenix", "dino", "alien"];
  const curAvatar = resolveAvatarKey(playerAvatar);
  let avHtml = '<div class="profile-avatar-picker">';
  avatars.forEach((av) => {
    avHtml += '<div class="avatar-choice ' + (curAvatar === av ? "selected" : "") + '" data-avatar="' + av + '">' + tacIcon(av, "tac-ico") + '</div>';
  });
  avHtml += '</div>';

  const html = '<div style="text-align:left;">' +
    '<label style="font-size:12px; font-weight:800; color:#1e293b;">RUNNER HANDLE:</label>' +
    '<input type="text" id="runnerNameInput" value="' + playerName + '" maxlength="16" style="width:100%; padding:10px; border:2px solid #e2e8f0; border-radius:10px; font-weight:800; font-size:14px; margin-top:4px;" />' +
    '<label style="font-size:12px; font-weight:800; color:#1e293b; margin-top:12px; display:block;">CHOOSE INSIGNIA:</label>' +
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
      '<strong>Access Keys Collected</strong>' +
      '<small style="display:inline-flex;align-items:center;gap:4px;">' + tacIcon("key", "tac-ico-sm") + ' ' + goldenKeys + ' Keys</small>' +
    '</div>' +
    '<button class="daily-claim-btn" id="saveProfileBtn">SAVE PROFILE</button>' +
  '</div>';

  openModal("Operative Profile", html);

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
   SETTINGS & OPTIONS
========================================================= */
const OFFICIAL_APP_INFO = {
  name: "Asbily Runner",
  shortBrand: "Runner by Asbily",
  packageName: "com.asbily.runner",
  version: "1.0.0",
  appStoreUrl: "https://appstore.asbily.com/apps/com.asbily.runner",
  websiteUrl: "https://apps.asbily.com/runner",
  updateUrl: "https://apps.asbily.com/runner/updates.json",
  developer: "Asbily"
};

function getOfficialAppVersion() {
  try {
    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.getAppVersion === "function") {
      return window.AndroidAds.getAppVersion() || OFFICIAL_APP_INFO.version;
    }
  } catch (_) {}
  return OFFICIAL_APP_INFO.version;
}

function openOfficialUrl(url) {
  try {
    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.openExternalUrl === "function") {
      window.AndroidAds.openExternalUrl(url);
      return;
    }
  } catch (_) {}
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function shareOfficialApp() {
  const isBn = gameLanguage === "bn";
  const shareTitle = OFFICIAL_APP_INFO.name;
  const shareText = isBn
    ? `${OFFICIAL_APP_INFO.name} খেলুন!\nঅফিসিয়াল ওয়েবসাইট: ${OFFICIAL_APP_INFO.websiteUrl}\nAsbily App Store: ${OFFICIAL_APP_INFO.appStoreUrl}`
    : `Play ${OFFICIAL_APP_INFO.name}!\nOfficial Website: ${OFFICIAL_APP_INFO.websiteUrl}\nAsbily App Store: ${OFFICIAL_APP_INFO.appStoreUrl}`;

  try {
    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.shareApp === "function") {
      window.AndroidAds.shareApp(shareTitle, shareText);
      return;
    }
  } catch (_) {}

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: OFFICIAL_APP_INFO.appStoreUrl
      });
      return;
    } catch (_) {}
  }

  if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(shareText);
      showAlert("Share App", isBn ? "অ্যাপের লিংক কপি হয়েছে!" : "App links copied to clipboard!");
      return;
    } catch (_) {}
  }

  showAlert("Share App", OFFICIAL_APP_INFO.appStoreUrl);
}

function showHelpAndGuide() {
  const isBn = gameLanguage === "bn";
  const html = `
    <div class="official-about-list">
      <div class="modal-row">
        <strong>${isBn ? "গেম কন্ট্রোল (Controls)" : "Game Controls"}</strong>
        <small>${isBn ? "লাফ দিতে উপরে সোয়াইপ বা Jump বাটন, স্লাইড করতে নিচে সোয়াইপ বা Slide বাটন চাপুন। কীবোর্ডে W / ↑ / Space দিয়ে Jump এবং S / ↓ দিয়ে Slide।" : "Swipe up or tap Jump to leap; swipe down or tap Slide to duck. Keyboard: W / ↑ / Space to Jump, S / ↓ to Slide."}</small>
      </div>
      <div class="modal-row">
        <strong>${isBn ? "কয়েন ও আপগ্রেড" : "Credits & Upgrades"}</strong>
        <small>${isBn ? "গেম খেলে কয়েন সংগ্রহ করুন এবং Upgrades, Runners ও Companion Drones আনলক করুন। এক্সক্লুসিভ আইটেম ও রিভাইভ Watch Ad দিয়ে পাওয়া যাবে।" : "Collect credits during runs to unlock Upgrades, Runners & Companion Drones. Exclusive items and revives are unlocked via Watch Ad."}</small>
      </div>
      <div class="modal-row">
        <strong>${isBn ? "অফিসিয়াল ওয়েবসাইট ও সাপোর্ট" : "Official Website & Support"}</strong>
        <small>${OFFICIAL_APP_INFO.websiteUrl}</small>
      </div>
    </div>
    <div style="display:flex; gap:8px; margin-top:14px;">
      <button id="helpWebsiteBtn" class="upgrade-btn" style="flex:1; padding:10px;">${isBn ? "ওয়েবসাইট খুলুন" : "Visit Website"}</button>
      <button id="helpBackBtn" class="small-btn" style="padding:10px 14px;">${isBn ? "ফিরে যান" : "Back"}</button>
    </div>
  `;
  openModal(isBn ? "সহায়তা ও গাইড" : "Help & Guide", html);
  $("helpWebsiteBtn")?.addEventListener("click", () => {
    soundClick();
    openOfficialUrl(OFFICIAL_APP_INFO.websiteUrl);
  });
  $("helpBackBtn")?.addEventListener("click", () => {
    soundClick();
    showSettings();
  });
}

function showAboutOfficial() {
  const isBn = gameLanguage === "bn";
  const ver = getOfficialAppVersion();
  const html = `
    <div class="official-about-list">
      <div class="official-about-row">
        <span>${isBn ? "অ্যাপের নাম" : "Application"}</span>
        <strong>${OFFICIAL_APP_INFO.name}</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "ভার্সন" : "Version"}</span>
        <strong>${ver}</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "প্যাকেজ আইডি" : "Package ID"}</span>
        <strong>${OFFICIAL_APP_INFO.packageName}</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "ডেভেলপার" : "Developer"}</span>
        <strong>${OFFICIAL_APP_INFO.developer}</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "অফিসিয়াল ওয়েবসাইট" : "Website"}</span>
        <strong>apps.asbily.com/runner</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "অ্যাপ স্টোর" : "Store"}</span>
        <strong>Asbily App Store</strong>
      </div>
    </div>
    <div style="display:flex; gap:8px; margin-top:14px;">
      <button id="aboutStoreBtn" class="upgrade-btn" style="flex:1; padding:10px;">Asbily App Store</button>
      <button id="aboutBackBtn" class="small-btn" style="padding:10px 14px;">${isBn ? "ফিরে যান" : "Back"}</button>
    </div>
  `;
  openModal(isBn ? "অ্যাপ সম্পর্কে (About)" : "About Asbily Runner", html);
  $("aboutStoreBtn")?.addEventListener("click", () => {
    soundClick();
    openOfficialUrl(OFFICIAL_APP_INFO.appStoreUrl);
  });
  $("aboutBackBtn")?.addEventListener("click", () => {
    soundClick();
    showSettings();
  });
}

let updateCheckState = ""; // "", "checking", "latest", "available", "failed"
let latestUpdateInfo = null;

function compareSemver(remoteVer, localVer) {
  const a = String(remoteVer || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const b = String(localVer || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x > y) return 1;
    if (x < y) return -1;
  }
  return 0;
}

function showUpdateAvailableModal(info) {
  const isBn = gameLanguage === "bn";
  const remoteVer = info?.latestVersion || info?.version || getOfficialAppVersion();
  const targetUrl = info?.downloadUrl || info?.storeUrl || OFFICIAL_APP_INFO.appStoreUrl;
  const notes = info?.releaseNotes || (isBn ? "নতুন ভার্সন পাওয়া গেছে!" : "A new version of Asbily Runner is ready.");
  const html = `
    <div class="official-about-list">
      <div class="official-about-row">
        <span>${isBn ? "বর্তমান ভার্সন" : "Current Version"}</span>
        <strong>${getOfficialAppVersion()}</strong>
      </div>
      <div class="official-about-row">
        <span>${isBn ? "নতুন ভার্সন" : "Latest Version"}</span>
        <strong style="color:#0f8a3c;">${remoteVer}</strong>
      </div>
      <div class="modal-row">
        <strong>${isBn ? "নতুন কী থাকছে" : "What's New"}</strong>
        <small>${notes}</small>
      </div>
    </div>
    <div style="display:flex; gap:8px; margin-top:14px;">
      <button id="updateDownloadBtn" class="upgrade-btn" style="flex:1; padding:10px;">${isBn ? "আপডেট করুন (App Store)" : "Update Now"}</button>
      <button id="updateBackBtn" class="small-btn" style="padding:10px 14px;">${isBn ? "পরে" : "Later"}</button>
    </div>
  `;
  openModal(isBn ? "নতুন আপডেট পাওয়া গেছে" : "Update Available", html);
  $("updateDownloadBtn")?.addEventListener("click", () => {
    soundClick();
    openOfficialUrl(targetUrl);
  });
  $("updateBackBtn")?.addEventListener("click", () => {
    soundClick();
    showSettings();
  });
}

function applyUpdateManifestResult(ok, rawJson) {
  const isBn = gameLanguage === "bn";
  const subEl = $("updateCheckSubtitle");
  const localVer = getOfficialAppVersion();

  if (!ok || !rawJson) {
    updateCheckState = "failed";
    if (subEl) subEl.textContent = isBn ? `ভার্সন ${localVer} · যাচাই ব্যর্থ, আবার চেষ্টা করুন` : `Version ${localVer} · Check failed, tap to retry`;
    showAlert(isBn ? "আপডেট যাচাই" : "Check for Updates", isBn ? "আপডেট চেক করা যায়নি — ইন্টারনেট যাচাই করুন বা Asbily App Store দেখুন।" : "Could not reach apps.asbily.com/runner/updates.json. Tap to retry.");
    return;
  }

  let data = null;
  try {
    data = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
  } catch (_) {
    data = null;
  }

  const remoteVer = data?.latestVersion || data?.version || "";
  if (!data || !remoteVer) {
    updateCheckState = "failed";
    if (subEl) subEl.textContent = isBn ? `ভার্সন ${localVer} · যাচাই ব্যর্থ, আবার চেষ্টা করুন` : `Version ${localVer} · Check failed, tap to retry`;
    return;
  }

  latestUpdateInfo = data;
  if (compareSemver(remoteVer, localVer) > 0) {
    updateCheckState = "available";
    if (subEl) subEl.textContent = isBn ? `নতুন ভার্সন ${remoteVer} পাওয়া গেছে · আপডেট করুন` : `Update available: v${remoteVer} · Tap to update`;
    showUpdateAvailableModal(data);
  } else {
    updateCheckState = "latest";
    if (subEl) subEl.textContent = isBn ? `ভার্সন ${localVer} · সর্বশেষ ভার্সন চলছে` : `Version ${localVer} · Up to date`;
    showAlert(isBn ? "আপডেট যাচাই" : "Check for Updates", isBn ? `আপনার অ্যাপ সর্বশেষ ভার্সনে (${localVer}) রয়েছে।` : `Asbily Runner v${localVer} is up to date.`);
  }
}

window.__onAppUpdateCheckResult = function (ok, bodyText) {
  applyUpdateManifestResult(Boolean(ok), bodyText);
};

async function checkOfficialUpdates() {
  const isBn = gameLanguage === "bn";
  const subEl = $("updateCheckSubtitle");
  const ver = getOfficialAppVersion();
  updateCheckState = "checking";
  if (subEl) subEl.textContent = isBn ? `ভার্সন ${ver} · আপডেট যাচাই হচ্ছে...` : `Version ${ver} · Checking for updates...`;

  try {
    if (UnityBridge.hasNativeBridge() && typeof window.AndroidAds.checkForUpdates === "function") {
      window.AndroidAds.checkForUpdates(OFFICIAL_APP_INFO.updateUrl);
      return;
    }
  } catch (_) {}

  const urls = [OFFICIAL_APP_INFO.updateUrl, "./updates.json"];
  for (const target of urls) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(target, { cache: "no-store", signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        applyUpdateManifestResult(true, data);
        return;
      }
    } catch (_) {}
  }

  applyUpdateManifestResult(false, null);
}

function showSettings() {
  const isBn = gameLanguage === "bn";
  const ver = getOfficialAppVersion();
  const isNative = UnityBridge.hasNativeBridge();
  const updateSubtitle = updateCheckState === "available" && latestUpdateInfo
    ? (isBn ? `নতুন ভার্সন ${latestUpdateInfo.latestVersion || latestUpdateInfo.version} পাওয়া গেছে · আপডেট করুন` : `Update available: v${latestUpdateInfo.latestVersion || latestUpdateInfo.version} · Tap to update`)
    : updateCheckState === "latest"
      ? (isBn ? `ভার্সন ${ver} · সর্বশেষ ভার্সন চলছে` : `Version ${ver} · Up to date`)
      : updateCheckState === "failed"
        ? (isBn ? `ভার্সন ${ver} · যাচাই ব্যর্থ, আবার চেষ্টা করুন` : `Version ${ver} · Check failed, tap to retry`)
        : (isBn ? `ভার্সন ${ver} · আপডেট দেখতে ট্যাপ করুন` : `Version ${ver} · Tap to check for updates`);

  const html = '<div style="text-align:left;">' +
    '<div class="modal-row">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
        '<div><strong>' + (isBn ? "রানার স্পিড (Runner Speed)" : "Runner Speed") + '</strong><small>' + (isBn ? "গেমের গতি নির্বাচন করুন" : "Adjust running pace") + '</small></div>' +
        '<select id="selectGameSpeed" class="setting-select">' +
          '<option value="slow" ' + (gameSpeedSetting === "slow" ? "selected" : "") + '>' + (isBn ? "সহজ (Relaxed)" : "Relaxed") + '</option>' +
          '<option value="normal" ' + (gameSpeedSetting === "normal" ? "selected" : "") + '>' + (isBn ? "স্বাভাবিক (Normal)" : "Normal") + '</option>' +
          '<option value="fast" ' + (gameSpeedSetting === "fast" ? "selected" : "") + '>' + (isBn ? "দ্রুত (Fast)" : "Fast") + '</option>' +
        '</select>' +
      '</div>' +
    '</div>' +
    '<div class="modal-row">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
        '<div><strong>' + (isBn ? "কঠিনতা (Difficulty)" : "Difficulty Mode") + '</strong><small>' + (isBn ? "ক্যাজুয়াল, নরমাল বা হার্ডকোর (2x কয়েন)" : "Casual, Normal, or Hardcore (2x CR)") + '</small></div>' +
        '<select id="selectDifficulty" class="setting-select">' +
          '<option value="casual" ' + (difficulty === "casual" ? "selected" : "") + '>' + (isBn ? "সহজ (Casual)" : "Casual") + '</option>' +
          '<option value="normal" ' + (difficulty === "normal" ? "selected" : "") + '>' + (isBn ? "সাধারণ (Normal)" : "Normal") + '</option>' +
          '<option value="hardcore" ' + (difficulty === "hardcore" ? "selected" : "") + '>' + (isBn ? "হার্ডকোর (Hardcore)" : "Hardcore 2x") + '</option>' +
        '</select>' +
      '</div>' +
    '</div>' +
    '<div class="modal-row modal-row-split">' +
      '<div><strong>' + (isBn ? "ভাষা (Language)" : "Language") + '</strong><small>' + (isBn ? "বাংলা এবং ইংরেজি নির্বাচন করুন" : "Toggle English / Bengali UI") + '</small></div>' +
      '<button class="small-btn" id="langToggleBtn" style="padding:6px 12px; font-weight:800; flex-shrink:0;">' + (isBn ? "BN বাংলা" : "EN English") + '</button>' +
    '</div>' +
    '<div class="modal-row modal-row-split">' +
      '<div><strong>' + (isBn ? "সাউন্ড এফেক্টস (SFX)" : "Sound Effects") + '</strong><small>Jump, credit, impact audio</small></div>' +
      '<button class="small-btn" id="sfxToggleBtn" style="padding:6px 12px; font-weight:800; flex-shrink:0; min-width:64px;">' + (soundEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row modal-row-split">' +
      '<div><strong>' + (isBn ? "মিউজিক (BGM)" : "Music Synth") + '</strong><small>Synthesized soundtrack</small></div>' +
      '<button class="small-btn" id="musicToggleBtn" style="padding:6px 12px; font-weight:800; flex-shrink:0; min-width:64px;">' + (musicEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row modal-row-split">' +
      '<div><strong>' + (isBn ? "স্ক্রিন কাঁপানো (Shake)" : "Screen Shake") + '</strong><small>Impact rumble feedback</small></div>' +
      '<button class="small-btn" id="shakeToggleBtn" style="padding:6px 12px; font-weight:800; flex-shrink:0; min-width:64px;">' + (screenShakeEnabled ? "ON" : "OFF") + '</button>' +
    '</div>' +
    '<div class="modal-row modal-row-split">' +
      '<div><strong>' + (isBn ? "গ্রাফিক্স কোয়ালিটি" : "Graphics & FPS") + '</strong><small>60 FPS / Battery mode</small></div>' +
      '<button class="small-btn" id="perfToggleBtn" style="padding:6px 12px; font-weight:800; flex-shrink:0;">' + (perfMode === "high" ? "60 FPS" : "BATTERY") + '</button>' +
    '</div>' +

    '<div class="official-section-title">' + (isBn ? "অ্যাপ্লিকেশন (Application)" : "Application") + '</div>' +
    '<div class="official-card">' +
      '<button type="button" class="official-item" id="checkUpdateRow">' +
        '<span class="official-item-icon"><svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "আপডেট যাচাই (Check for Updates)" : "Check for Updates") + '</strong><small id="updateCheckSubtitle">' + updateSubtitle + '</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
      '<button type="button" class="official-item" id="helpGuideRow">' +
        '<span class="official-item-icon"><svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "সহায়তা ও গাইড (Help & Guide)" : "Help & Guide") + '</strong><small>' + (isBn ? "গেম কন্ট্রোল, টিপস ও সাপোর্ট" : "FAQs, controls & support") + '</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
      '<button type="button" class="official-item" id="shareAppRow">' +
        '<span class="official-item-icon"><svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "শেয়ার করুন (Share App)" : "Share App") + '</strong><small>' + (isBn ? "বন্ধুদের সাথে Asbily Runner শেয়ার করুন" : "Share Asbily Runner with friends") + '</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
      '<button type="button" class="official-item" id="aboutAppRow">' +
        '<span class="official-item-icon"><svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "সম্পর্কে (About)" : "About") + '</strong><small>' + OFFICIAL_APP_INFO.shortBrand + ' · Version ' + ver + '</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
    '</div>' +

    '<div class="official-section-title">' + (isBn ? "স্টোর ও ওয়েবসাইট (Store)" : "Store") + '</div>' +
    '<div class="official-card">' +
      '<button type="button" class="official-item" id="appStoreDetailsRow">' +
        '<span class="official-item-icon"><svg class="tac-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "অ্যাপের বিবরণ (App details)" : "App details") + '</strong><small>' + (isNative ? "App installed from Asbily App Store" : "Available on Asbily App Store") + '</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
      '<button type="button" class="official-item" id="officialWebsiteRow">' +
        '<span class="official-item-icon">' + tacIcon("globe", "tac-ico") + '</span>' +
        '<span class="official-item-text"><strong>' + (isBn ? "অফিসিয়াল ওয়েবসাইট (Website)" : "Official Website") + '</strong><small>apps.asbily.com/runner</small></span>' +
        '<span class="official-item-chevron">›</span>' +
      '</button>' +
    '</div>' +

    '<div class="modal-row modal-row-split" style="border:1.5px solid #ef4444; border-radius:12px; padding:10px 12px; margin-top:14px; background:#fef2f2;">' +
      '<div><strong style="color:#ef4444;">' + (isBn ? "ডাটা রিসেট (Reset Progress)" : "Reset Progress") + '</strong><small style="color:#991b1b;">Wipe all credits and restart fresh</small></div>' +
      '<button class="small-btn" id="resetDataBtn" style="background:#ef4444; color:#fff; border:none; padding:6px 12px; font-weight:800; flex-shrink:0;">RESET</button>' +
    '</div>' +
  '</div>';

  openModal(isBn ? "সেটিংস (Settings)" : "System Settings", html);

  $("selectGameSpeed")?.addEventListener("change", (e) => {
    gameSpeedSetting = e.target.value;
    localStorage.setItem("asbilyGameSpeed", gameSpeedSetting);
    soundClick();
  });

  $("selectDifficulty")?.addEventListener("change", (e) => {
    difficulty = e.target.value;
    localStorage.setItem("asbilyDifficulty", difficulty);
    soundClick();
  });

  $("checkUpdateRow")?.addEventListener("click", () => {
    soundClick();
    if (updateCheckState === "available" && latestUpdateInfo) {
      showUpdateAvailableModal(latestUpdateInfo);
    } else {
      checkOfficialUpdates();
    }
  });

  $("helpGuideRow")?.addEventListener("click", () => {
    soundClick();
    showHelpAndGuide();
  });

  $("shareAppRow")?.addEventListener("click", () => {
    soundClick();
    shareOfficialApp();
  });

  $("aboutAppRow")?.addEventListener("click", () => {
    soundClick();
    showAboutOfficial();
  });

  $("appStoreDetailsRow")?.addEventListener("click", () => {
    soundClick();
    openOfficialUrl(OFFICIAL_APP_INFO.appStoreUrl);
  });

  $("officialWebsiteRow")?.addEventListener("click", () => {
    soundClick();
    openOfficialUrl(OFFICIAL_APP_INFO.websiteUrl);
  });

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
        upgrades = Object.assign({}, DEFAULT_UPGRADES);
        unlockedChars = ["classic"];
        currentChar = "classic";
        unlockedPets = ["none"];
        currentPet = "none";
        updateMenuStats();
        closeModal();
      }
    }
  });
}

/* =========================================================
   GAME MODES MENU
========================================================= */
function showGameModes() {
  const modes = [
    { id: "endless", icon: "runner", title: "Classic Endless", desc: "Standard tactical deployment with dynamic sectors, weather systems, and chaser pursuits." },
    { id: "timeattack", icon: "clock", title: "Time Attack", desc: "90-second sprint. Distance is score; collect chronometers to add +5s bonus time." },
    { id: "coinrush", icon: "coin", title: "Credit Rush Frenzy", desc: "Double credit clusters, extra power-core spawns, and multiplier surge." },
    { id: "bossrush", icon: "target", title: "Boss Rush Mode", desc: "Continuous gauntlet of Cyber Mechs, Pyro-Wyverns, and Dreadnoughts." },
    { id: "nohit", icon: "shield", title: "No-Hit Protocol", desc: "Single impact terminates run. High-reflex mode with 3x score multiplier." },
    { id: "relaxed", icon: "heart", title: "Tactical / Casual", desc: "Moderate starting velocity, +1 extra vital, and wider obstacle spacing." },
    { id: "dailychallenge", icon: "star", title: "Daily Operation", desc: "Special daily mission modifier with +500 Credit bounty upon completion." }
  ];
  let html = '<div class="shop-ad-gift-banner">' +
    '<div>' +
      '<strong>Tactical Supply Drop <span class="ad-only-badge">AD GIFT</span></strong>' +
      '<small>Watch a short ad for +40 CR &amp; +1 Hoverboard before deploying!</small>' +
    '</div>' +
    '<button id="modesAdGiftBtn" class="ad-action-btn" type="button">WATCH AD</button>' +
  '</div><div style="margin-top:6px;">';
  for (const m of modes) {
    const isSel = gameMode === m.id;
    html += `
      <div class="mode-card ${isSel ? 'selected' : ''}" data-mode="${m.id}">
        <strong>
          <span style="display:inline-flex;align-items:center;gap:6px;">${tacIcon(m.icon, "tac-ico-sm")} ${m.title}</span>
          ${isSel ? '<span style="color:#0f8a3c; font-size:12px;">ACTIVE</span>' : ''}
        </strong>
        <small>${m.desc}</small>
      </div>
    `;
  }
  html += `</div>`;

  openModal("Operation Modes", html);

  $("modesAdGiftBtn")?.addEventListener("click", () => {
    soundClick();
    AdsterraRewards.open({
      title: "Tactical Supply Drop",
      desc: "Watch this short ad to claim +40 Credits & +1 Hoverboard!",
      claimLabel: "CLAIM +40 CR & +1 BOARD",
      rewardFn: () => {
        totalCoins += 40;
        hoverboardCount += 1;
        saveHoverboards();
        localStorage.setItem("asbilyTotalCoins", totalCoins);
        updateMenuStats();
        showAlert("Supply Claimed!", "Received +40 Credits and +1 Hoverboard!");
        showGameModes();
      }
    });
  });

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
function showControllerBadge(text, icon = "gamepad") {
  const badge = $("controllerBadge");
  if (!badge) return;
  const iconEl = $("controllerBadgeIcon");
  const textEl = $("controllerBadgeText");
  if (iconEl) iconEl.innerHTML = tacIcon(icon, "tac-ico");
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
    showControllerBadge("TV Remote Navigation Active", "tv");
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
      showControllerBadge("Smart TV / Remote Active", "tv");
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
  showControllerBadge(`${e.gamepad.id.slice(0, 22)} Connected`, "gamepad");
});

window.addEventListener("gamepaddisconnected", () => {
  showControllerBadge("Gamepad Disconnected", "gamepad");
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

const INTERACTIVE_UI_SELECTOR = "#controls, #pauseBtn, .modal, .screen, #hud, #quickMenu, #missionBox, #hudMusicBtn, #hudMoreBtn, #topAlert, #bossHud, #chaserHud";

window.addEventListener("pointerdown", (e) => {
  if (!gameRunning || paused) return;
  if (e.target.closest(INTERACTIVE_UI_SELECTOR)) return;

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
  if (screenPointerId !== null && e.pointerId !== screenPointerId) return;
  if (e.target.closest(INTERACTIVE_UI_SELECTOR)) return;

  touchVisualX = e.clientX;
  touchVisualY = e.clientY;

  const currentY = e.clientY;
  const currentX = e.clientX;
  const diffY = touchStartY - currentY;
  const rawDiffX = currentX - touchStartX;
  const absDiffX = Math.abs(rawDiffX);

  // Horizontal touch swipe switches runner lane smoothly
  if (absDiffX > 28 && absDiffX > Math.abs(diffY) * 1.15) {
    touchMoved = true;
    changeLane(rawDiffX > 0 ? 1 : -1);
    touchStartX = currentX;
    touchStartY = currentY;
    return;
  }

  // DIRECT VERTICAL HAND DRAG:
  // Dragging finger/hand UP jumps player up; dragging DOWN slides/fast-falls down!
  if (Math.abs(diffY) > 12 && Math.abs(diffY) >= absDiffX * 0.65) {
    touchMoved = true;
    if (diffY > 12) {
      jump();
      touchStartY = currentY;
    } else if (diffY < -12) {
      if (player.jumping) {
        player.velocityY = Math.max(player.velocityY, 11);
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
    if (e.target.closest(INTERACTIVE_UI_SELECTOR)) return;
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

$("watchAdReviveBtn")?.addEventListener("click", () => {
  soundClick();
  AdsterraRewards.open({
    title: "Watch Ad & Continue",
    desc: "Watch this short ad to revive immediately and claim +15 CR gift!",
    claimLabel: "REVIVE +15 CR GIFT",
    rewardFn: () => {
      revivePlayerWithReward();
    }
  });
});

$("watchAdDoubleCoinsBtn")?.addEventListener("click", () => {
  if (hasDoubledCoinsThisRun || coins <= 0) return;
  soundClick();
  AdsterraRewards.open({
    title: "2X Run Credits",
    desc: `Watch this short ad to DOUBLE your run earnings (+${coins.toLocaleString()} CR bonus)!`,
    claimLabel: `CLAIM +${coins.toLocaleString()} CR`,
    rewardFn: () => {
      if (hasDoubledCoinsThisRun || coins <= 0) return;
      hasDoubledCoinsThisRun = true;
      totalCoins += coins;
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      if ($("finalCoins")) $("finalCoins").textContent = (coins * 2).toLocaleString() + " (2X)";
      updateMenuStats();
      updateWatchAdButton();
      showAlert("2X Credits Claimed!", `Added +${coins.toLocaleString()} bonus credits to your wallet!`);
    }
  });
});

$("pauseAdGiftBtn")?.addEventListener("click", () => {
  if (!gameRunning || !paused || hasPauseAdGiftThisRun) return;
  soundClick();
  AdsterraRewards.open({
    title: "Emergency Hoverboard Supply",
    desc: "Watch this short ad to claim +1 Hoverboard, +25 Credits, and a 5s safety shield!",
    claimLabel: "CLAIM +1 BOARD & +25 CR",
    rewardFn: () => {
      if (hasPauseAdGiftThisRun) return;
      hasPauseAdGiftThisRun = true;
      hoverboardCount += 1;
      totalCoins += 25;
      shieldTimer = Math.max(shieldTimer, 300);
      saveHoverboards();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      const pauseAdBtn = $("pauseAdGiftBtn");
      if (pauseAdBtn) {
        pauseAdBtn.disabled = true;
        pauseAdBtn.textContent = "SUPPLY CLAIMED THIS RUN ✓";
      }
      showAlert("Supply Claimed!", "Received +1 Hoverboard, +25 Credits & 5s Shield!");
    }
  });
});

$("menuGiftAdBtn")?.addEventListener("click", () => {
  soundClick();
  AdsterraRewards.open({
    title: "Free Supply Drop",
    desc: "Watch this quick 12s ad to claim +40 Credits and +1 Hoverboard!",
    claimLabel: "CLAIM +40 CR & +1 BOARD",
    waitSeconds: 12,
    rewardFn: () => {
      totalCoins += 40;
      hoverboardCount += 1;
      saveHoverboards();
      localStorage.setItem("asbilyTotalCoins", totalCoins);
      updateMenuStats();
      showAlert("Supply Claimed!", "Received +40 Credits and +1 Hoverboard!");
    }
  });
});

$("pauseBtn")?.addEventListener("click", togglePause);
$("resumeBtn")?.addEventListener("click", resumeGame);

$("pauseMenuBtn")?.addEventListener("click", () => {
  soundClick();
  gameRunning = false;
  paused = false;
  clearInterval(timeAttackInterval);
  cancelAnimationFrame(animationId);
  stopBGM();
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

$("hudMusicBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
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
    soundBtn.textContent = soundEnabled ? "Sound: ON" : "Sound: OFF";
  }
  const shakeBtn = $("quickShakeBtn");
  if (shakeBtn) {
    shakeBtn.textContent = screenShakeEnabled ? "Shake: ON" : "Shake: OFF";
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
   ONLINE / OFFLINE NETWORK SYNC & PWA SERVICE WORKER
========================================================= */
function handleConnectivityUpdate() {
  AdsterraRewards.syncOfflineBannerVisibility();
  if (!isAppOnline()) return;

  if ($("modal") && !$("modal").classList.contains("hidden")) {
    AdsterraRewards.refreshBannerSlot("modalAdContainer", 0);
  }
  if ($("loadingScreen") && !$("loadingScreen").classList.contains("hidden")) {
    AdsterraRewards.refreshBannerSlot("loadingAdContainer", 0);
  } else if ($("menuScreen") && !$("menuScreen").classList.contains("hidden")) {
    AdsterraRewards.refreshBannerSlot("menuAdContainer", 0);
  } else if ($("pauseScreen") && !$("pauseScreen").classList.contains("hidden")) {
    AdsterraRewards.refreshBannerSlot("pauseAdContainer", 0);
  } else if ($("gameOverScreen") && !$("gameOverScreen").classList.contains("hidden")) {
    AdsterraRewards.refreshBannerSlot("gameOverAdContainer", 0);
  }
}

window.__onNativeNetworkChanged = function () {
  handleConnectivityUpdate();
};
window.addEventListener("online", handleConnectivityUpdate);
window.addEventListener("offline", handleConnectivityUpdate);

/* =========================================================
   INITIALIZATION
========================================================= */
if (
  typeof window !== "undefined" &&
  (window.location.protocol === "http:" || window.location.protocol === "https:") &&
  window.location.hostname !== "appassets.androidplatform.net" &&
  "serviceWorker" in navigator
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

if (!canvas || !ctx) {
  showAlert("Game Error", "Canvas context could not be loaded.");
} else {
  startLoading();
}