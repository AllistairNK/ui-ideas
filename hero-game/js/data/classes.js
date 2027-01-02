// ---------------------------------------------------------------------------
// Progression paths -- dev reference only, not read by code. Keep in sync
// whenever a chain is added to or extended (the in-game class tree at
// js/ui/classTreeModal.js draws the real thing live from the data below).
//
// Mainline (CLASS_CHOICES, picked at CLASS_CHOICE_LEVEL):
//   Peasant -> Fighter -> Vanguard -> Warbringer -> Battlelord -> Juggernaut -> Colossus
//   Peasant -> Mage -> Conjurer -> Warlock -> Archmage -> Archwizard -> Astral Sovereign
//                    -> Gravity Mage (tier 2 only so far)
//                    -> Insectmancer (tier 2 only so far)
//                    -> Chronomancer (tier 2 only so far)
//                    -> Lightning Mage (tier 2 only so far)
//                    -> Ice Mage (tier 2 only so far)
//                    -> Water Mage (tier 2 only so far)
//                    -> Fire Mage (tier 2 only so far)
//                    -> Wind Mage (tier 2 only so far)
//                    -> Space Mage (tier 2 only so far)
//                    -> Earth Mage (tier 2 only so far)
//   Peasant -> Rogue -> Shadowblade -> Assassin -> Nightstalker -> Wraith -> Umbral Sovereign
//
// Secret (SECRET_CLASS_IDS, gated by attribute reqs +/- a hidden trait):
//   Peasant -> Battlemage -> Spellblade -> Warmage -> Battlemagus -> Fateblade -> Fated Sovereign
//   Peasant -> Warden -> Bulwark -> Rampart -> Aegis -> Bastion -> Immovable
//   Peasant -> Trickster -> Con Artist -> Deceiver -> Grifter -> Mirage Dancer -> Grand Illusionist
//   Peasant -> Webslinger -> Streetline Prowler -> Rooftop Sentinel -> Highrise Vigilante -> Skyline Phantom -> Metropolis Guardian
//   Peasant -> Corpse Cultivator -> Charnel Adept -> Graveweaver -> Charnel Lord -> Undying Cultivator -> Undying Sovereign
//   Peasant -> Novice Mechanic -> Engineer -> Runesmith -> Archmechanist -> Technomancer -> Clockwork Divinity
//                                           -> Sniper (tier 3 only so far)
//                                           -> Mech Knight (tier 3 only so far)
//     (Novice Mechanic -> Engineer branches via apprenticeship, not the usual unlockLevel gate)
//   Peasant -> Cultivator -> Qi Adept -> Meridian Breaker -> Core Former -> Nascent Soul -> Ascendant
//                                                                                        -> Golemmancer
//   Peasant -> Archer -> ??? (tier 1 only so far)
//   Peasant -> Fortune Teller -> ??? (tier 1 only so far)
//   Peasant -> Warrior -> ??? (tier 1 only so far)
//   Peasant -> Ronin -> Samurai -> Hatamoto -> Kensei -> Shogun -> Sword Saint
//   Peasant -> Squire -> Knight -> Banneret -> Knight Commander -> Lord Marshal -> Paragon
//   Peasant -> Viking -> ??? (tier 1 only so far)
//   Peasant -> Shaman -> ??? (tier 1 only so far)
//   Peasant -> Beast Master -> ??? (tier 1 only so far)
//   Peasant -> Spirit Master -> ??? (tier 1 only so far)
//   Peasant -> Cleric -> ??? (tier 1 only so far)
//   Peasant -> Monk -> ??? (tier 1 only so far)
//   Peasant -> Alchemist -> ??? (tier 1 only so far)
//   Peasant -> Paladin -> ??? (tier 1 only so far)
//   Peasant -> Bard -> ??? (tier 1 only so far)
//   Peasant -> Druid -> ??? (tier 1 only so far)
//   Peasant -> Pirate -> ??? (tier 1 only so far)
//   Peasant -> Ninja -> ??? (tier 1 only so far)
//   Peasant -> Blood Mage -> ??? (tier 1 only so far)
//   Peasant -> Berserker -> ??? (tier 1 only so far)
//   Peasant -> Gladiator -> ??? (tier 1 only so far)
//   Peasant -> Witch -> ??? (tier 1 only so far)
//   Peasant -> Dancer -> ??? (tier 1 only so far)
//   Peasant -> Illusionist -> ??? (tier 1 only so far)
//   Peasant -> Dragoon -> ??? (tier 1 only so far)
//   Peasant -> Merchant -> ??? (tier 1 only so far)
//   Peasant -> Avatar -> ??? (tier 1 only so far)
//   Peasant -> Necromancer -> ??? (tier 1 only so far)
//   Peasant -> Gunslinger -> ??? (tier 1 only so far)
//   Peasant -> Summoner -> ??? (tier 1 only so far)
//   Peasant -> Jester -> ??? (tier 1 only so far)
//   Peasant -> Vampire -> ??? (tier 1 only so far)
//   Peasant -> Werewolf -> ??? (tier 1 only so far)
//   Peasant -> Duelist -> ??? (tier 1 only so far)
//   Peasant -> Blacksmith -> ??? (tier 1 only so far)
//   Peasant -> Hunter -> ??? (tier 1 only so far)
//   Peasant -> Geomancer -> ??? (tier 1 only so far)
//   Peasant -> Inquisitor -> ??? (tier 1 only so far)
//   Peasant -> Puppeteer -> ??? (tier 1 only so far)
//   Peasant -> Valkyrie -> ??? (tier 1 only so far)
//   Peasant -> Reaper -> ??? (tier 1 only so far)
//   Peasant -> Tamer -> ??? (tier 1 only so far)
//   Peasant -> Scholar -> ??? (tier 1 only so far)
//   Peasant -> Miner -> ??? (tier 1 only so far)
//   Peasant -> Farmer -> ??? (tier 1 only so far)
//   Peasant -> Locksmith -> ??? (tier 1 only so far)
//   Peasant -> Acolyte -> ??? (tier 1 only so far)
//   Peasant -> Oracle -> ??? (tier 1 only so far)
//   Peasant -> Crusader -> ??? (tier 1 only so far)
//   Peasant -> Sentinel -> ??? (tier 1 only so far)
//   Peasant -> Cartographer -> ??? (tier 1 only so far)
//   Peasant -> Templar -> ??? (tier 1 only so far)
//   Peasant -> Courier -> ??? (tier 1 only so far)
//   Peasant -> Herald -> ??? (tier 1 only so far)
//   Peasant -> Chef -> ??? (tier 1 only so far)
//   Peasant -> Weaver -> ??? (tier 1 only so far)
//   Peasant -> Saboteur -> ??? (tier 1 only so far)
//   Peasant -> Diver -> ??? (tier 1 only so far)
//   Peasant -> Juggler -> ??? (tier 1 only so far)
//   Peasant -> Collector -> ??? (tier 1 only so far)
//   Peasant -> Runeweaver -> ??? (tier 1 only so far)
//   Peasant -> Stormcaller -> ??? (tier 1 only so far)
//   Peasant -> Frostknight -> ??? (tier 1 only so far)
//   Peasant -> Shadowmancer -> ??? (tier 1 only so far)
//   Peasant -> Ashborn -> ??? (tier 1 only so far)
//   Peasant -> Starseer -> ??? (tier 1 only so far)
//   Peasant -> Moonblade -> ??? (tier 1 only so far)
//   Peasant -> Wyrmbreaker -> ??? (tier 1 only so far)
//   Peasant -> Hexknight -> ??? (tier 1 only so far)
//   Peasant -> Soulbinder -> ??? (tier 1 only so far)
//   Peasant -> Gravewarden -> ??? (tier 1 only so far)
//   Peasant -> Sandreaver -> ??? (tier 1 only so far)
//   Peasant -> Myrmidon -> ??? (tier 1 only so far)
//   Peasant -> Tidecaller -> ??? (tier 1 only so far)
//   Peasant -> Gorgonblade -> ??? (tier 1 only so far)
//   Peasant -> Chimera -> ??? (tier 1 only so far)
//   Peasant -> Wraithblade -> ??? (tier 1 only so far)
//   Peasant -> Ironsoul -> ??? (tier 1 only so far)
//   Peasant -> Glintscale -> ??? (tier 1 only so far)
//   Peasant -> Mistshade -> ??? (tier 1 only so far)
//   Peasant -> Skyrend -> ??? (tier 1 only so far)
//   Peasant -> Thornlord -> ??? (tier 1 only so far)
//   Peasant -> Nightbloom -> ??? (tier 1 only so far)
//   Peasant -> Moltenfist -> ??? (tier 1 only so far)
//   Peasant -> Skinwalker -> ??? (tier 1 only so far)
//   Peasant -> Boneshaper -> ??? (tier 1 only so far)
//   Peasant -> Wildsinger -> ??? (tier 1 only so far)
//   Peasant -> Fateweaver -> ??? (tier 1 only so far)
//   Peasant -> Voidstalker -> ??? (tier 1 only so far)
//   Peasant -> Astralguard -> ??? (tier 1 only so far)
// ---------------------------------------------------------------------------
export const CLASSES = {
  peasant: {
    id: 'peasant',
    name: 'Peasant',
    flavor: 'Nobody remembers a peasant\'s name -- there are too many, and today\'s work looks like yesterday\'s.',
    tier: 0,
    unlockLevel: 1,
    unlockAttributeReqs: null,
    statScaling: { attack: 0.6, defense: 0.5, magicPower: 0.4, critChance: 0.4 },
    allowedWeaponTypes: null, // no restriction
    bonusActivityIds: []
  },
  fighter: {
    id: 'fighter',
    name: 'Fighter',
    flavor: 'Nobody asks a fighter for a plan -- just where to point them.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6 },
    statScaling: { attack: 1.1, defense: 0.9, magicPower: 0.2, critChance: 0.5 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: [],
    evolution: { classId: 'vanguard', unlockLevel: 15 }
  },
  vanguard: {
    id: 'vanguard',
    name: 'Vanguard',
    flavor: 'A vanguard doesn\'t wait for orders -- by the time they\'d arrive, the line\'s already moved.',
    tier: 2,
    evolvesFrom: 'fighter',
    statScaling: { attack: 1.3, defense: 1.1, magicPower: 0.2, critChance: 0.6 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: [],
    evolution: { classId: 'warbringer', unlockLevel: 30 }
  },
  warbringer: {
    id: 'warbringer',
    name: 'Warbringer',
    flavor: 'Nobody negotiates once a warbringer\'s in the field -- the terms already changed.',
    tier: 3,
    evolvesFrom: 'vanguard',
    statScaling: { attack: 1.5, defense: 1.3, magicPower: 0.3, critChance: 0.7 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: [],
    evolution: { classId: 'battlelord', unlockLevel: 45 }
  },
  battlelord: {
    id: 'battlelord',
    name: 'Battlelord',
    flavor: 'A battlelord doesn\'t win the argument -- they just outlast everyone still making one.',
    tier: 4,
    evolvesFrom: 'warbringer',
    statScaling: { attack: 1.8, defense: 1.4, magicPower: 0.3, critChance: 0.8 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: [],
    evolution: { classId: 'juggernaut', unlockLevel: 65 }
  },
  juggernaut: {
    id: 'juggernaut',
    name: 'Juggernaut',
    flavor: 'Armies plan around a juggernaut, not against one -- the numbers stop mattering past a certain size.',
    tier: 5,
    evolvesFrom: 'battlelord',
    statScaling: { attack: 2.0, defense: 1.5, magicPower: 0.4, critChance: 0.9 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: [],
    evolution: { classId: 'colossus', unlockLevel: 90 }
  },
  colossus: {
    id: 'colossus',
    name: 'Colossus',
    flavor: 'A colossus doesn\'t need reinforcements -- reinforcements are for people still worried about losing.',
    tier: 6,
    evolvesFrom: 'juggernaut',
    statScaling: { attack: 2.3, defense: 1.7, magicPower: 0.4, critChance: 1.0 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: []
  },
  mage: {
    id: 'mage',
    name: 'Mage',
    flavor: 'People keep their questions short around mages -- nobody wants an answer that reshapes the room.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6 },
    statScaling: { attack: 0.3, defense: 0.4, magicPower: 1.2, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    evolutions: [
      { classId: 'conjurer', unlockLevel: 15 },
      { classId: 'gravitymage', unlockLevel: 15 },
      { classId: 'insectmancer', unlockLevel: 15 },
      { classId: 'chronomancer', unlockLevel: 15 },
      { classId: 'lightningmage', unlockLevel: 15 },
      { classId: 'icemage', unlockLevel: 15 },
      { classId: 'watermage', unlockLevel: 15 },
      { classId: 'firemage', unlockLevel: 15 },
      { classId: 'windmage', unlockLevel: 15 },
      { classId: 'spacemage', unlockLevel: 15 },
      { classId: 'earthmage', unlockLevel: 15 }
    ]
  },
  conjurer: {
    id: 'conjurer',
    name: 'Conjurer',
    flavor: 'A conjurer never lifts the blade themselves -- something else in the room already has.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.4, defense: 0.5, magicPower: 1.5, critChance: 0.6 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'warlock', unlockLevel: 30 }
  },
  gravitymage: {
    id: 'gravitymage',
    name: 'Gravity Mage',
    flavor: 'A gravity mage doesn\'t argue with weight -- they just decide, briefly, whose turn it is to have any.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.45, defense: 0.55, magicPower: 1.45, critChance: 0.65 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  insectmancer: {
    id: 'insectmancer',
    name: 'Insectmancer',
    flavor: 'An insectmancer never casts alone -- something\'s always already crawling toward the same spell.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.4, defense: 0.45, magicPower: 1.35, critChance: 0.85 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  chronomancer: {
    id: 'chronomancer',
    name: 'Chronomancer',
    flavor: 'A chronomancer doesn\'t dodge the blow -- they just make sure it already missed.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.35, defense: 0.5, magicPower: 1.4, critChance: 0.75 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  lightningmage: {
    id: 'lightningmage',
    name: 'Lightning Mage',
    flavor: 'A lightning mage never throws the first bolt -- the air already decided where it was going.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.45, defense: 0.4, magicPower: 1.5, critChance: 0.9 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  icemage: {
    id: 'icemage',
    name: 'Ice Mage',
    flavor: 'An ice mage never chases the fight -- they just wait for it to stop moving.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.35, defense: 0.65, magicPower: 1.4, critChance: 0.6 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  watermage: {
    id: 'watermage',
    name: 'Water Mage',
    flavor: 'A water mage never breaks the wall -- they just find the crack it didn\'t know it had.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.5, defense: 0.5, magicPower: 1.4, critChance: 0.7 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  firemage: {
    id: 'firemage',
    name: 'Fire Mage',
    flavor: 'A fire mage never asks twice -- the first answer already left scorch marks.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.5, defense: 0.4, magicPower: 1.55, critChance: 0.75 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  windmage: {
    id: 'windmage',
    name: 'Wind Mage',
    flavor: 'A wind mage never throws a punch -- the air was already leaning that way before anyone swung.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.4, defense: 0.4, magicPower: 1.4, critChance: 0.95 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  spacemage: {
    id: 'spacemage',
    name: 'Space Mage',
    flavor: 'A space mage never crosses the room -- they just decide the room was shorter than it looked.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.4, defense: 0.45, magicPower: 1.5, critChance: 0.7 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  earthmage: {
    id: 'earthmage',
    name: 'Earth Mage',
    flavor: 'An earth mage never moves out of the way -- the ground just rises to meet whatever was coming.',
    tier: 2,
    evolvesFrom: 'mage',
    statScaling: { attack: 0.45, defense: 0.9, magicPower: 1.3, critChance: 0.4 },
    allowedWeaponTypes: ['staff', 'hammer'],
    bonusActivityIds: ['study']
  },
  warlock: {
    id: 'warlock',
    name: 'Warlock',
    flavor: 'Nobody bargains with a warlock twice -- the second price is always worse than they remember agreeing to.',
    tier: 3,
    evolvesFrom: 'conjurer',
    statScaling: { attack: 0.5, defense: 0.6, magicPower: 1.8, critChance: 0.7 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'archmage', unlockLevel: 45 }
  },
  archmage: {
    id: 'archmage',
    name: 'Archmage',
    flavor: 'An archmage doesn\'t raise their voice -- the tower does that for them.',
    tier: 4,
    evolvesFrom: 'warlock',
    statScaling: { attack: 0.6, defense: 0.7, magicPower: 2.1, critChance: 0.8 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'archwizard', unlockLevel: 65 }
  },
  archwizard: {
    id: 'archwizard',
    name: 'Archwizard',
    flavor: 'Kingdoms consult archwizards before wars, not during them -- by the time it starts, the argument\'s already decided.',
    tier: 5,
    evolvesFrom: 'archmage',
    statScaling: { attack: 0.7, defense: 0.8, magicPower: 2.4, critChance: 0.9 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'astralsovereign', unlockLevel: 90 }
  },
  astralsovereign: {
    id: 'astralsovereign',
    name: 'Astral Sovereign',
    flavor: 'An Astral Sovereign doesn\'t step into the room -- the room already agreed to their terms before they entered.',
    tier: 6,
    evolvesFrom: 'archwizard',
    statScaling: { attack: 0.8, defense: 1.0, magicPower: 2.8, critChance: 1.0 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  rogue: {
    id: 'rogue',
    name: 'Rogue',
    flavor: 'Nobody remembers hiring a rogue for the job -- just noticing, too late, that they had.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6 },
    statScaling: { attack: 0.9, defense: 0.5, magicPower: 0.3, critChance: 1.1 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'shadowblade', unlockLevel: 15 }
  },
  shadowblade: {
    id: 'shadowblade',
    name: 'Shadowblade',
    flavor: 'A shadowblade is credited with one wound, never two -- the second cut is only for show.',
    tier: 2,
    evolvesFrom: 'rogue',
    statScaling: { attack: 1.1, defense: 0.6, magicPower: 0.3, critChance: 1.3 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'assassin', unlockLevel: 30 }
  },
  assassin: {
    id: 'assassin',
    name: 'Assassin',
    flavor: 'Nobody hires an assassin to make a scene -- the good ones are paid for silence as much as the kill.',
    tier: 3,
    evolvesFrom: 'shadowblade',
    statScaling: { attack: 1.3, defense: 0.7, magicPower: 0.3, critChance: 1.5 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'nightstalker', unlockLevel: 45 }
  },
  nightstalker: {
    id: 'nightstalker',
    name: 'Nightstalker',
    flavor: 'Watch captains double the patrol when a nightstalker\'s in the district, and it rarely changes anything.',
    tier: 4,
    evolvesFrom: 'assassin',
    statScaling: { attack: 1.5, defense: 0.8, magicPower: 0.4, critChance: 1.7 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'wraith', unlockLevel: 65 }
  },
  wraith: {
    id: 'wraith',
    name: 'Wraith',
    flavor: 'Most who claim to have seen a wraith are wrong -- the ones who actually did don\'t talk about it.',
    tier: 5,
    evolvesFrom: 'nightstalker',
    statScaling: { attack: 1.7, defense: 0.9, magicPower: 0.4, critChance: 1.9 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'umbralsovereign', unlockLevel: 90 }
  },
  umbralsovereign: {
    id: 'umbralsovereign',
    name: 'Umbral Sovereign',
    flavor: 'An Umbral Sovereign isn\'t a person to most who speak the title -- just a story someone else swears is true.',
    tier: 6,
    evolvesFrom: 'wraith',
    statScaling: { attack: 2.1, defense: 1.1, magicPower: 0.5, critChance: 2.3 },
    allowedWeaponTypes: ['dagger', 'bow', 'sword'],
    bonusActivityIds: []
  },
  battlemage: {
    id: 'battlemage',
    name: 'Battlemage',
    flavor: 'Nobody trusts a battlemage\'s luck to hold twice -- and yet it always seems to.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, intellect: 6 },
    requiredTrait: 'arcaneFortune',
    statScaling: { attack: 0.7, defense: 0.6, magicPower: 0.7, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'spellblade', unlockLevel: 15 }
  },
  spellblade: {
    id: 'spellblade',
    name: 'Spellblade',
    flavor: 'A spellblade never swings without a plan behind it -- luck just decides which plan wins.',
    tier: 2,
    evolvesFrom: 'battlemage',
    statScaling: { attack: 0.9, defense: 0.7, magicPower: 0.9, critChance: 0.7 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'warmage', unlockLevel: 30 }
  },
  warmage: {
    id: 'warmage',
    name: 'Warmage',
    flavor: 'Warmages don\'t retreat to cast -- the spell and the swing arrive in the same breath.',
    tier: 3,
    evolvesFrom: 'spellblade',
    statScaling: { attack: 1.1, defense: 0.8, magicPower: 1.1, critChance: 0.9 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'battlemagus', unlockLevel: 45 }
  },
  battlemagus: {
    id: 'battlemagus',
    name: 'Battlemagus',
    flavor: 'Nobody bets against a battlemagus twice -- the first loss was supposed to be a lesson.',
    tier: 4,
    evolvesFrom: 'warmage',
    statScaling: { attack: 1.3, defense: 0.9, magicPower: 1.3, critChance: 1.1 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'fateblade', unlockLevel: 65 }
  },
  fateblade: {
    id: 'fateblade',
    name: 'Fateblade',
    flavor: 'A fateblade\'s strikes look accidental until the fourth one lands exactly where the first three failed.',
    tier: 5,
    evolvesFrom: 'battlemagus',
    statScaling: { attack: 1.5, defense: 1.0, magicPower: 1.5, critChance: 1.3 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'fatedsovereign', unlockLevel: 90 }
  },
  fatedsovereign: {
    id: 'fatedsovereign',
    name: 'Fated Sovereign',
    flavor: 'A Fated Sovereign doesn\'t ask which way the odds break -- they\'ve already spent theirs deciding.',
    tier: 6,
    evolvesFrom: 'fateblade',
    statScaling: { attack: 1.8, defense: 1.2, magicPower: 1.8, critChance: 1.6 },
    allowedWeaponTypes: ['staff', 'sword', 'dagger'],
    bonusActivityIds: ['study']
  },
  warden: {
    id: 'warden',
    name: 'Warden',
    flavor: 'Enemies target wardens last, not first -- there\'s no glory in breaking against a wall.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, vitality: 7 },
    requiredTrait: 'stonewoken',
    statScaling: { attack: 0.8, defense: 1.3, magicPower: 0.1, critChance: 0.3 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'bulwark', unlockLevel: 15 }
  },
  bulwark: {
    id: 'bulwark',
    name: 'Bulwark',
    flavor: 'A bulwark doesn\'t hold the line -- the line holds around them.',
    tier: 2,
    evolvesFrom: 'warden',
    statScaling: { attack: 0.9, defense: 1.6, magicPower: 0.1, critChance: 0.35 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'rampart', unlockLevel: 30 }
  },
  rampart: {
    id: 'rampart',
    name: 'Rampart',
    flavor: 'Nobody outlasts a rampart by waiting -- the siege ends first.',
    tier: 3,
    evolvesFrom: 'bulwark',
    statScaling: { attack: 1.0, defense: 1.9, magicPower: 0.15, critChance: 0.4 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'aegis', unlockLevel: 45 }
  },
  aegis: {
    id: 'aegis',
    name: 'Aegis',
    flavor: 'An aegis doesn\'t block the blow -- it decides beforehand which blows land.',
    tier: 4,
    evolvesFrom: 'rampart',
    statScaling: { attack: 1.1, defense: 2.2, magicPower: 0.15, critChance: 0.45 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'bastion', unlockLevel: 65 }
  },
  bastion: {
    id: 'bastion',
    name: 'Bastion',
    flavor: 'Armies retreat around a bastion, not through one -- there\'s no path they haven\'t already sealed.',
    tier: 5,
    evolvesFrom: 'aegis',
    statScaling: { attack: 1.2, defense: 2.5, magicPower: 0.2, critChance: 0.5 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: [],
    evolution: { classId: 'immovable', unlockLevel: 90 }
  },
  immovable: {
    id: 'immovable',
    name: 'Immovable',
    flavor: 'The immovable don\'t win fights -- fights just stop happening near them.',
    tier: 6,
    evolvesFrom: 'bastion',
    statScaling: { attack: 1.3, defense: 2.9, magicPower: 0.2, critChance: 0.55 },
    allowedWeaponTypes: ['hammer', 'spear', 'sword'],
    bonusActivityIds: []
  },
  trickster: {
    id: 'trickster',
    name: 'Trickster',
    flavor: 'Tricksters aren\'t remembered for the fight -- they\'re remembered for how it ended before anyone saw it start.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, luck: 6 },
    requiredTrait: 'silverTongue',
    statScaling: { attack: 0.7, defense: 0.4, magicPower: 0.2, critChance: 1.4 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: [],
    evolution: { classId: 'conartist', unlockLevel: 15 }
  },
  conartist: {
    id: 'conartist',
    name: 'Con Artist',
    flavor: 'Nobody signs a con artist\'s deal twice -- the first time was already the whole trick.',
    tier: 2,
    evolvesFrom: 'trickster',
    statScaling: { attack: 0.85, defense: 0.5, magicPower: 0.2, critChance: 1.7 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: [],
    evolution: { classId: 'deceiver', unlockLevel: 30 }
  },
  deceiver: {
    id: 'deceiver',
    name: 'Deceiver',
    flavor: 'A deceiver never lies outright -- they just let you finish the sentence wrong.',
    tier: 3,
    evolvesFrom: 'conartist',
    statScaling: { attack: 1.0, defense: 0.6, magicPower: 0.25, critChance: 2.0 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: [],
    evolution: { classId: 'grifter', unlockLevel: 45 }
  },
  grifter: {
    id: 'grifter',
    name: 'Grifter',
    flavor: 'Nobody catches a grifter mid-move -- only after, counting what isn\'t there anymore.',
    tier: 4,
    evolvesFrom: 'deceiver',
    statScaling: { attack: 1.15, defense: 0.7, magicPower: 0.25, critChance: 2.35 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: [],
    evolution: { classId: 'miragedancer', unlockLevel: 65 }
  },
  miragedancer: {
    id: 'miragedancer',
    name: 'Mirage Dancer',
    flavor: 'Chase a mirage dancer long enough and the chase becomes the trick.',
    tier: 5,
    evolvesFrom: 'grifter',
    statScaling: { attack: 1.3, defense: 0.8, magicPower: 0.3, critChance: 2.7 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: [],
    evolution: { classId: 'grandillusionist', unlockLevel: 90 }
  },
  grandillusionist: {
    id: 'grandillusionist',
    name: 'Grand Illusionist',
    flavor: 'Nobody agrees what a grand illusionist actually did -- only that everyone left convinced of something different.',
    tier: 6,
    evolvesFrom: 'miragedancer',
    statScaling: { attack: 1.5, defense: 0.95, magicPower: 0.3, critChance: 3.2 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: []
  },
  archer: {
    id: 'archer',
    name: 'Archer',
    flavor: 'Nobody hears an archer coming -- just the one sound after, and then the quiet that follows it.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, strength: 6 },
    requiredTrait: 'keenEye',
    statScaling: { attack: 1.0, defense: 0.4, magicPower: 0.1, critChance: 0.9 },
    allowedWeaponTypes: ['bow'],
    bonusActivityIds: []
  },
  fortuneteller: {
    id: 'fortuneteller',
    name: 'Fortune Teller',
    flavor: 'Cards, tea leaves, the crack in a bone -- it was never really about the method. The outcome was already decided before you sat down.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 7, intellect: 6 },
    requiredTrait: 'fortunesEye',
    statScaling: { attack: 0.4, defense: 0.4, magicPower: 0.6, critChance: 1.3 },
    allowedWeaponTypes: ['dagger', 'staff'],
    bonusActivityIds: []
  },
  warrior: {
    id: 'warrior',
    name: 'Warrior',
    flavor: 'A fighter swings and hopes the swing was enough. A warrior wore the armor first, so it usually is.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, vitality: 6 },
    requiredTrait: 'battleForged',
    statScaling: { attack: 1.0, defense: 1.0, magicPower: 0.1, critChance: 0.5 },
    allowedWeaponTypes: ['sword', 'axe', 'hammer', 'spear'],
    bonusActivityIds: []
  },
  ronin: {
    id: 'ronin',
    name: 'Ronin',
    flavor: 'A ronin has no lord left to serve -- just the blade, and the habit of keeping it sharp.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, agility: 7 },
    requiredTrait: 'wayOfTheBlade',
    statScaling: { attack: 1.0, defense: 0.6, magicPower: 0.1, critChance: 0.8 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: [],
    evolution: { classId: 'samurai', unlockLevel: 15 }
  },
  samurai: {
    id: 'samurai',
    name: 'Samurai',
    flavor: 'A samurai never draws to threaten -- by the time the blade is out, the threat is over.',
    tier: 2,
    evolvesFrom: 'ronin',
    statScaling: { attack: 1.25, defense: 0.75, magicPower: 0.15, critChance: 1.0 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: [],
    evolution: { classId: 'hatamoto', unlockLevel: 30 }
  },
  hatamoto: {
    id: 'hatamoto',
    name: 'Hatamoto',
    flavor: 'A hatamoto stands beside the banner, not behind it -- the banner is only safe because they are.',
    tier: 3,
    evolvesFrom: 'samurai',
    statScaling: { attack: 1.45, defense: 0.85, magicPower: 0.2, critChance: 1.2 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: [],
    evolution: { classId: 'kensei', unlockLevel: 45 }
  },
  kensei: {
    id: 'kensei',
    name: 'Kensei',
    flavor: 'Duelists travel for weeks to face a kensei. Few remember the duel -- it was one cut long.',
    tier: 4,
    evolvesFrom: 'hatamoto',
    statScaling: { attack: 1.7, defense: 0.95, magicPower: 0.2, critChance: 1.4 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: [],
    evolution: { classId: 'shogun', unlockLevel: 65 }
  },
  shogun: {
    id: 'shogun',
    name: 'Shogun',
    flavor: 'A shogun doesn\'t need to win every duel anymore -- whole provinces just stopped offering them.',
    tier: 5,
    evolvesFrom: 'kensei',
    statScaling: { attack: 1.95, defense: 1.1, magicPower: 0.3, critChance: 1.6 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: [],
    evolution: { classId: 'swordsaint', unlockLevel: 90 }
  },
  swordsaint: {
    id: 'swordsaint',
    name: 'Sword Saint',
    flavor: 'A sword saint\'s blade rarely leaves the scabbard. It doesn\'t have to -- everyone already felt it.',
    tier: 6,
    evolvesFrom: 'shogun',
    statScaling: { attack: 2.2, defense: 1.25, magicPower: 0.3, critChance: 1.85 },
    allowedWeaponTypes: ['katana', 'sword', 'dagger'],
    bonusActivityIds: []
  },
  squire: {
    id: 'squire',
    name: 'Squire',
    flavor: 'A squire polishes someone else\'s armor for years -- mostly so they know exactly where it fails.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, intellect: 6 },
    requiredTrait: 'knightlyVow',
    statScaling: { attack: 0.9, defense: 1.0, magicPower: 0.15, critChance: 0.45 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: [],
    evolution: { classId: 'knight', unlockLevel: 15 }
  },
  knight: {
    id: 'knight',
    name: 'Knight',
    flavor: 'A knight\'s oath is heavier than the plate -- and they chose to carry both.',
    tier: 2,
    evolvesFrom: 'squire',
    statScaling: { attack: 1.1, defense: 1.25, magicPower: 0.2, critChance: 0.5 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: [],
    evolution: { classId: 'banneret', unlockLevel: 30 }
  },
  banneret: {
    id: 'banneret',
    name: 'Banneret',
    flavor: 'A banneret doesn\'t ask the line to follow -- the banner goes forward, and the line finds it was already moving.',
    tier: 3,
    evolvesFrom: 'knight',
    statScaling: { attack: 1.3, defense: 1.45, magicPower: 0.2, critChance: 0.6 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: [],
    evolution: { classId: 'knightcommander', unlockLevel: 45 }
  },
  knightcommander: {
    id: 'knightcommander',
    name: 'Knight Commander',
    flavor: 'A knight commander\'s orders are short -- everyone listening already swore to the long version.',
    tier: 4,
    evolvesFrom: 'banneret',
    statScaling: { attack: 1.5, defense: 1.7, magicPower: 0.25, critChance: 0.7 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: [],
    evolution: { classId: 'lordmarshal', unlockLevel: 65 }
  },
  lordmarshal: {
    id: 'lordmarshal',
    name: 'Lord Marshal',
    flavor: 'Kingdoms change their borders around a lord marshal\'s campaigns, then pretend it was the plan all along.',
    tier: 5,
    evolvesFrom: 'knightcommander',
    statScaling: { attack: 1.75, defense: 1.95, magicPower: 0.3, critChance: 0.8 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: [],
    evolution: { classId: 'paragon', unlockLevel: 90 }
  },
  paragon: {
    id: 'paragon',
    name: 'Paragon',
    flavor: 'Every squire is told a story about a knight who never broke their oath. A paragon is who the story was about.',
    tier: 6,
    evolvesFrom: 'lordmarshal',
    statScaling: { attack: 2.0, defense: 2.2, magicPower: 0.35, critChance: 0.9 },
    allowedWeaponTypes: ['sword', 'spear', 'hammer'],
    bonusActivityIds: []
  },
  viking: {
    id: 'viking',
    name: 'Viking',
    flavor: 'A viking doesn\'t ask if the sea is calm -- just whether the oars are ready either way.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, vitality: 7 },
    requiredTrait: 'ragingBlood',
    statScaling: { attack: 1.1, defense: 0.8, magicPower: 0.1, critChance: 0.6 },
    allowedWeaponTypes: ['axe', 'spear', 'sword'],
    bonusActivityIds: []
  },
  shaman: {
    id: 'shaman',
    name: 'Shaman',
    flavor: 'A shaman never fights alone -- the ancestors just prefer not to be seen arriving.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, vitality: 6 },
    requiredTrait: 'spiritTouched',
    statScaling: { attack: 0.6, defense: 0.7, magicPower: 0.9, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'hammer', 'spear'],
    bonusActivityIds: ['study']
  },
  beastmaster: {
    id: 'beastmaster',
    name: 'Beast Master',
    flavor: 'A beast master never gives the first command -- the pack already knows where they were going to point.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, vitality: 6 },
    requiredTrait: 'wildBond',
    statScaling: { attack: 0.85, defense: 0.6, magicPower: 0.2, critChance: 0.8 },
    allowedWeaponTypes: ['bow', 'spear', 'axe'],
    bonusActivityIds: []
  },
  spiritmaster: {
    id: 'spiritmaster',
    name: 'Spirit Master',
    flavor: 'A spirit master doesn\'t ask the dead for help -- they just stopped letting them leave.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, luck: 6 },
    requiredTrait: 'veilSight',
    statScaling: { attack: 0.35, defense: 0.5, magicPower: 1.1, critChance: 0.65 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  cleric: {
    id: 'cleric',
    name: 'Cleric',
    flavor: 'A cleric doesn\'t pray for the battle to go well -- just for everyone still standing at the end to be on the right side.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 7, vitality: 6 },
    requiredTrait: 'divineFavor',
    statScaling: { attack: 0.5, defense: 0.85, magicPower: 1.0, critChance: 0.35 },
    allowedWeaponTypes: ['hammer', 'staff'],
    bonusActivityIds: ['study'],
    worshipsGods: true // picks a god from gods.js on entering the class
  },
  monk: {
    id: 'monk',
    name: 'Monk',
    flavor: 'A monk never blocks the blow -- they just finish standing where it was already going to land short.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, vitality: 7 },
    requiredTrait: 'ironBody',
    statScaling: { attack: 0.75, defense: 0.9, magicPower: 0.3, critChance: 0.7 },
    allowedWeaponTypes: ['gauntlet', 'staff'],
    bonusActivityIds: ['study']
  },
  alchemist: {
    id: 'alchemist',
    name: 'Alchemist',
    flavor: 'An alchemist never throws the vial hoping -- the reaction was already finished the moment it left their hand.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 7 },
    requiredTrait: 'volatileMind',
    statScaling: { attack: 0.55, defense: 0.5, magicPower: 0.95, critChance: 0.85 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: ['study']
  },
  paladin: {
    id: 'paladin',
    name: 'Paladin',
    flavor: 'A paladin doesn\'t ask their god for strength -- just for a reason good enough to spend the strength they already have.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 7, luck: 6 },
    requiredTrait: 'sacredOath',
    statScaling: { attack: 0.85, defense: 1.0, magicPower: 0.55, critChance: 0.4 },
    allowedWeaponTypes: ['sword', 'hammer'],
    bonusActivityIds: [],
    worshipsGods: true // picks a god from gods.js on entering the class
  },
  bard: {
    id: 'bard',
    name: 'Bard',
    flavor: 'A bard never raises a blade first -- by the time the song ends, somebody else already has.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 6, agility: 6 },
    requiredTrait: 'silverVoice',
    statScaling: { attack: 0.5, defense: 0.45, magicPower: 0.75, critChance: 1.0 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: ['study']
  },
  druid: {
    id: 'druid',
    name: 'Druid',
    flavor: 'A druid never forces the wild to listen -- they just stop being the thing it needs to tune out first.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, vitality: 7 },
    requiredTrait: 'wildheart',
    statScaling: { attack: 0.5, defense: 0.75, magicPower: 0.9, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  pirate: {
    id: 'pirate',
    name: 'Pirate',
    flavor: 'A pirate never fights fair -- fair is just what the other ship calls it when they were the ones who lost.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, luck: 6 },
    requiredTrait: 'seaLegs',
    statScaling: { attack: 0.95, defense: 0.55, magicPower: 0.1, critChance: 1.0 },
    allowedWeaponTypes: ['gun', 'sword', 'dagger'],
    bonusActivityIds: []
  },
  ninja: {
    id: 'ninja',
    name: 'Ninja',
    flavor: 'Nobody sees a ninja arrive -- only the moment the room realizes one of the shadows has been breathing.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, luck: 6 },
    requiredTrait: 'silentStep',
    statScaling: { attack: 0.8, defense: 0.45, magicPower: 0.2, critChance: 1.25 },
    allowedWeaponTypes: ['katana', 'dagger'],
    bonusActivityIds: []
  },
  bloodmage: {
    id: 'bloodmage',
    name: 'Blood Mage',
    flavor: 'A blood mage never runs out of power -- only out of patience for how much the next spell is going to cost.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, strength: 6 },
    requiredTrait: 'crimsonPact',
    statScaling: { attack: 0.5, defense: 0.4, magicPower: 1.25, critChance: 0.6 },
    allowedWeaponTypes: ['dagger', 'staff'],
    bonusActivityIds: ['study']
  },
  berserker: {
    id: 'berserker',
    name: 'Berserker',
    flavor: 'A berserker doesn\'t feel the wounds -- just the moment each one makes the next swing heavier.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, vitality: 6 },
    requiredTrait: 'battleFury',
    statScaling: { attack: 1.15, defense: 0.55, magicPower: 0.05, critChance: 0.6 },
    allowedWeaponTypes: ['axe', 'hammer'],
    bonusActivityIds: [],
    // Bonus damage once HP drops to half or below (see rageMultiplier in combat.js).
    rage: { hpThreshold: 0.5, damageMultiplier: 1.35 }
  },
  gladiator: {
    id: 'gladiator',
    name: 'Gladiator',
    flavor: 'A gladiator never fights just to win -- the crowd paid to see how, and they always get their money\'s worth.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, agility: 6 },
    requiredTrait: 'crowdsFavor',
    statScaling: { attack: 1.05, defense: 0.75, magicPower: 0.1, critChance: 0.75 },
    allowedWeaponTypes: ['sword', 'spear', 'gauntlet'],
    bonusActivityIds: [],
    // Extra xp/gold from winning a spar (see runSpar in main.js).
    sparBonus: { xpMultiplier: 1.5, goldMultiplier: 1.5 }
  },
  witch: {
    id: 'witch',
    name: 'Witch',
    flavor: 'A witch never curses in anger -- the ones that land are always the ones said calmly.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 7 },
    requiredTrait: 'hexwoven',
    statScaling: { attack: 0.4, defense: 0.45, magicPower: 1.1, critChance: 0.8 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  dancer: {
    id: 'dancer',
    name: 'Dancer',
    flavor: 'A dancer is never where the strike expects them to be -- they left that spot a half-beat before the swing started.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, luck: 6 },
    requiredTrait: 'featherstep',
    statScaling: { attack: 0.7, defense: 0.4, magicPower: 0.2, critChance: 1.15 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: []
  },
  illusionist: {
    id: 'illusionist',
    name: 'Illusionist',
    flavor: 'An illusionist never dodges the blow -- they just make sure the blow never agreed on where they were standing.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 6 },
    requiredTrait: 'mirrorMind',
    statScaling: { attack: 0.35, defense: 0.4, magicPower: 1.05, critChance: 0.95 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  dragoon: {
    id: 'dragoon',
    name: 'Dragoon',
    flavor: 'A dragoon never fights on level ground -- by the time you look up, the spear is already on its way down.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, agility: 7 },
    requiredTrait: 'skyborne',
    statScaling: { attack: 1.1, defense: 0.65, magicPower: 0.1, critChance: 0.7 },
    allowedWeaponTypes: ['spear'],
    bonusActivityIds: [],
    // Every Nth round the hero's attack is a leap that deals bonus damage
    // (see jumpMultiplier in combat.js).
    jump: { everyNRounds: 3, damageMultiplier: 2 }
  },
  merchant: {
    id: 'merchant',
    name: 'Merchant',
    flavor: 'A merchant never pays the asking price -- the first number anyone says out loud is just where the conversation starts.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 7, intellect: 7 },
    requiredTrait: 'hagglersEye',
    statScaling: { attack: 0.6, defense: 0.55, magicPower: 0.3, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'gun'],
    bonusActivityIds: [],
    // Cheaper shop prices (see shopPrice in items.js) and extra gold from
    // timed activities (see getActivityRates in activityEngine.js).
    trade: { shopDiscount: 0.2, goldMultiplier: 1.25 }
  },
  avatar: {
    id: 'avatar',
    name: 'Avatar',
    flavor: 'An avatar doesn\'t choose an element to answer with -- whichever one the moment needs was already theirs to begin with.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, agility: 6, vitality: 7 },
    requiredTrait: 'elementalHarmony',
    statScaling: { attack: 0.7, defense: 0.7, magicPower: 0.9, critChance: 0.7 },
    allowedWeaponTypes: ['staff', 'gauntlet'],
    bonusActivityIds: ['study']
  },
  necromancer: {
    id: 'necromancer',
    name: 'Necromancer',
    flavor: 'A necromancer never fights alone -- the grave\'s just slower to excuse itself from a conversation than the living are.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, luck: 6 },
    requiredTrait: 'graveWhisper',
    statScaling: { attack: 0.3, defense: 0.45, magicPower: 1.3, critChance: 0.55 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  gunslinger: {
    id: 'gunslinger',
    name: 'Gunslinger',
    flavor: 'A gunslinger never draws first -- they just finish first, and nobody watching can tell the difference.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, luck: 6 },
    requiredTrait: 'quickdraw',
    statScaling: { attack: 1.0, defense: 0.4, magicPower: 0.1, critChance: 1.1 },
    allowedWeaponTypes: ['gun'],
    bonusActivityIds: []
  },
  summoner: {
    id: 'summoner',
    name: 'Summoner',
    flavor: 'A summoner never fights the first exchange -- whatever answered the circle already has that handled.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, vitality: 6 },
    requiredTrait: 'boundPact',
    statScaling: { attack: 0.35, defense: 0.55, magicPower: 1.15, critChance: 0.55 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  jester: {
    id: 'jester',
    name: 'Jester',
    flavor: 'A jester never plans the trick -- they just leave enough room for luck to finish the joke.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 8 },
    requiredTrait: 'foolsLuck',
    statScaling: { attack: 0.6, defense: 0.3, magicPower: 0.4, critChance: 1.3 },
    allowedWeaponTypes: ['dagger'],
    bonusActivityIds: []
  },
  vampire: {
    id: 'vampire',
    name: 'Vampire',
    flavor: 'A vampire never asks how much is left to take -- there\'s always a little more than the wound should allow.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, intellect: 6 },
    requiredTrait: 'crimsonThirst',
    statScaling: { attack: 0.75, defense: 0.5, magicPower: 0.5, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    // Heals a portion of damage dealt back as HP (see lifestealMultiplier in combat.js).
    lifesteal: { percent: 0.15 }
  },
  werewolf: {
    id: 'werewolf',
    name: 'Werewolf',
    flavor: 'A werewolf never loses the fight on purpose -- the change just makes sure losing stops being an option.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, vitality: 6 },
    requiredTrait: 'feralBlood',
    statScaling: { attack: 1.05, defense: 0.6, magicPower: 0.05, critChance: 0.85 },
    allowedWeaponTypes: ['gauntlet'],
    bonusActivityIds: [],
    // Bonus crit chance once HP drops below the threshold (see feralCritBonus in combat.js).
    feral: { hpThreshold: 0.4, critChanceBonus: 20 }
  },
  duelist: {
    id: 'duelist',
    name: 'Duelist',
    flavor: 'A duelist never swings twice -- the first cut was already the only one that mattered.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, vitality: 6 },
    requiredTrait: 'perfectForm',
    statScaling: { attack: 0.95, defense: 0.45, magicPower: 0.1, critChance: 1.15 },
    allowedWeaponTypes: ['sword', 'dagger'],
    bonusActivityIds: []
  },
  blacksmith: {
    id: 'blacksmith',
    name: 'Blacksmith',
    flavor: 'A blacksmith never trusts a blade they didn\'t temper themselves -- the ones that look finished usually aren\'t.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, luck: 6 },
    requiredTrait: 'forgeTouched',
    statScaling: { attack: 0.9, defense: 0.95, magicPower: 0.15, critChance: 0.45 },
    allowedWeaponTypes: ['hammer', 'gauntlet'],
    bonusActivityIds: []
  },
  hunter: {
    id: 'hunter',
    name: 'Hunter',
    flavor: 'A hunter never chases the trail -- they just wait where it was always going to end up.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, intellect: 6 },
    requiredTrait: 'trackersInstinct',
    statScaling: { attack: 0.9, defense: 0.5, magicPower: 0.15, critChance: 0.85 },
    allowedWeaponTypes: ['bow', 'dagger'],
    bonusActivityIds: []
  },
  geomancer: {
    id: 'geomancer',
    name: 'Geomancer',
    flavor: 'A geomancer never argues with the ground -- they just remind it whose side it\'s supposed to be on.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, intellect: 6 },
    requiredTrait: 'stoneSense',
    statScaling: { attack: 0.6, defense: 0.85, magicPower: 0.9, critChance: 0.4 },
    allowedWeaponTypes: ['staff', 'hammer'],
    bonusActivityIds: ['study']
  },
  inquisitor: {
    id: 'inquisitor',
    name: 'Inquisitor',
    flavor: 'An inquisitor never asks the question twice -- the first answer is always the true one, whether or not it was the honest one.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, luck: 7 },
    requiredTrait: 'zealousGaze',
    statScaling: { attack: 0.8, defense: 0.75, magicPower: 0.5, critChance: 0.6 },
    allowedWeaponTypes: ['hammer', 'dagger'],
    bonusActivityIds: []
  },
  puppeteer: {
    id: 'puppeteer',
    name: 'Puppeteer',
    flavor: 'A puppeteer never lifts a finger in the fight -- the strings were already pulled before anyone noticed they existed.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, agility: 6 },
    requiredTrait: 'stringsAttached',
    statScaling: { attack: 0.5, defense: 0.4, magicPower: 0.95, critChance: 0.75 },
    allowedWeaponTypes: ['dagger', 'staff'],
    bonusActivityIds: ['study']
  },
  valkyrie: {
    id: 'valkyrie',
    name: 'Valkyrie',
    flavor: 'A valkyrie never asks whether the fallen deserved the field -- only whether they stood on it well.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, luck: 6 },
    requiredTrait: 'wingedOath',
    statScaling: { attack: 1.0, defense: 0.65, magicPower: 0.2, critChance: 0.75 },
    allowedWeaponTypes: ['spear', 'sword'],
    bonusActivityIds: []
  },
  reaper: {
    id: 'reaper',
    name: 'Reaper',
    flavor: 'A reaper never checks whether the harvest is ready -- by the time they\'ve arrived, it already was.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, intellect: 7 },
    requiredTrait: 'harvestersEdge',
    statScaling: { attack: 0.85, defense: 0.4, magicPower: 0.6, critChance: 1.0 },
    allowedWeaponTypes: ['dagger', 'staff'],
    bonusActivityIds: []
  },
  tamer: {
    id: 'tamer',
    name: 'Tamer',
    flavor: 'A tamer never breaks a creature\'s will -- they just wait for it to notice sharing the fight beats surviving it alone.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 7, agility: 6 },
    requiredTrait: 'packBond',
    statScaling: { attack: 0.8, defense: 0.6, magicPower: 0.25, critChance: 0.7 },
    allowedWeaponTypes: ['bow', 'gauntlet'],
    bonusActivityIds: []
  },
  scholar: {
    id: 'scholar',
    name: 'Scholar',
    flavor: 'A scholar never fights the fight in front of them -- they already won the one in the margins of the last book.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 8 },
    requiredTrait: 'boundlessCuriosity',
    statScaling: { attack: 0.3, defense: 0.4, magicPower: 1.2, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    // Extra xp from study activities (see getActivityRates in activityEngine.js).
    studyBonus: { xpMultiplier: 1.3 }
  },
  miner: {
    id: 'miner',
    name: 'Miner',
    flavor: 'A miner never trusts a tunnel that looks finished -- the good ones always have one more seam worth opening.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, vitality: 7 },
    requiredTrait: 'deepDelver',
    statScaling: { attack: 0.75, defense: 0.8, magicPower: 0.1, critChance: 0.4 },
    allowedWeaponTypes: ['hammer', 'gauntlet'],
    bonusActivityIds: ['scavenge'],
    // Better odds/yield from Scavenge the Alleys (see scavengeFind in items.js).
    scavengeBonus: { weightMultiplier: 1.5 }
  },
  farmer: {
    id: 'farmer',
    name: 'Farmer',
    flavor: 'A farmer never rushes the harvest -- the ones who do are the ones replanting the same field twice.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 6, luck: 6 },
    requiredTrait: 'greenThumb',
    statScaling: { attack: 0.55, defense: 0.6, magicPower: 0.2, critChance: 0.5 },
    allowedWeaponTypes: ['hammer', 'dagger'],
    bonusActivityIds: ['work'],
    // Extra gold from Work (see getActivityRates in activityEngine.js).
    workBonus: { goldMultiplier: 1.25 }
  },
  locksmith: {
    id: 'locksmith',
    name: 'Locksmith',
    flavor: 'A locksmith never forces the mechanism -- they just keep asking it the right question until it agrees.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 8 },
    requiredTrait: 'tumblerSense',
    statScaling: { attack: 0.55, defense: 0.4, magicPower: 0.25, critChance: 0.95 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: ['alley_scrap'],
    // Better yield from Alley Scrap (see getActivityRates in activityEngine.js).
    scrapBonus: { goldMultiplier: 1.3 }
  },
  acolyte: {
    id: 'acolyte',
    name: 'Acolyte',
    flavor: 'An acolyte never prays loudly -- the ones worth answering never needed the volume.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, vitality: 6 },
    requiredTrait: 'quietDevotion',
    statScaling: { attack: 0.4, defense: 0.55, magicPower: 0.85, critChance: 0.45 },
    allowedWeaponTypes: ['staff', 'hammer'],
    bonusActivityIds: ['study']
  },
  oracle: {
    id: 'oracle',
    name: 'Oracle',
    flavor: 'An oracle never flinches at the blow -- they saw the shape of it long before the arm finished swinging.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, luck: 7 },
    requiredTrait: 'veiledSight',
    statScaling: { attack: 0.3, defense: 0.5, magicPower: 1.1, critChance: 0.6 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    // Chance to see a crit coming and avoid the extra damage (see foresightChance in combat.js).
    foresight: { dodgeCritChance: 15 }
  },
  crusader: {
    id: 'crusader',
    name: 'Crusader',
    flavor: 'A crusader doesn\'t wait for the cause to be worth it -- the cause gets worth it because they showed up.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, luck: 7 },
    requiredTrait: 'holyZeal',
    statScaling: { attack: 1.0, defense: 0.9, magicPower: 0.3, critChance: 0.5 },
    allowedWeaponTypes: ['sword', 'spear'],
    bonusActivityIds: []
  },
  sentinel: {
    id: 'sentinel',
    name: 'Sentinel',
    flavor: 'A sentinel doesn\'t swing first -- they just make sure whoever does regrets it before the second hit lands.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 8 },
    requiredTrait: 'unbreakableWatch',
    statScaling: { attack: 0.5, defense: 1.1, magicPower: 0.1, critChance: 0.3 },
    allowedWeaponTypes: ['hammer', 'spear'],
    bonusActivityIds: [],
    // Chance to counter-attack when struck (see counterChance in combat.js).
    retaliate: { chance: 20, damageMultiplier: 1.0 }
  },
  cartographer: {
    id: 'cartographer',
    name: 'Cartographer',
    flavor: 'A cartographer never gets lost -- the map was already right, it was the street that hadn\'t caught up yet.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 7 },
    requiredTrait: 'keenMapping',
    statScaling: { attack: 0.45, defense: 0.5, magicPower: 0.4, critChance: 0.85 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: ['rooftop_runs'],
    // Better yield from Rooftop Runs (see getActivityRates in activityEngine.js).
    mapBonus: { goldMultiplier: 1.2 }
  },
  templar: {
    id: 'templar',
    name: 'Templar',
    flavor: 'A templar never separates the prayer from the swing -- by the time the blade lands, both are already finished.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, intellect: 7 },
    requiredTrait: 'oathbound',
    statScaling: { attack: 0.85, defense: 0.95, magicPower: 0.5, critChance: 0.4 },
    allowedWeaponTypes: ['sword', 'staff'],
    bonusActivityIds: [],
    worshipsGods: true // picks a god from gods.js on entering the class
  },
  courier: {
    id: 'courier',
    name: 'Courier',
    flavor: 'A courier never explains how they got there first -- the route they took was never the one anyone else saw.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7 },
    requiredTrait: 'swiftFeet',
    statScaling: { attack: 0.5, defense: 0.35, magicPower: 0.1, critChance: 0.8 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: ['footwork'],
    // Extra xp from Footwork (see getActivityRates in activityEngine.js).
    courierBonus: { xpMultiplier: 1.2 }
  },
  herald: {
    id: 'herald',
    name: 'Herald',
    flavor: 'A herald doesn\'t ask the field to listen -- the field was already going to, the moment they opened their mouth.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 8 },
    requiredTrait: 'commandingVoice',
    statScaling: { attack: 1.15, defense: 0.6, magicPower: 0.15, critChance: 0.55 },
    allowedWeaponTypes: ['sword', 'hammer'],
    bonusActivityIds: []
  },
  chef: {
    id: 'chef',
    name: 'Chef',
    flavor: 'A chef never times the dish by the clock -- the clock\'s just along for the ride once the smell tells them it\'s ready.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 6, luck: 7 },
    requiredTrait: 'perfectPalate',
    statScaling: { attack: 0.5, defense: 0.55, magicPower: 0.3, critChance: 0.6 },
    allowedWeaponTypes: ['dagger', 'hammer'],
    bonusActivityIds: ['odd_jobs'],
    // Extra gold from Odd Jobs (see getActivityRates in activityEngine.js).
    choreBonus: { goldMultiplier: 1.2 }
  },
  weaver: {
    id: 'weaver',
    name: 'Weaver',
    flavor: 'A weaver never stands where the blow is aimed -- the thread already moved them somewhere else by the time it lands.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, intellect: 8 },
    requiredTrait: 'threadSight',
    statScaling: { attack: 0.4, defense: 0.5, magicPower: 0.85, critChance: 0.6 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study'],
    // Flat chance to evade an incoming attack entirely (see evasionChance in combat.js).
    evasion: { dodgeChance: 12 }
  },
  saboteur: {
    id: 'saboteur',
    name: 'Saboteur',
    flavor: 'A saboteur never sticks around for the bang -- by the time anyone hears it, the job was already finished.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, luck: 7 },
    requiredTrait: 'demolitionsInstinct',
    statScaling: { attack: 0.7, defense: 0.4, magicPower: 0.2, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'gun'],
    bonusActivityIds: []
  },
  diver: {
    id: 'diver',
    name: 'Diver',
    flavor: 'A diver never fights the current -- they just wait for it to carry them exactly where the fight already was.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 7, agility: 7 },
    requiredTrait: 'depthsCalling',
    statScaling: { attack: 0.65, defense: 0.7, magicPower: 0.15, critChance: 0.65 },
    allowedWeaponTypes: ['spear', 'dagger'],
    bonusActivityIds: []
  },
  juggler: {
    id: 'juggler',
    name: 'Juggler',
    flavor: 'A juggler never drops the one that matters -- everything else in the air was just there to make that look hard.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 7, agility: 6 },
    requiredTrait: 'steadyHands',
    statScaling: { attack: 0.55, defense: 0.4, magicPower: 0.2, critChance: 1.05 },
    allowedWeaponTypes: ['dagger'],
    bonusActivityIds: []
  },
  collector: {
    id: 'collector',
    name: 'Collector',
    flavor: 'A collector never walks away from a find empty-handed -- the trick was never finding it, just recognizing it.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { luck: 7, vitality: 7 },
    requiredTrait: 'magpieEye',
    statScaling: { attack: 0.45, defense: 0.6, magicPower: 0.3, critChance: 0.75 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: ['scavenge']
  },
  runeweaver: {
    id: 'runeweaver',
    name: 'Runeweaver',
    flavor: 'A runeweaver never casts the spell twice -- the rune was already going to say it again on its own.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 8, luck: 6 },
    requiredTrait: 'runicAttunement',
    statScaling: { attack: 0.35, defense: 0.45, magicPower: 1.2, critChance: 0.55 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  stormcaller: {
    id: 'stormcaller',
    name: 'Stormcaller',
    flavor: 'A stormcaller never calls down the lightning -- they just stop telling it to wait.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, vitality: 8 },
    requiredTrait: 'eyeOfTheStorm',
    statScaling: { attack: 0.5, defense: 0.6, magicPower: 1.0, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'hammer'],
    bonusActivityIds: ['study']
  },
  frostknight: {
    id: 'frostknight',
    name: 'Frostknight',
    flavor: 'A frostknight doesn\'t block the blow -- the cold already slowed it before it got anywhere worth blocking.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, intellect: 7 },
    requiredTrait: 'wintersOath',
    statScaling: { attack: 0.9, defense: 0.9, magicPower: 0.45, critChance: 0.4 },
    allowedWeaponTypes: ['sword', 'spear'],
    bonusActivityIds: []
  },
  shadowmancer: {
    id: 'shadowmancer',
    name: 'Shadowmancer',
    flavor: 'A shadowmancer never steps into the dark -- the dark was already theirs before they bothered to walk in.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, agility: 6 },
    requiredTrait: 'umbralWhisper',
    statScaling: { attack: 0.4, defense: 0.4, magicPower: 1.1, critChance: 0.75 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  ashborn: {
    id: 'ashborn',
    name: 'Ashborn',
    flavor: 'An ashborn doesn\'t flinch from the burn -- it already decided a long time ago whose fire this was.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 8, vitality: 6 },
    requiredTrait: 'emberHeart',
    statScaling: { attack: 1.0, defense: 0.7, magicPower: 0.3, critChance: 0.5 },
    allowedWeaponTypes: ['sword', 'hammer'],
    bonusActivityIds: []
  },
  starseer: {
    id: 'starseer',
    name: 'Starseer',
    flavor: 'A starseer doesn\'t read the stars for an answer -- the answer was already written, long before the question existed to ask it.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, luck: 8 },
    requiredTrait: 'cosmicSight',
    statScaling: { attack: 0.3, defense: 0.45, magicPower: 1.15, critChance: 0.65 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  moonblade: {
    id: 'moonblade',
    name: 'Moonblade',
    flavor: 'A moonblade never strikes under a clouded sky -- they just wait for the light to catch the edge first.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 8, luck: 6 },
    requiredTrait: 'lunarEdge',
    statScaling: { attack: 0.85, defense: 0.4, magicPower: 0.25, critChance: 1.1 },
    allowedWeaponTypes: ['katana', 'dagger'],
    bonusActivityIds: []
  },
  wyrmbreaker: {
    id: 'wyrmbreaker',
    name: 'Wyrmbreaker',
    flavor: 'A wyrmbreaker doesn\'t hunt the dragon for the gold -- the gold just happens to be sitting where the dragon used to be.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 8, agility: 6 },
    requiredTrait: 'drakebane',
    statScaling: { attack: 1.1, defense: 0.65, magicPower: 0.1, critChance: 0.6 },
    allowedWeaponTypes: ['sword', 'spear'],
    bonusActivityIds: []
  },
  hexknight: {
    id: 'hexknight',
    name: 'Hexknight',
    flavor: 'A hexknight\'s blade doesn\'t need to land true -- the curse riding along it was never the part that could miss.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, luck: 8 },
    requiredTrait: 'cursewroughtBlade',
    statScaling: { attack: 0.85, defense: 0.6, magicPower: 0.45, critChance: 0.7 },
    allowedWeaponTypes: ['sword', 'staff'],
    bonusActivityIds: []
  },
  soulbinder: {
    id: 'soulbinder',
    name: 'Soulbinder',
    flavor: 'A soulbinder never asks a spirit to stay -- the chain was already fastened before either of them noticed.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 8, vitality: 6 },
    requiredTrait: 'tetheredSoul',
    statScaling: { attack: 0.3, defense: 0.5, magicPower: 1.15, critChance: 0.5 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  gravewarden: {
    id: 'gravewarden',
    name: 'Gravewarden',
    flavor: 'A gravewarden doesn\'t fear what climbs out of the ground -- they just make sure it climbs back in.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, vitality: 8 },
    requiredTrait: 'deathlessVigil',
    statScaling: { attack: 0.7, defense: 1.0, magicPower: 0.3, critChance: 0.35 },
    allowedWeaponTypes: ['hammer', 'gauntlet'],
    bonusActivityIds: []
  },
  sandreaver: {
    id: 'sandreaver',
    name: 'Sandreaver',
    flavor: 'A sandreaver never fights in the heat of the day -- they just wait for everyone else to stop being able to.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, vitality: 8 },
    requiredTrait: 'duneborn',
    statScaling: { attack: 0.8, defense: 0.55, magicPower: 0.15, critChance: 0.7 },
    allowedWeaponTypes: ['sword', 'dagger'],
    bonusActivityIds: []
  },
  myrmidon: {
    id: 'myrmidon',
    name: 'Myrmidon',
    flavor: 'A myrmidon never breaks formation -- the line only looks unbreakable because nobody in it considers leaving.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, vitality: 8 },
    requiredTrait: 'phalanxDiscipline',
    statScaling: { attack: 0.95, defense: 0.95, magicPower: 0.1, critChance: 0.4 },
    allowedWeaponTypes: ['spear', 'sword'],
    bonusActivityIds: []
  },
  tidecaller: {
    id: 'tidecaller',
    name: 'Tidecaller',
    flavor: 'A tidecaller never argues with the sea -- they just remind it which way it was already leaning.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 8 },
    requiredTrait: 'tidebound',
    statScaling: { attack: 0.4, defense: 0.55, magicPower: 1.0, critChance: 0.6 },
    allowedWeaponTypes: ['staff', 'spear'],
    bonusActivityIds: ['study']
  },
  gorgonblade: {
    id: 'gorgonblade',
    name: 'Gorgonblade',
    flavor: 'A gorgonblade doesn\'t need the stare to land -- by the time an enemy meets their eyes, the cut\'s already decided.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 8, strength: 6 },
    requiredTrait: 'gorgonsGaze',
    statScaling: { attack: 0.75, defense: 0.6, magicPower: 0.6, critChance: 0.55 },
    allowedWeaponTypes: ['sword', 'dagger'],
    bonusActivityIds: []
  },
  chimera: {
    id: 'chimera',
    name: 'Chimera',
    flavor: 'A chimera doesn\'t choose which half answers the fight -- whichever one the moment calls for was always already awake.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, agility: 6, vitality: 6 },
    requiredTrait: 'chimericBlood',
    statScaling: { attack: 0.9, defense: 0.7, magicPower: 0.2, critChance: 0.7 },
    allowedWeaponTypes: ['gauntlet', 'dagger'],
    bonusActivityIds: []
  },
  wraithblade: {
    id: 'wraithblade',
    name: 'Wraithblade',
    flavor: 'A wraithblade doesn\'t open the door -- they were already on the other side of it before anyone heard a knock.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 8, intellect: 7 },
    requiredTrait: 'spectralStep',
    statScaling: { attack: 0.75, defense: 0.35, magicPower: 0.5, critChance: 0.85 },
    allowedWeaponTypes: ['dagger', 'katana'],
    bonusActivityIds: []
  },
  ironsoul: {
    id: 'ironsoul',
    name: 'Ironsoul',
    flavor: 'An ironsoul doesn\'t need the plating to feel like armor anymore -- whatever\'s underneath stopped being just flesh a while ago.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 8, intellect: 8 },
    requiredTrait: 'forgedSoul',
    statScaling: { attack: 0.9, defense: 0.9, magicPower: 0.4, critChance: 0.3 },
    allowedWeaponTypes: ['hammer', 'gauntlet'],
    bonusActivityIds: []
  },
  glintscale: {
    id: 'glintscale',
    name: 'Glintscale',
    flavor: 'A glintscale doesn\'t cast the spell and watch it land -- the scales along their arm already knew which way it was going.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, intellect: 8 },
    requiredTrait: 'dragonkin',
    statScaling: { attack: 0.5, defense: 0.5, magicPower: 0.95, critChance: 0.65 },
    allowedWeaponTypes: ['staff', 'katana'],
    bonusActivityIds: ['study']
  },
  mistshade: {
    id: 'mistshade',
    name: 'Mistshade',
    flavor: 'A mistshade never really leaves the room -- the fog just stops bothering to show where they went.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, luck: 8 },
    requiredTrait: 'fogbornGrace',
    statScaling: { attack: 0.6, defense: 0.4, magicPower: 0.3, critChance: 0.95 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: []
  },
  skyrend: {
    id: 'skyrend',
    name: 'Skyrend',
    flavor: 'A skyrend never throws with the wind -- they just stop asking it to wait its turn.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, agility: 8 },
    requiredTrait: 'galeborn',
    statScaling: { attack: 0.95, defense: 0.45, magicPower: 0.2, critChance: 0.75 },
    allowedWeaponTypes: ['spear', 'bow'],
    bonusActivityIds: []
  },
  thornlord: {
    id: 'thornlord',
    name: 'Thornlord',
    flavor: 'A thornlord never chases the wound -- whoever lands the first blow finds the second one already growing back at them.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 8, vitality: 7 },
    requiredTrait: 'livingBramble',
    statScaling: { attack: 0.85, defense: 0.85, magicPower: 0.35, critChance: 0.4 },
    allowedWeaponTypes: ['hammer', 'spear'],
    bonusActivityIds: []
  },
  nightbloom: {
    id: 'nightbloom',
    name: 'Nightbloom',
    flavor: 'A nightbloom never needs the second cut -- the first one was already carrying everything it needed to finish the job.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 8, luck: 7 },
    requiredTrait: 'venomkissed',
    statScaling: { attack: 0.65, defense: 0.4, magicPower: 0.45, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: []
  },
  moltenfist: {
    id: 'moltenfist',
    name: 'Moltenfist',
    flavor: 'A moltenfist never pulls the punch -- the heat underneath was always going to land whether the knuckles did or not.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 7, intellect: 8 },
    requiredTrait: 'magmaVeins',
    statScaling: { attack: 1.0, defense: 0.6, magicPower: 0.5, critChance: 0.45 },
    allowedWeaponTypes: ['gauntlet'],
    bonusActivityIds: []
  },
  skinwalker: {
    id: 'skinwalker',
    name: 'Skinwalker',
    flavor: 'A skinwalker never commits to one shape -- the fight decides which hide was the right one to be wearing.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, luck: 8 },
    requiredTrait: 'shiftingHide',
    statScaling: { attack: 0.7, defense: 0.5, magicPower: 0.35, critChance: 0.8 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: []
  },
  boneshaper: {
    id: 'boneshaper',
    name: 'Boneshaper',
    flavor: 'A boneshaper doesn\'t ask what the skeleton used to be -- they just decide what it\'s going to be from here.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, strength: 8 },
    requiredTrait: 'marrowcraft',
    statScaling: { attack: 0.8, defense: 0.75, magicPower: 0.55, critChance: 0.4 },
    allowedWeaponTypes: ['hammer', 'dagger'],
    bonusActivityIds: []
  },
  wildsinger: {
    id: 'wildsinger',
    name: 'Wildsinger',
    flavor: 'A wildsinger never calls the pack to fight -- by the time the song ends, the fight\'s already decided to leave.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 8, luck: 6 },
    requiredTrait: 'wildsong',
    statScaling: { attack: 0.6, defense: 0.7, magicPower: 0.5, critChance: 0.55 },
    allowedWeaponTypes: ['bow', 'staff'],
    bonusActivityIds: []
  },
  fateweaver: {
    id: 'fateweaver',
    name: 'Fateweaver',
    flavor: 'A fateweaver never casts the spell that wins the fight -- they just trim the one thread that was always going to lose it.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 7, luck: 7, vitality: 6 },
    requiredTrait: 'threadOfFate',
    statScaling: { attack: 0.35, defense: 0.5, magicPower: 1.05, critChance: 0.65 },
    allowedWeaponTypes: ['staff', 'dagger'],
    bonusActivityIds: ['study']
  },
  voidstalker: {
    id: 'voidstalker',
    name: 'Voidstalker',
    flavor: 'A voidstalker never steps through the dark -- the space on the other side just agrees it was always standing there.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 7, intellect: 6, luck: 6 },
    requiredTrait: 'voidsight',
    statScaling: { attack: 0.6, defense: 0.4, magicPower: 0.55, critChance: 0.85 },
    allowedWeaponTypes: ['dagger', 'bow'],
    bonusActivityIds: []
  },
  astralguard: {
    id: 'astralguard',
    name: 'Astralguard',
    flavor: 'An astralguard doesn\'t wait for the stars to align -- they\'ve already decided which ones have to.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { strength: 6, intellect: 7, luck: 6 },
    requiredTrait: 'starboundWard',
    statScaling: { attack: 0.65, defense: 0.85, magicPower: 0.5, critChance: 0.45 },
    allowedWeaponTypes: ['hammer', 'staff'],
    bonusActivityIds: []
  },
  webslinger: {
    id: 'webslinger',
    name: 'Webslinger',
    flavor: 'The city doesn\'t call for a hero so much as look up and find one already swinging past.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { agility: 6, luck: 6, vitality: 7 },
    requiredTrait: 'dangerInstinct',
    statScaling: { attack: 0.8, defense: 0.6, magicPower: 0.1, critChance: 1.2 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    evolution: { classId: 'streetlineprowler', unlockLevel: 15 }
  },
  streetlineprowler: {
    id: 'streetlineprowler',
    name: 'Streetline Prowler',
    flavor: 'By the time the alarm goes up, the trail\'s already three blocks cold.',
    tier: 2,
    evolvesFrom: 'webslinger',
    statScaling: { attack: 0.95, defense: 0.75, magicPower: 0.15, critChance: 1.4 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    evolution: { classId: 'rooftopsentinel', unlockLevel: 30 }
  },
  rooftopsentinel: {
    id: 'rooftopsentinel',
    name: 'Rooftop Sentinel',
    flavor: 'Nobody spots a rooftop sentinel until the ledge is already empty.',
    tier: 3,
    evolvesFrom: 'streetlineprowler',
    statScaling: { attack: 1.1, defense: 0.9, magicPower: 0.15, critChance: 1.6 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    evolution: { classId: 'highrisevigilante', unlockLevel: 45 }
  },
  highrisevigilante: {
    id: 'highrisevigilante',
    name: 'Highrise Vigilante',
    flavor: 'Forty stories up, the vigilante isn\'t hiding -- there\'s just nothing worth looking for.',
    tier: 4,
    evolvesFrom: 'rooftopsentinel',
    statScaling: { attack: 1.3, defense: 1.05, magicPower: 0.2, critChance: 1.85 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    evolution: { classId: 'skylinephantom', unlockLevel: 65 }
  },
  skylinephantom: {
    id: 'skylinephantom',
    name: 'Skyline Phantom',
    flavor: 'The skyline doesn\'t hide a phantom -- it just stops mentioning where they went.',
    tier: 5,
    evolvesFrom: 'highrisevigilante',
    statScaling: { attack: 1.5, defense: 1.2, magicPower: 0.2, critChance: 2.1 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: [],
    evolution: { classId: 'metropolisguardian', unlockLevel: 90 }
  },
  metropolisguardian: {
    id: 'metropolisguardian',
    name: 'Metropolis Guardian',
    flavor: 'A city doesn\'t thank its guardian -- it just stops noticing how quiet the nights got.',
    tier: 6,
    evolvesFrom: 'skylinephantom',
    statScaling: { attack: 1.8, defense: 1.4, magicPower: 0.25, critChance: 2.5 },
    allowedWeaponTypes: ['dagger', 'gauntlet'],
    bonusActivityIds: []
  },
  corpsecultivator: {
    id: 'corpsecultivator',
    name: 'Corpse Cultivator',
    flavor: 'Every corpse left on a field is a lesson somebody paid for in full -- you\'re just the one still around to read it.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { vitality: 7, intellect: 6 },
    requiredTrait: 'corpseQi',
    statScaling: { attack: 0.7, defense: 0.9, magicPower: 0.5, critChance: 0.4 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'charneladept', unlockLevel: 15 }
  },
  charneladept: {
    id: 'charneladept',
    name: 'Charnel Adept',
    flavor: 'A charnel adept stops flinching at the smell long before anyone else stops noticing they have.',
    tier: 2,
    evolvesFrom: 'corpsecultivator',
    statScaling: { attack: 0.85, defense: 1.1, magicPower: 0.65, critChance: 0.5 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'graveweaver', unlockLevel: 30 }
  },
  graveweaver: {
    id: 'graveweaver',
    name: 'Graveweaver',
    flavor: 'Graveweavers don\'t dig up secrets -- the ground hands them over once it\'s tired of keeping them.',
    tier: 3,
    evolvesFrom: 'charneladept',
    statScaling: { attack: 1.0, defense: 1.3, magicPower: 0.85, critChance: 0.6 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'charnellord', unlockLevel: 45 }
  },
  charnellord: {
    id: 'charnellord',
    name: 'Charnel Lord',
    flavor: 'Nobody argues with a charnel lord\'s ledger -- every name on it already agreed to be there.',
    tier: 4,
    evolvesFrom: 'graveweaver',
    statScaling: { attack: 1.15, defense: 1.55, magicPower: 1.05, critChance: 0.7 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'undyingcultivator', unlockLevel: 65 }
  },
  undyingcultivator: {
    id: 'undyingcultivator',
    name: 'Undying Cultivator',
    flavor: 'An undying cultivator stopped counting years around the same time years stopped counting them.',
    tier: 5,
    evolvesFrom: 'charnellord',
    statScaling: { attack: 1.3, defense: 1.8, magicPower: 1.3, critChance: 0.8 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'undyingsovereign', unlockLevel: 90 }
  },
  undyingsovereign: {
    id: 'undyingsovereign',
    name: 'Undying Sovereign',
    flavor: 'An Undying Sovereign doesn\'t outlive their enemies -- they just outlast the idea that death was ever the end of the conversation.',
    tier: 6,
    evolvesFrom: 'undyingcultivator',
    statScaling: { attack: 1.5, defense: 2.1, magicPower: 1.6, critChance: 0.95 },
    allowedWeaponTypes: ['dagger', 'gauntlet', 'staff'],
    bonusActivityIds: ['study']
  },
  novicemechanic: {
    id: 'novicemechanic',
    name: 'Novice Mechanic',
    flavor: 'Novice mechanics get workshop scraps and side jobs -- nobody trusts the big commissions to unproven hands.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, agility: 6 },
    requiredTrait: 'clockworkMind',
    statScaling: { attack: 0.6, defense: 0.5, magicPower: 0.6, critChance: 0.7 },
    allowedWeaponTypes: ['dagger', 'bow', 'staff', 'gauntlet', 'gun'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'engineer', branchId: 'apprentice', unlockApprenticeshipLevel: 10 }
  },
  engineer: {
    id: 'engineer',
    name: 'Engineer',
    flavor: 'An engineer\'s name goes on the plans, not the credit -- the machine gets the applause.',
    tier: 2,
    evolvesFrom: 'novicemechanic',
    statScaling: { attack: 0.8, defense: 0.6, magicPower: 0.8, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'bow', 'staff', 'gauntlet', 'gun'],
    bonusActivityIds: ['study'],
    evolutions: [
      { classId: 'runesmith', unlockLevel: 25, requiredTraitId: 'runicInsight' },
      { classId: 'sniper', unlockLevel: 25 },
      { classId: 'mechknight', unlockLevel: 25 }
    ]
  },
  sniper: {
    id: 'sniper',
    name: 'Sniper',
    flavor: 'A sniper only takes the shot once -- everything before it was just waiting for the wind to agree.',
    tier: 3,
    evolvesFrom: 'engineer',
    statScaling: { attack: 1.3, defense: 0.5, magicPower: 0.3, critChance: 1.4 },
    allowedWeaponTypes: ['gun'],
    bonusActivityIds: ['study']
  },
  mechknight: {
    id: 'mechknight',
    name: 'Mech Knight',
    flavor: 'A mech knight doesn\'t dodge the blow -- the plating just decides it wasn\'t worth transmitting.',
    tier: 3,
    evolvesFrom: 'engineer',
    statScaling: { attack: 1.1, defense: 1.3, magicPower: 0.3, critChance: 0.5 },
    allowedWeaponTypes: ['gauntlet'],
    bonusActivityIds: ['study']
  },
  runesmith: {
    id: 'runesmith',
    name: 'Runesmith',
    flavor: 'Runesmiths are the ones other smiths quietly ask for favors -- and quietly never mention by name.',
    tier: 3,
    evolvesFrom: 'engineer',
    statScaling: { attack: 1.0, defense: 0.7, magicPower: 1.0, critChance: 1.0 },
    allowedWeaponTypes: ['dagger', 'bow', 'staff', 'gauntlet', 'gun'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'archmechanist', unlockLevel: 40 }
  },
  archmechanist: {
    id: 'archmechanist',
    name: 'Archmechanist',
    flavor: 'An archmechanist doesn\'t need to be in the room -- their automatons already are.',
    tier: 4,
    evolvesFrom: 'runesmith',
    statScaling: { attack: 1.2, defense: 0.8, magicPower: 1.2, critChance: 1.1 },
    allowedWeaponTypes: ['dagger', 'bow', 'staff', 'gauntlet', 'gun'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'technomancer', unlockLevel: 60 }
  },
  technomancer: {
    id: 'technomancer',
    name: 'Technomancer',
    flavor: 'Nobody agrees where the technomancer ends and the machine begins -- least of all the technomancer.',
    tier: 5,
    evolvesFrom: 'archmechanist',
    statScaling: { attack: 1.4, defense: 0.9, magicPower: 1.4, critChance: 1.2 },
    allowedWeaponTypes: ['dagger', 'bow', 'staff', 'gauntlet', 'gun'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'clockworkgod', unlockLevel: 85 }
  },
  cultivator: {
    id: 'cultivator',
    name: 'Cultivator',
    flavor: 'The manual promised enlightenment in a hundred years. You\'re not waiting that long.',
    tier: 1,
    unlockLevel: 5,
    unlockAttributeReqs: { intellect: 6, luck: 6 },
    requiredTrait: 'daoInsight',
    statScaling: { attack: 0.5, defense: 0.6, magicPower: 0.8, critChance: 0.6 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'qiadept', unlockLevel: 15 }
  },
  qiadept: {
    id: 'qiadept',
    name: 'Qi Adept',
    flavor: 'An adept\'s qi answers before the thought finishes forming -- the meridians already know where it\'s needed.',
    tier: 2,
    evolvesFrom: 'cultivator',
    statScaling: { attack: 0.6, defense: 0.75, magicPower: 1.0, critChance: 0.75 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'meridianbreaker', unlockLevel: 30 }
  },
  meridianbreaker: {
    id: 'meridianbreaker',
    name: 'Meridian Breaker',
    flavor: 'Every wall in the body was put there for a reason. A meridian breaker stopped caring what it was.',
    tier: 3,
    evolvesFrom: 'qiadept',
    statScaling: { attack: 0.75, defense: 0.95, magicPower: 1.25, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'coreformer', unlockLevel: 45 }
  },
  coreformer: {
    id: 'coreformer',
    name: 'Core Former',
    flavor: 'Nobody argues with a core former\'s pace -- the dao doesn\'t rush, and neither do they, not anymore.',
    tier: 4,
    evolvesFrom: 'meridianbreaker',
    statScaling: { attack: 0.9, defense: 1.15, magicPower: 1.5, critChance: 1.05 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study'],
    evolution: { classId: 'nascentsoul', unlockLevel: 65 }
  },
  nascentsoul: {
    id: 'nascentsoul',
    name: 'Nascent Soul',
    flavor: 'A nascent soul doesn\'t fear the body failing -- there\'s already somewhere else to go.',
    tier: 5,
    evolvesFrom: 'coreformer',
    statScaling: { attack: 1.05, defense: 1.4, magicPower: 1.8, critChance: 1.2 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study'],
    evolutions: [
      { classId: 'ascendant', unlockLevel: 90 },
      { classId: 'golemmancer', unlockLevel: 90 }
    ]
  },
  ascendant: {
    id: 'ascendant',
    name: 'Ascendant',
    flavor: 'The heavens don\'t notice an ascendant crossing the tribulation -- by the time they would, it\'s already over.',
    tier: 6,
    evolvesFrom: 'nascentsoul',
    statScaling: { attack: 1.2, defense: 1.65, magicPower: 2.1, critChance: 1.4 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study']
  },
  golemmancer: {
    id: 'golemmancer',
    name: 'Golemmancer',
    flavor: 'A golemmancer stopped needing a body that listens -- clay and stone never argue back.',
    tier: 6,
    evolvesFrom: 'nascentsoul',
    statScaling: { attack: 1.0, defense: 2.0, magicPower: 1.9, critChance: 0.9 },
    allowedWeaponTypes: ['dagger', 'staff', 'sword'],
    bonusActivityIds: ['study']
  },
  clockworkgod: {
    id: 'clockworkgod',
    name: 'Clockwork Divinity',
    flavor: 'Scholars argue whether Clockwork Divinity is a title or a species -- the gearwork stopped caring either way.',
    tier: 6,
    evolvesFrom: 'technomancer',
    statScaling: { attack: 1.8, defense: 1.2, magicPower: 1.8, critChance: 1.5 },
    allowedWeaponTypes: null,
    bonusActivityIds: ['study']
  }
};

export const CLASS_CHOICE_LEVEL = 5;
export const CLASS_CHOICES = ['fighter', 'mage', 'rogue'];
export const SECRET_CLASS_IDS = ['battlemage', 'warden', 'trickster', 'novicemechanic', 'webslinger', 'corpsecultivator', 'cultivator', 'archer', 'fortuneteller', 'warrior', 'ronin', 'squire', 'viking', 'shaman', 'beastmaster', 'spiritmaster', 'cleric', 'monk', 'alchemist', 'paladin', 'bard', 'druid', 'pirate', 'ninja', 'bloodmage', 'berserker', 'gladiator', 'witch', 'dancer', 'illusionist', 'dragoon', 'merchant', 'avatar', 'necromancer', 'gunslinger', 'summoner', 'jester', 'vampire', 'werewolf', 'duelist', 'blacksmith', 'hunter', 'geomancer', 'inquisitor', 'puppeteer', 'valkyrie', 'reaper', 'tamer', 'scholar', 'miner', 'farmer', 'locksmith', 'acolyte', 'oracle', 'crusader', 'sentinel', 'cartographer', 'templar', 'courier', 'herald', 'chef', 'weaver', 'saboteur', 'diver', 'juggler', 'collector', 'runeweaver', 'stormcaller', 'frostknight', 'shadowmancer', 'ashborn', 'starseer', 'moonblade', 'wyrmbreaker', 'hexknight', 'soulbinder', 'gravewarden', 'sandreaver', 'myrmidon', 'tidecaller', 'gorgonblade', 'chimera', 'wraithblade', 'ironsoul', 'glintscale', 'mistshade', 'skyrend', 'thornlord', 'nightbloom', 'moltenfist', 'skinwalker', 'boneshaper', 'wildsinger', 'fateweaver', 'voidstalker', 'astralguard'];
