import { Image, Text, View, keymap } from "nsh";
import { UI } from "../icons";
import { closeSoulEditor, saveData, setSoulStones } from "../state";
import { C, button, formatNumber, mini } from "./atoms";

export function SoulEditorModal() {
  keymap.bind("escape", closeSoulEditor, { when: "always" });
  return (
    <View
      testID="soul-editor"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 55,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        testID="soul-editor-backdrop"
        onPress={closeSoulEditor}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.74)",
        }}
      />
      {soulEditorBody()}
    </View>
  );
}

function soulEditorBody() {
  const save = saveData();
  if (!save) return null;
  const soul = save.soulStones ?? 0;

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
        <Text style={{ fontSize: 21, letterSpacing: 3, color: C.goldHi }}>SOUL STONE EDITOR</Text>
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
          CURRENCY
        </Text>
        <View style={{ flex: 1 }} />
        {button("CLOSE", closeSoulEditor, { tone: "ghost", small: true, testID: "soul-editor-close" })}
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
          <Image src={UI.soulstonePurple} style={{ width: 78, height: 78, objectFit: "contain" }} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontSize: 26, color: C.goldHi }}>Soul Stones</Text>
          <Text style={{ fontSize: 13, color: C.dim }}>Hell Clock currency</Text>
          <Text style={{ fontSize: 12, color: C.faint }}>{`stored at save.soulStones  ·  ${formatNumber(soul)}`}</Text>
        </View>
      </View>

      <View style={{ gap: 7, paddingTop: 4, borderTopWidth: 1, borderColor: "#2a2017" }}>
        <Text style={{ fontSize: 12, letterSpacing: 1.8, color: C.gold }}>AMOUNT</Text>
        <Text testID="soul-amount" style={{ fontSize: 28, color: C.goldHi }}>
          {formatNumber(soul)}
        </Text>
        <View class="flex-row items-center" style={{ gap: 7, flexWrap: "wrap" }}>
          {mini("−100K", () => setSoulStones(soul - 100000), "dim", "soul-minus-100000")}
          {mini("−10K", () => setSoulStones(soul - 10000), "dim", "soul-minus-10000")}
          {mini("−1K", () => setSoulStones(soul - 1000), "dim", "soul-minus-1000")}
          {mini("+1K", () => setSoulStones(soul + 1000), "dim", "soul-plus-1000")}
          {mini("+10K", () => setSoulStones(soul + 10000), "dim", "soul-plus-10000")}
          {mini("+100K", () => setSoulStones(soul + 100000), "dim", "soul-plus-100000")}
          {mini("MIN", () => setSoulStones(0), "gold", "soul-min")}
        </View>
        <Text style={{ fontSize: 12, color: C.faint }}>
          Changes apply immediately, are undoable, and are saved with the save file.
        </Text>
      </View>
    </View>
  );
}
