import { RELIC_MAP, SIZE_FOOTPRINT } from "./data";

export interface AffixInstance {
  _relicAffixDefinitionId: number;
  _rollValue: number;
  _tier: number;
  _locked: boolean;
  _customData: string;
}

export interface ImplicitAffix {
  _eImplicitAffixCategory: number;
  _relicAffixData: AffixInstance;
}

export interface RelicItem {
  _relicBaseDefinitionID: number;
  _eRelicRarity: number;
  _ascended: boolean;
  _sourceRelicId: number;
  _upgradeLevel: number;
  _tier: number;
  _affixesData: AffixInstance[];
  _implicitAffixesData: ImplicitAffix[];
  _position: { x: number; y: number };
  _isCorrupted: boolean;
  _isDivined: boolean;
  _showNotification: boolean;
}

export interface ItemPage {
  Items: RelicItem[];
}

export interface CurrencyEntry {
  _currencyID: number;
  _amount: number;
  _fragmentAmount: number;
}

export interface SaveData {
  saveVersion: number;
  soulStones: number;
  externalInventorySaveData: {
    BoughtPages: number;
    ItemPages: ItemPage[];
  };
  currencySaveData?: { _persistentData: CurrencyEntry[] };
  gameplayTime?: number;
  totalRuns?: number;
  cumulativeTotalDeaths?: number;
  [key: string]: unknown;
}

export const GRID_W = 7;
export const GRID_H = 10;
/** The character's equipped-relic loadout uses a 7 × 6 grid. */
export const LOADOUT_H = 6;

export function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function footprint(baseId: number): [number, number] {
  const base = RELIC_MAP[baseId];
  if (!base) return [1, 1];
  const f = SIZE_FOOTPRINT[base.size];
  return [f[0], f[1]];
}

/**
 * The save stores each item's grid position with a bottom-left origin:
 * `_position.y` is the item's lowest row. UI code works top-down, so this
 * returns the item's top-left cell as shown in the game.
 */
export function displayPosition(item: RelicItem, gridHeight: number = GRID_H): { x: number; y: number } {
  const [, h] = footprint(item._relicBaseDefinitionID);
  return { x: item._position.x, y: gridHeight - (item._position.y + h) };
}

/** Convert a top-down cell row to the save's bottom-origin `_position.y`. */
export function saveYFromDisplay(displayY: number, height: number, gridHeight: number = GRID_H): number {
  return gridHeight - (displayY + height);
}

export function itemsOfPage(save: SaveData, page: number): RelicItem[] {
  return save.externalInventorySaveData.ItemPages[page]?.Items ?? [];
}

export function occupancy(page: ItemPage, ignoreIndex = -1): Set<number> {
  const cells = new Set<number>();
  page.Items.forEach((item, index) => {
    if (index === ignoreIndex) return;
    const [w, h] = footprint(item._relicBaseDefinitionID);
    const x0 = item._position.x;
    const y0 = item._position.y;
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) cells.add(y * GRID_W + x);
    }
  });
  return cells;
}

export function fitsAt(page: ItemPage, item: RelicItem, x: number, y: number, ignoreIndex = -1): boolean {
  const [w, h] = footprint(item._relicBaseDefinitionID);
  if (x < 0 || y < 0 || x + w > GRID_W || y + h > GRID_H) return false;
  const used = occupancy(page, ignoreIndex);
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) {
      if (used.has(yy * GRID_W + xx)) return false;
    }
  }
  return true;
}

export function findFreeSpot(page: ItemPage, w: number, h: number): { x: number; y: number } | null {
  const used = occupancy(page);
  // Search in display order (top row first), converting back to save coordinates.
  for (let displayY = 0; displayY <= GRID_H - h; displayY++) {
    const y = saveYFromDisplay(displayY, h);
    for (let x = 0; x <= GRID_W - w; x++) {
      let ok = true;
      for (let yy = y; yy < y + h && ok; yy++) {
        for (let xx = x; xx < x + w; xx++) {
          if (used.has(yy * GRID_W + xx)) {
            ok = false;
            break;
          }
        }
      }
      if (ok) return { x, y };
    }
  }
  return null;
}

export function makeAffix(id: number, tier: number, roll: number): AffixInstance {
  return {
    _relicAffixDefinitionId: id,
    _rollValue: roll,
    _tier: tier,
    _locked: false,
    _customData: "",
  };
}

function pickFrom(pool: number[], count: number, used: Set<number>): number[] {
  const available = pool.filter((id) => !used.has(id));
  const out: number[] = [];
  while (out.length < count && available.length > 0) {
    const index = Math.floor(Math.random() * available.length);
    const [id] = available.splice(index, 1);
    if (!used.has(id)) {
      used.add(id);
      out.push(id);
    }
  }
  return out;
}

/**
 * Builds the affixes a newly created relic gets, mirroring the game:
 * intrinsic affixes, the base's primary and secondary picks, plus the
 * extra affixes the rarity grants for this relic size.
 */
export function autoAffixes(baseId: number, tier: number, rarity: number, maxRoll: boolean): AffixInstance[] {
  const base = RELIC_MAP[baseId];
  if (!base) return [];
  const used = new Set<number>();
  const ids: number[] = [];
  for (const id of base.intrinsic) {
    if (!used.has(id)) {
      used.add(id);
      ids.push(id);
    }
  }
  let primary = base.primary[1];
  let secondary = base.secondary[1];
  // Rarity Magic/Rare: Small and Large get an extra secondary, Exalted and
  // Grand an extra primary (RelicInventoryConfig rarity configs).
  if (rarity === 1 || rarity === 2) {
    if (base.size <= 1) secondary += 1;
    else primary += 1;
  }
  ids.push(...pickFrom(base.primaryPool, primary, used));
  ids.push(...pickFrom(base.secondaryPool, secondary, used));
  const roll = maxRoll ? 1.2 : 0.45 + Math.random() * 0.55;
  return ids.map((id) => makeAffix(id, tier, roll));
}

export interface CreateRelicOptions {
  tier?: number;
  rarity?: number;
  upgrade?: number;
  maxRoll?: boolean;
  sourceRelicId?: number;
}

export function createRelic(baseId: number, options: CreateRelicOptions = {}): RelicItem {
  const base = RELIC_MAP[baseId];
  const tier = options.tier ?? 4;
  const rarity = options.rarity ?? (base?.isGeneric ? 2 : 3);
  const upgrade = options.upgrade ?? 5;
  const maxRoll = options.maxRoll ?? true;
  return {
    _relicBaseDefinitionID: baseId,
    _eRelicRarity: rarity,
    _ascended: false,
    _sourceRelicId: options.sourceRelicId ?? -1,
    _upgradeLevel: upgrade,
    _tier: tier,
    _affixesData: autoAffixes(baseId, tier, rarity, maxRoll),
    _implicitAffixesData: [],
    _position: { x: 0, y: 0 },
    _isCorrupted: false,
    _isDivined: maxRoll,
    _showNotification: false,
  };
}

export function parseSave(text: string): SaveData {
  const data = JSON.parse(text) as SaveData;
  if (!data || typeof data !== "object") throw new Error("That file is not a Hell Clock save.");
  const inv = data.externalInventorySaveData;
  if (!inv || !Array.isArray(inv.ItemPages)) {
    throw new Error("That JSON has no externalInventorySaveData.ItemPages.");
  }
  if (inv.ItemPages.length === 0) {
    inv.ItemPages.push({ Items: [] });
  }
  if (typeof inv.BoughtPages !== "number") inv.BoughtPages = 0;
  for (const page of inv.ItemPages) {
    if (!page || !Array.isArray(page.Items)) page.Items = [];
  }
  if (typeof data.soulStones !== "number") data.soulStones = 0;
  return data;
}

export function serializeSave(save: SaveData): string {
  return JSON.stringify(save, null, 2);
}
