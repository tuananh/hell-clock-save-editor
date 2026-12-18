# Hell Clock Save Editor

An NSH (Native Shell) desktop save editor for **Hell Clock**, styled after the game's Reliquary inventory screen.

The header shows the Hell Clock logo and a GitHub icon linking to the source repository.

![Reliquary](preview/01-reliquary.png)
![Relics view](preview/10-relics-full.png)
![Relic editor](preview/02-relic-editor.png)
![Gear](preview/07-gear.png)
![Gear editor](preview/11-gear-editor.png)
![Gear tooltip](preview/19-gear-hover.png)
![Tool editor](preview/12-tool-editor.png)
![Tool tooltip](preview/13-tool-hover.png)
![Soul stone editor](preview/14-soul-editor.png)
![Relic tooltip](preview/16-relic-hover.png)
![Behavior affix tooltip](preview/18-behavior-tooltip.png)
![Implicit affix picker](preview/17-implicit-picker.png)
![Corrupted implicit affixes](preview/20-corrupted-picker.png)
![Relic catalog search](preview/05-catalog.png)
![Rarity backgrounds](preview/08-rarities.png)

## Run

```sh
cd ~/Code/hell-clock-editor
nsh run
```

That opens the GTK 4 window (or use `nsh run --target web` for the browser build). On the desktop the
editor auto-loads `PlayerSave0.json` from the Hell Clock Proton save folder when the app starts. The web
build cannot read that folder, so use **LOAD** to pick a save file there.

## Web deployment

The web build is deployed to GitHub Pages at
[tuananh.github.io/hell-clock-save-editor](https://tuananh.github.io/hell-clock-save-editor/).
Pushes to `main` run `nsh check` and `nsh test`, package the site with
`nsh package App.tsx --target web --out dist`, and deploy it with
[.github/workflows/pages.yml](.github/workflows/pages.yml).

To build the same static site locally:

```sh
nsh package App.tsx --target web --out dist
```

The site is in `dist/Hell Clock Save Editor/`; upload that directory to any static host. It works
under the GitHub Pages subpath because the page keeps its asset and module URLs relative. The web
host in `host.js` is part of the deployment and provides the browser download.

## What it edits

The save is loaded as JSON and written back preserving every field the editor does not touch.
All editor popups close with **Escape**, a click outside the panel (the topmost one first), or with their
CLOSE button.

- **Reliquary grid** — all inventory pages, 7 × 10 cells, item footprints by relic size
  (Small 1×1, Large 1×2, Exalted 2×2, Grand 1×4). Relic art is the real game art, and each card's
  background uses the game's rarity colour: Common dark grey, Magic blue, Rare gold, Unique red. Page
  tabs are labelled `Page 1`, `Page 2`, … and the tab bar follows the active page when stepping with
  the ‹ / › arrows.
- **Relics tab** — opens on the game-style character view when no relic is selected: the currently equipped
  relic loadout's 7×6 grid (at the same cell size as the Reliquary grid) with loadout tabs I / II / III on
  the right, the nine Clockmaker's Tools with their real icons and counts, and the gold/soul-stone footer.
  Selecting a relic opens the relic editor popup; the tab stays on the equipped loadout view. Hovering a
  tool shows its game tooltip (name, amount / 999, description); clicking it opens a tool editor popup for
  its amount and fragments. Clicking the soul stone count in the footer opens its editor popup. Relic cells
  show their upgrade rank as green pips.
- **Corrupted relics** — corrupted items show the game's purple corruption splatter (the
  `RelicCorruptionBackground` texture, tinted with the `UI_CorruptionRelic_Mat` color) behind the icon in both
  the Reliquary and equipped-relic views, and in the editor preview.
- **Relic tooltips** — hovering a relic in the Reliquary or the equipped view shows a game-style card:
  generated prefix/base/suffix name, size, tier, rank stars, the special affix for Rare/Unique relics,
  the common affix values at the item's rank, and any implicit affixes. Stat/status labels, percentage
  formats and rank upgrade modifiers come from the game data. Behavior-affix rows show their full game
  description; placeholders that the game fills from behavior variables are shown as `?`.
- **Relic editor popup** — opens over the app when you click a relic in either the Reliquary or the equipped
  loadout view, styled like the gear editor. Equipped relics open in the popup too, and MOVE sends a
  Reliquary item back to the grid to pick a new position.
  - Tier (1–4), rank/upgrade (0–5), rarity (Common/Magic/Rare/Unique), Divined / Corrupted flags.
  - Explicit affixes: change roll ±0.05, set to max roll (1.20), lock/unlock, remove, add any affix from the
    full 407-affix catalog.
  - Implicit affixes: add from the game's per-size, per-category pools (Fury, Faith, Discipline, Corrupted),
    inspect, and remove. Corrupted choices are labelled with their real effects, with the wiki's +1/+2
    Skill Level outcomes expanded into the game's per-skill implicit affixes.
  - Max out, max rolls, duplicate, delete.
- **Tool tooltips** — hovering any Clockmaker's Tool below the equipped loadout shows its in-game tooltip:
  the tool name, current amount / 999, and the description from the game's localization.
- **Tool editor popup** — click any Clockmaker's Tool below the equipped loadout to edit its amount
  (0–999, the game's `MaxCurrency` cap) and its fragment count (`_fragmentAmount`). Amount and fragment
  changes are applied immediately, undoable, and participate in RESET ALL and SAVE.
- **Soul stone editor popup** — click the soul stone count in the Reliquary footer to edit `save.soulStones`
  with ±1K / ±10K / ±100K and MIN steps. Changes apply immediately and participate in Undo, RESET ALL, and
  SAVE.
- **Adding relics** — searchable catalog of all 198 relic bases with filters (size, unique only), preview,
  and tier/rank/rarity/god-rolls controls. Search covers the relic name, asset, lore, size, generic/unique
  type, intrinsic affix names and descriptions, and all affix-pool names and descriptions (plus exact base
  id); multiple words must all match. Matching affix descriptions appear in full under each search result.
  In the preview, each intrinsic affix is shown in its own detail box with its affix id, name and full
  description. Affixes are filled the way the game does it: intrinsic affix, then picks from the base's
  primary/secondary pools, plus the rarity's extra affix by size.
- **Moving** — select a relic, press **MOVE** in the editor popup, then press an empty grid cell to move it
  there (the target area must fit).
- **Grid orientation** — the save stores `_position.y` from the bottom; the editor converts it for display
  (Reliquary pages and equipped-relic loadouts) and converts moves back, so layouts match the game.
- **Pages** — add/remove pages (the editor keeps `BoughtPages` in sync), switch with the tabs or the
  `‹`/`›` buttons.
- **Character tab** — save summary only (play time, runs, deaths, world tier, save version, pages). The
  Fury / Spirit / Vigor character sheet the game shows is computed at runtime from gear, relics, skills,
  skill-tree nodes, constellations and blessings; those final values are not stored in the save.
- **Gear tab** — the game-style equipment layout: Fury / Vigor / Agility / Spirit rows with the real blessed-gear icons for the 11 slots the game actually uses, plus the stash list. Hovering an equipped or stash item shows its game-style detail card: name, BLESSED + slot, tier, and the stat modifiers for its variant scaled by the roll. Clicking an item opens the same detail card in the editor, where you can change the variant, the roll multiplier (0–1) or the same-slot base/tier.
- **Safety** — every save writes a timestamped backup first (`PlayerSave0.json.bak-YYYYMMDD-HHMMSS`), Undo
  covers the last 40 edits in memory, and **RESET ALL** restores the save to the state it was loaded with
  and clears the undo history.

## Loading and saving

The default save is loaded automatically at startup from:

```
~/.local/share/Steam/steamapps/compatdata/1782460/pfx/drive_c/users/steamuser/AppData/LocalLow/Rogue Snail/Hell Clock/PlayerSave0.json
```

- **LOAD** opens the system file open dialog and loads the selected save.
- **SAVE** writes to the active save path after making a `.bak-...` copy of the existing file. A save loaded
  through LOAD has no discoverable absolute path, so the first SAVE after such a load opens the system save
  dialog; after you choose a location, later SAVE presses write there.
- **SAVE AS** opens the system save dialog; the chosen file becomes the active save for later SAVE presses
  (the chosen path must be under a granted folder).
- **Web** — **SAVE** and **SAVE AS** download the current save as `PlayerSave0.json` through the browser
  instead of writing to the game's folder. The web build uses `host.js` (configured as `web.host` in
  `nsh.json`) for that download. Restart `nsh run --target web` after changing the host module. On desktop
  the file and backup behavior above is unchanged.
- **RESET ALL** restores the save to the state it was loaded with. If you had already saved, use SAVE after
  the reset to write the original state back.

The built-in sample used by the tests is supplied through LOAD's file dialog.

`nsh.json` grants the app file-system access only to the Hell Clock save folder and its own project
directory. To save somewhere else, add that folder to `capabilities.fs.read` / `capabilities.fs.write`.
Because the app declares capabilities, it also requests `windows` (for the desktop window), `picker`,
`homeDir` and `openUrl` (for the GitHub icon in the header).

## Game data in the editor

The catalog and icons were extracted from the installed game (`Hell Clock_Data/StreamingAssets/aa`):

- 198 relic base definitions with names, sizes, intrinsic affixes and affix pools.
- 407 affix definitions with names, descriptions and per-tier roll ranges.
- 105 stat-modifier and 2 status-intensity affix formatting records (stat/status names, percentage formats
  and rank-upgrade modifiers) used by the relic tooltips; generated in `src/affixMeta.ts`.
- The four relic-size implicit affix pools, keyed by Fury / Faith / Discipline / Corrupted category, used by
  the implicit-affix picker; generated in `src/implicitData.ts`. Corrupted labels and effect text are in
  `src/corruptedText.ts`, including the game's per-skill +1/+2 Skill Level variants (the wiki lists these
  collectively as +1/+2 Skill Level). The current game data's Exalted/Grand corrupted pool also includes a
  Max Summons affix that the wiki table does not list.
- 198 relic icons, plus the 16 generic relic icons the game uses for non-unique relics by size and item tier,
  and the original relic background/frame textures, reused from the game files and
  tinted with the four rarity colours from `RelicInventoryConfig` (Common `#3a3535`, Magic `#3856a5`,
  Rare `#f9a832`, Unique `#ff4f2e`).
- 33 unique gear icons (weapon, rings, armor, helmet, boots, belt, pants, shoulders, trinket, keepsake) covering 125 gear definitions and their variants.
- All 125 gear definitions' variant stat modifiers, stat labels/formats and the Blessed rarity multiplier range; generated in `src/gearStats.ts`.
- The nine Clockmaker's Tool icons, the character portrait, and the gold/soul-stone icons used in the
  character header and the game-style Relics view.
- The roll display (`≈ value`) is computed from the affix's tier range and the saved roll value;
  the game's full stat aggregation (base stats, blessings, etc.) is not relevant to editing the save file.

## Tests

```sh
nsh check
nsh test
```

`App.test.tsx` covers rendering, the built-in sample save, the game-style Relics view, selecting a relic,
the catalog and its description/lore search, editing/maxing/duplicating, RESET ALL, moving a relic, adding an explicit or implicit affix,
the corrupted-relic overlay, corrupted implicit-affix labels/search, the gear and rarity views, equipped-relic editing, the relic editor popup, the tool count popup,
the gear editor popup and its embedded detail card, gear hover tooltips, tool hover tooltips for all nine tools, relic tooltips in both grids, the soul
stone editor, the file-dialog load path, the header GitHub link and its URL tooltip, the Character tab
summary, and Escape and outside-click dismissal of every popup.
`save.test.ts` covers writing the save file, and `positions.test.ts` covers the bottom-left grid
coordinate conversion.

## Files

```
App.tsx                 entry: window, header, panels, modals
host.js                 browser host function that downloads a save file on the web
src/state.ts            signals and all load/save/edit actions
src/save.ts             save types, placement, auto-affix generation, parsing
src/data.ts             generated relic/affix/currency/gear definitions
src/gearData.ts         generated gear definitions, slot names and gear groups
src/gearIcons.ts        generated gear icon map (by definition and variant)
src/gearStats.ts        generated gear variant stat modifiers, stat metadata and Blessed rarity range
src/affixMeta.ts        generated affix stat/status names, formats and rank-upgrade modifiers
src/implicitData.ts     generated relic-size implicit affix pools by Fury/Faith/Discipline/Corrupted category
src/corruptedText.ts    display names and effect text for corrupted implicit affixes, including per-skill levels
src/icons.ts            generated imports of relic icons and UI textures
src/ui/                 HeaderBar, InventoryPanel, DetailPanel, CatalogModal,
                        AffixModal, GearEditorModal, ToolEditorModal, SoulEditorModal,
                        RelicTooltip, shared atoms (colors, buttons, labels)
assets/relics/          198 relic icons, 16 generic relic tier icons, corruption overlay (from the game)
assets/gear/            33 gear icons (native, from the game)
assets/ui/              per-rarity item backgrounds (4 sizes × 4 rarities), logo, GitHub mark, frame,
                        soulstone, tool icon, app background
preview/                screenshots of the editor (1440×900)
```

Save schema notes are in `docs/SAVE_FORMAT.md`, and the raw ID tables are in `docs/codes/` (`relics.csv`, `affixes.csv`, `gear.csv`, `skills.csv`, `currencies.csv`).
