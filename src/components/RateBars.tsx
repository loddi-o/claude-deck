import { useEffect, useState } from "react";
import { t } from "../i18n";
import { useStore } from "../store";

/** Accepts utilization as a fraction (0..1) or a percentage (0..100). Returns % USED, or null. */
function usedPct(v?: number | null): number | null {
  if (typeof v !== "number" || !isFinite(v)) return null;
  const p = v <= 1 ? v * 100 : v;
  return Math.max(0, Math.min(100, p));
}

function resetMs(v?: number | string | null): number | null {
  if (v === null || v === undefined || v === "") return null;
  if (typeof v === "number") return v < 1e12 ? v * 1000 : v;
  const n = Number(v);
  if (!isNaN(n)) return n < 1e12 ? n * 1000 : n;
  const d = Date.parse(v);
  return isNaN(d) ? null : d;
}

function fmtLeft(ms: number): string {
  const m = Math.max(0, Math.round(ms / 60000));
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  if (d > 0) return `${d}${t("unitD")} ${h}h`;
  if (h > 0) return `${h}h ${mm}m`;
  return `${mm}m`;
}

type BarProps = { kind: "five" | "seven"; used: number | null; reset: number | null; now: number };

function cls(kind: string, used: number | null) {
  return `cd-rbar cd-rbar-${kind} ${used !== null && used >= 85 ? "cd-rbar-low" : ""}`;
}

function Fill({ used }: { used: number | null }) {
  return (
    <div className="cd-rbar-track">
      <div className="cd-rbar-fill" style={{ width: `${used ?? 0}%` }} />
    </div>
  );
}

/** Quick Access: label + % on top, bar, reset time below. */
function TallBar({ kind, used, reset, now }: BarProps) {
  const when = reset !== null && reset > now ? fmtLeft(reset - now) : null;
  return (
    <div className={cls(kind, used)}>
      <div className="cd-rbar-top">
        <span className="cd-rbar-lbl">{t(kind === "five" ? "rate5h" : "rate7d")}</span>
        <span className="cd-rbar-val">{used === null ? "—" : `${Math.round(used)}%`}</span>
      </div>
      <Fill used={used} />
      {when && <div className="cd-rbar-when">{t("rateResets", { t: when })}</div>}
    </div>
  );
}

/** Full screen header: one slim line per window. */
function SlimBar({ kind, used, reset, now }: BarProps) {
  const when = reset !== null && reset > now ? fmtLeft(reset - now) : null;
  return (
    <div className={`${cls(kind, used)} cd-rbar-slim`}>
      <span className="cd-rbar-lbl">{t(kind === "five" ? "rate5hShort" : "rate7dShort")}</span>
      <Fill used={used} />
      <span className="cd-rbar-val">{used === null ? "—" : `${Math.round(used)}%`}</span>
      {when && <span className="cd-rbar-when">{when}</span>}
    </div>
  );
}

/** Usage of the 5-hour and weekly limits. */
export function RateBars({ compact }: { compact?: boolean }) {
  const { status } = useStore();
  const r = status.rate || {};
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);
  const Bar = compact ? TallBar : SlimBar;
  return (
    <div className={`cd-rbars ${compact ? "cd-rbars-compact" : "cd-rbars-slim"}`} title={t("rateHint")}>
      <Bar kind="five" used={usedPct(r.five_hour)} reset={resetMs(r.five_hour_resets_at)} now={now} />
      <Bar kind="seven" used={usedPct(r.seven_day)} reset={resetMs(r.seven_day_resets_at)} now={now} />
    </div>
  );
}
