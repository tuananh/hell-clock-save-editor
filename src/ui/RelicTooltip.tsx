import { Image, Text, View } from "nsh";
import { Tooltip } from "nsh/base";
import { AFFIX_META } from "../affixMeta";
import { AFFIXES, RARITY_COLORS, RELIC_MAP, SIZE_NAMES } from "../data";
import { CORRUPTED_TEXT } from "../corruptedText";
import { UI } from "../icons";
import type { AffixInstance, ImplicitAffix, RelicItem } from "../save";
import { C, formatNumber } from "./atoms";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function roman(value: number): string {
  const index = Math.max(0, Math.min(ROMAN.length - 1, Math.floor(value) - 1));
  return ROMAN[index] ?? String(value);
}

function cleanName(name: string | undefined, fallback: string): string {
  const clean = (name ?? "")
    .replace(/^Stat - Implicit - /, "")
    .replace(/^Stat - /, "")
    .replace(/ Affix$/, "")
    .trim();
  return clean || fallback;
}

function relicTitle(item: RelicItem): string {
  const base = RELIC_MAP[item._relicBaseDefinitionID];
  const baseName = base?.name ?? `Relic ${item._relicBaseDefinitionID}`;
  if (!base?.isGeneric) return baseName;
  const names = item._affixesData
    .map((affix) => AFFIXES[affix._relicAffixDefinitionId]?.name)
    .filter((name): name is string => typeof name === "string" && name.length > 0);
  if (item._eRelicRarity >= 2) {
    if (names.length >= 2) return `${names[0]} ${baseName} of ${names[1]}`;
    if (names.length === 1) return `${names[0]} ${baseName}`;
    return baseName;
  }
  if (names.length >= 1) return `${baseName} of ${names[0]}`;
  return baseName;
}

function rawAffixValue(affix: AffixInstance): number | null {
  const def = AFFIXES[affix._relicAffixDefinitionId];
  if (!def || def.ranges.length === 0) return null;
  const range = def.ranges.find((entry) => entry.tier === affix._tier) ?? def.ranges[0];
  if (!range) return null;
  return range.min + (range.max - range.min) * affix._rollValue;
}

function upgradedValue(affix: AffixInstance, rank: number): number | null {
  const raw = rawAffixValue(affix);
  if (raw === null) return null;
  const meta = AFFIX_META[affix._relicAffixDefinitionId];
  if (!meta) return raw;
  const level = Math.max(0, Math.min(meta.upgrades.length - 1, Math.floor(rank)));
  const modifier = meta.upgrades[level] ?? (meta.op === 0 ? 0 : 1);
  if (meta.op === 0) return raw + modifier;
  if (meta.op === 1) return raw * modifier;
  if (meta.op === 2) return (raw - 1) * modifier + 1;
  return raw;
}

function displayValue(value: number, meta: NonNullable<ReturnType<typeof getMeta>>): string {
  const percentage =
    meta.kind === "status" ||
    (meta.statModifierType !== undefined && meta.statModifierType !== 0) ||
    meta.format === 2;
  const number = percentage ? (meta.kind === "status" || meta.statModifierType ? value - 1 : value) * 100 : value;
  const sign = number < 0 ? "-" : meta.prefix || "";
  return `${sign}${formatNumber(Math.abs(Math.round(number)))}${percentage ? "%" : ""}`;
}

function getMeta(id: number) {
  return AFFIX_META[id];
}

function cleanText(text: string): string {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/\\n|\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function affixEffect(affix: AffixInstance, rank: number): string {
  const def = AFFIXES[affix._relicAffixDefinitionId];
  if (!def) return `Affix ${affix._relicAffixDefinitionId}`;
  const meta = getMeta(affix._relicAffixDefinitionId);
  if (!meta) {
    const corrupted = CORRUPTED_TEXT[affix._relicAffixDefinitionId];
    if (corrupted) return corrupted.description;
    const desc = cleanText((def.desc ?? "").replace(/\{\d\}/g, "?"));
    if (desc) return desc;
    return cleanName(def.name, `Affix ${affix._relicAffixDefinitionId}`);
  }
  const value = upgradedValue(affix, rank);
  if (value === null) return cleanName(def.name, `Affix ${affix._relicAffixDefinitionId}`);
  const formatted = displayValue(value, meta);
  const template = def.desc ?? "";
  if (template) {
    const text = template
      .replace(/\{0\}/g, meta.label)
      .replace(/\{1\}/g, formatted)
      .replace(/\{\d\}/g, "");
    return cleanText(text);
  }
  return `${formatted} ${meta.label}`;
}

function rankStars(level: number) {
  const count = Math.max(0, Math.min(5, Math.floor(level)));
  return (
    <Text style={{ fontSize: 18, letterSpacing: 1 }}>
      <Text style={{ color: "#f1e6d6" }}>{"★".repeat(count)}</Text>
      <Text style={{ color: "#4a3b2c" }}>{"★".repeat(5 - count)}</Text>
    </Text>
  );
}

function divider() {
  return (
    <View class="flex-row items-center" style={{ gap: 6 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: "#3e2f21" }} />
      <Text style={{ fontSize: 10, color: C.goldDim }}>◆</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: "#3e2f21" }} />
    </View>
  );
}

function bulletColor(affix: AffixInstance): string {
  if (affix._locked) return "#58c93f";
  return "#d8ccb8";
}

function effectRow(affix: AffixInstance, rank: number, special = false) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        gap: special ? 11 : 8,
        paddingVertical: special ? 2 : 6,
      }}
    >
      <Image
        src={UI.affixBullet}
        style={{
          width: special ? 30 : 14,
          height: special ? 30 : 14,
          marginTop: special ? 1 : 4,
          tintColor: special ? "#f0e6d2" : bulletColor(affix),
        }}
      />
      <Text
        style={{
          flex: 1,
          fontSize: special ? 20 : 16,
          lineHeight: special ? 26 : 22,
          color: "#e6d8c4",
        }}
      >
        {affixEffect(affix, rank)}
      </Text>
    </View>
  );
}

function implicitEffect(implicit: ImplicitAffix, rank: number) {
  return <>{effectRow(implicit._relicAffixData, rank)}</>;
}

export function relicTooltip(item: RelicItem) {
  const base = RELIC_MAP[item._relicBaseDefinitionID];
  const rarityColor = RARITY_COLORS[item._eRelicRarity] ?? C.goldHi;
  const sizeName = SIZE_NAMES[base?.size ?? 0] ?? "Relic";
  const special = item._eRelicRarity >= 2 ? item._affixesData[0] : null;
  const common = special ? item._affixesData.slice(1) : item._affixesData;
  return (
    <Tooltip
      delay={150}
      placement="top"
      style={{
        width: 460,
        padding: 18,
        gap: 8,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: rarityColor,
        backgroundColor: "#0a0806",
        boxShadow: "0 18px 50px rgba(0,0,0,0.82)",
      }}
    >
      <View style={{ gap: 4 }}>
        <Text style={{ fontSize: 25, lineHeight: 29, color: rarityColor }}>
          {relicTitle(item)}
        </Text>
        <Text style={{ fontSize: 13, letterSpacing: 1.3, color: C.dim }}>
          {`${sizeName.toUpperCase()} RELIC`}
        </Text>
        <Text style={{ fontSize: 13, letterSpacing: 1.3, color: C.dim }}>
          {`TIER ${roman(item._tier ?? 1)}`}
        </Text>
        <View class="flex-row items-center" style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, letterSpacing: 1.3, color: C.dim }}>RANK</Text>
          {rankStars(item._upgradeLevel ?? 0)}
        </View>
      </View>
      {divider()}
      {special ? (
        <>
          {effectRow(special, item._upgradeLevel ?? 0, true)}
          {divider()}
        </>
      ) : null}
      {common.length > 0 ? (
        <View>
          {common.map((affix) => (
            <View>{effectRow(affix, item._upgradeLevel ?? 0)}</View>
          ))}
        </View>
      ) : null}
      {item._implicitAffixesData.length > 0 ? (
        <>
          {divider()}
          <View>
            {item._implicitAffixesData.map((implicit) => (
              <View>{implicitEffect(implicit, item._upgradeLevel ?? 0)}</View>
            ))}
          </View>
        </>
      ) : null}
    </Tooltip>
  );
}
