import { expect, test } from "nsh/test";
import { displayPosition, saveYFromDisplay } from "./src/save";
import type { RelicItem } from "./src/save";

test("save rows use a bottom-left origin", () => {
  const book = { _position: { x: 0, y: 8 }, _relicBaseDefinitionID: 7 } as unknown as RelicItem;
  expect(displayPosition(book)).toEqual({ x: 0, y: 0 });

  const skull = { _position: { x: 0, y: 0 }, _relicBaseDefinitionID: 0 } as unknown as RelicItem;
  expect(displayPosition(skull)).toEqual({ x: 0, y: 9 });

  expect(saveYFromDisplay(0, 4)).toBe(6);

  const wheel = { _position: { x: 0, y: 4 }, _relicBaseDefinitionID: 12 } as unknown as RelicItem;
  expect(displayPosition(wheel, 6)).toEqual({ x: 0, y: 0 });
});
