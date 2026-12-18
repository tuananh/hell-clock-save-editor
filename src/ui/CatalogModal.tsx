import { Image, Scroll, Text, View, keymap } from "nsh";
import { Input } from "nsh/base";
import {
  AFFIXES,
  RARITY_COLORS,
  RARITY_NAMES,
  RELICS,
  RELIC_MAP,
  SIZE_FOOTPRINT,
  SIZE_NAMES,
} from "../data";
import type { RelicDef } from "../data";
import { GENERIC_RELIC_ICONS, RELIC_BG, RELIC_ICONS, UI } from "../icons";
import {
  catalogGod,
  catalogQuery,
  catalogRarity,
  catalogSelected,
  catalogSize,
  catalogTier,
  catalogUniqueOnly,
  catalogUpgrade,
  closeCatalog,
  confirmCatalogAdd,
} from "../state";
import { C, button, cleanAffixDesc, pill } from "./atoms";

function searchText(relic: RelicDef): string {
  const affixIds = new Set([
    ...relic.intrinsic,
    ...relic.primaryPool,
    ...relic.secondaryPool,
  ]);
  const affixes = [...affixIds]
    .map((id) => {
      const affix = AFFIXES[id];
      return affix ? `${affix.name} ${affix.desc ?? ""} ${affix.asset}` : "";
    })
    .join(" ");
  return [
    relic.name,
    relic.asset,
    relic.lore,
    SIZE_NAMES[relic.size],
    relic.isGeneric ? "generic" : "unique",
    affixes,
  ]
    .join(" ")
    .toLowerCase();
}

const RELIC_SEARCH_TEXT = new Map<number, string>(
  RELICS.map((relic) => [relic.id, searchText(relic)]),
);

function results(): RelicDef[] {
  const raw = catalogQuery().trim();
  const query = raw.toLowerCase();
  const size = catalogSize();
  const uniqueOnly = catalogUniqueOnly();
  const tokens = query.split(/\s+/).filter(Boolean);
  return RELICS.filter((relic) => {
    if (size >= 0 && relic.size !== size) return false;
    if (uniqueOnly && relic.isGeneric) return false;
    if (!query) return true;
    if (String(relic.id) === query || String(relic.id) === query.replace(/^#/, "")) {
      return true;
    }
    const haystack = RELIC_SEARCH_TEXT.get(relic.id) ?? "";
    return tokens.every((token) => haystack.includes(token));
  });
}

function rarityFor(relic: RelicDef): number {
  const chosen = catalogRarity();
  return chosen >= 0 ? chosen : relic.isGeneric ? 2 : 3;
}

function catalogIcon(relic: RelicDef) {
  const tier = Math.max(1, Math.min(4, catalogTier()));
  return relic.isGeneric ? GENERIC_RELIC_ICONS[relic.size]?.[tier - 1] : RELIC_ICONS[relic.id];
}

function matchingAffixes(relic: RelicDef, query: string) {
  if (!query) return [];
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const ids = new Set([
    ...relic.intrinsic,
    ...relic.primaryPool,
    ...relic.secondaryPool,
  ]);
  const matches: { name: string; description: string }[] = [];
  for (const id of ids) {
    const affix = AFFIXES[id];
    if (!affix) continue;
    const haystack = `${affix.name} ${affix.desc ?? ""} ${affix.asset}`.toLowerCase();
    if (!tokens.some((token) => haystack.includes(token))) continue;
    const description = cleanAffixDesc(affix.desc);
    if (description) matches.push({ name: affix.name, description });
  }
  return matches;
}

function catalogRow(relic: RelicDef, query: string) {
  const active = catalogSelected() === relic.id;
  const matches = matchingAffixes(relic, query).slice(0, 2);
  const icon = catalogIcon(relic);
  const bg = RELIC_BG[relic.size]?.[rarityFor(relic)] ?? RELIC_BG[relic.size]?.[0];
  const rarityColor = RARITY_COLORS[rarityFor(relic)] ?? C.gold;
  return (
    <View
      testID={`catalog-relic-${relic.id}`}
      role="button"
      onPress={() => catalogSelected.set(relic.id)}
      class="active:opacity-80"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: active ? "#8a5d2c" : "transparent",
        backgroundColor: active ? "#2a1d13" : "transparent",
      }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 3,
          overflow: "hidden",
          backgroundColor: "#260d06",
          borderWidth: 1,
          borderColor: "rgba(255,150,80,0.22)",
        }}
      >
        <Image
          src={bg}
          style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "fill" }}
        />
        {icon ? (
          <Image
            src={icon}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : null}
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontSize: 16, color: active ? C.goldHi : C.text }}>
          {relic.name}
        </Text>
        <Text style={{ fontSize: 11, color: C.faint }}>
          {`base ${relic.id}  ·  ${SIZE_NAMES[relic.size]}  ·  ${relic.isGeneric ? "generic" : "unique"}`}
        </Text>
        {matches.map((match) => (
          <Text style={{ fontSize: 11, lineHeight: 15, color: C.dim }}>
            <Text style={{ color: C.goldDim }}>{match.name}</Text>
            <Text>{` — ${match.description}`}</Text>
          </Text>
        ))}
      </View>
      {!relic.isGeneric ? (
        <Text style={{ fontSize: 9, letterSpacing: 0.8, color: rarityColor }}>UNIQUE</Text>
      ) : null}
    </View>
  );
}

function preview() {
  const id = catalogSelected();
  if (id === null) {
    return (
      <View style={{ alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 60 }}>
        <Image src={UI.frameSmall} style={{ width: 72, height: 72, opacity: 0.5 }} />
        <Text style={{ fontSize: 15, color: C.dim, textAlign: "center" }}>
          Pick a relic from the list to preview it.
        </Text>
      </View>
    );
  }
  const relic = RELIC_MAP[id];
  if (!relic) return null;
  const rarity = catalogRarity();
  const rarityIndex = rarity >= 0 ? rarity : relic.isGeneric ? 2 : 3;
  const rarityName = RARITY_NAMES[rarityIndex];
  const icon = catalogIcon(relic);
  const bg = RELIC_BG[relic.size]?.[rarityIndex] ?? RELIC_BG[relic.size]?.[0];
  return (
    <View style={{ gap: 10 }}>
      <View
        style={{
          width: 150,
          height: 150,
          alignSelf: "center",
          borderRadius: 5,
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
        {icon ? (
          <Image
            src={icon}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : null}
      </View>
      <View style={{ gap: 4 }}>
        <Text style={{ fontSize: 22, color: C.goldHi, textAlign: "center" }}>
          {relic.name}
        </Text>
        <Text
          style={{
            fontSize: 12,
            letterSpacing: 1.5,
            color: RARITY_COLORS[rarityIndex],
            textAlign: "center",
          }}
        >
          {`${rarityName.toUpperCase()} ${SIZE_NAMES[relic.size].toUpperCase()} RELIC`}
        </Text>
        <Text style={{ fontSize: 12, color: C.faint, textAlign: "center" }}>
          {`base ${relic.id}  ·  ${SIZE_FOOTPRINT[relic.size][0]}x${SIZE_FOOTPRINT[relic.size][1]}`}
        </Text>
      </View>
      {relic.intrinsic.length > 0 ? (
        <View style={{ gap: 4 }}>
          <Text style={{ fontSize: 10, letterSpacing: 1.4, color: C.gold }}>
            INTRINSIC AFFIXES
          </Text>
          {relic.intrinsic.map((affixId) => {
            const affix = AFFIXES[affixId];
            const desc = cleanAffixDesc(affix?.desc);
            return (
              <View
                style={{
                  gap: 4,
                  padding: 10,
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: "#4a3420",
                  backgroundColor: "#1a130e",
                }}
              >
                <Text style={{ fontSize: 10, letterSpacing: 1.2, color: C.goldDim }}>
                  {`AFFIX #${affixId}`}
                </Text>
                <Text style={{ fontSize: 16, lineHeight: 20, color: C.goldHi }}>
                  {affix?.name ?? `Affix ${affixId}`}
                </Text>
                {desc ? (
                  <Text style={{ fontSize: 13, lineHeight: 19, color: C.text }}>{desc}</Text>
                ) : null}
              </View>
            );
          })}
        </View>
      ) : null}
      {relic.lore ? (
        <Text style={{ fontSize: 12, color: C.faint }}>{relic.lore}</Text>
      ) : null}
      <View
        style={{
          gap: 4,
          padding: 10,
          borderRadius: 4,
          borderWidth: 1,
          borderColor: "#2e2218",
          backgroundColor: "#15100d",
        }}
      >
        <Text style={{ fontSize: 10, letterSpacing: 1.4, color: C.goldDim }}>
          CREATION SUMMARY
        </Text>
        <Text style={{ fontSize: 12, lineHeight: 17, color: C.dim }}>
          {`Will be created at tier ${catalogTier()}, rank ${catalogUpgrade()}, as a ${rarityName.toLowerCase()} ${SIZE_NAMES[relic.size].toLowerCase()} relic with ${catalogGod() ? "god rolls (1.20)" : "random rolls"}. Its intrinsic affixes are kept, the remaining explicit affixes are auto-filled from the base's primary and secondary pools, and everything can be edited afterwards in the Relic Editor.`}
        </Text>
      </View>
      <View style={{ marginTop: 4 }}>
        {button("ADD TO INVENTORY", confirmCatalogAdd, { tone: "green", testID: "catalog-add" })}
      </View>
    </View>
  );
}

export function CatalogModal() {
  keymap.bind("escape", closeCatalog, { when: "always" });
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="catalog-backdrop"
        onPress={closeCatalog}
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
          width: 1000,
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
          <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>
            RELIC CATALOG
          </Text>
          <Text style={{ fontSize: 13, color: C.faint }}>
            {`${results().length} ${results().length === 1 ? "relic" : "relics"}`}
          </Text>
          <View style={{ flex: 1 }} />
          {button("CLOSE", closeCatalog, { tone: "ghost", small: true, testID: "catalog-close" })}
        </View>

        <View class="flex-row items-center" style={{ gap: 8, flexWrap: "wrap" }}>
          <Input
            testID="catalog-search"
            value={catalogQuery()}
            onChange={({ value }) => catalogQuery.set(value)}
            placeholder="Search relics by name, description, affix or base id…"
            style={{
              flex: 1,
              minWidth: 260,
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
          {pill("ALL", catalogSize() === -1, () => catalogSize.set(-1))}
          {pill("SMALL", catalogSize() === 0, () => catalogSize.set(0))}
          {pill("LARGE", catalogSize() === 1, () => catalogSize.set(1))}
          {pill("EXALTED", catalogSize() === 2, () => catalogSize.set(2))}
          {pill("GRAND", catalogSize() === 3, () => catalogSize.set(3))}
          {pill("UNIQUE ONLY", catalogUniqueOnly(), () => catalogUniqueOnly.set(!catalogUniqueOnly()))}
        </View>

        <View
          class="flex-row items-center"
          style={{ gap: 8, flexWrap: "wrap", paddingVertical: 4, borderTopWidth: 1, borderColor: "#2a2017" }}
        >
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim }}>TIER</Text>
          {[1, 2, 3, 4].map((t) =>
            pill(String(t), catalogTier() === t, () => catalogTier.set(t), C.gold, `catalog-tier-${t}`),
          )}
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim, marginLeft: 6 }}>
            RANK
          </Text>
          {[0, 1, 2, 3, 4, 5].map((level) =>
            pill(String(level), catalogUpgrade() === level, () => catalogUpgrade.set(level), C.gold),
          )}
        </View>
        <View class="flex-row items-center" style={{ gap: 8, flexWrap: "wrap" }}>
          <Text style={{ fontSize: 10, letterSpacing: 1, color: C.dim }}>RARITY</Text>
          {pill("AUTO", catalogRarity() === -1, () => catalogRarity.set(-1), C.gold, "catalog-rarity-auto")}
          {RARITY_NAMES.map((name, index) =>
            pill(
              name.toUpperCase(),
              catalogRarity() === index,
              () => catalogRarity.set(index),
              RARITY_COLORS[index],
              `catalog-rarity-${index}`,
            ),
          )}
          {pill("GOD ROLLS", catalogGod(), () => catalogGod.set(!catalogGod()), C.emberHi, "catalog-god")}
        </View>

        <View class="flex-row" style={{ flex: 1, gap: 14, borderTopWidth: 1, borderColor: "#2a2017", paddingTop: 8 }}>
          <View style={{ flex: 1, gap: 6 }}>
            <Scroll style={{ flex: 1 }} contentStyle={{ gap: 2, paddingRight: 6 }}>
              {results().map((relic) =>
                catalogRow(relic, catalogQuery().trim().toLowerCase()),
              )}
            </Scroll>
          </View>
          <View
            style={{
              width: 320,
              borderRadius: 6,
              borderWidth: 1,
              borderColor: "#33261a",
              backgroundColor: "#15100d",
              padding: 12,
            }}
          >
            <Scroll testID="catalog-preview-scroll" style={{ flex: 1 }} contentStyle={{ gap: 8 }}>
              {preview()}
            </Scroll>
          </View>
        </View>
      </View>
    </View>
  );
}

