import { Focusable } from "@decky/ui";
import { memo, useEffect, useRef, useState } from "react";

import { t } from "../i18n";
import { NAV, atEdge, scrollChatToEnd } from "../nav";
import { onRightStickScroll } from "../stick";
import { quickPrompts, registerChatScroller, sendText, useStore } from "../store";
import type { ChatItem } from "../types";
import { Markdown } from "./Markdown";
import { NoticeLine, PermissionItem, ToolCard, TurnLine } from "./Cards";
import { Btn, Spark } from "./ui";

export function Welcome({ compact }: { compact?: boolean }) {
  const { settings } = useStore();
  const prompts = quickPrompts(settings);
  return (
    <div className="cd-welcome">
      <div style={{ color: "var(--cd-accent)" }}>
        <Spark size={compact ? 34 : 52} />
      </div>
      <h2>{t("welcomeTitle")}</h2>
      <p>{t("welcomeBody")}</p>
      <Focusable className={`cd-sugs ${NAV}`} flow-children="grid">
        {prompts.map((text, i) => (
          <Btn key={i} kind="ghost" preferredFocus={i === 0 && !compact} onClick={() => sendText(text)}>
            {text}
          </Btn>
        ))}
      </Focusable>
    </div>
  );
}

const Item = memo(function Item({ item, compact, actionsElsewhere }: { item: ChatItem; compact?: boolean; actionsElsewhere?: boolean }) {
  switch (item.kind) {
    case "user":
      return (
        <Focusable className={`cd-user ${NAV}`} focusClassName="cd-focus" noFocusRing>
          <div className="cd-bubble">{item.text}</div>
        </Focusable>
      );
    case "assistant":
      return item.text ? <Markdown text={item.text} streaming={item.streaming} focusable={!compact} /> : null;
    case "thinking":
      return item.active ? (
        <Focusable className={`cd-thinking ${NAV}`} focusClassName="cd-focus" noFocusRing>
          <span className="cd-spin">◐</span> {t("thinking")}
        </Focusable>
      ) : null;
    case "tool":
      return <ToolCard item={item} />;
    case "perm":
      // full screen: the request is read here, its buttons live above the message box
      return <PermissionItem item={item} compact={compact} part={actionsElsewhere && !item.resolved ? "body" : "full"} />;
    case "notice":
      return <NoticeLine item={item} />;
    case "turn":
      return <TurnLine item={item} />;
    default:
      return null;
  }
});

export function ChatList({ items, compact, actionsElsewhere }: { items: ChatItem[]; compact?: boolean; actionsElsewhere?: boolean }) {
  return (
    <div className="cd-list">
      {items.map((it) => (
        <Item key={it.id} item={it} compact={compact} actionsElsewhere={actionsElsewhere} />
      ))}
    </div>
  );
}

/** Animated right-stick glyph: a stick cap nodding up and down inside its ring. */
export function StickHint({ label }: { label: string }) {
  return (
    <div className="cd-stickhint" aria-hidden="true">
      <svg viewBox="0 0 40 40" width="30" height="30">
        <path className="cd-stick-arrow up" d="M20 2 l4 4 h-8 z" />
        <circle cx="20" cy="20" r="11" className="cd-stick-ring" />
        <circle cx="20" cy="20" r="6.5" className="cd-stick-cap" />
        <text x="20" y="22.6" textAnchor="middle" className="cd-stick-r">R</text>
        <path className="cd-stick-arrow down" d="M20 38 l4 -4 h-8 z" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

/**
 * The conversation, read with the RIGHT STICK (mouse-wheel style) or L2/R2 / touch / mouse.
 * Nothing inside is a gamepad focus target: the D-pad goes straight from the tabs to the message
 * box (and to the buttons of a pending request, which sit above it). With an empty chat the
 * suggestions stay reachable.
 */
export function ChatScroller({ items, children }: { items: ChatItem[]; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const [below, setBelow] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const [usedStick, setUsedStick] = useState(false);
  const measure = () => {
    const el = ref.current;
    if (!el) return;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    setBelow(!atEdge(el, 1) && !stick.current);
    setOverflow(el.scrollHeight > el.clientHeight + 4);
  };
  useEffect(() => registerChatScroller(() => ref.current), []);
  useEffect(
    () =>
      onRightStickScroll((dy) => {
        const el = ref.current;
        if (!el) return;
        el.scrollTop += dy;
        setUsedStick(true);
      }),
    []
  );
  useEffect(() => {
    const el = ref.current;
    if (el && stick.current) scrollChatToEnd(el);
    measure();
  }, [items]);
  // PageUp/PageDown from a physical keyboard
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const el = ref.current;
      if (!el) return;
      if (e.key === "PageUp") el.scrollBy({ top: -el.clientHeight * 0.85 });
      else if (e.key === "PageDown") el.scrollBy({ top: el.clientHeight * 0.85 });
      else if (e.key === "End" && e.ctrlKey) scrollChatToEnd(el);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  const empty = items.length === 0;
  return (
    <div className="cd-scrollwrap">
      <Focusable
        ref={ref}
        className="cd-scroll"
        flow-children="column"
        onScroll={measure}
        // read-only for the gamepad (see above); mouse and touch still work
        {...(empty ? {} : { focusable: false, childFocusDisabled: true })}
      >
        <div className="cd-page">{children}</div>
      </Focusable>
      {overflow && (below || !usedStick) && (
        <div className={`cd-scrollhints ${below ? "below" : ""}`}>
          <StickHint label={below ? t("newerBelow") : t("stickHint")} />
        </div>
      )}
    </div>
  );
}
