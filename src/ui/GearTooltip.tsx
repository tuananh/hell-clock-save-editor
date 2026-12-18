import { Image, Text, View } from "nsh";
import { Tooltip } from "nsh/base";
import { GEAR_INFO, GEAR_SLOT_NAMES } from "../gearData";
import type { GearInfo } from "../gearData";
import { GEAR_ICONS } from "../gearIcons";
import { BLESSED_RARITY, GEAR_STAT_META, GEAR_VARIANT_STATS } from "../gearStats";
import type { GearStatModifier } from "../gearStats";
import { UI } from "../icons";
import { C, formatNumber } from "./atoms";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function roman(value: number): string {
  const index = Math.max(0, Math.min(ROMAN.length - 1, Math.floor(value) - 1));
  return ROMAN[index] ?? String(value);
}

function clampVariant(info: GearInfo | undefined, variant: number): number {
  const count = info?.variants.length ?? 0;
  if (count === 0) return 0;
  return Math.max(0, Math.min(count - 1, Math.floor(variant)));
}

function variantName(info: GearInfo | undefined, variant: number): string {
  if (!info) return "Gear";
  if (info.variants.length === 0) return info.name;
  return info.variants[clampVariant(info, variant)] ?? info.name;
}

function variantIcon(id: number, variant: number) {
  const icons = GEAR_ICONS[id];
  if (!icons || icons.length === 0) return null;
  return icons[Math.max(0, Math.min(icons.length - 1, variant))] ?? icons[0];
}

function rarityMultiplier(roll: number): number {
  const normalized = Math.max(0, Math.min(1, roll));
  return (
    BLESSED_RARITY.multiplierMin +
    (BLESSED_RARITY.multiplierMax - BLESSED_RARITY.multiplierMin) * normalized
  );
}

function modifierText(
  modifier: GearStatModifier,
  multiplier: number,
): { value: string; label: string } | null {
  const meta = GEAR_STAT_META[modifier.stat];
  if (!meta) return null;
  if (modifier.modifierType === 0) {
    const amount = modifier.value * multiplier;
    const percent = meta.format === 2;
    const number = percent ? amount * 100 : amount;
    const sign = number < 0 ? "-" : "+";
    return {
      value: `${sign}${formatNumber(Math.floor(Math.abs(number)))}${percent ? "%" : ""}`,
      label: meta.label,
    };
  }
  const amount = 1 + (modifier.value - 1) * multiplier;
  if (modifier.modifierType === 2) {
    return {
      value: `[+]${formatNumber(Math.floor(Math.abs((amount - 1) * 100)))}%`,
      label: meta.label,
    };
  }
  return {
    value: `[x]${formatNumber(Math.floor(Math.abs(amount * 100)))}%`,
    label: meta.label,
  };
}

function gearDivider() {
  return (
    <View class="flex-row items-center" style={{ gap: 6 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: "#3e2f21" }} />
      <Text style={{ fontSize: 10, color: C.goldDim }}>◆</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: "#3e2f21" }} />
    </View>
  );
}

export function gearDetail(gear: any, iconSize = 124) {
  const info = GEAR_INFO[gear._gearDefinitionHashId];
  const variant = clampVariant(info, Number(gear._variantIndex ?? 0));
  const name = variantName(info, variant);
  const slot = info?.slot ?? -1;
  const subtitle = `${BLESSED_RARITY.name} ${GEAR_SLOT_NAMES[slot] ?? "Gear"}`.toUpperCase();
  const roll = typeof gear._multiplier === "number" ? gear._multiplier : 0;
  const multiplier = rarityMultiplier(roll);
  const modifiers = (GEAR_VARIANT_STATS[gear._gearDefinitionHashId]?.[variant] ?? [])
    .map((modifier) => modifierText(modifier, multiplier))
    .filter((line): line is { value: string; label: string } => line !== null);
  const icon = variantIcon(gear._gearDefinitionHashId, variant);
  return (
    <View style={{ gap: 10 }}>
      <View class="flex-row" style={{ gap: 12, alignItems: "flex-start" }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontSize: 27, lineHeight: 31, color: C.goldHi }}>{name}</Text>
          <Text style={{ fontSize: 13, letterSpacing: 1.3, color: "#b08a57" }}>
            {subtitle}
          </Text>
          <Text style={{ fontSize: 15, color: C.dim }}>
            {`TIER ${roman(info?.tier ?? 1)}`}
          </Text>
        </View>
        {icon ? (
          <Image
            src={icon}
            style={{ width: iconSize, height: Math.round(iconSize * 0.72), objectFit: "contain" }}
          />
        ) : (
          <Image src={UI.frameSmall} style={{ width: 72, height: 72, opacity: 0.7 }} />
        )}
      </View>
      {gearDivider()}
      <View style={{ gap: 7 }}>
        {modifiers.length === 0 ? (
          <Text style={{ fontSize: 14, color: C.faint }}>No stat modifiers.</Text>
        ) : (
          modifiers.map((line) => (
            <View
              style={{
                paddingHorizontal: 11,
                paddingVertical: 8,
                borderRadius: 3,
                borderWidth: 1,
                borderColor: "#1f1710",
                backgroundColor: "#0c0907",
              }}
            >
              <Text style={{ fontSize: 18, lineHeight: 24 }}>
                <Text style={{ color: C.goldHi }}>{line.value}</Text>
                <Text style={{ color: C.text }}>{` ${line.label}`}</Text>
              </Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

export function gearTooltip(gear: any) {
  return (
    <Tooltip
      delay={150}
      placement="top"
      style={{
        width: 440,
        padding: 18,
        gap: 10,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: C.gold,
        backgroundColor: "#0a0806",
        boxShadow: "0 18px 50px rgba(0,0,0,0.82)",
      }}
    >
      {gearDetail(gear)}
    </Tooltip>
  );
}
