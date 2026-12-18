// Generated from the installed Hell Clock game data.
export interface AffixRange { tier: number; min: number; max: number }
export interface AffixDef { id: number; name: string; asset: string; rarity: number; desc: string; nameKey: string | null; ranges: AffixRange[] }
export interface RelicDef { id: number; name: string; asset: string; size: number; category: number; tierHint: number | null; isGeneric: boolean; lore: string; intrinsic: number[]; primary: [number, number]; secondary: [number, number]; primaryPool: number[]; secondaryPool: number[]; shop: number; disassemble: number }
export const RARITY_NAMES = ["Common", "Magic", "Rare", "Unique"] as const;
export const SIZE_NAMES = ["Small", "Large", "Exalted", "Grand"] as const;
export const SIZE_FOOTPRINT: ReadonlyArray<readonly [number, number]> = [[1,1],[1,2],[2,2],[1,4]] as const;
export const RARITY_COLORS = ["#a69696", "#6ea8ff", "#f9a832", "#ff4f2e"] as const;
export const RELICS: RelicDef[] = [
 {
  "id": 0,
  "name": "Small Relic",
  "asset": "SmallRelic_Tier1_Skull",
  "size": 0,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 3,
  "name": "Large Relic",
  "asset": "LargeRelic_Tier1_Feather",
  "size": 1,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 5,
  "name": "Grand Relic",
  "asset": "GrandRelic_Tier1_Necklace",
  "size": 3,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 7,
  "name": "Exalted Relic",
  "asset": "ExaltedRelic_Tier1_Book",
  "size": 2,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 11,
  "name": "Tempest",
  "asset": "Double Knives - Tempest - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Dense clouds barricaded the far horizons, cutting them into the imposing landscape of blackened mountains\" - Euclides da Cunha",
  "intrinsic": [
   99
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 12,
  "name": "Wheel of Death",
  "asset": "Shadow Dash - Wheel of Death - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Canudos was very appropriately, in a circle, surrounded by mountains. (...) It was a vacuum. It did not exist. Transposed to that chain of mountains, no one was in sin any longer.\" - Euclides da Cunha",
  "intrinsic": [
   66
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 13,
  "name": "Exalted Relic",
  "asset": "ExaltedRelic_Tier2",
  "size": 2,
  "category": 0,
  "tierHint": 2,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 14,
  "name": "Grand Relic",
  "asset": "GrandRelic_Tier2",
  "size": 3,
  "category": 0,
  "tierHint": 2,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 15,
  "name": "Large Relic",
  "asset": "LargeRelic_Tier2",
  "size": 1,
  "category": 0,
  "tierHint": 2,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 16,
  "name": "Small Relic",
  "asset": "SmallRelic_Tier2",
  "size": 0,
  "category": 0,
  "tierHint": 2,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 19,
  "name": "Exalted Relic",
  "asset": "ExaltedRelic_Tier3",
  "size": 2,
  "category": 0,
  "tierHint": 3,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 20,
  "name": "Grand Relic",
  "asset": "GrandRelic_Tier3",
  "size": 3,
  "category": 0,
  "tierHint": 3,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 21,
  "name": "Large Relic",
  "asset": "LargeRelic_Tier3",
  "size": 1,
  "category": 0,
  "tierHint": 3,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 22,
  "name": "Small Relic",
  "asset": "SmallRelic_Tier3",
  "size": 0,
  "category": 0,
  "tierHint": 3,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 23,
  "name": "Blunderbuss",
  "asset": "Split Shot - Blunderbuss - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"While the soldier aimed at them in sustained bursts, the bandits fumbled with their muskets (...) in the slow process of loading their crude weaponry.\" - Euclides da Cunha",
  "intrinsic": [
   79
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 24,
  "name": "Molten Relic",
  "asset": "Repeater - Molten Relic - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The mountains are unearthed.\" - Euclides da Cunha",
  "intrinsic": [
   80
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 25,
  "name": "Battered Sheath",
  "asset": "Reflexes - Battered Sheath - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He's as inconsistent as life is. It's only natural. Living is about adapting. Life created him in her likeness: barbaric, impulsive, abrupt...\" - Euclides da Cunha",
  "intrinsic": [
   77
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 31,
  "name": "Skull of the Beast",
  "asset": "Shadow Dash - Skull of the Beast - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Backlands, the force that pushes you back, yet quietly encircles you when you least anticipate. It's the unexpected embrace of the land.\" - Guimarães Rosa",
  "intrinsic": [
   67
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 34,
  "name": "Last Prayer",
  "asset": "Repeater - Last Prayer - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Treading unknown paths, surrounded by wild and impoverished nature, our soldier, who is brave in the face of the enemy, becomes cowardly (...) within the ambushes.\" - Euclides da Cunha",
  "intrinsic": [
   12
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 35,
  "name": "Spearhead",
  "asset": "Split Shot - Spearhead - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“It is not Barbarism who threatens us, it is civilization that terrifies us.” - Euclides da Cunha",
  "intrinsic": [
   17
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 39,
  "name": "Delicate Rosary",
  "asset": "Reflexes - Delicate Rosary - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The peculiar sect (...) had its natural representatives in the truculent Baptists, capable of loading their murderous blunderbusses with the beads of rosaries.\" - Euclides da Cunha",
  "intrinsic": [
   55
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 40,
  "name": "Bloody Thorn",
  "asset": "Double Knives - Bloody Thorn - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"While the 'caatinga' engulfs him; shortens his gaze; assaults and dazzles him; ensnares him in the thorny web.\" - Euclides da Cunha",
  "intrinsic": [
   86
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 42,
  "name": "The Sacrificed",
  "asset": "The Old Bell - The Sacrificed - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The backlander is strong, above all.\" - Euclides da Cunha",
  "intrinsic": [
   88
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 43,
  "name": "Banner of Faith",
  "asset": "Double Knives - Banner of Faith - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Someday, killing people will fall into disuse.\" - Guimarães Rosa",
  "intrinsic": [
   81
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 46,
  "name": "Powder Bag",
  "asset": "All Bullet Skills - Powder Bag - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"That incomparable land, even when embraced by droughts, bare and impoverished, (...) freely gives him saltpeter for the composition of gunpowder.\" - Euclides da Cunha",
  "intrinsic": [
   89
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 47,
  "name": "Arapuca",
  "asset": "Repeater - Arapuca - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"To live is an ongoing negligence.\" - Guimarães Rosa",
  "intrinsic": [
   59
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 48,
  "name": "Unshakable Faith",
  "asset": "The Old Bell - Unshakable Faith - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world—our faith.\" (1 John 5:4)",
  "intrinsic": [
   90
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 49,
  "name": "Poem Never Recited",
  "asset": "Slow Time - Poem Never Recited - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "A poem interrupted: its beauty, spilled, evaporated like a raindrop in the backlands.",
  "intrinsic": [
   87
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 50,
  "name": "Death Notary",
  "asset": "Slow Time - Death Notary - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"We are condemned to civilization. Either we progress or we disappear.\" - Euclides da Cunha",
  "intrinsic": [
   91
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 51,
  "name": "Skull of the Vulture",
  "asset": "Shadow Dash - OG_Skull of the Vulture - Unique Small Relic_OG",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"To live is very dangerous: it always ends in death.\" - Guimarães Rosa",
  "intrinsic": [
   54
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 52,
  "name": "Blue Calcite",
  "asset": "Reflexes - Blue Calcite - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The cowboys recounted that on a clear night, a solitary bolt of lightning transformed an ordinary stone into a miracle.\" - Unknown Traveler",
  "intrinsic": [
   49
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 53,
  "name": "Caatinga Hunter",
  "asset": "Reflexes - Caatinga Hunter - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The caatingas are an incorruptible ally of the rebellious backlander. (...) They weave themselves, impenetrable, to the outsider, but open (...) for the countryman who was born and raised there.\" - Euclides da Cunha",
  "intrinsic": [
   92
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 54,
  "name": "Skull of Wisdom",
  "asset": "Shadow Dash - Skull of Wisdom - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The real is neither at the beginning nor at the end; it reveals itself to us in the midst of the journey.\" - Guimarães Rosa",
  "intrinsic": [
   93
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 55,
  "name": "Martyr",
  "asset": "Closed Body - Martyr - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed.\" - Isaiah 53:5",
  "intrinsic": [
   94
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 56,
  "name": "Silver Bullets",
  "asset": "All Projectile Skills - Silver Bullets - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"And it was a rout. Eight hundred men disappeared in flight, abandoning their rifles. (...) At the first shots, the battalions dissolved.\" - Euclides da Cunha",
  "intrinsic": [
   98
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 57,
  "name": "Holy Water",
  "asset": "Potion - Holy Water - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"At the height of summer, a Macambira plant is, for the thirsty backlander, a glass of crystal-clear and pure water.\" - Euclides da Cunha",
  "intrinsic": [
   95
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 58,
  "name": "Mother of Perpetual Help",
  "asset": "Slow Time - Mother of Perpetual Help - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"...Defend us from all dangers, both physical and spiritual. Grant us the strength to resist temptations and the courage to face the adversities of life.\" - Old Prayer",
  "intrinsic": [
   97
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 60,
  "name": "Small Relic",
  "asset": "SmallRelic_Tier1_Cross",
  "size": 0,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 61,
  "name": "Large Relic",
  "asset": "LargeRelic_Tier1_Bull",
  "size": 1,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 62,
  "name": "Grand Relic",
  "asset": "GrandRelic_Tier1_WoodenImage",
  "size": 3,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 63,
  "name": "Exalted Relic",
  "asset": "ExaltedRelic_Tier1_Poster",
  "size": 2,
  "category": 0,
  "tierHint": 1,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 64,
  "name": "Scout's Medal",
  "asset": "Double Knives - Scouts Medal - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The modern Templars (...) all had a bronze medal hanging on their left chest, bearing the image of Marshal Floriano Peixoto, and when they died, they saluted his memory.\" - Euclides da Cunha",
  "intrinsic": [
   132
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 65,
  "name": "Crown of Thorns",
  "asset": "Holy Rosary - Crown of Thorns - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The thorny crown, which was only set upon the head of Our Redeemer in order that all the thorns of the world might be gathered together and broken.\" - Cassiodorus",
  "intrinsic": [
   133
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 66,
  "name": "Mandacaru",
  "asset": "Reflexes - Mandacaru - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"When the mandacaru blooms in the drought / it is a sign that the rain is coming to the backlands.\" - Luiz Gonzaga",
  "intrinsic": [
   142
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 67,
  "name": "Memorial Candle",
  "asset": "Judgement - Memorial Candle - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Seven days is the necessary time for the work to crystallize in the spiritual realm. In the morning we renew the request, at night we give thanks.\" - Caboclo Nharauê",
  "intrinsic": [
   150
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 68,
  "name": "Colonel's Insignia",
  "asset": "Bombardment - Colonels Insignia - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He faced danger serenely, within the terrifying target of his own uniform, openly exposed to the enemy's shots, who preferred to target the leaders.\" - Euclides da Cunha",
  "intrinsic": [
   134
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 69,
  "name": "Toll of the Dead",
  "asset": "The Old Bell - Toll of the Dead - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"His voice barely leaves his throat, almost imperceptible. He cannot be interrogated, he may not live until tomorrow.\" - Euclides da Cunha",
  "intrinsic": [
   135
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 70,
  "name": "Call of the Guard",
  "asset": "Summon The Guard - Call of the Guard - Unique Large Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The fanatical mob, shouting 'Bom Jesus' and 'The Counselor,' and the shrill whistles of wooden flutes (...) crossed the square wildly.\" - Euclides da Cunha",
  "intrinsic": [
   136
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 71,
  "name": "Northerner Belt",
  "asset": "Lasso - Northerner Belt - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Covered by the wide-brimmed hat with large flexible flaps, and with a pistol and a knife flashing at his waist, fastened by a belt.\" - Euclides da Cunha",
  "intrinsic": [
   137
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 72,
  "name": "Mark of the Vulture",
  "asset": "Veil of Quills - Mark of the Vulture - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The plague of a skinny vulture does not kill a fat horse.\" - Popular saying",
  "intrinsic": [
   138
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 73,
  "name": "Bloodied Doll",
  "asset": "All Spell Skills - Bloodied Doll - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Grenades exploded in the tiny rooms, shattering men, women, and children upon whom sometimes fell the heavy clay ceiling, (...) like the slab of a tomb.\" - Euclides da Cunha",
  "intrinsic": [
   139
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 74,
  "name": "Book of Sin",
  "asset": "Judgement - Book of Sin - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"And there arose much godlessness, and they committed fornication, and they were led astray, and became corrupt in all their ways.\" - 1 Enoch 8:2",
  "intrinsic": [
   140
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 75,
  "name": "Written Promise",
  "asset": "All Spell Skills - Written Promise - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He who promises nothing owes nothing.\" - Popular saying",
  "intrinsic": [
   141
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 76,
  "name": "Bead Necklace",
  "asset": "Holy Rosary - Bead Necklace - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Divine Jesus, we offer You this Rosary that we are about to pray, meditating on the mysteries of Your Redemption.\" - Prayer of Offering of the Rosary",
  "intrinsic": [
   143
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 77,
  "name": "Golden Chaplet",
  "asset": "Holy Rosary - Golden Chaplet - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Praying the Rosary is lighting a light in the darkness of the soul.\" - Unknown believer",
  "intrinsic": [
   144
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 78,
  "name": "Worker's Tools",
  "asset": "Holy Rosary - Workers Tools - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Through the complicated movement of the machines, we hear the sovereign orchestration of labor, encouraging and strong.\" - Euclides da Cunha",
  "intrinsic": [
   145
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 79,
  "name": "Feathered Dagger",
  "asset": "Veil of Quills - Feathered Dagger - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I dunno why I’ve never seen a man blushing in front of me.\" - Lampião, while bleeding with a dagger the policemen captured by his gang.",
  "intrinsic": [
   146
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 80,
  "name": "Barbed Wire",
  "asset": "Lasso - Barbed Wire - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Lighter than air, stronger than whiskey, cheaper than dust.\" - John Warne Gates",
  "intrinsic": [
   147
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 81,
  "name": "Looking Glass",
  "asset": "All Spells - Looking Glass - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The best mirror is the gaze of an old friend.\" - Popular saying",
  "intrinsic": [
   148
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 82,
  "name": "Stolen Weapons",
  "asset": "Summon the Guard - Stolen Weapons - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Skeletons dressed in tattered and worn uniforms (...) betrayed a demonic performance deliberately engineered by the backlanders. They had taken nothing from them, except the ammunition and weapons.\" - Euclides da Cunha",
  "intrinsic": [
   149
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 83,
  "name": "Bundle of Rope",
  "asset": "Lasso - Bundle of Rope - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"They wear blue clothes, their waists bound by ropes of pure linen; they never change this sacred uniform.\" - Euclides da Cunha",
  "intrinsic": [
   151
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 84,
  "name": "Ashes of Mourning",
  "asset": "Bombardment - Ashes of Mourning - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"On the emaciated bodies and tattered clothes, one could read the sufferings endured (...) incinerated, they were outlined, clear, with the whiteness of the ashes fading on the dusty, brown ground.\" - Euclides da Cunha",
  "intrinsic": [
   152
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 85,
  "name": "Spiked Chains",
  "asset": "All Skills - Spiked Chains - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He brought them out of darkness, the utter darkness, and broke away their chains.\" - Psalm 107:14",
  "intrinsic": [
   153
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 86,
  "name": "Death Worship",
  "asset": "Shadow Dash - Death Worship - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The government's Robocop is cold, feels no pity / Only hate and laughs like a hyena / Pewpewpew, Fleury and his gang / Will swim in a pool of blood.\" - Racionais MC's",
  "intrinsic": [
   154
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 87,
  "name": "Small Coffee",
  "asset": "Matadeira - Cafezinho - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Life is sad and complicated. (...) The solution is to go have a coffee.\" - Rubem Braga",
  "intrinsic": [
   155
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 88,
  "name": "Round Shot",
  "asset": "Matadeira - Cannonball - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"A rolling stone gathers no moss.\" - Popular saying",
  "intrinsic": [
   156
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 89,
  "name": "Ancestral Memory",
  "asset": "Feitors Lash - Ancestral Memory - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Photography: A weapon of love, justice and knowledge.\" - Carlos Drummond de Andrade",
  "intrinsic": [
   157
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 90,
  "name": "Settle the Score",
  "asset": "Feitors Lash - Settle the Score - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Propaganda is to a democracy what the bludgeon is to a totalitarian state.\" - Noam Chomsky",
  "intrinsic": [
   158
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 91,
  "name": "Burning Shackles",
  "asset": "Feitors Lash - Burning Shackles - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"In these new times, despite the punishments / We are on the scene, we are on the streets, breaking the shackles.\" - Ivan Lins",
  "intrinsic": [
   159
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 92,
  "name": "Righteous Blade",
  "asset": "Prayer of Health - Righteous Blade - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"May knives and swords break / Without touching my body (...) Because I am dressed in the clothes / And the weapons of George.\" - Racionais MC's",
  "intrinsic": [
   160
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 93,
  "name": "Savior's Shield",
  "asset": "Prayer of Health - Saviours Shield - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"In a fire, one can call for God or the firemen, but the arrival of only one of them depends on faith.\" - Unknown author",
  "intrinsic": [
   161
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 94,
  "name": "Heads or Tails",
  "asset": "Prayer of Health - Heads or Tails - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Between heads or tails, it's better to get the coin.\" - Popular saying",
  "intrinsic": [
   162
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 95,
  "name": "Energy Box",
  "asset": "Passage - Energy Box - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He's faithful, he's one hundred percent / He's a warrior, he's full of energy / He's a brother, a 90 bingo ball / He's ours, he's family.\" - Seu Jorge",
  "intrinsic": [
   163
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 96,
  "name": "Ticket",
  "asset": "Passage - Ticket - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Who will cry, who will smile? / Who will stay, who will leave? / Because the train is arriving / It's arriving at the station / It's the seven o'clock train / It's the last one in the backlands.\" - Raul Seixas",
  "intrinsic": [
   164
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   0,
   1,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 97,
  "name": "Peace and Quiet",
  "asset": "Passage - Peace and Quiet - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Whoever saves himself in this ember, who lights a new fire / Overcomes the crisis, reaps calm, brings joy to the soul of these people / Lives in peace and harmony, opens the door to joy.\" - Caetano Veloso",
  "intrinsic": [
   165
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 98,
  "name": "Future Weapon",
  "asset": "Summon Marksmen - Future Weapon - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Nightmare is a compliment / For those who live in war, peace never existed / In a hot climate, my people sweat cold / I saw a little Black kid, his notebook was a rifle.\" Racionais MC's",
  "intrinsic": [
   166
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 99,
  "name": "Garrison Supplies",
  "asset": "Prayer of Vengeance - Garrison Supplies - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The black guy stepped on top of the hill, picked up his guitar and played for the people / And for the people of crime, who were arriving and slowly placing their weapons on the ground.\" - O Rappa",
  "intrinsic": [
   167
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 100,
  "name": "Summoning of Earth",
  "asset": "Summon Marksmen - Summoning of Earth - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"If the Earth gets sick, we get sick too. There's no way we can be healthy people if the planet is all broken.\" - Ailton Krenak",
  "intrinsic": [
   168
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 101,
  "name": "Summoning of Air",
  "asset": "Summon Marksmen - Summoning of Air - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Nature is our lungs. If we destroy nature, we will no longer be able to survive, we will no longer have air to breathe.\" - Chief Raoni",
  "intrinsic": [
   169
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 102,
  "name": "Final Reckoning",
  "asset": "Prayer of Vengeance - Final Reckoning - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"What is silence like? / And in that moment, everything must be silent / In a story, that comes from the people, the final judgment\" - Zé Ramalho",
  "intrinsic": [
   170
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 103,
  "name": "Blood Money",
  "asset": "Summon Brute - Blood Money - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "Imagine living in a country where promises are just excuses to live with impunity / Of your frauds, your lack of morality, your dirty money! - Gritando HC",
  "intrinsic": [
   171
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 104,
  "name": "Breath Mask",
  "asset": "Summon Brute - Breath Mask - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Those who have the gift of caring for others know how to feel the pain of others and never abandon them.\" - Mônica Calazans, the first person vaccinated against Covid-19 in Brazil",
  "intrinsic": [
   172
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 105,
  "name": "Disorientation",
  "asset": "Summon Brute - Disorientation - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Tear gas, stun grenades / Rubber bullets to the face, police repression / In violent conflict, civil disobedience / Walking against the wind, manly patriotism\" - Ratos de Porão",
  "intrinsic": [
   173
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 106,
  "name": "Bundle of Syringes",
  "asset": "All Skills - Bundle of Syringes - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It's booze, it's a pipe, it's a syringe, it's a beating, a beating / It's always been like this since the beginning / These guys only cause tragedies for me.\" - Magoo and O Bando Urtiga",
  "intrinsic": [
   174
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 107,
  "name": "Voice of War",
  "asset": "Summon Brute - Voice of War - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It's not just about seeing and judging / It has to be about mixing / Then you'll see that it's us / That rap is voice, that reggae is voice and samba.\" - Emicida & Rael da Rima",
  "intrinsic": [
   175
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 108,
  "name": "Exalted Relic",
  "asset": "ExaltedRelic_Tier4",
  "size": 2,
  "category": 0,
  "tierHint": 4,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 109,
  "name": "Grand Relic",
  "asset": "GrandRelic_Tier4",
  "size": 3,
  "category": 0,
  "tierHint": 4,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 110,
  "name": "Large Relic",
  "asset": "LargeRelic_Tier4",
  "size": 1,
  "category": 0,
  "tierHint": 4,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 111,
  "name": "Small Relic",
  "asset": "SmallRelic_Tier4",
  "size": 0,
  "category": 0,
  "tierHint": 4,
  "isGeneric": true,
  "lore": "",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 0,
  "disassemble": 0
 },
 {
  "id": 112,
  "name": "Labaredas",
  "asset": "Split Shot - Labaredas - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Don't light a fire you can't put out.\" - Popular saying",
  "intrinsic": [
   241
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 113,
  "name": "Tiriri's Law",
  "asset": "All Skills - Tiriris Law - Unique Exalted  Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Whoever has never had a nightmare / tonight will dream of Tiriri\" - Umbanda song",
  "intrinsic": [
   242
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 114,
  "name": "Skull of the Vulture",
  "asset": "Shadow Dash - Skull of the Vulture - Unique Large Relic_NEW",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"To live is very dangerous: it always ends in death.\" - Guimarães Rosa",
  "intrinsic": [
   54
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 115,
  "name": "Headless Doll",
  "asset": "All Spell Skills - Headless Doll - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Grenades exploded in the tiny rooms, shattering men, women, and children upon whom sometimes fell the heavy clay ceiling, (...) like the slab of a tomb.\" - Euclides da Cunha",
  "intrinsic": [
   305
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 116,
  "name": "Skull Of The Forgotten",
  "asset": "Shadow Dash - Skull of the Forgotten - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "The man had barely reached a hand's breadth when we smelled the characteristic smell of death. Another blow of the hoe and a rotten skull appeared. He blocked the\nhole and dug another one further on. - Francisco Doratioto, 'Cursed War'",
  "intrinsic": [
   306
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 117,
  "name": "Summoning of Death",
  "asset": "Summon Marksmen - Summoning of Death - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Neither the king nor the pope escapes death.\" - Popular saying",
  "intrinsic": [
   307
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 118,
  "name": "Bloodied Chains",
  "asset": "All Skills - Bloodied Chains - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"A little Paraguayan soldier, who couldn't have been more than 12 years old, covered in blood, toward me, hounded by one of our soldiers (...) he embraced me, begging me to save him.\" - Francisco Doratioto, 'Cursed War'",
  "intrinsic": [
   308
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 119,
  "name": "Blessed Bullets",
  "asset": "All Projectile Skills - Blessed  Bullets - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Blessed is the bullet that flies in the path of the profane.\" - Popular saying",
  "intrinsic": [
   309
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 120,
  "name": "Book of Judgment",
  "asset": "Judgement - Book of Judgment - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Persecuted without rights or schools / How could you record your glories / Our memory was told by you / And is deemed true as the law itself.\" - Natiruts",
  "intrinsic": [
   310
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 121,
  "name": "Dry Leaf",
  "asset": "All Skills - Dry Leaf - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I weep for what I didn't do / And it is because of my weakness that I am sad and unhappy. / Forgive me, dry leaf! My strengthless eyes are / watching and praying for those who will not rise.\" - Cecília Meireles",
  "intrinsic": [
   311
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 122,
  "name": "Energized Figurine",
  "asset": "Veil of Quills - Energized Figurine - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Never be late for the next kiss, don't hold me back, don't pester me, don't bother me / Otherwise I might end up like a macaw! A macaw, a macaw!\" - Gal Costa",
  "intrinsic": [
   312
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 123,
  "name": "Belt of the Cowboy",
  "asset": "All Skills - Belt of the Cowboy - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"On a very sad afternoon / Cattle moo incessantly / Lamenting their cowboy / Who no longer comes to call.\" - Luiz Gonzaga",
  "intrinsic": [
   313
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 124,
  "name": "Courage of Ogum",
  "asset": "All Skills - Courage of Ogum - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Sarava, Ogum! / Our witchcraft continues, where's the offering to end it? / Holy warrior in the forest, if you don't come, I'll fight myself.\" - Nara Leão",
  "intrinsic": [
   314
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 125,
  "name": "Strength of Ogum",
  "asset": "All Skills - Strength of Ogum - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Badauê, ilê ayê, malê de balê, Ogum obá / There's a mystery that beats in the heart / The power of a song that has the gift of enchantment.\" - Clara Nunes",
  "intrinsic": [
   315
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 126,
  "name": "Primal Dagger",
  "asset": "All Skills - Primal Dagger - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Iansã brought souls and whirlwinds / Daggers and winds, thunder and blades.\" - João Bosco",
  "intrinsic": [
   316
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 127,
  "name": "Son of the Draught",
  "asset": "Closed Body - Son of the Draught - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The climatic vicissitudes of the backlands, (...) defined in a word that is the ultimate terror of the rough souls who roam there — drought.\" - Euclides da Cunha",
  "intrinsic": [
   317
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 128,
  "name": "Light of Tupã",
  "asset": "All Skills - Light of Tupa - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Lord, brother of Tupã / Make the whip finally hang / Revoke the law of intolerance / Return to the ground those who were created on the ground.\" - Gilberto Gil",
  "intrinsic": [
   318
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 129,
  "name": "Sound of Tupã",
  "asset": "All Skills - Sound of Tupa - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Seven sorcerers, seven colors of the morning / They are warriors and lovers / They are companions of Tupã.\" - Ruy Maurity",
  "intrinsic": [
   320
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 130,
  "name": "Bloodied Tools",
  "asset": "Passage - Bloodied Tools - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Blessed is the tool that weighs but nourishes\" - Popular saying",
  "intrinsic": [
   321
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 131,
  "name": "Mother's Blessing",
  "asset": "All Skills - Mother's Blessing - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The queen, mother of the sea, makes her love / Come give me her blessing and I give her a flower.\" - Maria Bethânia",
  "intrinsic": [
   323
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 132,
  "name": "Justice of Expedito",
  "asset": "All Skills - Justice of Expedito - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"My Saint Expeditus, help me overcome these difficult times, protecting me from all who might harm me.\" - Prayer to Saint Expeditus",
  "intrinsic": [
   325
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 133,
  "name": "Urgency of Expedito",
  "asset": "All Skills - Urgency of Expedito - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"My Saint Expeditus of just and urgent Causes, help me in this hour of affliction and despair. You who are a Warrior Saint. You who are the Saint of Urgent Causes.\" - Prayer to Saint Expeditus",
  "intrinsic": [
   324
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 134,
  "name": "Careful Hunter",
  "asset": "All Skills - Careful Hunter - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Logun-Edé is amazing, wise, he takes after his parents / A hunter's cunning, a hunter's patience.\" - Gilberto Gil",
  "intrinsic": [
   326
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 136,
  "name": "Blood Stone",
  "asset": "Reflexes - Blood Stone - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"My land / Is a mosaic of Portuguese stone / Painted with blood, certainly / Around the mangrove swamp to be seen.\" - Clara Nunes",
  "intrinsic": [
   327
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 137,
  "name": "Tenkiei's Skyhammer",
  "asset": "Matadeira - Tenkieis Skyhammer - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Tag, you're it!\"\n- This Unique Relic was created by community member Tenkiei for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   328
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 138,
  "name": "Murk's Blood Veil",
  "asset": "All Skills - Murks Blood Veil - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "This Unique Relic was created by community member Murk for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   329
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 139,
  "name": "Monddoc's Earth Orb",
  "asset": "All Skills - Monddocs Earth Orb - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "This Unique Relic was created by community member Monddoc for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   330
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 140,
  "name": "Breath of Death",
  "asset": "Summon Brute - Breath of Death - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The bones of the soldiers whom López ordered to be shot and speared can be seen. More than a hundred skulls were counted (...) which still exuded a foul odor.\" - Francisco Doratioto, 'Cursed War'",
  "intrinsic": [
   362
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 141,
  "name": "Red Candle",
  "asset": "Double Knives - Red Candle - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"And there on the altar of the old Bonfim church / I want to leave a candle to bring my love back.\" - Jorge Goulart",
  "intrinsic": [
   372
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 142,
  "name": "In Flames",
  "asset": "All Skills - In Flames - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Justice comes to show / Flames that were intoned from a simple song / And the fire of justice was ignited / And my people sang.\" - Ara Ketu",
  "intrinsic": [
   363
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 143,
  "name": "Green Leaf",
  "asset": "Veil of Quills - Green Leaf - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"My hunger is so great / Plant, flower, sister of the flag / My fate is green and yellow / Like a banana tree.\" - João Bosco",
  "intrinsic": [
   331
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 144,
  "name": "Unwieldy Weapon",
  "asset": "Repeater - Unwieldy Weapon - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It's no exaggeration to think that the police officers who fired five accurate shots into the heart had the will to kill when they fired their weapons.\" - Caco Barcellos",
  "intrinsic": [
   364
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 145,
  "name": "Grim Rosary",
  "asset": "Reflexes - Grim Rosary - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"We carry on our chests the holy rosaries / rosaries of feathers, rosaries of faith / in the liberated life, in the peace of the quilombos / of black and white, red in blood.\" - Milton Nascimento",
  "intrinsic": [
   365
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 146,
  "name": "Crimson Necklace",
  "asset": "All Skills - Crimson Necklace - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Dressing the night in red and black, the mystery brings / With a necklace the color of a golden earring, the promise is made.\" - Ângela Maria",
  "intrinsic": [
   413
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 147,
  "name": "Wall of Thorns",
  "asset": "[UBER] Reflexes - Wall of Thorns - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"On my paths / I've passed through stones and thorns / And today they are flowers and affection.\" - Ara Ketu",
  "intrinsic": [
   366
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 148,
  "name": "Blood Boil",
  "asset": "[UBER] Reflexes - Blood Boil - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "If your body shivers / If you also feel your blood boil (...) /\nIf Luanda fills you with emotion / It's because your ancestors are from there / You can believe in the axé of your ancestors. - Martinho da Vila",
  "intrinsic": [
   332
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 149,
  "name": "Moldy Skull",
  "asset": "All Skills - Moldy Skull - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"There were a lot of them [cholera corpses]. Their skin was wrinkled and their eyes were sunken. They were bluish, hollow, as if they had died of hunger.\" - Francisco Doratioto, 'Cursed War'",
  "intrinsic": [
   367
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 150,
  "name": "Broken Mirror",
  "asset": "[UBER] Repeater - Broken Mirror - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The moon is maddening / The blue is admirable / The sky is the mirror of Yemanja.\" - Mário Gil",
  "intrinsic": [
   368
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 151,
  "name": "Death Bell",
  "asset": "[UBER] Old Bell - Death Bell - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The cannon, Cristiano, weighed twelve tons and its name came from the fact that it was made from the metal of bells collected from all the churches in Paraguay.\" - Francisco Doratioto, 'Cursed War'",
  "intrinsic": [
   369
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 152,
  "name": "Calcite Necklace",
  "asset": "All Skills - Calcite Necklace - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I always throw a party / To save my orixá / And Bahia gave me / Beads for my necklace.\" - Banda Cheiro de Amor",
  "intrinsic": [
   370
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 153,
  "name": "Wall of Fire",
  "asset": "[UBER] All Skills - Wall of Fire - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Every son of Xangô is strong, domineering / A giant, a warrior / He has a fire that stirs him / He is vibrant, fearless / His cry demands justice.\" - Afoxé Oxum Pandá",
  "intrinsic": [
   333
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 154,
  "name": "Kaleidoscope",
  "asset": "[UBER] Bombardment - Kaleidoscope - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I see in your body, girl / Ginga, a spell and a maker / A holy mixture of colors / Of races, blood, and love.\" - Toquinho",
  "intrinsic": [
   371
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 155,
  "name": "Monddoc's Air Orb",
  "asset": "All Skills - Monddocs Air Orb - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "This Unique Relic was created by community member Monddoc for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   334
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 156,
  "name": "Monddoc's Fire Orb",
  "asset": "All Skills - Monddocs Fire Orb - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "This Unique Relic was created by community member Monddoc for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   335
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 157,
  "name": "Monddoc's Water Orb",
  "asset": "All Skills - Monddocs Water Orb - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "This Unique Relic was created by community member Monddoc for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   336
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 158,
  "name": "Blood and Fire",
  "asset": "Jaguar Spear - Blood And Fire - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Fire and blood are bad masters and good servants.\" - Popular saying",
  "intrinsic": [
   346
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 159,
  "name": "Hunter's Charm",
  "asset": "Jaguar Spear - Hunters Charm - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Where there's a jaguar, the monkey doesn't chirp.\" - Popular saying",
  "intrinsic": [
   340
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 160,
  "name": "Throwing Spear",
  "asset": "Jaguar Spear - Throwing Spear - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Don't poke the jaguar with a short stick.\" - Popular saying",
  "intrinsic": [
   341
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 161,
  "name": "Fresh Bait",
  "asset": "Cilada - Fresh Bait - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It's the bait that deceives, not the fisherman with the rod.\" - Popular saying",
  "intrinsic": [
   342
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 162,
  "name": "Traveller's Pouch",
  "asset": "Cilada - Travellers Pouch - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He said, “Throw your net on the right side of the boat and you will find some.” When they did, they were unable to haul the net in because of the large number of fish.\" - John 21:6",
  "intrinsic": [
   344
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 163,
  "name": "Thorned Net",
  "asset": "Cilada - Thorned Net - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It wasn't love. It was a trap, a trap, a trap.\" - Molejo",
  "intrinsic": [
   343
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 164,
  "name": "Bird Claw",
  "asset": "Carcara Dive - Bird Claw - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The caracara catches, kills, and eats. The caracara won't die of hunger. The caracara has more courage than a man.\" - Maria Bethânia",
  "intrinsic": [
   345
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 165,
  "name": "Feathered Bracers",
  "asset": "Carcara Dive - Feathered Bracers - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I heard you calling me here\nI came from afar to obey you\nI'm a country boy who only wears feathers\nI came to show the strength of the jurema tree.\" - Os Tincoãs",
  "intrinsic": [
   347
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 166,
  "name": "Feathered Staff",
  "asset": "Carcara Dive - Feathered Staff - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"What the carcará leaves, the vulture doesn't reject.\" - Popular saying",
  "intrinsic": [
   348
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 167,
  "name": "Blighted Carcass",
  "asset": "Holy Fire - Blighted Carcass - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"There lies the body stretched out on the ground\nInstead of a face, a picture of a goal\nInstead of a prayer, someone's curse\nAnd a silence serving as amen.\" - Simone",
  "intrinsic": [
   349
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 168,
  "name": "Crimson Sword",
  "asset": "Holy Fire - Crimson Sword - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I bring the warrior's sword\nAnd the white flag of Oxalá\nIn the cry, the radiant star\nA cry of peace from the orixás.\" - Nazaré Pereira",
  "intrinsic": [
   350
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 169,
  "name": "Black Cilice",
  "asset": "Holy Fire - Black Cilice - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He who spares his enemy will die at his hands.\" - Popular saying",
  "intrinsic": [
   351
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 170,
  "name": "Icon of the Sun",
  "asset": "Tupas Wrath - Icon of the Sun - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Warriors declared war against darkness\nWarriors shot arrows to light the Sun\nAnd Tupã answered the cry of the great nation.\" - Boi Garantido",
  "intrinsic": [
   353
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 171,
  "name": "Scorched Bones",
  "asset": "Tupas Wrath - Scorched Bones - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"[Of Paraguay] What remains is a mutilated country, which could never rise again: 96.50 percent of its male population was killed.\" - Júlio José Chiavenato",
  "intrinsic": [
   354
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 172,
  "name": "Scorched Branch",
  "asset": "Tupas Wrath - Scorched Branch - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Since all the blood spilled has been red\nEvery body, every brother whipped\nLord of the African jungle, sister of the American jungle\nOur Brazilian jungle of Tupã.\" - Gilberto Gil",
  "intrinsic": [
   355
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 173,
  "name": "Explosive Lead",
  "asset": "Six Shooter - Explosive Lead - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The very specialized activity highlighted the pride and skill of the best cowboys in the hard daily work in the fields.\" - Darcy Ribeiro",
  "intrinsic": [
   356
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 174,
  "name": "Hunter's Pouch",
  "asset": "Six Shooter - Hunters Pouich - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The unpopularity of the war forced the government into 'a kind of hunt,' aiming to enlist citizens to go to the front lines.\" - Francisco Doratioto",
  "intrinsic": [
   357
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 175,
  "name": "Enchanted Loader",
  "asset": "Six Shooter - Enchanted Loader - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"With each step a victory, with each victory a joy, with each joy a sadness, and with each sadness a lesson.\" - Popular saying",
  "intrinsic": [
   358
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 176,
  "name": "Plague Bullets",
  "asset": "Split Shot - Plague Bullets - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"That single, incisive, supreme, and moralizing argument—the bullet.\" - Euclides da Cunha",
  "intrinsic": [
   394
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 177,
  "name": "Infested Cross",
  "asset": "Great Bell - Infested Cross - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Cholera (...) struck Solano López himself, who 'almost went mad with fright, accusing his doctors of intending to poison him'.\" - Francisco Doratioto",
  "intrinsic": [
   410
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 178,
  "name": "Wild Dog Fang",
  "asset": "Holy Rosary - Wild Dog Fang - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He who shows a dog that he is afraid invites it to bite.\" - Popular saying",
  "intrinsic": [
   406
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 179,
  "name": "Anhangá's Horn",
  "asset": "All Skills - AnhangasHorn - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"You will flee seeking refuge, / Sad refuge through the desolate backlands; / Anhangá will laugh with pleasure / Seeing how few of you there will be.\" - Gonçalves Dias",
  "intrinsic": [
   397
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 180,
  "name": "Infection",
  "asset": "All Skills - Infection - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Diarrhea, hunger, and epidemics of typhus and cholera kill ninety-two percent of soldiers.\" - Júlio José Chiavenato",
  "intrinsic": [
   390
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 181,
  "name": "Artillery Manual",
  "asset": "Bombardment - Artillery Manual - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"When they don't behead the vanquished, they are forcibly incorporated into the invading army and sent to the front, like cannon fodder, to clear the way.\" - Júlio José Chiavenato",
  "intrinsic": [
   403
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 182,
  "name": "Yaci's Pipe",
  "asset": "All Skills - Yacis Pipe - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Jaci, sweet beloved, / Restore my strength; let no adverse eye see / This already weak arm / Fall in the hard struggle.\" - Machado de Assis",
  "intrinsic": [
   402
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 183,
  "name": "Feathered Bone",
  "asset": "Veil of Quills - Feathered Bone - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"He who buys the meat must also take the bone.\" - Popular saying",
  "intrinsic": [
   412
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 184,
  "name": "Tiriri's Cachaça",
  "asset": "Split Shot - Tiriris Cachaca - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It's with that damned cachaça / That's when I get into trouble / I go into the bar and immediately start making a scene / I grab a glass and I don't leave from there.\" - Inezita Barroso",
  "intrinsic": [
   407
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 185,
  "name": "Soldier's Holster",
  "asset": "All Skills - Soldiers Holster - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"After a brief battle, refusing to surrender, the tyrant was killed by a Brazilian soldier (...) ending the Paraguayan War.\" - Esmeralda Lobo",
  "intrinsic": [
   393
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 186,
  "name": "Infested Skull",
  "asset": "Shadow Dash - Infested Skull - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The drinking water was obtained from shallow holes dug in the sand, and it was polluted and yellow due to corpses buried nearby.\" - Francisco Doratioto",
  "intrinsic": [
   392
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 187,
  "name": "Lone Quill",
  "asset": "Repeater - Lone Quill - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"(The Counselor) arrived there, as everywhere else, unknown and suspicious, impressing with his strange attire (...) On his back a leather satchel in which he carried paper, quill and ink.\" - Euclides da Cunha",
  "intrinsic": [
   396
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 188,
  "name": "Goat's Eye",
  "asset": "All Skills - Olho de Cabra - Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Out in the backlands, a tough guy doesn't kneel / Nor does he team up with treacherous people / He pulls out his machete, scratches the ground, sparks fly / Because sometimes only the law of the jungle prevails.\" - Lenine",
  "intrinsic": [
   401
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 189,
  "name": "Blood Dagger",
  "asset": "All Skills - Blood Dagger - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"It frightens passersby to walk past, seeing those wicked men armed with clubs, knives, machetes, and rifles; and woe to him who is suspected of being hostile to Antônio Conselheiro.\" - Euclides da Cunha",
  "intrinsic": [
   398
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 190,
  "name": "The Crossing",
  "asset": "Slow Time - The Crossing - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I placed at the crossroads / An offering for you / A black hen / With palm oil.\" - J. B. de Carvalho and César Cruz",
  "intrinsic": [
   391
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 191,
  "name": "Worker's Gloves",
  "asset": "Summon Brute - Workers Gloves - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"A prudent worker avoids accidents.\" - Popular saying",
  "intrinsic": [
   408
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 192,
  "name": "Infested Weapon",
  "asset": "Summon Marksmen - Infested Weapon - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Cholera struck both the Allied and Paraguayan armies; (...) It was not the fighting, but rather the diseases that caused the greatest number of deaths on both sides of the war.\" - Francisco Doratioto",
  "intrinsic": [
   389
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 193,
  "name": "Trusty Bible",
  "asset": "Summon Marksmen - Trusty Bible - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"If you haven't lost your faith, return to church! / Perhaps your peace is there. / You will feel a new emotion. / Entering the church, Bible in hand!\" - Isac Sá",
  "intrinsic": [
   409
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 194,
  "name": "Spyglass",
  "asset": "Bombardment - Spyglass - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The Paraguayan soldiers fought amongst themselves over these clothes [of the dead], in full view of the Brazilians' telescopes, who reacted by killing some of the desecrators (...) with cannon fire.\" - Francisco Doratioto",
  "intrinsic": [
   404
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 195,
  "name": "Brass Knuckles",
  "asset": "All Skills - Brass Knuckles - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Call everyone, the fight's gonna break out / Grab the brass knuckles, 'cause blood's gonna flow / Take off the chains, you better not forget / that today there's gonna be a fight, and all hell's gonna break loose.\" - HC Precoce",
  "intrinsic": [
   399
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 196,
  "name": "Crimson Flower",
  "asset": "All Skills - Crimson Flower - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"If you want to pick flowers, don't fear the thorns.\" - Popular saying",
  "intrinsic": [
   400
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 198,
  "name": "Phantom Spear",
  "asset": "Jaguar Spear - Phantom Spear - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Ogunhê planted himself at the crossroads / With all his weapons, with spear and hoe.\" - João Bosco",
  "intrinsic": [
   388
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 199,
  "name": "Assassin's Dagger",
  "asset": "All Skills - Assassins Dagger - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"[Solano López] murdered all the exhausted and sick, whether they were men or women; not even children escaped this practice.\" - Francisco Doratioto",
  "intrinsic": [
   387
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 200,
  "name": "Infested Chains",
  "asset": "Cilada - Infested Chains - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"The abuses are so brazen that the imperial government revives a law (...), prohibiting the use of chains and irons that would injure [Brazilian soldiers].\" - Júlio José Chiavenato",
  "intrinsic": [
   386
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 201,
  "name": "Skull of the Carcará",
  "asset": "Carcara Dive - Skull of the Carcara - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Carcará, braver than a man / Carcará catches, kills and eats / Carcará is wicked, is a bully / It's the eagle from my backlands.\" - João do Vale",
  "intrinsic": [
   405
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 202,
  "name": "Cloak of Storms",
  "asset": "Tupas Wrath - Cloak of Storms - Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"In my Inhansã / I have faith / After the storm / I know calm will come.\" - Osny Silva",
  "intrinsic": [
   411
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 203,
  "name": "Gunsmith Tools",
  "asset": "Six Shooter - Gunsmith Tools - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"With a revolver in your hand, you're a ferocious beast, / Without it, you walk around swaying your hips and even change your voice.\" - Bezerra da Silva",
  "intrinsic": [
   385
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 204,
  "name": "Propaganda",
  "asset": "All Skills - Propaganda - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"López's propaganda portrayed the Brazilian Imperial Army as 'monkeys,' whose objective was to subdue the Paraguayan people to slavery.\" - Francisco Doratioto",
  "intrinsic": [
   414
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   0,
   0
  ],
  "primaryPool": [],
  "secondaryPool": [],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 206,
  "name": "Bottle of Oil",
  "asset": "All Skills - Bottle of Oil - Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"When I saw the earth burning / like the fire of St. John...\" - Luiz Gonzaga",
  "intrinsic": [
   425
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 207,
  "name": "Blessed Speartip",
  "asset": "Jaguar Spear - Blessed Speartip - Miracles Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"My father is the king of maracatu / I fought in Palmares / With the spear of Ogum\" - Afoxé Oxum Pandá",
  "intrinsic": [
   428
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 208,
  "name": "Divine Guns",
  "asset": "Six Shooter - Divine Guns - Miracles Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Stay by my side, Saint George the Warrior / With your weapons, your unwavering profile / Guard me within you, my patron saint\" - Maria Bethânia",
  "intrinsic": [
   429
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 209,
  "name": "Thunderstorm Umbrella",
  "asset": "Tupas Wrath - Umbrella - Miracles Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"I feel from afar the fury and the scent of the winds / That bring the rains born from the hands of Iansã\" - Margareth Menezes",
  "intrinsic": [
   430
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 210,
  "name": "Resonating Wand",
  "asset": "Holy Fire - Resonating Wand - Miracles Unique Large Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"By the staff of Xangô / And the caxangá of Oxalá / Son of Brazil asks for the blessing / Of Mother Africa\" ​​- Sivuca",
  "intrinsic": [
   431
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 211,
  "name": "Divine Coin",
  "asset": "Carcara Dive - Divine Coin - Miracles Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"When Judas, who had betrayed him, saw that Jesus was condemned, he was seized with remorse and returned the thirty pieces of silver to the chief priests and elders.\" - Matthew 27:3",
  "intrinsic": [
   432
  ],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 212,
  "name": "Penitence of a Thousand Thorns",
  "asset": "Cilada - Penitence of a Thousand Thorns - Miracles Unique Grand Relic",
  "size": 3,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"To keep me from becoming conceited because of the surpassing greatness of the revelations, a thorn was given me in the flesh, a messenger of Satan to harass me, to keep me from becoming conceited.\" - 2 Corinthians 12:7",
  "intrinsic": [
   433
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 213,
  "name": "Manifested Miracle of Fury",
  "asset": "Miracles - Manifested Miracle of Fury - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“There is only the terrible expectation of God’s judgment and the raging fire that will consume his enemies.” - Hebrews 10:27",
  "intrinsic": [
   434
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 214,
  "name": "Manifested Miracle of Discipline",
  "asset": "Miracles - Manifested Miracle of Discipline - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“For God has not given us a spirit of fear and timidity, but of power, love, and self-discipline.” - 2 Timothy 1:7",
  "intrinsic": [
   435
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 215,
  "name": "Manifested Miracle of Faith",
  "asset": "Miracles - Manifested Miracle of Faith - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"if you had faith even as small as a mustard seed, you could say to this mountain, ‘Move from here to there,’ and it would move. Nothing would be impossible” - Matthew 17:20",
  "intrinsic": [
   436
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 216,
  "name": "Manifested Miracle of Brilliance",
  "asset": "Miracles - Manifested Miracle of Brilliance - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "God gave Solomon very great wisdom and understanding, and knowledge as vast as the sands of the seashore.” - 1 Kings 4:29",
  "intrinsic": [
   439
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 217,
  "name": "Manifested Miracle of Doctrine",
  "asset": "Miracles - Manifested Miracle of Doctrine - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“The Lord proved their message was true by giving them power to do miraculous signs and wonders.” - Acts 14:3",
  "intrinsic": [
   437
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 218,
  "name": "Manifested Miracle of Mastery",
  "asset": "Miracles - Manifested Miracle of Mastery - Unique Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“I have filled him with the Spirit of God, giving him great wisdom, ability, and expertise in all kinds of crafts.” - Exodus 31:3",
  "intrinsic": [
   438
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 219,
  "name": "Manifested Miracle of Wisdom",
  "asset": "Miracles - Manifested Miracle of Wisdom - Unique Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Because you have asked for wisdom to govern my people with justice - and have not asked for a long life or wealth or the death of your enemies (...) I will give you a wise and understanding heart such as no one else has had or ever will have.\" - 1 Kings 3:11-12",
  "intrinsic": [
   440
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   122,
   37
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 220,
  "name": "Book of Ghost Tales",
  "asset": "All Skills - Ghost Tales - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Once lightning, now thunder, a tale of storms coming.\" - Ghost Tales\n\nThis Unique Relic was created by community member Ghost Tales for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   441
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 221,
  "name": "Captain's Broken Wheel",
  "asset": "Shadow Dash - Captains Broken Wheel - Unique Exalted Relic",
  "size": 1,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"In a silent streak, a streaming newcomer captain grabs the wheel and takes us to hell.\" - Noobzor\n\nThis Unique Relic was created by community member Noobzor for his exceptional contributions to Hell Clock's community.",
  "intrinsic": [
   442
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [
   108,
   109,
   112,
   110,
   111,
   113,
   26,
   37,
   122
  ],
  "secondaryPool": [
   30,
   38,
   31,
   34,
   39,
   114,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 222,
  "name": "The King's Potato",
  "asset": "Repeater - The Kings Potato - Unique Exalted Relic",
  "size": 2,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "\"Racing Hell for my wife.\" - PotatoKingKai\n\nThis Unique Relic was created in honor of PotatoKingKai, winner of the \"Race to Hell\" speedrun.",
  "intrinsic": [
   443
  ],
  "primary": [
   1,
   1
  ],
  "secondary": [
   2,
   2
  ],
  "primaryPool": [
   108,
   109,
   219,
   217,
   216,
   218,
   26,
   37,
   116,
   117,
   122
  ],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   0,
   1,
   115
  ],
  "shop": 250,
  "disassemble": 120
 },
 {
  "id": 223,
  "name": "Miracle Droplet",
  "asset": "Replica Relic - Miracle Droplet - Miracles Unique Small Relic",
  "size": 0,
  "category": 0,
  "tierHint": null,
  "isGeneric": false,
  "lore": "“You number my wanderings; put my tears into Your bottle (...) When I cry out to You, then my enemies will turn back; this I know, because God is for me.” - Psalm 56:8–9",
  "intrinsic": [],
  "primary": [
   0,
   0
  ],
  "secondary": [
   1,
   1
  ],
  "primaryPool": [],
  "secondaryPool": [
   33,
   36,
   114,
   30,
   38,
   31,
   34,
   39,
   101,
   102,
   104,
   105,
   106,
   107,
   25
  ],
  "shop": 250,
  "disassemble": 120
 }
];
export const RELIC_MAP: Record<number, RelicDef> = Object.fromEntries(RELICS.map(r => [r.id, r]));
export const AFFIXES: Record<number, AffixDef> = {
 "0": {
  "id": 0,
  "name": "Recovery",
  "asset": "LifeRegenOnKillAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{0}</style> {1} on Kill",
  "nameKey": "LifeRegenOnKillAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.007499999832361937
   },
   {
    "tier": 2,
    "min": 0.007499999832361937,
    "max": 0.009999999776482582
   },
   {
    "tier": 3,
    "min": 0.009999999776482582,
    "max": 0.012500000186264515
   },
   {
    "tier": 4,
    "min": 0.012500000186264515,
    "max": 0.014999999664723873
   }
  ]
 },
 "1": {
  "id": 1,
  "name": "Devotion",
  "asset": "ManaRegenOnKillAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{0}</style> {1} on Kill",
  "nameKey": "ManaRegenOnKillAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.007499999832361937
   },
   {
    "tier": 2,
    "min": 0.007499999832361937,
    "max": 0.009999999776482582
   },
   {
    "tier": 3,
    "min": 0.009999999776482582,
    "max": 0.012500000186264515
   },
   {
    "tier": 4,
    "min": 0.012500000186264515,
    "max": 0.014999999664723873
   }
  ]
 },
 "2": {
  "id": 2,
  "name": "Dasher's",
  "asset": "Shadow Dash - Rare - AddCharges Affix",
  "rarity": 1,
  "desc": "Shadow Dash charges {0}",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 3.0
   },
   {
    "tier": 3,
    "min": 3.0,
    "max": 4.0
   }
  ]
 },
 "3": {
  "id": 3,
  "name": "Lacerator's",
  "asset": "Shadow Dash - Rare - DashChanceToBleed Affix",
  "rarity": 1,
  "desc": "Shadow Dash has {0} chance to apply Bleed on hit",
  "nameKey": "ShadowDashChanceToBleedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.32499998807907104,
    "max": 0.39000001549720764
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   }
  ]
 },
 "5": {
  "id": 5,
  "name": "Dasher's",
  "asset": "ShadowDash - DelayedExplosion - Rare Affix",
  "rarity": 1,
  "desc": "Shadow Dash causes a delayed explosion on all enemies hit dealing {0} damage",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.5,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.5999999046325684
   },
   {
    "tier": 3,
    "min": 2.5999999046325684,
    "max": 3.380000114440918
   }
  ]
 },
 "6": {
  "id": 6,
  "name": "Dasher's",
  "asset": "ShadowDashLifeStealAffixDefinition",
  "rarity": 1,
  "desc": "Shadow Dash heals {0} of Life on hit",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.009999999776482582,
    "max": 0.029999999329447746
   },
   {
    "tier": 2,
    "min": 0.012999999336898327,
    "max": 0.038999997079372406
   }
  ]
 },
 "10": {
  "id": 10,
  "name": "Incinerator's",
  "asset": "Splitshot - Rare - ChanceToIgniteHealthyTarget Affix",
  "rarity": 1,
  "desc": "Split Shot has {0} chance to apply Ignite on Healthy Targets",
  "nameKey": "SplitshotChanceToIgniteAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 2,
    "min": 0.25,
    "max": 0.32499998807907104
   },
   {
    "tier": 3,
    "min": 0.32499998807907104,
    "max": 0.42500001192092896
   }
  ]
 },
 "11": {
  "id": 11,
  "name": "Sting",
  "asset": "SplitshotCloseDamageBonusAffixDefinition",
  "rarity": 2,
  "desc": "<color=orange>{0}</color> {1}",
  "nameKey": "StingUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.12999999523162842,
    "max": 0.25999999046325684
   }
  ]
 },
 "12": {
  "id": 12,
  "name": "Sharpshooter's",
  "asset": "Repeater - Last Prayer - Explode on Kill Affix",
  "rarity": 2,
  "desc": "Enemies killed by Repeater explode, dealing {0} of Repeater's damage as Plague Damage in a small area.",
  "nameKey": "RepeaterGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 3.5
   },
   {
    "tier": 2,
    "min": 3.5,
    "max": 4.0
   },
   {
    "tier": 3,
    "min": 4.0,
    "max": 4.5
   },
   {
    "tier": 4,
    "min": 4.5,
    "max": 5.0
   }
  ]
 },
 "13": {
  "id": 13,
  "name": "Gunslinger's",
  "asset": "SplitshotMaimOnHitAffixDefinition",
  "rarity": 2,
  "desc": "",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.25999999046325684,
    "max": 0.39000001549720764
   }
  ]
 },
 "14": {
  "id": 14,
  "name": "Relentless",
  "asset": "Splitshot - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Split Shot deals {0} damage but costs 50% more Mana",
  "nameKey": "SplitShotDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2799999713897705
   },
   {
    "tier": 3,
    "min": 1.2799999713897705,
    "max": 1.3700000047683716
   },
   {
    "tier": 4,
    "min": 1.3700000047683716,
    "max": 1.4199999570846558
   }
  ]
 },
 "15": {
  "id": 15,
  "name": "Gunslinger's",
  "asset": "SplitshotManaRegenOnHitAffixDefinition",
  "rarity": 2,
  "desc": "",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.019999999552965164,
    "max": 0.05000000074505806
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.025999998673796654,
    "max": 0.06499999761581421
   }
  ]
 },
 "16": {
  "id": 16,
  "name": "Gunslinger's",
  "asset": "Splitshot - Rare - ManaToDamageConversion Affix",
  "rarity": 1,
  "desc": "Split Shot Damage is increased by {0} of the Player’s Maximum Mana",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07999999821186066,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.12999999523162842
   },
   {
    "tier": 3,
    "min": 0.12999999523162842,
    "max": 0.17000000178813934
   }
  ]
 },
 "17": {
  "id": 17,
  "name": "Gunslinger's",
  "asset": "Split Shot - Spearhead - Pierce Affix",
  "rarity": 2,
  "desc": "Split Shot pierces 2 additional enemies. Gain {0} damage for each enemy pierced.",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1200000047683716,
    "max": 1.1399999856948853
   },
   {
    "tier": 2,
    "min": 1.1399999856948853,
    "max": 1.159999966621399
   },
   {
    "tier": 3,
    "min": 1.159999966621399,
    "max": 1.1799999475479126
   },
   {
    "tier": 4,
    "min": 1.1799999475479126,
    "max": 1.2000000476837158
   }
  ]
 },
 "23": {
  "id": 23,
  "name": "Flames",
  "asset": "AdditionalFireDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "AdditionalFireDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 70.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 100.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 130.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 160.0,
    "max": 190.0
   }
  ]
 },
 "24": {
  "id": 24,
  "name": "Thunder",
  "asset": "AdditionalLightningDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "AdditionalLightningDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 70.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 100.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 130.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 160.0,
    "max": 190.0
   }
  ]
 },
 "25": {
  "id": 25,
  "name": "Swiftness",
  "asset": "AttackSpeedAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "AttackSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05000000074505806,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.05999999865889549,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07000000029802322,
    "max": 0.09000000357627869
   }
  ]
 },
 "26": {
  "id": 26,
  "name": "Aptitude",
  "asset": "CooldownSpeedAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "CooldownSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.11500000208616257
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.13500000536441803
   },
   {
    "tier": 4,
    "min": 0.10999999940395355,
    "max": 0.15000000596046448
   }
  ]
 },
 "27": {
  "id": 27,
  "name": "Keen Eyes",
  "asset": "CriticalChanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "CriticalChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.014999999664723873,
    "max": 0.02500000037252903
   },
   {
    "tier": 2,
    "min": 0.02500000037252903,
    "max": 0.03200000151991844
   },
   {
    "tier": 3,
    "min": 0.03200000151991844,
    "max": 0.03999999910593033
   },
   {
    "tier": 4,
    "min": 0.03999999910593033,
    "max": 0.04800000041723251
   }
  ]
 },
 "28": {
  "id": 28,
  "name": "Lethality",
  "asset": "CriticalDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "CriticalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 4,
    "min": 0.20000000298023224,
    "max": 0.25
   }
  ]
 },
 "29": {
  "id": 29,
  "name": "Damage",
  "asset": "BaseDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "DamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 70.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 100.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 130.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 160.0,
    "max": 190.0
   }
  ]
 },
 "30": {
  "id": 30,
  "name": "Learning",
  "asset": "ExperienceGainAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ExperienceGainAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.07000000029802322
   },
   {
    "tier": 2,
    "min": 0.05000000074505806,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.10999999940395355
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.12999999523162842
   }
  ]
 },
 "31": {
  "id": 31,
  "name": "Fire Protection",
  "asset": "FireResistanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "FireResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05999999865889549,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.1599999964237213
   },
   {
    "tier": 4,
    "min": 0.1599999964237213,
    "max": 0.1899999976158142
   }
  ]
 },
 "32": {
  "id": 32,
  "name": "Luck",
  "asset": "ItemFindAffix_old",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ItemFindAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.06499999761581421,
    "max": 0.12999999523162842
   }
  ]
 },
 "33": {
  "id": 33,
  "name": "Life",
  "asset": "BaseLifeAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "LifeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 90.0,
    "max": 120.0
   },
   {
    "tier": 2,
    "min": 120.0,
    "max": 180.0
   },
   {
    "tier": 3,
    "min": 180.0,
    "max": 240.0
   },
   {
    "tier": 4,
    "min": 240.0,
    "max": 300.0
   }
  ]
 },
 "34": {
  "id": 34,
  "name": "Lightning Protection",
  "asset": "LightningResistanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "LightningResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05999999865889549,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.1599999964237213
   },
   {
    "tier": 4,
    "min": 0.1599999964237213,
    "max": 0.1899999976158142
   }
  ]
 },
 "35": {
  "id": 35,
  "name": "Holiness",
  "asset": "MagicResistanceAffix_OLD",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "MagicResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.06499999761581421,
    "max": 0.12999999523162842
   }
  ]
 },
 "36": {
  "id": 36,
  "name": "Mana",
  "asset": "BaseManaAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ManaAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 50.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 65.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 80.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 95.0,
    "max": 190.0
   }
  ]
 },
 "37": {
  "id": 37,
  "name": "Mobility",
  "asset": "MovementSpeedAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "MovementSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.019999999552965164,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.029999999329447746,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.03999999910593033,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.05000000074505806,
    "max": 0.09000000357627869
   }
  ]
 },
 "38": {
  "id": 38,
  "name": "Physical Resistance",
  "asset": "PhysicalResistanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PhysicalResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.04500000178813934
   },
   {
    "tier": 2,
    "min": 0.04500000178813934,
    "max": 0.05999999865889549
   },
   {
    "tier": 3,
    "min": 0.05999999865889549,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.10999999940395355
   }
  ]
 },
 "39": {
  "id": 39,
  "name": "Plague Protection",
  "asset": "PlagueResistanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PlagueResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05999999865889549,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.1599999964237213
   },
   {
    "tier": 4,
    "min": 0.1599999964237213,
    "max": 0.1899999976158142
   }
  ]
 },
 "46": {
  "id": 46,
  "name": "Penitent",
  "asset": "The Old Bell - Rare - ChanceToStun Affix",
  "rarity": 1,
  "desc": "The Old Bell has {0} chance to Stun Enemies for {1}s",
  "nameKey": "TheOldBellGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.12999999523162842,
    "max": 0.12999999523162842
   },
   {
    "tier": 3,
    "min": 0.17000000178813934,
    "max": 0.17000000178813934
   }
  ]
 },
 "47": {
  "id": 47,
  "name": "Dasher's",
  "asset": "ShadowDash ChanceToWeaken - Rare Affix",
  "rarity": 2,
  "desc": "",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.5
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.25999999046325684,
    "max": 0.6499999761581421
   }
  ]
 },
 "49": {
  "id": 49,
  "name": "Sharpener's",
  "asset": "Reflexes - Blue Calcite - Lightning Damage Conversion Affix",
  "rarity": 2,
  "desc": "Spectral Knives is converted to Lighting and deals {0} damage.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.75,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.25
   },
   {
    "tier": 3,
    "min": 2.25,
    "max": 2.75
   },
   {
    "tier": 4,
    "min": 2.75,
    "max": 3.0
   }
  ]
 },
 "50": {
  "id": 50,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare - MoveSpeedDamageConversion Affix",
  "rarity": 1,
  "desc": "Converts {0} of your Movement Speed into Reflexes damage",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 2,
    "min": 0.25999999046325684,
    "max": 0.32499998807907104
   },
   {
    "tier": 3,
    "min": 0.33000001311302185,
    "max": 0.44999998807907104
   }
  ]
 },
 "53": {
  "id": 53,
  "name": "Sharpener's",
  "asset": "ReflexesDamageMultiplierPerTargetDebuffAffixDefinition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.12999999523162842
   },
   {
    "tier": 3,
    "min": 0.12999999523162842,
    "max": 0.17000000178813934
   }
  ]
 },
 "54": {
  "id": 54,
  "name": "Dasher's",
  "asset": "Shadow Dash - Skull of the Vulture - Explode Bleeding Affix",
  "rarity": 2,
  "desc": "Shadow Dash hits on Bleeding enemies deal {0} of all pending Bleed damage as a small Physical explosion. Consumes all Bleed stacks on the enemy.",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.75,
    "max": 0.800000011920929
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 0.8600000143051147
   },
   {
    "tier": 3,
    "min": 0.8600000143051147,
    "max": 0.9200000166893005
   },
   {
    "tier": 4,
    "min": 0.9200000166893005,
    "max": 1.0
   }
  ]
 },
 "55": {
  "id": 55,
  "name": "Sharpener's",
  "asset": "Reflexes - Delicate Rosary - Mana Regen on Hit Affix",
  "rarity": 2,
  "desc": "Each Spectral Knives hit regenerates {0} Mana.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 60.0,
    "max": 90.0
   },
   {
    "tier": 2,
    "min": 90.0,
    "max": 120.0
   },
   {
    "tier": 3,
    "min": 120.0,
    "max": 150.0
   },
   {
    "tier": 4,
    "min": 150.0,
    "max": 180.0
   }
  ]
 },
 "56": {
  "id": 56,
  "name": "Butcher's",
  "asset": "Reflexes - Rare - ChanceToBleed Affix",
  "rarity": 1,
  "desc": "Reflexes has {0} chance to apply Bleed",
  "nameKey": "ReflexesChanceToBleedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.550000011920929
   }
  ]
 },
 "58": {
  "id": 58,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare - MovingDamage Affix",
  "rarity": 1,
  "desc": "Increases Reflexes damage by {0} while moving",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07999999821186066,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.1599999964237213
   },
   {
    "tier": 3,
    "min": 0.1599999964237213,
    "max": 0.20000000298023224
   }
  ]
 },
 "59": {
  "id": 59,
  "name": "Sharpener's",
  "asset": "Repeater - Arapuca - Damage on Slowed Affix",
  "rarity": 2,
  "desc": "Repeater deals {0} damage to Slowed enemies.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3300000429153442
   },
   {
    "tier": 4,
    "min": 1.3300000429153442,
    "max": 1.399999976158142
   }
  ]
 },
 "60": {
  "id": 60,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare  - ChanceToExposed Affix",
  "rarity": 1,
  "desc": "Reflexes has {0} chance to apply Exposed for 2 Seconds",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.33799999952316284
   }
  ]
 },
 "61": {
  "id": 61,
  "name": "Deadeye's",
  "asset": "Marksman - Rare - ChanceToPierce Affix",
  "rarity": 1,
  "desc": "Marksman Skills has {0} chance to pierce dealing {1} Damage",
  "nameKey": "MarksmanSkillsChanceToPierceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.19500000774860382,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.33000001311302185
   },
   {
    "tier": 4,
    "min": 0.33000001311302185,
    "max": 0.3499999940395355
   }
  ]
 },
 "63": {
  "id": 63,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare - LifeCost Affix",
  "rarity": 1,
  "desc": "Reflexes doesn’t cost Mana but leeches {0} Life, which is also applied as additional Reflexes damage",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.30000001192092896,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.23999999463558197,
    "max": 0.23999999463558197
   },
   {
    "tier": 3,
    "min": 0.1599999964237213,
    "max": 0.1599999964237213
   }
  ]
 },
 "64": {
  "id": 64,
  "name": "Sharpener's",
  "asset": "ReflexesLifeStealAffixDefinition",
  "rarity": 1,
  "desc": "Reflexes Leech {0} of Life on Hit",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.009999999776482582,
    "max": 0.019999999552965164
   },
   {
    "tier": 2,
    "min": 0.019999999552965164,
    "max": 0.026000000536441803
   },
   {
    "tier": 3,
    "min": 0.026000000536441803,
    "max": 0.033799998462200165
   }
  ]
 },
 "65": {
  "id": 65,
  "name": "Sharpener's",
  "asset": "ReflexesBarrierOnHitAffixDefinition",
  "rarity": 2,
  "desc": "Reflexes hits generates a barrier for {0} seconds",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 3.0
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 3.8999998569488525
   }
  ]
 },
 "66": {
  "id": 66,
  "name": "Dasher's",
  "asset": "ShadowDash - Wheel of Death - Life Cost Affix",
  "rarity": 2,
  "desc": "Shadow Dash has no cooldown and no Mana cost, but drains {0} Life when activated",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.041999999433755875
   },
   {
    "tier": 2,
    "min": 0.041999999433755875,
    "max": 0.03799999877810478
   },
   {
    "tier": 3,
    "min": 0.03799999877810478,
    "max": 0.03200000151991844
   },
   {
    "tier": 4,
    "min": 0.03200000151991844,
    "max": 0.02500000037252903
   }
  ]
 },
 "67": {
  "id": 67,
  "name": "Dasher's",
  "asset": "Shadow Dash - Skull of the Beast - Hit Damage Bonus Affix",
  "rarity": 2,
  "desc": "Hitting enemies with Shadow Dash increases all damage by an additional 20% for {0} seconds, stacking up to 5 times.",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 4.5,
    "max": 5.25
   },
   {
    "tier": 2,
    "min": 5.5,
    "max": 6.25
   },
   {
    "tier": 3,
    "min": 6.5,
    "max": 7.25
   },
   {
    "tier": 4,
    "min": 7.25,
    "max": 8.0
   }
  ]
 },
 "68": {
  "id": 68,
  "name": "Dasher's",
  "asset": "Shadow Dash - Rare - ChanceToExposed Affix",
  "rarity": 1,
  "desc": "Shadow Dash has {0} chance to apply Exposed for {1}s",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   }
  ]
 },
 "69": {
  "id": 69,
  "name": "Dasher's",
  "asset": "Shadow Dash - Rare - Chance to Oiled Affix",
  "rarity": 1,
  "desc": "Shadow Dash has {0} chance to apply Oiled to enemies hit for {1}s.",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   },
   {
    "tier": 2,
    "min": 0.39000001549720764,
    "max": 0.45499998331069946
   },
   {
    "tier": 3,
    "min": 0.5,
    "max": 0.6000000238418579
   }
  ]
 },
 "71": {
  "id": 71,
  "name": "Dasher's",
  "asset": "ShadowDash - ExecuteLowLife - Unique Affix",
  "rarity": 2,
  "desc": "Shadow Dash execute targets with Life bellow {0}",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.25999999046325684,
    "max": 0.38999998569488525
   }
  ]
 },
 "72": {
  "id": 72,
  "name": "Dasher's",
  "asset": "ShadowDashCleanseAffixDefinition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 15.0,
    "max": 10.0
   },
   {
    "tier": 2,
    "min": 19.5,
    "max": 13.0
   }
  ]
 },
 "75": {
  "id": 75,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare - DamageBonusOnKill Affix",
  "rarity": 1,
  "desc": "Each kill by Reflexes increases damage by 20% for {0} seconds",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 3.9000000953674316
   },
   {
    "tier": 2,
    "min": 4.0,
    "max": 4.900000095367432
   },
   {
    "tier": 3,
    "min": 5.0,
    "max": 6.0
   }
  ]
 },
 "76": {
  "id": 76,
  "name": "Blood Bath's",
  "asset": "Reflexes - LifeLinkOnHit - Unique Affix",
  "rarity": 1,
  "desc": "All enemies hit by Reflexes get Lifelinked. When a Lifelinkedenemy dies, all Lifelinkedenemies receive {0} of its Maximum Life as damage",
  "nameKey": "ReflexesLifeLinkUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 5.0
   },
   {
    "tier": 2,
    "min": 3.8999998569488525,
    "max": 6.5
   },
   {
    "tier": 3,
    "min": 6.5,
    "max": 8.449999809265137
   }
  ]
 },
 "77": {
  "id": 77,
  "name": "Sharpener's",
  "asset": "Reflexes - Battered Sheath - Bounce Affix",
  "rarity": 2,
  "desc": "Spectral Knives knives bounce to nearby targets on hit. Max bounces: {0}.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 3.0
   },
   {
    "tier": 3,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 4,
    "min": 4.0,
    "max": 5.0
   }
  ]
 },
 "78": {
  "id": 78,
  "name": "Sharpener's",
  "asset": "Reflexes - Rare - KnifeRegenOnKillTarget Affix",
  "rarity": 1,
  "desc": "Reflexes kills generate another Knife",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "79": {
  "id": 79,
  "name": "Gunslinger's",
  "asset": "Split Shot - Blunderbuss - Charged Shot Affix",
  "rarity": 2,
  "desc": "Converts Split Shot into a single bullet that deals Physical damage equal to {0} of the original damage, multiplied by its current Projectile Amount. Pierces 2 additional enemies.",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.399999976158142,
    "max": 1.440000057220459
   },
   {
    "tier": 2,
    "min": 1.440000057220459,
    "max": 1.4800000190734863
   },
   {
    "tier": 3,
    "min": 1.5199999809265137,
    "max": 1.559999942779541
   },
   {
    "tier": 4,
    "min": 1.559999942779541,
    "max": 1.600000023841858
   }
  ]
 },
 "80": {
  "id": 80,
  "name": "Molten Relic",
  "asset": "Repeater - Molten Relic - Grenade On Hit Affix",
  "rarity": 2,
  "desc": "Converts all Repeater damage to Fire and adds a {0} chance on hit to launch a grenade, dealing {1} of Repeater's damage as a Fire explosion.",
  "nameKey": "MoltenRelicUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.3499999940395355,
    "max": 0.4000000059604645
   },
   {
    "tier": 2,
    "min": 0.45499998331069946,
    "max": 0.5199999809265137
   },
   {
    "tier": 3,
    "min": 0.5199999809265137,
    "max": 0.6759999990463257
   },
   {
    "tier": 4,
    "min": 0.6759999990463257,
    "max": 0.7200000286102295
   }
  ]
 },
 "81": {
  "id": 81,
  "name": "Banner of Faith",
  "asset": "Double Knives - Banner of Faith - Life Steal Affix",
  "rarity": 2,
  "desc": "Double Knives hits have {0} Life Leech",
  "nameKey": "BannerOfFaithUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.02500000037252903,
    "max": 0.029999999329447746
   },
   {
    "tier": 2,
    "min": 0.029999999329447746,
    "max": 0.03500000014901161
   },
   {
    "tier": 3,
    "min": 0.03500000014901161,
    "max": 0.03999999910593033
   },
   {
    "tier": 4,
    "min": 0.03999999910593033,
    "max": 0.04500000178813934
   }
  ]
 },
 "83": {
  "id": 83,
  "name": "Hastener's",
  "asset": "Shadow Dash - Rare - RecoverCooldown Affix",
  "rarity": 1,
  "desc": "Reduces the Cooldown of all skills by {0}s for each enemy hit by Shadow Dash",
  "nameKey": "ShadowDashRecoverCooldowAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.33000001311302185
   }
  ]
 },
 "84": {
  "id": 84,
  "name": "Speedster's",
  "asset": "Shadow Dash - Rare - MoveSpeedDamage Affix",
  "rarity": 1,
  "desc": "Converts {0} of your Movement Speed into Shadow Dash damage",
  "nameKey": "ShadowDashMoveSpeedDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.33000001311302185
   }
  ]
 },
 "85": {
  "id": 85,
  "name": "Blight",
  "asset": "AdditionalPlagueDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "AdditionalPlagueDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 70.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 100.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 130.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 160.0,
    "max": 190.0
   }
  ]
 },
 "86": {
  "id": 86,
  "name": "Slasher",
  "asset": "Double Knives - Bloody Thorn - Critical Bleeds Affix",
  "rarity": 2,
  "desc": "Double Knives adds {0} base chance to apply Bleed on Physical Critical Hits.",
  "nameKey": "DoubleKnivesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.23999999463558197
   },
   {
    "tier": 2,
    "min": 0.25999999046325684,
    "max": 0.30000001192092896
   },
   {
    "tier": 3,
    "min": 0.30000001192092896,
    "max": 0.33000001311302185
   },
   {
    "tier": 4,
    "min": 0.33000001311302185,
    "max": 0.36000001430511475
   }
  ]
 },
 "87": {
  "id": 87,
  "name": "Slow Time - Poem Never Recited - Applies Oiled Affix",
  "asset": "Slow Time - Poem Never Recited - Applies Oiled Affix",
  "rarity": 2,
  "desc": "Enemies affected by Slow Time or Judgement become Oiled (Fire damage instantly Ignites Oiled Enemies, dealing Ignite damage 2 times faster).",
  "nameKey": "SlowTimeGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.44999998807907104,
    "max": 0.4000000059604645
   },
   {
    "tier": 2,
    "min": 0.4000000059604645,
    "max": 0.3499999940395355
   },
   {
    "tier": 3,
    "min": 0.3499999940395355,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.25
   }
  ]
 },
 "88": {
  "id": 88,
  "name": "Penitent",
  "asset": "The Old Bell - The Sacrificed - Life Cost to Damage Affix",
  "rarity": 2,
  "desc": "The Old Bell's Mana cost is replaced by {1} of Maximum Life, and also applies {2} of Maximum Life as additional damage (max bonus is {0})",
  "nameKey": "TheOldBellGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 180.0,
    "max": 220.0
   },
   {
    "tier": 2,
    "min": 220.0,
    "max": 300.0
   },
   {
    "tier": 3,
    "min": 300.0,
    "max": 380.0
   },
   {
    "tier": 4,
    "min": 380.0,
    "max": 500.0
   }
  ]
 },
 "89": {
  "id": 89,
  "name": "Gunslinger's",
  "asset": "All Bullet Skills - Powder Bag - Physical Explode Ignited Affix",
  "rarity": 2,
  "desc": "Marksman Skills that deal Physical damage to Ignited enemies trigger a Fire explosion, dealing {0} of the triggering damage and consuming the Ignited status.",
  "nameKey": "SplitshotGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 2,
    "min": 1.5,
    "max": 1.5499999523162842
   },
   {
    "tier": 3,
    "min": 1.5499999523162842,
    "max": 1.590000033378601
   },
   {
    "tier": 4,
    "min": 1.590000033378601,
    "max": 1.6399999856948853
   }
  ]
 },
 "90": {
  "id": 90,
  "name": "Penitent",
  "asset": "The Old Bell - Unshakable Faith - Mana to Damage Affix",
  "rarity": 2,
  "desc": "The Old Bell's damage is increased by 3% of Current Mana (maximum bonus is {0})",
  "nameKey": "TheOldBellGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 180.0,
    "max": 220.0
   },
   {
    "tier": 2,
    "min": 220.0,
    "max": 280.0
   },
   {
    "tier": 3,
    "min": 280.0,
    "max": 340.0
   },
   {
    "tier": 4,
    "min": 340.0,
    "max": 400.0
   }
  ]
 },
 "91": {
  "id": 91,
  "name": "Death Notary",
  "asset": "Slow Time - Death Notary - Expose Enemies Affix",
  "rarity": 2,
  "desc": "Enemies affected by Slow Time become Exposed (take +30%[x] damage from all sources). Slow Time duration is reduced by {0}.",
  "nameKey": "DeathNotaryUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   },
   {
    "tier": 3,
    "min": 0.3499999940395355,
    "max": 0.4000000059604645
   },
   {
    "tier": 4,
    "min": 0.4000000059604645,
    "max": 0.44999998807907104
   }
  ]
 },
 "92": {
  "id": 92,
  "name": "Sharpener's",
  "asset": "Reflexes - Caatinga Hunter - Move Speed on Hit Affix",
  "rarity": 2,
  "desc": "Spectral Knives hits increase Movement Speed and Melee Attack Speed by 3% for {0} seconds, stacking up to 5 times.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 2,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 3,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 4,
    "min": 5.0,
    "max": 6.0
   }
  ]
 },
 "93": {
  "id": 93,
  "name": "Dasher's",
  "asset": "Shadow Dash - Skull of Wisdom - Hit Mana Bonus Affix",
  "rarity": 2,
  "desc": "Hitting enemies with Shadow Dash increases Maximum Mana by 6%[+] for {0} seconds, stacking up to 5 times.",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 5.0,
    "max": 6.0
   },
   {
    "tier": 2,
    "min": 6.0,
    "max": 7.5
   },
   {
    "tier": 3,
    "min": 7.5,
    "max": 9.0
   },
   {
    "tier": 4,
    "min": 9.0,
    "max": 11.0
   }
  ]
 },
 "94": {
  "id": 94,
  "name": "Martyr",
  "asset": "Closed Body - Martyr - Missing Life Bonus Conviction",
  "rarity": 2,
  "desc": "Closed Body grants {0} of your Missing Life as additional Conviction on Activation.",
  "nameKey": "ClosedBodyMartyrName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.690000057220459
   },
   {
    "tier": 3,
    "min": 1.690000057220459,
    "max": 1.899999976158142
   },
   {
    "tier": 4,
    "min": 1.899999976158142,
    "max": 2.0999999046325684
   }
  ]
 },
 "95": {
  "id": 95,
  "name": "Holy Water",
  "asset": "Potion - Conviction Regen",
  "rarity": 2,
  "desc": "Potions provide {0} of their value as Conviction instead of Life and increase Conviction Decay Resistance by 100% for {1} seconds.",
  "nameKey": "PotionConvictionRegenName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.7999999523162842,
    "max": 2.0999999046325684
   },
   {
    "tier": 2,
    "min": 2.0999999046325684,
    "max": 2.4000000953674316
   },
   {
    "tier": 3,
    "min": 2.4000000953674316,
    "max": 2.700000047683716
   },
   {
    "tier": 4,
    "min": 2.700000047683716,
    "max": 3.0
   }
  ]
 },
 "96": {
  "id": 96,
  "name": "Cooldown Recharge Potion",
  "asset": "Potion - Cooldown Recharge - Magic Affix",
  "rarity": 1,
  "desc": "Potions recharges the Cooldown of all Skills in {0}",
  "nameKey": "PotionCooldownRechargeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.06499999761581421,
    "max": 0.12999999523162842
   },
   {
    "tier": 3,
    "min": 0.08500000089406967,
    "max": 0.17000000178813934
   }
  ]
 },
 "97": {
  "id": 97,
  "name": "Mother of Perpetual Help",
  "asset": "Slow Time - Mother of Perpetual Help - Barrier Buff Affix",
  "rarity": 2,
  "desc": "While inside Slow Time's area of effect, gain {0} of your Maximum Conviction per second",
  "nameKey": "SlowTimePlayerBarrierBuffAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.04500000178813934,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   }
  ]
 },
 "98": {
  "id": 98,
  "name": "Sharpener's",
  "asset": "All Bullet Skills - Silver Bullets - Conviction Damage Bonus Affix",
  "rarity": 2,
  "desc": "Grants {1} of Max Conviction on kill. Additionally, all Marksman Skills drain {2} of current Conviction on use and deal the same amount as additional Lightning damage (maximum {0}).",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 150.0,
    "max": 180.0
   },
   {
    "tier": 2,
    "min": 180.0,
    "max": 220.0
   },
   {
    "tier": 3,
    "min": 220.0,
    "max": 260.0
   },
   {
    "tier": 4,
    "min": 260.0,
    "max": 300.0
   }
  ]
 },
 "99": {
  "id": 99,
  "name": "Tempest",
  "asset": "Double Knives - Tempest - Lightning and  Move Speed Damage Affix",
  "rarity": 2,
  "desc": "Double Knives' damage is increased by {0} of your Movement Speed and Converted to Lightning. Additionally, Critical Hits with Double Knives trigger an Electric Wave that deals {1} of Double Knives' damage to nearby enemies.",
  "nameKey": "TempestUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.1599999964237213
   },
   {
    "tier": 2,
    "min": 0.1599999964237213,
    "max": 0.23999999463558197
   },
   {
    "tier": 3,
    "min": 0.23999999463558197,
    "max": 0.3199999928474426
   },
   {
    "tier": 4,
    "min": 0.3199999928474426,
    "max": 0.4000000059604645
   }
  ]
 },
 "100": {
  "id": 100,
  "name": "Conviction",
  "asset": "ConvictionAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ConvictionAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.0,
    "max": 0.0
   },
   {
    "tier": 2,
    "min": 0.0,
    "max": 0.0
   }
  ]
 },
 "101": {
  "id": 101,
  "name": "Memories",
  "asset": "TrinketDropChanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "TrinketDropChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.14000000059604645
   },
   {
    "tier": 4,
    "min": 0.10999999940395355,
    "max": 0.1599999964237213
   }
  ]
 },
 "102": {
  "id": 102,
  "name": "Legacy",
  "asset": "RelicDropChanceAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "RelicDropChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.019999999552965164,
    "max": 0.05000000074505806
   },
   {
    "tier": 2,
    "min": 0.03500000014901161,
    "max": 0.06499999761581421
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.06499999761581421,
    "max": 0.0949999988079071
   }
  ]
 },
 "103": {
  "id": 103,
  "name": "Power",
  "asset": "AdditionalPhysicalDamageAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "AdditionalPhysicalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 70.0,
    "max": 100.0
   },
   {
    "tier": 2,
    "min": 100.0,
    "max": 130.0
   },
   {
    "tier": 3,
    "min": 130.0,
    "max": 160.0
   },
   {
    "tier": 4,
    "min": 160.0,
    "max": 190.0
   }
  ]
 },
 "104": {
  "id": 104,
  "name": "Souls",
  "asset": "SoulstoneGainAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "SoulStoneGainAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.019999999552965164,
    "max": 0.05000000074505806
   },
   {
    "tier": 2,
    "min": 0.029999999329447746,
    "max": 0.05999999865889549
   },
   {
    "tier": 3,
    "min": 0.03999999910593033,
    "max": 0.07000000029802322
   },
   {
    "tier": 4,
    "min": 0.05000000074505806,
    "max": 0.07999999821186066
   }
  ]
 },
 "105": {
  "id": 105,
  "name": "Wealth",
  "asset": "GoldGainAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "GoldGainAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.019999999552965164,
    "max": 0.05000000074505806
   },
   {
    "tier": 2,
    "min": 0.05000000074505806,
    "max": 0.06499999761581421
   },
   {
    "tier": 3,
    "min": 0.06499999761581421,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.0949999988079071
   }
  ]
 },
 "106": {
  "id": 106,
  "name": "Laceration",
  "asset": "ChanceToApplyBleedingAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ChanceToApplyBleedingAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.05000000074505806
   },
   {
    "tier": 2,
    "min": 0.05000000074505806,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.09000000357627869
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.10999999940395355
   }
  ]
 },
 "107": {
  "id": 107,
  "name": "Ignition",
  "asset": "ChanceToApplyIgnitedAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ChanceToApplyIgnitedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.07000000029802322
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.10999999940395355
   },
   {
    "tier": 4,
    "min": 0.10999999940395355,
    "max": 0.12999999523162842
   }
  ]
 },
 "108": {
  "id": 108,
  "name": "Precision",
  "asset": "CriticalChanceMultiplierAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> Critical Chance Multiplier",
  "nameKey": "CriticalChanceMultiplierAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0750000476837158,
    "max": 1.100000023841858
   },
   {
    "tier": 2,
    "min": 1.100000023841858,
    "max": 1.125
   },
   {
    "tier": 3,
    "min": 1.125,
    "max": 1.149999976158142
   },
   {
    "tier": 4,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   }
  ]
 },
 "109": {
  "id": 109,
  "name": "Lethality",
  "asset": "CriticalDamageMultiplierAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "CriticalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 4,
    "min": 0.20000000298023224,
    "max": 0.25
   }
  ]
 },
 "110": {
  "id": 110,
  "name": "Fire",
  "asset": "FireDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "FireDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.3199999928474426
   },
   {
    "tier": 4,
    "min": 0.3199999928474426,
    "max": 0.3799999952316284
   }
  ]
 },
 "111": {
  "id": 111,
  "name": "Lightning",
  "asset": "LightningDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "LightningDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.3199999928474426
   },
   {
    "tier": 4,
    "min": 0.3199999928474426,
    "max": 0.3799999952316284
   }
  ]
 },
 "112": {
  "id": 112,
  "name": "Strength",
  "asset": "PhysicalDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PhysicalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.3199999928474426
   },
   {
    "tier": 4,
    "min": 0.3199999928474426,
    "max": 0.3799999952316284
   }
  ]
 },
 "113": {
  "id": 113,
  "name": "Plague",
  "asset": "PlagueDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PlagueDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.3199999928474426
   },
   {
    "tier": 4,
    "min": 0.3199999928474426,
    "max": 0.3799999952316284
   }
  ]
 },
 "114": {
  "id": 114,
  "name": "Conviction",
  "asset": "ConvictionGainAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ConvictionGainAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.07999999821186066
   },
   {
    "tier": 2,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   }
  ]
 },
 "115": {
  "id": 115,
  "name": "Faith",
  "asset": "ManaRegenAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ManaRegenAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0800000429153442,
    "max": 1.1200000047683716
   },
   {
    "tier": 2,
    "min": 1.1200000047683716,
    "max": 1.159999966621399
   },
   {
    "tier": 3,
    "min": 1.159999966621399,
    "max": 1.2000000476837158
   },
   {
    "tier": 4,
    "min": 1.2000000476837158,
    "max": 1.2400000095367432
   }
  ]
 },
 "116": {
  "id": 116,
  "name": "Health",
  "asset": "Life Multiplier Affix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "LifeMultiplierAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.1950000524520874
   },
   {
    "tier": 3,
    "min": 1.1950000524520874,
    "max": 1.2400000095367432
   },
   {
    "tier": 4,
    "min": 1.2400000095367432,
    "max": 1.2799999713897705
   }
  ]
 },
 "117": {
  "id": 117,
  "name": "Spirit",
  "asset": "Mana Multiplier Affix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ManaMultiplierAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.090000033378601,
    "max": 1.1399999856948853
   },
   {
    "tier": 2,
    "min": 1.1399999856948853,
    "max": 1.1799999475479126
   },
   {
    "tier": 3,
    "min": 1.1799999475479126,
    "max": 1.2200000286102295
   },
   {
    "tier": 4,
    "min": 1.2200000286102295,
    "max": 1.2599999904632568
   }
  ]
 },
 "118": {
  "id": 118,
  "name": "Hellfire",
  "asset": "Repeater - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Repeater deals {0} damage but costs 50% more Mana",
  "nameKey": "RepeaterDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.600000023841858
   },
   {
    "tier": 4,
    "min": 1.600000023841858,
    "max": 1.850000023841858
   }
  ]
 },
 "119": {
  "id": 119,
  "name": "Savage",
  "asset": "Double Knives - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Double Knives deals {0} damage but costs 50% more Mana",
  "nameKey": "DoubleKnivesDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2860000133514404
   },
   {
    "tier": 3,
    "min": 1.2860000133514404,
    "max": 1.371000051498413
   },
   {
    "tier": 4,
    "min": 1.371000051498413,
    "max": 1.4500000476837158
   }
  ]
 },
 "120": {
  "id": 120,
  "name": "Colossal",
  "asset": "The Old Bell - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Old Bell deals {0} damage but costs 50% more Mana",
  "nameKey": "TheOldBellDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2899999618530273
   },
   {
    "tier": 3,
    "min": 1.2899999618530273,
    "max": 1.3700000047683716
   },
   {
    "tier": 4,
    "min": 1.3700000047683716,
    "max": 1.4199999570846558
   }
  ]
 },
 "121": {
  "id": 121,
  "name": "Frugal",
  "asset": "Repeater - Rare - Reduced ManaCost Affix",
  "rarity": 1,
  "desc": "Repeater's Mana cost reduced by {0}",
  "nameKey": "RepeaterReduceManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8500000238418579,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 0.8500000238418579
   },
   {
    "tier": 3,
    "min": 0.75,
    "max": 0.800000011920929
   },
   {
    "tier": 4,
    "min": 0.699999988079071,
    "max": 0.75
   }
  ]
 },
 "122": {
  "id": 122,
  "name": "Prudency",
  "asset": "Mana Cost MultiplierAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ManaCostMultiplierAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.9900000095367432,
    "max": 0.949999988079071
   },
   {
    "tier": 2,
    "min": 0.949999988079071,
    "max": 0.9300000071525574
   },
   {
    "tier": 3,
    "min": 0.9300000071525574,
    "max": 0.9100000262260437
   },
   {
    "tier": 4,
    "min": 0.9100000262260437,
    "max": 0.8899999856948853
   }
  ]
 },
 "123": {
  "id": 123,
  "name": "Spiritual",
  "asset": "Potion - Mana Regen",
  "rarity": 1,
  "desc": "Recovering Life with Potions will also recover {0} of the value as Mana",
  "nameKey": "PotionManaRegenAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 2,
    "min": 0.5199999809265137,
    "max": 0.6499999761581421
   },
   {
    "tier": 3,
    "min": 0.6759999990463257,
    "max": 0.8450000286102295
   },
   {
    "tier": 4,
    "min": 0.8450000286102295,
    "max": 1.0
   }
  ]
 },
 "124": {
  "id": 124,
  "name": "Siegebreaker",
  "asset": "All Bullet Skills - Rare - Close Damage Bonus Affix",
  "rarity": 1,
  "desc": "Marksman Skills deal +{0} damage to Close Enemies",
  "nameKey": "MarsksmanSkillsCloseDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.4500000476837158
   },
   {
    "tier": 4,
    "min": 1.4500000476837158,
    "max": 1.600000023841858
   }
  ]
 },
 "125": {
  "id": 125,
  "name": "Bloodthirsty",
  "asset": "All Melee Skills - Rare - Critical Damage Lifesteal Affix",
  "rarity": 1,
  "desc": "Critical Hits with Melee Skills will Leech {0} Life",
  "nameKey": "MeleeSkillsCriticalDamageLifestealAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.006500000134110451
   },
   {
    "tier": 2,
    "min": 0.006500000134110451,
    "max": 0.00800000037997961
   },
   {
    "tier": 3,
    "min": 0.00800000037997961,
    "max": 0.009499999694526196
   },
   {
    "tier": 4,
    "min": 0.009499999694526196,
    "max": 0.010999999940395355
   }
  ]
 },
 "126": {
  "id": 126,
  "name": "Arcanist's",
  "asset": "Closed Body - Rare - Regain Mana On Use Affix",
  "rarity": 1,
  "desc": "Closed Body recovers {0} Mana on use",
  "nameKey": "ClosedBodyRegainManaAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 250.0,
    "max": 300.0
   },
   {
    "tier": 2,
    "min": 350.0,
    "max": 600.0
   },
   {
    "tier": 3,
    "min": 650.0,
    "max": 900.0
   },
   {
    "tier": 4,
    "min": 950.0,
    "max": 1200.0
   }
  ]
 },
 "127": {
  "id": 127,
  "name": "Voidstrider",
  "asset": "Shadow Dash - Rare - Instant Cooldown Chance Affix",
  "rarity": 1,
  "desc": "Shadow Dash has {0} chance to instantly recover Cooldown on use",
  "nameKey": "ShadowDashInstantCooldownChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07500000298023224,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.09750000387430191,
    "max": 0.12999999523162842
   },
   {
    "tier": 3,
    "min": 0.125,
    "max": 0.17000000178813934
   },
   {
    "tier": 4,
    "min": 0.17000000178813934,
    "max": 0.20000000298023224
   }
  ]
 },
 "128": {
  "id": 128,
  "name": "Emberborne",
  "asset": "Ignited Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "IgnitedIntensityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.600000023841858
   },
   {
    "tier": 4,
    "min": 1.600000023841858,
    "max": 1.7000000476837158
   }
  ]
 },
 "129": {
  "id": 129,
  "name": "Plagueborn",
  "asset": "Blighted Intensity Affix",
  "rarity": 1,
  "desc": "<style=\"TooltipValue\">{1}</style> {0} Status Intensity",
  "nameKey": "BlightedIntensityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.5
   }
  ]
 },
 "130": {
  "id": 130,
  "name": "Bloodborne",
  "asset": "Bleed Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "BleedIntensityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3200000524520874
   },
   {
    "tier": 4,
    "min": 1.3200000524520874,
    "max": 1.3799999952316284
   }
  ]
 },
 "131": {
  "id": 131,
  "name": "Stormborn",
  "asset": "Stat - Rare - Shocked Intensity Affix",
  "rarity": 1,
  "desc": "<style=\"TooltipValue\">{1}</style> {0} Status Intensity",
  "nameKey": "ShockedIntensityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 3,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.2999999523162842
   }
  ]
 },
 "132": {
  "id": 132,
  "name": "Slasher",
  "asset": "Double Knives - Scouts Medal - No Move Speed Penalty Affix",
  "rarity": 2,
  "desc": "Double Knives doesn't slow you down",
  "nameKey": "DoubleKnivesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "133": {
  "id": 133,
  "name": "Crown of Thorns",
  "asset": "Holy Rosary - Crown of Thorns - Physical Damage Affix",
  "rarity": 2,
  "desc": "Convert Holy Rosary's damage to Physical, {0} Chance to Bleed.",
  "nameKey": "CrownOfThornsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 3,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 4,
    "min": 0.4000000059604645,
    "max": 0.5
   }
  ]
 },
 "134": {
  "id": 134,
  "name": "Colonel's Insignia",
  "asset": "Bombardment - Colonels Insignia - Follow Caster Affix",
  "rarity": 2,
  "desc": "Bombardment now follows the player, gains {0} increased damage rate.",
  "nameKey": "ColonelsInsigniaUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3380000591278076
   },
   {
    "tier": 4,
    "min": 1.3380000591278076,
    "max": 1.3600000143051147
   }
  ]
 },
 "135": {
  "id": 135,
  "name": "Toll of the Dead",
  "asset": "The Old Bell - Toll of the Dead - Summon Companion Affix",
  "rarity": 2,
  "desc": "The Old Bell spawns {1} Spirits of the Canudos Catholic Guard for {0}s (max 4).",
  "nameKey": "TollOfTheDeadUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 2,
    "min": 5.0,
    "max": 6.0
   },
   {
    "tier": 3,
    "min": 6.0,
    "max": 7.0
   },
   {
    "tier": 4,
    "min": 7.0,
    "max": 8.0
   }
  ]
 },
 "136": {
  "id": 136,
  "name": "Call of the Guard",
  "asset": "Summon The Guard - Call of the Guard - Double Companions on Activation",
  "rarity": 2,
  "desc": "Summon the Guard activation buff replaced by \"Double the amount of guards for {0}s.\"",
  "nameKey": "CallOfTheGuardUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 4.0,
    "max": 6.0
   },
   {
    "tier": 2,
    "min": 6.0,
    "max": 8.0
   },
   {
    "tier": 3,
    "min": 8.0,
    "max": 10.0
   },
   {
    "tier": 4,
    "min": 10.0,
    "max": 11.0
   }
  ]
 },
 "137": {
  "id": 137,
  "name": "Northerner Belt",
  "asset": "Lasso - Northerner Belt - Cast on Crit Affix",
  "rarity": 2,
  "desc": "Cast Lasso on Critical Damage ({0}s Cooldown.)",
  "nameKey": "NorthernerBeltUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 10.0,
    "max": 8.0
   },
   {
    "tier": 2,
    "min": 8.0,
    "max": 7.0
   },
   {
    "tier": 3,
    "min": 7.0,
    "max": 6.0
   },
   {
    "tier": 4,
    "min": 6.0,
    "max": 5.0
   }
  ]
 },
 "138": {
  "id": 138,
  "name": "Mark of the Vulture",
  "asset": "Veil of Quills - Mark of the Vulture - Stack and Explode Affix",
  "rarity": 2,
  "desc": "Veil of Quills hits inflict a stack of Vulture's Mark. When enemies reach {1} stacks of Vulture's Mark they explode, dealing {0} Plague damage in an area.",
  "nameKey": "MarkOfTheVultureUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.4000000953674316,
    "max": 2.5999999046325684
   },
   {
    "tier": 2,
    "min": 2.5999999046325684,
    "max": 3.200000047683716
   },
   {
    "tier": 3,
    "min": 3.200000047683716,
    "max": 4.0
   },
   {
    "tier": 4,
    "min": 4.0,
    "max": 4.800000190734863
   }
  ]
 },
 "139": {
  "id": 139,
  "name": "Bloodied Doll",
  "asset": "All Spell Skills - Bloodied Doll - Additional Damage Per Summon Affix",
  "rarity": 2,
  "desc": "Spells gain {0} damage per active summon.",
  "nameKey": "BloodiedDollUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.06499999761581421,
    "max": 0.07000000029802322
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.07500000298023224
   },
   {
    "tier": 3,
    "min": 0.07500000298023224,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.08500000089406967
   }
  ]
 },
 "140": {
  "id": 140,
  "name": "Book of Sin",
  "asset": "Judgement - Book of Sin - Cast on Kill Debuffed Target Affix",
  "rarity": 2,
  "desc": "Cast Judgement automatically on the position of enemies when they die ({0}s Cooldown).",
  "nameKey": "BookOfSinUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 0.800000011920929
   },
   {
    "tier": 3,
    "min": 0.800000011920929,
    "max": 0.6000000238418579
   },
   {
    "tier": 4,
    "min": 0.6000000238418579,
    "max": 0.5
   }
  ]
 },
 "141": {
  "id": 141,
  "name": "Written Promise",
  "asset": "All Spell Skills - Written Promise - Additional Damage Per Conviction Affix",
  "rarity": 2,
  "desc": "Spells gain 6% of your conviction as damage (max bonus is {0})",
  "nameKey": "WrittenPromiseUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 150.0,
    "max": 180.0
   },
   {
    "tier": 2,
    "min": 180.0,
    "max": 220.0
   },
   {
    "tier": 3,
    "min": 220.0,
    "max": 260.0
   },
   {
    "tier": 4,
    "min": 260.0,
    "max": 300.0
   }
  ]
 },
 "142": {
  "id": 142,
  "name": "Mandacaru",
  "asset": "Reflexes - Mandacaru - Damage Against Bleeding Affix",
  "rarity": 2,
  "desc": "Spectral Knives deal {0} damage against Bleeding enemies.",
  "nameKey": "MandacaruUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.5199999809265137
   },
   {
    "tier": 3,
    "min": 1.5199999809265137,
    "max": 1.6699999570846558
   },
   {
    "tier": 4,
    "min": 1.6699999570846558,
    "max": 1.899999976158142
   }
  ]
 },
 "143": {
  "id": 143,
  "name": "Bead Necklace",
  "asset": "Holy Rosary - Bead Necklace - Cast on Move Distance Affix",
  "rarity": 2,
  "desc": "Holy Rosary fires automatically for every {0} meters you move.",
  "nameKey": "BeadNecklaceUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 32.0,
    "max": 28.0
   },
   {
    "tier": 2,
    "min": 28.0,
    "max": 24.0
   },
   {
    "tier": 3,
    "min": 24.0,
    "max": 20.0
   },
   {
    "tier": 4,
    "min": 20.0,
    "max": 16.0
   }
  ]
 },
 "144": {
  "id": 144,
  "name": "Golden Chaplet",
  "asset": "Holy Rosary - Golden Chaplet - Orbit Around Target Affix",
  "rarity": 2,
  "desc": "Holy Rosary orbits the player at constant distance dealing {0} damage.",
  "nameKey": "GoldenChapletUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.3899999856948853
   },
   {
    "tier": 3,
    "min": 1.3899999856948853,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.600000023841858
   }
  ]
 },
 "145": {
  "id": 145,
  "name": "Worker's Tools",
  "asset": "Holy Rosary - Workers Tools - Use Summon as Target Affix",
  "rarity": 2,
  "desc": "Holy Rosary is cast from active Summons instead. New Base Damage is {0}, Holy Rosary projectiles max Pierce is now 1.",
  "nameKey": "WorkersToolsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 2,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   }
  ]
 },
 "146": {
  "id": 146,
  "name": "Feathered Dagger",
  "asset": "Veil of Quills - Feathered Dagger - Pierce Affix",
  "rarity": 2,
  "desc": "Veil of Quills pierces 3 additional enemies. Deals {0} reduced damage per enemy pierced.",
  "nameKey": "FeatheredDaggerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.6000000238418579,
    "max": 0.6499999761581421
   },
   {
    "tier": 2,
    "min": 0.6499999761581421,
    "max": 0.699999988079071
   },
   {
    "tier": 3,
    "min": 0.699999988079071,
    "max": 0.75
   },
   {
    "tier": 4,
    "min": 0.75,
    "max": 0.75
   }
  ]
 },
 "147": {
  "id": 147,
  "name": "Barbed Wire",
  "asset": "Lasso - Barbed Wire - Guaranteed Bleed Affix",
  "rarity": 2,
  "desc": "Lasso always applies Bleed. Global Bleed Duration increased by {0}.",
  "nameKey": "BarbedWireUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.3899999856948853
   },
   {
    "tier": 3,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.600000023841858
   }
  ]
 },
 "148": {
  "id": 148,
  "name": "Looking Glass",
  "asset": "All Spell Skills - Looking Glass - Mana Regen on Kill Affix",
  "rarity": 2,
  "desc": "Kills with Spells grants {0} Mana regen for {1}s.",
  "nameKey": "LookingGlassUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3380000591278076
   },
   {
    "tier": 4,
    "min": 1.3380000591278076,
    "max": 1.3700000047683716
   }
  ]
 },
 "149": {
  "id": 149,
  "name": "Stolen Weapons",
  "asset": "Summon The Guard - Stolen Weapons - Alternative Attack using Splitshot",
  "rarity": 2,
  "desc": "Summon the Guard attacks are replaced by Split Shot. Their damage is reduced to {0}, multiplied by Split Shot damage. Delay between attacks is doubled.",
  "nameKey": "StolenWeaponsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.12999999523162842
   },
   {
    "tier": 4,
    "min": 0.14000000059604645,
    "max": 0.15000000596046448
   }
  ]
 },
 "150": {
  "id": 150,
  "name": "Memorial Candle",
  "asset": "Judgement - Memorial Candle - Persistent AoE Affix",
  "rarity": 2,
  "desc": "Judgement becomes a persistent area that lasts for {0}s.",
  "nameKey": "MemorialCandleUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 2,
    "min": 5.5,
    "max": 6.5
   },
   {
    "tier": 3,
    "min": 7.0,
    "max": 8.5
   },
   {
    "tier": 4,
    "min": 8.5,
    "max": 9.5
   }
  ]
 },
 "151": {
  "id": 151,
  "name": "Bundle of Rope",
  "asset": "Lasso - Bundle of Rope - Lifelink on Hit Affix",
  "rarity": 2,
  "desc": "Lasso applies {0} Lifelink on enemies for {1}s.",
  "nameKey": "BundleOfRopeUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.11999999731779099,
    "max": 0.15000000596046448
   },
   {
    "tier": 2,
    "min": 0.15000000596046448,
    "max": 0.19500000774860382
   },
   {
    "tier": 3,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.2800000011920929
   }
  ]
 },
 "152": {
  "id": 152,
  "name": "Ashes of Mourning",
  "asset": "Bombardment - Ashes of Mourning - Plague Damage and Cooldown on Hit Affix",
  "rarity": 2,
  "desc": "Bombardment deals Plague damage, Hits recover {0} of cooldowns for all other Skills.",
  "nameKey": "AshesOfMourningUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.054999999701976776
   },
   {
    "tier": 2,
    "min": 0.054999999701976776,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.08500000089406967
   },
   {
    "tier": 4,
    "min": 0.08500000089406967,
    "max": 0.10000000149011612
   }
  ]
 },
 "153": {
  "id": 153,
  "name": "Spiked Chains",
  "asset": "All Skills - Spiked Chains - Bleeding Enemies Less Damage Affix",
  "rarity": 2,
  "desc": "Bleeding enemies deal {0} reduced damage on you.",
  "nameKey": "SpikedChainsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.949999988079071,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.8999999761581421,
    "max": 0.8799999952316284
   },
   {
    "tier": 3,
    "min": 0.8799999952316284,
    "max": 0.8600000143051147
   },
   {
    "tier": 4,
    "min": 0.8600000143051147,
    "max": 0.8500000238418579
   }
  ]
 },
 "154": {
  "id": 154,
  "name": "Death Worship",
  "asset": "ShadowDash - Death Worship - Add Melee Tag Affix",
  "rarity": 2,
  "desc": "Shadow Dash gains the Melee Skill Tag and deals {0} Damage.",
  "nameKey": "DeathWorshipUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.7999999523162842,
    "max": 2.049999952316284
   },
   {
    "tier": 2,
    "min": 2.049999952316284,
    "max": 2.299999952316284
   },
   {
    "tier": 3,
    "min": 2.299999952316284,
    "max": 2.549999952316284
   },
   {
    "tier": 4,
    "min": 2.549999952316284,
    "max": 2.799999952316284
   }
  ]
 },
 "155": {
  "id": 155,
  "name": "Small Coffee",
  "asset": "Matadeira - Cafezinho - Extra Charges Affix Definition",
  "rarity": 2,
  "desc": "Matadeira gains {1} extra charges, deal {0} damage.",
  "nameKey": "CafezinhoUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2799999713897705,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.5199999809265137
   },
   {
    "tier": 3,
    "min": 1.5199999809265137,
    "max": 1.6699999570846558
   },
   {
    "tier": 4,
    "min": 1.6699999570846558,
    "max": 1.7999999523162842
   }
  ]
 },
 "156": {
  "id": 156,
  "name": "Round Shot",
  "asset": "Matadeira - Cannonball - Physical Single Instance Area Definition",
  "rarity": 2,
  "desc": "Converts Matadeira to Physical damage with {0} increased damage and no damage over time effects.",
  "nameKey": "CannonballUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 2,
    "min": 1.5,
    "max": 1.649999976158142
   },
   {
    "tier": 3,
    "min": 1.649999976158142,
    "max": 1.7999999523162842
   },
   {
    "tier": 4,
    "min": 1.7999999523162842,
    "max": 1.9500000476837158
   }
  ]
 },
 "157": {
  "id": 157,
  "name": "Ancestral Memory",
  "asset": "Feitors Lash - Ancestral Memory - Recast with Summon Affix Definition",
  "rarity": 2,
  "desc": "Converts Feitor's Lash to Physical. When you cast it, a spirit briefly appears and cast it a second time dealing {0} of the original damage. Counts as a Summon and scales with Summon damage.",
  "nameKey": "AncestralMemoryUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.550000011920929,
    "max": 0.6499999761581421
   },
   {
    "tier": 2,
    "min": 0.6499999761581421,
    "max": 0.8450000286102295
   },
   {
    "tier": 3,
    "min": 0.8500000238418579,
    "max": 1.100000023841858
   },
   {
    "tier": 4,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   }
  ]
 },
 "158": {
  "id": 158,
  "name": "Settle the Score",
  "asset": "Feitors Lash - Settle the Score - Third Strike Bonus Affix Definition",
  "rarity": 2,
  "desc": "Every 3rd use of Feitor's Lash deals {0} Damage with {1} Increased Area.",
  "nameKey": "SettleTheScoreUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.899999976158142,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0999999046325684,
    "max": 2.299999952316284
   },
   {
    "tier": 3,
    "min": 2.4000000953674316,
    "max": 2.700000047683716
   },
   {
    "tier": 4,
    "min": 2.700000047683716,
    "max": 3.0
   }
  ]
 },
 "159": {
  "id": 159,
  "name": "Burning Shackles",
  "asset": "Feitors Lash - Burning Shackles - Explode Ignite Affix Definition",
  "rarity": 2,
  "desc": "Feitor's Lash consume Ignite on enemies and deals {0} of all pending Ignite damage as a Fire hit.",
  "nameKey": "BurningShacklesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.04500000178813934
   },
   {
    "tier": 2,
    "min": 0.04500000178813934,
    "max": 0.05000000074505806
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.054999999701976776
   },
   {
    "tier": 4,
    "min": 0.054999999701976776,
    "max": 0.05999999865889549
   }
  ]
 },
 "160": {
  "id": 160,
  "name": "Righteous Blade",
  "asset": "Prayer of Health - Righteous Blade - Fire Damage Aura Affix",
  "rarity": 2,
  "desc": "Activating Prayer of Health adds an aura that deals {0} Fire Damage per second, lasting for {1} seconds, but consuming {2} Life per second, and cannot deal Critical Hits. This life drain can kill you.",
  "nameKey": "RighteousBladeUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1200000047683716,
    "max": 1.2599999904632568
   },
   {
    "tier": 2,
    "min": 1.2599999904632568,
    "max": 1.75
   },
   {
    "tier": 3,
    "min": 1.75,
    "max": 2.2750000953674316
   },
   {
    "tier": 4,
    "min": 2.2750000953674316,
    "max": 2.6600000858306885
   }
  ]
 },
 "161": {
  "id": 161,
  "name": "Savior's Shield",
  "asset": "Prayer of Health - Saviours Shield - Reduced Damage From Ignited Affix",
  "rarity": 2,
  "desc": "Ignited enemies deal {0} Damage against you while you are affected by Prayer of Health.",
  "nameKey": "SavioursShieldUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8999999761581421,
    "max": 0.8799999952316284
   },
   {
    "tier": 2,
    "min": 0.8799999952316284,
    "max": 0.8700000047683716
   },
   {
    "tier": 3,
    "min": 0.8700000047683716,
    "max": 0.8600000143051147
   },
   {
    "tier": 4,
    "min": 0.8600000143051147,
    "max": 0.8500000238418579
   }
  ]
 },
 "162": {
  "id": 162,
  "name": "Heads or Tails",
  "asset": "Prayer of Health - Heads or Tails - Second Wind Chance Affix",
  "rarity": 2,
  "desc": "When under the effect of Prayer of Health, you have {0} chance to trigger Second Wind when you would die (this occurs independently from Second Wind's regular cooldown.)",
  "nameKey": "HeadsOrTailsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.15000000596046448
   },
   {
    "tier": 2,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 3,
    "min": 0.20000000298023224,
    "max": 0.25999999046325684
   },
   {
    "tier": 4,
    "min": 0.25999999046325684,
    "max": 0.3199999928474426
   }
  ]
 },
 "163": {
  "id": 163,
  "name": "Energy Box",
  "asset": "Passage - Energy Box - Plague Area On Finish Affix",
  "rarity": 2,
  "desc": "Passage leaves a Plague damage area when it ends, and all Passage damage is increased by {0}.",
  "nameKey": "EnergyBoxUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.799999952316284,
    "max": 3.0999999046325684
   },
   {
    "tier": 2,
    "min": 3.0999999046325684,
    "max": 3.4000000953674316
   },
   {
    "tier": 3,
    "min": 3.4000000953674316,
    "max": 3.700000047683716
   },
   {
    "tier": 4,
    "min": 3.700000047683716,
    "max": 4.0
   }
  ]
 },
 "164": {
  "id": 164,
  "name": "Ticket",
  "asset": "Passage - Ticket - Teleport All Summons Affix",
  "rarity": 2,
  "desc": "Passage takes your summons along with you.",
  "nameKey": "TicketUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "165": {
  "id": 165,
  "name": "Peace and Quiet",
  "asset": "Passage - Peace and Quiet - Conviction for Near Enemies Affix",
  "rarity": 2,
  "desc": "Casting Passage gives you {0} of your Max Conviction if there's an enemy Near you",
  "nameKey": "PeaceAndQuietUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07500000298023224,
    "max": 0.07999999821186066
   },
   {
    "tier": 2,
    "min": 0.07999999821186066,
    "max": 0.08500000089406967
   },
   {
    "tier": 3,
    "min": 0.08500000089406967,
    "max": 0.09000000357627869
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.0949999988079071
   }
  ]
 },
 "166": {
  "id": 166,
  "name": "Future Weapon",
  "asset": "Summon Marksmen - Future Weapon - Bounce Shot Affix",
  "rarity": 2,
  "desc": "Phantom Marksmen shots bounce {0} times.",
  "nameKey": "FutureWeaponUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 3.0
   },
   {
    "tier": 2,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 3,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 4,
    "min": 5.0,
    "max": 6.0
   }
  ]
 },
 "167": {
  "id": 167,
  "name": "Garrison Supplies",
  "asset": "Prayer of Vengeance - Garrison Supplies - Marksman Projectile Amount Affix",
  "rarity": 2,
  "desc": "During Prayer of Vengeance active effect, Marksman skills gain {1} Projectile Amount but deal {0} Damage.",
  "nameKey": "GarrisonSuppliesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.6499999761581421,
    "max": 0.6800000071525574
   },
   {
    "tier": 2,
    "min": 0.7099999785423279,
    "max": 0.7400000095367432
   },
   {
    "tier": 3,
    "min": 0.7699999809265137,
    "max": 0.800000011920929
   },
   {
    "tier": 4,
    "min": 0.800000011920929,
    "max": 0.8199999928474426
   }
  ]
 },
 "168": {
  "id": 168,
  "name": "Summoning of Earth",
  "asset": "Summon Marksmen - Summoning of Earth - Phys Res Shred Affix",
  "rarity": 2,
  "desc": "Phantom Marksmen hits reduce enemies Physical Resistance by {0} for {1}s.",
  "nameKey": "SummoningOfEarthUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.14000000059604645,
    "max": 0.18000000715255737
   },
   {
    "tier": 2,
    "min": 0.18000000715255737,
    "max": 0.23999999463558197
   },
   {
    "tier": 3,
    "min": 0.23999999463558197,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3400000035762787
   }
  ]
 },
 "169": {
  "id": 169,
  "name": "Summoning of Air",
  "asset": "Summon Marksmen - Summoning of Air - Light Res Shred Affix",
  "rarity": 2,
  "desc": "Phantom Marksmen hits reduce enemies Lightning Resistance by {0} for {1}s.",
  "nameKey": "SummoningOfAirUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.14000000059604645,
    "max": 0.18000000715255737
   },
   {
    "tier": 2,
    "min": 0.18000000715255737,
    "max": 0.23999999463558197
   },
   {
    "tier": 3,
    "min": 0.23999999463558197,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3400000035762787
   }
  ]
 },
 "170": {
  "id": 170,
  "name": "Final Reckoning",
  "asset": "Prayer of Vengeance - Final Reckoning - Explosion on Second Wind Affix",
  "rarity": 2,
  "desc": "When under the effect of Prayer of Vengeance, triggering Second Wind will deal {0} Plague damage to all enemies around you, multiplied by your Max Life.",
  "nameKey": "FinalReckoningUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.5,
    "max": 0.699999988079071
   },
   {
    "tier": 2,
    "min": 0.699999988079071,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.5
   }
  ]
 },
 "171": {
  "id": 171,
  "name": "Blood Money",
  "asset": "Summon Brute - Blood Money - Instant Respawn Life Cost Affix",
  "rarity": 2,
  "desc": "Brute will instantly revive by consuming up to {0} of your Life when it dies. (Cooldown {1}s.)",
  "nameKey": "BloodMoneyUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.4000000059604645,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.23999999463558197
   },
   {
    "tier": 3,
    "min": 0.23999999463558197,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.11999999731779099
   }
  ]
 },
 "172": {
  "id": 172,
  "name": "Breath Mask",
  "asset": "Summon Brute - Breath Mask - Conviction on Death Affix",
  "rarity": 2,
  "desc": "When Brute dies you gain {0} Conviction.",
  "nameKey": "BreathMaskUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.3499999940395355,
    "max": 0.41999998688697815
   },
   {
    "tier": 2,
    "min": 0.41999998688697815,
    "max": 0.5460000038146973
   },
   {
    "tier": 3,
    "min": 0.5460000038146973,
    "max": 0.7099999785423279
   },
   {
    "tier": 4,
    "min": 0.7099999785423279,
    "max": 0.8999999761581421
   }
  ]
 },
 "173": {
  "id": 173,
  "name": "Disorientation",
  "asset": "Summon Brute - Disorientation - Explode on Death Affix",
  "rarity": 2,
  "desc": "Brute always dies at the end of Taunt effect.\nWhenever the Brute dies, it explodes dealing {0} of its Max. Life as Plague damage with high Wither Build Up.",
  "nameKey": "DisorientationUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 4.0,
    "max": 4.699999809265137
   },
   {
    "tier": 2,
    "min": 4.699999809265137,
    "max": 5.5
   },
   {
    "tier": 3,
    "min": 5.5,
    "max": 6.199999809265137
   },
   {
    "tier": 4,
    "min": 6.199999809265137,
    "max": 8.0
   }
  ]
 },
 "174": {
  "id": 174,
  "name": "Bundle of Syringes",
  "asset": "All Skills - Bundle of Syringes - Buff on Lifesteal Affix",
  "rarity": 2,
  "desc": "Whenever you Life Leech, gain a stack of Bloodshot. Each stack grants {0} Melee Skill damage for {1}s. stacking up to {2} times.",
  "nameKey": "BundleOfSyringesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0499999523162842,
    "max": 1.0750000476837158
   },
   {
    "tier": 2,
    "min": 1.0750000476837158,
    "max": 1.100000023841858
   },
   {
    "tier": 3,
    "min": 1.100000023841858,
    "max": 1.125
   },
   {
    "tier": 4,
    "min": 1.125,
    "max": 1.149999976158142
   }
  ]
 },
 "175": {
  "id": 175,
  "name": "Voice of War",
  "asset": "Summon Brute - Voice of War - Summon Damage Buff Affix",
  "rarity": 2,
  "desc": "Brute Taunt grants {0} Summon Damage while active.",
  "nameKey": "VoiceOfWarUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.350000023841858
   },
   {
    "tier": 4,
    "min": 1.350000023841858,
    "max": 1.399999976158142
   }
  ]
 },
 "176": {
  "id": 176,
  "name": "Cursed",
  "asset": "All Skills - Rare - Increase Damage vs Blighted and Withered Affix",
  "rarity": 1,
  "desc": "Deal {0} damage against Blighted enemies.\nDouble the bonus against Withered enemies.",
  "nameKey": "DamageBonusAgainstBlightedWitheredAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 3,
    "min": 1.25,
    "max": 1.2999999523162842
   },
   {
    "tier": 4,
    "min": 1.2999999523162842,
    "max": 1.350000023841858
   }
  ]
 },
 "177": {
  "id": 177,
  "name": "Bashing",
  "asset": "All Melee Skills - Rare - Stunned Enemies Damage Affix",
  "rarity": 1,
  "desc": "Melee Skills deal {0} damage vs Stunned enemies",
  "nameKey": "MeleeDamageAgainstStunnedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.7000000476837158,
    "max": 1.899999976158142
   },
   {
    "tier": 2,
    "min": 1.899999976158142,
    "max": 2.0999999046325684
   },
   {
    "tier": 3,
    "min": 2.0999999046325684,
    "max": 2.299999952316284
   },
   {
    "tier": 4,
    "min": 2.299999952316284,
    "max": 2.5
   }
  ]
 },
 "178": {
  "id": 178,
  "name": "Resilient",
  "asset": "All Spell Skills - Rare - Conviction Decay Resistance On Hit Affix",
  "rarity": 1,
  "desc": "Spell hits grant a stack of Resilience.\nEach stack grants {0} Conviction Decay Resistance for {1}s.\n(Maximum {2} Stacks)",
  "nameKey": "ConvictionResilienceOnSpellHitAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.003000000026077032,
    "max": 0.004999999888241291
   },
   {
    "tier": 2,
    "min": 0.006000000052154064,
    "max": 0.00800000037997961
   },
   {
    "tier": 3,
    "min": 0.00800000037997961,
    "max": 0.009999999776482582
   },
   {
    "tier": 4,
    "min": 0.009999999776482582,
    "max": 0.010200000368058681
   }
  ]
 },
 "179": {
  "id": 179,
  "name": "Stalwart",
  "asset": "All Skills - Rare - Less Damage Close Enemies Affix",
  "rarity": 1,
  "desc": "Take {0} damage from Close Enemies",
  "nameKey": "LessDamageFromCloseEnemiesAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.9700000286102295,
    "max": 0.9599999785423279
   },
   {
    "tier": 2,
    "min": 0.9599999785423279,
    "max": 0.949999988079071
   },
   {
    "tier": 3,
    "min": 0.949999988079071,
    "max": 0.9399999976158142
   },
   {
    "tier": 4,
    "min": 0.9399999976158142,
    "max": 0.9300000071525574
   }
  ]
 },
 "180": {
  "id": 180,
  "name": "Elemental",
  "asset": "Potion - Rare - Elemental Resistance on Use Affix",
  "rarity": 1,
  "desc": "Potion gives {0} Elemental Resistance for {1}s",
  "nameKey": "PotionElementalResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07999999821186066,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.14000000059604645
   },
   {
    "tier": 4,
    "min": 0.14000000059604645,
    "max": 0.1599999964237213
   }
  ]
 },
 "181": {
  "id": 181,
  "name": "Hardened",
  "asset": "Potion - Rare - Physical Resistance on Use Affix",
  "rarity": 1,
  "desc": "Potion gives {0} Physical Resistance for {1}s",
  "nameKey": "PotionPhysicalResistanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 3,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   }
  ]
 },
 "182": {
  "id": 182,
  "name": "Rebounding",
  "asset": "Reflexes - Rare - Cast on Evade Affix",
  "rarity": 1,
  "desc": "Evading a hit throws a Spectral Knives projectile at your attacker.",
  "nameKey": "CastReflexesOnEvadeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "183": {
  "id": 183,
  "name": "Emberborne",
  "asset": "Stat - Rare - Ignite Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "IgnitedIntensityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.5
   }
  ]
 },
 "184": {
  "id": 184,
  "name": "Enduring",
  "asset": "Stat - Rare - Endurance and Mana Cost Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "EnduranceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.14000000059604645,
    "max": 0.1599999964237213
   },
   {
    "tier": 2,
    "min": 0.1599999964237213,
    "max": 0.18000000715255737
   },
   {
    "tier": 3,
    "min": 0.18000000715255737,
    "max": 0.20000000298023224
   },
   {
    "tier": 4,
    "min": 0.20000000298023224,
    "max": 0.2199999988079071
   }
  ]
 },
 "185": {
  "id": 185,
  "name": "Withering",
  "asset": "Stat - Rare - Wither Buildup Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "WitherBuildupAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.25,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.350000023841858,
    "max": 1.5499999523162842
   },
   {
    "tier": 4,
    "min": 1.5499999523162842,
    "max": 1.7000000476837158
   }
  ]
 },
 "186": {
  "id": 186,
  "name": "Stunning",
  "asset": "Stat - Rare - Stun Buildup Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "StunBuildupAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.25,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.350000023841858,
    "max": 1.5499999523162842
   },
   {
    "tier": 4,
    "min": 1.5499999523162842,
    "max": 1.7000000476837158
   }
  ]
 },
 "187": {
  "id": 187,
  "name": "Bleeding",
  "asset": "Stat - Rare - Bleed Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "BleedChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.399999976158142,
    "max": 1.5199999809265137
   },
   {
    "tier": 4,
    "min": 1.5199999809265137,
    "max": 1.600000023841858
   }
  ]
 },
 "188": {
  "id": 188,
  "name": "Retaliating",
  "asset": "All Skills - Rare - Increase Marksman Damage on Evade Affix",
  "rarity": 1,
  "desc": "When you Evade an attack, gain a stack of Counter Strike (max {1}) for {2} seconds. Gain {0} damage to Marksman Skills for each stack of Counter Strike",
  "nameKey": "CounterStrikeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.059999942779541,
    "max": 1.0800000429153442
   },
   {
    "tier": 2,
    "min": 1.0800000429153442,
    "max": 1.100000023841858
   },
   {
    "tier": 3,
    "min": 1.100000023841858,
    "max": 1.1200000047683716
   },
   {
    "tier": 4,
    "min": 1.1200000047683716,
    "max": 1.149999976158142
   }
  ]
 },
 "189": {
  "id": 189,
  "name": "Elusive",
  "asset": "All Marksman Skills - Rare - Evasion on Hit Affix",
  "rarity": 1,
  "desc": "{0} Evasion for {1}s on hit with Marksman skills",
  "nameKey": "EvasionOnMarksmanHitAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.1399999856948853
   },
   {
    "tier": 2,
    "min": 1.1399999856948853,
    "max": 1.1799999475479126
   },
   {
    "tier": 3,
    "min": 1.1799999475479126,
    "max": 1.2200000286102295
   },
   {
    "tier": 4,
    "min": 1.2200000286102295,
    "max": 1.25
   }
  ]
 },
 "190": {
  "id": 190,
  "name": "Nimble",
  "asset": "All Prayer Skills - Rare - Move Speed Buff Affix",
  "rarity": 1,
  "desc": "{0} Move Speed when affected by a Prayer",
  "nameKey": "MoveSpeedPrayerAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   }
  ]
 },
 "191": {
  "id": 191,
  "name": "Guided",
  "asset": "Passage - Rare - Recover Mana on Use Affix",
  "rarity": 1,
  "desc": "Using Passage recovers {0} Mana",
  "nameKey": "PassageManaRecoverAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 100.0,
    "max": 120.0
   },
   {
    "tier": 2,
    "min": 120.0,
    "max": 200.0
   },
   {
    "tier": 3,
    "min": 200.0,
    "max": 280.0
   },
   {
    "tier": 4,
    "min": 280.0,
    "max": 360.0
   }
  ]
 },
 "192": {
  "id": 192,
  "name": "Punishing",
  "asset": "Feitors Lash - Rare - Increase Damage and Mana Cost Affix",
  "rarity": 1,
  "desc": "Feitor's Lash deals {0} Damage but costs {1} Mana",
  "nameKey": "FeitorLashBonusDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.399999976158142,
    "max": 1.5199999809265137
   },
   {
    "tier": 4,
    "min": 1.5199999809265137,
    "max": 1.6399999856948853
   }
  ]
 },
 "193": {
  "id": 193,
  "name": "Brawler",
  "asset": "Stat - Rare - Melee Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "MeleeDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.5
   }
  ]
 },
 "194": {
  "id": 194,
  "name": "Summoning",
  "asset": "Stat - Rare - Summon Damage Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "SummonDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.23999999463558197,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   },
   {
    "tier": 3,
    "min": 0.3499999940395355,
    "max": 0.38999998569488525
   },
   {
    "tier": 4,
    "min": 0.38999998569488525,
    "max": 0.41999998688697815
   }
  ]
 },
 "195": {
  "id": 195,
  "name": "Desperado",
  "asset": "Stat - Rare - Projectile Amount Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "ProjectileAmountAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.15000000596046448
   },
   {
    "tier": 2,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 3,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.30000001192092896
   }
  ]
 },
 "196": {
  "id": 196,
  "name": "Protected",
  "asset": "Stat - Rare - All Resistances Affix",
  "rarity": 1,
  "desc": "<style=\"TooltipValue\">{1}</style> All Resistances",
  "nameKey": "AllResistancesAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.05000000074505806
   },
   {
    "tier": 2,
    "min": 0.05000000074505806,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.09000000357627869
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   }
  ]
 },
 "197": {
  "id": 197,
  "name": "Life",
  "asset": "Stat - Implicit - Life %",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0800000429153442,
    "max": 1.100000023841858
   },
   {
    "tier": 2,
    "min": 1.100000023841858,
    "max": 1.1200000047683716
   },
   {
    "tier": 3,
    "min": 1.1200000047683716,
    "max": 1.1399999856948853
   },
   {
    "tier": 4,
    "min": 1.1399999856948853,
    "max": 1.159999966621399
   }
  ]
 },
 "198": {
  "id": 198,
  "name": "Enduring",
  "asset": "Stat - Implicit - Endurance",
  "rarity": 3,
  "desc": "",
  "nameKey": "EnduranceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.03999999910593033
   },
   {
    "tier": 2,
    "min": 0.03999999910593033,
    "max": 0.05000000074505806
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 4,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   }
  ]
 },
 "199": {
  "id": 199,
  "name": "Stat - Implicit - Life Regen",
  "asset": "Stat - Implicit - Life Regen",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeRegenAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.007499999832361937,
    "max": 0.009999999776482582
   },
   {
    "tier": 2,
    "min": 0.009999999776482582,
    "max": 0.012000000104308128
   },
   {
    "tier": 3,
    "min": 0.012000000104308128,
    "max": 0.014000000432133675
   },
   {
    "tier": 4,
    "min": 0.014000000432133675,
    "max": 0.01600000075995922
   }
  ]
 },
 "200": {
  "id": 200,
  "name": "Brawler",
  "asset": "Stat - Implicit - Minor Melee Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "MeleeDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.20999999344348907
   }
  ]
 },
 "201": {
  "id": 201,
  "name": "Fire",
  "asset": "Stat - Implicit - Minor Fire Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "FireDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 3,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   }
  ]
 },
 "202": {
  "id": 202,
  "name": "Strength",
  "asset": "Stat - Implicit - Minor Phys Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "PhysicalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 3,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   }
  ]
 },
 "203": {
  "id": 203,
  "name": "Recovery",
  "asset": "Life on Kill - Implicit",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{0}</style> {1} on Kill",
  "nameKey": "LifeRegenOnKillAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.007000000216066837
   },
   {
    "tier": 2,
    "min": 0.007000000216066837,
    "max": 0.008999999612569809
   },
   {
    "tier": 3,
    "min": 0.008999999612569809,
    "max": 0.010999999940395355
   },
   {
    "tier": 4,
    "min": 0.010999999940395355,
    "max": 0.013000000268220901
   }
  ]
 },
 "204": {
  "id": 204,
  "name": "Stat - Implicit - Life Gain",
  "asset": "Stat - Implicit - Life Gain",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeGainAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.1200000047683716
   },
   {
    "tier": 2,
    "min": 1.1200000047683716,
    "max": 1.1399999856948853
   },
   {
    "tier": 3,
    "min": 1.1399999856948853,
    "max": 1.1799999475479126
   },
   {
    "tier": 4,
    "min": 1.1799999475479126,
    "max": 1.2000000476837158
   }
  ]
 },
 "205": {
  "id": 205,
  "name": "Brawler",
  "asset": "Stat - Implicit - Major Melee Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "MeleeDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.12999999523162842,
    "max": 0.17000000178813934
   },
   {
    "tier": 2,
    "min": 0.17000000178813934,
    "max": 0.20999999344348907
   },
   {
    "tier": 3,
    "min": 0.20999999344348907,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.28999999165534973
   }
  ]
 },
 "206": {
  "id": 206,
  "name": "Fire",
  "asset": "Stat - Implicit - Added Fire Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "FireDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 35.0,
    "max": 50.0
   },
   {
    "tier": 2,
    "min": 50.0,
    "max": 65.0
   },
   {
    "tier": 3,
    "min": 65.0,
    "max": 80.0
   },
   {
    "tier": 4,
    "min": 80.0,
    "max": 95.0
   }
  ]
 },
 "207": {
  "id": 207,
  "name": "Strength",
  "asset": "Stat - Implicit - Added Phys Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "PhysicalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 35.0,
    "max": 50.0
   },
   {
    "tier": 2,
    "min": 50.0,
    "max": 65.0
   },
   {
    "tier": 3,
    "min": 65.0,
    "max": 80.0
   },
   {
    "tier": 4,
    "min": 80.0,
    "max": 95.0
   }
  ]
 },
 "208": {
  "id": 208,
  "name": "Life",
  "asset": "Stat - Implicit - Hybrid Life Mana %",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0499999523162842,
    "max": 1.0700000524520874
   },
   {
    "tier": 2,
    "min": 1.0700000524520874,
    "max": 1.090000033378601
   },
   {
    "tier": 3,
    "min": 1.090000033378601,
    "max": 1.1100000143051147
   },
   {
    "tier": 4,
    "min": 1.1100000143051147,
    "max": 1.1399999856948853
   }
  ]
 },
 "209": {
  "id": 209,
  "name": "Stat - Implicit - Evasion",
  "asset": "Stat - Implicit - Evasion",
  "rarity": 3,
  "desc": "",
  "nameKey": "EvasionAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.02500000037252903,
    "max": 0.029999999329447746
   },
   {
    "tier": 2,
    "min": 0.029999999329447746,
    "max": 0.03500000014901161
   },
   {
    "tier": 3,
    "min": 0.03500000014901161,
    "max": 0.03999999910593033
   },
   {
    "tier": 4,
    "min": 0.03999999910593033,
    "max": 0.04500000178813934
   }
  ]
 },
 "210": {
  "id": 210,
  "name": "Mobility",
  "asset": "Stat - Implicit - Move Speed",
  "rarity": 3,
  "desc": "",
  "nameKey": "MovementSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 4,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   }
  ]
 },
 "211": {
  "id": 211,
  "name": "Devotion",
  "asset": "Mana on Kill - Implicit",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{0}</style> {1} on Kill",
  "nameKey": "ManaRegenOnKillAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.007000000216066837
   },
   {
    "tier": 2,
    "min": 0.007000000216066837,
    "max": 0.008999999612569809
   },
   {
    "tier": 3,
    "min": 0.008999999612569809,
    "max": 0.010999999940395355
   },
   {
    "tier": 4,
    "min": 0.010999999940395355,
    "max": 0.013000000268220901
   }
  ]
 },
 "212": {
  "id": 212,
  "name": "Mana",
  "asset": "Stat - Implicit - Mana %",
  "rarity": 3,
  "desc": "",
  "nameKey": "ManaAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0800000429153442,
    "max": 1.100000023841858
   },
   {
    "tier": 2,
    "min": 1.100000023841858,
    "max": 1.1200000047683716
   },
   {
    "tier": 3,
    "min": 1.1200000047683716,
    "max": 1.1399999856948853
   },
   {
    "tier": 4,
    "min": 1.1399999856948853,
    "max": 1.159999966621399
   }
  ]
 },
 "213": {
  "id": 213,
  "name": "Conviction",
  "asset": "Stat - Implicit - Max Conviction",
  "rarity": 3,
  "desc": "",
  "nameKey": "ConvictionAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.05000000074505806,
    "max": 0.07999999821186066
   },
   {
    "tier": 2,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   }
  ]
 },
 "214": {
  "id": 214,
  "name": "Prudency",
  "asset": "Stat - Implicit - Skills Mana Cost",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "ManaCostMultiplierAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.9800000190734863,
    "max": 0.9700000286102295
   },
   {
    "tier": 2,
    "min": 0.9700000286102295,
    "max": 0.9599999785423279
   },
   {
    "tier": 3,
    "min": 0.9599999785423279,
    "max": 0.949999988079071
   },
   {
    "tier": 4,
    "min": 0.949999988079071,
    "max": 0.9399999976158142
   }
  ]
 },
 "215": {
  "id": 215,
  "name": "Desperado",
  "asset": "Stat - Implicit - Projectile Amount",
  "rarity": 3,
  "desc": "",
  "nameKey": "ProjectileAmountAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.20999999344348907
   }
  ]
 },
 "216": {
  "id": 216,
  "name": "Lightning",
  "asset": "MajorLightningDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "LightningDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.6000000238418579
   }
  ]
 },
 "217": {
  "id": 217,
  "name": "Fire",
  "asset": "MajorFireDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "FireDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.6000000238418579
   }
  ]
 },
 "218": {
  "id": 218,
  "name": "Plague",
  "asset": "MajorPlagueDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PlagueDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.6000000238418579
   }
  ]
 },
 "219": {
  "id": 219,
  "name": "Strength",
  "asset": "MajorPhysicalDamageBonusAffix",
  "rarity": 0,
  "desc": "<style=\"TooltipValue\">{1}</style> {0}",
  "nameKey": "PhysicalDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.6000000238418579
   }
  ]
 },
 "220": {
  "id": 220,
  "name": "Anti-Magic",
  "asset": "Stat - Implicit - Anti-Magic",
  "rarity": 3,
  "desc": "",
  "nameKey": "AntiMagicStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.03999999910593033
   },
   {
    "tier": 2,
    "min": 0.03999999910593033,
    "max": 0.05000000074505806
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 4,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   }
  ]
 },
 "221": {
  "id": 221,
  "name": "Mana Shield",
  "asset": "Stat - Implicit - Mana Shield",
  "rarity": 3,
  "desc": "",
  "nameKey": "ManaShieldStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.03999999910593033
   },
   {
    "tier": 2,
    "min": 0.03999999910593033,
    "max": 0.05000000074505806
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 4,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   }
  ]
 },
 "222": {
  "id": 222,
  "name": "Marksman Skill Damage",
  "asset": "Stat - Implicit - Minor Marksman Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "SkillMarksmanDamageStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.20999999344348907
   }
  ]
 },
 "223": {
  "id": 223,
  "name": "Marksman Skill Damage",
  "asset": "Stat - Implicit - Major Marksman Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "SkillMarksmanDamageStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.12999999523162842,
    "max": 0.17000000178813934
   },
   {
    "tier": 2,
    "min": 0.17000000178813934,
    "max": 0.20999999344348907
   },
   {
    "tier": 3,
    "min": 0.20999999344348907,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.28999999165534973
   }
  ]
 },
 "224": {
  "id": 224,
  "name": "Plague",
  "asset": "Stat - Implicit - Minor Plague Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "PlagueDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 3,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   }
  ]
 },
 "225": {
  "id": 225,
  "name": "Spell Skill Damage",
  "asset": "Stat - Implicit - Minor Spell Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "SkillSpellDamageStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.20999999344348907
   }
  ]
 },
 "226": {
  "id": 226,
  "name": "Spell Skill Damage",
  "asset": "Stat - Implicit - Major Spell Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "SkillSpellDamageStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.12999999523162842,
    "max": 0.17000000178813934
   },
   {
    "tier": 2,
    "min": 0.17000000178813934,
    "max": 0.20999999344348907
   },
   {
    "tier": 3,
    "min": 0.20999999344348907,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.28999999165534973
   }
  ]
 },
 "227": {
  "id": 227,
  "name": "Plague",
  "asset": "Stat - Implicit - Added Plague Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "PlagueDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 35.0,
    "max": 50.0
   },
   {
    "tier": 2,
    "min": 50.0,
    "max": 65.0
   },
   {
    "tier": 3,
    "min": 65.0,
    "max": 80.0
   },
   {
    "tier": 4,
    "min": 80.0,
    "max": 95.0
   }
  ]
 },
 "228": {
  "id": 228,
  "name": "Lightning",
  "asset": "Stat - Implicit - Added Lightning Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "LightningDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 35.0,
    "max": 50.0
   },
   {
    "tier": 2,
    "min": 50.0,
    "max": 65.0
   },
   {
    "tier": 3,
    "min": 65.0,
    "max": 80.0
   },
   {
    "tier": 4,
    "min": 80.0,
    "max": 95.0
   }
  ]
 },
 "229": {
  "id": 229,
  "name": "Lightning",
  "asset": "Stat - Implicit - Minor Lightning Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "LightningDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 2,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 3,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 4,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   }
  ]
 },
 "230": {
  "id": 230,
  "name": "Swiftness",
  "asset": "Stat - Implicit - Attack Speed",
  "rarity": 3,
  "desc": "",
  "nameKey": "AttackSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03500000014901161,
    "max": 0.04500000178813934
   },
   {
    "tier": 2,
    "min": 0.04500000178813934,
    "max": 0.054999999701976776
   },
   {
    "tier": 3,
    "min": 0.054999999701976776,
    "max": 0.06499999761581421
   },
   {
    "tier": 4,
    "min": 0.06499999761581421,
    "max": 0.07500000298023224
   }
  ]
 },
 "231": {
  "id": 231,
  "name": "Life Leech",
  "asset": "Stat - Implicit - Life Leech",
  "rarity": 3,
  "desc": "",
  "nameKey": "DamageLifeRegenStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.004999999888241291,
    "max": 0.009999999776482582
   },
   {
    "tier": 2,
    "min": 0.009999999776482582,
    "max": 0.014999999664723873
   },
   {
    "tier": 3,
    "min": 0.014999999664723873,
    "max": 0.019999999552965164
   },
   {
    "tier": 4,
    "min": 0.019999999552965164,
    "max": 0.02500000037252903
   }
  ]
 },
 "232": {
  "id": 232,
  "name": "Stun Buildup Rate",
  "asset": "Stat - Implicit - Stun Buildup",
  "rarity": 3,
  "desc": "",
  "nameKey": "StunBuildupRateStat",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 3,
    "min": 1.25,
    "max": 1.2999999523162842
   },
   {
    "tier": 4,
    "min": 1.2999999523162842,
    "max": 1.350000023841858
   }
  ]
 },
 "233": {
  "id": 233,
  "name": "Swiftness",
  "asset": "Stat - Implicit - Major Attack Speed",
  "rarity": 3,
  "desc": "",
  "nameKey": "AttackSpeedAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.04500000178813934,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05999999865889549,
    "max": 0.07500000298023224
   },
   {
    "tier": 3,
    "min": 0.07500000298023224,
    "max": 0.09000000357627869
   },
   {
    "tier": 4,
    "min": 0.09000000357627869,
    "max": 0.10499999672174454
   }
  ]
 },
 "234": {
  "id": 234,
  "name": "Vigor",
  "asset": "Stat - Implicit - Max Vigor Stack",
  "rarity": 3,
  "desc": "{0} Max Vigor Stacks",
  "nameKey": "VigorStatusName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "235": {
  "id": 235,
  "name": "Power Orb",
  "asset": "Stat - Implicit - Max Power Orbs",
  "rarity": 3,
  "desc": "",
  "nameKey": "PowerOrbStatusName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "236": {
  "id": 236,
  "name": "Agility Orb",
  "asset": "Stat - Implicit - Max Agility Orbs",
  "rarity": 3,
  "desc": "",
  "nameKey": "AgilityOrbStatusName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "237": {
  "id": 237,
  "name": "Stat - Implicit - Hybrid Movespeed Evasion",
  "asset": "Stat - Implicit - Hybrid Movespeed Evasion",
  "rarity": 3,
  "desc": "",
  "nameKey": "EvasionAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.02500000037252903,
    "max": 0.029999999329447746
   },
   {
    "tier": 2,
    "min": 0.029999999329447746,
    "max": 0.03500000014901161
   },
   {
    "tier": 3,
    "min": 0.03500000014901161,
    "max": 0.03999999910593033
   },
   {
    "tier": 4,
    "min": 0.03999999910593033,
    "max": 0.04500000178813934
   }
  ]
 },
 "238": {
  "id": 238,
  "name": "Wither Buildup Rate",
  "asset": "Stat - Implicit - Wither Buildup",
  "rarity": 3,
  "desc": "",
  "nameKey": "WitherBuildupRateStat",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 3,
    "min": 1.25,
    "max": 1.2999999523162842
   },
   {
    "tier": 4,
    "min": 1.2999999523162842,
    "max": 1.350000023841858
   }
  ]
 },
 "239": {
  "id": 239,
  "name": "Summon Damage",
  "asset": "Stat - Implicit - Summon Damage",
  "rarity": 3,
  "desc": "",
  "nameKey": "SummonDamagePercentageStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.18000000715255737,
    "max": 0.23000000417232513
   },
   {
    "tier": 2,
    "min": 0.23000000417232513,
    "max": 0.2800000011920929
   },
   {
    "tier": 3,
    "min": 0.2800000011920929,
    "max": 0.33000001311302185
   },
   {
    "tier": 4,
    "min": 0.33000001311302185,
    "max": 0.3799999952316284
   }
  ]
 },
 "240": {
  "id": 240,
  "name": "Conv. Decay Resistance",
  "asset": "Stat - Implicit - Conviction Decay Resistance",
  "rarity": 3,
  "desc": "",
  "nameKey": "BarrierDecayResilienceStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.05999999865889549
   },
   {
    "tier": 2,
    "min": 0.05999999865889549,
    "max": 0.07999999821186066
   },
   {
    "tier": 3,
    "min": 0.07999999821186066,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.11999999731779099
   }
  ]
 },
 "241": {
  "id": 241,
  "name": "Labaredas",
  "asset": "Split Shot - Labaredas - Ignite Projectile Amount Affix",
  "rarity": 2,
  "desc": "Whenever you Ignite an enemy, gain a stack of Labaredas for {1} seconds (max {2}). For each stack of Labaredas, Split Shot gains {3} Projectile Amount. Split Shot {0} Damage",
  "nameKey": "LabaredasUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.699999988079071,
    "max": 0.75
   },
   {
    "tier": 2,
    "min": 0.75,
    "max": 0.8500000238418579
   },
   {
    "tier": 3,
    "min": 0.8500000238418579,
    "max": 0.949999988079071
   },
   {
    "tier": 4,
    "min": 0.949999988079071,
    "max": 1.0499999523162842
   }
  ]
 },
 "242": {
  "id": 242,
  "name": "Tiriri's Law",
  "asset": "All Skills - Tiriris Law - Loot Magnet on Kill Ignited Affix",
  "rarity": 2,
  "desc": "Gain {0} Ignite damage. Killing Ignited enemies will make their loot always attract to you, with no range limitations",
  "nameKey": "TiririsLawUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2799999713897705,
    "max": 1.3200000524520874
   },
   {
    "tier": 2,
    "min": 1.3200000524520874,
    "max": 1.3600000143051147
   },
   {
    "tier": 3,
    "min": 1.3600000143051147,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.440000057220459
   }
  ]
 },
 "243": {
  "id": 243,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SplitShot  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "244": {
  "id": 244,
  "name": "Double Knives",
  "asset": "Skill Level - Implicit - Double Knives Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "DoubleKnivesSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "245": {
  "id": 245,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - ClosedBody  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "246": {
  "id": 246,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Bombardment  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "247": {
  "id": 247,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - FeitorsLash  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "248": {
  "id": 248,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - HolyRosary Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "249": {
  "id": 249,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Judgment  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "250": {
  "id": 250,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Lasso Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "251": {
  "id": 251,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Matadeira  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "252": {
  "id": 252,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Passage  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "253": {
  "id": 253,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - PrayerHealth  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "254": {
  "id": 254,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - PrayerVengeance  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "255": {
  "id": 255,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Reflexes  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "256": {
  "id": 256,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Repeater  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "257": {
  "id": 257,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - ShadowDash  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "258": {
  "id": 258,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SlowTime  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "259": {
  "id": 259,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonBrute  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "260": {
  "id": 260,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonMarksmen  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "261": {
  "id": 261,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonGuard  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "262": {
  "id": 262,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - TheOldBell  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "263": {
  "id": 263,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - VeilofQuills  Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "264": {
  "id": 264,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Bombardment  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "265": {
  "id": 265,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - ClosedBody  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "266": {
  "id": 266,
  "name": "Double Knives",
  "asset": "Skill Level - Implicit - Double Knives Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "DoubleKnivesSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "267": {
  "id": 267,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - FeitorsLash  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "268": {
  "id": 268,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - HolyRosary Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "269": {
  "id": 269,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Judgment  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "270": {
  "id": 270,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Lasso Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "271": {
  "id": 271,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Matadeira  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "272": {
  "id": 272,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Passage  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "273": {
  "id": 273,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - PrayerHealth  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "274": {
  "id": 274,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - PrayerVengeance  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "275": {
  "id": 275,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Reflexes  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "276": {
  "id": 276,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - Repeater  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "277": {
  "id": 277,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - ShadowDash  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "278": {
  "id": 278,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SlowTime  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "279": {
  "id": 279,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SplitShot  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "280": {
  "id": 280,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonBrute  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "281": {
  "id": 281,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonGuard  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "282": {
  "id": 282,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - SummonMarksmen  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "283": {
  "id": 283,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - TheOldBell  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "285": {
  "id": 285,
  "name": "Split Shot",
  "asset": "Skill Level - Implicit - VeilofQuills  Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "286": {
  "id": 286,
  "name": "Gold Gain",
  "asset": "Stat - Implicit - Gold Gain",
  "rarity": 3,
  "desc": "",
  "nameKey": "GoldGainStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "287": {
  "id": 287,
  "name": "Soul Stone Gain",
  "asset": "Stat - Implicit - Soulstone Gain",
  "rarity": 3,
  "desc": "",
  "nameKey": "SoulStoneGainStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "288": {
  "id": 288,
  "name": "All Resistances",
  "asset": "Stat - Implicit - All Resist (Minor)",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{1}</style> All Resistances",
  "nameKey": "AllResistancesStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07000000029802322,
    "max": 0.07000000029802322
   },
   {
    "tier": 2,
    "min": 0.07000000029802322,
    "max": 0.07000000029802322
   },
   {
    "tier": 3,
    "min": 0.07000000029802322,
    "max": 0.07000000029802322
   },
   {
    "tier": 4,
    "min": 0.07000000029802322,
    "max": 0.07000000029802322
   }
  ]
 },
 "289": {
  "id": 289,
  "name": "Life Leech",
  "asset": "Stat - Implicit - Life Leech",
  "rarity": 3,
  "desc": "",
  "nameKey": "DamageLifeRegenStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.009999999776482582,
    "max": 0.009999999776482582
   },
   {
    "tier": 2,
    "min": 0.009999999776482582,
    "max": 0.009999999776482582
   },
   {
    "tier": 3,
    "min": 0.009999999776482582,
    "max": 0.009999999776482582
   },
   {
    "tier": 4,
    "min": 0.009999999776482582,
    "max": 0.009999999776482582
   }
  ]
 },
 "290": {
  "id": 290,
  "name": "Life",
  "asset": "Stat - Implicit - Life Mana Hybrid",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeStat",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.100000023841858
   },
   {
    "tier": 2,
    "min": 1.100000023841858,
    "max": 1.100000023841858
   },
   {
    "tier": 3,
    "min": 1.100000023841858,
    "max": 1.100000023841858
   },
   {
    "tier": 4,
    "min": 1.100000023841858,
    "max": 1.100000023841858
   }
  ]
 },
 "291": {
  "id": 291,
  "name": "Attack Speed",
  "asset": "Stat - Implicit - Attack Speed",
  "rarity": 3,
  "desc": "",
  "nameKey": "AttackSpeedStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "292": {
  "id": 292,
  "name": "Cooldown Speed",
  "asset": "Stat - Implicit - Cooldown Speed",
  "rarity": 3,
  "desc": "",
  "nameKey": "CooldownStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "293": {
  "id": 293,
  "name": "Life Gain",
  "asset": "Stat - Implicit - Healing Received",
  "rarity": 3,
  "desc": "",
  "nameKey": "LifeGainStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "294": {
  "id": 294,
  "name": "All Resistances",
  "asset": "Stat - Implicit - All Resist (Major)",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{1}</style> All Resistances",
  "nameKey": "AllResistancesStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "295": {
  "id": 295,
  "name": "Max. Conviction",
  "asset": "Stat - Implicit - Max Conviction",
  "rarity": 3,
  "desc": "",
  "nameKey": "MaxBarrierStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "296": {
  "id": 296,
  "name": "Evasion",
  "asset": "Stat - Implicit - Evasion Endurance Antimagic",
  "rarity": 3,
  "desc": "",
  "nameKey": "EvasionStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 2,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10000000149011612
   }
  ]
 },
 "297": {
  "id": 297,
  "name": "Skill Projectile Amount",
  "asset": "Stat - Implicit - Projectile Amount",
  "rarity": 3,
  "desc": "",
  "nameKey": "SkillProjectileAmountStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.5,
    "max": 0.5
   },
   {
    "tier": 2,
    "min": 0.5,
    "max": 0.5
   },
   {
    "tier": 3,
    "min": 0.5,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.5
   }
  ]
 },
 "298": {
  "id": 298,
  "name": "All Resistances",
  "asset": "Stat - Implicit - All Resist (Greater)",
  "rarity": 3,
  "desc": "<style=\"TooltipValue\">{1}</style> All Resistances",
  "nameKey": "AllResistancesStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.15000000596046448,
    "max": 0.15000000596046448
   },
   {
    "tier": 2,
    "min": 0.15000000596046448,
    "max": 0.15000000596046448
   },
   {
    "tier": 3,
    "min": 0.15000000596046448,
    "max": 0.15000000596046448
   },
   {
    "tier": 4,
    "min": 0.15000000596046448,
    "max": 0.15000000596046448
   }
  ]
 },
 "299": {
  "id": 299,
  "name": "Stat - Implicit - Max Resistances",
  "asset": "Stat - Implicit - Max Resistances",
  "rarity": 3,
  "desc": "{1} All Maximum Resistances",
  "nameKey": "ElementalResistanceDesc",
  "ranges": [
   {
    "tier": 1,
    "min": 0.03999999910593033,
    "max": 0.03999999910593033
   },
   {
    "tier": 2,
    "min": 0.03999999910593033,
    "max": 0.03999999910593033
   },
   {
    "tier": 3,
    "min": 0.03999999910593033,
    "max": 0.03999999910593033
   },
   {
    "tier": 4,
    "min": 0.03999999910593033,
    "max": 0.03999999910593033
   }
  ]
 },
 "300": {
  "id": 300,
  "name": "Conv. Decay Resistance",
  "asset": "Stat - Implicit - Conviction Decay Resistance",
  "rarity": 3,
  "desc": "",
  "nameKey": "BarrierDecayResilienceStat",
  "ranges": [
   {
    "tier": 1,
    "min": 0.11999999731779099,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.11999999731779099
   },
   {
    "tier": 3,
    "min": 0.11999999731779099,
    "max": 0.11999999731779099
   },
   {
    "tier": 4,
    "min": 0.11999999731779099,
    "max": 0.11999999731779099
   }
  ]
 },
 "301": {
  "id": 301,
  "name": "Life Leech",
  "asset": "Stat - Implicit - Life and Life Regen",
  "rarity": 3,
  "desc": "",
  "nameKey": "DamageLifeRegenStat",
  "ranges": [
   {
    "tier": 1,
    "min": 300.0,
    "max": 300.0
   },
   {
    "tier": 2,
    "min": 300.0,
    "max": 300.0
   },
   {
    "tier": 3,
    "min": 300.0,
    "max": 300.0
   },
   {
    "tier": 4,
    "min": 300.0,
    "max": 300.0
   }
  ]
 },
 "302": {
  "id": 302,
  "name": "Life Leech",
  "asset": "Stat - Implicit - Mana and Mana Regen",
  "rarity": 3,
  "desc": "",
  "nameKey": "DamageLifeRegenStat",
  "ranges": [
   {
    "tier": 1,
    "min": 150.0,
    "max": 150.0
   },
   {
    "tier": 2,
    "min": 150.0,
    "max": 150.0
   },
   {
    "tier": 3,
    "min": 150.0,
    "max": 150.0
   },
   {
    "tier": 4,
    "min": 150.0,
    "max": 150.0
   }
  ]
 },
 "303": {
  "id": 303,
  "name": "Frugal",
  "asset": "SplitShot - Rare - Reduced ManaCost Affix",
  "rarity": 1,
  "desc": "Split Shot's Mana cost reduced by {0}",
  "nameKey": "SplitShotReduceManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8500000238418579,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 0.8500000238418579
   },
   {
    "tier": 3,
    "min": 0.75,
    "max": 0.800000011920929
   },
   {
    "tier": 4,
    "min": 0.699999988079071,
    "max": 0.75
   }
  ]
 },
 "304": {
  "id": 304,
  "name": "Warding",
  "asset": "Stat - Rare - Anti-Magic and Life Reduction Affix",
  "rarity": 1,
  "desc": "",
  "nameKey": "AntiMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.14000000059604645,
    "max": 0.1599999964237213
   },
   {
    "tier": 2,
    "min": 0.1599999964237213,
    "max": 0.18000000715255737
   },
   {
    "tier": 3,
    "min": 0.18000000715255737,
    "max": 0.20000000298023224
   },
   {
    "tier": 4,
    "min": 0.20000000298023224,
    "max": 0.2199999988079071
   }
  ]
 },
 "305": {
  "id": 305,
  "name": "Headless Doll",
  "asset": "All Spell Skills - Headless Doll - Additional Summon Damage Per Summon Affix",
  "rarity": 2,
  "desc": "Gain {0} Summon Damage per active summon.",
  "nameKey": "HeadlessDollUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07500000298023224,
    "max": 0.08500000089406967
   },
   {
    "tier": 2,
    "min": 0.08500000089406967,
    "max": 0.0949999988079071
   },
   {
    "tier": 3,
    "min": 0.0949999988079071,
    "max": 0.10499999672174454
   },
   {
    "tier": 4,
    "min": 0.10499999672174454,
    "max": 0.11500000208616257
   }
  ]
 },
 "306": {
  "id": 306,
  "name": "Dasher's",
  "asset": "Shadow Dash - Skull of the Forgotten - Endurance Movespeed Affix",
  "rarity": 2,
  "desc": "Gain {0} Endurance and {1} Move Speed for {2} seconds after Shadow Dash",
  "nameKey": "ShadowDashGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.15000000596046448
   },
   {
    "tier": 2,
    "min": 0.15000000596046448,
    "max": 0.20000000298023224
   },
   {
    "tier": 3,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 4,
    "min": 0.25,
    "max": 0.30000001192092896
   }
  ]
 },
 "307": {
  "id": 307,
  "name": "Summoning of Death",
  "asset": "Repeater - Summoning of Death - Phys  Res Shred Affix",
  "rarity": 2,
  "desc": "{0} chance to reduce the target's Physical Resistance by {1} for 1.5 seconds on dealing damage with Repeater.",
  "nameKey": "SummoningOfDeathUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.09000000357627869,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.14000000059604645
   },
   {
    "tier": 3,
    "min": 0.14000000059604645,
    "max": 0.1599999964237213
   },
   {
    "tier": 4,
    "min": 0.1599999964237213,
    "max": 0.18000000715255737
   }
  ]
 },
 "308": {
  "id": 308,
  "name": "Bloodied Chains",
  "asset": "All Skills - Bloodied Chains - Bleeding Enemies Less Damage Affix",
  "rarity": 2,
  "desc": "Feitor's Lash deals {0} damage against Bleeding enemies.",
  "nameKey": "BloodiedChainsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1200000047683716,
    "max": 1.1399999856948853
   },
   {
    "tier": 2,
    "min": 1.1399999856948853,
    "max": 1.159999966621399
   },
   {
    "tier": 3,
    "min": 1.159999966621399,
    "max": 1.1799999475479126
   },
   {
    "tier": 4,
    "min": 1.1799999475479126,
    "max": 1.2000000476837158
   }
  ]
 },
 "309": {
  "id": 309,
  "name": "Sharpener's",
  "asset": "All Bullet Skills - Blessed Bullets - Spell Tags Affix",
  "rarity": 2,
  "desc": "Split Shot, Repeater and Lead Sermon lose the Marksman tag and gain the Spell tag.",
  "nameKey": "ReflexesGenericMagicAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "310": {
  "id": 310,
  "name": "Book of Judgment",
  "asset": "Judgement - Book of Judgment - Cast on Kill Debuffed Target Affix",
  "rarity": 2,
  "desc": "Killing an enemy affected by Judgement gives {0} damage for {1} seconds. Your Critical Hits do not deal extra damage.",
  "nameKey": "BookOfJudgmentUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.5
   }
  ]
 },
 "311": {
  "id": 311,
  "name": "Dry Leaf",
  "asset": "All Skills - Dry Leaf - Lightning Damage vs Ignited Enemies Affix",
  "rarity": 2,
  "desc": "Hits that you deal yourself have {0} Lightning damage against Ignited enemies",
  "nameKey": "DryLeafUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1100000143051147,
    "max": 1.1399999856948853
   },
   {
    "tier": 2,
    "min": 1.1399999856948853,
    "max": 1.1799999475479126
   },
   {
    "tier": 3,
    "min": 1.1799999475479126,
    "max": 1.2000000476837158
   },
   {
    "tier": 4,
    "min": 1.2000000476837158,
    "max": 1.2200000286102295
   }
  ]
 },
 "312": {
  "id": 312,
  "name": "Energized Figurine",
  "asset": "Veil of Quills - Energized Figurine - Lightning Projectile Affix",
  "rarity": 2,
  "desc": "Veil of Quills is converted to a single Lightning projectile that deals {0} of the original damage, multiplied by the total number of projectiles.",
  "nameKey": "EnergizedFigurineUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.399999976158142,
    "max": 1.440000057220459
   },
   {
    "tier": 2,
    "min": 1.440000057220459,
    "max": 1.4800000190734863
   },
   {
    "tier": 3,
    "min": 1.5199999809265137,
    "max": 1.559999942779541
   },
   {
    "tier": 4,
    "min": 1.559999942779541,
    "max": 1.600000023841858
   }
  ]
 },
 "313": {
  "id": 313,
  "name": "Belt of the Cowboy",
  "asset": "All Skills - Belt of the Cowboy - Gain Conviction on Hurt Affix",
  "rarity": 2,
  "desc": "When you take damage, gain a portion of your Max Conviction equal to {0} of your Evasion%. This effect has a 2 seconds cooldown.",
  "nameKey": "BeltOfTheCowboyUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 2,
    "min": 0.25,
    "max": 0.3199999928474426
   },
   {
    "tier": 3,
    "min": 0.3199999928474426,
    "max": 0.38999998569488525
   },
   {
    "tier": 4,
    "min": 0.38999998569488525,
    "max": 0.46000000834465027
   }
  ]
 },
 "314": {
  "id": 314,
  "name": "Courage of Ogum",
  "asset": "All Skills - Courage of Ogum - Healing on Ogum Affix",
  "rarity": 2,
  "desc": "While \"Child of Ogum\" is active, increase all Healing effectiveness by {0}. You cannot regenerate Mana.",
  "nameKey": "CourageOfOgumUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.3200000524520874,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.4800000190734863
   },
   {
    "tier": 3,
    "min": 1.4800000190734863,
    "max": 1.559999942779541
   },
   {
    "tier": 4,
    "min": 1.559999942779541,
    "max": 1.6399999856948853
   }
  ]
 },
 "315": {
  "id": 315,
  "name": "Strength of Ogum",
  "asset": "All Skills - Strength of Ogum - Max Vigor Stacks Affix",
  "rarity": 2,
  "desc": "{0} Max Vigor Stacks",
  "nameKey": "StrengthOfOgumUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "316": {
  "id": 316,
  "name": "Primal Dagger",
  "asset": "All Skills - Primal Dagger - Gain Phys Dmg on Missing Mana Affix",
  "rarity": 2,
  "desc": "Gain up to {0} Physical damage, proportional to your missing Mana percentage",
  "nameKey": "PrimalDaggerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.699999988079071,
    "max": 0.800000011920929
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.2000000476837158
   },
   {
    "tier": 4,
    "min": 1.2000000476837158,
    "max": 1.399999976158142
   }
  ]
 },
 "317": {
  "id": 317,
  "name": "Son of the Draught",
  "asset": "Closed Body - Son of the Draught  - Retaliation Affix",
  "rarity": 2,
  "desc": "Closed Body stops granting Conviction, but Retaliation Aura Damage is increased by {0} and radius by {1}. Closed Body gains the \"Melee\" tag.",
  "nameKey": "SonOfTheDraughtUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.5
   },
   {
    "tier": 2,
    "min": 2.5,
    "max": 3.0
   },
   {
    "tier": 3,
    "min": 3.0,
    "max": 3.5
   },
   {
    "tier": 4,
    "min": 3.5,
    "max": 4.0
   }
  ]
 },
 "318": {
  "id": 318,
  "name": "Light of Tupã",
  "asset": "All Skills - Light of Tupa - Power Orb Damage Size Radius Affix",
  "rarity": 2,
  "desc": "{0} Power Orb damage, {1} Power Orb size and orbiting radius",
  "nameKey": "LightOfTupaUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.3200000524520874,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.4800000190734863
   },
   {
    "tier": 3,
    "min": 1.4800000190734863,
    "max": 1.559999942779541
   },
   {
    "tier": 4,
    "min": 1.559999942779541,
    "max": 1.6399999856948853
   }
  ]
 },
 "320": {
  "id": 320,
  "name": "Sound of Tupã",
  "asset": "All Skills - Sound of Tupa - Max Power Orb Affix",
  "rarity": 2,
  "desc": "{0} Max Power Orbs",
  "nameKey": "SoundOfTupaUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "321": {
  "id": 321,
  "name": "Bloodied Tools",
  "asset": "Passage - Bloodied Tools - Holy Rosary per Power Orb Affix",
  "rarity": 2,
  "desc": "Casting Passage creates one Holy Rosary for each Power Orb you have active",
  "nameKey": "BloodiedToolsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "323": {
  "id": 323,
  "name": "Mother's Blessing",
  "asset": "All Spell Skills - Mothers Blessing - Spell Damage on High Mana Affix",
  "rarity": 2,
  "desc": "If your current Mana is above {0}, gain {1} Spell Damage ",
  "nameKey": "MothersBlessingUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8999999761581421,
    "max": 0.8899999856948853
   },
   {
    "tier": 2,
    "min": 0.8899999856948853,
    "max": 0.8700000047683716
   },
   {
    "tier": 3,
    "min": 0.8700000047683716,
    "max": 0.8500000238418579
   },
   {
    "tier": 4,
    "min": 0.8500000238418579,
    "max": 0.8299999833106995
   }
  ]
 },
 "324": {
  "id": 324,
  "name": "Urgency of Expedito",
  "asset": "All Skills - Urgency of Expedito - Damage if no Enemies near Affix",
  "rarity": 2,
  "desc": "Gain {0} Damage if there are no enemies Near you",
  "nameKey": "UrgencyOfExpeditoUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1399999856948853,
    "max": 1.159999966621399
   },
   {
    "tier": 2,
    "min": 1.159999966621399,
    "max": 1.1799999475479126
   },
   {
    "tier": 3,
    "min": 1.1799999475479126,
    "max": 1.2000000476837158
   },
   {
    "tier": 4,
    "min": 1.2000000476837158,
    "max": 1.2400000095367432
   }
  ]
 },
 "325": {
  "id": 325,
  "name": "Justice of Expedito",
  "asset": "All Skills - Justice of Expedito - Max Agi Orbs Affix",
  "rarity": 2,
  "desc": "{0} Max Agility Orbs",
  "nameKey": "JusticeOfExpeditoUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "326": {
  "id": 326,
  "name": "Careful Hunter",
  "asset": "All Skills - Careful Hunter - Evasion for Agi Orb Affix",
  "rarity": 2,
  "desc": "Gain {0} Evasion for each Agility Orb. ",
  "nameKey": "CarefulHunterUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.029999999329447746,
    "max": 0.03999999910593033
   },
   {
    "tier": 2,
    "min": 0.03999999910593033,
    "max": 0.05000000074505806
   },
   {
    "tier": 3,
    "min": 0.05000000074505806,
    "max": 0.05999999865889549
   },
   {
    "tier": 4,
    "min": 0.05999999865889549,
    "max": 0.07000000029802322
   }
  ]
 },
 "327": {
  "id": 327,
  "name": "Blood Stone",
  "asset": "Reflexes - Blood Stone - Throw Knife with Agi Orb Affix",
  "rarity": 2,
  "desc": "Every {0} seconds, throw a Spectral Knives projectile for each Agility Orb active ",
  "nameKey": "BloodStoneUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.8999999761581421,
    "max": 0.800000011920929
   },
   {
    "tier": 3,
    "min": 0.800000011920929,
    "max": 0.699999988079071
   },
   {
    "tier": 4,
    "min": 0.699999988079071,
    "max": 0.6000000238418579
   }
  ]
 },
 "328": {
  "id": 328,
  "name": "Tenkiei's Skyhammer",
  "asset": "Matadeira - Tenkieis Skyhammer - Melee Tag and Autocast Affix",
  "rarity": 2,
  "desc": "Automatically cast Matadeira on Melee Critical hits, once every {0} seconds. Matadeira no longer has the Marksman Tag and gains the Melee Tag.",
  "nameKey": "TenkieisSkyHammerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 1.7999999523162842
   },
   {
    "tier": 2,
    "min": 1.7999999523162842,
    "max": 1.600000023841858
   },
   {
    "tier": 3,
    "min": 1.600000023841858,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.2999999523162842
   }
  ]
 },
 "329": {
  "id": 329,
  "name": "Murk's Blood Veil",
  "asset": "All Skills - Murks Blood Veil - Degen and Damage Area Affix",
  "rarity": 2,
  "desc": "Lose {1} of your Max Life and {2} of your current Conviction per second. Deal {0} of the Life and Conviction lost this way as Physical Area-of-Effect Spell damage in an area around you. This effect can kill you.",
  "nameKey": "MurksBloodVeilUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 15.0,
    "max": 21.0
   },
   {
    "tier": 2,
    "min": 21.0,
    "max": 27.0
   },
   {
    "tier": 3,
    "min": 27.0,
    "max": 33.0
   },
   {
    "tier": 4,
    "min": 33.0,
    "max": 40.0
   }
  ]
 },
 "330": {
  "id": 330,
  "name": "Monddoc's Earth Orb",
  "asset": "All Skills - Monddocs Earth Orb - Multiple Bonuses PHYS Affix",
  "rarity": 2,
  "desc": "For each Discipline Devotion point, your non-Critical hits reduce the target's Physical resistance by {0} for 1 second.\nFor each Faith Devotion point, lose {1} Critical Damage and gain {2} Physical damage .\nFor each Fury Devotion point, lose {3} Critical Chance and gain {4} Attack and Cooldown Speed.",
  "nameKey": "MonddocsEarthOrbUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": -0.009999999776482582,
    "max": -0.012000000104308128
   },
   {
    "tier": 2,
    "min": -0.012000000104308128,
    "max": -0.014000000432133675
   },
   {
    "tier": 3,
    "min": -0.014000000432133675,
    "max": -0.01600000075995922
   },
   {
    "tier": 4,
    "min": -0.01600000075995922,
    "max": -0.017999999225139618
   }
  ]
 },
 "331": {
  "id": 331,
  "name": "Green Leaf",
  "asset": "Veil of Quills - Green Leaf - Spawn Quills From Withered Enemies Affix",
  "rarity": 2,
  "desc": "Hitting Withered enemies with Physical damage spawns a Veil of Quills projectile dealing {0} of its original damage",
  "nameKey": "GreenLeafUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 3,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.2999999523162842
   }
  ]
 },
 "332": {
  "id": 332,
  "name": "Blood Boil",
  "asset": "All Skills - Blood Boil - DoT on Bleed and Ignited Enemies Affix",
  "rarity": 2,
  "desc": "Enemies which are both Ignited and Bleeding take an additional {0} Physical damage every second",
  "nameKey": "BloodBoilUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 6.0,
    "max": 7.0
   },
   {
    "tier": 2,
    "min": 7.0,
    "max": 9.0
   },
   {
    "tier": 3,
    "min": 9.0,
    "max": 11.0
   },
   {
    "tier": 4,
    "min": 11.0,
    "max": 13.0
   }
  ]
 },
 "333": {
  "id": 333,
  "name": "Wall of Fire",
  "asset": "All Skills - Wall of Fire - Ignite Damage per Power Orb Affix",
  "rarity": 2,
  "desc": "{0} Ignite Damage for each Power Orb. Slowed or Stunned enemies take double damage from Ignite.",
  "nameKey": "WallOfFireUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2400000095367432
   },
   {
    "tier": 3,
    "min": 1.2400000095367432,
    "max": 1.2799999713897705
   },
   {
    "tier": 4,
    "min": 1.2799999713897705,
    "max": 1.3200000524520874
   }
  ]
 },
 "334": {
  "id": 334,
  "name": "Monddoc's Air Orb",
  "asset": "All Skills - Monddocs Air Orb - Multiple Bonuses LIGHTNING Affix",
  "rarity": 2,
  "desc": "For each Faith Devotion point, your non-Critical hits reduce the target's Lightning resistance by {0} for 1 second.\nFor each Discipline Devotion point, lose {1} Critical Damage and gain {2} Lightning damage .\nFor each Fury Devotion point, lose {3} Critical Chance and gain {4} Attack and Cooldown Speed.",
  "nameKey": "MonddocsAirOrbUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": -0.009999999776482582,
    "max": -0.012000000104308128
   },
   {
    "tier": 2,
    "min": -0.012000000104308128,
    "max": -0.014000000432133675
   },
   {
    "tier": 3,
    "min": -0.014000000432133675,
    "max": -0.01600000075995922
   },
   {
    "tier": 4,
    "min": -0.01600000075995922,
    "max": -0.017999999225139618
   }
  ]
 },
 "335": {
  "id": 335,
  "name": "Monddoc's Fire Orb",
  "asset": "All Skills - Monddocs Fire Orb - Multiple Bonuses FIRE Affix",
  "rarity": 2,
  "desc": "For each Fury Devotion point, your non-Critical hits reduce the target's Fire resistance by {0} for 1 second.\nFor each Faith Devotion point, lose {1} Critical Damage and gain {2} Fire damage .\nFor each Discipline Devotion point, lose {3} Critical Chance and gain {4} Attack and Cooldown Speed.",
  "nameKey": "MonddocsFireOrbUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": -0.009999999776482582,
    "max": -0.012000000104308128
   },
   {
    "tier": 2,
    "min": -0.012000000104308128,
    "max": -0.014000000432133675
   },
   {
    "tier": 3,
    "min": -0.014000000432133675,
    "max": -0.01600000075995922
   },
   {
    "tier": 4,
    "min": -0.01600000075995922,
    "max": -0.017999999225139618
   }
  ]
 },
 "336": {
  "id": 336,
  "name": "Monddoc's Water Orb",
  "asset": "All Skills - Monddocs Water Orb - Multiple Bonuses PLAGUE Affix",
  "rarity": 2,
  "desc": "For each Faith Devotion point, your non-Critical hits reduce the target's Plague resistance by {0} for 1 second.\nFor each Fury Devotion point, lose {1} Critical Damage and gain {2} Plague damage .\nFor each Discipline Devotion point, lose {3} Critical Chance and gain {4} Attack and Cooldown Speed.",
  "nameKey": "MonddocsWaterOrbUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": -0.009999999776482582,
    "max": -0.012000000104308128
   },
   {
    "tier": 2,
    "min": -0.012000000104308128,
    "max": -0.014000000432133675
   },
   {
    "tier": 3,
    "min": -0.014000000432133675,
    "max": -0.01600000075995922
   },
   {
    "tier": 4,
    "min": -0.01600000075995922,
    "max": -0.017999999225139618
   }
  ]
 },
 "337": {
  "id": 337,
  "name": "SkillBehavior - Implicit - Max Summons",
  "asset": "SkillBehavior - Implicit - Max Summons",
  "rarity": 0,
  "desc": "{0} max active Summons for all Summon skills",
  "nameKey": "",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "340": {
  "id": 340,
  "name": "Hunter's Charm",
  "asset": "Jaguar Spear - Hunters Charm - Kills Give Move Speed Affix",
  "rarity": 2,
  "desc": "Kills with Jaguar Spear give {0} Move Speed and Attack Speed for {1} seconds.",
  "nameKey": "HuntersCharmUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.23999999463558197
   },
   {
    "tier": 2,
    "min": 0.23999999463558197,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.2800000011920929
   },
   {
    "tier": 4,
    "min": 0.2800000011920929,
    "max": 0.30000001192092896
   }
  ]
 },
 "341": {
  "id": 341,
  "name": "Throwing Spear",
  "asset": "Jaguar Spear - Throwing Spear - Turns into Projectile Affix",
  "rarity": 2,
  "desc": "Jaguar Spear hurls a projectile forward, dealing {0} of the original damage and gaining the Projectile tag. The projectile damage scales with Projectile Amount.",
  "nameKey": "ThrowingSpearUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 2,
    "min": 0.5,
    "max": 0.6000000238418579
   },
   {
    "tier": 3,
    "min": 0.6000000238418579,
    "max": 0.699999988079071
   },
   {
    "tier": 4,
    "min": 0.699999988079071,
    "max": 0.800000011920929
   }
  ]
 },
 "342": {
  "id": 342,
  "name": "Fresh Bait",
  "asset": "Cilada - Fresh Bait - Additional Marksman Damage Affix",
  "rarity": 2,
  "desc": "Enemies trapped by Cilada take {0} damage from Marksman skills.",
  "nameKey": "FreshBaitUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3300000429153442
   },
   {
    "tier": 4,
    "min": 1.3300000429153442,
    "max": 1.399999976158142
   }
  ]
 },
 "343": {
  "id": 343,
  "name": "Thorned Net",
  "asset": "Cilada - Thorned Net - Gain Stack of Bleed Affix",
  "rarity": 2,
  "desc": "Enemies trapped by Cilada gain 1 stack of Bleed every {0}s.",
  "nameKey": "ThornedNetUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 0.8999999761581421,
    "max": 0.8999999761581421
   },
   {
    "tier": 3,
    "min": 0.800000011920929,
    "max": 0.800000011920929
   },
   {
    "tier": 4,
    "min": 0.699999988079071,
    "max": 0.699999988079071
   }
  ]
 },
 "344": {
  "id": 344,
  "name": "Traveller's Pouch",
  "asset": "Cilada - Travellers Pouch - Three Traps Affix",
  "rarity": 2,
  "desc": "Cilada throws 3 traps in an arc instead of one, but its Mana cost is increased by {0}.",
  "nameKey": "TravellersPouchUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.5,
    "max": 3.299999952316284
   },
   {
    "tier": 2,
    "min": 3.299999952316284,
    "max": 3.0999999046325684
   },
   {
    "tier": 3,
    "min": 3.0999999046325684,
    "max": 2.9000000953674316
   },
   {
    "tier": 4,
    "min": 2.9000000953674316,
    "max": 2.700000047683716
   }
  ]
 },
 "345": {
  "id": 345,
  "name": "Bird Claw",
  "asset": "Carcara Dive - Bird Claw - Additional Melee Damage Affix",
  "rarity": 2,
  "desc": "Melee attacks after Carcará Dive deal {0} Damage for {1} seconds.",
  "nameKey": "BirdClawUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.7000000476837158
   },
   {
    "tier": 3,
    "min": 1.7000000476837158,
    "max": 2.0999999046325684
   },
   {
    "tier": 4,
    "min": 2.0999999046325684,
    "max": 2.5
   }
  ]
 },
 "346": {
  "id": 346,
  "name": "Blood and Fire",
  "asset": "Jaguar Spear - Blood and Fire - Converts to Fire Affix",
  "rarity": 2,
  "desc": "Converts {1} of Jaguar Spear's damage to Fire. Ailments caused by Jaguar Spear deal {0} additional damage.",
  "nameKey": "BloodAndFireUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2999999523162842,
    "max": 1.3600000143051147
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.4199999570846558
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.4800000190734863
   },
   {
    "tier": 4,
    "min": 1.600000023841858,
    "max": 1.5399999618530273
   }
  ]
 },
 "347": {
  "id": 347,
  "name": "Feathered Bracers",
  "asset": "Carcara Dive - Feathered Bracers - Reset Cooldown Affix",
  "rarity": 2,
  "desc": "Carcará Dive gains {0} Charge and instantly recovers its Cooldown if it hits an enemy.",
  "nameKey": "FeatheredBracersUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "348": {
  "id": 348,
  "name": "Feathered Staff",
  "asset": "Carcara Dive - Feathered Staff - Converts to Physical and Bleed Affix",
  "rarity": 2,
  "desc": "Carcará Dive is converted to Physical and gains {0} base Bleed chance.",
  "nameKey": "FeatheredStaffUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.11999999731779099,
    "max": 0.14000000059604645
   },
   {
    "tier": 2,
    "min": 0.14000000059604645,
    "max": 0.1599999964237213
   },
   {
    "tier": 3,
    "min": 0.1599999964237213,
    "max": 0.18000000715255737
   },
   {
    "tier": 4,
    "min": 0.18000000715255737,
    "max": 0.20000000298023224
   }
  ]
 },
 "349": {
  "id": 349,
  "name": "Blighted Carcass",
  "asset": "Holy Fire - Blighted Carcass - Converts to Plague Affix",
  "rarity": 2,
  "desc": "Converts Holy Fire to Plague. Holy Fire now pierces all enemies and only explodes at maximum range. You gain {0} Wither Build Up Rate.",
  "nameKey": "BlightedCarcassUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 3,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.2999999523162842
   }
  ]
 },
 "350": {
  "id": 350,
  "name": "Crimson Sword",
  "asset": "Holy Fire - Crimson Sword - Spawn Projectiles on Finish Affix",
  "rarity": 2,
  "desc": "Holy Fire throws 4 additional projectiles in an arc after exploding. Each projectile deals {0} of the original damage. Gain {1} Ignite Damage.",
  "nameKey": "CrimsonSwordUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20999999344348907,
    "max": 0.25
   },
   {
    "tier": 2,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 3,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   },
   {
    "tier": 4,
    "min": 0.3499999940395355,
    "max": 0.4000000059604645
   }
  ]
 },
 "351": {
  "id": 351,
  "name": "Black Cilice",
  "asset": "Holy Fire - Black Cilice - Drain Life Affix",
  "rarity": 2,
  "desc": "Holy Fire drains {1} Life on Cast. Holy Fire deals up to {0} damage, proportional to Missing Life.",
  "nameKey": "BlackenedGlovesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.5,
    "max": 1.7000000476837158
   },
   {
    "tier": 2,
    "min": 1.7000000476837158,
    "max": 1.899999976158142
   },
   {
    "tier": 3,
    "min": 1.899999976158142,
    "max": 2.0999999046325684
   },
   {
    "tier": 4,
    "min": 2.0999999046325684,
    "max": 2.299999952316284
   }
  ]
 },
 "353": {
  "id": 353,
  "name": "Icon of the Sun",
  "asset": "Tupas Wrath - Icon of the Sun - Double Projectile Amount Affix",
  "rarity": 2,
  "desc": "Tupã's Wrath gains {0} Projectile Amount, but now casts in all directions.",
  "nameKey": "IconOfTheSunUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.399999976158142,
    "max": 1.600000023841858
   },
   {
    "tier": 2,
    "min": 1.600000023841858,
    "max": 1.649999976158142
   },
   {
    "tier": 3,
    "min": 1.649999976158142,
    "max": 1.7000000476837158
   },
   {
    "tier": 4,
    "min": 1.7000000476837158,
    "max": 1.75
   }
  ]
 },
 "354": {
  "id": 354,
  "name": "Scorched Bones",
  "asset": "Tupas Wrath - Scorched Bones - Energizes Summons Affix",
  "rarity": 2,
  "desc": "Tupã's Wrath can hit your Summons. If it does, it Energizes them, increasing their Damage, Life and Attack Speed by {0} for {1} seconds.",
  "nameKey": "ScorchedBonesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2400000095367432
   },
   {
    "tier": 2,
    "min": 1.2400000095367432,
    "max": 1.2799999713897705
   },
   {
    "tier": 3,
    "min": 1.2799999713897705,
    "max": 1.3200000524520874
   },
   {
    "tier": 4,
    "min": 1.3200000524520874,
    "max": 1.3600000143051147
   }
  ]
 },
 "355": {
  "id": 355,
  "name": "Scorched Branch",
  "asset": "Tupas Wrath - Scorched Branch - Builds Up Stun Affix",
  "rarity": 2,
  "desc": "Damage from Tupã's Wrath contributes {0} to Stun Build Up.",
  "nameKey": "ScorchedBranchUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.600000023841858
   },
   {
    "tier": 3,
    "min": 1.600000023841858,
    "max": 1.7999999523162842
   },
   {
    "tier": 4,
    "min": 1.7999999523162842,
    "max": 2.0
   }
  ]
 },
 "356": {
  "id": 356,
  "name": "Explosive Lead",
  "asset": "Six Shooter - Explosive Lead - Marked Stack Affix",
  "rarity": 2,
  "desc": "Enemies hit by Lead Sermon gain a stack of Marked. When you Reload, enemies take {0} of the Skill's damage as Lightning, multiplied by each stack of Marked, then lose all Marked stacks.",
  "nameKey": "CowboyHolsterUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.5,
    "max": 0.75
   },
   {
    "tier": 2,
    "min": 0.75,
    "max": 0.8799999952316284
   },
   {
    "tier": 3,
    "min": 0.8799999952316284,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.25
   }
  ]
 },
 "357": {
  "id": 357,
  "name": "Hunter's Pouch",
  "asset": "Six Shooter - Hunters Pouch - Evade for Move Speed and Evasion Affix",
  "rarity": 2,
  "desc": "While Reloading Lead Sermon, gain {1} Move Speed and {0} Evasion.",
  "nameKey": "HuntersBootsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.25
   },
   {
    "tier": 2,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 3,
    "min": 0.30000001192092896,
    "max": 0.3499999940395355
   },
   {
    "tier": 4,
    "min": 0.3499999940395355,
    "max": 0.4000000059604645
   }
  ]
 },
 "358": {
  "id": 358,
  "name": "Enchanted Loader",
  "asset": "Six Shooter - Enchanted Loader - Regenerates Ammo on Move Affix",
  "rarity": 2,
  "desc": "Lead Sermon regenerates 1 shot for every {1} meters you move, and it does {0} damage for each shot you have left.",
  "nameKey": "EnchantedLoaderUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1200000047683716,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.1799999475479126
   },
   {
    "tier": 3,
    "min": 1.1799999475479126,
    "max": 1.2100000381469727
   },
   {
    "tier": 4,
    "min": 1.2100000381469727,
    "max": 1.2400000095367432
   }
  ]
 },
 "362": {
  "id": 362,
  "name": "Breath of Death",
  "asset": "Summon Brute - Breath of Death - Retaliates Mana Affix",
  "rarity": 0,
  "desc": "Brute Retaliates when it takes damage, dealing {0} of your current Mana as Lightning damage. This effect has a {1}s cooldown.",
  "nameKey": "BreathOfDeathUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8999999761581421,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.5
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.7999999523162842
   },
   {
    "tier": 4,
    "min": 1.7999999523162842,
    "max": 2.0
   }
  ]
 },
 "363": {
  "id": 363,
  "name": "In Flames",
  "asset": "All Skills - In Flames - Ignite Stacks Max Life Affix",
  "rarity": 0,
  "desc": "When you Ignite an enemy, gain a stack of In Flames (max 5) for {0} seconds. Your max Life is increased by {1} for each stack.",
  "nameKey": "InFlamesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 2,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 3,
    "min": 5.0,
    "max": 6.0
   },
   {
    "tier": 4,
    "min": 6.0,
    "max": 7.0
   }
  ]
 },
 "364": {
  "id": 364,
  "name": "Unwieldy Weapon",
  "asset": "Repeater - Unwieldy Weapon - More Damage Random Direction Affix",
  "rarity": 0,
  "desc": "Repeater damage {0}. Repeater shots now fire at a random {1} degrees angle from their target. ",
  "nameKey": "UnwieldyWeaponUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.5
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.7000000476837158
   },
   {
    "tier": 4,
    "min": 1.7000000476837158,
    "max": 1.899999976158142
   }
  ]
 },
 "365": {
  "id": 365,
  "name": "Grim Rosary",
  "asset": "Reflexes - Grim Rosary - Interval and Regen Speed Affix",
  "rarity": 0,
  "desc": "Spectral Knives throw interval and regen time reduced by {0}.",
  "nameKey": "GrimRosaryUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.5,
    "max": 0.699999988079071
   },
   {
    "tier": 2,
    "min": 0.699999988079071,
    "max": 0.6000000238418579
   },
   {
    "tier": 3,
    "min": 0.6000000238418579,
    "max": 0.5
   },
   {
    "tier": 4,
    "min": 0.5,
    "max": 0.4000000059604645
   }
  ]
 },
 "366": {
  "id": 366,
  "name": "Wall of Thorns",
  "asset": "Reflexes - Wall of Thorns - Thorns Explosion Affix",
  "rarity": 0,
  "desc": "Whenever you take damage, gain a stack of Thorns (max {1}). When activating Spectral Knives, lose all Thorns stacks to deal {0} Physical damage in an area, multiplied by the Thorns stacks, scaling with Melee damage.",
  "nameKey": "WallOfThornsUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 3.5
   },
   {
    "tier": 2,
    "min": 3.5,
    "max": 5.0
   },
   {
    "tier": 3,
    "min": 5.0,
    "max": 6.5
   },
   {
    "tier": 4,
    "min": 6.5,
    "max": 8.0
   }
  ]
 },
 "367": {
  "id": 367,
  "name": "Moldy Skull",
  "asset": "All Bullet Skills - Moldy Skull - Plague Conversion Affix",
  "rarity": 0,
  "desc": "Converts {1} of Marksman Skills' damage to Plague. Marksman Skills deal {0} damage.",
  "nameKey": "MoldySkullUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.1299999952316284
   },
   {
    "tier": 2,
    "min": 1.1299999952316284,
    "max": 1.159999966621399
   },
   {
    "tier": 3,
    "min": 1.159999966621399,
    "max": 1.190000057220459
   },
   {
    "tier": 4,
    "min": 1.190000057220459,
    "max": 1.2100000381469727
   }
  ]
 },
 "368": {
  "id": 368,
  "name": "Broken Mirror",
  "asset": "Repeater - Broken Mirror - Summons Shadow with Repeater Affix",
  "rarity": 0,
  "desc": "Summons a Shadow that fights by your side using the Repeater Skill. The Shadow is not a Summon, and uses all of your Repeater bonuses and attack speed.",
  "nameKey": "BrokenMirrorUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.0,
    "max": 0.0
   },
   {
    "tier": 2,
    "min": 0.0,
    "max": 0.0
   },
   {
    "tier": 3,
    "min": 0.0,
    "max": 0.0
   },
   {
    "tier": 4,
    "min": 0.0,
    "max": 0.0
   }
  ]
 },
 "369": {
  "id": 369,
  "name": "Death Bell",
  "asset": "The Old Bell - Death Bell - Collision Bell Shockwave Affix",
  "rarity": 0,
  "desc": "Old Bell stays on the ground after casting and can be targeted. Hitting the Old Bell with Melee Skills creates a shockwave, dealing {0} of the triggering Skill's damage as Area of Effect. Old Bell base cooldown is increased by {1} seconds.",
  "nameKey": "DeathBellUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.75,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.8999999761581421,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.100000023841858
   },
   {
    "tier": 4,
    "min": 1.100000023841858,
    "max": 1.2000000476837158
   }
  ]
 },
 "370": {
  "id": 370,
  "name": "Calcite Necklace",
  "asset": "All Skills - Calcite Necklace - Physical to Lightning Conversion Affix",
  "rarity": 0,
  "desc": "All of your Physical damage and Physical damage modifiers are converted to Lightning ",
  "nameKey": "CalciteNecklaceUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "371": {
  "id": 371,
  "name": "Kaleidoscope",
  "asset": "Bombardment - Kaleidoscope - Fire Plague Lightning Damage Affix",
  "rarity": 0,
  "desc": "Bombardment deals {0} damage, and is divided evenly into Fire, Plague and Lightning damage.",
  "nameKey": "KaleidoscopeUberUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.5399999618530273,
    "max": 1.659999966621399
   },
   {
    "tier": 2,
    "min": 1.659999966621399,
    "max": 1.7799999713897705
   },
   {
    "tier": 3,
    "min": 1.7799999713897705,
    "max": 1.899999976158142
   },
   {
    "tier": 4,
    "min": 1.899999976158142,
    "max": 2.0199999809265137
   }
  ]
 },
 "372": {
  "id": 372,
  "name": "Red Candle",
  "asset": "Double Knives - Red Candle - Bleed Explosion Affix",
  "rarity": 0,
  "desc": "Double Knives cause a Physical explosion on Bleeding enemies, dealing {0} damage multiplied by the current Bleed stacks on the enemy, and scaling with Bleed damage bonuses. This effect has a 1-second cooldown.",
  "nameKey": "RedCandleUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.25,
    "max": 0.3499999940395355
   },
   {
    "tier": 2,
    "min": 0.3499999940395355,
    "max": 0.44999998807907104
   },
   {
    "tier": 3,
    "min": 0.44999998807907104,
    "max": 0.550000011920929
   },
   {
    "tier": 4,
    "min": 0.550000011920929,
    "max": 0.6600000262260437
   }
  ]
 },
 "373": {
  "id": 373,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - JaguarSpear Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "374": {
  "id": 374,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - Cilada Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "375": {
  "id": 375,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - CarcaraDive Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "376": {
  "id": 376,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - HolyFire Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "377": {
  "id": 377,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - TupasWrath Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "378": {
  "id": 378,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - SixShooter Plus 2 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 2,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 3,
    "min": 2.0,
    "max": 2.0
   },
   {
    "tier": 4,
    "min": 2.0,
    "max": 2.0
   }
  ]
 },
 "379": {
  "id": 379,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - CarcaraDive Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "380": {
  "id": 380,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - Cilada Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "381": {
  "id": 381,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - HolyFire Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "382": {
  "id": 382,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - JaguarSpear Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "383": {
  "id": 383,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - SixShooter Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "384": {
  "id": 384,
  "name": "Split Shot",
  "asset": "Skill Level EXP - Implicit - TupasWrath Plus 1 Affix",
  "rarity": 3,
  "desc": "",
  "nameKey": "SplitShotSkillName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "385": {
  "id": 385,
  "name": "Gunsmith Tools",
  "asset": "Six Shooter - Gunsmith Tools - Bounce on Player Affix",
  "rarity": 0,
  "desc": "Lead Sermon projectiles can bounce to you if there are no other enemies nearby. Bounced shots deal no damage to you, but can bounce again into enemies. Gain +{0} Bounces",
  "nameKey": "GunsmithToolsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "386": {
  "id": 386,
  "name": "Infested Chains",
  "asset": "Cilada - Infested Chains - Explodes on Contact",
  "rarity": 0,
  "desc": "Cilada is converted to Plague. It no longer has a Cooldown and no longer stays on the ground, dealing {0} of its original damage on direct contact only",
  "nameKey": "InfestedChainsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.75,
    "max": 0.800000011920929
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 0.8500000238418579
   },
   {
    "tier": 3,
    "min": 0.8500000238418579,
    "max": 0.8999999761581421
   },
   {
    "tier": 4,
    "min": 0.8999999761581421,
    "max": 0.949999988079071
   }
  ]
 },
 "387": {
  "id": 387,
  "name": "Assassin's Dagger",
  "asset": "All Melee Skills - Assassins Dagger - More Melee Damage On Stunned Affix",
  "rarity": 0,
  "desc": "Deal {0} Melee damage against enemies who are Stunned, Withered, or Taunted",
  "nameKey": "AssassinsDaggerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.25,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.600000023841858
   },
   {
    "tier": 4,
    "min": 1.600000023841858,
    "max": 1.7000000476837158
   }
  ]
 },
 "388": {
  "id": 388,
  "name": "Phantom Spear",
  "asset": "Jaguar Spear - Phantom Spear - Kills Summons Hounds",
  "rarity": 0,
  "desc": "Hits with Jaguar Spear summon a Phantom that uses Carcará Dive into nearby enemies, dealing {0} of the original damage as Physical Melee Area-of-Effect and scaling with Summon damage (Cooldown: {1}s)",
  "nameKey": "PhantomSpearUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 2.299999952316284
   },
   {
    "tier": 2,
    "min": 2.299999952316284,
    "max": 2.5999999046325684
   },
   {
    "tier": 3,
    "min": 2.5999999046325684,
    "max": 2.9000000953674316
   },
   {
    "tier": 4,
    "min": 2.9000000953674316,
    "max": 3.200000047683716
   }
  ]
 },
 "389": {
  "id": 389,
  "name": "Infested Weapon",
  "asset": "Summon Marksmen - Infested Weapon - Switch to Repeater",
  "rarity": 0,
  "desc": "Phantom Marksmen now shoot Repeater instead. Their damage is reduced to {0}, multiplied by Repeater damage. Delay between attacks is doubled.",
  "nameKey": "InfestedWeaponUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.25,
    "max": 0.30000001192092896
   },
   {
    "tier": 2,
    "min": 0.30000001192092896,
    "max": 0.3400000035762787
   },
   {
    "tier": 3,
    "min": 0.3400000035762787,
    "max": 0.3799999952316284
   },
   {
    "tier": 4,
    "min": 0.3799999952316284,
    "max": 0.41999998688697815
   }
  ]
 },
 "390": {
  "id": 390,
  "name": "Infection",
  "asset": "All Skills - Infection - Bleed Last Longer on Blighted Affix",
  "rarity": 0,
  "desc": "Bleed lasts {0} longer if applied on Blighted enemies",
  "nameKey": "InfectionUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 2,
    "min": 1.399999976158142,
    "max": 1.4500000476837158
   },
   {
    "tier": 3,
    "min": 1.4500000476837158,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.5499999523162842
   }
  ]
 },
 "391": {
  "id": 391,
  "name": "The Crossing",
  "asset": "Slow Time - The Crossing - Slow Time Bleeds",
  "rarity": 0,
  "desc": "Enemies inside Slow Time receive a stack of Bleed every {0} seconds",
  "nameKey": "TheCrossingUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.5,
    "max": 0.44999998807907104
   },
   {
    "tier": 2,
    "min": 0.44999998807907104,
    "max": 0.4000000059604645
   },
   {
    "tier": 3,
    "min": 0.4000000059604645,
    "max": 0.3499999940395355
   },
   {
    "tier": 4,
    "min": 0.3499999940395355,
    "max": 0.30000001192092896
   }
  ]
 },
 "392": {
  "id": 392,
  "name": "Infested Skull",
  "asset": "Shadow Dash - Infested Skull - Consume Blight",
  "rarity": 0,
  "desc": "Hits with Shadow Dash on Blighted enemies consume the Blight to explode, dealing {0} of its damage as Plague. Withered enemies cause a much bigger explosion",
  "nameKey": "InfestedSkullUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.699999988079071,
    "max": 0.8999999761581421
   },
   {
    "tier": 2,
    "min": 0.8999999761581421,
    "max": 1.100000023841858
   },
   {
    "tier": 3,
    "min": 1.100000023841858,
    "max": 1.2999999523162842
   },
   {
    "tier": 4,
    "min": 1.2999999523162842,
    "max": 1.5
   }
  ]
 },
 "393": {
  "id": 393,
  "name": "Soldier's Holster",
  "asset": "All Marksman Skills - Soldiers Holster - No Movement Penalty for Marksman Affix",
  "rarity": 0,
  "desc": "Using Marksman skills does not slow you down",
  "nameKey": "SoldiersHolsterUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "394": {
  "id": 394,
  "name": "Plague Bullets",
  "asset": "Split Shot - Plague Bullets - Plague Conversion and Ricochet Affix",
  "rarity": 0,
  "desc": "Split Shot is converted to Plague and deals {0} damage. Shots ricochet {1} times, but cannot Pierce",
  "nameKey": "PlagueBulletsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.600000023841858
   }
  ]
 },
 "396": {
  "id": 396,
  "name": "Lone Quill",
  "asset": "Repeater - Lone Quill - Chance to Shoot Quills Affix",
  "rarity": 2,
  "desc": "Repeater shots have a {0} chance to also shoot a Veil of Quills projectile",
  "nameKey": "LoneQuillUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.30000001192092896,
    "max": 0.4000000059604645
   },
   {
    "tier": 2,
    "min": 0.4000000059604645,
    "max": 0.47999998927116394
   },
   {
    "tier": 3,
    "min": 0.47999998927116394,
    "max": 0.5199999809265137
   },
   {
    "tier": 4,
    "min": 0.5199999809265137,
    "max": 0.6000000238418579
   }
  ]
 },
 "397": {
  "id": 397,
  "name": "Anhangá's Horn",
  "asset": "All Skills - Anhangas Horns - Blighted Enemies Miss Affix",
  "rarity": 2,
  "desc": "Blighted enemies have {0} chance to Miss with their attacks",
  "nameKey": "AnhangasHornUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.10000000149011612,
    "max": 0.11999999731779099
   },
   {
    "tier": 2,
    "min": 0.11999999731779099,
    "max": 0.14000000059604645
   },
   {
    "tier": 3,
    "min": 0.14000000059604645,
    "max": 0.15000000596046448
   },
   {
    "tier": 4,
    "min": 0.15000000596046448,
    "max": 0.1599999964237213
   }
  ]
 },
 "398": {
  "id": 398,
  "name": "Blood Dagger",
  "asset": "All Skills - Blood Dagger - Double Bleed With No Crit Affix",
  "rarity": 2,
  "desc": "Bleed damage {0}. Bleed Duration {1}.",
  "nameKey": "BloodDaggerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 5.0,
    "max": 7.0
   },
   {
    "tier": 2,
    "min": 7.0,
    "max": 9.0
   },
   {
    "tier": 3,
    "min": 9.0,
    "max": 11.0
   },
   {
    "tier": 4,
    "min": 11.0,
    "max": 13.0
   }
  ]
 },
 "399": {
  "id": 399,
  "name": "Brass Knuckles",
  "asset": "All Skills - Brass Knuckles - Life Full Melee Damage Affix",
  "rarity": 0,
  "desc": "When your Life is full, gain +1 stack of {0} Melee Damage every {1} seconds (max {2}.) Lose all stacks if your Life is not full",
  "nameKey": "BrassKnucklesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.11999999731779099,
    "max": 0.1599999964237213
   },
   {
    "tier": 2,
    "min": 0.1599999964237213,
    "max": 0.1899999976158142
   },
   {
    "tier": 3,
    "min": 0.1899999976158142,
    "max": 0.2199999988079071
   },
   {
    "tier": 4,
    "min": 0.2199999988079071,
    "max": 0.23999999463558197
   }
  ]
 },
 "400": {
  "id": 400,
  "name": "Crimson Flower",
  "asset": "All Skills - Crimson Flower - Fire Damage No Crits Affix",
  "rarity": 0,
  "desc": "Gain a stack of {0} Fire damage each second (max {1} stacks.) Lose all stacks when you deal Critical damage",
  "nameKey": "CrimsonFlowerUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07500000298023224,
    "max": 0.09000000357627869
   },
   {
    "tier": 2,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   },
   {
    "tier": 3,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   },
   {
    "tier": 4,
    "min": 0.10999999940395355,
    "max": 0.11999999731779099
   }
  ]
 },
 "401": {
  "id": 401,
  "name": "Goat's Eye",
  "asset": "All Skills - Olho de Cabra - Chance to Instantly Stun Affix",
  "rarity": 2,
  "desc": "Full-Life enemies have {0} chance to be instantly Stunned when taking Physical damage",
  "nameKey": "OlhoDeCabraUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.4000000059604645,
    "max": 0.5
   },
   {
    "tier": 2,
    "min": 0.5,
    "max": 0.6000000238418579
   },
   {
    "tier": 3,
    "min": 0.6000000238418579,
    "max": 0.6499999761581421
   },
   {
    "tier": 4,
    "min": 0.6499999761581421,
    "max": 0.699999988079071
   }
  ]
 },
 "402": {
  "id": 402,
  "name": "Yaci's Pipe",
  "asset": "All Skills - Yacis Pipe - All Skill Areas Affix",
  "rarity": 2,
  "desc": "All Skill areas are increased by {0}",
  "nameKey": "YacisPipeUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.20000000298023224,
    "max": 0.23999999463558197
   },
   {
    "tier": 2,
    "min": 0.23999999463558197,
    "max": 0.25999999046325684
   },
   {
    "tier": 3,
    "min": 0.25999999046325684,
    "max": 0.2800000011920929
   },
   {
    "tier": 4,
    "min": 0.2800000011920929,
    "max": 0.30000001192092896
   }
  ]
 },
 "403": {
  "id": 403,
  "name": "Artillery Manual",
  "asset": "Bombardment - Artillery Manual - Bombardment Exposed Affix",
  "rarity": 2,
  "desc": "Enemies hit by Bombardment are Exposed (take +30%[x] damage from all sources) for {0} seconds",
  "nameKey": "ArtilleryManualUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 2.0,
    "max": 3.0
   },
   {
    "tier": 2,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 3,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 4,
    "min": 5.0,
    "max": 6.0
   }
  ]
 },
 "404": {
  "id": 404,
  "name": "Spyglass",
  "asset": "Bombardment - Spyglass - Extra Damage vs Ailments Affix",
  "rarity": 0,
  "desc": "Bombardment deals {0} damage against Bleeding enemies, {0} damage against Ignited enemies, {0} damage against Shocked enemies and {0} damage against Blighted enemies",
  "nameKey": "SpyglassUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 2,
    "min": 1.2999999523162842,
    "max": 1.399999976158142
   },
   {
    "tier": 3,
    "min": 1.399999976158142,
    "max": 1.5
   },
   {
    "tier": 4,
    "min": 1.5,
    "max": 1.600000023841858
   }
  ]
 },
 "405": {
  "id": 405,
  "name": "Skull of the Carcará",
  "asset": "Carcara Dive - Skull of the Carcara - Explode Bleeding Affix",
  "rarity": 2,
  "desc": "Carcará Dive hits on Bleeding enemies deal {0} of all pending Bleed damage as a small Physical explosion. Consumes all Bleed stacks on the enemy.",
  "nameKey": "SkullOfTheCarcaraUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.75,
    "max": 0.800000011920929
   },
   {
    "tier": 2,
    "min": 0.800000011920929,
    "max": 0.8600000143051147
   },
   {
    "tier": 3,
    "min": 0.8600000143051147,
    "max": 0.9200000166893005
   },
   {
    "tier": 4,
    "min": 0.9200000166893005,
    "max": 1.0
   }
  ]
 },
 "406": {
  "id": 406,
  "name": "Wild Dog Fang",
  "asset": "Holy Rosary - Wild Dog Fangs - Hits Cull Life Affix",
  "rarity": 2,
  "desc": "Holy Rosary hits on Full-Life enemies remove {0} of their Life",
  "nameKey": "WildDogFangUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.07000000029802322,
    "max": 0.07999999821186066
   },
   {
    "tier": 2,
    "min": 0.07999999821186066,
    "max": 0.09000000357627869
   },
   {
    "tier": 3,
    "min": 0.09000000357627869,
    "max": 0.10000000149011612
   },
   {
    "tier": 4,
    "min": 0.10000000149011612,
    "max": 0.10999999940395355
   }
  ]
 },
 "407": {
  "id": 407,
  "name": "Tiriri's Cachaça",
  "asset": "Split Shot - Tiriris Cachaca - Stacks of Ignite Damage Affix",
  "rarity": 2,
  "desc": "Hits with Split Shot give a stack of Cachaça for {0} seconds (max {2}). Each stack of Cachaça increases Ignite damage by {1}",
  "nameKey": "TiririsCachacaUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 3.0,
    "max": 4.0
   },
   {
    "tier": 2,
    "min": 4.0,
    "max": 5.0
   },
   {
    "tier": 3,
    "min": 5.0,
    "max": 6.0
   },
   {
    "tier": 4,
    "min": 6.0,
    "max": 7.0
   }
  ]
 },
 "408": {
  "id": 408,
  "name": "Worker's Gloves",
  "asset": "Summon Brute - Workers Gloves - Melee Damage Stacks Affix",
  "rarity": 2,
  "desc": "Brute gives a stack of {0} Melee Damage to you for {1} seconds when he hits enemies (max {2})",
  "nameKey": "WorkersGlovesUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.100000023841858,
    "max": 1.149999976158142
   },
   {
    "tier": 2,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 3,
    "min": 1.2000000476837158,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.2999999523162842
   }
  ]
 },
 "409": {
  "id": 409,
  "name": "Trusty Bible",
  "asset": "Summon Marksmen - Trusty Bible - Chance to Cast On Kill Affix",
  "rarity": 2,
  "desc": "You have a {0} chance to summon a Phantom Marksman on kill",
  "nameKey": "TrustyBibleUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.14000000059604645,
    "max": 0.18000000715255737
   },
   {
    "tier": 2,
    "min": 0.18000000715255737,
    "max": 0.2199999988079071
   },
   {
    "tier": 3,
    "min": 0.2199999988079071,
    "max": 0.23999999463558197
   },
   {
    "tier": 4,
    "min": 0.23999999463558197,
    "max": 0.2800000011920929
   }
  ]
 },
 "410": {
  "id": 410,
  "name": "Infested Cross",
  "asset": "The Old Bell - Infested Cross - Damage for Bleed Stacks Affix",
  "rarity": 2,
  "desc": "Old Bell deals {0} damage for each Bleed stack on the target",
  "nameKey": "InfestedCrossUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.1699999570846558,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.225000023841858
   },
   {
    "tier": 3,
    "min": 1.225000023841858,
    "max": 1.25
   },
   {
    "tier": 4,
    "min": 1.25,
    "max": 1.274999976158142
   }
  ]
 },
 "411": {
  "id": 411,
  "name": "Cloak of Storms",
  "asset": "Tupas Wrath - Cloak of Storms - Cast on Life Lost Affix",
  "rarity": 2,
  "desc": "Automatically cast Tupã's Wrath when you lose Life or take damage. Gain up to {0} bonus to Lightning damage, proportional to your missing Life percentage.",
  "nameKey": "CloakOfStormsUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 180.0,
    "max": 220.0
   },
   {
    "tier": 2,
    "min": 220.0,
    "max": 260.0
   },
   {
    "tier": 3,
    "min": 260.0,
    "max": 300.0
   },
   {
    "tier": 4,
    "min": 300.0,
    "max": 350.0
   }
  ]
 },
 "412": {
  "id": 412,
  "name": "Feathered Bone",
  "asset": "Veil of Quills - Feathered Bone - No Homing and Ailment Damage Affix",
  "rarity": 2,
  "desc": "Veil of Quills no longer home in on enemies. Gain {0} ailment damage for each enemy hit by Veil of Quills for {1} seconds (max {2} stacks)",
  "nameKey": "FeatheredBoneUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0399999618530273,
    "max": 1.0499999523162842
   },
   {
    "tier": 2,
    "min": 1.0499999523162842,
    "max": 1.059999942779541
   },
   {
    "tier": 3,
    "min": 1.059999942779541,
    "max": 1.0700000524520874
   },
   {
    "tier": 4,
    "min": 1.0700000524520874,
    "max": 1.0800000429153442
   }
  ]
 },
 "413": {
  "id": 413,
  "name": "Crimson Necklace",
  "asset": "All Skills - Crimson Necklace - Physical to Fire Conversion Affix",
  "rarity": 0,
  "desc": "All of your Physical damage and Physical damage modifiers are converted to Fire ",
  "nameKey": "CrimsonNecklaceUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "414": {
  "id": 414,
  "name": "Propaganda",
  "asset": "All Skills - Propaganda - Description Affix",
  "rarity": 2,
  "desc": "Contains 2 Corrupted Affixes",
  "nameKey": "PropagandaUniqueRelicName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "415": {
  "id": 415,
  "name": "Hunting",
  "asset": "Jaguar Spear - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Jaguar Spear deals {0} damage but costs 50% more Mana",
  "nameKey": "JaguarSpearDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2860000133514404
   },
   {
    "tier": 3,
    "min": 1.2860000133514404,
    "max": 1.371000051498413
   },
   {
    "tier": 4,
    "min": 1.371000051498413,
    "max": 1.4500000476837158
   }
  ]
 },
 "416": {
  "id": 416,
  "name": "Redeemer",
  "asset": "Lead Sermon - Rare - Increased Damage and ManaCost Affix",
  "rarity": 1,
  "desc": "Lead Sermon deals {0} damage but costs 50% more Mana",
  "nameKey": "LeadSermonDamageManaCostAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2860000133514404
   },
   {
    "tier": 3,
    "min": 1.2860000133514404,
    "max": 1.371000051498413
   },
   {
    "tier": 4,
    "min": 1.371000051498413,
    "max": 1.4500000476837158
   }
  ]
 },
 "417": {
  "id": 417,
  "name": "Thundering",
  "asset": "Tupas Wrath - Rare - Mana to Damage Affix",
  "rarity": 1,
  "desc": "Tupã's Wrath damage is increased by {1} of Current Mana (maximum bonus is {0})",
  "nameKey": "TupasWrathDamagePerManaAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 60.0,
    "max": 70.0
   },
   {
    "tier": 2,
    "min": 70.0,
    "max": 85.0
   },
   {
    "tier": 3,
    "min": 85.0,
    "max": 100.0
   },
   {
    "tier": 4,
    "min": 100.0,
    "max": 115.0
   }
  ]
 },
 "418": {
  "id": 418,
  "name": "Trickster's",
  "asset": "All Skills - Rare - Spell Damage vs Stunned and Shocked Affix",
  "rarity": 1,
  "desc": "Spells deal {0} damage against Stunned enemies\nSpells deal {0} damage against Shocked enemies",
  "nameKey": "SpellDamageVsStunShockAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2999999523162842
   },
   {
    "tier": 3,
    "min": 1.25,
    "max": 1.399999976158142
   },
   {
    "tier": 4,
    "min": 1.399999976158142,
    "max": 1.5
   }
  ]
 },
 "419": {
  "id": 419,
  "name": "Armory",
  "asset": "Lead Sermon - Rare - Max Ammo Affix",
  "rarity": 1,
  "desc": "Lead Sermon gains {0} maximum ammo",
  "nameKey": "LeadSermonMaxAmmoAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 2,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 3,
    "min": 1.0,
    "max": 1.0
   },
   {
    "tier": 4,
    "min": 1.0,
    "max": 1.0
   }
  ]
 },
 "420": {
  "id": 420,
  "name": "Flaming",
  "asset": "All Skills - Rare - Additional Fire Damage On Ignite Affix",
  "rarity": 1,
  "desc": "Enemies take an extra {0} of your base damage as Fire damage when taking Ignite damage",
  "nameKey": "IgniteExtraDamageAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.75,
    "max": 1.0499999523162842
   },
   {
    "tier": 2,
    "min": 1.0499999523162842,
    "max": 1.5
   },
   {
    "tier": 3,
    "min": 1.5,
    "max": 1.9500000476837158
   },
   {
    "tier": 4,
    "min": 1.9500000476837158,
    "max": 2.4000000953674316
   }
  ]
 },
 "421": {
  "id": 421,
  "name": "Ashen",
  "asset": "Holy Fire - Rare - Increased Damage less Crit Affix",
  "rarity": 1,
  "desc": "Holy Fire deals {0} damage but has {1} Critical Chance",
  "nameKey": "HolyFireDamageCritChanceAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.159999966621399,
    "max": 1.2200000286102295
   },
   {
    "tier": 2,
    "min": 1.2200000286102295,
    "max": 1.2860000133514404
   },
   {
    "tier": 3,
    "min": 1.2860000133514404,
    "max": 1.371000051498413
   },
   {
    "tier": 4,
    "min": 1.371000051498413,
    "max": 1.4500000476837158
   }
  ]
 },
 "422": {
  "id": 422,
  "name": "Trapper's",
  "asset": "Cilada - Rare - Additional Damage Affix",
  "rarity": 1,
  "desc": "Enemies trapped by Cilada take {0} damage",
  "nameKey": "CiladaDamageTakenAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 1.149999976158142,
    "max": 1.2000000476837158
   },
   {
    "tier": 2,
    "min": 1.2000000476837158,
    "max": 1.2599999904632568
   },
   {
    "tier": 3,
    "min": 1.2599999904632568,
    "max": 1.3300000429153442
   },
   {
    "tier": 4,
    "min": 1.3300000429153442,
    "max": 1.399999976158142
   }
  ]
 },
 "423": {
  "id": 423,
  "name": "Blackened",
  "asset": "Holy Fire - Rare - Hits Give Ailment Vulnerability Affix",
  "rarity": 1,
  "desc": "Enemies hit by Holy Fire have {0} reduced resistance to Ailments for {1} seconds",
  "nameKey": "HolyFireAilmentVulnerabilityAffixName",
  "ranges": [
   {
    "tier": 1,
    "min": 0.8399999737739563,
    "max": 0.7799999713897705
   },
   {
    "tier": 2,
    "min": 0.7799999713897705,
    "max": 0.7139999866485596
   },
   {
    "tier": 3,
    "min": 0.7139999866485596,
    "max": 0.6290000081062317
   },
   {
    "tier": 4,
    "min": 0.6290000081062317,
    "max": 0.550000011920929
   }
  ]
 },
 "425": {
  "id": 425,
  "name": "Bottle of Oil",
  "asset": "All Skills - Bottle of Oil - Physical Damage Oiled Affix",
  "rarity": 2,
  "desc": "Physical damage causes enemies to be Oiled for {0} seconds (Fire damage instantly Ignites Oiled Enemies, dealing Ignite damage 3 times faster).",
  "nameKey": "BottleOfOilUniqueRelicName",
  "ranges": []
 },
 "428": {
  "id": 428,
  "name": "Blessed Speartip",
  "asset": "Jaguar Spear - Blessed Speartip - Deals damage for Each Ailment Affix",
  "rarity": 2,
  "desc": "Jaguar Spear deals +{0} damage for each unique Ailment on the target",
  "nameKey": "BlessedSpeartipUniqueRelicName",
  "ranges": []
 },
 "429": {
  "id": 429,
  "name": "Divine Guns",
  "asset": "Six Shooter - Divine Guns - Converts to Fire Affix",
  "rarity": 2,
  "desc": "Converts Lead Sermon's damage to Fire and applies Divine Retribution on hit. Igniting affected enemies transforms Divine Retribution into Divine Ire, reducing their Lightning Resistance by {0} for {1} seconds.",
  "nameKey": "DivineGunsUniqueRelicName",
  "ranges": []
 },
 "430": {
  "id": 430,
  "name": "Thunderstorm Umbrella",
  "asset": "Tupas Wrath - Umbrella - Single Line Shot Affix",
  "rarity": 2,
  "desc": "Tupa's Wrath Projectiles are shot in a straight line, dealing {0} of the original damage.",
  "nameKey": "ThunderstormUmbrellaUniqueRelicName",
  "ranges": []
 },
 "431": {
  "id": 431,
  "name": "Resonating Wand",
  "asset": "Holy Fire - Resonating Wand - Lightning Damage Area Affix",
  "rarity": 2,
  "desc": "Holy Fire creates a Resonating Area attached to the first enemy hit, dealing {0} of the skill's damage as Lightning Damage over Time for {1} seconds. Only one Resonating Area can be active at a time.",
  "nameKey": "ResonatingWandUniqueRelicName",
  "ranges": []
 },
 "432": {
  "id": 432,
  "name": "Divine Coin",
  "asset": "Carcara Dive - Divine Coin - Speed or Might Affix",
  "rarity": 2,
  "desc": "Using Carcará Dive grants you Speed of Carcará ({0} Movement Speed) or Might of Carcará ({0} Damage) for 4 seconds. The same effect can stack up to 3 times, but only one effect can be active at once.",
  "nameKey": "DivineCoinUniqueRelicName",
  "ranges": []
 },
 "433": {
  "id": 433,
  "name": "Penitence of a Thousand Thorns",
  "asset": "Cilada - Penitence of a Thousand Thorns - Penitence Stack Affix",
  "rarity": 2,
  "desc": "Enemies hit by Cilada gain a stack of Penitence (max. 10). Each stack reduces their Bleed and Ignite Resistances by {0} for 5 seconds.",
  "nameKey": "PenitenceThornsUniqueRelicName",
  "ranges": []
 },
 "434": {
  "id": 434,
  "name": "Manifested Miracle of Fury",
  "asset": "Manifested Miracle - Fury Key Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleRedDevotionRelicName",
  "ranges": []
 },
 "435": {
  "id": 435,
  "name": "Manifested Miracle of Discipline",
  "asset": "Manifested Miracle - Discipline Key Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleGreenDevotionRelicName",
  "ranges": []
 },
 "436": {
  "id": 436,
  "name": "Manifested Miracle of Faith",
  "asset": "Manifested Miracle - Faith Key Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleBlueDevotionRelicName",
  "ranges": []
 },
 "437": {
  "id": 437,
  "name": "Manifested Miracle of Doctrine",
  "asset": "Manifested Miracle - Doctrine Key Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleRedBlueDevotionRelicName",
  "ranges": []
 },
 "438": {
  "id": 438,
  "name": "Manifested Miracle of Mastery",
  "asset": "Manifested Miracle - Mastery Key Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleGreenRedDevotionRelicName",
  "ranges": []
 },
 "439": {
  "id": 439,
  "name": "Manifested Miracle of Brilliance",
  "asset": "Manifested Miracle - Brilliance Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleGreenBlueDevotionRelicName",
  "ranges": []
 },
 "440": {
  "id": 440,
  "name": "Manifested Miracle of Wisdom",
  "asset": "Manifested Miracle - Wisdom Node - Relic Affix Definition",
  "rarity": 2,
  "desc": "",
  "nameKey": "ManifestedMiracleNeutralDevotionRelicName",
  "ranges": []
 },
 "441": {
  "id": 441,
  "name": "Book of Ghost Tales",
  "asset": "All Skills - Ghost Tales - Overcritical Lightning Damage Affix",
  "rarity": 2,
  "desc": "Lightning hits that you do yourself are no longer capped at 100% Critical Chance. Any critical chance beyond 100% gives you additional chance of applying {0} of your critical damage, with no limit, but with diminishing returns.",
  "nameKey": "BookOfGhostTalesUniqueRelicName",
  "ranges": []
 },
 "442": {
  "id": 442,
  "name": "Captain's Broken Wheel",
  "asset": "Shadow Dash - Captains Broken Wheel - Flicker Strike Affix",
  "rarity": 2,
  "desc": "Shadow Dash Damage is converted to Lightning. On use, it consumes an Agility Orb to teleport to the nearest enemy before activating the Dash (maximum range of {0} meters).",
  "nameKey": "CaptainsBrokenWheelUniqueRelicName",
  "ranges": []
 },
 "443": {
  "id": 443,
  "name": "The King's Potato",
  "asset": "Repeater - Kings Potato - Speed Buff Affix",
  "rarity": 2,
  "desc": "Gain 1 stack of Potato King's Grace each second Repeater remains unused while equipped on your Skill Bar (max {0} stacks). Each stack grants {1} Movement Speed. Using Repeater removes all stacks.",
  "nameKey": "TheKingsPotatoUniqueRelicName",
  "ranges": []
 }
};
export const AFFIX_LIST: AffixDef[] = Object.values(AFFIXES).sort((a,b)=>a.id-b.id);

export interface CurrencyDef { id: number; name: string; description: string }
export const CURRENCIES: CurrencyDef[] = [{"id": 0, "name": "Tool of Tinkering", "description": "Replaces a Relic's affix, chosen at random, with a different one."}, {"id": 1, "name": "Tool of Enhancement", "description": "Upgrades a Common Relic, transforming it into a Magic Relic."}, {"id": 2, "name": "Greater Tool of Enhancement", "description": "Upgrades a Magic Relic, transforming it into a Rare Relic. \n\nDifferent Relic sizes can roll different Rare affixes."}, {"id": 3, "name": "Tool of Locksmithing", "description": "Locks a random regular affix on a Relic. Locked affixes cannot be removed or replaced by any Tool.\n\nIf the Relic already has a locked affix, it is unlocked, and another random affix is locked instead."}, {"id": 4, "name": "Imbued Tool of Fury", "description": "Imbues a Relic with an implicit Fury affix. If the Relic already has an Imbued implicit, it replaces it.\n\nDifferent Relic sizes can roll different Imbued implicits."}, {"id": 5, "name": "Imbued Tool of Faith", "description": "Imbues a Relic with an implicit Faith affix. If the Relic already has an Imbued implicit, it replaces it.\n\nDifferent Relic sizes can roll different Imbued implicits."}, {"id": 6, "name": "Imbued Tool of Discipline", "description": "Imbues a Relic with an implicit Discipline affix. If the Relic already has an Imbued implicit, it replaces it.\n\nDifferent Relic sizes can roll different Imbued implicits."}, {"id": 7, "name": "Corrupted Tool", "description": "Unpredictably modifies a Relic, making it Corrupted aftwards.\n\nThe power of Corruption is fickle, bestowing triumph and tragedy in equal measure.\n\nCorrupted Relics cannot be modified by any Tools."}, {"id": 8, "name": "Divine Tool", "description": "Blesses a Relic with divinity, Improving the values of all its affixes by a random margin.\n\nRelic affixes upgraded with Divine Tools can go beyond what would normally be their maximum value, up to 20%"}];

export interface GearDef { id: number; name: string; tier: number; slot: number; asset: string }
export const GEAR: GearDef[] = [{"id": 0, "name": "Trinket of Aptitude I", "tier": 1, "slot": 8, "asset": "Pants_BasicT1"}, {"id": 1, "name": "Trinket of Power I", "tier": 1, "slot": 0, "asset": "Weapon_BasicT1"}, {"id": 2, "name": "Trinket of Precision I", "tier": 1, "slot": 1, "asset": "RingLeft_BasicT1"}, {"id": 3, "name": "Trinket of Swiftness I", "tier": 1, "slot": 7, "asset": "Bracers_BasicT1"}, {"id": 4, "name": "Trinket of Health I", "tier": 1, "slot": 3, "asset": "Armor_BasicT1"}, {"id": 5, "name": "Trinket of Mobility I", "tier": 1, "slot": 6, "asset": "Boots_BasicT1"}, {"id": 6, "name": "Trinket of Fury I", "tier": 1, "slot": 2, "asset": "RingRight_BasicT1"}, {"id": 7, "name": "Trinket of Faith I", "tier": 1, "slot": 10, "asset": "Trinket_BasicT1"}, {"id": 9, "name": "Worn Jacket", "tier": 1, "slot": 3, "asset": "Act1_Armor_BlessedT1"}, {"id": 11, "name": "Worn Sandals", "tier": 1, "slot": 6, "asset": "Act1_Boots_BlessedT1"}, {"id": 13, "name": "Worn Belt", "tier": 1, "slot": 7, "asset": "Act1_Bracers_BlessedT1"}, {"id": 15, "name": "Worn Pants", "tier": 1, "slot": 8, "asset": "Act1_Pants_BlessedT1"}, {"id": 17, "name": "Old Ring (Left)", "tier": 1, "slot": 1, "asset": "Act1_RingLeft_BlessedT1"}, {"id": 19, "name": "Old Ring (Right)", "tier": 1, "slot": 2, "asset": "Act1_RingRight_BlessedT1"}, {"id": 21, "name": "Wooden Rosary", "tier": 1, "slot": 10, "asset": "Act1_Trinket_BlessedT1"}, {"id": 23, "name": "Rusty Revolver", "tier": 1, "slot": 0, "asset": "Act1_Weapon_BlessedT1"}, {"id": 24, "name": "Trinket of Health II", "tier": 2, "slot": 3, "asset": "Armor_BasicT2"}, {"id": 25, "name": "Trinket of Health III", "tier": 3, "slot": 3, "asset": "Armor_BasicT3"}, {"id": 26, "name": "Trinket of Mobility II", "tier": 2, "slot": 6, "asset": "Boots_BasicT2"}, {"id": 27, "name": "Trinket of Mobility III", "tier": 3, "slot": 6, "asset": "Boots_BasicT3"}, {"id": 28, "name": "Trinket of Swiftness II", "tier": 2, "slot": 7, "asset": "Bracers_BasicT2"}, {"id": 29, "name": "Trinket of Swiftness III", "tier": 3, "slot": 7, "asset": "Bracers_BasicT3"}, {"id": 30, "name": "Trinket of Aptitude II", "tier": 2, "slot": 8, "asset": "Pants_BasicT2"}, {"id": 31, "name": "Trinket of Aptitude III", "tier": 3, "slot": 8, "asset": "Pants_BasicT3"}, {"id": 32, "name": "Trinket of Precision II", "tier": 2, "slot": 1, "asset": "RingLeft_BasicT2"}, {"id": 33, "name": "Trinket of Precision III", "tier": 3, "slot": 1, "asset": "RingLeft_BasicT3"}, {"id": 34, "name": "Trinket of Fury II", "tier": 2, "slot": 2, "asset": "RingRight_BasicT2"}, {"id": 35, "name": "Trinket of Fury III", "tier": 3, "slot": 2, "asset": "RingRight_BasicT3"}, {"id": 36, "name": "Trinket of Faith II", "tier": 2, "slot": 10, "asset": "Trinket_BasicT2"}, {"id": 37, "name": "Trinket of Faith III", "tier": 3, "slot": 10, "asset": "Trinket_BasicT3"}, {"id": 38, "name": "Trinket of Power II", "tier": 2, "slot": 0, "asset": "Weapon_BasicT2"}, {"id": 39, "name": "Trinket of Power III", "tier": 3, "slot": 0, "asset": "Weapon_BasicT3"}, {"id": 40, "name": "Worn Jacket", "tier": 2, "slot": 3, "asset": "Act1_Armor_BlessedT2"}, {"id": 41, "name": "Act2_Armor_BlessedT3", "tier": 3, "slot": 3, "asset": "Act2_Armor_BlessedT3"}, {"id": 42, "name": "Worn Sandals", "tier": 2, "slot": 6, "asset": "Act1_Boots_BlessedT2"}, {"id": 43, "name": "Act2_Boots_BlessedT3", "tier": 3, "slot": 6, "asset": "Act2_Boots_BlessedT3"}, {"id": 44, "name": "Worn Belt", "tier": 2, "slot": 7, "asset": "Act1_Bracers_BlessedT2"}, {"id": 45, "name": "Act2_Bracers_BlessedT3", "tier": 3, "slot": 7, "asset": "Act2_Bracers_BlessedT3"}, {"id": 46, "name": "Worn Pants", "tier": 2, "slot": 8, "asset": "Act1_Pants_BlessedT2"}, {"id": 47, "name": "Act2_Pants_BlessedT3", "tier": 3, "slot": 8, "asset": "Act2_Pants_BlessedT3"}, {"id": 48, "name": "Old Ring (Left)", "tier": 2, "slot": 1, "asset": "Act1_RingLeft_BlessedT2"}, {"id": 49, "name": "Act2_RingLeft_BlessedT3", "tier": 3, "slot": 1, "asset": "Act2_RingLeft_BlessedT3"}, {"id": 50, "name": "Old Ring (Right)", "tier": 2, "slot": 2, "asset": "Act1_RingRight_BlessedT2"}, {"id": 51, "name": "Act2_RingRight_BlessedT3", "tier": 3, "slot": 2, "asset": "Act2_RingRight_BlessedT3"}, {"id": 52, "name": "Wooden Amulet", "tier": 2, "slot": 10, "asset": "Act1_Trinket_BlessedT2"}, {"id": 53, "name": "Act2_Trinket_BlessedT3", "tier": 3, "slot": 10, "asset": "Act2_Trinket_BlessedT3"}, {"id": 54, "name": "Rusty Revolver", "tier": 2, "slot": 0, "asset": "Act1_Weapon_BlessedT2"}, {"id": 55, "name": "Act2_Weapon_BlessedT3", "tier": 3, "slot": 0, "asset": "Act2_Weapon_BlessedT3"}, {"id": 64, "name": "Act2_Armor_BlessedT4", "tier": 4, "slot": 3, "asset": "Act2_Armor_BlessedT4"}, {"id": 65, "name": "Act2_Boots_BlessedT4", "tier": 4, "slot": 6, "asset": "Act2_Boots_BlessedT4"}, {"id": 66, "name": "Act2_Bracers_BlessedT4", "tier": 4, "slot": 7, "asset": "Act2_Bracers_BlessedT4"}, {"id": 67, "name": "Act2_Pants_BlessedT4", "tier": 4, "slot": 8, "asset": "Act2_Pants_BlessedT4"}, {"id": 68, "name": "Act2_RingLeft_BlessedT4", "tier": 4, "slot": 1, "asset": "Act2_RingLeft_BlessedT4"}, {"id": 69, "name": "Act2_RingRight_BlessedT4", "tier": 4, "slot": 2, "asset": "Act2_RingRight_BlessedT4"}, {"id": 70, "name": "Act2_Trinket_BlessedT4", "tier": 4, "slot": 10, "asset": "Act2_Trinket_BlessedT4"}, {"id": 71, "name": "Act2_Weapon_BlessedT4", "tier": 4, "slot": 0, "asset": "Act2_Weapon_BlessedT4"}, {"id": 80, "name": "Act3_Armor_BlessedT5", "tier": 5, "slot": 3, "asset": "Act3_Armor_BlessedT5"}, {"id": 81, "name": "Act3_Boots_BlessedT5", "tier": 5, "slot": 6, "asset": "Act3_Boots_BlessedT5"}, {"id": 82, "name": "Act3_Bracers_BlessedT5", "tier": 5, "slot": 7, "asset": "Act3_Bracers_BlessedT5"}, {"id": 83, "name": "Act3_Pants_BlessedT5", "tier": 5, "slot": 8, "asset": "Act3_Pants_BlessedT5"}, {"id": 84, "name": "Act3_RingLeft_BlessedT5", "tier": 5, "slot": 1, "asset": "Act3_RingLeft_BlessedT5"}, {"id": 85, "name": "Act3_RingRight_BlessedT5", "tier": 5, "slot": 2, "asset": "Act3_RingRight_BlessedT5"}, {"id": 86, "name": "Act3_Trinket_BlessedT5", "tier": 5, "slot": 10, "asset": "Act3_Trinket_BlessedT5"}, {"id": 87, "name": "Act3_Weapon_BlessedT5", "tier": 5, "slot": 0, "asset": "Act3_Weapon_BlessedT5"}, {"id": 88, "name": "Act3_Armor_BlessedT6", "tier": 6, "slot": 3, "asset": "Act3_Armor_BlessedT6"}, {"id": 89, "name": "Act3_Boots_BlessedT6", "tier": 6, "slot": 6, "asset": "Act3_Boots_BlessedT6"}, {"id": 90, "name": "Act3_Bracers_BlessedT6", "tier": 6, "slot": 7, "asset": "Act3_Bracers_BlessedT6"}, {"id": 91, "name": "Act3_Pants_BlessedT6", "tier": 6, "slot": 8, "asset": "Act3_Pants_BlessedT6"}, {"id": 92, "name": "Act3_RingLeft_BlessedT6", "tier": 6, "slot": 1, "asset": "Act3_RingLeft_BlessedT6"}, {"id": 93, "name": "Act3_RingRight_BlessedT6", "tier": 6, "slot": 2, "asset": "Act3_RingRight_BlessedT6"}, {"id": 94, "name": "Act3_Trinket_BlessedT6", "tier": 6, "slot": 10, "asset": "Act3_Trinket_BlessedT6"}, {"id": 95, "name": "Act3_Weapon_BlessedT6", "tier": 6, "slot": 0, "asset": "Act3_Weapon_BlessedT6"}, {"id": 96, "name": "EndGame_Armor_BlessedT7", "tier": 7, "slot": 3, "asset": "EndGame_Armor_BlessedT7"}, {"id": 128, "name": "Act2_Helmet_BlessedT3", "tier": 3, "slot": 5, "asset": "Act2_Helmet_BlessedT3"}, {"id": 129, "name": "Act2_Helmet_BlessedT4", "tier": 4, "slot": 5, "asset": "Act2_Helmet_BlessedT4"}, {"id": 130, "name": "Old Cap", "tier": 1, "slot": 5, "asset": "Act1_Cap_BlessedT1"}, {"id": 131, "name": "Old Cap", "tier": 2, "slot": 5, "asset": "Act1_Cap_BlessedT2"}, {"id": 132, "name": "Act3_Helmet_BlessedT5", "tier": 5, "slot": 5, "asset": "Act3_Helmet_BlessedT5"}, {"id": 133, "name": "Act3_Helmet_BlessedT6", "tier": 6, "slot": 5, "asset": "Act3_Helmet_BlessedT6"}, {"id": 135, "name": "Act2_Shoulder_BlessedT3", "tier": 3, "slot": 4, "asset": "Act2_Shoulder_BlessedT3"}, {"id": 137, "name": "Act2_Shoulder_BlessedT4", "tier": 4, "slot": 4, "asset": "Act2_Shoulder_BlessedT4"}, {"id": 138, "name": "Act3_Shoulder_BlessedT5", "tier": 5, "slot": 4, "asset": "Act3_Shoulder_BlessedT5"}, {"id": 139, "name": "Act3_Shoulder_BlessedT6", "tier": 6, "slot": 4, "asset": "Act3_Shoulder_BlessedT6"}, {"id": 142, "name": "Act3_Accessory_BlessedT6", "tier": 6, "slot": 11, "asset": "Act3_Accessory_BlessedT6"}, {"id": 143, "name": "Worn Jacket", "tier": 1, "slot": 3, "asset": "EndgameAct1_Armor_BlessedT1"}, {"id": 144, "name": "Worn Sandals", "tier": 1, "slot": 6, "asset": "EndgameAct1_Boots_BlessedT1"}, {"id": 145, "name": "Worn Belt", "tier": 1, "slot": 7, "asset": "EndgameAct1_Bracers_BlessedT1"}, {"id": 146, "name": "Old Cap", "tier": 1, "slot": 5, "asset": "EndgameAct1_Cap_BlessedT1"}, {"id": 147, "name": "Worn Pants", "tier": 1, "slot": 8, "asset": "EndgameAct1_Pants_BlessedT1"}, {"id": 148, "name": "Old Ring (Left)", "tier": 1, "slot": 1, "asset": "EndgameAct1_RingLeft_BlessedT1"}, {"id": 149, "name": "Old Ring (Right)", "tier": 1, "slot": 2, "asset": "EndgameAct1_RingRight_BlessedT1"}, {"id": 150, "name": "Wooden Rosary", "tier": 1, "slot": 10, "asset": "EndgameAct1_Trinket_BlessedT1"}, {"id": 151, "name": "Rusty Revolver", "tier": 1, "slot": 0, "asset": "EndgameAct1_Weapon_BlessedT1"}, {"id": 161, "name": "Worn Jacket", "tier": 2, "slot": 3, "asset": "EndgameAct1_Armor_BlessedT2"}, {"id": 162, "name": "Worn Sandals", "tier": 2, "slot": 6, "asset": "EndgameAct1_Boots_BlessedT2"}, {"id": 163, "name": "Worn Belt", "tier": 2, "slot": 7, "asset": "EndgameAct1_Bracers_BlessedT2"}, {"id": 164, "name": "Old Cap", "tier": 2, "slot": 5, "asset": "EndgameAct1_Cap_BlessedT2"}, {"id": 165, "name": "Worn Pants", "tier": 2, "slot": 8, "asset": "EndgameAct1_Pants_BlessedT2"}, {"id": 166, "name": "Old Ring (Left)", "tier": 2, "slot": 1, "asset": "EndgameAct1_RingLeft_BlessedT2"}, {"id": 167, "name": "Old Ring (Right)", "tier": 2, "slot": 2, "asset": "EndgameAct1_RingRight_BlessedT2"}, {"id": 168, "name": "Wooden Rosary", "tier": 2, "slot": 10, "asset": "EndgameAct1_Trinket_BlessedT2"}, {"id": 169, "name": "Rusty Revolver", "tier": 2, "slot": 0, "asset": "EndgameAct1_Weapon_BlessedT2"}, {"id": 170, "name": "EndgameAct1_Shoulder_BlessedT1", "tier": 1, "slot": 4, "asset": "EndgameAct1_Shoulder_BlessedT1"}, {"id": 171, "name": "EndgameAct1_Shoulder_BlessedT2", "tier": 2, "slot": 4, "asset": "EndgameAct1_Shoulder_BlessedT2"}, {"id": 172, "name": "EndGame_Accessory_BlessedT7", "tier": 7, "slot": 11, "asset": "EndGame_Accessory_BlessedT7"}, {"id": 173, "name": "EndGame_Shoulder_BlessedT7", "tier": 7, "slot": 4, "asset": "EndGame_Shoulder_BlessedT7"}, {"id": 174, "name": "Endgame_Weapon_BlessedT7", "tier": 7, "slot": 0, "asset": "Endgame_Weapon_BlessedT7"}, {"id": 175, "name": "EndGame_Boots_BlessedT7", "tier": 7, "slot": 6, "asset": "EndGame_Boots_BlessedT7"}, {"id": 176, "name": "EndGame_Bracers_BlessedT7", "tier": 7, "slot": 7, "asset": "EndGame_Bracers_BlessedT7"}, {"id": 177, "name": "EndGame_Helmet_BlessedT7", "tier": 7, "slot": 5, "asset": "EndGame_Helmet_BlessedT7"}, {"id": 178, "name": "EndGame_RingRight_BlessedT7", "tier": 7, "slot": 2, "asset": "EndGame_RingRight_BlessedT7"}, {"id": 179, "name": "EndGame_RingLeft_BlessedT7", "tier": 7, "slot": 1, "asset": "EndGame_RingLeft_BlessedT7"}, {"id": 180, "name": "EndGame_Trinket_BlessedT7", "tier": 7, "slot": 10, "asset": "EndGame_Trinket_BlessedT7"}, {"id": 181, "name": "EndGame_Pants_BlessedT7", "tier": 7, "slot": 8, "asset": "EndGame_Pants_BlessedT7"}, {"id": 182, "name": "EndGame_Accessory_BlessedT8", "tier": 8, "slot": 11, "asset": "EndGame_Accessory_BlessedT8"}, {"id": 183, "name": "EndGame_Armor_BlessedT8", "tier": 8, "slot": 3, "asset": "EndGame_Armor_BlessedT8"}, {"id": 184, "name": "EndGame_Boots_BlessedT8", "tier": 8, "slot": 6, "asset": "EndGame_Boots_BlessedT8"}, {"id": 185, "name": "EndGame_Bracers_BlessedT8", "tier": 8, "slot": 7, "asset": "EndGame_Bracers_BlessedT8"}, {"id": 186, "name": "EndGame_Helmet_BlessedT8", "tier": 8, "slot": 5, "asset": "EndGame_Helmet_BlessedT8"}, {"id": 187, "name": "EndGame_Pants_BlessedT8", "tier": 8, "slot": 8, "asset": "EndGame_Pants_BlessedT8"}, {"id": 188, "name": "EndGame_RingLeft_BlessedT8", "tier": 8, "slot": 1, "asset": "EndGame_RingLeft_BlessedT8"}, {"id": 189, "name": "EndGame_RingRight_BlessedT8", "tier": 8, "slot": 2, "asset": "EndGame_RingRight_BlessedT8"}, {"id": 190, "name": "EndGame_Shoulder_BlessedT8", "tier": 8, "slot": 4, "asset": "EndGame_Shoulder_BlessedT8"}, {"id": 191, "name": "EndGame_Trinket_BlessedT8", "tier": 8, "slot": 10, "asset": "EndGame_Trinket_BlessedT8"}, {"id": 192, "name": "Endgame_Weapon_BlessedT8", "tier": 8, "slot": 0, "asset": "Endgame_Weapon_BlessedT8"}];
export const GEAR_MAP: Record<number, GearDef> = Object.fromEntries(GEAR.map(g => [g.id, g]));
