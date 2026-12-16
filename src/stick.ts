/**
 * Right-stick scrolling, like a mouse wheel, for any controller.
 *
 * Steam Input turns the right stick into the analog action GAMEPAD_ANALOG_SCROLL (47), but the
 * gamepad UI only receives it while "controller analog input messages" are enabled (Steam turns
 * them on for its on-screen keyboard). Each message carries the accumulated scroll position
 * (x, y) since the stick left the centre, and (0, 0) when it returns: the scroll amount is the
 * difference between two messages. Measured on a DualSense; the same path serves Xbox pads,
 * the Steam Deck and anything else Steam Input supports.
 */
const ANALOG_SCROLL = 47;
/** Page pixels per unit of accumulated stick scroll. Steam reports y growing as the stick is pushed DOWN here, so it maps straight to page scroll. */
const SPEED = 1.0;

type Unsub = () => void;

function steamInput(): any {
  return (globalThis as any).SteamClient?.Input;
}

let users = 0;
/** When the right stick last moved, and which pads currently hold it off-centre. */
let lastMove = 0;
const offCentre = new Set<number>();

/**
 * True while the right stick is being used to scroll. Some controller configurations also turn
 * the right stick into D-pad presses; those must not move the focus while the user scrolls.
 */
export function rightStickBusy(): boolean {
  return offCentre.size > 0 || Date.now() - lastMove < 250;
}
let keepAlive: ReturnType<typeof setInterval> | undefined;

/** Keeps analog messages on while at least one scroller listens (the OSK turns them off on close). */
function acquireAnalog(): Unsub {
  const input = steamInput();
  if (!input?.EnableControllerAnalogInputMessages) return () => {};
  users++;
  input.EnableControllerAnalogInputMessages(true);
  if (!keepAlive) keepAlive = setInterval(() => steamInput()?.EnableControllerAnalogInputMessages?.(true), 1500);
  return () => {
    users = Math.max(0, users - 1);
    if (users === 0) {
      clearInterval(keepAlive);
      keepAlive = undefined;
      steamInput()?.EnableControllerAnalogInputMessages?.(false);
    }
  };
}

/**
 * Calls `onScroll(dy)` (page pixels, positive = towards the end of the page) while the right stick
 * is moved. Returns an unsubscribe function. Does nothing outside Steam.
 */
export function onRightStickScroll(onScroll: (dy: number) => void): Unsub {
  const input = steamInput();
  if (!input?.RegisterForControllerAnalogInputMessages) return () => {};
  const last = new Map<number, number>();
  let pending = 0;
  let frame = 0;
  const flush = () => {
    frame = 0;
    const dy = pending;
    pending = 0;
    if (dy) onScroll(dy);
  };
  const handler = (...args: any[]) => {
    // one message per call: (controller, action, active, x, y); tolerate an array of them too
    const msgs: any[][] = Array.isArray(args[0]) ? (Array.isArray(args[0][0]) ? args[0] : [args[0]]) : [args];
    for (const m of msgs) {
      const [ctrl, action, , x, y] = m;
      if (action !== ANALOG_SCROLL || typeof y !== "number") continue;
      if (x === 0 && y === 0) {
        offCentre.delete(ctrl);
        lastMove = Date.now();
        last.delete(ctrl); // stick back at the centre: the next message starts from zero
        continue;
      }
      offCentre.add(ctrl);
      lastMove = Date.now();
      const prev = last.get(ctrl) ?? 0;
      last.set(ctrl, y);
      pending += (y - prev) * SPEED;
    }
    if (pending && !frame) frame = requestAnimationFrame(flush);
  };
  const reg = input.RegisterForControllerAnalogInputMessages(handler);
  const release = acquireAnalog();
  return () => {
    try {
      reg?.unregister ? reg.unregister() : reg?.Unregister?.();
    } catch {
      /* already gone */
    }
    if (frame) cancelAnimationFrame(frame);
    offCentre.clear();
    release();
  };
}
