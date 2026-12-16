import { ErrorBoundary, staticClasses } from "@decky/ui";
import { Spark } from "./components/ui";
import { QuickPanel } from "./pages/QuickPanel";

/**
 * Replaces Steam's "Help" tab in the Quick Access Menu with Claude Deck.
 * The tab components are not exported by Steam, so we swap the `type` of the live fibers
 * that receive `tabs` (keeping `elementType`, so React keeps reusing them).
 * The Help tab key is kept, so focus/activeTab logic keeps working. Fails silently.
 */
const ORIG = "__claudeDeckQamOrig";
const HELP_KEY = 6; // QuickAccessTab.Help

type Fiber = {
  type: any;
  memoizedProps: any;
  alternate: Fiber | null;
  child: Fiber | null;
  sibling: Fiber | null;
};

const cache = new WeakMap<object, any[]>();

const claudeTab = {
  title: <div className={staticClasses.Title}>Claude Deck</div>,
  strTitle: "Claude Deck",
  tab: <Spark size={22} />,
  panel: (
    <ErrorBoundary>
      <QuickPanel />
    </ErrorBoundary>
  ),
};

function transform(tabs: any[]): any[] {
  let out = cache.get(tabs);
  if (!out) {
    out = tabs.map((t) => (t?.key === HELP_KEY ? { ...t, ...claudeTab } : t));
    cache.set(tabs, out);
  }
  return out;
}

function wrap(orig: any) {
  const w = function (this: any, props: any) {
    if (props && Array.isArray(props.tabs)) props = { ...props, tabs: transform(props.tabs) };
    return orig.call(this, props);
  };
  (w as any)[ORIG] = orig;
  return w;
}

function findTabFibers(): Fiber[] {
  const fc = (window as any).FocusNavController;
  const trees: any[] = fc?.m_ActiveContext?.m_rgGamepadNavigationTrees ?? [];
  const tree = trees.find((t) => typeof t?.m_ID === "string" && t.m_ID.startsWith("QuickAccess"));
  const el = tree?.m_Root?.m_element;
  if (!el) return [];
  const k = Object.keys(el).find((k) => k.startsWith("__reactFiber"));
  const start: Fiber | null = k ? el[k] : null;
  if (!start) return [];
  const found: Fiber[] = [];
  const stack: Fiber[] = [start];
  let n = 0;
  while (stack.length && n++ < 50000) {
    const f = stack.pop()!;
    if (typeof f.type === "function" && Array.isArray(f.memoizedProps?.tabs)) found.push(f);
    if (f.child) stack.push(f.child);
    if (f.sibling && f !== start) stack.push(f.sibling);
  }
  return found;
}

function setType(f: Fiber, t: any) {
  f.type = t;
  if (f.alternate) f.alternate.type = t;
}

export function patchQamTab(): () => void {
  let stopped = false;
  const apply = () => {
    if (stopped) return;
    try {
      for (const f of findTabFibers()) if (!f.type[ORIG]) setType(f, wrap(f.type));
    } catch (e) {
      console.error("[claude-deck] QAM tab patch", e);
    }
  };
  apply();
  // The QAM can be (re)mounted later: keep checking cheaply.
  const timer = window.setInterval(apply, 3000);
  return () => {
    stopped = true;
    window.clearInterval(timer);
    try {
      for (const f of findTabFibers()) if (f.type[ORIG]) setType(f, f.type[ORIG]);
    } catch {
      /* ignore */
    }
  };
}
