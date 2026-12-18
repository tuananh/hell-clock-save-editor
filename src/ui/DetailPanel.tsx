import { Image, Scroll, Text, View, keymap } from "nsh";
import { Tooltip } from "nsh/base";
import {
  AFFIXES,
  CURRENCIES,
  RARITY_COLORS,
  RARITY_NAMES,
  RELIC_MAP,
  SIZE_FOOTPRINT,
  SIZE_NAMES,
} from "../data";
import { GEAR_GROUPS, GEAR_INFO, GEAR_SLOT_NAMES } from "../gearData";
import { GEAR_ICONS } from "../gearIcons";
import { IMPLICIT_CATEGORY_NAMES } from "../implicitData";
import { CORRUPTED_CATEGORY, CORRUPTED_TEXT } from "../corruptedText";
import { gearTooltip } from "./GearTooltip";
import { GENERIC_RELIC_ICONS, RELIC_BG, RELIC_ICONS, TOOL_ICONS, UI } from "../icons";
import { GRID_H, LOADOUT_H, displayPosition } from "../save";
import type { AffixInstance, ImplicitAffix, RelicItem } from "../save";
import {
  beginMoveSelected,
  closeRelicEditor,
  currentPage,
  detailTab,
  duplicateSelected,
  goToPage,
  loadoutView,
  openGearEditor,
  openSoulEditor,
  openToolEditor,
  pageIndex,
  selectLoadoutRelic,
  selectRelic,
  selectedLoadout,
  setLoadoutView,
  maxAllRolls,
  maxOutSelected,
  openAffixPicker,
  openImplicitAffixPicker,
  removeAffix,
  removeImplicit,
  removeSelected,
  saveData,
  selectedItem,
  setAffixRoll,
  setRarity,
  setTier,
  setUpgrade,
  toggleAffixLock,
  toggleCorrupted,
  toggleDivined,
} from "../state";
import {
  C,
  button,
  cleanAffixDesc,
  divider,
  formatDuration,
  formatNumber,
  mini,
  pill,
  rankPips,
  stars,
} from "./atoms";
import { relicTooltip } from "./RelicTooltip";

function affixDisplayValue(affix: AffixInstance): string {
  const def = AFFIXES[affix._relicAffixDefinitionId];
  if (!def || def.ranges.length === 0) return "";
  const range = def.ranges.find((r) => r.tier === affix._tier) ?? def.ranges[0];
  const value = range.min + (range.max - range.min) * affix._rollValue;
  return `≈ ${value.toFixed(2)}`;
}

function affixRow(affix: AffixInstance, index: number) {
  const def = AFFIXES[affix._relicAffixDefinitionId];
  const name = def?.name ?? `Affix ${affix._relicAffixDefinitionId}`;
  const color = RARITY_COLORS[def?.rarity ?? 0] ?? C.gold;
  const desc = cleanAffixDesc(def?.desc);
  const value = affixDisplayValue(affix);
  return (
    <View
      testID={`affix-${index}`}
      style={{
        flexDirection: "row",
        gap: 8,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: "#231a12",
      }}
    >
      <Image src={UI.affixBullet} style={{ width: 14, height: 14, marginTop: 4, tintColor: color }} />
      <View style={{ flex: 1, gap: 2 }}>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 17, color: C.text }}>{name}</Text>
          <Text style={{ fontSize: 11, color: C.faint }}>
            #{affix._relicAffixDefinitionId}
          </Text>
          {affix._locked ? (
            <Text style={{ fontSize: 9, letterSpacing: 0.8, color: C.gold }}>
              LOCKED
            </Text>
          ) : null}
        </View>
        {desc ? (
          <Text style={{ fontSize: 13, color: C.dim }}>{desc}</Text>
        ) : null}
        <Text style={{ fontSize: 12, color: C.faint }}>
          {`tier ${affix._tier}  ·  roll ${affix._rollValue.toFixed(2)}${value ? `  ·  ${value}` : ""}`}
        </Text>
      </View>
      <View class="flex-row items-center" style={{ gap: 3 }}>
        {mini("−", () => setAffixRoll(index, affix._rollValue - 0.05), "gold", `affix-${index}-minus`)}
        {mini("+", () => setAffixRoll(index, affix._rollValue + 0.05), "gold", `affix-${index}-plus`)}
        {mini("MAX", () => setAffixRoll(index, 1.2), "gold", `affix-${index}-max`)}
        {mini(
          affix._locked ? "UNLOCK" : "LOCK",
          () => toggleAffixLock(index),
          "dim",
          `affix-${index}-lock`,
        )}
        {mini("×", () => removeAffix(index), "red", `affix-${index}-remove`)}
      </View>
    </View>
  );
}

function implicitRow(implicit: ImplicitAffix, index: number) {
  const affix = implicit._relicAffixData;
  const def = AFFIXES[affix._relicAffixDefinitionId];
  const corrupted =
    implicit._eImplicitAffixCategory === CORRUPTED_CATEGORY
      ? CORRUPTED_TEXT[affix._relicAffixDefinitionId]
      : null;
  const name = corrupted?.name ?? def?.name ?? `Implicit ${affix._relicAffixDefinitionId}`;
  const color = RARITY_COLORS[def?.rarity ?? 0] ?? C.gold;
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 8,
        paddingVertical: 7,
        borderBottomWidth: 1,
        borderColor: "#231a12",
      }}
    >
      <Image src={UI.affixBullet} style={{ width: 14, height: 14, marginTop: 4, tintColor: color }} />
      <View style={{ flex: 1, gap: 2 }}>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 16, color: C.text }}>{name}</Text>
          <Text style={{ fontSize: 9, letterSpacing: 0.8, color: C.goldDim }}>
            {`${(IMPLICIT_CATEGORY_NAMES[implicit._eImplicitAffixCategory] ?? "Implicit").toUpperCase()} · IMPLICIT #${affix._relicAffixDefinitionId}`}
          </Text>
        </View>
        <Text style={{ fontSize: 12, color: C.faint }}>
          {`tier ${affix._tier}  ·  roll ${affix._rollValue.toFixed(2)}`}
        </Text>
      </View>
      {mini("×", () => removeImplicit(index), "red")}
    </View>
  );
}

function emptyRelic() {
  return (
    <View style={{ alignItems: "center", gap: 12, paddingVertical: 48, paddingHorizontal: 20 }}>
      <Image src={UI.frameSmall} style={{ width: 88, height: 88, opacity: 0.55 }} />
      <Text style={{ fontSize: 20, letterSpacing: 3, color: C.gold }}>
        SELECT A RELIC
      </Text>
      <Text style={{ fontSize: 15, color: C.dim, textAlign: "center", maxWidth: 430 }}>
        Click a relic in the Reliquary to inspect and edit it. Use ADD RELIC to create a new one, or select a
        relic and click an empty grid cell to move it.
      </Text>
    </View>
  );
}


const ROMAN_PAGES = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function gameGridCell(x: number, y: number) {
  return (
    <View
      style={{
        position: "absolute",
        left: `${(x / 7) * 100}%`,
        top: `${(y / LOADOUT_H) * 100}%`,
        width: `${100 / 7}%`,
        height: `${100 / LOADOUT_H}%`,
        padding: 2,
        boxSizing: "border-box",
      }}
    >
      <View
        style={{
          flex: 1,
          borderRadius: 2,
          borderWidth: 1,
          borderColor: "#201810",
          backgroundColor: "#0f0c09",
        }}
      />
    </View>
  );
}

function gameRelicView(item: RelicItem, index: number) {
  const base = RELIC_MAP[item._relicBaseDefinitionID];
  const size = base?.size ?? 0;
  const [w, h] = SIZE_FOOTPRINT[size] ?? [1, 1];
  const tierIndex = Math.max(0, Math.min(3, (item._tier ?? 1) - 1));
  const icon = base?.isGeneric
    ? GENERIC_RELIC_ICONS[size]?.[tierIndex]
    : RELIC_ICONS[item._relicBaseDefinitionID];
  const bg = RELIC_BG[size]?.[item._eRelicRarity] ?? RELIC_BG[size]?.[0];
  const rarityColor = RARITY_COLORS[item._eRelicRarity] ?? "#ffb15c";
  const pos = displayPosition(item, LOADOUT_H);
  return (
    <View
      testID={`game-relic-${index}`}
      role="button"
      onPress={() => selectLoadoutRelic(loadoutView(), index)}
      tooltip={relicTooltip(item)}
      class="active:opacity-90"
      style={{
        position: "absolute",
        left: `${(pos.x / 7) * 100}%`,
        top: `${(pos.y / LOADOUT_H) * 100}%`,
        width: `${(w / 7) * 100}%`,
        height: `${(h / LOADOUT_H) * 100}%`,
        padding: 2,
        boxSizing: "border-box",
      }}
    >
      <View
        style={{
          flex: 1,
          borderRadius: 3,
          borderWidth: 1,
          borderColor: rarityColor,
          backgroundColor: "#260d06",
          overflow: "hidden",
        }}
      >
        <Image
          src={bg}
          style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "fill" }}
        />
        {item._isCorrupted ? (
          <Image
            src={UI.corruption}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : null}
        {icon ? (
          <Image
            src={icon}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : null}
        {item._isDivined ? (
          <Text style={{ position: "absolute", right: 3, top: 0, fontSize: 10, color: "#ffe2a6" }}>✦</Text>
        ) : null}
        {rankPips(item._upgradeLevel ?? 0, true)}
      </View>
    </View>
  );
}

function gameGrid() {
  const save = saveData();
  if (!save) return null;
  const items = (((save as any)._relicLoadoutsSaveData?._loadouts?.[loadoutView()]?.Items ?? []) as RelicItem[]);
  const cells = [];
  for (let y = 0; y < LOADOUT_H; y++) {
    for (let x = 0; x < 7; x++) cells.push(gameGridCell(x, y));
  }
  return (
    <View
      testID="game-grid"
      style={{ width: "100%", aspectRatio: "7 / 6", position: "relative", backgroundColor: "#0b0806" }}
    >
      {cells}
      {items.map((item, index) => gameRelicView(item, index))}
    </View>
  );
}

function gamePageTabs() {
  const save = saveData();
  if (!save) return null;
  const current = loadoutView();
  const loadouts = (((save as any)._relicLoadoutsSaveData?._loadouts ?? []) as any[]);
  return (
    <View style={{ gap: 6 }}>
      {loadouts.map((_, index) => {
        const active = current === index;
        return (
          <View
            testID={`game-loadout-${index + 1}`}
            role="button"
            onPress={() => setLoadoutView(index)}
            class="active:opacity-80"
            style={{
              height: 44,
              borderRadius: 4,
              borderWidth: 1,
              borderColor: active ? "#6b4a26" : "#2a1f16",
              backgroundColor: active ? "#261b12" : "#120e0b",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 15, color: active ? C.goldHi : C.faint }}>
              {ROMAN_PAGES[index] ?? String(index + 1)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function toolAmount(id: number): number {
  const save = saveData();
  const entry = save?.currencySaveData?._persistentData.find((c) => c._currencyID === id);
  return entry?._amount ?? 0;
}

function toolTooltip(currencyId: number) {
  const def = CURRENCIES.find((currency) => currency.id === currencyId) ?? CURRENCIES[0];
  return (
    <Tooltip
      delay={150}
      placement="top"
      style={{
        width: 440,
        padding: 18,
        gap: 10,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#5d4731",
        backgroundColor: "#0f0c09",
        boxShadow: "0 18px 50px rgba(0,0,0,0.8)",
      }}
    >
      <Text style={{ fontSize: 23, color: C.goldHi, textAlign: "center" }}>{def.name}</Text>
      <View class="flex-row items-center" style={{ gap: 8 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: "#3b2f22" }} />
        <Text style={{ fontSize: 10, color: C.goldDim }}>◆</Text>
        <Text style={{ fontSize: 18, color: C.goldHi }}>
          {`${formatNumber(toolAmount(currencyId))} / 999`}
        </Text>
        <Text style={{ fontSize: 10, color: C.goldDim }}>◆</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: "#3b2f22" }} />
      </View>
      <Text style={{ fontSize: 14, lineHeight: 21, color: "#cfc0aa" }}>{def.description}</Text>
    </Tooltip>
  );
}

function gameTool(currencyId: number) {
  const icon = TOOL_ICONS[currencyId] ?? UI.toolIcon;
  return (
    <View
      testID={`game-tool-${currencyId}`}
      role="button"
      onPress={() => openToolEditor(currencyId)}
      tooltip={toolTooltip(currencyId)}
      class="active:opacity-80"
      style={{
        width: "17%",
        maxWidth: 62,
        aspectRatio: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image src={icon} style={{ width: "88%", height: "88%", objectFit: "contain" }} />
      <Text style={{ position: "absolute", left: 2, top: 0, fontSize: 14, color: "#f1e6d6" }}>
        {formatNumber(toolAmount(currencyId))}
      </Text>
    </View>
  );
}

function toolsTray() {
  const top = CURRENCIES.slice(0, 4);
  const bottom = CURRENCIES.slice(4);
  return (
    <View style={{ width: "100%", maxWidth: 492, alignItems: "center", gap: 12 }}>
      <View class="flex-row items-center" style={{ width: "100%", gap: 10 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: "#2a1f16" }} />
        <Text style={{ fontSize: 18, color: C.goldDim }}>Tools</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: "#2a1f16" }} />
      </View>
      <View style={{ width: "100%", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        {top.map((currency) => gameTool(currency.id))}
      </View>
      <View style={{ width: "100%", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        {bottom.map((currency) => gameTool(currency.id))}
      </View>
    </View>
  );
}

function relicCurrencyFooter() {
  const save = saveData();
  if (!save) return null;
  const gold = (save as any).gold ?? (save as any).goldAmount ?? 0;
  return (
    <View
      style={{
        width: "100%",
        maxWidth: 492,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 28,
        paddingVertical: 6,
      }}
    >
      <View class="flex-row items-center" style={{ gap: 8 }}>
        <Image src={UI.goldTinted} style={{ width: 26, height: 26, objectFit: "contain" }} />
        <Text testID="game-gold" style={{ fontSize: 18, color: C.dim }}>
          {formatNumber(Number(gold) || 0)}
        </Text>
      </View>
      <View
        testID="game-soulstones-button"
        role="button"
        onPress={openSoulEditor}
        class="active:opacity-80"
        style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
      >
        <Text testID="game-soulstones" style={{ fontSize: 18, color: C.dim }}>
          {formatNumber(save.soulStones ?? 0)}
        </Text>
        <Image src={UI.soulstonePurple} style={{ width: 26, height: 26, objectFit: "contain" }} />
      </View>
    </View>
  );
}

function relicGameView() {
  const save = saveData();
  if (!save) return emptyRelic();
  return (
    <View testID="relic-game-view" style={{ width: "100%", alignItems: "center", gap: 18 }}>
      <View
        style={{
          width: "100%",
          maxWidth: 492,
          flexDirection: "row",
          alignItems: "flex-start",
          gap: 10,
          padding: 12,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: "#2a1f16",
          backgroundColor: "#0c0907",
        }}
      >
        <View style={{ flex: 1 }}>{gameGrid()}</View>
        <View style={{ width: 36, paddingTop: 6 }}>{gamePageTabs()}</View>
      </View>
      {toolsTray()}
      {relicCurrencyFooter()}
    </View>
  );
}

function relicContent() {
  const item = selectedItem();
  if (!item) return emptyRelic();
  const base = RELIC_MAP[item._relicBaseDefinitionID];
  const size = base?.size ?? 0;
  const sizeName = SIZE_NAMES[size] ?? "Relic";
  const rarityName = RARITY_NAMES[item._eRelicRarity] ?? "Common";
  const rarityColor = RARITY_COLORS[item._eRelicRarity] ?? C.gold;
  const title = base?.name ?? `Unknown relic ${item._relicBaseDefinitionID}`;
  const [fw, fh] = SIZE_FOOTPRINT[size] ?? [1, 1];
  const bg = RELIC_BG[size]?.[item._eRelicRarity] ?? RELIC_BG[size]?.[0];
  const pos = displayPosition(item, selectedLoadout() !== null ? LOADOUT_H : GRID_H);
  const tierIndex = Math.max(0, Math.min(3, (item._tier ?? 1) - 1));
  const icon = base?.isGeneric
    ? GENERIC_RELIC_ICONS[size]?.[tierIndex]
    : RELIC_ICONS[item._relicBaseDefinitionID];
  return (
    <View style={{ gap: 12 }}>
      <View class="flex-row" style={{ gap: 14 }}>
        <View
          style={{
            width: 110,
            height: 110,
            borderRadius: 4,
            borderWidth: 1,
            borderColor: "rgba(255,160,90,0.35)",
            overflow: "hidden",
            backgroundColor: "#260d06",
          }}
        >
          <Image
            src={bg}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "fill" }}
          />
          {item._isCorrupted ? (
            <Image
              src={UI.corruption}
              style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : null}
          {icon ? (
            <Image
              src={icon}
              style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : null}
        </View>
        <View style={{ flex: 1, gap: 5 }}>
          <Text style={{ fontSize: 27, color: C.goldHi }}>{title}</Text>
          <Text
            testID="relic-type"
            style={{ fontSize: 13, letterSpacing: 2, color: rarityColor }}
          >
            {`${rarityName.toUpperCase()} ${sizeName.toUpperCase()} RELIC`}
          </Text>
          <View class="flex-row items-center" style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, letterSpacing: 1, color: C.dim }}>RANK</Text>
            {stars(item._upgradeLevel)}
          </View>
          <Text style={{ fontSize: 12, color: C.faint }}>
            {`base ${item._relicBaseDefinitionID}  ·  tier ${item._tier}  ·  ${fw}x${fh}  ·  at (${pos.x}, ${pos.y})`}
          </Text>
        </View>
      </View>

      {divider()}

      <View style={{ gap: 5 }}>
        <View class="flex-row items-center" style={{ gap: 8 }}>
          <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
            EXPLICIT AFFIXES
          </Text>
          <Text style={{ fontSize: 12, color: C.faint }}>
            {`${item._affixesData.length} rolled`}
          </Text>
        </View>
        {item._affixesData.length === 0 ? (
          <Text style={{ fontSize: 14, color: C.dim }}>
            This relic has no explicit affixes.
          </Text>
        ) : (
          item._affixesData.map((affix, index) => affixRow(affix, index))
        )}
        {button("+ ADD AFFIX", openAffixPicker, { tone: "ghost", small: true, testID: "add-affix" })}
      </View>

      <View style={{ gap: 5 }}>
        <View class="flex-row items-center" style={{ gap: 8 }}>
          <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
            IMPLICIT AFFIXES
          </Text>
          <Text style={{ fontSize: 12, color: C.faint }}>
            {`${item._implicitAffixesData.length} rolled`}
          </Text>
        </View>
        {item._implicitAffixesData.length === 0 ? (
          <Text style={{ fontSize: 14, color: C.dim }}>
            This relic has no implicit affixes.
          </Text>
        ) : (
          item._implicitAffixesData.map((implicit, index) => implicitRow(implicit, index))
        )}
        {button("+ ADD IMPLICIT", openImplicitAffixPicker, {
          tone: "ghost",
          small: true,
          testID: "add-implicit",
        })}
      </View>

      {divider()}

      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
          MODIFY RELIC
        </Text>

        <View class="flex-row items-center" style={{ gap: 6, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim, width: 66 }}>
            TIER
          </Text>
          {[1, 2, 3, 4].map((t) =>
            pill(String(t), item._tier === t, () => setTier(t), C.gold, `tier-${t}`),
          )}
        </View>

        <View class="flex-row items-center" style={{ gap: 6, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim, width: 66 }}>
            RANK
          </Text>
          {[0, 1, 2, 3, 4, 5].map((level) =>
            pill(String(level), item._upgradeLevel === level, () => setUpgrade(level), C.gold, `rank-${level}`),
          )}
        </View>

        <View class="flex-row items-center" style={{ gap: 6, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim, width: 66 }}>
            RARITY
          </Text>
          {RARITY_NAMES.map((name, index) =>
            pill(
              name.toUpperCase(),
              item._eRelicRarity === index,
              () => setRarity(index),
              RARITY_COLORS[index],
              `rarity-${index}`,
            ),
          )}
        </View>

        <View class="flex-row items-center" style={{ gap: 6, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim, width: 66 }}>
            FLAGS
          </Text>
          {pill("DIVINED", item._isDivined, toggleDivined, C.gold, "toggle-divined")}
          {pill("CORRUPTED", item._isCorrupted, toggleCorrupted, "#b46cf5", "toggle-corrupted")}
        </View>

        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          {button("MAX OUT", maxOutSelected, { tone: "gold", small: true, testID: "max-out" })}
          {button("MAX ROLLS", maxAllRolls, { tone: "gold", small: true, testID: "max-rolls" })}
          {selectedLoadout() === null
            ? button("DUPLICATE", duplicateSelected, { tone: "ghost", small: true, testID: "duplicate" })
            : null}
          {button("DELETE", removeSelected, { tone: "red", small: true, testID: "delete" })}
        </View>
      </View>

      {base?.lore ? (
        <View style={{ gap: 4, paddingTop: 4 }}>
          {divider()}
          <Text style={{ fontStyle: "italic", fontSize: 14, color: C.dim }}>{base.lore}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function RelicEditorModal() {
  keymap.bind("escape", closeRelicEditor, { when: "always" });
  return (
    <View
      testID="relic-editor"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 53,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="relic-editor-backdrop"
        onPress={closeRelicEditor}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.74)",
        }}
      />
      {relicEditorPanel()}
    </View>
  );
}

function relicEditorPanel() {
  const item = selectedItem();
  if (!item) return null;
  const equipped = selectedLoadout() !== null;
  return (
    <View
      style={{
        width: 760,
        height: 720,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#5d4123",
        backgroundColor: "#100c09",
        padding: 16,
        gap: 10,
        boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
      }}
    >
      <View class="flex-row items-center" style={{ gap: 12 }}>
        <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>RELIC EDITOR</Text>
        <Text
          style={{
            fontSize: 10,
            letterSpacing: 1.4,
            color: C.goldDim,
            paddingHorizontal: 7,
            paddingVertical: 3,
            borderWidth: 1,
            borderColor: "#3a2a1b",
            borderRadius: 3,
          }}
        >
          {equipped ? "EQUIPPED" : "RELIQUARY"}
        </Text>
        <View style={{ flex: 1 }} />
        {!equipped
          ? button("MOVE", beginMoveSelected, { tone: "ghost", small: true, testID: "relic-move" })
          : null}
        {button("CLOSE", closeRelicEditor, { tone: "ghost", small: true, testID: "relic-editor-close" })}
      </View>
      <Scroll testID="relic-editor-scroll" style={{ flex: 1 }} contentStyle={{ padding: 4, gap: 12 }}>
        {relicContent()}
      </Scroll>
    </View>
  );
}

function characterContent() {
  const save = saveData();
  if (!save) return emptyRelic();
  return (
    <View testID="character-tab" style={{ gap: 12 }}>
      <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
        SAVE SUMMARY
      </Text>
      <View style={{ gap: 4 }}>
        <Text style={{ fontSize: 14, color: C.dim }}>
          {`Play time ${formatDuration(save.gameplayTime)}  ·  Runs ${save.totalRuns ?? "—"}  ·  Deaths ${save.cumulativeTotalDeaths ?? "—"}  ·  World tier ${save.worldTier ?? "—"}  ·  Save version ${save.saveVersion ?? "—"}`}
        </Text>
        <Text style={{ fontSize: 14, color: C.dim }}>
          {`${save.externalInventorySaveData.ItemPages.length} pages`}
        </Text>
      </View>
    </View>
  );
}

function gearDisplayName(gear: any): string {
  const def = GEAR_INFO[gear._gearDefinitionHashId];
  if (!def) return `Gear ${gear._gearDefinitionHashId}`;
  const variant = gear._variantIndex ?? 0;
  return def.variants[variant] ?? def.name;
}

function gearDisplayIcon(gear: any) {
  const icons = GEAR_ICONS[gear._gearDefinitionHashId];
  if (!icons || icons.length === 0) return null;
  const variant = gear._variantIndex ?? 0;
  return icons[Math.max(0, Math.min(icons.length - 1, variant))] ?? icons[0];
}

function gearAtSlot(equipped: any[], slot: number): any | null {
  return equipped.find((g) => GEAR_INFO[g._gearDefinitionHashId]?.slot === slot) ?? null;
}

const GEAR_ROW_H = 142;
const GEAR_CELL = 132;

function gearSlotCell(slot: number, equipped: any[]) {
  const gear = gearAtSlot(equipped, slot);
  if (!gear) {
    return (
      <View
        testID={`gear-slot-${slot}`}
        style={{
          width: GEAR_CELL,
          height: GEAR_CELL,
          borderRadius: 6,
          borderWidth: 1,
          borderColor: "#231a13",
          backgroundColor: "#110d0a",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 12, color: "#3d2f21" }}>{GEAR_SLOT_NAMES[slot] ?? "Empty"}</Text>
      </View>
    );
  }
  const icon = gearDisplayIcon(gear);
  const index = equipped.indexOf(gear);
  return (
    <View
      testID={`gear-slot-${slot}`}
      role="button"
      tooltip={gearTooltip(gear)}
      onPress={() => openGearEditor("equipped", index)}
      class="active:opacity-80"
      style={{
        width: GEAR_CELL,
        height: GEAR_CELL,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "rgba(255,150,80,0.16)",
        backgroundColor: "#17110d",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon ? (
        <Image src={icon} style={{ width: GEAR_CELL - 10, height: GEAR_CELL - 10, objectFit: "contain" }} />
      ) : (
        <Image src={UI.frameSmall} style={{ width: 52, height: 52, opacity: 0.7 }} />
      )}
    </View>
  );
}

function gearStashRow(gear: any, index: number) {
  const def = GEAR_INFO[gear._gearDefinitionHashId];
  const icon = gearDisplayIcon(gear);
  return (
    <View
      testID={`stash-gear-${index}`}
      role="button"
      tooltip={gearTooltip(gear)}
      onPress={() => openGearEditor("stash", index)}
      class="active:opacity-80"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
        paddingVertical: 5,
        borderBottomWidth: 1,
        borderColor: "#1f170f",
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 4,
          backgroundColor: "#17110d",
          borderWidth: 1,
          borderColor: "rgba(255,150,80,0.14)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon ? (
          <Image src={icon} style={{ width: 36, height: 36, objectFit: "contain" }} />
        ) : (
          <Image src={UI.frameSmall} style={{ width: 26, height: 26, opacity: 0.7 }} />
        )}
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontSize: 15, color: C.text }}>{gearDisplayName(gear)}</Text>
        <Text style={{ fontSize: 11, color: C.faint }}>
          {`${GEAR_SLOT_NAMES[def?.slot ?? -1] ?? "Gear"}  ·  tier ${def?.tier ?? "?"}  ·  variant ${(gear._variantIndex ?? 0) + 1}  ·  multiplier ${(gear._multiplier ?? 0).toFixed(3)}`}
        </Text>
      </View>
    </View>
  );
}

function gearContent() {
  const save = saveData();
  if (!save) return emptyRelic();
  const loadouts = ((save as any)._blessedGearLoadoutsSaveData?._loadouts ?? []) as any[];
  const equipped = (loadouts[0]?._gear ?? []) as any[];
  const stash = ((save as any)._blessedGearStashData?._gearData ?? []) as any[];
  return (
    <View testID="gear-tab" style={{ gap: 14 }}>
      <View style={{ flexDirection: "row", gap: 18 }}>
        <View style={{ width: 172, paddingTop: 14 }}>
          {GEAR_GROUPS.map((group) => (
            <View
              style={{
                height: GEAR_ROW_H,
                justifyContent: "center",
                gap: 7,
              }}
            >
              <Text style={{ fontSize: 17, letterSpacing: 0.4, color: C.goldDim }}>{group.name}</Text>
              <View style={{ height: 1, width: 120, backgroundColor: "#322417" }} />
            </View>
          ))}
        </View>
        <View
          style={{
            flex: 1,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#2a1f16",
            backgroundColor: "#0c0907",
            padding: 14,
          }}
        >
          {GEAR_GROUPS.map((group) => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-evenly",
                height: GEAR_ROW_H,
              }}
            >
              {group.slots.map((slot) => gearSlotCell(slot, equipped))}
            </View>
          ))}
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          minHeight: 34,
          paddingHorizontal: 4,
        }}
      >
        <Text style={{ fontSize: 13, color: C.faint }}>
          Hover an equipped or stash item for its stats. Click it to open the gear editor. Empty slots show the slot name.
        </Text>
      </View>

      {divider()}

      <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
        {`STASH (${stash.length})`}
      </Text>
      {stash.length === 0 ? (
        <Text style={{ fontSize: 14, color: C.dim }}>The stash is empty.</Text>
      ) : (
        stash.map((gear, index) => gearStashRow(gear, index))
      )}
    </View>
  );
}

function tabButton(label: string, id: "relic" | "character" | "gear") {
  const active = detailTab() === id;
  return (
    <View
      testID={`tab-${id}`}
      role="button"
      onPress={() => detailTab.set(id)}
      class="active:opacity-70"
      style={{
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderBottomWidth: 2,
        borderColor: active ? C.gold : "transparent",
        backgroundColor: active ? "#241a13" : "transparent",
      }}
    >
      <Text
        style={{
          fontSize: 13,
          letterSpacing: 0.4,
          color: active ? C.goldHi : C.dim,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export function DetailPanel() {
  return (
    <View testID="detail-panel" style={{ flex: 1, gap: 10 }}>
      <View
        testID="detail-header"
        style={{
          borderRadius: 8,
          borderWidth: 1,
          borderColor: C.border,
          backgroundColor: C.panel,
          padding: 13,
          gap: 10,
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        <View class="flex-row items-center" style={{ gap: 12 }}>
          <View
            style={{
              width: 64,
              height: 58,
              borderRadius: 7,
              borderWidth: 1,
              borderColor: C.goldDim,
              backgroundColor: "#100b08",
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image src={UI.portrait} style={{ width: 62, height: 57, objectFit: "contain" }} />
          </View>
          <View style={{ gap: 1 }}>
            <Text style={{ fontSize: 25, letterSpacing: 0.5, color: C.goldHi }}>
              Pajeú
            </Text>
            <Text style={{ fontSize: 12, color: C.dim }}>
              Hell Clock · Save Slot 0
            </Text>
          </View>
          <View style={{ flex: 1 }} />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 2,
            borderTopWidth: 1,
            borderColor: "#2a2017",
          }}
        >
          {tabButton("Gear", "gear")}
          {tabButton("Character", "character")}
          {tabButton("Relics", "relic")}
        </View>
      </View>
      <View
        style={{
          flex: 1,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: C.border,
          backgroundColor: C.panel,
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        <Scroll testID="detail-scroll" style={{ flex: 1 }} contentStyle={{ padding: 15, gap: 12 }}>
          {detailTab() === "relic"
            ? relicGameView()
            : detailTab() === "character"
              ? characterContent()
              : gearContent()}
        </Scroll>
      </View>
    </View>
  );
}
