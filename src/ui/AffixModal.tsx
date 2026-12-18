import { Image, Scroll, Text, View, keymap } from "nsh";
import { Input } from "nsh/base";
import { AFFIX_LIST, RARITY_COLORS, RELIC_MAP } from "../data";
import type { AffixDef } from "../data";
import { IMPLICIT_CATEGORY_COLORS, IMPLICIT_CATEGORY_NAMES, IMPLICIT_POOLS } from "../implicitData";
import { CORRUPTED_CATEGORY, CORRUPTED_TEXT } from "../corruptedText";
import { UI } from "../icons";
import {
  affixPickerMode,
  affixQuery,
  addAffix,
  addImplicitAffix,
  closeAffixPicker,
  implicitCategory,
  selectedItem,
} from "../state";
import { C, button, cleanAffixDesc, pill } from "./atoms";

function corruptedText(affix: AffixDef) {
  if (affixPickerMode() !== "implicit" || implicitCategory() !== CORRUPTED_CATEGORY) {
    return null;
  }
  return CORRUPTED_TEXT[affix.id] ?? null;
}

function results(): AffixDef[] {
  const query = affixQuery().trim().toLowerCase();
  let list = AFFIX_LIST;
  if (affixPickerMode() === "implicit") {
    const item = selectedItem();
    const size = item ? RELIC_MAP[item._relicBaseDefinitionID]?.size ?? 0 : 0;
    const allowed = new Set(IMPLICIT_POOLS[size]?.[implicitCategory()] ?? []);
    list = list.filter((affix) => allowed.has(affix.id));
  }
  if (!query) return list;
  return list.filter((affix) => {
    const text = corruptedText(affix);
    return (
      (text?.name ?? affix.name).toLowerCase().includes(query) ||
      (text?.description ?? affix.desc).toLowerCase().includes(query) ||
      affix.asset.toLowerCase().includes(query) ||
      String(affix.id) === query ||
      String(affix.id) === query.replace(/^#/, "")
    );
  });
}

function affixRow(affix: AffixDef) {
  const color = RARITY_COLORS[affix.rarity] ?? C.gold;
  const corrupted = corruptedText(affix);
  const name = corrupted?.name ?? affix.name;
  const desc = corrupted?.description ?? cleanAffixDesc(affix.desc);
  return (
    <View
      testID={`affix-row-${affix.id}`}
      role="button"
      onPress={() => {
        if (affixPickerMode() === "implicit") {
          addImplicitAffix(affix.id, implicitCategory());
        } else {
          addAffix(affix.id);
        }
        closeAffixPicker();
      }}
      class="active:opacity-70"
      style={{
        flexDirection: "row",
        gap: 9,
        paddingHorizontal: 8,
        paddingVertical: 7,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: "#211810",
        backgroundColor: "#14100d",
      }}
    >
      <Image src={UI.affixBullet} style={{ width: 14, height: 14, marginTop: 4, tintColor: color }} />
      <View style={{ flex: 1, gap: 2 }}>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 16, color: C.text }}>{name}</Text>
          <Text style={{ fontSize: 11, color: C.faint }}>{`#${affix.id}`}</Text>
          <Text style={{ fontSize: 9, letterSpacing: 0.8, color }}>
            {affixPickerMode() === "implicit"
              ? (IMPLICIT_CATEGORY_NAMES[implicitCategory()] ?? "Implicit").toUpperCase()
              : ["COMMON", "MAGIC", "RARE", "UNIQUE"][affix.rarity] ?? "AFFIX"}
          </Text>
        </View>
        {desc ? (
          <Text style={{ fontSize: 12, color: C.dim }}>{desc}</Text>
        ) : (
          <Text style={{ fontSize: 12, color: C.faint }}>{affix.asset}</Text>
        )}
      </View>
    </View>
  );
}

export function AffixModal() {
  keymap.bind("escape", closeAffixPicker, { when: "always" });
  const item = selectedItem();
  const mode = affixPickerMode();
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="affix-backdrop"
        onPress={closeAffixPicker}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.74)",
        }}
      />
      <View
        style={{
          width: 800,
          height: 640,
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
          <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>
            {mode === "implicit" ? "ADD IMPLICIT AFFIX" : "ADD AFFIX"}
          </Text>
          <Text style={{ fontSize: 13, color: C.faint }}>
            {`to ${item ? item._relicBaseDefinitionID : "—"} · ${results().length} matches`}
          </Text>
          <View style={{ flex: 1 }} />
          {button("CLOSE", closeAffixPicker, { tone: "ghost", small: true, testID: "affix-close" })}
        </View>
        <Input
          testID="affix-search"
          value={affixQuery()}
          onChange={({ value }) => affixQuery.set(value)}
          placeholder={
            mode === "implicit"
              ? "Search implicit affixes by name, asset, id or description…"
              : "Search affixes by name, asset, id or description…"
          }
          style={{
            height: 34,
            paddingHorizontal: 10,
            borderRadius: 3,
            borderWidth: 1,
            borderColor: C.border,
            backgroundColor: "#0b0806",
            color: C.text,
            fontSize: 13,
          }}
        />
        {mode === "implicit" ? (
          <View class="flex-row items-center" style={{ gap: 6, flexWrap: "wrap" }}>
            {IMPLICIT_CATEGORY_NAMES.map((name, category) =>
              pill(
                name.toUpperCase(),
                implicitCategory() === category,
                () => implicitCategory.set(category),
                IMPLICIT_CATEGORY_COLORS[category],
                `implicit-category-${category}`,
              ),
            )}
          </View>
        ) : null}
        <Scroll style={{ flex: 1 }} contentStyle={{ gap: 4, paddingRight: 6 }}>
          {results().map((affix) => affixRow(affix))}
        </Scroll>
      </View>
    </View>
  );
}
