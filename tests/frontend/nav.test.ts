import { describe, expect, it } from "vitest";
import { GamepadButton } from "@decky/ui";
import { chatDirectionHandler, edgeGuard } from "../../src/nav";

// Steam runs onGamepadDirection handlers as `handler(e) !== false && (stopPropagation + preventDefault)`.
// Returning undefined therefore swallows the press: that is how the tab bar once ate D-pad down.
const ev = (button: number) => {
  let prevented = false;
  const e: any = { detail: { button }, target: null, preventDefault: () => (prevented = true), stopPropagation: () => {} };
  return { e, prevented: () => prevented };
};

describe("gamepad direction handlers", () => {
  it("edgeGuard lets vertical presses through (returns exactly false)", () => {
    const guard = edgeGuard();
    for (const b of [GamepadButton.DIR_UP, GamepadButton.DIR_DOWN]) {
      const { e, prevented } = ev(b);
      expect(guard(e)).toBe(false);
      expect(prevented()).toBe(false);
    }
  });
  it("edgeGuard swallows blocked directions", () => {
    const { e, prevented } = ev(GamepadButton.DIR_DOWN);
    expect(edgeGuard([GamepadButton.DIR_DOWN])(e)).toBe(true);
    expect(prevented()).toBe(true);
  });
  it("chat handler returns false when there is no chat", () => {
    const { e } = ev(GamepadButton.DIR_DOWN);
    expect(chatDirectionHandler(() => null)(e)).toBe(false);
  });
});
