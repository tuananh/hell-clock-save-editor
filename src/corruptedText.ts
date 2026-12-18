// Display text for corrupted implicit affixes (RelicSizeConfig implicit pools, category 3).
// Corrupted stat effects follow the game data and the wiki table; skill-level affixes are
// one per skill in the save data, although the wiki lists them collectively as +1/+2 Skill Level.
export const CORRUPTED_CATEGORY = 3;

export interface CorruptedAffixText { name: string; description: string }
export const CORRUPTED_TEXT: Record<number, CorruptedAffixText> = {
  "243": {
    "name": "+1 Skill Level: Split Shot",
    "description": "Increases the Skill Level of Split Shot by 1."
  },
  "244": {
    "name": "+1 Skill Level: Double Knives",
    "description": "Increases the Skill Level of Double Knives by 1."
  },
  "245": {
    "name": "+1 Skill Level: Closed Body",
    "description": "Increases the Skill Level of Closed Body by 1."
  },
  "246": {
    "name": "+1 Skill Level: Bombardment",
    "description": "Increases the Skill Level of Bombardment by 1."
  },
  "247": {
    "name": "+1 Skill Level: Feitor’s Lash",
    "description": "Increases the Skill Level of Feitor’s Lash by 1."
  },
  "248": {
    "name": "+1 Skill Level: Holy Rosary",
    "description": "Increases the Skill Level of Holy Rosary by 1."
  },
  "249": {
    "name": "+1 Skill Level: Judgement",
    "description": "Increases the Skill Level of Judgement by 1."
  },
  "250": {
    "name": "+1 Skill Level: Lasso",
    "description": "Increases the Skill Level of Lasso by 1."
  },
  "251": {
    "name": "+1 Skill Level: Matadeira",
    "description": "Increases the Skill Level of Matadeira by 1."
  },
  "252": {
    "name": "+1 Skill Level: Passage",
    "description": "Increases the Skill Level of Passage by 1."
  },
  "253": {
    "name": "+1 Skill Level: Prayer of Health",
    "description": "Increases the Skill Level of Prayer of Health by 1."
  },
  "254": {
    "name": "+1 Skill Level: Prayer of Vengeance",
    "description": "Increases the Skill Level of Prayer of Vengeance by 1."
  },
  "255": {
    "name": "+1 Skill Level: Spectral Knives",
    "description": "Increases the Skill Level of Spectral Knives by 1."
  },
  "256": {
    "name": "+1 Skill Level: Repeater",
    "description": "Increases the Skill Level of Repeater by 1."
  },
  "257": {
    "name": "+1 Skill Level: Shadow Dash",
    "description": "Increases the Skill Level of Shadow Dash by 1."
  },
  "258": {
    "name": "+1 Skill Level: Slow Time",
    "description": "Increases the Skill Level of Slow Time by 1."
  },
  "259": {
    "name": "+1 Skill Level: Summon Brute",
    "description": "Increases the Skill Level of Summon Brute by 1."
  },
  "260": {
    "name": "+1 Skill Level: Phantom Marksmen",
    "description": "Increases the Skill Level of Phantom Marksmen by 1."
  },
  "261": {
    "name": "+1 Skill Level: Summon the Guard",
    "description": "Increases the Skill Level of Summon the Guard by 1."
  },
  "262": {
    "name": "+1 Skill Level: Old Bell",
    "description": "Increases the Skill Level of Old Bell by 1."
  },
  "263": {
    "name": "+1 Skill Level: Veil of Quills",
    "description": "Increases the Skill Level of Veil of Quills by 1."
  },
  "264": {
    "name": "+2 Skill Level: Bombardment",
    "description": "Increases the Skill Level of Bombardment by 2."
  },
  "265": {
    "name": "+2 Skill Level: Closed Body",
    "description": "Increases the Skill Level of Closed Body by 2."
  },
  "266": {
    "name": "+2 Skill Level: Double Knives",
    "description": "Increases the Skill Level of Double Knives by 2."
  },
  "267": {
    "name": "+2 Skill Level: Feitor’s Lash",
    "description": "Increases the Skill Level of Feitor’s Lash by 2."
  },
  "268": {
    "name": "+2 Skill Level: Holy Rosary",
    "description": "Increases the Skill Level of Holy Rosary by 2."
  },
  "269": {
    "name": "+2 Skill Level: Judgement",
    "description": "Increases the Skill Level of Judgement by 2."
  },
  "270": {
    "name": "+2 Skill Level: Lasso",
    "description": "Increases the Skill Level of Lasso by 2."
  },
  "271": {
    "name": "+2 Skill Level: Matadeira",
    "description": "Increases the Skill Level of Matadeira by 2."
  },
  "272": {
    "name": "+2 Skill Level: Passage",
    "description": "Increases the Skill Level of Passage by 2."
  },
  "273": {
    "name": "+2 Skill Level: Prayer of Health",
    "description": "Increases the Skill Level of Prayer of Health by 2."
  },
  "274": {
    "name": "+2 Skill Level: Prayer of Vengeance",
    "description": "Increases the Skill Level of Prayer of Vengeance by 2."
  },
  "275": {
    "name": "+2 Skill Level: Spectral Knives",
    "description": "Increases the Skill Level of Spectral Knives by 2."
  },
  "276": {
    "name": "+2 Skill Level: Repeater",
    "description": "Increases the Skill Level of Repeater by 2."
  },
  "277": {
    "name": "+2 Skill Level: Shadow Dash",
    "description": "Increases the Skill Level of Shadow Dash by 2."
  },
  "278": {
    "name": "+2 Skill Level: Slow Time",
    "description": "Increases the Skill Level of Slow Time by 2."
  },
  "279": {
    "name": "+2 Skill Level: Split Shot",
    "description": "Increases the Skill Level of Split Shot by 2."
  },
  "280": {
    "name": "+2 Skill Level: Summon Brute",
    "description": "Increases the Skill Level of Summon Brute by 2."
  },
  "281": {
    "name": "+2 Skill Level: Summon the Guard",
    "description": "Increases the Skill Level of Summon the Guard by 2."
  },
  "282": {
    "name": "+2 Skill Level: Phantom Marksmen",
    "description": "Increases the Skill Level of Phantom Marksmen by 2."
  },
  "283": {
    "name": "+2 Skill Level: Old Bell",
    "description": "Increases the Skill Level of Old Bell by 2."
  },
  "285": {
    "name": "+2 Skill Level: Veil of Quills",
    "description": "Increases the Skill Level of Veil of Quills by 2."
  },
  "286": {
    "name": "Gold Gain",
    "description": "+10% Gold Gain"
  },
  "287": {
    "name": "Soulstone Gain",
    "description": "+10% Soulstone Gain"
  },
  "288": {
    "name": "All Resists",
    "description": "+7% All Resists"
  },
  "289": {
    "name": "Life Leech",
    "description": "+1% Life Leech"
  },
  "290": {
    "name": "Life & Mana",
    "description": "+10% Life and +10% Mana"
  },
  "291": {
    "name": "Attack Speed",
    "description": "+10% Attack Speed"
  },
  "292": {
    "name": "Cooldown Speed",
    "description": "+10% Cooldown Speed"
  },
  "293": {
    "name": "Healing Received",
    "description": "+10% Healing Received"
  },
  "294": {
    "name": "All Resists",
    "description": "+10% All Resists"
  },
  "295": {
    "name": "Max Conviction",
    "description": "+10% Max Conviction"
  },
  "296": {
    "name": "Evasion, Endurance & Anti-Magic",
    "description": "Evasion, Endurance and Anti-Magic are increased by 10%"
  },
  "297": {
    "name": "Projectile Amount",
    "description": "+50% Projectile Amount"
  },
  "298": {
    "name": "All Resists",
    "description": "+15% All Resists"
  },
  "299": {
    "name": "Max Resistances",
    "description": "+4% Max Resistances"
  },
  "300": {
    "name": "Conviction Decay Resistance",
    "description": "+12% Conv. Decay Resistance"
  },
  "301": {
    "name": "Life & Life Regen",
    "description": "+Life flat and +Life Regen"
  },
  "302": {
    "name": "Mana & Mana Regen",
    "description": "+Mana flat and +Mana Regen"
  },
  "337": {
    "name": "Max Summons",
    "description": "+1 max active Summons for all Summon skills"
  },
  "373": {
    "name": "+2 Skill Level: Jaguar Spear",
    "description": "Increases the Skill Level of Jaguar Spear by 2."
  },
  "374": {
    "name": "+2 Skill Level: Cilada",
    "description": "Increases the Skill Level of Cilada by 2."
  },
  "375": {
    "name": "+2 Skill Level: Carcará Dive",
    "description": "Increases the Skill Level of Carcará Dive by 2."
  },
  "376": {
    "name": "+2 Skill Level: Holy Fire",
    "description": "Increases the Skill Level of Holy Fire by 2."
  },
  "377": {
    "name": "+2 Skill Level: Tupã's Wrath",
    "description": "Increases the Skill Level of Tupã's Wrath by 2."
  },
  "378": {
    "name": "+2 Skill Level: Lead Sermon",
    "description": "Increases the Skill Level of Lead Sermon by 2."
  },
  "379": {
    "name": "+1 Skill Level: Carcará Dive",
    "description": "Increases the Skill Level of Carcará Dive by 1."
  },
  "380": {
    "name": "+1 Skill Level: Cilada",
    "description": "Increases the Skill Level of Cilada by 1."
  },
  "381": {
    "name": "+1 Skill Level: Holy Fire",
    "description": "Increases the Skill Level of Holy Fire by 1."
  },
  "382": {
    "name": "+1 Skill Level: Jaguar Spear",
    "description": "Increases the Skill Level of Jaguar Spear by 1."
  },
  "383": {
    "name": "+1 Skill Level: Lead Sermon",
    "description": "Increases the Skill Level of Lead Sermon by 1."
  },
  "384": {
    "name": "+1 Skill Level: Tupã's Wrath",
    "description": "Increases the Skill Level of Tupã's Wrath by 1."
  }
};
