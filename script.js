const BASES = [
  { name: "Administrator's Tower", aspect: 'Cunning', image: 'bases/administrator-s-tower.webp' },
  { name: 'Aldhani Garrison', aspect: 'Command', image: 'bases/aldhani-garrison.webp' },
  { name: 'Alliance Outpost', aspect: 'Vigilance', image: 'bases/alliance-outpost.webp' },
  { name: 'Amnesty Housing', aspect: 'Cunning', image: 'bases/amnesty-housing.webp' },
  { name: 'Ancient Henge', aspect: 'Aggression', image: 'bases/ancient-henge.webp' },
  { name: 'Canto Bight', aspect: 'Cunning', image: 'bases/canto-bight.webp' },
  { name: 'Capital City', aspect: 'Vigilance', image: 'bases/capital-city.webp' },
  { name: 'Catacombs of Cadera', aspect: 'Aggression', image: 'bases/catacombs-of-cadera.webp' },
  { name: 'Chopper Base', aspect: 'Cunning', image: 'bases/chopper-base.webp' },
  { name: 'Citadel Research Center', aspect: 'Cunning', image: 'bases/citadel-research-center.webp' },
  { name: 'City in the Clouds', aspect: 'Vigilance', image: 'bases/city-in-the-clouds.webp' },
  { name: 'Coaxium Mine', aspect: 'Vigilance', image: 'bases/coaxium-mine.webp' },
  { name: 'Colossus', aspect: 'Vigilance', image: 'bases/colossus.webp' },
  { name: 'Command Center', aspect: 'Command', image: 'bases/command-center.webp' },
  { name: 'Contested Caverns', aspect: 'Aggression', image: 'bases/contested-caverns.webp' },
  { name: 'Coronet City', aspect: 'Cunning', image: 'bases/coronet-city.webp' },
  { name: 'Crystal Caves', aspect: 'Cunning', image: 'bases/crystal-caves.webp' },
  { name: 'Dagobah Swamp', aspect: 'Vigilance', image: 'bases/dagobah-swamp.webp' },
  { name: "Daimyo's Palace", aspect: 'Vigilance', image: 'bases/daimyo-s-palace.webp' },
  { name: 'Data Vault', aspect: 'Command', image: 'bases/data-vault.webp' },
  { name: 'Death Watch Hideout', aspect: 'Aggression', image: 'bases/death-watch-hideout.webp' },
  { name: "Dooku's Palace", aspect: 'Command', image: 'bases/dooku-s-palace.webp' },
  { name: 'Dragonsnake Bog', aspect: 'Aggression', image: 'bases/dragonsnake-bog.webp' },
  { name: 'Droid Manufactory', aspect: 'Command', image: 'bases/droid-manufactory.webp' },
  { name: 'Echo Base', aspect: 'Command', image: 'bases/echo-base.webp' },
  { name: 'Echo Caverns', aspect: 'Cunning', image: 'bases/echo-caverns.webp' },
  { name: "Emperor's Observatory", aspect: 'Cunning', image: 'bases/emperor-s-observatory.webp' },
  { name: "Emperor's Throne Room", aspect: 'Command', image: 'bases/emperor-s-throne-room.webp' },
  { name: 'Energy Conversion Lab', aspect: 'Command', image: 'bases/energy-conversion-lab.webp' },
  { name: "Executioner's Arena", aspect: 'Aggression', image: 'bases/executioner-s-arena.webp' },
  { name: 'First Battle Memorial', aspect: 'Vigilance', image: 'bases/first-battle-memorial.webp' },
  { name: 'Fortress of the Great Mothers', aspect: 'Vigilance', image: 'bases/fortress-of-the-great-mothers.webp' },
  { name: 'Fortress Vader', aspect: 'Aggression', image: 'bases/fortress-vader.webp' },
  { name: 'Forward Command Post', aspect: 'Vigilance', image: 'bases/forward-command-post.webp' },
  { name: 'Freetown', aspect: 'Cunning', image: 'bases/freetown.webp' },
  { name: 'Great Pit of Carkoon', aspect: 'Command', image: 'bases/great-pit-of-carkoon.webp' },
  { name: 'Imperial Command Complex', aspect: 'Command', image: 'bases/imperial-command-complex.webp' },
  { name: 'Imperial Prison Complex', aspect: 'Aggression', image: 'bases/imperial-prison-complex.webp' },
  { name: "Jabba's Palace", aspect: 'Cunning', image: 'bases/jabba-s-palace.webp' },
  { name: 'Jedha City', aspect: 'Cunning', image: 'bases/jedha-city.webp' },
  { name: 'Jedi Temple', aspect: 'Command', image: 'bases/jedi-temple.webp' },
  { name: 'KCM Mining Facility', aspect: 'Aggression', image: 'bases/kcm-mining-facility.webp' },
  { name: 'Kestro City', aspect: 'Aggression', image: 'bases/kestro-city.webp' },
  { name: 'Kryze Castle', aspect: 'Command', image: 'bases/kryze-castle.webp' },
  { name: 'Lair of Grievous', aspect: 'Command', image: 'bases/lair-of-grievous.webp' },
  { name: 'Lake Country', aspect: 'Neutral', image: 'bases/lake-country.webp' },
  { name: 'Level 1313', aspect: 'Cunning', image: 'bases/level-1313.webp' },
  { name: 'Massassi Temple', aspect: 'Aggression', image: 'bases/massassi-temple.webp' },
  { name: "Maz Kanata's Castle", aspect: 'Command', image: 'bases/maz-kanata-s-castle.webp' },
  { name: 'Mos Eisley', aspect: 'Cunning', image: 'bases/mos-eisley.webp' },
  { name: 'Mount Tantiss', aspect: 'Cunning', image: 'bases/mount-tantiss.webp' },
  { name: 'Mystic Monastery', aspect: 'Command', image: 'bases/mystic-monastery.webp' },
  { name: 'Nabat Village', aspect: 'Cunning', image: 'bases/nabat-village.webp' },
  { name: 'Nadiri Dockyards', aspect: 'Aggression', image: 'bases/nadiri-dockyards.webp' },
  { name: 'Naval Intelligence HQ', aspect: 'Aggression', image: 'bases/naval-intelligence-hq.webp' },
  { name: 'Nevarro City', aspect: 'Command', image: 'bases/nevarro-city.webp' },
  { name: 'Nevarro City, Restored', aspect: 'Vigilance', image: 'bases/nevarro-city-restored.webp' },
  { name: 'Nightsister Lair', aspect: 'Vigilance', image: 'bases/nightsister-lair.webp' },
  { name: 'Partisan Hideout', aspect: 'Cunning', image: 'bases/partisan-hideout.webp' },
  { name: 'Pau City', aspect: 'Vigilance', image: 'bases/pau-city.webp' },
  { name: 'Petranaki Arena', aspect: 'Cunning', image: 'bases/petranaki-arena.webp' },
  { name: 'Pyke Palace', aspect: 'Cunning', image: 'bases/pyke-palace.webp' },
  { name: 'Remnant Science Facility', aspect: 'Vigilance', image: 'bases/remnant-science-facility.webp' },
  { name: 'Remote Village', aspect: 'Vigilance', image: 'bases/remote-village.webp' },
  { name: 'Republic City', aspect: 'Command', image: 'bases/republic-city.webp' },
  { name: 'Resistance Headquarters', aspect: 'Command', image: 'bases/resistance-headquarters.webp' },
  { name: 'Rix Road', aspect: 'Vigilance', image: 'bases/rix-road.webp' },
  { name: 'Security Complex', aspect: 'Vigilance', image: 'bases/security-complex.webp' },
  { name: 'Senate Rotunda', aspect: 'Command', image: 'bases/senate-rotunda.webp' },
  { name: 'Shadow Collective Camp', aspect: 'Aggression', image: 'bases/shadow-collective-camp.webp' },
  { name: 'Shadowed Undercity', aspect: 'Vigilance', image: 'bases/shadowed-undercity.webp' },
  { name: 'Shield Generator Complex', aspect: 'Vigilance', image: 'bases/shield-generator-complex.webp' },
  { name: 'Shipbreaking Yard', aspect: 'Aggression', image: 'bases/shipbreaking-yard.webp' },
  { name: 'Spice Mines', aspect: 'Aggression', image: 'bases/spice-mines.webp' },
  { name: 'Starlight Temple', aspect: 'Command', image: 'bases/starlight-temple.webp' },
  { name: 'Strangled Cliffs', aspect: 'Aggression', image: 'bases/strangled-cliffs.webp' },
  { name: 'Stygeon Spire', aspect: 'Aggression', image: 'bases/stygeon-spire.webp' },
  { name: 'Sundari', aspect: 'Vigilance', image: 'bases/sundari.webp' },
  { name: 'Sundari Palace', aspect: 'Cunning', image: 'bases/sundari-palace.webp' },
  { name: 'Tarkintown', aspect: 'Aggression', image: 'bases/tarkintown.webp' },
  { name: 'Temple of Destruction', aspect: 'Aggression', image: 'bases/temple-of-destruction.webp' },
  { name: 'The Crystal City', aspect: 'Vigilance', image: 'bases/the-crystal-city.webp' },
  { name: 'The Holy City', aspect: 'Cunning', image: 'bases/the-holy-city.webp' },
  { name: 'The Nest', aspect: 'Aggression', image: 'bases/the-nest.webp' },
  { name: 'Theed Palace', aspect: 'Command', image: 'bases/theed-palace.webp' },
  { name: 'Thermal Oscillator', aspect: 'Aggression', image: 'bases/thermal-oscillator.webp' },
  { name: 'Tipoca City', aspect: 'Command', image: 'bases/tipoca-city.webp' },
  { name: 'Tomb of Eilram', aspect: 'Cunning', image: 'bases/tomb-of-eilram.webp' },
  { name: 'Uscru Entertainment District', aspect: 'Vigilance', image: 'bases/uscru-entertainment-district.webp' },
  { name: 'Vergence Temple', aspect: 'Vigilance', image: 'bases/vergence-temple.webp' }
];

const ASPECTS = [
  { name: 'Aggression', color: '#e34d5b', icon: 'Aggression.png' },
  { name: 'Command', color: '#35c878', icon: 'Command.png' },
  { name: 'Vigilance', color: '#4ea4ff', icon: 'Vigilance.png' },
  { name: 'Cunning', color: '#f1c84b', icon: 'Cunning.png' },
  { name: 'Neutral', color: '#aeb5c1', icon: '●' }
];

const BASE_ASPECTS = Object.fromEntries(BASES.map((base) => [base.name, base.aspect]));

const BASE_HEALTH = {
  "Administrator's Tower": 30,
  'Aldhani Garrison': 27,
  'Alliance Outpost': 26,
  'Amnesty Housing': 30,
  'Ancient Henge': 30,
  'Canto Bight': 27,
  'Capital City': 30,
  'Catacombs of Cadera': 30,
  'Chopper Base': 30,
  'Citadel Research Center': 26,
  'City in the Clouds': 30,
  'Coaxium Mine': 27,
  Colossus: 35,
  'Command Center': 30,
  'Contested Caverns': 27,
  'Coronet City': 30,
  'Crystal Caves': 28,
  'Dagobah Swamp': 30,
  "Daimyo's Palace": 27,
  'Data Vault': 33,
  'Death Watch Hideout': 30,
  "Dooku's Palace": 27,
  'Dragonsnake Bog': 30,
  'Droid Manufactory': 24,
  'Echo Base': 30,
  'Echo Caverns': 20,
  "Emperor's Observatory": 30,
  "Emperor's Throne Room": 30,
  'Energy Conversion Lab': 25,
  "Executioner's Arena": 27,
  'First Battle Memorial': 27,
  'Fortress of the Great Mothers': 30,
  'Fortress Vader': 28,
  'Forward Command Post': 20,
  Freetown: 30,
  'Great Pit of Carkoon': 27,
  'Imperial Command Complex': 27,
  'Imperial Prison Complex': 30,
  "Jabba's Palace": 30,
  'Jedha City': 25,
  'Jedi Temple': 28,
  'KCM Mining Facility': 30,
  'Kestro City': 30,
  'Kryze Castle': 30,
  'Lair of Grievous': 30,
  'Lake Country': 34,
  'Level 1313': 30,
  'Massassi Temple': 30,
  "Maz Kanata's Castle": 30,
  'Mos Eisley': 30,
  'Mount Tantiss': 30,
  'Mystic Monastery': 25,
  'Nabat Village': 27,
  'Nadiri Dockyards': 30,
  'Naval Intelligence HQ': 30,
  'Nevarro City': 30,
  'Nevarro City, Restored': 30,
  'Nightsister Lair': 28,
  'Partisan Hideout': 27,
  'Pau City': 26,
  'Petranaki Arena': 26,
  'Pyke Palace': 30,
  'Remnant Science Facility': 30,
  'Remote Village': 30,
  'Republic City': 30,
  'Resistance Headquarters': 30,
  'Rix Road': 30,
  'Security Complex': 25,
  'Senate Rotunda': 30,
  'Shadow Collective Camp': 25,
  'Shadowed Undercity': 28,
  'Shield Generator Complex': 30,
  'Shipbreaking Yard': 26,
  'Spice Mines': 30,
  'Starlight Temple': 28,
  'Strangled Cliffs': 28,
  'Stygeon Spire': 27,
  Sundari: 30,
  'Sundari Palace': 27,
  Tarkintown: 25,
  'Temple of Destruction': 25,
  'The Crystal City': 30,
  'The Holy City': 28,
  'The Nest': 30,
  'Theed Palace': 30,
  'Thermal Oscillator': 27,
  'Tipoca City': 30,
  'Tomb of Eilram': 25,
  'Uscru Entertainment District': 30,
  'Vergence Temple': 25
};

const getBaseHealth = (baseName) => BASE_HEALTH[baseName] || 30;

const EPIC_ACTION_BASES = new Set([
  'Aldhani Garrison',
  'Alliance Outpost',
  'Canto Bight',
  'Citadel Research Center',
  'Coaxium Mine',
  'Contested Caverns',
  "Daimyo's Palace",
  "Dooku's Palace",
  'Energy Conversion Lab',
  "Executioner's Arena",
  'First Battle Memorial',
  'Great Pit of Carkoon',
  'Imperial Command Complex',
  'Jedha City',
  'Partisan Hideout',
  'Security Complex',
  'Shipbreaking Yard',
  'Stygeon Spire',
  'Sundari Palace',
  'Tarkintown'
]);

const FORCE_BASES = new Set([
  'Crystal Caves',
  'Fortress Vader',
  'Jedi Temple',
  'Mystic Monastery',
  'Nightsister Lair',
  'Shadowed Undercity',
  'Starlight Temple',
  'Strangled Cliffs',
  'Temple of Destruction',
  'The Holy City',
  'Tomb of Eilram',
  'Vergence Temple'
]);

const BASE_ABILITY_TEXT = {
  'Aldhani Garrison': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Alliance Outpost': 'Epic Action [defeat a friendly token]: Give an Experience or Shield token to a unit, or create a Credit token.',
  'Canto Bight': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Citadel Research Center': "Epic Action [1 resource]: Return a friendly resource to its owner's hand. If you do, resource the top card of your deck.",
  'Coaxium Mine': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Contested Caverns': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  "Daimyo's Palace": 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  "Dooku's Palace": 'Epic Action: Play a unit from your hand. It costs 1 resource less for each friendly leader unit.',
  'Energy Conversion Lab': 'Epic Action: Play a unit that costs 6 resources or less from your hand. Give it Ambush for this phase.',
  "Executioner's Arena": 'Epic Action: For each friendly leader unit, you may deal 2 damage to a unit.',
  'First Battle Memorial': 'Epic Action: For each friendly leader unit, give an Experience token to a unit.',
  'Great Pit of Carkoon': 'Epic Action [discard a unit from your hand]: Search your deck for a card named The Sarlacc of Carkoon, reveal it, and draw it.',
  'Imperial Command Complex': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Jedha City': 'Epic Action: Give a non-leader unit -4/-0 for this phase.',
  'Partisan Hideout': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Security Complex': 'Epic Action: Give a Shield token to a non-leader unit.',
  'Shipbreaking Yard': 'Epic Action: Discard 3 cards from your deck. You may return a card discarded this way to the top of your deck.',
  'Stygeon Spire': 'Epic Action: Play a card from your hand, ignoring 1 of its Vigilance, Command, Aggression, or Cunning aspect penalties.',
  'Sundari Palace': 'Epic Action: For each friendly leader unit, you may resource a card from your hand and ready it. If you do, defeat that many friendly resources at the start of the regroup phase.',
  'Tarkintown': 'Epic Action: Deal 3 damage to a damaged non-leader unit.',
  'Crystal Caves': 'When a friendly Force unit attacks: The Force is with you.',
  'Fortress Vader': 'When a friendly Force unit attacks: The Force is with you.',
  'Jedi Temple': 'When a friendly Force unit attacks: The Force is with you.',
  'Mystic Monastery': 'Action: The Force is with you. Use this ability no more than 3 times each game.',
  'Nightsister Lair': 'When a friendly Force unit attacks: The Force is with you.',
  'Shadowed Undercity': 'When a friendly Force unit attacks: The Force is with you.',
  'Starlight Temple': 'When a friendly Force unit attacks: The Force is with you.',
  'Strangled Cliffs': 'When a friendly Force unit attacks: The Force is with you.',
  'Temple of Destruction': 'When a friendly unit deals 3 or more combat damage to an enemy base: The Force is with you.',
  'The Holy City': 'When a friendly Force unit attacks: The Force is with you.',
  'Tomb of Eilram': 'Action [exhaust a friendly unit]: The Force is with you.',
  'Vergence Temple': 'When the regroup phase starts: If you control a unit with 4 or more remaining HP, the Force is with you.'
};

const state = {
  mode: 'two-player',
  players: {
    1: { health: getBaseHealth(null), base: null },
    2: { health: getBaseHealth(null), base: null },
    3: { health: getBaseHealth(null), base: null },
    4: { health: getBaseHealth(null), base: null }
  },
  initiativePlayer: 1,
  planPlayer: null,
  epicActionPlayers: {
    1: false,
    2: false,
    3: false,
    4: false
  },
  forcePlayers: {
    1: false,
    2: false,
    3: false,
    4: false
  },
  blastPlayers: {
    1: false,
    2: false,
    3: false,
    4: false
  },
  setupPlayer: 1
};

const baseLookup = Object.fromEntries(BASES.map((base) => [base.name, base]));

const playerIds = () => state.mode === 'twin-suns' ? [1, 2, 3, 4] : [1, 2];

const openAspects = new Set();
let lastAutoOpenedPlayer = null;

function renderBaseSelection() {
  const setupPlayers = playerIds();
  const playerTabs = document.getElementById('setup-player-tabs');
  const categories = document.getElementById('base-categories');

  playerTabs.innerHTML = setupPlayers.map((playerId) => `
    <button class="setup-player-tab${state.setupPlayer === playerId ? ' is-selected' : ''}" data-setup-player="${playerId}" role="tab" aria-selected="${state.setupPlayer === playerId}">
      <span>Player ${playerId}</span>
      <strong class="tab-base-name" data-show-base-name>${state.players[playerId].base || 'Choose a base'}</strong>
    </button>
  `).join('');

  if (state.setupPlayer !== lastAutoOpenedPlayer) {
    const selectedAspect = BASE_ASPECTS[state.players[state.setupPlayer].base];
    if (selectedAspect) openAspects.add(selectedAspect);
    lastAutoOpenedPlayer = state.setupPlayer;
  }

  categories.innerHTML = ASPECTS.map((aspect) => {
    const aspectBases = BASES.filter((base) => BASE_ASPECTS[base.name] === aspect.name);
    const isOpen = openAspects.has(aspect.name);
    return `
      <section class="aspect-section${isOpen ? ' is-open' : ''}" style="--aspect-color: ${aspect.color}">
        <h2 data-aspect-toggle="${aspect.name}" role="button" tabindex="0" aria-expanded="${isOpen}">
          <span>${aspect.name === 'Neutral' ? aspect.icon : `<img src="${aspect.icon}" alt="" />`}</span>${aspect.name}
          <span class="aspect-chevron">›</span>
        </h2>
        <div class="base-card-grid">
          ${aspectBases.map((base) => `
            <button class="base-choice${state.players[state.setupPlayer].base === base.name ? ' is-selected' : ''}" data-base-choice="${base.name}" aria-label="Choose ${base.name}">
              <img src="${base.image}" alt="${base.name} base" />
              ${BASE_ABILITY_TEXT[base.name] ? `<span class="base-info-badge" data-info-base="${base.name}" role="button" tabindex="0" aria-label="Read ${base.name} ability text">i</span>` : ''}
              <span>${base.name}</span>
            </button>
          `).join('')}
        </div>
      </section>
    `;
  }).join('');

  playerTabs.querySelectorAll('[data-setup-player]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.setupPlayer = Number(tab.dataset.setupPlayer);
      renderBaseSelection();
    });
  });

  playerTabs.querySelectorAll('[data-show-base-name]').forEach((nameEl) => {
    nameEl.addEventListener('click', (event) => {
      const tab = nameEl.closest('[data-setup-player]');
      const alreadySelected = tab && Number(tab.dataset.setupPlayer) === state.setupPlayer;
      if (!alreadySelected) return;
      event.stopPropagation();
      showBaseNameOverlay(nameEl.textContent);
    });
  });

  categories.querySelectorAll('[data-aspect-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const aspectName = toggle.dataset.aspectToggle;
      if (openAspects.has(aspectName)) {
        openAspects.delete(aspectName);
      } else {
        openAspects.add(aspectName);
      }
      renderBaseSelection();
    });
  });

  categories.querySelectorAll('[data-base-choice]').forEach((choice) => {
    choice.addEventListener('click', () => {
      state.players[state.setupPlayer].base = choice.dataset.baseChoice;
      state.players[state.setupPlayer].health = getBaseHealth(choice.dataset.baseChoice);
      renderBaseSelection();
    });
  });
}

function renderBaseArt(playerId) {
  const base = baseLookup[state.players[playerId].base] || BASES[0];
  const artElement = document.getElementById(`base-art-${playerId}`);
  const infoBadge = BASE_ABILITY_TEXT[base.name] ? `<span class="base-info-badge" data-info-base="${base.name}" role="button" tabindex="0" aria-label="Read ${base.name} ability text">i</span>` : '';
  artElement.innerHTML = `<img src="${base.image}" alt="${base.name} base artwork" />${infoBadge}`;
  updateEpicTokens();
}

function updateHealthDisplay(playerId) {
  document.getElementById(`health-value-${playerId}`).textContent = state.players[playerId].health;
}

function updateInitiativeTokens() {
  document.querySelectorAll('[data-initiative-player]').forEach((token) => {
    const isActive = Number(token.dataset.initiativePlayer) === state.initiativePlayer;
    token.classList.toggle('is-inactive', !isActive);
    token.setAttribute('aria-pressed', String(isActive));
  });
}

function setInitiativePlayer(playerId) {
  state.initiativePlayer = playerId;
  updateInitiativeTokens();
}

function updatePlanTokens() {
  document.querySelectorAll('[data-plan-player]').forEach((token) => {
    const isActive = Number(token.dataset.planPlayer) === state.planPlayer;
    token.classList.toggle('is-inactive', !isActive);
    token.setAttribute('aria-pressed', String(isActive));
  });
}

function setPlanPlayer(playerId) {
  state.planPlayer = playerId;
  updatePlanTokens();
}

function updateEpicTokens() {
  document.querySelectorAll('[data-epic-player]').forEach((token) => {
    const playerId = Number(token.dataset.epicPlayer);
    const isUsed = state.epicActionPlayers[playerId];
    const hasEpicAction = EPIC_ACTION_BASES.has(state.players[playerId].base);
    const hasForce = FORCE_BASES.has(state.players[playerId].base);
    token.classList.toggle('is-hidden', !hasEpicAction || hasForce);
    token.classList.toggle('is-inactive', !isUsed);
    token.setAttribute('aria-pressed', String(isUsed));
  });

  document.querySelectorAll('[data-force-player]').forEach((token) => {
    const playerId = Number(token.dataset.forcePlayer);
    const hasForce = FORCE_BASES.has(state.players[playerId].base);
    const isUsed = state.forcePlayers[playerId];
    token.classList.toggle('is-hidden', !hasForce);
    token.classList.toggle('is-inactive', !isUsed);
    token.setAttribute('aria-pressed', String(isUsed));
  });
}

function toggleEpicAction(playerId) {
  state.epicActionPlayers[playerId] = !state.epicActionPlayers[playerId];
  updateEpicTokens();
}

function toggleForce(playerId) {
  state.forcePlayers[playerId] = !state.forcePlayers[playerId];
  updateEpicTokens();
}

function updateBlastTokens() {
  document.querySelectorAll('[data-blast-player]').forEach((token) => {
    const isUsed = state.blastPlayers[Number(token.dataset.blastPlayer)];
    token.classList.toggle('is-inactive', !isUsed);
    token.setAttribute('aria-pressed', String(isUsed));
  });
}

function useBlast(playerId) {
  if (state.blastPlayers[playerId]) {
    return;
  }

  state.blastPlayers = { 1: false, 2: false, 3: false, 4: false };
  state.blastPlayers[playerId] = true;
  playerIds().filter((otherPlayerId) => otherPlayerId !== playerId).forEach((otherPlayerId) => {
    state.players[otherPlayerId].health = Math.max(0, state.players[otherPlayerId].health - 1);
    updateHealthDisplay(otherPlayerId);
  });
  updateBlastTokens();
}

function renderPlayer(playerId) {
  updateHealthDisplay(playerId);
  renderBaseArt(playerId);
}

function adjustHealth(playerId, delta) {
  const player = state.players[playerId];
  player.health = Math.min(60, Math.max(0, player.health + delta));
  updateHealthDisplay(playerId);
}

function resetMatch() {
  state.players[1] = { health: getBaseHealth(null), base: null };
  state.players[2] = { health: getBaseHealth(null), base: null };
  state.players[3] = { health: getBaseHealth(null), base: null };
  state.players[4] = { health: getBaseHealth(null), base: null };
  state.initiativePlayer = 1;
  state.planPlayer = null;
  state.epicActionPlayers = { 1: false, 2: false, 3: false, 4: false };
  state.forcePlayers = { 1: false, 2: false, 3: false, 4: false };
  state.blastPlayers = { 1: false, 2: false, 3: false, 4: false };
  [1, 2, 3, 4].forEach(renderPlayer);
  updateInitiativeTokens();
  updateEpicTokens();
  updateBlastTokens();
  updatePlanTokens();
}

document.querySelectorAll('[data-initiative-player]').forEach((token) => {
  const chooseInitiative = () => setInitiativePlayer(Number(token.dataset.initiativePlayer));
  token.addEventListener('click', chooseInitiative);
  token.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      chooseInitiative();
    }
  });
});

document.querySelectorAll('[data-plan-player]').forEach((token) => {
  const choosePlan = () => setPlanPlayer(Number(token.dataset.planPlayer));
  token.addEventListener('click', choosePlan);
  token.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choosePlan();
    }
  });
});

document.querySelectorAll('[data-epic-player]').forEach((token) => {
  const toggleEpic = () => toggleEpicAction(Number(token.dataset.epicPlayer));
  token.addEventListener('click', toggleEpic);
  token.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleEpic();
    }
  });
});

document.querySelectorAll('[data-force-player]').forEach((token) => {
  const toggleForceToken = () => toggleForce(Number(token.dataset.forcePlayer));
  token.addEventListener('click', toggleForceToken);
  token.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleForceToken();
    }
  });
});

document.querySelectorAll('[data-blast-player]').forEach((token) => {
  const useBlastToken = () => useBlast(Number(token.dataset.blastPlayer));
  token.addEventListener('click', useBlastToken);
  token.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      useBlastToken();
    }
  });
});

document.querySelectorAll('button[data-player][data-change]').forEach((button) => {
  button.addEventListener('click', () => {
    adjustHealth(Number(button.dataset.player), Number(button.dataset.change));
  });
});

// Hide the phone's status and navigation bars while playing. Browsers only allow this in
// response to a tap and some (iPhone Safari) don't support it at all, so failures are ignored.
function enterFullscreen() {
  const root = document.documentElement;
  if (document.fullscreenElement || !root.requestFullscreen) return;
  root.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
}

document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => {
    enterFullscreen();
    state.mode = button.dataset.mode;
    state.setupPlayer = 1;
    resetMatch();
    document.getElementById('start-view').hidden = true;
    document.getElementById('base-select-view').hidden = false;
    document.querySelector('.phone-screen').classList.remove('start-active');
    renderBaseSelection();
  });
});

document.getElementById('back-to-modes')?.addEventListener('click', () => {
  document.getElementById('base-select-view').hidden = true;
  document.getElementById('start-view').hidden = false;
  document.querySelector('.phone-screen').classList.add('start-active');
});

document.getElementById('edit-bases')?.addEventListener('click', () => {
  document.getElementById('game-view').hidden = true;
  document.getElementById('base-select-view').hidden = false;
  document.querySelector('.phone-screen').classList.remove('start-active');
  state.setupPlayer = 1;
  renderBaseSelection();
});

document.getElementById('start-game')?.addEventListener('click', () => {
  enterFullscreen();
  state.epicActionPlayers = { 1: false, 2: false, 3: false, 4: false };
  state.forcePlayers = { 1: false, 2: false, 3: false, 4: false };
  state.blastPlayers = { 1: false, 2: false, 3: false, 4: false };
  state.planPlayer = null;
  document.getElementById('base-select-view').hidden = true;
  document.getElementById('game-view').hidden = false;
  document.querySelector('.phone-screen').classList.remove('start-active');
  document.querySelector('.phone-screen').classList.toggle('is-twin', state.mode === 'twin-suns');
  playerIds().forEach(renderPlayer);
  updateEpicTokens();
  updateBlastTokens();
  updatePlanTokens();
});

const baseNameOverlay = document.getElementById('base-name-overlay');
const baseNameOverlayText = document.getElementById('base-name-overlay-text');

function showBaseNameOverlay(name) {
  baseNameOverlayText.textContent = name;
  baseNameOverlay.hidden = false;
}

baseNameOverlay?.addEventListener('click', () => {
  baseNameOverlay.hidden = true;
});

const baseInfoOverlay = document.getElementById('base-info-overlay');
const baseInfoOverlayName = document.getElementById('base-info-overlay-name');
const baseInfoOverlayText = document.getElementById('base-info-overlay-text');

function showBaseInfoOverlay(name) {
  baseInfoOverlayName.textContent = name;
  baseInfoOverlayText.textContent = BASE_ABILITY_TEXT[name] || '';
  baseInfoOverlay.hidden = false;
}

baseInfoOverlay?.addEventListener('click', () => {
  baseInfoOverlay.hidden = true;
});

document.addEventListener('click', (event) => {
  const badge = event.target.closest('[data-info-base]');
  if (!badge) return;
  event.stopPropagation();
  showBaseInfoOverlay(badge.dataset.infoBase);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const badge = event.target.closest('[data-info-base]');
  if (!badge) return;
  event.preventDefault();
  event.stopPropagation();
  showBaseInfoOverlay(badge.dataset.infoBase);
});

document.getElementById('back-to-start')?.addEventListener('click', () => {
  state.mode = 'two-player';
  document.getElementById('game-view').hidden = true;
  document.getElementById('start-view').hidden = false;
  document.querySelector('.phone-screen').classList.remove('is-twin');
  document.querySelector('.phone-screen').classList.add('start-active');
});

document.getElementById('reset-health')?.addEventListener('click', () => {
  playerIds().forEach((playerId) => {
    state.players[playerId].health = getBaseHealth(state.players[playerId].base);
    updateHealthDisplay(playerId);
  });
});

const rollDieButton = document.getElementById('roll-die');
const dieRollOverlay = document.getElementById('die-roll-overlay');
let dieRollTimer;
let dieHideTimer;

function rollD20Except(previous) {
  const face = Math.floor(Math.random() * 19) + 1;
  return face >= previous ? face + 1 : face;
}

rollDieButton?.addEventListener('click', () => {
  clearTimeout(dieRollTimer);
  clearTimeout(dieHideTimer);
  dieRollOverlay.hidden = false;
  requestAnimationFrame(() => dieRollOverlay.classList.add('is-visible'));

  // Each player in the game rolls their own d20. Faces change fast at first and slow down
  // like a die settling (never the same face twice in a row); the last face is the result.
  const dice = playerIds().map((playerId) => dieRollOverlay.querySelector(`[data-die-player="${playerId}"]`));
  dice.forEach((die) => {
    die.classList.remove('is-landed');
    die.classList.add('is-rolling');
  });

  let delay = 40;
  const showNextFaces = () => {
    dice.forEach((die) => {
      const result = die.querySelector('.die-result');
      result.textContent = String(rollD20Except(Number(result.textContent)));
    });

    delay *= 1.2;
    if (delay < 280) {
      dieRollTimer = setTimeout(showNextFaces, delay);
      return;
    }

    dice.forEach((die) => {
      die.classList.remove('is-rolling');
      void die.offsetWidth;
      die.classList.add('is-landed');
    });
    dieHideTimer = setTimeout(() => {
      dieRollOverlay.classList.remove('is-visible');
      dieHideTimer = setTimeout(() => {
        dieRollOverlay.hidden = true;
      }, 300);
    }, 2200);
  };

  showNextFaces();
});

playerIds().forEach(renderPlayer);
updateInitiativeTokens();
updateEpicTokens();
updateBlastTokens();
updatePlanTokens();
