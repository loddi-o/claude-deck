/**
 * Gamepad navigation helpers for the full-screen chat.
 *
 * Steam moves focus between focus targets and scrolls only as far as the newly focused target.
 * In a chat that breaks in three ways:
 *  - a target taller than the viewport (a long answer block, a tool output) is never shown whole:
 *    the next D-pad press jumps past it;
 *  - text that is not a focus target (the end of a turn, notices) can never be scrolled to;
 *  - when there is nothing more to focus in a direction, Steam hands focus to its own UI
 *    (top bar, side menus), which is what made reaching the end of a conversation impossible.
 *
 * `chatDirection` fixes all three: it scrolls the chat by a step while there is content to read
 * in the pressed direction and only lets Steam move focus when the next target is on screen.
 */
import { GamepadButton } from "@decky/ui";

/**
 * Plugin code runs in Steam's SharedJSContext while the page lives in another window, so
 * `x instanceof Element` is always false here. Duck-type instead.
 */
function asEl(x: unknown): Element | null {
  return x && typeof (x as Element).getBoundingClientRect === "function" && typeof (x as Element).closest === "function"
    ? (x as Element)
    : null;
}

/** Class carried by every focus target inside the chat that the D-pad should stop on. */
export const NAV = "cd-nav";

const STEP = 0.6; // of the viewport height, for one D-pad press
const PAGE = 0.9; // for L2/R2
const SLACK = 2;

type Dir = 1 | -1;

function isVertical(button: number): Dir | 0 {
  if (button === GamepadButton.DIR_DOWN) return 1;
  if (button === GamepadButton.DIR_UP) return -1;
  return 0;
}

function isHorizontal(button: number): boolean {
  return button === GamepadButton.DIR_LEFT || button === GamepadButton.DIR_RIGHT;
}

export function atEdge(el: HTMLElement, dir: Dir): boolean {
  return dir > 0 ? el.scrollTop + el.clientHeight >= el.scrollHeight - SLACK : el.scrollTop <= SLACK;
}

export function scrollChat(el: HTMLElement, dir: Dir, page = false): void {
  el.scrollBy({ top: dir * el.clientHeight * (page ? PAGE : STEP), behavior: "smooth" });
}

export function scrollChatToEnd(el: HTMLElement): void {
  el.scrollTop = el.scrollHeight;
}

function consume(evt: Event): true {
  evt.preventDefault();
  evt.stopPropagation();
  return true;
}

/**
 * Decides what one vertical D-pad press inside the chat does. Returns true when it scrolled
 * (the press is consumed), false when Steam should move focus as usual.
 */
export function chatStep(scroller: HTMLElement, focused: Element | null, dir: Dir): boolean {
  const view = scroller.getBoundingClientRect();
  const found = focused?.closest(`.${NAV}`) ?? focused;
  const cur = found && found !== scroller && scroller.contains(found) ? found : null;
  if (cur) {
    const r = cur.getBoundingClientRect();
    // The focused target continues past the edge of the screen: show the rest of it first.
    if (dir > 0 && r.bottom > view.bottom + SLACK && !atEdge(scroller, 1)) {
      scrollChat(scroller, 1);
      return true;
    }
    if (dir < 0 && r.top < view.top - SLACK && !atEdge(scroller, -1)) {
      scrollChat(scroller, -1);
      return true;
    }
  }
  // Focus not (known to be) inside the chat: never swallow the press, let Steam navigate.
  if (!cur) return false;
  const targets = Array.from(scroller.querySelectorAll<HTMLElement>(`.${NAV}`));
  let next: HTMLElement | undefined;
  {
    const after = (t: HTMLElement) => {
      if (t === cur || t.contains(cur) || cur.contains(t)) return false;
      const pos = cur.compareDocumentPosition(t);
      return dir > 0 ? !!(pos & Node.DOCUMENT_POSITION_FOLLOWING) : !!(pos & Node.DOCUMENT_POSITION_PRECEDING);
    };
    const list = targets.filter(after);
    next = dir > 0 ? list[0] : list[list.length - 1];
  }
  if (next) {
    const r = next.getBoundingClientRect();
    const visible = dir > 0 ? r.top < view.bottom - 24 : r.bottom > view.top + 24;
    if (visible) return false; // Steam moves focus there and scrolls it into view
  }
  // Nothing to focus nearby: keep reading. At the very end let Steam leave the chat
  // (down -> the message box, up -> the tabs).
  if (!atEdge(scroller, dir)) {
    scrollChat(scroller, dir);
    return true;
  }
  return false;
}

/**
 * The element Steam's gamepad navigation has focused.
 * Steam uses virtual focus: DOM focus (document.activeElement) is NOT moved for most targets, so it
 * cannot be trusted, and the event target can be the group handling the press rather than the
 * focused control. The navigation tree is the only reliable source; the event target is the fallback.
 */
export function steamFocused(evt?: Event): Element | null {
  try {
    const F = (window as any).FocusNavController;
    const ctx = F?.m_ActiveContext ?? F?.m_LastActiveContext;
    const tree = ctx?.m_LastActiveFocusNavTree ?? ctx?.m_LastActiveNavTree;
    const node = tree?.GetLastFocusedNode?.() ?? tree?.m_lastFocusNode;
    const el = asEl(node?.m_element);
    if (el) return el;
  } catch {
    /* internals changed: fall back to the event */
  }
  return asEl(evt?.target);
}

function focusedIn(container: HTMLElement, evt: Event): Element | null {
  const el = steamFocused(evt);
  return el && el !== container ? el : null;
}

/**
 * onGamepadDirection handler for the chat scroller.
 * Left/right never leave the chat sideways (there is nothing beside it but Steam's own menus),
 * except inside a horizontal row of buttons that still has a neighbour in that direction.
 *
 * IMPORTANT: Steam wraps these handlers as `handler(e) !== false && (stop + preventDefault)`:
 * any return value other than `false` (undefined included) swallows the press. Always return
 * `false` to let Steam move focus.
 */
export function chatDirectionHandler(getScroller: () => HTMLElement | null) {
  return (evt: CustomEvent<{ button: number }>): boolean => {
    const el = getScroller();
    if (!el) return false;
    const button = evt.detail.button;
    const dir = isVertical(button);
    const target = focusedIn(el, evt);
    if (dir) return chatStep(el, target, dir) ? consume(evt) : false;
    if (isHorizontal(button) && !hasHorizontalNeighbour(target, button === GamepadButton.DIR_RIGHT ? 1 : -1)) {
      return consume(evt);
    }
    return false;
  };
}

/**
 * True when `target` has another control beside it in direction `dir`, looking through nested
 * horizontal rows (`.cd-hrow`) from the innermost out. A row's items are its children marked
 * `.cd-hi`, or all its children when none is marked.
 */
export function hasHorizontalNeighbour(target: Element | null, dir: Dir): boolean {
  let row = target?.closest(".cd-hrow") ?? null;
  while (target && row) {
    const kids = Array.from(row.children) as HTMLElement[];
    const marked = kids.filter((c) => c.classList.contains("cd-hi"));
    const items = (marked.length ? marked : kids).filter((c) => !c.hidden);
    const idx = items.findIndex((c) => c === target || c.contains(target));
    const j = idx + dir;
    if (idx >= 0 && j >= 0 && j < items.length) return true;
    row = row.parentElement?.closest(".cd-hrow") ?? null;
  }
  return false;
}

/**
 * Stops presses that would otherwise make Steam pull focus out of the page: anything in
 * `blocked` directions, and left/right at the ends of a horizontal row.
 */
export function edgeGuard(blocked: number[] = []) {
  return (evt: CustomEvent<{ button: number }>): boolean => {
    const button = evt.detail.button;
    const target = steamFocused(evt);
    if (blocked.includes(button)) return consume(evt);
    if (isHorizontal(button) && !hasHorizontalNeighbour(target, button === GamepadButton.DIR_RIGHT ? 1 : -1)) {
      return consume(evt);
    }
    return false; // let Steam navigate (see chatDirectionHandler)
  };
}
