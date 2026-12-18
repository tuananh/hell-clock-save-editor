import { Image, Text, View, keymap } from "nsh";
import { CURRENCIES } from "../data";
import { TOOL_ICONS, UI } from "../icons";
import {
  closeToolEditor,
  saveData,
  setCurrencyAmount,
  setCurrencyFragments,
  toolEditorTarget,
} from "../state";
import { C, button, formatNumber, mini } from "./atoms";

export function ToolEditorModal() {
  keymap.bind("escape", closeToolEditor, { when: "always" });
  return (
    <View
      testID="tool-editor"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 54,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="tool-editor-backdrop"
        onPress={closeToolEditor}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.74)",
        }}
      />
      {toolEditorBody()}
    </View>
  );
}

function toolEditorBody() {
  const id = toolEditorTarget();
  const save = saveData();
  if (id === null || !save) return null;
  const def = CURRENCIES.find((currency) => currency.id === id);
  if (!def) return null;
  const currencies = save.currencySaveData?._persistentData ?? [];
  const entry = currencies.find((currency) => currency._currencyID === id);
  const amount = entry?._amount ?? 0;
  const fragments = entry?._fragmentAmount ?? 0;
  const icon = TOOL_ICONS[id] ?? UI.toolIcon;

  return (
    <View
      style={{
        width: 640,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#5d4123",
        backgroundColor: "#100c09",
        padding: 16,
        gap: 14,
        boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
      }}
    >
      <View class="flex-row items-center" style={{ gap: 12 }}>
        <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>TOOL EDITOR</Text>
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
          CLOCKMAKER'S TOOL
        </Text>
        <View style={{ flex: 1 }} />
        {button("CLOSE", closeToolEditor, { tone: "ghost", small: true, testID: "tool-editor-close" })}
      </View>

      <View class="flex-row items-center" style={{ gap: 14 }}>
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 6,
            borderWidth: 1,
            borderColor: "rgba(255,150,80,0.25)",
            backgroundColor: "#17110d",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image src={icon} style={{ width: 90, height: 90, objectFit: "contain" }} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontSize: 26, color: C.goldHi }}>{def.name}</Text>
          <Text style={{ fontSize: 13, color: C.dim }}>{`Clockmaker's Tool  ·  id ${id}`}</Text>
          <Text style={{ fontSize: 12, color: C.faint }}>
            {`amount ${formatNumber(amount)}  ·  fragments ${formatNumber(fragments)}`}
          </Text>
        </View>
      </View>

      <View
        style={{
          gap: 7,
          paddingTop: 4,
          borderTopWidth: 1,
          borderColor: "#2a2017",
        }}
      >
        <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>AMOUNT</Text>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          <Text testID="tool-amount" style={{ fontSize: 26, color: C.goldHi, minWidth: 64 }}>
            {formatNumber(amount)}
          </Text>
          {mini("−100", () => setCurrencyAmount(id, amount - 100), "dim", "tool-amount-minus-100")}
          {mini("−10", () => setCurrencyAmount(id, amount - 10), "dim", "tool-amount-minus-10")}
          {mini("−1", () => setCurrencyAmount(id, amount - 1), "dim", "tool-amount-minus-1")}
          {mini("+1", () => setCurrencyAmount(id, amount + 1), "dim", "tool-amount-plus-1")}
          {mini("+10", () => setCurrencyAmount(id, amount + 10), "dim", "tool-amount-plus-10")}
          {mini("+100", () => setCurrencyAmount(id, amount + 100), "dim", "tool-amount-plus-100")}
          {mini("MIN", () => setCurrencyAmount(id, 0), "dim", "tool-amount-min")}
          {mini("MAX 999", () => setCurrencyAmount(id, 999), "gold", "tool-amount-max")}
        </View>
        <Text style={{ fontSize: 12, color: C.faint }}>
          The game caps tool amounts at 999 (`currencySaveData._persistentData[]._amount`).
        </Text>
      </View>

      <View
        style={{
          gap: 7,
          paddingTop: 4,
          borderTopWidth: 1,
          borderColor: "#2a2017",
        }}
      >
        <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>FRAGMENTS</Text>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          <Text testID="tool-fragments" style={{ fontSize: 26, color: C.goldHi, minWidth: 64 }}>
            {formatNumber(fragments)}
          </Text>
          {mini("−100", () => setCurrencyFragments(id, fragments - 100), "dim", "tool-fragments-minus-100")}
          {mini("−10", () => setCurrencyFragments(id, fragments - 10), "dim", "tool-fragments-minus-10")}
          {mini("−1", () => setCurrencyFragments(id, fragments - 1), "dim", "tool-fragments-minus-1")}
          {mini("+1", () => setCurrencyFragments(id, fragments + 1), "dim", "tool-fragments-plus-1")}
          {mini("+10", () => setCurrencyFragments(id, fragments + 10), "dim", "tool-fragments-plus-10")}
          {mini("+100", () => setCurrencyFragments(id, fragments + 100), "dim", "tool-fragments-plus-100")}
          {mini("MIN", () => setCurrencyFragments(id, 0), "dim", "tool-fragments-min")}
        </View>
        <Text style={{ fontSize: 12, color: C.faint }}>
          Fragments are stored separately in `_fragmentAmount` and have no 999 display cap.
        </Text>
      </View>
    </View>
  );
}
