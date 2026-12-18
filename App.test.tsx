import { expect, open, test } from "nsh/test";
import { CURRENCIES } from "./src/data";
import { DEMO_SAVE } from "./src/demoSave";

const VIEW = { width: 1440, height: 900 };
const DEMO_BYTES = new TextEncoder().encode(JSON.stringify(DEMO_SAVE));

async function loadDemoSave(app: any) {
  app.onPick(() => [{ name: "demo-save.json", type: "application/json", data: DEMO_BYTES }]);
  await app.press("id:load");
  await app.waitFor("text:25 relics");
}

test("renders the Reliquary", async () => {
  const app = await open("./App.tsx", VIEW);
  expect(app.shows("THE RELIQUARY")).toBe(true);
  expect(app.shows("HELL CLOCK SAVE EDITOR")).toBe(true);
});

test("shows the game logo and opens the GitHub source link from the header", async () => {
  const app = await open("./App.tsx", VIEW);
  expect(app.shows("THE RELIQUARY")).toBe(true);
  expect(app.texts().includes("Source code:")).toBe(false);
  const link = app.layout("id:source-link");
  expect(link !== null && link.y < 100).toBe(true);
  await app.press("id:source-link");
  expect(app.openedUrls()).toContain("https://github.com/tuananh/hell-clock-save-editor");
});

test("shows the repository URL in the GitHub icon tooltip", async () => {
  const app = await open("./App.tsx", { ...VIEW, platform: "web" });
  await app.hover("id:source-link");
  await app.waitFor("text:github.com/tuananh/hell-clock-save-editor");
});

test("loads the demo save and selects a relic", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:relic-0");
  await app.waitFor("text:EXPLICIT AFFIXES");
  expect(app.shows("Book of Ghost Tales")).toBe(true);
  expect(app.shows("UNIQUE EXALTED RELIC")).toBe(true);
});

test("LOAD opens a file dialog and loads the picked save", async () => {
  const app = await open("./App.tsx", VIEW);
  app.onPick(() => [{ name: "demo-save.json", type: "application/json", data: DEMO_BYTES }]);
  await app.press("id:load");
  await app.waitFor("text:25 relics");
  expect(app.picks().length).toBe(1);
  expect(app.picks()[0].kind).toBe("files");
  expect(app.picks()[0].filters[0].extensions).toContain("json");
  expect(app.texts()).toContain("Loaded");
  expect(app.texts().some((text: string) => text.includes("demo-save.json"))).toBe(false);
  expect(app.shows("id:path-button")).toBe(false);
  expect(app.shows("id:path")).toBe(false);
  expect(app.shows("id:open")).toBe(false);
});

test("shows the corrupted relic overlay", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.waitFor("id:corruption-1");
  await app.press("id:relic-1");
  await app.waitFor("text:EXPLICIT AFFIXES");
  await app.press("id:toggle-corrupted");
  await app.waitUntil(() => !app.shows("id:corruption-1"));
  await app.press("id:toggle-corrupted");
  await app.waitFor("id:corruption-1");
});

test("shows and edits the equipped relics in the game-style Relics view", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.waitFor("id:relic-game-view");
  expect(app.shows("Tools")).toBe(true);
  expect(app.texts()).toContain("934");

  await app.press("id:game-loadout-1");
  await app.waitFor("id:game-relic-0");
  await app.press("id:game-relic-0");
  await app.waitFor("text:Book of Ghost Tales");

  await app.press("id:relic-editor-close");
  await app.waitFor("id:relic-game-view");
  await app.press("id:game-loadout-2");
  await app.waitFor("id:game-relic-0");
  await app.press("id:game-relic-0");
  await app.waitFor("text:Wheel of Death");
  await app.press("id:tier-1");
  await app.waitUntil(() => app.texts().some((text) => text.includes("tier 1")));

  await app.press("id:relic-editor-close");
  await app.waitFor("id:relic-game-view");
  expect(app.shows("Tools")).toBe(true);
});

test("Character tab shows only the save summary", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:tab-character");
  await app.waitFor("text:SAVE SUMMARY");
  expect(app.shows("id:character-tab")).toBe(true);
  expect(app.shows("text:SOUL STONES")).toBe(false);
  expect(app.shows("text:CLOCKMAKER'S TOOLS")).toBe(false);
  expect(app.shows("id:soul-stones")).toBe(false);
  expect(app.texts().some((text: string) => text.includes("Play time"))).toBe(true);
});

test("soul stone editor uses a short step-button row", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:game-soulstones-button");
  await app.waitFor("id:soul-editor");
  expect(app.shows("id:soul-minus-1")).toBe(false);
  expect(app.shows("id:soul-minus-10")).toBe(false);
  expect(app.shows("id:soul-minus-100")).toBe(false);
  expect(app.shows("id:soul-plus-1")).toBe(false);
  expect(app.shows("id:soul-plus-10")).toBe(false);
  expect(app.shows("id:soul-plus-100")).toBe(false);
  expect(app.shows("id:soul-minus-100000")).toBe(true);
  expect(app.shows("id:soul-plus-100000")).toBe(true);
  expect(app.shows("id:soul-min")).toBe(true);
});

test("edits a tool count in the popup", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.waitFor("id:game-tool-0");
  await app.press("id:game-tool-0");
  await app.waitFor("id:tool-editor");
  await app.waitFor("text:Tool of Tinkering");
  await app.press("id:tool-amount-plus-1");
  await app.waitUntil(() => app.texts().includes("935"));
  await app.press("id:tool-fragments-plus-1");
  await app.press("id:tool-editor-close");
  await app.waitUntil(() => !app.shows("id:tool-editor"));
});

test("edits soul stones in the popup", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.waitFor("id:game-soulstones-button");
  await app.press("id:game-soulstones-button");
  await app.waitFor("id:soul-editor");
  await app.press("id:soul-plus-100000");
  await app.waitUntil(() => app.texts().includes("1,494,054"));
  await app.press("id:soul-editor-close");
  await app.waitUntil(() => !app.shows("id:soul-editor"));
  expect(app.shows("id:header-soulstones-button")).toBe(false);
  expect(app.shows("id:header-soul-stones")).toBe(false);
  await app.waitFor("id:game-soulstones-button");
  await app.press("id:game-soulstones-button");
  await app.waitFor("id:soul-editor");
  await app.waitFor("id:soul-amount");
  await app.press("id:soul-minus-100000");
  await app.waitUntil(() => app.texts().includes("1,394,054"));
  await app.press("id:soul-editor-close");
  await app.waitUntil(() => !app.shows("id:soul-editor"));
});

test("page arrows scroll the page tabs into view", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  for (let i = 0; i < 10; i++) await app.press("id:add-page");
  await app.waitFor("id:page-12");
  await app.waitUntil(() => {
    const tab = app.layout("id:page-12");
    return tab !== null && !tab.clipped;
  });
  for (let i = 0; i < 11; i++) await app.press("id:prev-page");
  await app.waitUntil(() => {
    const tab = app.layout("id:page-1");
    return tab !== null && !tab.clipped;
  });
});

test("escape closes the edit popups", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);

  await app.press("id:tab-gear");
  await app.waitFor("id:gear-slot-0");
  await app.press("id:gear-slot-0");
  await app.waitFor("id:gear-editor");
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:gear-editor"));

  await app.press("id:tab-relic");
  await app.waitFor("id:game-tool-0");
  await app.press("id:game-tool-0");
  await app.waitFor("id:tool-editor");
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:tool-editor"));

  await app.press("id:game-soulstones-button");
  await app.waitFor("id:soul-editor");
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:soul-editor"));

  await app.press("id:add-relic");
  await app.waitFor("id:catalog-close");
  await app.type("id:catalog-search", "a");
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:catalog-close"));

  await app.press("id:relic-0");
  await app.waitFor("id:relic-editor");
  await app.press("id:add-affix");
  await app.waitFor("id:affix-close");
  await app.type("id:affix-search", "a");
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:affix-close"));
  expect(app.shows("id:relic-editor")).toBe(true);
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:relic-editor"));
});

test("clicking outside closes the edit popups", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);

  await app.press("id:tab-gear");
  await app.waitFor("id:gear-slot-0");
  await app.press("id:gear-slot-0");
  await app.waitFor("id:gear-editor");
  await app.press("id:gear-editor-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:gear-editor"));

  await app.press("id:tab-relic");
  await app.waitFor("id:game-tool-0");
  await app.press("id:game-tool-0");
  await app.waitFor("id:tool-editor");
  await app.press("id:tool-editor-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:tool-editor"));

  await app.press("id:game-soulstones-button");
  await app.waitFor("id:soul-editor");
  await app.press("id:soul-editor-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:soul-editor"));

  await app.press("id:add-relic");
  await app.waitFor("id:catalog-close");
  await app.press("id:catalog-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:catalog-close"));

  await app.press("id:relic-0");
  await app.waitFor("id:relic-editor");
  await app.press("id:add-affix");
  await app.waitFor("id:affix-close");
  await app.press("id:affix-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:affix-close"));
  expect(app.shows("id:relic-editor")).toBe(true);
  await app.press("id:relic-editor-backdrop", { position: { x: 10, y: 10 } });
  await app.waitUntil(() => !app.shows("id:relic-editor"));
});

test("shows the game tooltip for every tool", async () => {
  const app = await open("./App.tsx", { ...VIEW, platform: "web" });
  await loadDemoSave(app);
  await app.waitFor("id:game-tool-0");
  for (const tool of CURRENCIES) {
    const firstLine = tool.description.split("\n")[0]!;
    await app.hover(`id:game-tool-${tool.id}`);
    await app.waitUntil(
      () =>
        app.texts().includes(tool.name) &&
        app.texts().some((text: string) => text.includes(firstLine)),
    );
  }
  await app.hover("id:game-tool-0");
  await app.waitUntil(() => app.texts().includes("934 / 999"));
});

test("shows a game-style tooltip when hovering a relic", async () => {
  const app = await open("./App.tsx", { ...VIEW, platform: "web" });
  await loadDemoSave(app);
  await app.waitFor("id:relic-21");
  await app.hover("id:relic-21");
  await app.waitFor("text:Stormborn Small Relic of Life");
  await app.waitFor("text:SMALL RELIC");
  await app.waitFor("text:TIER IV");
  await app.waitFor("text:RANK");
  await app.waitFor("text:+56% Shocked Status Intensity");
  await app.waitFor("text:+624 Life");
  await app.waitFor("text:+39% Fire Resistance");
  await app.hover("id:game-relic-0");
  await app.waitFor("text:Wheel of Death");
  await app.waitFor(
    "text:Shadow Dash has no cooldown and no Mana cost, but drains ? Life when activated",
  );
});

test("shows a game-style tooltip when hovering blessed gear", async () => {
  const app = await open("./App.tsx", { ...VIEW, platform: "web" });
  await loadDemoSave(app);
  await app.press("id:tab-gear");
  await app.waitFor("id:gear-tab");
  await app.hover("id:gear-slot-0");
  await app.waitFor("text:BLESSED REVOLVER");
  await app.waitFor("text:TIER VII");
  await app.waitFor("text:+1,036 Base Damage");
  await app.waitFor("text:+71% Melee Skill Damage");
});

test("the equipped relic grid matches the inventory cell size", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  const inventory = app.layout("id:grid");
  const equipped = app.layout("id:game-grid");
  expect(inventory && equipped ? equipped.width === inventory.width : false).toBe(true);
});

test("adds a relic from the catalog", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:add-relic");
  await app.waitFor("text:RELIC CATALOG");
  await app.type("id:catalog-search", "Blunderbuss");
  await app.waitFor("id:catalog-relic-23");
  await app.press("id:catalog-relic-23");
  await app.waitFor("id:catalog-add");
  await app.press("id:catalog-add");
  await app.waitFor("text:Added Blunderbuss");
  expect(app.shows("Added Blunderbuss")).toBe(true);
});

test("catalog search covers affix descriptions and lore", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:add-relic");
  await app.waitFor("text:RELIC CATALOG");
  await app.type("id:catalog-search", "melee");
  await app.waitFor("id:catalog-relic-86");
  expect(app.shows("id:catalog-relic-0")).toBe(false);
  await app.waitUntil(() =>
    app.texts().some((text: string) => text.includes("Shadow Dash gains the Melee Skill Tag")),
  );
  await app.press("id:catalog-relic-86");
  await app.waitFor("text:AFFIX #154");
  await app.waitFor("text:Shadow Dash gains the Melee Skill Tag and deals ? Damage.");
  await app.clear("id:catalog-search");
  await app.type("id:catalog-search", "barricaded");
  await app.waitFor("id:catalog-relic-11");
});

test("edits the selected relic", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:relic-0");
  await app.waitFor("text:EXPLICIT AFFIXES");
  await app.press("id:max-out");
  await app.waitFor("text:Relic maxed out (tier 4, rank 5, unique, god rolls)");
  expect(app.texts()).toContain("Relic maxed out (tier 4, rank 5, unique, god rolls)");
  await app.press("id:duplicate");
  await app.waitFor("text:Duplicated Book of Ghost Tales");
  expect(app.shows("Duplicated Book of Ghost Tales")).toBe(true);
});

test("resets all edits", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:relic-0");
  await app.waitFor("text:EXPLICIT AFFIXES");
  await app.press("id:tier-1");
  await app.waitUntil(() => app.texts().some((text) => text.includes("tier 1")));
  await app.press("id:relic-editor-close");
  await app.press("id:reset-all");
  await app.waitFor("text:Reset all changes");
  await app.press("id:relic-0");
  await app.waitFor("text:EXPLICIT AFFIXES");
  expect(app.shows("base 220  ·  tier 4  ·  2x2  ·  at (0, 0)")).toBe(true);
});

test("adds an implicit affix in the relic editor", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:relic-21");
  await app.waitFor("id:relic-editor");
  await app.press("id:add-implicit");
  await app.waitFor("text:ADD IMPLICIT AFFIX");
  await app.waitFor("id:affix-row-197");
  expect(app.shows("id:affix-row-286")).toBe(false);
  await app.press("id:implicit-category-3");
  await app.waitFor("id:affix-row-286");
  await app.waitUntil(() => app.texts().includes("+10% Gold Gain"));
  expect(app.shows("id:affix-row-197")).toBe(false);
  await app.type("id:affix-search", "Bombardment");
  await app.waitFor("id:affix-row-246");
  await app.waitUntil(() => app.texts().includes("+1 Skill Level: Bombardment"));
  await app.waitUntil(() =>
    app.texts().includes("Increases the Skill Level of Bombardment by 1."),
  );
  expect(app.shows("id:affix-row-243")).toBe(false);
  await app.clear("id:affix-search");
  await app.waitFor("id:affix-row-286");
  await app.press("id:affix-row-286");
  await app.waitFor("text:CORRUPTED · IMPLICIT #286");
  expect(app.shows("id:relic-editor")).toBe(true);
});

test("moves a relic and adds an affix", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:page-2");
  await app.waitFor("id:relic-0");
  await app.press("id:relic-0");
  await app.waitFor("id:relic-editor");
  await app.press("id:relic-move");
  await app.waitUntil(() => !app.shows("id:relic-editor"));
  await app.press("id:cell-0-4");
  await app.waitFor("text:Moved Cloak of Storms to (0, 4)");
  expect(app.texts()).toContain("Moved Cloak of Storms to (0, 4)");

  await app.press("id:page-1");
  await app.waitFor("id:relic-0");
  await app.press("id:relic-0");
  await app.press("id:add-affix");
  await app.waitFor("id:affix-search");
  await app.type("id:affix-search", "Life");
  await app.waitFor("id:affix-row-33");
  await app.press("id:affix-row-33");
  await app.waitFor("text:5 rolled");
  expect(app.shows("5 rolled")).toBe(true);
});

test("renders items of other rarities", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:page-2");
  await app.waitFor("id:relic-18");
  await app.press("id:relic-18");
  await app.waitFor("text:COMMON LARGE RELIC");
  expect(app.shows("COMMON LARGE RELIC")).toBe(true);
  await app.press("id:relic-editor-close");
  await app.waitUntil(() => !app.shows("id:relic-editor"));
  await app.press("id:relic-19");
  await app.waitFor("text:MAGIC EXALTED RELIC");
  expect(app.shows("MAGIC EXALTED RELIC")).toBe(true);
});

test("edits gear in the popup", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:tab-gear");
  await app.waitFor("id:gear-slot-0");
  await app.press("id:gear-slot-0");
  await app.waitFor("id:gear-editor");
  await app.waitFor("text:variant 4 / 10");
  await app.waitFor("text:BLESSED REVOLVER");
  await app.waitFor("text:TIER VII");
  await app.waitFor("text:+1,036 Base Damage");
  await app.waitFor("text:+71% Melee Skill Damage");
  await app.press("id:gear-variant-0");
  await app.waitFor("text:variant 1 / 10");
  await app.press("id:gear-roll-max");
  await app.waitUntil(() => app.texts().includes("1.000"));
  await app.waitFor("text:+1,280 Base Damage");
  await app.press("id:gear-editor-close");
  await app.waitUntil(() => !app.shows("id:gear-editor"));
});

test("shows the equipped gear with icons", async () => {
  const app = await open("./App.tsx", VIEW);
  await loadDemoSave(app);
  await app.press("id:tab-gear");
  await app.waitFor("id:gear-tab");
  await app.waitFor("id:gear-slot-0");
  expect(app.shows("id:gear-slot-9")).toBe(false);
  expect(app.shows("id:gear-slot-10")).toBe(true);
  expect(app.shows("id:gear-slot-11")).toBe(true);
  await app.press("id:gear-slot-0");
  await app.waitFor("text:Subnosed Nickel Revolver");
  expect(app.shows("Fury")).toBe(true);
  expect(app.shows("Subnosed Nickel Revolver")).toBe(true);
});

test("web SAVE and SAVE AS download the save through the page host", async () => {
  const app = await open("./App.tsx", {
    ...VIEW,
    platform: "web",
    host: {
      handlers: {
        download: (data: any) => ({ filename: data.filename }),
      },
    },
  });
  expect(app.texts().some((text: string) => text.includes("Load failed"))).toBe(false);
  await loadDemoSave(app);
  await app.press("id:save");
  await app.waitUntil(() => app.host.calls().length === 1);
  const first = app.host.calls()[0] as any;
  expect(first.name).toBe("download");
  expect(first.data.filename).toBe("PlayerSave0.json");
  expect(first.data.mime).toBe("application/json");
  const downloaded = JSON.parse(first.data.content);
  expect(downloaded.externalInventorySaveData.ItemPages.length).toBeGreaterThan(0);
  expect(app.texts()).toContain("Downloaded PlayerSave0.json");
  expect(app.texts().some((text: string) => text.includes("Save As failed"))).toBe(false);

  await app.press("id:save-as");
  await app.waitUntil(() => app.host.calls().length === 2);
  expect(app.host.calls()[1].name).toBe("download");
});
