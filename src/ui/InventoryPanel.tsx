import { Image, Scroll, Text, View, effect } from "nsh";
import type { ViewRef } from "nsh";
import { RARITY_COLORS, RELIC_MAP, SIZE_FOOTPRINT } from "../data";
import { GENERIC_RELIC_ICONS, RELIC_BG, RELIC_ICONS, UI } from "../icons";
import { displayPosition } from "../save";
import type { RelicItem } from "../save";
import {
  addPage,
  currentPage,
  goToPage,
  onCellPress,
  openCatalog,
  pageIndex,
  removePage,
  saveData,
  selectRelic,
  selected,
} from "../state";
import { C, button, mini, rankPips } from "./atoms";
import { relicTooltip } from "./RelicTooltip";

export const CELL = 60;
const GRID_W = 7;
const GRID_H = 10;
const pageTabNodes = new Map<number, ViewRef>();

function pageTabs() {
  const save = saveData();
  if (!save) return null;
  const current = pageIndex();
  return (
    <View class="flex-row items-center" style={{ gap: 5 }}>
      {save.externalInventorySaveData.ItemPages.map((page, index) => {
        const active = current === index;
        return (
          <View
            testID={`page-${index + 1}`}
            ref={(node) => pageTabNodes.set(index, node)}
            role="button"
            onPress={() => goToPage(index)}
            class="active:opacity-70"
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              paddingHorizontal: 9,
              paddingVertical: 5,
              borderTopLeftRadius: 5,
              borderTopRightRadius: 5,
              borderWidth: 1,
              borderBottomWidth: 0,
              borderColor: active ? "#6b4a26" : "transparent",
              backgroundColor: active ? "#241a13" : "transparent",
            }}
          >
            <Text
              style={{
                fontSize: 10,
                letterSpacing: 0.9,
                color: active ? C.goldHi : C.dim,
              }}
            >
              Page {index + 1}
            </Text>
            {page.Items.length > 0 ? <Text style={{ fontSize: 9, color: C.ember }}>●</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

function cellView(x: number, y: number) {
  const hasSelection = selected() !== null;
  return (
    <View
      testID={`cell-${x}-${y}`}
      onPress={() => onCellPress(x, y)}
      style={{
        position: "absolute",
        left: x * CELL + 2,
        top: y * CELL + 2,
        width: CELL - 4,
        height: CELL - 4,
        borderRadius: 2,
        borderWidth: 1,
        borderColor: hasSelection ? "#3b2c1e" : "#281f17",
        backgroundColor: hasSelection ? "#211811" : "#17120e",
      }}
    />
  );
}

function itemView(item: RelicItem, index: number) {
  const base = RELIC_MAP[item._relicBaseDefinitionID];
  const size = base?.size ?? 0;
  const [w, h] = SIZE_FOOTPRINT[size] ?? [1, 1];
  const tierIndex = Math.max(0, Math.min(3, (item._tier ?? 1) - 1));
  const icon = base?.isGeneric
    ? GENERIC_RELIC_ICONS[size]?.[tierIndex]
    : RELIC_ICONS[item._relicBaseDefinitionID];
  const bg = RELIC_BG[size]?.[item._eRelicRarity] ?? RELIC_BG[size]?.[0];
  const rarityColor = RARITY_COLORS[item._eRelicRarity] ?? "#ffb15c";
  const active = selected() === index;
  const pos = displayPosition(item);
  return (
    <View
      testID={`relic-${index}`}
      role="button"
      onPress={() => selectRelic(index)}
      tooltip={relicTooltip(item)}
      class="active:opacity-90"
      style={{
        position: "absolute",
        left: pos.x * CELL + 2,
        top: pos.y * CELL + 2,
        width: w * CELL - 4,
        height: h * CELL - 4,
        borderRadius: 3,
        borderWidth: active ? 2 : 1,
        borderColor: active ? "#ffd08a" : rarityColor,
        backgroundColor: "#260d06",
        overflow: "hidden",
        boxShadow: active
          ? "0 0 16px rgba(255,120,30,0.85)"
          : "0 2px 4px rgba(0,0,0,0.55)",
      }}
    >
      <Image
        src={bg}
        style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "fill" }}
      />
      {item._isCorrupted ? (
        <Image
          testID={`corruption-${index}`}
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
        <Text style={{ position: "absolute", right: 4, top: 0, fontSize: 11, color: "#ffe2a6" }}>✦</Text>
      ) : null}
      {rankPips(item._upgradeLevel ?? 0)}
    </View>
  );
}

function grid() {
  const page = currentPage();
  if (!page) {
    return (
      <View
        style={{
          width: GRID_W * CELL,
          height: GRID_H * CELL,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 4,
          borderWidth: 1,
          borderColor: C.border,
          backgroundColor: "#0d0a08",
          gap: 10,
        }}
      >
        <Text style={{ fontSize: 15, color: C.gold, letterSpacing: 2 }}>
          NO SAVE LOADED
        </Text>
        <Text style={{ fontSize: 14, color: C.dim, textAlign: "center" }}>
          Press LOAD to open a save file.
        </Text>
      </View>
    );
  }
  const cells: ReturnType<typeof cellView>[] = [];
  for (let y = 0; y < GRID_H; y++) {
    for (let x = 0; x < GRID_W; x++) cells.push(cellView(x, y));
  }
  return (
    <View testID="grid" style={{ position: "relative", width: GRID_W * CELL, height: GRID_H * CELL }}>
      {cells}
      {page.Items.map((item, index) => itemView(item, index))}
    </View>
  );
}

function countLabel() {
  const page = currentPage();
  if (!page) return "";
  return `${page.Items.length} relics`;
}

export function InventoryPanel() {
  effect(() => {
    const index = pageIndex();
    pageTabNodes.get(index)?.reveal({ horizontal: "nearest", animated: true });
  });
  return (
    <View
      testID="inventory-panel"
      style={{
        width: 464,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: C.border,
        backgroundColor: C.panel,
        padding: 13,
        gap: 9,
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
      }}
    >
      <View class="flex-row items-center" style={{ gap: 10, minHeight: 24 }}>
        <Text style={{ fontSize: 12, letterSpacing: 2, color: C.gold }}>
          RELIC INVENTORY
        </Text>
        <View style={{ flex: 1 }} />
        <Text style={{ fontSize: 12, color: C.faint }}>
          {`page ${pageIndex() + 1} / ${saveData()?.externalInventorySaveData.ItemPages.length ?? 1}`}
        </Text>
        {mini("‹", () => goToPage(pageIndex() - 1), "dim", "prev-page")}
        {mini("›", () => goToPage(pageIndex() + 1), "dim", "next-page")}
      </View>
      <Scroll
        testID="page-tabs"
        horizontal
        style={{ height: 34, flexGrow: 0 }}
        contentStyle={{ flexDirection: "row", alignItems: "center", gap: 5, paddingRight: 4 }}
      >
        {pageTabs()}
      </Scroll>
      <View style={{ height: 1, backgroundColor: "#2a2017" }} />
      {grid()}
      <View class="flex-row items-center" style={{ gap: 8 }}>
        {button("ADD RELIC", openCatalog, { tone: "green", testID: "add-relic" })}
        {button("+ PAGE", addPage, { tone: "ghost", small: true, testID: "add-page" })}
        {button("REMOVE PAGE", removePage, { tone: "ghost", small: true, testID: "remove-page" })}
        <View style={{ flex: 1 }} />
        <Text testID="relic-count" style={{ fontSize: 12, color: C.dim }}>
          {countLabel()}
        </Text>
      </View>
    </View>
  );
}
