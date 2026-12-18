import { Picker, host, platform, signal } from "nsh";
import { pickSavePath } from "nsh/desktop";
import fs from "fs/promises";
import os from "os";
import { CURRENCIES, RELIC_MAP } from "./data";
import { GEAR_INFO } from "./gearData";
import type { ItemPage, RelicItem, SaveData } from "./save";
import {
  createRelic,
  deepClone,
  findFreeSpot,
  fitsAt,
  footprint,
  makeAffix,
  parseSave,
  saveYFromDisplay,
  serializeSave,
} from "./save";
import { DEMO_SAVE } from "./demoSave";

function homedir(): string {
  try {
    return os.homedir();
  } catch {
    return "";
  }
}

export const DEFAULT_DIR = (() => {
  const home = homedir();
  return home
    ? home +
        "/.local/share/Steam/steamapps/compatdata/1782460/pfx/drive_c/users/steamuser/AppData/LocalLow/Rogue Snail/Hell Clock"
    : "";
})();

export const DEFAULT_SAVE_PATH = DEFAULT_DIR ? DEFAULT_DIR + "/PlayerSave0.json" : "PlayerSave0.json";

export const saveData = signal<SaveData | null>(null);
export const filePath = signal<string>(DEFAULT_SAVE_PATH);
export const status = signal<string>("");
export const dirty = signal(false);
export const busy = signal(false);
export const pageIndex = signal(0);
export const selected = signal<number | null>(null);
/** When set, `selected` indexes this equipped-relic loadout instead of the Reliquary page. */
export const selectedLoadout = signal<number | null>(null);
/** Whether the relic editor popup is open for the selected relic. */
export const relicEditorOpen = signal(false);
/** The loadout tab shown by the game-style Relics view. */
export const loadoutView = signal(0);
export const undoStack = signal<string[]>([]);
export const resetAvailable = signal(false);
export const loadGeneration = signal(0);

// The state the save was loaded with; RESET ALL returns to this. The serialized
// disk state is kept separately so resetting after a SAVE still marks the
// editor as having unsaved changes.
const loadedSnapshot = signal<SaveData | null>(null);
const savedSerialized = signal("");

export const catalogOpen = signal(false);
export const catalogQuery = signal("");
export const catalogSelected = signal<number | null>(null);
export const catalogTier = signal(4);
export const catalogUpgrade = signal(5);
export const catalogRarity = signal(-1);
export const catalogGod = signal(true);
export const catalogSize = signal(-1);
export const catalogUniqueOnly = signal(false);

export const affixPickerOpen = signal(false);
export type AffixPickerMode = "explicit" | "implicit";
export const affixPickerMode = signal<AffixPickerMode>("explicit");
export const implicitCategory = signal(0);
export const affixQuery = signal("");

export const detailTab = signal<"relic" | "character" | "gear">("relic");
export interface GearEditorTarget {
  source: "equipped" | "stash";
  index: number;
}
export const gearEditorTarget = signal<GearEditorTarget | null>(null);
/** Currency id of the Clockmaker's Tool open in the tool editor popup. */
export const toolEditorTarget = signal<number | null>(null);
/** Whether the soul stone editor popup is open. */
export const soulEditorOpen = signal(false);

function errMsg(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

function clearRelicSelection(): void {
  selected.set(null);
  selectedLoadout.set(null);
  relicEditorOpen.set(false);
}

function stamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

function snapshot(): void {
  const current = saveData();
  if (!current) return;
  const stack = undoStack();
  const next = stack.length >= 40 ? stack.slice(stack.length - 39) : stack.slice();
  next.push(JSON.stringify(current));
  undoStack.set(next);
  resetAvailable.set(true);
}

export function undo(): void {
  const stack = undoStack();
  if (stack.length === 0) return;
  const last = stack[stack.length - 1];
  undoStack.set(stack.slice(0, -1));
  try {
    const restored = parseSave(last);
    saveData.set(restored);
    clearRelicSelection();
    gearEditorTarget.set(null);
    toolEditorTarget.set(null);
    soulEditorOpen.set(false);
    pageIndex.set(Math.min(pageIndex(), restored.externalInventorySaveData.ItemPages.length - 1));
    dirty.set(true);
    resetAvailable.set(true);
    status.set("Undid the last change");
  } catch {
    status.set("Could not undo");
  }
}

export function mutate(fn: (next: SaveData) => void): void {
  const current = saveData();
  if (!current) return;
  snapshot();
  const next = deepClone(current);
  fn(next);
  saveData.set(next);
  dirty.set(true);
}

function acceptSave(parsed: SaveData, path?: string): void {
  loadGeneration.update((n) => n + 1);
  saveData.set(parsed);
  pageIndex.set(0);
  clearRelicSelection();
  const loadouts = ((parsed as any)._relicLoadoutsSaveData?._loadouts ?? []) as any[];
  const currentLoadout = (parsed as any)._relicLoadoutsSaveData?._currentIndex ?? 0;
  loadoutView.set(Math.max(0, Math.min(Math.max(0, loadouts.length - 1), currentLoadout)));
  undoStack.set([]);
  gearEditorTarget.set(null);
  toolEditorTarget.set(null);
  soulEditorOpen.set(false);
  resetAvailable.set(false);
  loadedSnapshot.set(deepClone(parsed));
  savedSerialized.set(JSON.stringify(parsed));
  dirty.set(false);
  if (path) filePath.set(path);
  status.set("Loaded");
}

export async function loadFromPath(path: string): Promise<void> {
  // The built-in sample stays reachable through a virtual path, without a
  // toolbar button. Tests and preview captures use it.
  if (path.trim() === "demo-save.json") {
    loadDemo();
    return;
  }
  // Browsers cannot read a local save path. Their files come through LOAD's
  // picker, so do not try the desktop default path at startup.
  if (platform.os === "web") return;
  const generation = loadGeneration();
  busy.set(true);
  try {
    const text = await fs.readFile(path, "utf8");
    if (loadGeneration() !== generation) return;
    acceptSave(parseSave(text), path);
  } catch (error) {
    if (loadGeneration() === generation) status.set("Load failed: " + errMsg(error));
  } finally {
    busy.set(false);
  }
}

export async function loadPicked(): Promise<void> {
  try {
    const files = await Picker.pickFiles({
      filters: [{ name: "Hell Clock Save", extensions: ["json"] }],
    });
    if (files.length === 0) return;
    const picked = files[0];
    if (!picked.file) throw new Error("That file is too large to read.");
    const text = await picked.file.text();
    acceptSave(parseSave(text));
    // The open dialog does not expose the file's absolute path. Mark the save
    // target as unknown so SAVE prompts for a location instead of overwriting
    // whatever file was previously active.
    filePath.set("");
    status.set("Loaded");
  } catch (error) {
    status.set("Load failed: " + errMsg(error));
  }
}

export function loadDemo(): void {
  const demo = deepClone(DEMO_SAVE);
  acceptSave(demo);
  filePath.set("demo-save.json");
  status.set("Loaded the built-in demo save");
}

export function resetAll(): void {
  const original = loadedSnapshot();
  if (!original) return;
  const restored = deepClone(original);
  saveData.set(restored);
  undoStack.set([]);
  clearRelicSelection();
  pageIndex.set(0);
  gearEditorTarget.set(null);
  toolEditorTarget.set(null);
  soulEditorOpen.set(false);
  resetAvailable.set(false);
  const differsFromDisk = JSON.stringify(restored) !== savedSerialized();
  dirty.set(differsFromDisk);
  status.set(differsFromDisk ? "Reset all changes — save to apply the revert" : "Reset all changes");
}

export async function saveTo(path: string): Promise<boolean> {
  const current = saveData();
  if (!current) {
    status.set("No save loaded");
    return false;
  }
  busy.set(true);
  let backup = "";
  try {
    try {
      const previous = await fs.readFile(path, "utf8");
      const backupPath = `${path}.bak-${stamp()}`;
      await fs.writeFile(backupPath, previous);
      backup = backupPath;
    } catch {
      // No previous file: nothing to back up.
    }
    await fs.writeFile(path, serializeSave(current));
    savedSerialized.set(JSON.stringify(current));
    dirty.set(false);
    status.set(backup ? `Saved. Backup: ${backup}` : `Saved to ${path}`);
    return true;
  } catch (error) {
    status.set("Save failed: " + errMsg(error));
    return false;
  } finally {
    busy.set(false);
  }
}

export async function saveCurrent(): Promise<void> {
  if (platform.os === "web") {
    await downloadSave();
    return;
  }
  const path = filePath();
  if (!path) {
    await saveAs();
    return;
  }
  await saveTo(path);
}

function downloadFileName(): string {
  const base = filePath().trim().split(/[\\/]/).pop() ?? "";
  return base.toLowerCase().endsWith(".json") ? base : "PlayerSave0.json";
}

async function downloadSave(): Promise<boolean> {
  const current = saveData();
  if (!current) {
    status.set("No save loaded");
    return false;
  }
  if (!host.available()) {
    status.set("Download failed: this build has no browser download host");
    return false;
  }
  const filename = downloadFileName();
  busy.set(true);
  try {
    await host.call("download", {
      filename,
      content: serializeSave(current),
      mime: "application/json",
    });
    savedSerialized.set(JSON.stringify(current));
    dirty.set(false);
    status.set(`Downloaded ${filename}`);
    return true;
  } catch (error) {
    status.set("Download failed: " + errMsg(error));
    return false;
  } finally {
    busy.set(false);
  }
}

export async function saveAs(): Promise<void> {
  if (platform.os === "web") {
    await downloadSave();
    return;
  }
  try {
    const path = await pickSavePath({
      title: "Save Hell Clock Save",
      fileName: "PlayerSave0.json",
      filters: [{ name: "Hell Clock Save", extensions: ["json"] }],
      buttonLabel: "Save",
    });
    if (path && (await saveTo(path))) filePath.set(path);
  } catch (error) {
    status.set("Save As failed: " + errMsg(error));
  }
}

export function currentPage(): ItemPage | null {
  const current = saveData();
  if (!current) return null;
  return current.externalInventorySaveData.ItemPages[pageIndex()] ?? null;
}

export function selectedItem(): RelicItem | null {
  const index = selected();
  if (index === null) return null;
  const loadout = selectedLoadout();
  if (loadout !== null) {
    const save = saveData();
    const items = ((save as any)?._relicLoadoutsSaveData?._loadouts?.[loadout]?.Items ?? []) as RelicItem[];
    return items[index] ?? null;
  }
  const page = currentPage();
  if (!page) return null;
  return page.Items[index] ?? null;
}

function insertItem(item: RelicItem): boolean {
  const current = saveData();
  if (!current) return false;
  const [w, h] = footprint(item._relicBaseDefinitionID);
  const pages = current.externalInventorySaveData.ItemPages;
  let target = pageIndex();
  let spot = findFreeSpot(pages[target], w, h);
  if (!spot) {
    for (let i = target + 1; i < pages.length && !spot; i++) {
      spot = findFreeSpot(pages[i], w, h);
      if (spot) target = i;
    }
  }
  if (!spot) {
    for (let i = 0; i < target && !spot; i++) {
      spot = findFreeSpot(pages[i], w, h);
      if (spot) target = i;
    }
  }
  let addPage = false;
  if (!spot) {
    addPage = true;
    target = pages.length;
    spot = { x: 0, y: 0 };
  }
  item._position = spot;
  snapshot();
  const next = deepClone(current);
  if (addPage) next.externalInventorySaveData.ItemPages.push({ Items: [] });
  const page = next.externalInventorySaveData.ItemPages[target];
  page.Items.push(item);
  saveData.set(next);
  dirty.set(true);
  pageIndex.set(target);
  selected.set(page.Items.length - 1);
  selectedLoadout.set(null);
  relicEditorOpen.set(true);
  return true;
}

export function addRelic(baseId: number, options: { tier?: number; upgrade?: number; rarity?: number; maxRoll?: boolean } = {}): void {
  if (!saveData()) {
    status.set("Load a save first");
    return;
  }
  const item = createRelic(baseId, options);
  if (insertItem(item)) status.set(`Added ${RELIC_MAP[baseId]?.name ?? baseId}`);
}

export function duplicateSelected(): void {
  if (selectedLoadout() !== null) {
    status.set("Equipped relics cannot be duplicated");
    return;
  }
  const item = selectedItem();
  if (!item) return;
  const copy = deepClone(item);
  if (insertItem(copy)) status.set(`Duplicated ${RELIC_MAP[copy._relicBaseDefinitionID]?.name ?? copy._relicBaseDefinitionID}`);
}

export function removeSelected(): void {
  const index = selected();
  if (index === null) return;
  const loadout = selectedLoadout();
  if (loadout !== null) {
    const item = selectedItem();
    if (!item) return;
    const name = RELIC_MAP[item._relicBaseDefinitionID]?.name ?? String(item._relicBaseDefinitionID);
    mutate((next) => {
      ((next as any)._relicLoadoutsSaveData?._loadouts?.[loadout]?.Items ?? []).splice(index, 1);
    });
    clearRelicSelection();
    status.set(`Removed ${name} from the equipped relics`);
    return;
  }
  const page = currentPage();
  if (!page) return;
  const item = page.Items[index];
  if (!item) return;
  const name = RELIC_MAP[item._relicBaseDefinitionID]?.name ?? String(item._relicBaseDefinitionID);
  const pageAt = pageIndex();
  mutate((next) => {
    next.externalInventorySaveData.ItemPages[pageAt].Items.splice(index, 1);
  });
  clearRelicSelection();
  status.set(`Removed ${name}`);
}

export function onCellPress(x: number, y: number): void {
  if (selectedLoadout() !== null) return;
  const page = currentPage();
  const index = selected();
  if (!page || index === null) return;
  const item = page.Items[index];
  if (!item) return;
  const [, h] = footprint(item._relicBaseDefinitionID);
  const saveY = saveYFromDisplay(y, h);
  if (item._position.x === x && item._position.y === saveY) return;
  if (!fitsAt(page, item, x, saveY, index)) {
    status.set("That cell does not fit this relic");
    return;
  }
  const pageAt = pageIndex();
  mutate((next) => {
    next.externalInventorySaveData.ItemPages[pageAt].Items[index]._position = { x, y: saveY };
  });
  clearRelicSelection();
  status.set(`Moved ${RELIC_MAP[item._relicBaseDefinitionID]?.name ?? item._relicBaseDefinitionID} to (${x}, ${y})`);
}

export function updateSelected(fn: (item: RelicItem) => void): void {
  const index = selected();
  if (index === null) return;
  const loadout = selectedLoadout();
  if (loadout !== null) {
    mutate((next) => {
      const item = ((next as any)._relicLoadoutsSaveData?._loadouts?.[loadout]?.Items ?? [])[index] as RelicItem | undefined;
      if (item) fn(item);
    });
    return;
  }
  const pageAt = pageIndex();
  mutate((next) => {
    const item = next.externalInventorySaveData.ItemPages[pageAt].Items[index];
    if (item) fn(item);
  });
}

export function setTier(tier: number): void {
  const t = Math.max(1, Math.min(4, tier));
  updateSelected((item) => {
    item._tier = t;
    for (const affix of item._affixesData) affix._tier = t;
    for (const implicit of item._implicitAffixesData) implicit._relicAffixData._tier = t;
  });
}

export function setRarity(rarity: number): void {
  updateSelected((item) => {
    item._eRelicRarity = Math.max(0, Math.min(3, rarity));
  });
}

export function setUpgrade(level: number): void {
  updateSelected((item) => {
    item._upgradeLevel = Math.max(0, Math.min(5, level));
  });
}

export function toggleDivined(): void {
  updateSelected((item) => {
    item._isDivined = !item._isDivined;
  });
}

export function toggleCorrupted(): void {
  updateSelected((item) => {
    item._isCorrupted = !item._isCorrupted;
  });
}

export function maxAllRolls(): void {
  updateSelected((item) => {
    item._isDivined = true;
    for (const affix of item._affixesData) affix._rollValue = 1.2;
    for (const implicit of item._implicitAffixesData) implicit._relicAffixData._rollValue = 1.2;
  });
  status.set("All rolls set to 1.2");
}

export function maxOutSelected(): void {
  updateSelected((item) => {
    item._tier = 4;
    item._upgradeLevel = 5;
    item._eRelicRarity = 3;
    item._isDivined = true;
    item._isCorrupted = false;
    for (const affix of item._affixesData) {
      affix._tier = 4;
      affix._rollValue = 1.2;
    }
    for (const implicit of item._implicitAffixesData) {
      implicit._relicAffixData._tier = 4;
      implicit._relicAffixData._rollValue = 1.2;
    }
  });
  status.set("Relic maxed out (tier 4, rank 5, unique, god rolls)");
}

export function addAffix(affixId: number): void {
  const item = selectedItem();
  if (!item) return;
  updateSelected((target) => {
    target._affixesData.push(makeAffix(affixId, target._tier, 1.2));
  });
  status.set(`Added affix ${affixId}`);
}

export function addImplicitAffix(affixId: number, category: number): void {
  const item = selectedItem();
  if (!item) return;
  updateSelected((target) => {
    target._implicitAffixesData.push({
      _eImplicitAffixCategory: category,
      _relicAffixData: makeAffix(affixId, target._tier, 1.2),
    });
  });
  status.set(`Added implicit affix ${affixId}`);
}

export function removeAffix(index: number): void {
  updateSelected((item) => {
    item._affixesData.splice(index, 1);
  });
}

export function setAffixRoll(index: number, value: number): void {
  const clamped = Math.max(0.05, Math.min(1.2, Math.round(value * 100) / 100));
  updateSelected((item) => {
    const affix = item._affixesData[index];
    if (affix) affix._rollValue = clamped;
  });
}

export function toggleAffixLock(index: number): void {
  updateSelected((item) => {
    const affix = item._affixesData[index];
    if (affix) affix._locked = !affix._locked;
  });
}

export function removeImplicit(index: number): void {
  updateSelected((item) => {
    item._implicitAffixesData.splice(index, 1);
  });
}

export function addPage(): void {
  if (!saveData()) return;
  mutate((next) => {
    next.externalInventorySaveData.ItemPages.push({ Items: [] });
    const count = next.externalInventorySaveData.ItemPages.length;
    next.externalInventorySaveData.BoughtPages = Math.max(
      next.externalInventorySaveData.BoughtPages,
      count - 3,
    );
  });
  const pages = saveData()?.externalInventorySaveData.ItemPages.length ?? 1;
  pageIndex.set(pages - 1);
  clearRelicSelection();
  status.set(`Added page ${pages}`);
}

export function removePage(): void {
  const current = saveData();
  if (!current) return;
  const index = pageIndex();
  const pages = current.externalInventorySaveData.ItemPages;
  if (pages.length <= 1) {
    status.set("The save needs at least one page");
    return;
  }
  if (pages[index].Items.length > 0) {
    status.set("Empty this page before removing it");
    return;
  }
  mutate((next) => {
    next.externalInventorySaveData.ItemPages.splice(index, 1);
    const count = next.externalInventorySaveData.ItemPages.length;
    next.externalInventorySaveData.BoughtPages = Math.max(0, Math.min(next.externalInventorySaveData.BoughtPages, count - 3));
  });
  pageIndex.set(Math.max(0, index - 1));
  clearRelicSelection();
  status.set("Removed page");
}

export function selectRelic(index: number): void {
  selectedLoadout.set(null);
  selected.set(index);
  relicEditorOpen.set(true);
  detailTab.set("relic");
}

export function selectLoadoutRelic(loadoutIndex: number, index: number): void {
  selectedLoadout.set(loadoutIndex);
  selected.set(index);
  relicEditorOpen.set(true);
  detailTab.set("relic");
}

export function closeRelicEditor(): void {
  clearRelicSelection();
}

export function beginMoveSelected(): void {
  if (selected() === null || selectedLoadout() !== null) return;
  const item = selectedItem();
  if (!item) return;
  relicEditorOpen.set(false);
  status.set(
    `Click an empty cell in the Reliquary to move ${RELIC_MAP[item._relicBaseDefinitionID]?.name ?? item._relicBaseDefinitionID}`,
  );
}

export function setLoadoutView(index: number): void {
  const save = saveData();
  if (!save) return;
  const loadouts = ((save as any)._relicLoadoutsSaveData?._loadouts ?? []) as any[];
  if (index < 0 || index >= loadouts.length) return;
  loadoutView.set(index);
  if (selectedLoadout() !== null) clearRelicSelection();
}

export function clearSelection(): void {
  clearRelicSelection();
}

function gearList(source: "equipped" | "stash", save: SaveData): any[] {
  const raw = save as any;
  return source === "equipped"
    ? ((raw._blessedGearLoadoutsSaveData?._loadouts?.[0]?._gear ?? []) as any[])
    : ((raw._blessedGearStashData?._gearData ?? []) as any[]);
}

export function openGearEditor(source: "equipped" | "stash", index: number): void {
  const save = saveData();
  if (!save || !gearList(source, save)[index]) return;
  gearEditorTarget.set({ source, index });
}

export function closeGearEditor(): void {
  gearEditorTarget.set(null);
}

function editGear(fn: (gear: any) => void): void {
  const target = gearEditorTarget();
  if (!target) return;
  mutate((next) => {
    const gear = gearList(target.source, next)[target.index];
    if (gear) fn(gear);
  });
}

export function setGearVariant(index: number): void {
  editGear((gear) => {
    const def = GEAR_INFO[gear._gearDefinitionHashId];
    const count = def?.variants.length ?? 0;
    gear._variantIndex = count > 0 ? Math.max(0, Math.min(count - 1, index)) : 0;
  });
}

export function setGearRoll(value: number): void {
  if (!Number.isFinite(value)) return;
  editGear((gear) => {
    gear._multiplier = Math.max(0, Math.min(1, Math.round(value * 10000) / 10000));
  });
}

export function setGearDefinition(id: number): void {
  editGear((gear) => {
    const current = GEAR_INFO[gear._gearDefinitionHashId];
    const next = GEAR_INFO[id];
    if (!next || !current || next.slot !== current.slot) return;
    gear._gearDefinitionHashId = id;
    const maxVariant = Math.max(0, (next.variants.length || 1) - 1);
    gear._variantIndex = Math.max(0, Math.min(maxVariant, gear._variantIndex ?? 0));
  });
}

export function goToPage(index: number): void {
  const current = saveData();
  if (!current) return;
  const pages = current.externalInventorySaveData.ItemPages;
  if (index < 0 || index >= pages.length) return;
  pageIndex.set(index);
  clearRelicSelection();
}

export function openCatalog(): void {
  catalogOpen.set(true);
  catalogQuery.set("");
  catalogSelected.set(null);
  catalogSize.set(-1);
  catalogUniqueOnly.set(false);
}

export function closeCatalog(): void {
  catalogOpen.set(false);
}

export function confirmCatalogAdd(): void {
  const target = catalogSelected();
  if (target === null) return;
  const rarity = catalogRarity();
  addRelic(target, {
    tier: catalogTier(),
    upgrade: catalogUpgrade(),
    rarity: rarity < 0 ? undefined : rarity,
    maxRoll: catalogGod(),
  });
  catalogOpen.set(false);
  catalogSelected.set(null);
}

export function openAffixPicker(): void {
  if (!selectedItem()) {
    status.set("Select a relic first");
    return;
  }
  affixPickerMode.set("explicit");
  affixPickerOpen.set(true);
  affixQuery.set("");
}

export function openImplicitAffixPicker(): void {
  if (!selectedItem()) {
    status.set("Select a relic first");
    return;
  }
  affixPickerMode.set("implicit");
  implicitCategory.set(0);
  affixPickerOpen.set(true);
  affixQuery.set("");
}

export function closeAffixPicker(): void {
  affixPickerOpen.set(false);
}

export function setSoulStones(value: number): void {
  const clamped = Math.max(0, Math.floor(value));
  mutate((next) => {
    next.soulStones = clamped;
  });
}

export function openSoulEditor(): void {
  if (!saveData()) return;
  soulEditorOpen.set(true);
}

export function closeSoulEditor(): void {
  soulEditorOpen.set(false);
}


export function setCurrencyAmount(id: number, value: number): void {
  const clamped = Math.max(0, Math.min(999, Math.floor(value)));
  mutate((next) => {
    const entry = next.currencySaveData?._persistentData.find((c) => c._currencyID === id);
    if (entry) entry._amount = clamped;
  });
}

export function setCurrencyFragments(id: number, value: number): void {
  const clamped = Math.max(0, Math.floor(value));
  mutate((next) => {
    const entry = next.currencySaveData?._persistentData.find((c) => c._currencyID === id);
    if (entry) entry._fragmentAmount = clamped;
  });
}

export function openToolEditor(id: number): void {
  if (!CURRENCIES.some((currency) => currency.id === id) || !saveData()) return;
  toolEditorTarget.set(id);
}

export function closeToolEditor(): void {
  toolEditorTarget.set(null);
}
