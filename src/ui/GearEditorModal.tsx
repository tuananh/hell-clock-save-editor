import { Image, Scroll, Text, View, keymap } from "nsh";
import { GEAR_INFO, GEAR_SLOT_NAMES } from "../gearData";
import type { GearInfo } from "../gearData";
import { GEAR_ICONS } from "../gearIcons";
import {
  closeGearEditor,
  gearEditorTarget,
  saveData,
  setGearDefinition,
  setGearRoll,
  setGearVariant,
} from "../state";
import { C, button, mini, pill } from "./atoms";
import { gearDetail } from "./GearTooltip";

function clampVariant(info: GearInfo, variant: number): number {
  return Math.max(0, Math.min(Math.max(0, info.variants.length - 1), variant));
}

function variantName(info: GearInfo, variant: number): string {
  if (info.variants.length === 0) return info.name;
  return info.variants[clampVariant(info, variant)] ?? info.name;
}

function variantIcon(id: number, variant: number) {
  const icons = GEAR_ICONS[id];
  if (!icons || icons.length === 0) return null;
  return icons[Math.max(0, Math.min(icons.length - 1, variant))] ?? icons[0];
}

export function GearEditorModal() {
  keymap.bind("escape", closeGearEditor, { when: "always" });
  return (
    <View
      testID="gear-editor"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 52,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="gear-editor-backdrop"
        onPress={closeGearEditor}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.74)",
        }}
      />
      {gearEditorBody()}
    </View>
  );
}

function gearEditorBody() {
  const target = gearEditorTarget();
  const save = saveData();
  if (!target || !save) return null;
  const raw = save as any;
  const list =
    target.source === "equipped"
      ? (raw._blessedGearLoadoutsSaveData?._loadouts?.[0]?._gear ?? [])
      : (raw._blessedGearStashData?._gearData ?? []);
  const gear = list[target.index];
  if (!gear) return null;
  const def = GEAR_INFO[gear._gearDefinitionHashId];
  const source = target.source;
  const slot = def?.slot ?? -1;
  const slotName = GEAR_SLOT_NAMES[slot] ?? "Gear";
  const currentVariant = Math.max(0, gear._variantIndex ?? 0);
  const roll = typeof gear._multiplier === "number" ? gear._multiplier : 0;
  const choices = Object.values(GEAR_INFO)
    .filter((info) => info.slot === slot)
    .sort((a, b) => a.tier - b.tier || a.id - b.id);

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
          <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>GEAR EDITOR</Text>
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
            {source === "equipped" ? "EQUIPPED" : "STASH"}
          </Text>
          <View style={{ flex: 1 }} />
          {button("CLOSE", closeGearEditor, { tone: "ghost", small: true, testID: "gear-editor-close" })}
        </View>

        <Scroll style={{ flex: 1 }} contentStyle={{ gap: 14, paddingRight: 6 }}>
          <View
            style={{
              borderRadius: 6,
              borderWidth: 1,
              borderColor: "#3a2a1b",
              backgroundColor: "#0c0907",
              padding: 14,
            }}
          >
            {gearDetail(gear, 140)}
          </View>
          <View class="flex-row items-center" style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, color: C.faint }}>
              {`variant ${currentVariant + 1}${def?.variants.length ? ` / ${def.variants.length}` : ""}`}
            </Text>
            <Text style={{ fontSize: 12, color: C.faint }}>
              {`id ${gear._gearDefinitionHashId}`}
            </Text>
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>VARIANT</Text>
            {def && def.variants.length > 0 ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {def.variants.map((variant, index) =>
                  pill(
                    variant,
                    currentVariant === index,
                    () => setGearVariant(index),
                    C.gold,
                    `gear-variant-${index}`,
                  ),
                )}
              </View>
            ) : (
              <Text style={{ fontSize: 13, color: C.faint }}>This base has no variants.</Text>
            )}
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>ROLL</Text>
            <View class="flex-row items-center" style={{ gap: 8, flexWrap: "wrap" }}>
              <Text testID="gear-roll" style={{ fontSize: 24, color: C.goldHi }}>
                {roll.toFixed(3)}
              </Text>
              {mini("−0.10", () => setGearRoll(roll - 0.1), "dim", "gear-roll-minus-10")}
              {mini("−0.01", () => setGearRoll(roll - 0.01), "dim", "gear-roll-minus-01")}
              {mini("+0.01", () => setGearRoll(roll + 0.01), "dim", "gear-roll-plus-01")}
              {mini("+0.10", () => setGearRoll(roll + 0.1), "dim", "gear-roll-plus-10")}
              {mini("MIN", () => setGearRoll(0), "dim", "gear-roll-min")}
              {mini("MAX", () => setGearRoll(1), "gold", "gear-roll-max")}
            </View>
            <Text style={{ fontSize: 12, color: C.faint }}>
              The gear roll is saved as `_multiplier` (0.000–1.000).
            </Text>
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>
              {`BASE GEAR · ${slotName}`}
            </Text>
            <View style={{ gap: 4 }}>
              {choices.map((info) => {
                const active = info.id === gear._gearDefinitionHashId;
                const itemIcon = variantIcon(info.id, currentVariant);
                const itemName = variantName(info, currentVariant);
                return (
                  <View
                    testID={`gear-base-${info.id}`}
                    role="button"
                    onPress={() => setGearDefinition(info.id)}
                    class="active:opacity-80"
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 9,
                      paddingHorizontal: 8,
                      paddingVertical: 5,
                      borderRadius: 4,
                      borderWidth: 1,
                      borderColor: active ? "#8a5d2c" : "#211810",
                      backgroundColor: active ? "#2a1d13" : "#14100d",
                    }}
                  >
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 4,
                        backgroundColor: "#17110d",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {itemIcon ? (
                        <Image src={itemIcon} style={{ width: 36, height: 36, objectFit: "contain" }} />
                      ) : null}
                    </View>
                    <View style={{ flex: 1, gap: 1 }}>
                      <Text style={{ fontSize: 15, color: C.text }}>{itemName}</Text>
                      <Text style={{ fontSize: 11, color: C.faint }}>
                        {`tier ${info.tier}  ·  id ${info.id}`}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
            <Text style={{ fontSize: 12, color: C.faint }}>
              Changing the base keeps the current roll and clamps the variant to the new base.
            </Text>
          </View>
      </Scroll>
    </View>
  );
}
