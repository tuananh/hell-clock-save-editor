import { expect, test } from "nsh/test";
import fs from "fs/promises";
import { filePath, loadDemo, saveCurrent, saveData, setCurrencyAmount } from "./src/state";

test("SAVE writes the edited save to the active path", async () => {
  loadDemo();
  const path = `tmp-save-roundtrip-${Date.now()}.json`;
  filePath.set(path);
  setCurrencyAmount(0, 123);
  await saveCurrent();
  try {
    const parsed = JSON.parse(await fs.readFile(path, "utf8"));
    expect(parsed.currencySaveData._persistentData[0]._amount).toBe(123);
    expect(parsed.soulStones).toBe(saveData()?.soulStones);
  } finally {
    await fs.unlink(path).catch(() => {});
  }
});
