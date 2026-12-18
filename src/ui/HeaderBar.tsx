import { Image, Text, View, openUrl } from "nsh";
import { Tooltip } from "nsh/base";
import {
  busy,
  dirty,
  loadPicked,
  resetAll,
  resetAvailable,
  saveAs,
  saveCurrent,
  status,
  undo,
  undoStack,
} from "../state";
import { C, button } from "./atoms";
import logo from "../../assets/ui/hellclock-logo.png";
import githubIcon from "../../assets/ui/github.svg";

const SOURCE_URL = "https://github.com/tuananh/hell-clock-save-editor";

function sourceTooltip() {
  return (
    <Tooltip
      delay={150}
      placement="bottom"
      style={{
        width: 380,
        padding: 12,
        gap: 4,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: "#5d4731",
        backgroundColor: "#0f0c09",
        boxShadow: "0 18px 50px rgba(0,0,0,0.8)",
      }}
    >
      <Text style={{ fontSize: 12, letterSpacing: 1.4, color: C.gold }}>
        SOURCE CODE
      </Text>
      <Text style={{ fontSize: 13, color: C.text }}>
        github.com/tuananh/hell-clock-save-editor
      </Text>
    </Tooltip>
  );
}

function statusColor(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("failed") || lower.includes("cannot") || lower.includes("does not")) return C.redHi;
  if (lower.includes("saved") || lower.includes("downloaded")) return C.greenHi;
  if (lower.includes("loaded")) return C.gold;
  return C.dim;
}

export function HeaderBar() {
  return (
    <View testID="header" style={{ gap: 12 }}>
      <View class="flex-row items-end" style={{ gap: 22 }}>
        <View class="flex-row items-center" style={{ width: 438, gap: 12 }}>
          <Image src={logo} style={{ width: 210, height: 60, objectFit: "contain" }} />
          <View style={{ gap: 1 }}>
            <Text style={{ fontSize: 22, letterSpacing: 3, color: C.goldHi }}>THE RELIQUARY</Text>
            <Text style={{ fontSize: 10, letterSpacing: 2, color: C.goldDim }}>HELL CLOCK SAVE EDITOR</Text>
          </View>
        </View>
        <View style={{ flex: 1, gap: 6 }}>
          <View class="flex-row items-center" style={{ gap: 7 }}>
            {button("LOAD", () => void loadPicked(), { testID: "load" })}
            {button("SAVE", () => void saveCurrent(), { tone: "green", testID: "save" })}
            {button("SAVE AS", () => void saveAs(), { testID: "save-as" })}
            <View style={{ flex: 1 }} />
            <View
              testID="source-link"
              role="button"
              accessibilityLabel="Source code on GitHub"
              tooltip={sourceTooltip()}
              onPress={() => void openUrl(SOURCE_URL)}
              class="active:opacity-70"
              style={{
                width: 30,
                height: 30,
                borderRadius: 3,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image src={githubIcon} style={{ width: 21, height: 21, tintColor: C.gold }} />
            </View>
          </View>
          <View class="flex-row items-center" style={{ gap: 7 }}>
            {button("RESET ALL", resetAll, {
              tone: "ghost",
              testID: "reset-all",
              disabled: !resetAvailable(),
            })}
            {button("UNDO", undo, { tone: "ghost", testID: "undo", disabled: undoStack().length === 0 })}
            <Text
              testID="status"
              class="truncate"
              style={{ flex: 1, fontSize: 13, color: statusColor(status()) }}
            >
              {status()}
            </Text>
            <If when={busy()}>
              <Text style={{ fontSize: 10, letterSpacing: 1.5, color: C.goldDim }}>
                WORKING…
              </Text>
            </If>
            <If when={dirty()}>
              <Text style={{ fontSize: 10, letterSpacing: 1.5, color: C.ember }}>
                ● UNSAVED
              </Text>
            </If>
          </View>
        </View>
      </View>
      <View style={{ height: 1, backgroundColor: "#2a1e14" }} />
    </View>
  );
}
