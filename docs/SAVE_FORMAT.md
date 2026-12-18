# Hell Clock save format (saveVersion 9)

Save file (Steam / Proton):

```
~/.local/share/Steam/steamapps/compatdata/1782460/pfx/drive_c/users/steamuser/AppData/LocalLow/Rogue Snail/Hell Clock/PlayerSave0.json
```

The same folder contains the game's own `PlayerSave0.json.bak-*` files and the `Backup/` folder.
The editor writes a new timestamped backup before every save.

## Top-level fields used by the editor

| Field | Meaning |
|---|---|
| `saveVersion` | 9 in the current game build |
| `soulStones` | Soul Stones (also shown in the game header) |
| `gameplayTime` | seconds |
| `totalRuns`, `cumulativeTotalDeaths`, `worldTier` | save summary |
| `currencySaveData._persistentData[]` | the 9 Clockmaker's Tools |
| `externalInventorySaveData.BoughtPages` | extra inventory pages bought beyond the 3 starting pages |
| `externalInventorySaveData.ItemPages[]` | one `{ Items: [] }` per Reliquary page (7×10 grid) |
| `_relicLoadoutsSaveData._loadouts[].Items[]` | equipped relic loadouts (each a 7×6 grid); `_currentIndex` is the active loadout |
| `_blessedGearLoadoutsSaveData._loadouts[]._gear[]` | equipped blessed gear |
| `_blessedGearStashData._gearData[]` | blessed gear stash |

The character's Relics tab in game shows `_relicLoadoutsSaveData._loadouts[_currentIndex].Items`; those are
the equipped relics, laid out in a 7×6 grid. The Reliquary (the separate inventory opened in the hub) is
`externalInventorySaveData.ItemPages`. The editor keeps both, and can edit equipped relics from the Relics tab.

The editor preserves every top-level field it does not explicitly change.

## Relic item

```json
{
  "_relicBaseDefinitionID": 23,
  "_eRelicRarity": 3,
  "_ascended": false,
  "_sourceRelicId": -1,
  "_upgradeLevel": 5,
  "_tier": 4,
  "_affixesData": [
    { "_relicAffixDefinitionId": 79, "_rollValue": 1.2, "_tier": 4,
      "_locked": false, "_customData": "" }
  ],
  "_implicitAffixesData": [
    { "_eImplicitAffixCategory": 3,
      "_relicAffixData": { "_relicAffixDefinitionId": 299, "_rollValue": 0.685,
                           "_tier": 1, "_locked": false, "_customData": "" } }
  ],
  "_position": { "x": 0, "y": 0 },
  "_isCorrupted": false,
  "_isDivined": true,
  "_showNotification": false
}
```

- `_relicBaseDefinitionID` — id of the relic base (see `codes/relics.csv`). Unique relics keep their name
  in the base; generic bases (`SmallRelic_Tier1_Skull`, `SmallRelic_Tier4`, …) are the sizes' normal relics.
- `_eRelicRarity` — `0 Common`, `1 Magic`, `2 Rare`, `3 Unique`.
- `_tier` — item tier `1..4`. Affixes have their own `_tier` (normally same as the item).
- `_upgradeLevel` — `0..5` (the rank stars in game).
- `_isDivined` — Divined flag; max roll is `1.2`.
- `_isCorrupted` — Corruption flag.
- `_affixesData` — explicit affixes; id plus `_rollValue` (0..1 normally, up to 1.2 for Divined items).
- `_implicitAffixesData` — implicits from Imbued Tools; `_eImplicitAffixCategory` is
  `0 FuryImbued`, `1 FaithImbued`, `2 DisciplineImbued`, `3 Corrupted`.
- `_position.x` / `.y` — grid cell of the item. Reliquary pages are **7 wide × 10 high** (`y = 0..9`);
  equipped-relic loadouts are **7 wide × 6 high** (`y = 0..5`). The save uses a **bottom-left origin**:
  `_position.y` is the item's lowest row, so an item of footprint height `h` appears at top-down row
  `gridHeight - (y + h)` (`10 - (y + h)` or `6 - (y + h)`). The editor converts this for display and
  converts clicks back when moving an item.
- `_sourceRelicId` — used by replica relics (Miracle Droplet); `-1` for normal relics.
- `_ascended`, `_showNotification` — kept as-is by the editor (`false` on new items).

### Footprints

| Base `_eRelicSize` | Size name | Footprint |
|---|---|---|
| 0 | Small | 1 × 1 |
| 1 | Large | 1 × 2 |
| 2 | Exalted | 2 × 2 |
| 3 | Grand | 1 × 4 |

## Affixes

- `_relicAffixDefinitionId` indexes `docs/codes/affixes.csv` and the app's `src/data.ts`.
- `_rollValue` is a multiplier on the affix's roll range: displayed value
  `min + (max - min) * roll`, with range looked up by affix tier.
- Affix rarity is in the CSV (`0 Common`, `1 Magic`, `2 Rare`, `3 Unique`).
- Relic bases list `intrinsic` affixes and `primary`/`secondary` pools in `src/data.ts`; the app's catalog
  uses them to auto-fill new items the way the game does.

## Other ids

| Id | Table |
|---|---|
| `_gearDefinitionHashId` | `docs/codes/gear.csv` |
| `_skillHashId` | `docs/codes/skills.csv` |
| `_currencyID` (0..8) | `docs/codes/currencies.csv` |

## Page tab counts

The game shows 3 starting pages plus `BoughtPages` bought pages. `ItemPages.length` should be
`3 + BoughtPages`; the editor keeps `BoughtPages` in sync when adding or removing empty pages.

## Gear

Blessed gear entries are not relic items:

```json
{
  "_guid": "…",
  "_gearDefinitionHashId": 40,
  "_multiplier": 0.0188,
  "_variantIndex": 0,
  "_hasNotification": false
}
```

They live in `_blessedGearLoadoutsSaveData._loadouts[]._gear[]` and `_blessedGearStashData._gearData[]`.
`_multiplier` is the gear roll (0–1); `_variantIndex` picks a variant of `_gearDefinitionHashId`.
The editor's gear popup can change the variant, the roll, and the definition (restricted to the same slot).
The stat modifiers a gear item displays are not stored in the save: they come from the chosen variant's
stat-modifier definitions, scaled by the roll through the Blessed rarity range (0.666–1.0).

## Clockmaker's Tools

The nine tools in the Relics tab's Tools tray live in `currencySaveData._persistentData[]`:

```json
{ "_currencyID": 0, "_amount": 934, "_fragmentAmount": 0 }
```

`_currencyID` indexes `docs/codes/currencies.csv` (0..8). The game's `RelicInventoryConfig.MaxCurrency`
caps `_amount` at 999; fragments use a separate `_fragmentAmount` with no display cap.
