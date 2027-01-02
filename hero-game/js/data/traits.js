export const HIDDEN_TRAITS = {
  brawlersBlood: {
    id: 'brawlersBlood',
    name: "Brawler's Blood",
    flavor: 'Something in your bones was built for a fight -- you swing harder than your frame suggests.',
    tags: ['fighter'],
    requirement: (a) => a.strength >= 7,
    weight: 3,
    statBonuses: { attack: 3 }
  },
  arcaneFortune: {
    id: 'arcaneFortune',
    name: 'Arcane Fortune',
    flavor: 'Luck bends around your spellcraft in ways no tutor could teach.',
    tags: ['mage'],
    secretClass: 'battlemage',
    requirement: (a) => a.intellect >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { critChance: 4 }
  },
  stonewoken: {
    id: 'stonewoken',
    name: 'Stonewoken',
    flavor: 'Your body sets like stone under pressure -- blows that should stagger you barely register.',
    tags: ['fighter'],
    secretClass: 'warden',
    requirement: (a) => a.vitality >= 7 && a.strength >= 6,
    weight: 2,
    statBonuses: { defense: 4 }
  },
  silverTongue: {
    id: 'silverTongue',
    name: 'Silver Tongue',
    flavor: 'Openings appear for you that no one else seems to notice.',
    tags: ['rogue'],
    secretClass: 'trickster',
    requirement: (a) => a.agility >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { critChance: 3 }
  },
  clockworkMind: {
    id: 'clockworkMind',
    name: 'Clockwork Mind',
    flavor: 'Gears turn behind your eyes -- you see the mechanism inside every problem.',
    tags: ['novicemechanic'],
    secretClass: 'novicemechanic',
    requirement: (a) => a.intellect >= 6 && a.agility >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 2 },
    // Not eligible for the passive roll/auto-grant below -- this one is only
    // handed out by finishing the "Tinker with the Cog" activity, which
    // itself only appears once a Bent Cog turns up from Scavenge. The
    // attribute requirement above still gates the actual class unlock
    // (checked separately in classPanel.js), so stats still matter -- this
    // trait is just the "you noticed the thing" half of it.
    manualOnly: true
  },
  runicInsight: {
    id: 'runicInsight',
    name: 'Runic Insight',
    flavor: "You read the relic's script the way you'd read a schematic -- and it's starting to read back.",
    tags: ['engineer'],
    requirement: (a) => a.intellect >= 10,
    weight: 0,
    statBonuses: { magicPower: 3 },
    // Handed out by finishing "Study the Relic" (see activities.js), which
    // itself only appears once a Runic Relic turns up from Workshop Salvage.
    // Gates the Engineer -> Runesmith evolution in classes.js.
    manualOnly: true
  },
  dangerInstinct: {
    id: 'dangerInstinct',
    name: 'Danger Instinct',
    flavor: 'A prickle up your spine warns you a beat before the blow ever lands.',
    tags: ['rogue'],
    secretClass: 'webslinger',
    requirement: (a) => a.agility >= 6 && a.luck >= 6 && a.vitality >= 7,
    weight: 2,
    statBonuses: { critChance: 3, defense: 2 }
  },
  corpseQi: {
    id: 'corpseQi',
    name: 'Corpse Qi',
    flavor: 'Proper cultivators draw power from the sun, the moon, forbidden manuals passed hand to hand -- you found yours kneeling over the dead, and stopped looking further.',
    tags: ['fighter'],
    secretClass: 'corpsecultivator',
    requirement: (a) => a.vitality >= 7 && a.intellect >= 6,
    weight: 2,
    statBonuses: { defense: 3, magicPower: 2 }
  },
  daoInsight: {
    id: 'daoInsight',
    name: 'Dao Insight',
    flavor: 'You read the qi in a room the way others read a face -- and it never lies to you.',
    tags: ['mage'],
    secretClass: 'cultivator',
    requirement: (a) => a.intellect >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { magicPower: 3 }
  },
  keenEye: {
    id: 'keenEye',
    name: 'Keen Eye',
    flavor: 'You pick out the one gap in the guard everyone else swears isn\'t there.',
    tags: ['rogue'],
    secretClass: 'archer',
    requirement: (a) => a.agility >= 6 && a.strength >= 6,
    weight: 2,
    statBonuses: { attack: 3, critChance: 2 }
  },
  fortunesEye: {
    id: 'fortunesEye',
    name: "Fortune's Eye",
    flavor: "You don't predict the outcome. You just stop being surprised by it.",
    tags: ['rogue'],
    secretClass: 'fortuneteller',
    requirement: (a) => a.luck >= 7 && a.intellect >= 6,
    weight: 2,
    statBonuses: { critChance: 3, magicPower: 2 }
  },
  battleForged: {
    id: 'battleForged',
    name: 'Battle-Forged',
    flavor: 'Every drill left a mark, and every mark just made you harder to put down.',
    tags: ['fighter'],
    secretClass: 'warrior',
    requirement: (a) => a.strength >= 6 && a.vitality >= 6,
    weight: 2,
    statBonuses: { attack: 2, defense: 2 }
  },
  wayOfTheBlade: {
    id: 'wayOfTheBlade',
    name: 'Way of the Blade',
    flavor: 'You don\'t think about the cut anymore. You just notice, afterward, that it already happened.',
    tags: ['fighter'],
    secretClass: 'ronin',
    requirement: (a) => a.strength >= 6 && a.agility >= 7,
    weight: 2,
    statBonuses: { attack: 2, critChance: 3 }
  },
  knightlyVow: {
    id: 'knightlyVow',
    name: 'Knightly Vow',
    flavor: 'You made a promise once, to no one in particular. Your sword arm has been keeping it ever since.',
    tags: ['fighter'],
    secretClass: 'squire',
    requirement: (a) => a.strength >= 7 && a.intellect >= 6,
    weight: 2,
    statBonuses: { attack: 2, defense: 3 }
  },
  ironLungs: {
    id: 'ironLungs',
    name: 'Iron Lungs',
    flavor: 'You outlast fights you have no business surviving.',
    tags: ['rogue'],
    requirement: (a) => a.vitality >= 7,
    weight: 3,
    statBonuses: { maxHp: 10 }
  },
  ragingBlood: {
    id: 'ragingBlood',
    name: 'Raging Blood',
    flavor: 'Pain reaches you late, and leaves early -- there\'s usually a fight finished by the time it catches up.',
    tags: ['fighter'],
    secretClass: 'viking',
    requirement: (a) => a.strength >= 7 && a.vitality >= 7,
    weight: 2,
    statBonuses: { attack: 2, maxHp: 8 }
  },
  spiritTouched: {
    id: 'spiritTouched',
    name: 'Spirit-Touched',
    flavor: 'The wind changes when you speak to it. You stopped pretending that was a coincidence.',
    tags: ['mage'],
    secretClass: 'shaman',
    requirement: (a) => a.intellect >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { magicPower: 2, defense: 2 }
  },
  wildBond: {
    id: 'wildBond',
    name: 'Wild Bond',
    flavor: 'Stray dogs follow you home. Wolves follow you further, and never seem to want anything for it.',
    tags: ['rogue'],
    secretClass: 'beastmaster',
    requirement: (a) => a.agility >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 2 }
  },
  veilSight: {
    id: 'veilSight',
    name: 'Veil Sight',
    flavor: 'Candles gutter when you walk past. Something on the other side of the veil keeps turning to look.',
    tags: ['mage'],
    secretClass: 'spiritmaster',
    requirement: (a) => a.intellect >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { magicPower: 3, critChance: 1 }
  },
  divineFavor: {
    id: 'divineFavor',
    name: 'Divine Favor',
    flavor: 'Wounds close a little faster around you. Nobody can prove it, but the healers have stopped arguing.',
    tags: ['mage'],
    secretClass: 'cleric',
    requirement: (a) => a.luck >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { defense: 2, maxHp: 8 }
  },
  ironBody: {
    id: 'ironBody',
    name: 'Iron Body',
    flavor: 'The strike landed. You noticed, filed it away, and kept walking.',
    tags: ['rogue'],
    secretClass: 'monk',
    requirement: (a) => a.agility >= 6 && a.vitality >= 7,
    weight: 2,
    statBonuses: { defense: 2, maxHp: 6 }
  },
  volatileMind: {
    id: 'volatileMind',
    name: 'Volatile Mind',
    flavor: 'You know exactly how much is too much. It\'s usually more than everyone else expects.',
    tags: ['mage'],
    secretClass: 'alchemist',
    requirement: (a) => a.intellect >= 6 && a.luck >= 7,
    weight: 2,
    statBonuses: { magicPower: 2, critChance: 2 }
  },
  sacredOath: {
    id: 'sacredOath',
    name: 'Sacred Oath',
    flavor: 'You swore something once, kneeling, and meant every word. Blows have been landing softer ever since.',
    tags: ['fighter'],
    secretClass: 'paladin',
    requirement: (a) => a.vitality >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { defense: 2, attack: 1, maxHp: 5 }
  },
  silverVoice: {
    id: 'silverVoice',
    name: 'Silver Voice',
    flavor: 'A room settles before you finish the first line. Nobody\'s sure if it\'s the melody or the promise underneath it.',
    tags: ['rogue'],
    secretClass: 'bard',
    requirement: (a) => a.luck >= 6 && a.agility >= 6,
    weight: 2,
    statBonuses: { critChance: 2, magicPower: 2 }
  },
  wildheart: {
    id: 'wildheart',
    name: 'Wildheart',
    flavor: 'Animals stop bothering to flee from you. Something about the way you stand reads as "already part of the woods."',
    tags: ['mage'],
    secretClass: 'druid',
    requirement: (a) => a.intellect >= 6 && a.vitality >= 7,
    weight: 2,
    statBonuses: { magicPower: 2, maxHp: 6 }
  },
  seaLegs: {
    id: 'seaLegs',
    name: 'Sea Legs',
    flavor: 'The deck lurches and you don\'t. Somewhere along the way, bad odds started feeling like home.',
    tags: ['rogue'],
    secretClass: 'pirate',
    requirement: (a) => a.strength >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 2 }
  },
  silentStep: {
    id: 'silentStep',
    name: 'Silent Step',
    flavor: 'Floorboards stopped creaking under you years ago. Guards keep swearing the door was already open.',
    tags: ['rogue'],
    secretClass: 'ninja',
    requirement: (a) => a.agility >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { critChance: 3, attack: 1 }
  },
  crimsonPact: {
    id: 'crimsonPact',
    name: 'Crimson Pact',
    flavor: 'Every cut you take hums for a moment before it closes. You\'ve started to wonder what it\'s trying to say.',
    tags: ['mage'],
    secretClass: 'bloodmage',
    requirement: (a) => a.intellect >= 7 && a.strength >= 6,
    weight: 2,
    statBonuses: { magicPower: 3, attack: 1 }
  },
  battleFury: {
    id: 'battleFury',
    name: 'Battle Fury',
    flavor: 'The first hit always makes you angry. You\'ve noticed the second one makes you better.',
    tags: ['fighter'],
    secretClass: 'berserker',
    requirement: (a) => a.strength >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { attack: 3, maxHp: 4 }
  },
  crowdsFavor: {
    id: 'crowdsFavor',
    name: "Crowd's Favor",
    flavor: 'Fights you\'re in draw an audience. You\'ve started fighting a little better whenever someone\'s watching.',
    tags: ['fighter'],
    secretClass: 'gladiator',
    requirement: (a) => a.strength >= 7 && a.agility >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 2 }
  },
  hexwoven: {
    id: 'hexwoven',
    name: 'Hexwoven',
    flavor: 'You never raise your voice to curse someone. The quiet ones are the ones that actually take.',
    tags: ['mage'],
    secretClass: 'witch',
    requirement: (a) => a.intellect >= 6 && a.luck >= 7,
    weight: 2,
    statBonuses: { magicPower: 2, critChance: 2 }
  },
  featherstep: {
    id: 'featherstep',
    name: 'Featherstep',
    flavor: 'Your weight never quite commits to the ground. Footing that would trip anyone else just isn\'t a problem you have.',
    tags: ['rogue'],
    secretClass: 'dancer',
    requirement: (a) => a.agility >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { critChance: 2, defense: 1 }
  },
  mirrorMind: {
    id: 'mirrorMind',
    name: 'Mirror Mind',
    flavor: 'What people see when they look at you is usually a half-step behind what\'s actually there.',
    tags: ['mage'],
    secretClass: 'illusionist',
    requirement: (a) => a.intellect >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { magicPower: 2, critChance: 2 }
  },
  skyborne: {
    id: 'skyborne',
    name: 'Skyborne',
    flavor: 'You\'ve always jumped higher than you should, and landed harder than anyone standing under you would like.',
    tags: ['fighter'],
    secretClass: 'dragoon',
    requirement: (a) => a.strength >= 7 && a.agility >= 7,
    weight: 2,
    statBonuses: { attack: 2, critChance: 1 }
  },
  hagglersEye: {
    id: 'hagglersEye',
    name: 'Haggler\'s Eye',
    flavor: 'You can tell what something is really worth at a glance -- and, more usefully, what the seller thinks it\'s worth.',
    tags: ['rogue'],
    secretClass: 'merchant',
    requirement: (a) => a.luck >= 7 && a.intellect >= 7,
    weight: 2,
    statBonuses: { critChance: 2, defense: 1 }
  },
  elementalHarmony: {
    id: 'elementalHarmony',
    name: 'Elemental Harmony',
    flavor: 'Fire, water, earth, air -- none of them refuse you. They never really explained why.',
    tags: ['mage'],
    secretClass: 'avatar',
    requirement: (a) => a.intellect >= 7 && a.agility >= 6 && a.vitality >= 7,
    weight: 1,
    statBonuses: { magicPower: 2, defense: 1, attack: 1 }
  },
  graveWhisper: {
    id: 'graveWhisper',
    name: 'Grave Whisper',
    flavor: 'The dead don\'t answer you out loud. They just stop staying where they were put.',
    tags: ['mage'],
    secretClass: 'necromancer',
    requirement: (a) => a.intellect >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { magicPower: 3 }
  },
  quickdraw: {
    id: 'quickdraw',
    name: 'Quickdraw',
    flavor: 'The shot\'s already fired by the time anyone\'s eyes catch the hand moving.',
    tags: ['rogue'],
    secretClass: 'gunslinger',
    requirement: (a) => a.agility >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 2 }
  },
  boundPact: {
    id: 'boundPact',
    name: 'Bound Pact',
    flavor: 'Something on the other side of the circle agreed to the terms. You\'re still not sure which of you proposed them first.',
    tags: ['mage'],
    secretClass: 'summoner',
    requirement: (a) => a.intellect >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { magicPower: 2, maxHp: 4 }
  },
  foolsLuck: {
    id: 'foolsLuck',
    name: 'Fool\'s Luck',
    flavor: 'The bad roll somehow lands right side up every time it\'s yours to make.',
    tags: ['rogue'],
    secretClass: 'jester',
    requirement: (a) => a.luck >= 8,
    weight: 2,
    statBonuses: { critChance: 3 }
  },
  crimsonThirst: {
    id: 'crimsonThirst',
    name: 'Crimson Thirst',
    flavor: 'Every wound you deal gives something back. You stopped wondering what, exactly, a while ago.',
    tags: ['rogue'],
    secretClass: 'vampire',
    requirement: (a) => a.agility >= 6 && a.intellect >= 6,
    weight: 2,
    statBonuses: { attack: 2, maxHp: 4 }
  },
  feralBlood: {
    id: 'feralBlood',
    name: 'Feral Blood',
    flavor: 'Something underneath your skin answers to the moon more than it answers to you.',
    tags: ['fighter'],
    secretClass: 'werewolf',
    requirement: (a) => a.strength >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { attack: 2, maxHp: 5 }
  },
  perfectForm: {
    id: 'perfectForm',
    name: 'Perfect Form',
    flavor: 'Every stance you take is already the one that wins. You just haven\'t needed to prove it to everyone yet.',
    tags: ['rogue'],
    secretClass: 'duelist',
    requirement: (a) => a.agility >= 7 && a.vitality >= 6,
    weight: 2,
    statBonuses: { critChance: 2, attack: 1 }
  },
  forgeTouched: {
    id: 'forgeTouched',
    name: 'Forge-Touched',
    flavor: 'The metal tells you what it wants to be before the hammer ever comes down.',
    tags: ['fighter'],
    secretClass: 'blacksmith',
    requirement: (a) => a.strength >= 7 && a.luck >= 6,
    weight: 2,
    statBonuses: { defense: 2, attack: 1 }
  },
  trackersInstinct: {
    id: 'trackersInstinct',
    name: "Tracker's Instinct",
    flavor: 'You don\'t follow the trail so much as already know where it\'s going to stop.',
    tags: ['rogue'],
    secretClass: 'hunter',
    requirement: (a) => a.agility >= 7 && a.intellect >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 1 }
  },
  stoneSense: {
    id: 'stoneSense',
    name: 'Stone Sense',
    flavor: 'The ground shifts a half-second before you ask it to. You stopped questioning which of you moves first.',
    tags: ['fighter'],
    secretClass: 'geomancer',
    requirement: (a) => a.strength >= 7 && a.intellect >= 6,
    weight: 2,
    statBonuses: { defense: 2, magicPower: 2 }
  },
  zealousGaze: {
    id: 'zealousGaze',
    name: 'Zealous Gaze',
    flavor: 'You don\'t raise your voice to make someone confess. You just stop blinking until they do.',
    tags: ['fighter'],
    secretClass: 'inquisitor',
    requirement: (a) => a.strength >= 6 && a.luck >= 7,
    weight: 2,
    statBonuses: { attack: 1, critChance: 2 }
  },
  stringsAttached: {
    id: 'stringsAttached',
    name: 'Strings Attached',
    flavor: 'The hand that moved never looked like yours. It didn\'t need to.',
    tags: ['mage'],
    secretClass: 'puppeteer',
    requirement: (a) => a.intellect >= 7 && a.agility >= 6,
    weight: 2,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  wingedOath: {
    id: 'wingedOath',
    name: 'Winged Oath',
    flavor: 'Something above the battlefield already marked your name down. You\'ve started fighting like you know it.',
    tags: ['fighter'],
    secretClass: 'valkyrie',
    requirement: (a) => a.strength >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { attack: 2, critChance: 1 }
  },
  harvestersEdge: {
    id: 'harvestersEdge',
    name: "Harvester's Edge",
    flavor: 'You never have to ask whose time is up. You just already know, and you\'re rarely early.',
    tags: ['mage'],
    secretClass: 'reaper',
    requirement: (a) => a.agility >= 7 && a.intellect >= 7,
    weight: 1,
    statBonuses: { attack: 2, critChance: 2 }
  },
  packBond: {
    id: 'packBond',
    name: 'Pack Bond',
    flavor: 'Something wild decided, on its own, that you were worth following. It\'s never once explained why.',
    tags: ['rogue'],
    secretClass: 'tamer',
    requirement: (a) => a.vitality >= 7 && a.agility >= 6,
    weight: 2,
    statBonuses: { attack: 1, maxHp: 5 }
  },
  boundlessCuriosity: {
    id: 'boundlessCuriosity',
    name: 'Boundless Curiosity',
    flavor: 'You finish one question and three more are already waiting, impatient, behind it.',
    tags: ['mage'],
    secretClass: 'scholar',
    requirement: (a) => a.intellect >= 8,
    weight: 2,
    statBonuses: { magicPower: 3 }
  },
  deepDelver: {
    id: 'deepDelver',
    name: 'Deep Delver',
    flavor: 'You can tell a good seam from a bad one before the pick ever touches it.',
    tags: ['fighter'],
    secretClass: 'miner',
    requirement: (a) => a.strength >= 6 && a.vitality >= 7,
    weight: 2,
    statBonuses: { defense: 2, maxHp: 5 }
  },
  greenThumb: {
    id: 'greenThumb',
    name: 'Green Thumb',
    flavor: 'Nothing grows for you because you ask nicely. It grows because you never once rushed it.',
    tags: ['fighter'],
    secretClass: 'farmer',
    requirement: (a) => a.vitality >= 6 && a.luck >= 6,
    weight: 2,
    statBonuses: { defense: 1, maxHp: 6 }
  },
  tumblerSense: {
    id: 'tumblerSense',
    name: 'Tumbler Sense',
    flavor: 'Every lock has a tell. You stopped needing to look for it a while ago -- your fingers just know.',
    tags: ['rogue'],
    secretClass: 'locksmith',
    requirement: (a) => a.agility >= 8,
    weight: 2,
    statBonuses: { critChance: 3 }
  },
  quietDevotion: {
    id: 'quietDevotion',
    name: 'Quiet Devotion',
    flavor: 'You never ask to be noticed praying. Whatever\'s listening already knows you\'re there.',
    tags: ['mage'],
    secretClass: 'acolyte',
    requirement: (a) => a.intellect >= 6 && a.vitality >= 6,
    weight: 2,
    statBonuses: { magicPower: 1, maxHp: 5 }
  },
  veiledSight: {
    id: 'veiledSight',
    name: 'Veiled Sight',
    flavor: 'The moment hasn\'t happened yet, and you\'re already tired of waiting for everyone else to catch up to it.',
    tags: ['mage'],
    secretClass: 'oracle',
    requirement: (a) => a.intellect >= 7 && a.luck >= 7,
    weight: 1,
    statBonuses: { magicPower: 2, defense: 1 }
  },
  holyZeal: {
    id: 'holyZeal',
    name: 'Holy Zeal',
    flavor: 'The cause was never the hard part. Showing up was, and you stopped finding that hard a while ago.',
    tags: ['fighter'],
    secretClass: 'crusader',
    requirement: (a) => a.strength >= 7 && a.luck >= 7,
    weight: 1,
    statBonuses: { attack: 2, defense: 1 }
  },
  unbreakableWatch: {
    id: 'unbreakableWatch',
    name: 'Unbreakable Watch',
    flavor: 'You don\'t hold the line because someone ordered it. You hold it because leaving never once occurred to you.',
    tags: ['fighter'],
    secretClass: 'sentinel',
    requirement: (a) => a.vitality >= 8,
    weight: 2,
    statBonuses: { defense: 3 }
  },
  keenMapping: {
    id: 'keenMapping',
    name: 'Keen Mapping',
    flavor: 'You never need to retrace a route. The whole shape of it was already in your head the first time through.',
    tags: ['rogue'],
    secretClass: 'cartographer',
    requirement: (a) => a.intellect >= 6 && a.luck >= 7,
    weight: 2,
    statBonuses: { critChance: 2, magicPower: 1 }
  },
  oathbound: {
    id: 'oathbound',
    name: 'Oathbound',
    flavor: 'The vow and the blade stopped being two separate things to carry a long time ago.',
    tags: ['fighter'],
    secretClass: 'templar',
    requirement: (a) => a.strength >= 7 && a.intellect >= 7,
    weight: 1,
    statBonuses: { attack: 1, magicPower: 1, defense: 1 }
  },
  swiftFeet: {
    id: 'swiftFeet',
    name: 'Swift Feet',
    flavor: 'Nobody\'s timed you getting somewhere. They\'ve just noticed you\'re already there before they looked up.',
    tags: ['rogue'],
    secretClass: 'courier',
    requirement: (a) => a.agility >= 7,
    weight: 2,
    statBonuses: { critChance: 2 }
  },
  commandingVoice: {
    id: 'commandingVoice',
    name: 'Commanding Voice',
    flavor: 'You\'ve never had to raise it twice. Whatever hears you the first time stays convinced.',
    tags: ['fighter'],
    secretClass: 'herald',
    requirement: (a) => a.strength >= 8,
    weight: 2,
    statBonuses: { attack: 3 }
  },
  perfectPalate: {
    id: 'perfectPalate',
    name: 'Perfect Palate',
    flavor: 'One taste tells you everything the recipe got wrong, and usually how to fix it before the second bite.',
    tags: ['rogue'],
    secretClass: 'chef',
    requirement: (a) => a.vitality >= 6 && a.luck >= 7,
    weight: 2,
    statBonuses: { critChance: 1, maxHp: 4 }
  },
  threadSight: {
    id: 'threadSight',
    name: 'Thread Sight',
    flavor: 'You see the line a blow is going to take before it\'s finished deciding to take it.',
    tags: ['mage'],
    secretClass: 'weaver',
    requirement: (a) => a.agility >= 6 && a.intellect >= 8,
    weight: 1,
    statBonuses: { magicPower: 2, defense: 1 }
  },
  demolitionsInstinct: {
    id: 'demolitionsInstinct',
    name: 'Demolitions Instinct',
    flavor: 'You can tell exactly where to place it so the whole thing comes down at once, not in pieces.',
    tags: ['rogue'],
    secretClass: 'saboteur',
    requirement: (a) => a.agility >= 7 && a.luck >= 7,
    weight: 1,
    statBonuses: { attack: 2, critChance: 1 }
  },
  depthsCalling: {
    id: 'depthsCalling',
    name: 'Depths Calling',
    flavor: 'Your lungs stopped keeping the usual schedule a while ago. The water hasn\'t complained yet.',
    tags: ['rogue'],
    secretClass: 'diver',
    requirement: (a) => a.vitality >= 7 && a.agility >= 7,
    weight: 1,
    statBonuses: { defense: 1, maxHp: 5 }
  },
  steadyHands: {
    id: 'steadyHands',
    name: 'Steady Hands',
    flavor: 'You\'ve never once watched the thing you threw. Your hands already know it\'s coming back right.',
    tags: ['rogue'],
    secretClass: 'juggler',
    requirement: (a) => a.luck >= 7 && a.agility >= 6,
    weight: 2,
    statBonuses: { critChance: 2 }
  },
  magpieEye: {
    id: 'magpieEye',
    name: 'Magpie Eye',
    flavor: 'You clock the one worthwhile thing in a pile of junk before anyone else has finished calling it junk.',
    tags: ['rogue'],
    secretClass: 'collector',
    requirement: (a) => a.luck >= 7 && a.vitality >= 7,
    weight: 1,
    statBonuses: { critChance: 1, maxHp: 4 }
  },
  runicAttunement: {
    id: 'runicAttunement',
    name: 'Runic Attunement',
    flavor: 'The marks hold still for you. For everyone else, they just look like scratches that got lucky.',
    tags: ['mage'],
    secretClass: 'runeweaver',
    requirement: (a) => a.intellect >= 8 && a.luck >= 6,
    weight: 1,
    statBonuses: { magicPower: 3 }
  },
  eyeOfTheStorm: {
    id: 'eyeOfTheStorm',
    name: 'Eye of the Storm',
    flavor: 'The air charges before you even raise a hand. It\'s been waiting on you, not the other way around.',
    tags: ['mage'],
    secretClass: 'stormcaller',
    requirement: (a) => a.intellect >= 6 && a.vitality >= 8,
    weight: 1,
    statBonuses: { magicPower: 2, maxHp: 4 }
  },
  wintersOath: {
    id: 'wintersOath',
    name: 'Winter\'s Oath',
    flavor: 'The cold never bothered you. It settled in a while ago and decided to stay on your side.',
    tags: ['fighter'],
    secretClass: 'frostknight',
    requirement: (a) => a.strength >= 6 && a.intellect >= 7,
    weight: 1,
    statBonuses: { defense: 1, magicPower: 2 }
  },
  umbralWhisper: {
    id: 'umbralWhisper',
    name: 'Umbral Whisper',
    flavor: 'The shadows don\'t lengthen around you by accident. They\'re just getting comfortable.',
    tags: ['mage'],
    secretClass: 'shadowmancer',
    requirement: (a) => a.intellect >= 7 && a.agility >= 6,
    weight: 2,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  emberHeart: {
    id: 'emberHeart',
    name: 'Ember Heart',
    flavor: 'Something in your chest never quite went out. It just waits for a reason to show.',
    tags: ['fighter'],
    secretClass: 'ashborn',
    requirement: (a) => a.strength >= 8 && a.vitality >= 6,
    weight: 1,
    statBonuses: { attack: 2, defense: 1 }
  },
  cosmicSight: {
    id: 'cosmicSight',
    name: 'Cosmic Sight',
    flavor: 'The sky never looks empty to you. There\'s always something up there already deciding how this goes.',
    tags: ['mage'],
    secretClass: 'starseer',
    requirement: (a) => a.intellect >= 7 && a.luck >= 8,
    weight: 1,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  lunarEdge: {
    id: 'lunarEdge',
    name: 'Lunar Edge',
    flavor: 'The blade catches light that isn\'t there yet. By the time anyone notices the moon, the cut\'s already finished.',
    tags: ['rogue'],
    secretClass: 'moonblade',
    requirement: (a) => a.agility >= 8 && a.luck >= 6,
    weight: 1,
    statBonuses: { attack: 2, critChance: 2 }
  },
  drakebane: {
    id: 'drakebane',
    name: 'Drakebane',
    flavor: 'You\'ve read the scale pattern before the first swing even lands. Every one after that just confirms it.',
    tags: ['fighter'],
    secretClass: 'wyrmbreaker',
    requirement: (a) => a.strength >= 8 && a.agility >= 6,
    weight: 1,
    statBonuses: { attack: 2, defense: 1 }
  },
  cursewroughtBlade: {
    id: 'cursewroughtBlade',
    name: 'Cursewrought Blade',
    flavor: 'The edge doesn\'t need to be sharp. Whatever it\'s bound to do, it was always going to do anyway.',
    tags: ['fighter'],
    secretClass: 'hexknight',
    requirement: (a) => a.strength >= 6 && a.luck >= 8,
    weight: 1,
    statBonuses: { attack: 1, magicPower: 2 }
  },
  tetheredSoul: {
    id: 'tetheredSoul',
    name: 'Tethered Soul',
    flavor: 'Something stays close to you that nobody else in the room can see. It\'s never once tried to leave.',
    tags: ['mage'],
    secretClass: 'soulbinder',
    requirement: (a) => a.intellect >= 8 && a.vitality >= 6,
    weight: 1,
    statBonuses: { magicPower: 2, maxHp: 4 }
  },
  deathlessVigil: {
    id: 'deathlessVigil',
    name: 'Deathless Vigil',
    flavor: 'You\'ve stood watch over ground that doesn\'t stay settled, and nothing buried under it has ever outlasted your patience.',
    tags: ['fighter'],
    secretClass: 'gravewarden',
    requirement: (a) => a.strength >= 6 && a.vitality >= 8,
    weight: 1,
    statBonuses: { defense: 2, maxHp: 5 }
  },
  duneborn: {
    id: 'duneborn',
    name: 'Duneborn',
    flavor: 'The heat that breaks everyone else just thins the air around you. You\'ve never minded the wait.',
    tags: ['rogue'],
    secretClass: 'sandreaver',
    requirement: (a) => a.agility >= 6 && a.vitality >= 8,
    weight: 1,
    statBonuses: { attack: 1, maxHp: 5 }
  },
  phalanxDiscipline: {
    id: 'phalanxDiscipline',
    name: 'Phalanx Discipline',
    flavor: 'You hold the gap without being told to. Nobody\'s had to remind you where the line is in years.',
    tags: ['fighter'],
    secretClass: 'myrmidon',
    requirement: (a) => a.strength >= 7 && a.vitality >= 8,
    weight: 1,
    statBonuses: { defense: 2, attack: 1 }
  },
  tidebound: {
    id: 'tidebound',
    name: 'Tidebound',
    flavor: 'The water answers before you finish asking. It\'s been doing that for longer than you\'ve noticed.',
    tags: ['mage'],
    secretClass: 'tidecaller',
    requirement: (a) => a.intellect >= 6 && a.luck >= 8,
    weight: 1,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  gorgonsGaze: {
    id: 'gorgonsGaze',
    name: "Gorgon's Gaze",
    flavor: 'Whatever you look at too long just stops moving. You\'ve learned when that\'s useful and when it\'s rude.',
    tags: ['fighter'],
    secretClass: 'gorgonblade',
    requirement: (a) => a.intellect >= 8 && a.strength >= 6,
    weight: 1,
    statBonuses: { attack: 1, magicPower: 2 }
  },
  chimericBlood: {
    id: 'chimericBlood',
    name: 'Chimeric Blood',
    flavor: 'More than one thing runs through you, and none of them have ever agreed to leave.',
    tags: ['fighter'],
    secretClass: 'chimera',
    requirement: (a) => a.strength >= 7 && a.agility >= 6 && a.vitality >= 6,
    weight: 1,
    statBonuses: { attack: 1, defense: 1, critChance: 1 }
  },
  spectralStep: {
    id: 'spectralStep',
    name: 'Spectral Step',
    flavor: 'A room with you in it doesn\'t feel crowded. It just feels, afterward, like it was never quite empty either.',
    tags: ['rogue'],
    secretClass: 'wraithblade',
    requirement: (a) => a.agility >= 8 && a.intellect >= 7,
    weight: 1,
    statBonuses: { critChance: 2, magicPower: 1 }
  },
  forgedSoul: {
    id: 'forgedSoul',
    name: 'Forged Soul',
    flavor: 'Something in you set like metal a long time ago. It never quite cooled back down to flesh.',
    tags: ['fighter'],
    secretClass: 'ironsoul',
    requirement: (a) => a.strength >= 8 && a.intellect >= 8,
    weight: 1,
    statBonuses: { attack: 1, defense: 1, magicPower: 1 }
  },
  dragonkin: {
    id: 'dragonkin',
    name: 'Dragonkin',
    flavor: 'Something scaled runs further back in your family than anyone\'s ever been willing to admit out loud.',
    tags: ['mage'],
    secretClass: 'glintscale',
    requirement: (a) => a.agility >= 7 && a.intellect >= 8,
    weight: 1,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  fogbornGrace: {
    id: 'fogbornGrace',
    name: 'Fogborn Grace',
    flavor: 'The edges of you blur a little whenever a room gets crowded. It\'s never once worked against you.',
    tags: ['rogue'],
    secretClass: 'mistshade',
    requirement: (a) => a.agility >= 6 && a.luck >= 8,
    weight: 1,
    statBonuses: { critChance: 2, defense: 1 }
  },
  galeborn: {
    id: 'galeborn',
    name: 'Galeborn',
    flavor: 'The wind picks up a half-step before you move, like it already knew which way you were going.',
    tags: ['rogue'],
    secretClass: 'skyrend',
    requirement: (a) => a.strength >= 6 && a.agility >= 8,
    weight: 1,
    statBonuses: { attack: 2, critChance: 1 }
  },
  livingBramble: {
    id: 'livingBramble',
    name: 'Living Bramble',
    flavor: 'Something green and thorned grew in where a wound should have scarred over plain.',
    tags: ['fighter'],
    secretClass: 'thornlord',
    requirement: (a) => a.strength >= 8 && a.vitality >= 7,
    weight: 1,
    statBonuses: { defense: 2, attack: 1 }
  },
  venomkissed: {
    id: 'venomkissed',
    name: 'Venomkissed',
    flavor: 'Nothing you cut gets better after. It just stops arguing with you a little sooner.',
    tags: ['rogue'],
    secretClass: 'nightbloom',
    requirement: (a) => a.agility >= 8 && a.luck >= 7,
    weight: 1,
    statBonuses: { attack: 1, critChance: 2 }
  },
  magmaVeins: {
    id: 'magmaVeins',
    name: 'Magma Veins',
    flavor: 'Something underneath your skin runs hotter than it should. It never asks permission before it shows.',
    tags: ['fighter'],
    secretClass: 'moltenfist',
    requirement: (a) => a.strength >= 7 && a.intellect >= 8,
    weight: 1,
    statBonuses: { attack: 1, magicPower: 2 }
  },
  shiftingHide: {
    id: 'shiftingHide',
    name: 'Shifting Hide',
    flavor: 'Your shape settles a half-second late, like it\'s still deciding which one actually fits the room.',
    tags: ['rogue'],
    secretClass: 'skinwalker',
    requirement: (a) => a.agility >= 7 && a.luck >= 8,
    weight: 1,
    statBonuses: { attack: 1, critChance: 2 }
  },
  marrowcraft: {
    id: 'marrowcraft',
    name: 'Marrowcraft',
    flavor: 'Bone listens to you the way clay listens to a potter who\'s never once doubted the shape.',
    tags: ['fighter'],
    secretClass: 'boneshaper',
    requirement: (a) => a.intellect >= 6 && a.strength >= 8,
    weight: 1,
    statBonuses: { attack: 1, magicPower: 2 }
  },
  wildsong: {
    id: 'wildsong',
    name: 'Wildsong',
    flavor: 'Something out past the treeline answers the tune before you\'ve finished the first verse.',
    tags: ['mage'],
    secretClass: 'wildsinger',
    requirement: (a) => a.vitality >= 8 && a.luck >= 6,
    weight: 1,
    statBonuses: { magicPower: 1, maxHp: 5 }
  },
  threadOfFate: {
    id: 'threadOfFate',
    name: 'Thread of Fate',
    flavor: 'You can see which string in the weave is about to snap. You\'ve just never felt obligated to warn anyone.',
    tags: ['mage'],
    secretClass: 'fateweaver',
    requirement: (a) => a.intellect >= 7 && a.luck >= 7 && a.vitality >= 6,
    weight: 1,
    statBonuses: { magicPower: 2, critChance: 1 }
  },
  voidsight: {
    id: 'voidsight',
    name: 'Voidsight',
    flavor: 'The space between one step and the next stopped being empty for you a while ago.',
    tags: ['rogue'],
    secretClass: 'voidstalker',
    requirement: (a) => a.agility >= 7 && a.intellect >= 6 && a.luck >= 6,
    weight: 1,
    statBonuses: { attack: 1, critChance: 2 }
  },
  starboundWard: {
    id: 'starboundWard',
    name: 'Starbound Ward',
    flavor: 'Something overhead keeps watch whenever you\'re standing your ground. It\'s never once looked away.',
    tags: ['fighter'],
    secretClass: 'astralguard',
    requirement: (a) => a.strength >= 6 && a.intellect >= 7 && a.luck >= 6,
    weight: 1,
    statBonuses: { defense: 1, magicPower: 2 }
  }
};

function rollTraitCount() {
  const r = Math.random();
  if (r < 0.55) return 0;
  if (r < 0.9) return 1;
  return 2;
}

function weightedSample(candidates, count) {
  const pool = [...candidates];
  const picked = [];
  while (pool.length && picked.length < count) {
    const totalWeight = pool.reduce((sum, t) => sum + t.weight, 0);
    let roll = Math.random() * totalWeight;
    let idx = 0;
    for (; idx < pool.length - 1; idx++) {
      if (roll < pool[idx].weight) break;
      roll -= pool[idx].weight;
    }
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

export function rollHiddenTraits(attributes) {
  const eligible = Object.values(HIDDEN_TRAITS).filter((t) => !t.manualOnly && t.requirement(attributes));
  if (!eligible.length) return [];
  const count = Math.min(eligible.length, rollTraitCount());
  return weightedSample(eligible, count).map((t) => ({ id: t.id, discovered: false }));
}

// Grants any trait whose requirement is currently met but not yet owned.
// Called whenever attributes change, so secret-class traits (and their
// classes) become reachable through stat growth, not just the initial roll.
export function grantEligibleTraits(character) {
  character.traits = character.traits || [];
  const owned = new Set(character.traits.map((t) => t.id));
  const gained = [];
  for (const def of Object.values(HIDDEN_TRAITS)) {
    if (def.manualOnly) continue;
    if (owned.has(def.id)) continue;
    if (def.requirement(character.attributes)) {
      character.traits.push({ id: def.id, discovered: true });
      gained.push(def);
    }
  }
  return gained;
}

// For traits that skip the passive requirement-based grant above (see
// manualOnly) -- called directly by whatever one-off event earns them (e.g.
// an activity's rewards.grantsTraitId). Returns the trait def if newly
// granted, or null if already owned / unknown.
export function grantTrait(character, traitId) {
  character.traits = character.traits || [];
  if (character.traits.some((t) => t.id === traitId)) return null;
  const def = HIDDEN_TRAITS[traitId];
  if (!def) return null;
  character.traits.push({ id: traitId, discovered: true });
  return def;
}

export function sumTraitBonuses(character) {
  const totals = {};
  for (const trait of character.traits || []) {
    const def = HIDDEN_TRAITS[trait.id];
    if (!def) continue;
    for (const [stat, value] of Object.entries(def.statBonuses || {})) {
      totals[stat] = (totals[stat] || 0) + value;
    }
  }
  return totals;
}
