import { Image, View, mount } from "nsh";
import { Window } from "nsh/desktop";
import { affixPickerOpen, catalogOpen, filePath, gearEditorTarget, loadFromPath, relicEditorOpen, soulEditorOpen, toolEditorTarget } from "./src/state";
import { AffixModal } from "./src/ui/AffixModal";
import { CatalogModal } from "./src/ui/CatalogModal";
import { DetailPanel, RelicEditorModal } from "./src/ui/DetailPanel";
import { GearEditorModal } from "./src/ui/GearEditorModal";
import { ToolEditorModal } from "./src/ui/ToolEditorModal";
import { SoulEditorModal } from "./src/ui/SoulEditorModal";
import { HeaderBar } from "./src/ui/HeaderBar";
import { InventoryPanel } from "./src/ui/InventoryPanel";
import { C } from "./src/ui/atoms";
import background from "./assets/ui/background.jpg";

let booted = false;

function App() {
  if (!booted) {
    booted = true;
    // Open the save on start when the default path is readable. The user can
    // still load any other file afterwards.
    void loadFromPath(filePath());
  }
  return (
    <View
      testID="app-root"
      class="flex-1 relative"
      style={{
        backgroundColor: C.bg,
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 14,
      }}
    >
      <Image
        src={background}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          height: "100%",
          objectFit: "fill",
        }}
      />
      <View style={{ flex: 1, gap: 12 }}>
        <HeaderBar />
        <View testID="main-row" class="flex-row" style={{ flex: 1, gap: 16 }}>
          <InventoryPanel />
          <DetailPanel />
        </View>
      </View>
      <If when={catalogOpen()}>
        <CatalogModal />
      </If>
      <If when={affixPickerOpen()}>
        <AffixModal />
      </If>
      <If when={gearEditorTarget() !== null}>
        <GearEditorModal />
      </If>
      <If when={relicEditorOpen()}>
        <RelicEditorModal />
      </If>
      <If when={toolEditorTarget() !== null}>
        <ToolEditorModal />
      </If>
      <If when={soulEditorOpen()}>
        <SoulEditorModal />
      </If>
    </View>
  );
}

mount(() => (
  <Window id="main" title="Hell Clock Save Editor" defaultSize={{ width: 1440, height: 920 }}>
    <App />
  </Window>
));
