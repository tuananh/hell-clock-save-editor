import { Text, View } from "nsh";


export const C = {
  bg: "#070504",
  panel: "#14100d",
  panel2: "#1c1611",
  panel3: "#231b15",
  border: "#3a2a1b",
  borderHi: "#7a5528",
  gold: "#d7a45c",
  goldHi: "#f2c77f",
  goldDim: "#96703c",
  text: "#ddd0bc",
  dim: "#a3937e",
  faint: "#746252",
  ember: "#ff7a1a",
  emberHi: "#ffb15c",
  red: "#b93912",
  redHi: "#e2603b",
  green: "#4d7a2b",
  greenHi: "#6fa53a",
  blue: "#5d8bc9",
};

export type Tone = "gold" | "green" | "red" | "ghost" | "blue";

const TONES: Record<Tone, { bg: string; border: string; color: string }> = {
  gold: { bg: "#2a1d12", border: "#6f4c24", color: C.goldHi },
  green: { bg: "#263d13", border: "#5b7d2e", color: "#d6e9b0" },
  red: { bg: "#36130c", border: "#7c2f1d", color: "#f0a184" },
  ghost: { bg: "transparent", border: "#3a2a1b", color: C.goldDim },
  blue: { bg: "#17243a", border: "#3f5f88", color: "#b9d2f4" },
};

export interface ButtonOptions {
  tone?: Tone;
  small?: boolean;
  disabled?: boolean;
  testID?: string;
}

export function button(label: string, onPress: () => void, options: ButtonOptions = {}) {
  const tone = TONES[options.tone ?? "gold"];
  const small = options.small === true;
  return (
    <View
      testID={options.testID}
      role="button"
      onPress={options.disabled ? undefined : onPress}
      class="active:opacity-70"
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: small ? 9 : 14,
        paddingVertical: small ? 5 : 8,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: tone.border,
        backgroundColor: tone.bg,
        opacity: options.disabled ? 0.35 : 1,
        boxShadow: options.tone === "green" ? "0 0 12px rgba(90,140,40,0.22)" : undefined,
      }}
    >
      <Text style={{ fontSize: small ? 10 : 12, letterSpacing: 1, color: tone.color }}>
        {label}
      </Text>
    </View>
  );
}

export function mini(label: string, onPress: () => void, tone: "gold" | "red" | "dim" = "gold", testID?: string) {
  const color = tone === "red" ? "#e08a72" : tone === "dim" ? C.dim : C.gold;
  return (
    <View
      testID={testID}
      role="button"
      onPress={onPress}
      class="active:opacity-60"
      style={{
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: tone === "red" ? "#5a2318" : "#352719",
        backgroundColor: tone === "red" ? "#2a0f0b" : "#1a1410",
      }}
    >
      <Text style={{ fontSize: 10, letterSpacing: 0.4, color }}>{label}</Text>
    </View>
  );
}

export function divider(color: string = "#2c2117") {
  return <View style={{ height: 1, backgroundColor: color, opacity: 0.9 }} />;
}

export function stars(level: number, size = 14) {
  const filled = Math.max(0, Math.min(5, Math.floor(level)));
  return (
    <Text style={{ fontSize: size, letterSpacing: 1 }}>
      <Text style={{ color: C.goldHi }}>{"★".repeat(filled)}</Text>
      <Text style={{ color: "#4a3b2c" }}>{"★".repeat(5 - filled)}</Text>
    </Text>
  );
}

export function pill(label: string, active: boolean, onPress: () => void, color: string = C.gold, testID?: string) {
  return (
    <View
      testID={testID}
      role="button"
      onPress={onPress}
      class="active:opacity-70"
      style={{
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: active ? color : "#352719",
        backgroundColor: active ? "#2b1e13" : "#181310",
      }}
    >
      <Text style={{ fontSize: 10, letterSpacing: 0.7, color: active ? color : C.faint }}>
        {label}
      </Text>
    </View>
  );
}

export function formatNumber(value: number | undefined | null): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return "0";
  return Math.round(value).toLocaleString("en-US");
}

export function formatDuration(seconds: number | undefined): string {
  if (typeof seconds !== "number" || !Number.isFinite(seconds)) return "0m";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function cleanAffixDesc(desc: string | undefined): string {
  if (!desc) return "";
  let text = desc
    .replace(/<[^>]+>/g, " ")
    .replace(/\\n|\n/g, " ")
    .replace(/\{0\}|\{1\}|\{2\}|\{3\}/g, "?")
    .replace(/\s+/g, " ")
    .trim();
  const words = text.split(" ").filter((w) => w.length > 0);
  if (words.length <= 1) return "";
  if (!/[A-Za-z]{3,}/.test(text)) return "";
  return text;
}


/** Small green diamonds shown at the bottom of an item for its upgrade rank. */
export function rankPips(level: number, small = false) {
  const count = Math.max(0, Math.min(5, level));
  if (count === 0) return null;
  const size = small ? 4 : 5;
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: small ? 1 : 2,
        flexDirection: "row",
        justifyContent: "center",
        gap: 2,
      }}
    >
      {Array.from({ length: count }).map(() => (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: 1,
            backgroundColor: "#58c93f",
            borderWidth: 1,
            borderColor: "#1c3a12",
            transform: "rotate(45deg)",
          }}
        />
      ))}
    </View>
  );
}
