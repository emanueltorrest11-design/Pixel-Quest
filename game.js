const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const COLS = 24;
const ROWS = 15;
const TILE = 40;
const MAX_MOVES_PER_TURN = 2;

const positions = [
  [145, 130], [350, 95], [565, 125], [790, 95], [820, 300],
  [620, 350], [390, 300], [160, 390], [390, 505], [730, 505]
];

const STORAGE_KEY = 'pixelQuestMedievalV3';

function loadState() {
  const defaults = {
    unlocked: 0,
    done: [],
    clues: [],
    beastsDefeated: {},
    bossesCleared: {},
    score: 0,
    character: 0,
    coins: 20,
    hp: 12,
    maxHp: 12,
    baseAtk: 3,
    baseDef: 1,
    weaponId: 'wood_dagger',
    potions: 1
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('pixelQuestStateV2');
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const validIds = arr =>
      Array.isArray(arr)
        ? [...new Set(arr.filter(n => Number.isInteger(n) && n >= 0 && n < islands.length))]
        : [];
    const weaponExists = WEAPONS.some(w => w.id === parsed.weaponId);
    const maxHp = Number.isFinite(parsed.maxHp) && parsed.maxHp >= 10 ? Math.floor(parsed.maxHp) : 12;
    const hp = Number.isFinite(parsed.hp) && parsed.hp > 0 ? Math.min(maxHp, Math.floor(parsed.hp)) : maxHp;
    return {
      unlocked: Number.isInteger(parsed.unlocked)
        ? Math.min(islands.length - 1, Math.max(0, parsed.unlocked))
        : 0,
      done: validIds(parsed.done),
      clues: validIds(parsed.clues),
      beastsDefeated: parsed.beastsDefeated && typeof parsed.beastsDefeated === 'object' ? parsed.beastsDefeated : {},
      bossesCleared: parsed.bossesCleared && typeof parsed.bossesCleared === 'object' ? parsed.bossesCleared : {},
      score: Number.isFinite(parsed.score) && parsed.score >= 0 ? Math.floor(parsed.score) : 0,
      character:
        Number.isInteger(parsed.character) && parsed.character >= 0 && parsed.character < chars.length
          ? parsed.character
          : 0,
      coins: Number.isFinite(parsed.coins) && parsed.coins >= 0 ? Math.floor(parsed.coins) : 20,
      hp,
      maxHp,
      baseAtk: Number.isFinite(parsed.baseAtk) && parsed.baseAtk >= 1 ? Math.floor(parsed.baseAtk) : 3,
      baseDef: Number.isFinite(parsed.baseDef) && parsed.baseDef >= 0 ? Math.floor(parsed.baseDef) : 1,
      weaponId: weaponExists ? parsed.weaponId : 'wood_dagger',
      potions: Number.isFinite(parsed.potions) && parsed.potions >= 0 ? Math.min(5, Math.floor(parsed.potions)) : 1
    };
  } catch {
    return defaults;
  }
}

const initialState = loadState();
let unlocked = initialState.unlocked;
let done = initialState.done;
let cluesFound = initialState.clues;
let beastsDefeated = initialState.beastsDefeated;
let bossesCleared = initialState.bossesCleared;
let score = initialState.score;
let character = initialState.character;
let coins = initialState.coins;
let hp = initialState.hp;
let maxHp = initialState.maxHp;
let baseAtk = initialState.baseAtk;
let baseDef = initialState.baseDef;
let weaponId = initialState.weaponId;
let potions = initialState.potions;

let activeIsland = Math.min(unlocked, islands.length - 1);
let hoveredIsland = -1;
let viewMode = 'world'; // 'world' | 'island'
let currentMapIndex = 0;

let turnNumber = 1;
let movesLeft = MAX_MOVES_PER_TURN;
let mapHouses = [];
let mapNpcs = [];
let mapAnimals = [];
let mapBeasts = [];
let mapMinibosses = [];
let dialogueResolver = null;
let combatState = null;

const player = {
  x: 2,
  y: 6,
  vx: 2,
  vy: 6,
  path: [],
  pendingInteract: null,
  stepClock: 0
};

const particles = Array.from({ length: 28 }, (_, idx) => ({
  x: ((idx * 137) % 940) + 10,
  y: ((idx * 89) % 580) + 10,
  speed: 0.35 + (idx % 5) * 0.18,
  phase: idx * 0.7
}));

let puzzleState = {
  islandIndex: -1,
  solved: false,
  selectedChoice: '',
  sequenceOrder: [],
  hintsUsed: 0,
  wrongAttempts: 0,
  shieldUsed: false,
  timeLeft: 0,
  timerId: null
};

const els = {
  fragments: document.getElementById('fragments'),
  coins: document.getElementById('coins'),
  hpStat: document.getElementById('hpStat'),
  atkStat: document.getElementById('atkStat'),
  defStat: document.getElementById('defStat'),
  score: document.getElementById('score'),
  islandCount: document.getElementById('islandCount'),
  activeHero: document.getElementById('activeHero'),
  sideEyebrow: document.getElementById('sideEyebrow'),
  sideTitle: document.getElementById('sideTitle'),
  sideText: document.getElementById('sideText'),
  islandHud: document.getElementById('islandHud'),
  progressBar: document.getElementById('progressBar'),
  progressText: document.getElementById('progressText'),
  islandList: document.getElementById('islandList'),
  characters: document.getElementById('characters'),
  gearSummary: document.getElementById('gearSummary'),
  shopList: document.getElementById('shopList'),
  status: document.getElementById('status'),
  backMapBtn: document.getElementById('backMapBtn'),
  nextTurnBtn: document.getElementById('nextTurnBtn'),
  turnMoves: document.getElementById('turnMoves'),
  mapBtn: document.getElementById('mapBtn'),
  characterBtn: document.getElementById('characterBtn'),
  gearBtn: document.getElementById('gearBtn'),
  resetBtn: document.getElementById('resetBtn'),
  mapLegend: document.getElementById('mapLegend'),
  mapInfo: document.getElementById('mapInfo'),
  characterInfo: document.getElementById('characterInfo'),
  gearInfo: document.getElementById('gearInfo'),
  dialogueBox: document.getElementById('dialogueBox'),
  dialogueSpeaker: document.getElementById('dialogueSpeaker'),
  dialogueText: document.getElementById('dialogueText'),
  dialogueChoices: document.getElementById('dialogueChoices'),
  closeDialogue: document.getElementById('closeDialogue'),
  modal: document.getElementById('modal'),
  closeModal: document.getElementById('closeModal'),
  puzzleTag: document.getElementById('puzzleTag'),
  bonusTimer: document.getElementById('bonusTimer'),
  puzzleTitle: document.getElementById('puzzleTitle'),
  puzzleDesc: document.getElementById('puzzleDesc'),
  puzzleArea: document.getElementById('puzzleArea'),
  feedback: document.getElementById('feedback'),
  checkBtn: document.getElementById('checkBtn'),
  hintBtn: document.getElementById('hintBtn')
};

function save() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        unlocked,
        done,
        clues: cluesFound,
        beastsDefeated,
        bossesCleared,
        score,
        character,
        coins,
        hp,
        maxHp,
        baseAtk,
        baseDef,
        weaponId,
        potions
      })
    );
  } catch {
    // Ignore storage errors
  }
}

function getWeapon() {
  return WEAPONS.find(w => w.id === weaponId) || WEAPONS[0];
}

function getTotalAtk() {
  return baseAtk + getWeapon().atk + (character === 3 ? 1 : 0);
}

function getTotalDef() {
  return baseDef + (character === 1 ? 1 : 0);
}

function normalizeAnswer(text) {
  return String(text || '')
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function setFeedback(message, type = '') {
  els.feedback.textContent = message;
  els.feedback.className = type ? `feedback-${type}` : '';
}

function stopBonusTimer() {
  if (puzzleState.timerId !== null) {
    clearInterval(puzzleState.timerId);
    puzzleState.timerId = null;
  }
}

function updateTimerPill() {
  const alreadyDone = done.includes(puzzleState.islandIndex);
  if (alreadyDone) {
    els.bonusTimer.textContent = '⭐ Completada';
    els.bonusTimer.classList.remove('expired');
    return;
  }
  if (puzzleState.timeLeft > 0) {
    els.bonusTimer.textContent = `⏱️ Bonus rápido: ${puzzleState.timeLeft}s (+20 pts)`;
    els.bonusTimer.classList.remove('expired');
  } else {
    els.bonusTimer.textContent = '⏱️ Bonus expirado (puedes seguir jugando)';
    els.bonusTimer.classList.add('expired');
  }
}

function startBonusTimer(islandIndex) {
  stopBonusTimer();
  if (done.includes(islandIndex)) {
    puzzleState.timeLeft = 0;
    updateTimerPill();
    return;
  }
  puzzleState.timeLeft = character === 3 ? 30 : 20;
  updateTimerPill();
  puzzleState.timerId = setInterval(() => {
    puzzleState.timeLeft = Math.max(0, puzzleState.timeLeft - 1);
    updateTimerPill();
    if (puzzleState.timeLeft === 0) {
      stopBonusTimer();
    }
  }, 1000);
}

function showDialogue(speaker, text, choices = null, onChoice = null) {
  els.dialogueSpeaker.textContent = speaker;
  els.dialogueText.textContent = text;
  dialogueResolver = onChoice;

  if (Array.isArray(choices) && choices.length > 0) {
    els.dialogueChoices.hidden = false;
    els.dialogueChoices.innerHTML = choices
      .map(c => `<button type="button" data-dchoice="${c}">${c}</button>`)
      .join('');
    els.dialogueChoices.querySelectorAll('[data-dchoice]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (dialogueResolver) dialogueResolver(btn.dataset.dchoice);
      });
    });
  } else {
    els.dialogueChoices.hidden = true;
    els.dialogueChoices.innerHTML = '';
  }

  els.dialogueBox.hidden = false;
}

function closeDialogue() {
  combatState = null;
  els.dialogueBox.hidden = true;
  els.dialogueChoices.hidden = true;
  els.dialogueChoices.innerHTML = '';
  dialogueResolver = null;
}

function getBeastId(x, y) {
  return `${x},${y}`;
}

function isBeastDefeated(islandIndex, x, y) {
  const list = beastsDefeated[islandIndex] || [];
  return list.includes(getBeastId(x, y));
}

function isBossCleared(islandIndex, bossIdx) {
  const list = bossesCleared[islandIndex] || [];
  return list.includes(bossIdx);
}

function findTileInMap(islandIndex, targetChar) {
  const grid = islands[islandIndex].map;
  for (let y = 0; y < ROWS; y++) {
    const x = grid[y].indexOf(targetChar);
    if (x >= 0) return { x, y };
  }
  return { x: 2, y: 6 };
}

function getZoneGateCol(islandIndex) {
  return findTileInMap(islandIndex, 'Z').x;
}

function getRemainingZoneBeasts(islandIndex) {
  const zCol = getZoneGateCol(islandIndex);
  const grid = islands[islandIndex].map;
  let remaining = 0;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < zCol; x++) {
      if (grid[y][x] === 'M' && !isBeastDefeated(islandIndex, x, y)) {
        remaining++;
      }
    }
  }
  return remaining;
}

function isZoneBarrierOpen(islandIndex) {
  return getRemainingZoneBeasts(islandIndex) === 0;
}

function getTile(islandIndex, x, y) {
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return '#';
  const raw = islands[islandIndex].map[y][x];
  if (raw === 'A') return '.';
  return raw;
}

function getBossIndexAt(islandIndex, tx, ty) {
  const grid = islands[islandIndex].map;
  let idx = 0;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (grid[y][x] === 'B') {
        if (x === tx && y === ty) return idx;
        idx++;
      }
    }
  }
  return -1;
}

function isSolidTile(islandIndex, x, y, tileChar) {
  if (tileChar === '#' || tileChar === 'T' || tileChar === '~') return true;
  if (tileChar === 'H' || tileChar === 'N') return true;
  if (tileChar === 'M' && !isBeastDefeated(islandIndex, x, y)) return true;
  if (tileChar === 'Z' && !isZoneBarrierOpen(islandIndex)) return true;
  if (tileChar === 'B') {
    const bIdx = getBossIndexAt(islandIndex, x, y);
    if (bIdx >= 0 && !isBossCleared(islandIndex, bIdx)) return true;
  }
  return false;
}

function isWalkable(islandIndex, x, y) {
  const ch = getTile(islandIndex, x, y);
  return !isSolidTile(islandIndex, x, y, ch);
}

function findPath(islandIndex, startX, startY, goalX, goalY) {
  if (!isWalkable(islandIndex, goalX, goalY)) return [];
  if (startX === goalX && startY === goalY) return [];

  const queue = [{ x: startX, y: startY }];
  const visited = new Set([`${startX},${startY}`]);
  const parent = new Map();
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.x === goalX && cur.y === goalY) {
      const result = [];
      let key = `${goalX},${goalY}`;
      while (key !== `${startX},${startY}`) {
        const [px, py] = key.split(',').map(Number);
        result.unshift({ x: px, y: py });
        key = parent.get(key);
      }
      return result;
    }

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      const nKey = `${nx},${ny}`;
      if (!visited.has(nKey) && isWalkable(islandIndex, nx, ny)) {
        visited.add(nKey);
        parent.set(nKey, `${cur.x},${cur.y}`);
        queue.push({ x: nx, y: ny });
      }
    }
  }
  return [];
}

function findAdjacentWalkablePath(islandIndex, startX, startY, targetX, targetY) {
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = null;
  for (const [dx, dy] of dirs) {
    const ax = targetX + dx;
    const ay = targetY + dy;
    if (ax === startX && ay === startY) return [];
    if (!isWalkable(islandIndex, ax, ay)) continue;
    const path = findPath(islandIndex, startX, startY, ax, ay);
    if (path.length > 0 && (!best || path.length < best.length)) {
      best = path;
    }
  }
  return best;
}

function getReachableTiles(islandIndex, startX, startY, maxSteps) {
  const reachable = new Map();
  if (maxSteps <= 0) return reachable;

  const queue = [{ x: startX, y: startY, dist: 0 }];
  const visited = new Set([`${startX},${startY}`]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.dist >= maxSteps) continue;

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      const key = `${nx},${ny}`;
      if (!visited.has(key) && isWalkable(islandIndex, nx, ny)) {
        visited.add(key);
        reachable.set(key, cur.dist + 1);
        queue.push({ x: nx, y: ny, dist: cur.dist + 1 });
      }
    }
  }
  return reachable;
}

function populateIslandEntities(i) {
  const island = islands[i];
  mapHouses = [];
  mapNpcs = [];
  mapAnimals = [];
  mapBeasts = [];
  mapMinibosses = [];
  let hIdx = 0;
  let nIdx = 0;
  let aIdx = 0;
  let mIdx = 0;
  let bIdx = 0;

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const raw = island.map[y][x];
      if (raw === 'H') {
        mapHouses.push({ x, y, text: island.houseInfo[hIdx % island.houseInfo.length] });
        hIdx++;
      } else if (raw === 'N') {
        mapNpcs.push({ x, y, ...island.npcInfo[nIdx % island.npcInfo.length] });
        nIdx++;
      } else if (raw === 'A') {
        mapAnimals.push({ x, y, vx: x, vy: y, ...island.animals[aIdx % island.animals.length] });
        aIdx++;
      } else if (raw === 'M') {
        const tmpl = island.beasts[mIdx % island.beasts.length];
        mapBeasts.push({ x, y, ...tmpl, curHp: tmpl.hp });
        mIdx++;
      } else if (raw === 'B') {
        const bossTmpl = island.minibosses[bIdx % island.minibosses.length];
        mapMinibosses.push({ x, y, index: bIdx, ...bossTmpl });
        bIdx++;
      }
    }
  }
}

function enterIsland(i) {
  if (i > unlocked) return;
  activeIsland = i;
  currentMapIndex = i;
  viewMode = 'island';

  turnNumber = 1;
  movesLeft = MAX_MOVES_PER_TURN;
  populateIslandEntities(i);
  closeDialogue();

  const spawn = findTileInMap(i, 'S');
  player.x = spawn.x;
  player.y = spawn.y;
  player.vx = spawn.x;
  player.vy = spawn.y;
  player.path = [];
  player.pendingInteract = null;

  els.status.textContent = `Explorando ${islands[i].name} — Máximo 2 casilleros por turno`;
  updateUI();
}

function exitToWorld() {
  viewMode = 'world';
  player.path = [];
  player.pendingInteract = null;
  closeDialogue();
  canvas.style.cursor = 'default';
  els.status.textContent = 'Haz clic en un reino para entrar en su mapa';
  updateUI();
}

function advanceTurn() {
  if (viewMode !== 'island' || !els.modal.hidden || !els.dialogueBox.hidden) return;
  turnNumber += 1;
  movesLeft = MAX_MOVES_PER_TURN;
  player.path = [];
  player.pendingInteract = null;

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  mapAnimals.forEach((ani, idx) => {
    const valid = dirs
      .map(([dx, dy]) => ({ x: ani.x + dx, y: ani.y + dy }))
      .filter(({ x, y }) => {
        if (!isWalkable(currentMapIndex, x, y)) return false;
        if (x === player.x && y === player.y) return false;
        const ch = getTile(currentMapIndex, x, y);
        if (ch !== '.' && ch !== ',') return false;
        return !mapAnimals.some((other, j) => j !== idx && other.x === x && other.y === y);
      });
    if (valid.length > 0) {
      const pick = valid[(turnNumber + idx * 3) % valid.length];
      ani.x = pick.x;
      ani.y = pick.y;
    }
  });

  els.status.textContent = `Turno ${turnNumber}: tienes 2 casilleros de movimiento.`;
  updateUI();
}

function applyReward(reward) {
  const parts = [];
  if (reward.coins) {
    coins += reward.coins;
    parts.push(`+${reward.coins} 🪙 Oro`);
  }
  if (reward.weaponId) {
    const newW = WEAPONS.find(w => w.id === reward.weaponId);
    const curW = getWeapon();
    if (newW && newW.atk > curW.atk) {
      weaponId = newW.id;
      parts.push(`${newW.icon} ${newW.name} (+${newW.atk} ATQ) equipada`);
    } else if (newW) {
      coins += 20;
      parts.push(`+20 🪙 Oro extra (ya llevas mejor arma)`);
    }
  }
  if (reward.stat) {
    if (reward.stat.atk) {
      baseAtk += reward.stat.atk;
      parts.push(`+${reward.stat.atk} ⚔️ Ataque`);
    }
    if (reward.stat.def) {
      baseDef += reward.stat.def;
      parts.push(`+${reward.stat.def} 🛡️ Defensa`);
    }
    if (reward.stat.hp) {
      maxHp += reward.stat.hp;
      hp = Math.min(maxHp, hp + reward.stat.hp);
      parts.push(`+${reward.stat.hp} ❤️ Vida Máx`);
    }
    if (reward.stat.potions) {
      potions = Math.min(5, potions + reward.stat.potions);
      parts.push(`+${reward.stat.potions} 🧪 Pociones`);
    }
  }
  save();
  updateUI();
  return parts.join(' • ');
}

function buyShopItem(itemId) {
  const item = SHOP_ITEMS.find(s => s.id === itemId);
  if (!item) return;

  if (coins < item.price) {
    els.status.textContent = `Necesitas ${item.price} 🪙 de oro para comprar ${item.name}.`;
    return;
  }

  if (itemId === 'potion') {
    if (potions >= 5) {
      els.status.textContent = 'Ya llevas el máximo de 5 pociones en la mochila.';
      return;
    }
    potions += 1;
  } else if (itemId === 'heal_full') {
    if (hp >= maxHp) {
      els.status.textContent = 'Tu vida ya está al máximo.';
      return;
    }
    hp = maxHp;
  } else if (itemId === 'atk_up') {
    baseAtk += 1;
  } else if (itemId === 'def_up') {
    baseDef += 1;
  } else if (itemId === 'hp_up') {
    maxHp += 3;
    hp += 3;
  }

  coins -= item.price;
  save();
  updateUI();
  els.status.textContent = `✅ Comprado: ${item.name}.`;
}

function switchSideTab(tab) {
  els.mapInfo.hidden = tab !== 'map';
  els.characterInfo.hidden = tab !== 'chars';
  els.gearInfo.hidden = tab !== 'gear';
  els.mapBtn.classList.toggle('active', tab === 'map');
  els.characterBtn.classList.toggle('active', tab === 'chars');
  els.gearBtn.classList.toggle('active', tab === 'gear');
}

function updateUI() {
  const hero = chars[character];
  const weapon = getWeapon();

  els.fragments.textContent = done.length;
  els.coins.textContent = coins;
  els.hpStat.textContent = `${hp}/${maxHp}`;
  els.atkStat.textContent = getTotalAtk();
  els.defStat.textContent = getTotalDef();
  els.score.textContent = score;
  els.islandCount.textContent = unlocked + 1;
  els.activeHero.textContent = `${hero.icon} ${hero.shortName}`;
  els.progressBar.style.width = `${(done.length / islands.length) * 100}%`;
  els.progressText.textContent = `${done.length} de ${islands.length} reinos completados`;

  els.backMapBtn.hidden = viewMode !== 'island';
  els.nextTurnBtn.hidden = viewMode !== 'island';
  els.turnMoves.textContent = movesLeft;
  els.nextTurnBtn.classList.toggle('ready', viewMode === 'island' && movesLeft === 0);

  if (viewMode === 'island') {
    const island = islands[currentMapIndex];
    const remainingBeasts = getRemainingZoneBeasts(currentMapIndex);
    const totalBosses = island.minibosses.length;
    const clearedBosses = (bossesCleared[currentMapIndex] || []).length;
    const isSolved = done.includes(currentMapIndex);

    els.sideEyebrow.textContent = `REINO • ${island.biome.toUpperCase()}`;
    els.sideTitle.textContent = `${island.icon} ${island.name}`;
    els.sideText.textContent = island.lore;
    els.islandHud.hidden = false;
    els.islandHud.innerHTML = `
      <div><b>Turno ${turnNumber}</b> • Pasos: <b>${movesLeft}/2</b> (Espacio = nuevo turno)</div>
      <div style="margin-top:4px;">
        🐺 Bestias del sello: <b>${remainingBeasts === 0 ? 'Despejado 🔓' : `${remainingBeasts} restantes`}</b><br>
        👑 Minijefes: <b>${clearedBosses}/${totalBosses}</b> •
        ✨ Altar: <b>${isSolved ? 'Conquistado ⭐' : 'Pendiente'}</b>
      </div>
    `;
    els.mapLegend.innerHTML = `
      <span>🟩 Rango (2 casilleros)</span>
      <span>🐺 Bestia (combate)</span>
      <span>👑 Minijefe (acertijo + botín)</span>
      <span>🚧 Barrera de bestias</span>
      <span>🏠 Posada / 🧑 NPC</span>
      <span>✨ Altar</span>
    `;
  } else {
    els.sideEyebrow.textContent = 'CRÓNICA DEL REINO';
    els.sideTitle.textContent = 'Los Diez Reinos';
    els.sideText.textContent =
      'Explora diez tierras medievales, derrota bestias fantásticas para abrir caminos, supera los acertijos de los minijefes y reclama los fragmentos antiguos.';
    els.islandHud.hidden = true;
    els.mapLegend.innerHTML = `
      <span>🏰 Reino disponible (clic para entrar)</span>
      <span>🔒 Bloqueado</span>
      <span>⭐ Conquistado</span>
      <span>🧙 Tu héroe</span>
    `;
  }

  els.islandList.innerHTML = islands
    .map((island, i) => {
      const isDone = done.includes(i);
      const isLocked = i > unlocked;
      const isCurrent = (viewMode === 'island' ? i === currentMapIndex : i === activeIsland) && !isLocked;
      const badge = isDone ? '⭐' : isLocked ? '🔒' : '🏰';
      const classes = ['islanditem'];
      if (isDone) classes.push('done');
      if (isLocked) classes.push('locked');
      if (isCurrent) classes.push('current');
      return `<button type="button" class="${classes.join(' ')}" data-island="${i}" ${isLocked ? 'disabled' : ''}>${badge} ${i + 1}. ${island.name}</button>`;
    })
    .join('');

  els.islandList.querySelectorAll('[data-island]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.island);
      if (idx <= unlocked) enterIsland(idx);
    });
  });

  els.characters.innerHTML = chars
    .map((c, i) => `
      <button type="button" class="charcard ${i === character ? 'selected' : ''}" data-char="${i}">
        <div class="avatar">${c.icon}</div>
        <div>
          <b>${c.name}</b>
          <small>${c.skill}</small>
        </div>
      </button>
    `)
    .join('');

  els.characters.querySelectorAll('[data-char]').forEach(el => {
    el.addEventListener('click', () => {
      character = Number(el.dataset.char);
      save();
      updateUI();
      els.status.textContent = `Héroe activo: ${chars[character].name}`;
    });
  });

  els.gearSummary.innerHTML = `
    <div>${weapon.icon} <b>Arma:</b> ${weapon.name} (+${weapon.atk} ATQ)</div>
    <div>❤️ <b>Vida:</b> ${hp}/${maxHp} • 🧪 <b>Pociones:</b> ${potions}/5</div>
    <div>⚔️ <b>Ataque total:</b> ${getTotalAtk()} • 🛡️ <b>Defensa total:</b> ${getTotalDef()}</div>
    <div>🪙 <b>Oro disponible:</b> ${coins} monedas</div>
  `;

  els.shopList.innerHTML = SHOP_ITEMS.map(
    item => `
      <button type="button" class="shop-item" data-buy="${item.id}" ${coins < item.price ? 'disabled' : ''}>
        <div>
          <b>${item.name}</b>
          <small>${item.desc}</small>
        </div>
        <span class="shop-price">${item.price} 🪙</span>
      </button>
    `
  ).join('');

  els.shopList.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', () => buyShopItem(btn.dataset.buy));
  });
}

function drawWorldMap() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#193b50';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 20; y < canvas.height; y += 44) {
    for (let x = y % 88 ? 14 : 38; x < canvas.width; x += 78) {
      ctx.fillStyle = '#24566a';
      ctx.fillRect(x, y, 22, 4);
      ctx.fillRect(x + 8, y + 6, 12, 3);
    }
  }

  for (let i = 1; i < positions.length; i++) {
    const [x1, y1] = positions[i - 1];
    const [x2, y2] = positions[i];
    const pathUnlocked = i <= unlocked;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = pathUnlocked ? 6 : 5;
    if (pathUnlocked) {
      ctx.setLineDash([]);
      ctx.strokeStyle = done.includes(i - 1) ? '#d2a94c' : '#6ef0bd';
    } else {
      ctx.setLineDash([9, 10]);
      ctx.strokeStyle = '#476878';
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);

  positions.forEach(([x, y], i) => {
    const island = islands[i];
    const lock = i > unlocked;
    const complete = done.includes(i);
    const isHovered = i === hoveredIsland && !lock;
    const isActive = i === activeIsland && !lock;

    ctx.fillStyle = '#0d2933';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 65, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = lock ? '#59616b' : complete ? '#d2a94c' : island.color;
    ctx.beginPath();
    ctx.ellipse(x, y, 62, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = lock ? '#7c8990' : '#2f6648';
    ctx.fillRect(x - 38, y - 13, 15, 17);
    ctx.fillRect(x + 23, y - 20, 12, 18);

    if (isActive || isHovered) {
      ctx.strokeStyle = isActive ? '#fff2a8' : '#6ef0bd';
      ctx.lineWidth = isActive ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.ellipse(x, y, 69, 40, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.font = '23px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(lock ? '🔒' : complete ? '⭐' : island.icon, x, y + 8);

    ctx.fillStyle = lock ? '#9aa9b8' : '#e9e1bd';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText(`${i + 1}. ${island.name}`, x, y + 52);

    if (isActive) {
      ctx.fillStyle = '#151e34';
      ctx.beginPath();
      ctx.arc(x + 48, y - 24, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6ef0bd';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '18px Arial, sans-serif';
      ctx.fillText(chars[character].icon, x + 48, y - 18);
    }
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#d6f4e7';
  ctx.font = 'bold 14px Inter, sans-serif';
  ctx.fillText('MAPA DE LOS DIEZ REINOS (clic en un reino para entrar)', 24, 30);
}

function drawHouse(px, py, theme) {
  ctx.fillStyle = theme.houseRoof;
  ctx.beginPath();
  ctx.moveTo(px + 20, py + 3);
  ctx.lineTo(px + 37, py + 17);
  ctx.lineTo(px + 3, py + 17);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = theme.houseWall;
  ctx.fillRect(px + 7, py + 17, 26, 20);
  ctx.fillStyle = '#3d2817';
  ctx.fillRect(px + 16, py + 25, 8, 12);
  ctx.fillStyle = '#ffe58f';
  ctx.fillRect(px + 9, py + 20, 5, 5);
  ctx.fillRect(px + 26, py + 20, 5, 5);
}

function drawBiomeProp(propType, px, py, accent, timeSec) {
  switch (propType) {
    case 'tree':
      ctx.fillStyle = '#5c3c24';
      ctx.fillRect(px + 15, py + 24, 10, 14);
      ctx.fillStyle = '#1f4d32';
      ctx.fillRect(px + 6, py + 8, 28, 18);
      ctx.fillStyle = '#387d4e';
      ctx.fillRect(px + 10, py + 4, 20, 14);
      break;
    case 'crystal':
      ctx.fillStyle = '#352a69';
      ctx.fillRect(px + 8, py + 26, 24, 10);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(px + 20, py + 4);
      ctx.lineTo(px + 32, py + 26);
      ctx.lineTo(px + 8, py + 26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffffaa';
      ctx.fillRect(px + 18, py + 11, 3, 10);
      break;
    case 'mushroom':
      ctx.fillStyle = '#d8d4ba';
      ctx.fillRect(px + 16, py + 20, 8, 16);
      ctx.fillStyle = '#2d8a6e';
      ctx.fillRect(px + 7, py + 9, 26, 13);
      ctx.fillStyle = accent;
      ctx.fillRect(px + 11, py + 12, 5, 5);
      ctx.fillRect(px + 23, py + 14, 4, 4);
      break;
    case 'rock':
      ctx.fillStyle = '#3b2525';
      ctx.fillRect(px + 6, py + 14, 28, 22);
      ctx.fillStyle = '#633c3c';
      ctx.fillRect(px + 10, py + 10, 18, 14);
      ctx.fillStyle = accent;
      ctx.fillRect(px + 16, py + 18, 6, 4);
      break;
    case 'coral':
      ctx.fillStyle = '#d95b85';
      ctx.fillRect(px + 10, py + 16, 6, 20);
      ctx.fillRect(px + 22, py + 12, 6, 24);
      ctx.fillStyle = accent;
      ctx.fillRect(px + 14, py + 10, 12, 8);
      break;
    case 'totem':
      ctx.fillStyle = '#8f7247';
      ctx.fillRect(px + 10, py + 6, 20, 30);
      ctx.fillStyle = '#332515';
      ctx.fillRect(px + 13, py + 12, 5, 4);
      ctx.fillRect(px + 22, py + 12, 5, 4);
      ctx.fillStyle = accent;
      ctx.fillRect(px + 14, py + 22, 12, 4);
      break;
    case 'pine':
      ctx.fillStyle = '#5c4128';
      ctx.fillRect(px + 16, py + 28, 8, 10);
      ctx.fillStyle = '#265952';
      ctx.fillRect(px + 6, py + 18, 28, 12);
      ctx.fillStyle = '#387d73';
      ctx.fillRect(px + 10, py + 9, 20, 11);
      ctx.fillStyle = '#eff7ff';
      ctx.fillRect(px + 13, py + 5, 14, 5);
      break;
    case 'gear': {
      ctx.fillStyle = '#876938';
      ctx.beginPath();
      ctx.arc(px + 20, py + 20, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#222833';
      ctx.beginPath();
      ctx.arc(px + 20, py + 20, 5, 0, Math.PI * 2);
      ctx.fill();
      const pulse = Math.sin(timeSec * 3) > 0 ? accent : '#b38d4c';
      ctx.fillStyle = pulse;
      ctx.fillRect(px + 18, py + 4, 4, 5);
      ctx.fillRect(px + 18, py + 31, 4, 5);
      ctx.fillRect(px + 4, py + 18, 5, 4);
      ctx.fillRect(px + 31, py + 18, 5, 4);
      break;
    }
    case 'bookshelf':
      ctx.fillStyle = '#52341f';
      ctx.fillRect(px + 5, py + 5, 30, 32);
      ctx.fillStyle = '#8f3f65';
      ctx.fillRect(px + 8, py + 9, 6, 10);
      ctx.fillStyle = '#4f8fba';
      ctx.fillRect(px + 16, py + 9, 6, 10);
      ctx.fillStyle = accent;
      ctx.fillRect(px + 24, py + 9, 7, 10);
      ctx.fillStyle = '#d9b566';
      ctx.fillRect(px + 8, py + 23, 23, 9);
      break;
    case 'pillar':
      ctx.fillStyle = '#aebde0';
      ctx.fillRect(px + 11, py + 6, 18, 30);
      ctx.fillStyle = '#f2c968';
      ctx.fillRect(px + 8, py + 5, 24, 5);
      ctx.fillRect(px + 8, py + 32, 24, 5);
      break;
    default:
      break;
  }
}

function drawIslandMap(nowMs) {
  const island = islands[currentMapIndex];
  const t = island.theme;
  const timeSec = nowMs / 1000;
  const isSolved = done.includes(currentMapIndex);
  const hasClue = cluesFound.includes(currentMapIndex);
  const zoneOpen = isZoneBarrierOpen(currentMapIndex);
  const reachable = els.modal.hidden && els.dialogueBox.hidden
    ? getReachableTiles(currentMapIndex, player.x, player.y, movesLeft)
    : new Map();

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const ch = getTile(currentMapIndex, x, y);
      const px = x * TILE;
      const py = y * TILE;

      ctx.fillStyle = (x + y) % 2 === 0 ? t.floor : t.floorAlt;
      ctx.fillRect(px, py, TILE, TILE);

      if (ch === ',' || ch === 'S' || ch === 'E' || ch === 'M' || ch === 'B') {
        ctx.fillStyle = t.path;
        ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
      } else if (ch === '#') {
        ctx.fillStyle = t.wall;
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = t.wallTop;
        ctx.fillRect(px + 2, py + 2, TILE - 4, 12);
      } else if (ch === '~') {
        const wave = Math.sin(timeSec * 2.5 + x * 0.7 + y * 0.5) > 0;
        ctx.fillStyle = t.hazard;
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = t.hazardAlt;
        ctx.fillRect(px + (wave ? 6 : 12), py + 12, 16, 4);
        ctx.fillRect(px + (wave ? 16 : 8), py + 26, 14, 4);
      } else if (ch === 'T') {
        drawBiomeProp(t.propType, px, py, t.accent, timeSec);
      } else if (ch === 'H') {
        drawHouse(px, py, t);
      } else if (ch === 'Z') {
        if (zoneOpen) {
          ctx.fillStyle = t.path;
          ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
          ctx.strokeStyle = '#6ef0bd77';
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 5, py + 5, TILE - 10, TILE - 10);
        } else {
          ctx.fillStyle = '#522229';
          ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
          ctx.strokeStyle = '#ff7b7b';
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 4, py + 4, TILE - 8, TILE - 8);
          ctx.textAlign = 'center';
          ctx.font = '20px Arial, sans-serif';
          ctx.fillText('🚧', px + 20, py + 27);
        }
      }

      if (reachable.has(`${x},${y}`)) {
        ctx.fillStyle = '#6ef0bd26';
        ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
        ctx.strokeStyle = '#6ef0bd99';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 3, py + 3, TILE - 6, TILE - 6);
      }

      if (ch === 'P') {
        const glow = 0.5 + 0.5 * Math.sin(timeSec * 4);
        ctx.fillStyle = isSolved ? '#b58d2d' : '#253759';
        ctx.fillRect(px + 4, py + 4, TILE - 8, TILE - 8);
        ctx.strokeStyle = isSolved ? '#ffe47a' : t.accent;
        ctx.lineWidth = 2 + glow * 1.5;
        ctx.strokeRect(px + 5, py + 5, TILE - 10, TILE - 10);
        ctx.textAlign = 'center';
        ctx.font = '22px Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(isSolved ? '⭐' : '✨', px + 20, py + 28);
      } else if (ch === 'C') {
        ctx.fillStyle = hasClue ? '#274d44' : '#3d335c';
        ctx.fillRect(px + 6, py + 6, TILE - 12, TILE - 12);
        ctx.strokeStyle = hasClue ? '#6ef0bd' : '#ffd166';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 6, py + 6, TILE - 12, TILE - 12);
        ctx.textAlign = 'center';
        ctx.font = '20px Arial, sans-serif';
        ctx.fillText('📜', px + 20, py + 27);
      } else if (ch === 'E') {
        ctx.strokeStyle = '#73d2ff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px + 20, py + 20, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '20px Arial, sans-serif';
        ctx.fillText('🌀', px + 20, py + 27);
      }
    }
  }

  // Hostile fantasy beasts (M)
  mapBeasts.forEach(b => {
    if (isBeastDefeated(currentMapIndex, b.x, b.y)) return;
    const px = b.x * TILE;
    const py = b.y * TILE;
    ctx.fillStyle = '#401822';
    ctx.beginPath();
    ctx.arc(px + 20, py + 21, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff7b7b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(b.icon, px + 20, py + 27);
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillStyle = '#ffd1d1';
    ctx.fillText(`⚔️${b.curHp}`, px + 20, py + 9);
  });

  // Minibosses (B)
  mapMinibosses.forEach(boss => {
    if (isBossCleared(currentMapIndex, boss.index)) return;
    const px = boss.x * TILE;
    const py = boss.y * TILE;
    ctx.fillStyle = '#331c4a';
    ctx.beginPath();
    ctx.arc(px + 20, py + 21, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '21px Arial, sans-serif';
    ctx.fillText(boss.icon, px + 20, py + 28);
    ctx.font = '12px Arial, sans-serif';
    ctx.fillText('👑', px + 31, py + 11);
  });

  // NPCs
  mapNpcs.forEach(npc => {
    const px = npc.x * TILE;
    const py = npc.y * TILE;
    ctx.fillStyle = '#1b2b4a';
    ctx.beginPath();
    ctx.arc(px + 20, py + 22, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#78e3ff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(npc.icon, px + 20, py + 28);
    ctx.font = '11px Arial, sans-serif';
    ctx.fillText('💬', px + 31, py + 11);
  });

  // Friendly animals
  mapAnimals.forEach(ani => {
    const ax = ani.vx * TILE + 20;
    const ay = ani.vy * TILE + 24;
    ctx.textAlign = 'center';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(ani.icon, ax, ay);
  });

  // Ambient biome particles
  particles.forEach(p => {
    const py = t.ambient === 'bubbles' || t.ambient === 'embers'
      ? (p.y - timeSec * 28 * p.speed + canvas.height * 10) % canvas.height
      : (p.y + timeSec * 22 * p.speed) % canvas.height;
    const px = (p.x + Math.sin(timeSec * 1.5 + p.phase) * 14 + canvas.width) % canvas.width;
    ctx.fillStyle = t.ambient === 'snow' ? '#ffffffaa' : `${t.accent}99`;
    ctx.fillRect(px, py, 4, 4);
  });

  // Hero sprite
  const hx = player.vx * TILE + TILE / 2;
  const hy = player.vy * TILE + TILE / 2;
  ctx.fillStyle = '#08101c99';
  ctx.beginPath();
  ctx.ellipse(hx, hy + 13, 13, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#151e34';
  ctx.beginPath();
  ctx.arc(hx, hy, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = movesLeft > 0 ? t.accent : '#ffd166';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = '21px Arial, sans-serif';
  ctx.fillText(chars[character].icon, hx, hy + 7);

  ctx.fillStyle = '#0b1020cc';
  ctx.fillRect(10, 8, 560, 26);
  ctx.textAlign = 'left';
  ctx.fillStyle = t.accent;
  ctx.font = 'bold 12px Inter, sans-serif';
  ctx.fillText(
    `${island.icon} ${island.name.toUpperCase()} (${island.biome}) • Turno ${turnNumber} • Pasos: ${movesLeft}/2 • ❤️ ${hp}/${maxHp}`,
    18,
    25
  );
}

function startBeastCombat(beast, logMsg = '') {
  combatState = { beast };
  const actions = ['⚔️ Atacar', '🛡️ Defender (+1 ❤️)'];
  if (potions > 0) actions.push(`🧪 Poción (${potions})`);
  actions.push('🏃 Huir');

  const intro = logMsg || `¡${beast.name} bloquea el camino!\nRecompensa al vencer: +${beast.coins} 🪙 Oro.`;
  const statsLine = `\n\nTu Vida: ❤️ ${hp}/${maxHp} (⚔️ ${getTotalAtk()} • 🛡️ ${getTotalDef()}) | Enemigo: ❤️ ${beast.curHp}/${beast.hp} (⚔️ ${beast.atk})`;

  showDialogue(
    `⚔️ Combate: ${beast.icon} ${beast.name}`,
    intro + statsLine,
    actions,
    choice => handleCombatChoice(choice)
  );
}

function handleCombatChoice(choice) {
  if (!combatState) return;
  const { beast } = combatState;

  if (choice.startsWith('🏃')) {
    closeDialogue();
    els.status.textContent = `Te retiraste del combate contra ${beast.name}.`;
    return;
  }

  let log = '';
  let defending = false;

  if (choice.startsWith('⚔️')) {
    const crit = character === 0 && Math.random() < 0.25 ? 2 : 0;
    const dmg = Math.max(1, getTotalAtk() + crit);
    beast.curHp = Math.max(0, beast.curHp - dmg);
    log = crit > 0
      ? `💥 ¡Golpe crítico de Ari! Infliges ${dmg} de daño.`
      : `⚔️ Atacas e infliges ${dmg} de daño a ${beast.name}.`;
  } else if (choice.startsWith('🛡️')) {
    defending = true;
    const healAmt = 1 + (character === 2 ? 2 : 0);
    hp = Math.min(maxHp, hp + healAmt);
    log = `🛡️ Adoptas guardia defensiva y recuperas +${healAmt} ❤️.`;
  } else if (choice.startsWith('🧪')) {
    if (potions > 0) {
      potions -= 1;
      hp = Math.min(maxHp, hp + 10);
      save();
      log = `🧪 Bebes una poción y recuperas +10 ❤️ de Vida.`;
    }
  }

  // Check beast defeated
  if (beast.curHp <= 0) {
    if (!beastsDefeated[currentMapIndex]) beastsDefeated[currentMapIndex] = [];
    const bid = getBeastId(beast.x, beast.y);
    if (!beastsDefeated[currentMapIndex].includes(bid)) {
      beastsDefeated[currentMapIndex].push(bid);
    }
    coins += beast.coins;
    score += 25;
    const zoneJustOpened = isZoneBarrierOpen(currentMapIndex) && beast.x < getZoneGateCol(currentMapIndex);
    save();
    updateUI();
    combatState = null;

    const extra = zoneJustOpened
      ? '\n\n🚧➡️🔓 ¡Has derrotado a todas las bestias del sector! La barrera del mapa se ha abierto.'
      : '';
    showDialogue(
      `🏆 ¡Victoria sobre ${beast.name}!`,
      `${log}\n\nObtienes +${beast.coins} 🪙 monedas de oro y +25 pts.${extra}`
    );
    return;
  }

  // Enemy counterattack
  const rawEnemyDmg = beast.atk - getTotalDef() - (defending ? 2 : 0);
  const enemyDmg = Math.max(1, rawEnemyDmg);
  hp = Math.max(0, hp - enemyDmg);
  log += `\n💥 ${beast.name} contraataca y te hace ${enemyDmg} de daño.`;

  if (hp <= 0) {
    hp = maxHp;
    beast.curHp = beast.hp;
    const spawn = findTileInMap(currentMapIndex, 'S');
    player.x = spawn.x;
    player.y = spawn.y;
    player.vx = spawn.x;
    player.vy = spawn.y;
    movesLeft = MAX_MOVES_PER_TURN;
    save();
    updateUI();
    combatState = null;
    showDialogue(
      '💫 Derrotado',
      `${log}\n\nCaíste en combate, pero regresas a la entrada del reino con tu Vida restaurada (${hp}/${maxHp}). ¡Mejora tu equipo en ⚔️ Forja!`
    );
    return;
  }

  save();
  updateUI();
  startBeastCombat(beast, log);
}

function startMinibossRiddle(boss) {
  showDialogue(
    `👑 Minijefe: ${boss.icon} ${boss.name}`,
    boss.prompt,
    boss.choices,
    choice => {
      if (normalizeAnswer(choice) === normalizeAnswer(boss.answer)) {
        if (!bossesCleared[currentMapIndex]) bossesCleared[currentMapIndex] = [];
        if (!bossesCleared[currentMapIndex].includes(boss.index)) {
          bossesCleared[currentMapIndex].push(boss.index);
        }
        score += 50;
        const rewardSummary = applyReward(boss.reward);
        showDialogue(
          `🎉 ¡${boss.name} superado!`,
          `${boss.reward.text}\n\nRecompensa: ${rewardSummary} • +50 pts\nEl camino hacia adelante está despejado.`
        );
      } else {
        const trapDmg = Math.max(1, 2 - Math.floor(getTotalDef() / 2));
        hp = Math.max(1, hp - trapDmg);
        save();
        updateUI();
        showDialogue(
          `⚡ ${boss.name} rechaza tu respuesta`,
          `«Incorrecto. El sello rúnico te golpea (-${trapDmg} ❤️). Piénsalo de nuevo e inténtalo otra vez.»`
        );
      }
    }
  );
}

function interactAtTile(tx, ty) {
  const island = islands[currentMapIndex];
  const ch = getTile(currentMapIndex, tx, ty);

  const animal = mapAnimals.find(a => a.x === tx && a.y === ty);
  if (animal) {
    showDialogue(`${animal.icon} ${animal.name}`, animal.text);
    return true;
  }

  if (ch === 'M' && !isBeastDefeated(currentMapIndex, tx, ty)) {
    const beast = mapBeasts.find(b => b.x === tx && b.y === ty);
    if (beast) startBeastCombat(beast);
    return true;
  }

  if (ch === 'B') {
    const boss = mapMinibosses.find(b => b.x === tx && b.y === ty);
    if (boss && !isBossCleared(currentMapIndex, boss.index)) {
      startMinibossRiddle(boss);
      return true;
    }
  }

  if (ch === 'Z' && !isZoneBarrierOpen(currentMapIndex)) {
    const rem = getRemainingZoneBeasts(currentMapIndex);
    showDialogue(
      '🚧 Barrera de Bestias',
      `Esta parte del mapa está sellada por magia salvaje.\nDerrota a las ${rem} bestia(s) fantástica(s) del sector oeste para abrir el paso.`
    );
    return true;
  }

  if (ch === 'H') {
    const house = mapHouses.find(h => h.x === tx && h.y === ty);
    showDialogue('🏠 Posada / Cabaña Medieval', house ? house.text : 'Un refugio medieval.');
    return true;
  }

  if (ch === 'N') {
    const npc = mapNpcs.find(n => n.x === tx && n.y === ty);
    if (npc) showDialogue(`${npc.icon} ${npc.name}`, npc.text);
    return true;
  }

  if (ch === 'C') {
    if (!cluesFound.includes(currentMapIndex)) {
      cluesFound.push(currentMapIndex);
      save();
      updateUI();
    }
    showDialogue('📜 Tablilla antigua', island.tabletTip);
    return true;
  }

  if (ch === 'P') {
    closeDialogue();
    openPuzzle(currentMapIndex);
    return true;
  }

  if (ch === 'E') {
    exitToWorld();
    return true;
  }

  return false;
}

function findBestAdjacentInteraction(px, py) {
  const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dx, dy] of dirs) {
    const tx = px + dx;
    const ty = py + dy;
    const hasAnimal = mapAnimals.some(a => a.x === tx && a.y === ty);
    const ch = getTile(currentMapIndex, tx, ty);
    const isActiveBeast = ch === 'M' && !isBeastDefeated(currentMapIndex, tx, ty);
    const isActiveBoss = ch === 'B' && !isBossCleared(currentMapIndex, getBossIndexAt(currentMapIndex, tx, ty));
    if (
      hasAnimal ||
      isActiveBeast ||
      isActiveBoss ||
      ch === 'H' ||
      ch === 'N' ||
      (ch === 'Z' && !isZoneBarrierOpen(currentMapIndex)) ||
      ch === 'C' ||
      ch === 'P' ||
      ch === 'E'
    ) {
      return { tx, ty };
    }
  }
  return null;
}

function tryStep(dx, dy) {
  if (viewMode !== 'island' || !els.modal.hidden || !els.dialogueBox.hidden) return;

  if (movesLeft <= 0) {
    els.status.textContent = 'Sin pasos (0/2). Pulsa Espacio o «⏭️ Turno» para avanzar.';
    updateUI();
    return;
  }

  const nx = player.x + dx;
  const ny = player.y + dy;
  if (!isWalkable(currentMapIndex, nx, ny)) {
    const ch = getTile(currentMapIndex, nx, ny);
    if (ch === 'H' || ch === 'N' || ch === 'Z' || ch === 'M' || ch === 'B') {
      interactAtTile(nx, ny);
    }
    return;
  }

  const blockingAni = mapAnimals.find(a => a.x === nx && a.y === ny);
  if (blockingAni) {
    blockingAni.x = player.x;
    blockingAni.y = player.y;
  }

  player.path = [];
  player.pendingInteract = null;
  player.x = nx;
  player.y = ny;
  movesLeft -= 1;

  const ch = getTile(currentMapIndex, nx, ny);
  if (ch === 'C' || ch === 'P' || ch === 'E') {
    interactAtTile(nx, ny);
  } else if (movesLeft === 0) {
    els.status.textContent = 'Turno completado (0/2 pasos). Pulsa Espacio o «⏭️ Turno».';
  }

  updateUI();
}

function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) * canvas.width) / rect.width,
    y: ((e.clientY - rect.top) * canvas.height) / rect.height
  };
}

function findIslandAt(x, y) {
  return positions.findIndex(p => Math.hypot(p[0] - x, p[1] - y) < 70);
}

canvas.addEventListener('mousemove', e => {
  const { x, y } = getCanvasCoords(e);
  if (viewMode === 'world') {
    const idx = findIslandAt(x, y);
    canvas.style.cursor = idx >= 0 ? (idx <= unlocked ? 'pointer' : 'not-allowed') : 'default';
    hoveredIsland = idx;
  } else {
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    const ch = getTile(currentMapIndex, tx, ty);
    const isInteractiveSolid = ch === 'H' || ch === 'N' || ch === 'Z' || ch === 'M' || ch === 'B';
    canvas.style.cursor = isWalkable(currentMapIndex, tx, ty) || isInteractiveSolid ? 'pointer' : 'not-allowed';
  }
});

canvas.addEventListener('mouseleave', () => {
  hoveredIsland = -1;
  canvas.style.cursor = 'default';
});

canvas.addEventListener('click', e => {
  const { x, y } = getCanvasCoords(e);
  if (viewMode === 'world') {
    const idx = findIslandAt(x, y);
    if (idx < 0) return;
    if (idx <= unlocked) enterIsland(idx);
    else els.status.textContent = `🔒 ${islands[idx].name} bloqueado: conquista el reino ${idx} primero.`;
    return;
  }

  if (!els.dialogueBox.hidden) return;

  const tx = Math.floor(x / TILE);
  const ty = Math.floor(y / TILE);
  const dist = Math.abs(tx - player.x) + Math.abs(ty - player.y);
  const targetChar = getTile(currentMapIndex, tx, ty);
  const hasAnimal = mapAnimals.some(a => a.x === tx && a.y === ty);
  const isSolidInteractable = !isWalkable(currentMapIndex, tx, ty) && (
    targetChar === 'H' ||
    targetChar === 'N' ||
    targetChar === 'Z' ||
    targetChar === 'M' ||
    targetChar === 'B'
  );

  if (dist <= 1 && (isSolidInteractable || hasAnimal || targetChar === 'P' || targetChar === 'C' || targetChar === 'E')) {
    if (dist === 0 || isSolidInteractable || hasAnimal) {
      interactAtTile(tx, ty);
      return;
    }
  }

  if (movesLeft <= 0) {
    els.status.textContent = 'Sin pasos (0/2). Pulsa Espacio o «⏭️ Turno» para continuar.';
    return;
  }

  if (isSolidInteractable) {
    const adjPath = findAdjacentWalkablePath(currentMapIndex, player.x, player.y, tx, ty);
    if (!adjPath || adjPath.length === 0 || adjPath.length > movesLeft) {
      els.status.textContent = 'Solo puedes avanzar hasta 2 casilleros por turno para acercarte.';
      return;
    }
    player.path = adjPath;
    player.pendingInteract = { tx, ty };
    return;
  }

  if (!isWalkable(currentMapIndex, tx, ty)) {
    els.status.textContent = 'Ese obstáculo bloquea el paso.';
    return;
  }

  const path = findPath(currentMapIndex, player.x, player.y, tx, ty);
  if (path.length === 0) return;
  if (path.length > movesLeft) {
    els.status.textContent = `Solo puedes avanzar ${movesLeft} casillero(s) este turno (casillas resaltadas en verde).`;
    return;
  }

  player.path = path;
  player.pendingInteract = targetChar === 'P' || targetChar === 'C' || targetChar === 'E' ? { tx, ty } : null;
});

function closePuzzleModal() {
  stopBonusTimer();
  els.modal.hidden = true;
}

function renderSequencePuzzle(island) {
  const available = island.choices.filter(item => !puzzleState.sequenceOrder.includes(item));
  els.puzzleArea.innerHTML = `
    <label>Tu orden (de menor a mayor):</label>
    <div class="sequence-slot" id="seqPicked">
      ${
        puzzleState.sequenceOrder.length
          ? puzzleState.sequenceOrder
              .map(
                (item, idx) =>
                  `<button type="button" class="tile selected" data-remove="${idx}">${idx + 1}. ${item} ✕</button>`
              )
              .join('')
          : '<span class="muted">Haz clic en las fichas de abajo en orden...</span>'
      }
    </div>
    <div class="sequence" role="group" aria-label="Fichas disponibles">
      ${available
        .map(item => `<button type="button" class="tile" data-pick="${item}">${item}</button>`)
        .join('')}
    </div>
    <div class="sequence-hint">Haz clic en una ficha para añadirla o en una elegida para quitarla.</div>
  `;

  els.puzzleArea.querySelectorAll('[data-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (puzzleState.solved) return;
      puzzleState.sequenceOrder.push(btn.dataset.pick);
      renderSequencePuzzle(island);
    });
  });

  els.puzzleArea.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (puzzleState.solved) return;
      const idx = Number(btn.dataset.remove);
      puzzleState.sequenceOrder.splice(idx, 1);
      renderSequencePuzzle(island);
    });
  });
}

function openPuzzle(i) {
  const island = islands[i];
  const alreadyDone = done.includes(i);

  puzzleState = {
    islandIndex: i,
    solved: false,
    selectedChoice: '',
    sequenceOrder: [],
    hintsUsed: 0,
    wrongAttempts: 0,
    shieldUsed: false,
    timeLeft: 0,
    timerId: null
  };

  els.puzzleTag.textContent = `ALTAR ${i + 1} DE ${islands.length} • ${island.biome.toUpperCase()}`;
  els.puzzleTitle.textContent = `${island.name} ${island.icon}`;
  els.puzzleDesc.textContent = island.question;

  els.checkBtn.textContent = 'Comprobar respuesta';
  els.checkBtn.disabled = false;
  els.hintBtn.disabled = false;
  setFeedback(alreadyDone ? 'Ya conquistaste este reino, pero puedes volver a resolver el altar.' : '');

  if (island.mode === 'choice') {
    const isEmojiOnly = island.choices.every(c => c.length <= 2);
    els.puzzleArea.innerHTML = `
      <div class="choicegrid" role="group" aria-label="Opciones de respuesta">
        ${island.choices
          .map(
            choice =>
              `<button type="button" class="choice ${isEmojiOnly ? 'emoji-choice' : ''}" data-choice="${choice}">${choice}</button>`
          )
          .join('')}
      </div>
    `;
    els.puzzleArea.querySelectorAll('[data-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (puzzleState.solved) return;
        puzzleState.selectedChoice = btn.dataset.choice;
        els.puzzleArea.querySelectorAll('[data-choice]').forEach(b => b.classList.remove('chosen'));
        btn.classList.add('chosen');
      });
    });
  } else if (island.mode === 'sequence') {
    renderSequencePuzzle(island);
  } else {
    els.puzzleArea.innerHTML = `
      <label for="answer">Tu respuesta</label>
      <input id="answer" class="answer" autocomplete="off" placeholder="Escribe tu respuesta y pulsa Enter...">
    `;
    const input = document.getElementById('answer');
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        els.checkBtn.click();
      }
    });
  }

  els.checkBtn.onclick = () => {
    if (puzzleState.solved) {
      closePuzzleModal();
      els.status.textContent =
        i === islands.length - 1
          ? '¡Has conquistado los Diez Reinos de Pixel Quest! 🏆'
          : `¡${island.name} conquistado! Usa el portal 🌀 o «⬅️ Reino» para ir al siguiente reino.`;
      return;
    }
    checkAnswer(i);
  };

  els.hintBtn.onclick = () => showHint(i);

  els.modal.hidden = false;
  startBonusTimer(i);

  const firstInput = document.getElementById('answer') || els.puzzleArea.querySelector('button');
  if (firstInput) firstInput.focus();
}

function showHint(i) {
  const island = islands[i];
  const isAri = character === 0;
  const isKira = character === 2;

  if (puzzleState.hintsUsed === 0) {
    puzzleState.hintsUsed = 1;
    const costText = isKira ? ' (Kira evita penalización)' : ' (-20 pts de bonus)';
    setFeedback(`💡 Pista: ${island.hint}${done.includes(i) ? '' : costText}`, 'hint');
    if (!isAri) els.hintBtn.disabled = true;
  } else if (isAri && puzzleState.hintsUsed === 1) {
    puzzleState.hintsUsed = 2;
    setFeedback(`🧝 Pista extra de Ari: ${island.extraHint}`, 'hint');
    els.hintBtn.disabled = true;
  } else {
    setFeedback(`💡 Pista: ${island.hint}`, 'hint');
  }
}

function checkAnswer(i) {
  const island = islands[i];
  let normalized = '';

  if (island.mode === 'choice') {
    normalized = normalizeAnswer(puzzleState.selectedChoice);
  } else if (island.mode === 'sequence') {
    if (puzzleState.sequenceOrder.length < island.choices.length) {
      setFeedback('⚠️ Coloca todas las fichas en orden antes de comprobar.', 'err');
      return;
    }
    normalized = puzzleState.sequenceOrder.map(normalizeAnswer).join('|');
  } else {
    normalized = normalizeAnswer(document.getElementById('answer')?.value || '');
  }

  if (!normalized) {
    setFeedback('⚠️ Escribe o selecciona una respuesta primero.', 'err');
    return;
  }

  const accepted = island.answers.map(normalizeAnswer);
  if (accepted.includes(normalized)) {
    puzzleState.solved = true;
    stopBonusTimer();

    const firstTime = !done.includes(i);
    let earned = 0;

    if (firstTime) {
      done.push(i);
      const base = 100;
      const hintPenalty = puzzleState.hintsUsed > 0 && character !== 2 ? 20 : 0;
      const flawlessBonus = puzzleState.wrongAttempts === 0 ? 15 : 0;
      const speedBonus = puzzleState.timeLeft > 0 ? 20 : 0;
      earned = base - hintPenalty + flawlessBonus + speedBonus;
      score += earned;
      coins += 40;
      hp = maxHp;
      unlocked = Math.min(islands.length - 1, Math.max(unlocked, i + 1));
      if (i + 1 <= unlocked && i < islands.length - 1) {
        activeIsland = i + 1;
      }
      save();
      updateUI();
    }

    const msg = firstTime
      ? `✨ ¡Correcto! +${earned} pts, +40 🪙 Oro y conseguiste un fragmento antiguo.`
      : '✨ ¡Correcto! Has vuelto a resolver este altar.';
    setFeedback(msg, 'ok');
    els.checkBtn.textContent = 'Continuar';
    els.hintBtn.disabled = true;
  } else {
    if (character === 1 && !puzzleState.shieldUsed) {
      puzzleState.shieldUsed = true;
      setFeedback('🛡️ Escudo de Bruno: primer fallo protegido (no pierdes el bonus sin fallos).', 'hint');
    } else {
      puzzleState.wrongAttempts += 1;
      setFeedback('❌ Aún no. Prueba otra vez o pide una pista.', 'err');
    }
  }
}

document.addEventListener('keydown', e => {
  if (!els.modal.hidden) {
    if (e.key === 'Escape') closePuzzleModal();
    return;
  }

  if (viewMode !== 'island') return;

  if (!els.dialogueBox.hidden) {
    if (e.key === 'Escape' || (e.key === 'e' || e.key === 'E') && !combatState) {
      e.preventDefault();
      closeDialogue();
    }
    return;
  }

  const keyMap = {
    ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
    ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
  };

  if (keyMap[e.key]) {
    e.preventDefault();
    const [dx, dy] = keyMap[e.key];
    tryStep(dx, dy);
  } else if (e.key === ' ') {
    e.preventDefault();
    advanceTurn();
  } else if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') {
    const target = findBestAdjacentInteraction(player.x, player.y);
    if (target) {
      e.preventDefault();
      interactAtTile(target.tx, target.ty);
    }
  }
});

els.closeDialogue.addEventListener('click', closeDialogue);
els.closeModal.addEventListener('click', closePuzzleModal);
els.modal.addEventListener('click', e => {
  if (e.target === els.modal) closePuzzleModal();
});

els.backMapBtn.addEventListener('click', exitToWorld);
els.nextTurnBtn.addEventListener('click', advanceTurn);

els.mapBtn.addEventListener('click', () => switchSideTab('map'));
els.characterBtn.addEventListener('click', () => switchSideTab('chars'));
els.gearBtn.addEventListener('click', () => switchSideTab('gear'));

els.resetBtn.addEventListener('click', () => {
  const confirmed = window.confirm('¿Seguro que quieres reiniciar todo tu progreso, oro, armas, fragmentos y puntuación?');
  if (!confirmed) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('pixelQuestStateV2');
    localStorage.removeItem('pixelQuestStateV1');
    localStorage.removeItem('pqUnlocked');
    localStorage.removeItem('pqDone');
    localStorage.removeItem('pqScore');
    localStorage.removeItem('pqChar');
  } catch {
    // Ignore storage errors
  }
  unlocked = 0;
  done = [];
  cluesFound = [];
  beastsDefeated = {};
  bossesCleared = {};
  score = 0;
  character = 0;
  coins = 20;
  hp = 12;
  maxHp = 12;
  baseAtk = 3;
  baseDef = 1;
  weaponId = 'wood_dagger';
  potions = 1;
  activeIsland = 0;
  closePuzzleModal();
  exitToWorld();
  els.status.textContent = 'Progreso reiniciado. ¡Nueva aventura medieval lista!';
});

let lastFrame = 0;
function loop(nowMs) {
  const dt = Math.min(0.05, (nowMs - lastFrame) / 1000 || 0.016);
  lastFrame = nowMs;

  if (viewMode === 'island') {
    if (player.path.length > 0 && els.modal.hidden && els.dialogueBox.hidden) {
      player.stepClock += dt;
      if (player.stepClock >= 0.095) {
        player.stepClock = 0;
        const next = player.path.shift();
        const blockingAni = mapAnimals.find(a => a.x === next.x && a.y === next.y);
        if (blockingAni) {
          blockingAni.x = player.x;
          blockingAni.y = player.y;
        }
        player.x = next.x;
        player.y = next.y;
        movesLeft = Math.max(0, movesLeft - 1);
        updateUI();
        if (player.path.length === 0 && player.pendingInteract) {
          const target = player.pendingInteract;
          player.pendingInteract = null;
          interactAtTile(target.tx, target.ty);
        }
      }
    }
    player.vx += (player.x - player.vx) * Math.min(1, dt * 16);
    player.vy += (player.y - player.vy) * Math.min(1, dt * 16);
    mapAnimals.forEach(ani => {
      ani.vx += (ani.x - ani.vx) * Math.min(1, dt * 10);
      ani.vy += (ani.y - ani.vy) * Math.min(1, dt * 10);
    });
    drawIslandMap(nowMs);
  } else {
    drawWorldMap();
  }

  requestAnimationFrame(loop);
}

updateUI();
requestAnimationFrame(loop);
