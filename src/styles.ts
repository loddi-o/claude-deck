/** All CSS of the plugin (injected once). Prefix: cd- */
export const CSS = `
.cd-root {
  --cd-accent: #d97757;
  --cd-accent-soft: rgba(217,119,87,.16);
  --cd-plan: #5aa9e6;
  --cd-ok: #5bd17a;
  --cd-warn: #f2c744;
  --cd-err: #ef6b6b;
  --cd-card: rgba(255,255,255,.055);
  --cd-card-2: rgba(255,255,255,.09);
  --cd-line: rgba(255,255,255,.12);
  --cd-text: #e8eaed;
  --cd-dim: #9aa3ad;
  --cd-scale: 1;
  --cd-mono: ui-monospace, "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace;
  color: var(--cd-text);
  font-size: calc(15px * var(--cd-scale));
  line-height: 1.45;
  box-sizing: border-box;
}
.cd-root *, .cd-root *::before, .cd-root *::after { box-sizing: border-box; }
.cd-compact { font-size: calc(13px * var(--cd-scale)); }

/* ---- focus ring: one look everywhere ---- */
.cd-focus, .cd-root .gpfocus:not(.cd-nofocus) {
  outline: 2px solid var(--cd-accent) !important;
  outline-offset: 1px;
  box-shadow: 0 0 0 5px rgba(217,119,87,.22) !important;
  border-radius: 10px;
}

/* ---- full screen layout ---- */
.cd-screen {
  position: absolute; top: 40px; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column;
  background: radial-gradient(1200px 500px at 70% -10%, rgba(217,119,87,.10), transparent 60%), #14171b;
}
.cd-header {
  display: flex; align-items: center; gap: 14px;
  padding: 10px 22px; border-bottom: 1px solid var(--cd-line);
  background: rgba(0,0,0,.25); flex: 0 0 auto;
}
.cd-brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.15em; color: var(--cd-accent); }
.cd-status { display: flex; align-items: center; gap: 8px; color: var(--cd-dim); font-size: .92em; min-width: 0; }
.cd-spacer { flex: 1; }
.cd-tabs { display: flex; gap: 8px; padding: 8px 22px; flex: 0 0 auto; }
.cd-tab {
  display: flex !important; align-items: center; gap: 8px; width: auto !important; min-width: 0 !important;
  padding: 8px 16px !important; border-radius: 999px !important; font-size: .95em !important;
  background: var(--cd-card) !important; color: var(--cd-dim) !important;
}
.cd-tab.cd-on { background: var(--cd-accent-soft) !important; color: var(--cd-accent) !important; font-weight: 700; }
.cd-body { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.cd-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 8px 22px 16px; scroll-padding: 20px 0; overscroll-behavior: contain; }
.cd-scrollwrap { position: relative; flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
/* Right-stick hint: a little stick that nods up and down, bottom-right of the conversation. */
.cd-scrollhints {
  position: absolute; right: 18px; bottom: 12px; pointer-events: none; z-index: 2;
  animation: cd-hint-in .35s ease-out both;
}
.cd-stickhint {
  display: flex; align-items: center; gap: 8px; padding: 4px 14px 4px 6px; border-radius: 999px;
  background: rgba(20,20,24,.86); border: 1px solid var(--cd-line); color: var(--cd-dim);
  font-size: .82em; font-weight: 600; box-shadow: 0 4px 14px rgba(0,0,0,.45);
  backdrop-filter: blur(6px);
}
.cd-scrollhints.below .cd-stickhint { background: var(--cd-accent); color: #1a0f0a; border-color: transparent; }
.cd-stickhint svg { flex: 0 0 auto; overflow: visible; }
.cd-stick-ring { fill: rgba(255,255,255,.06); stroke: currentColor; stroke-width: 1.6; opacity: .55; }
.cd-stick-cap { fill: currentColor; animation: cd-stick-nod 1.8s ease-in-out infinite; }
.cd-stick-r { font-size: 7.5px; font-weight: 800; fill: #15151a; font-family: sans-serif; animation: cd-stick-nod 1.8s ease-in-out infinite; }
.cd-scrollhints.below .cd-stick-r { fill: var(--cd-accent); }
.cd-stick-arrow { fill: currentColor; opacity: .25; }
.cd-stick-arrow.up { animation: cd-arrow-up 1.8s ease-in-out infinite; }
.cd-stick-arrow.down { animation: cd-arrow-down 1.8s ease-in-out infinite; }
.cd-scrollhints.below .cd-stick-cap, .cd-scrollhints.below .cd-stick-r { animation-name: cd-stick-down; }
.cd-scrollhints.below .cd-stick-arrow.up { animation: none; opacity: .2; }
@keyframes cd-stick-nod { 0%,100% { transform: translateY(0); } 25% { transform: translateY(-4px); } 75% { transform: translateY(4px); } }
@keyframes cd-stick-down { 0%,100% { transform: translateY(0); } 50% { transform: translateY(4px); } }
@keyframes cd-arrow-up { 0%,100% { opacity: .25; } 25% { opacity: 1; } }
@keyframes cd-arrow-down { 0%,100% { opacity: .25; } 75% { opacity: 1; } }
@keyframes cd-hint-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
/* The conversation is not a gamepad target any more: mouse / touch hover only. */
.cd-scroll .cd-tool, .cd-scroll .cd-notice, .cd-scroll .cd-card { transition: background .12s, border-color .12s; }
.cd-scroll .cd-tool:hover, .cd-scroll .cd-notice:hover { background: var(--cd-card-2); }
.cd-scroll .cd-card:hover { border-color: rgba(255,255,255,.22); }
.cd-scroll .cd-card.attn:hover { border-color: var(--cd-accent); }
/* Buttons of a pending request, above the message box. */
.cd-pending-wrap { margin-bottom: 8px; max-height: 45vh; overflow-y: auto; }
.cd-pending { padding: 8px 12px; animation: cd-hint-in .25s ease-out both; }
.cd-pending .cd-card-title { margin-bottom: 6px; }
.cd-perm-sum { margin-left: 8px; font-weight: 400; color: var(--cd-dim); font-family: var(--cd-mono); font-size: .86em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.cd-answerbelow { margin-top: 8px; font-size: .85em; font-weight: 700; color: var(--cd-accent); }
.cd-quick { align-items: center; }
.cd-quick-n { flex: 0 0 auto; width: 26px; height: 26px; border-radius: 999px; display: grid; place-items: center; background: var(--cd-accent-soft); color: var(--cd-accent); font-weight: 800; font-size: .85em; }
.cd-quick-text { min-width: 0; overflow-wrap: anywhere; }
.cd-page { max-width: 980px; margin: 0 auto; }
/* Steam's button legend (MENU / BACK) is drawn over the bottom ~42px of a full-screen page. */
.cd-screen { --cd-legend: 44px; }
.cd-footer { flex: 0 0 auto; padding: 8px 22px calc(10px + var(--cd-legend)); border-top: 1px solid var(--cd-line); background: rgba(0,0,0,.28); }
.cd-body > .cd-scroll { padding-bottom: calc(16px + var(--cd-legend)); scroll-padding-bottom: calc(20px + var(--cd-legend)); }

/* ---- status ---- */
.cd-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--cd-ok); flex: 0 0 auto; }
.cd-dot.working { background: var(--cd-accent); animation: cd-pulse 1.1s ease-in-out infinite; }
.cd-dot.waiting { background: var(--cd-warn); animation: cd-pulse 1.6s ease-in-out infinite; }
.cd-dot.off { background: #5b6470; }
@keyframes cd-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.8); } }
@keyframes cd-spin { to { transform: rotate(360deg); } }
.cd-spin { animation: cd-spin 1s linear infinite; display: inline-block; }

/* ---- mode switch ---- */
.cd-mode { display: flex; gap: 0; border-radius: 999px; background: var(--cd-card); padding: 3px; }
.cd-mode .cd-seg {
  display: flex !important; align-items: center; justify-content: center; gap: 6px;
  width: auto !important; min-width: 0 !important; flex: 1;
  padding: 7px 16px !important; border-radius: 999px !important; background: transparent !important;
  color: var(--cd-dim) !important; font-weight: 600; font-size: .95em !important;
}
.cd-mode .cd-seg.plan.cd-on { background: rgba(90,169,230,.22) !important; color: var(--cd-plan) !important; }
.cd-mode .cd-seg.auto.cd-on { background: var(--cd-accent-soft) !important; color: var(--cd-accent) !important; }

/* ---- chat ---- */
.cd-list { display: flex; flex-direction: column; gap: 10px; }
.cd-user { display: flex; justify-content: flex-end; }
.cd-bubble {
  max-width: 86%; padding: 10px 14px; border-radius: 16px 16px 4px 16px;
  background: var(--cd-accent-soft); border: 1px solid rgba(217,119,87,.35);
  white-space: pre-wrap; word-break: break-word;
}
.cd-asst { padding: 2px 4px 2px 12px; border-left: 3px solid var(--cd-accent); }
.cd-asst > * + * { margin-top: 8px; }
.cd-block { padding: 2px 6px; border-radius: 8px; word-break: break-word; }
.cd-block p, .cd-block ul, .cd-block ol { margin: 0; }
.cd-block ul, .cd-block ol { padding-left: 1.3em; }
.cd-block li + li { margin-top: 3px; }
.cd-block h1, .cd-block h2, .cd-block h3, .cd-block h4 { margin: 4px 0 0; font-size: 1.08em; color: #fff; }
.cd-block h1 { font-size: 1.22em; }
.cd-inline-code, .cd-block code {
  font-family: var(--cd-mono); font-size: .92em; padding: 1px 6px; border-radius: 6px; background: rgba(0,0,0,.35);
}
.cd-code {
  margin: 0; padding: 10px 12px; border-radius: 10px; background: rgba(0,0,0,.42); border: 1px solid var(--cd-line);
  font-family: var(--cd-mono); font-size: .88em; line-height: 1.4; white-space: pre-wrap; word-break: break-all;
  /* no inner scrollbar: a gamepad cannot scroll it. The chat scrolls through long blocks instead. */
  overflow: visible;
}
.cd-compact .cd-code {
  max-height: 220px; overflow: hidden;
  -webkit-mask-image: linear-gradient(#000 80%, transparent); mask-image: linear-gradient(#000 80%, transparent);
}
.cd-quote { border-left: 3px solid var(--cd-line); padding-left: 10px; color: var(--cd-dim); }
.cd-cursor { display: inline-block; width: .55em; height: 1em; margin-left: 2px; vertical-align: -2px; background: var(--cd-accent); animation: cd-pulse 1s infinite; }
.cd-thinking { color: var(--cd-dim); font-style: italic; display: flex; align-items: center; gap: 8px; padding-left: 16px; }

/* ---- cards ---- */
.cd-card { background: var(--cd-card); border: 1px solid var(--cd-line); border-radius: 12px; padding: 10px 12px; }
.cd-card.attn { border: 2px solid var(--cd-accent); background: linear-gradient(180deg, rgba(217,119,87,.14), rgba(217,119,87,.05)); }
.cd-card.plan { border: 2px solid var(--cd-plan); background: linear-gradient(180deg, rgba(90,169,230,.14), rgba(90,169,230,.04)); }
.cd-card-title { display: flex; align-items: center; gap: 8px; font-weight: 700; margin-bottom: 8px; }
.cd-tool { display: flex; align-items: center; gap: 10px; padding: 7px 12px; border-radius: 10px; background: var(--cd-card); border: 1px solid var(--cd-line); }
.cd-tool .cd-ico { color: var(--cd-dim); flex: 0 0 auto; }
.cd-tool .cd-label { font-weight: 700; flex: 0 0 auto; }
.cd-tool .cd-detail { color: var(--cd-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; flex: 1; font-family: var(--cd-mono); font-size: .88em; }
.cd-badge { flex: 0 0 auto; font-size: .78em; padding: 1px 9px; border-radius: 999px; background: var(--cd-card-2); color: var(--cd-dim); }
.cd-badge.ok { color: var(--cd-ok); } .cd-badge.err { color: var(--cd-err); } .cd-badge.warn { color: var(--cd-warn); }
.cd-output { margin-top: 6px; }
.cd-notice { display: flex; align-items: flex-start; gap: 9px; padding: 8px 12px; border-radius: 10px; background: var(--cd-card); color: var(--cd-dim); font-size: .94em; }
.cd-notice.warn { color: var(--cd-warn); background: rgba(242,199,68,.1); }
.cd-notice.error { color: var(--cd-err); background: rgba(239,107,107,.1); }
.cd-turn { text-align: center; color: var(--cd-dim); font-size: .8em; padding: 2px 0 6px; }
.cd-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px; }
.cd-row > * { flex: 1 1 0; min-width: 0; }
.cd-btn {
  display: flex !important; align-items: center; justify-content: center; gap: 8px;
  width: auto !important; min-width: 0 !important; padding: 11px 14px !important;
  font-size: 1em !important; line-height: 1.2 !important; text-align: center;
}
.cd-btn.primary { background: var(--cd-accent) !important; color: #1a0f0a !important; font-weight: 700; }
.cd-btn.danger { color: var(--cd-err) !important; }
.cd-btn.ghost { background: var(--cd-card) !important; }
.cd-settings-entry {
  gap: 10px !important; justify-content: flex-start !important;
  border: 2px solid var(--cd-accent) !important; background: var(--cd-accent-soft) !important;
  color: var(--cd-accent) !important; font-weight: 700;
}
.cd-settings-entry .cd-lbl { flex: 1; text-align: left; }
.cd-pill { flex: 0 0 auto; font-size: .78em; padding: 1px 9px; border-radius: 999px; background: var(--cd-warn); color: #1a1405; font-weight: 700; }
.cd-opt { text-align: left !important; justify-content: flex-start !important; flex-direction: column; align-items: flex-start !important; gap: 2px !important; }
.cd-opt small { opacity: .7; font-size: .82em; }
.cd-opt.sel { background: var(--cd-accent-soft) !important; box-shadow: inset 0 0 0 2px var(--cd-accent); }
.cd-chip { display: inline-block; padding: 1px 10px; border-radius: 999px; background: var(--cd-card-2); font-size: .8em; color: var(--cd-dim); margin-bottom: 6px; }

/* ---- welcome ---- */
.cd-welcome { text-align: center; padding: 26px 8px 8px; }
.cd-welcome h2 { margin: 10px 0 4px; font-size: 1.5em; }
.cd-welcome p { margin: 0 0 18px; color: var(--cd-dim); }
.cd-sugs { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; text-align: left; }
.cd-compact .cd-sugs { grid-template-columns: 1fr; }

/* ---- composer ---- */
.cd-composer { display: flex; align-items: center; gap: 10px; }
.cd-composer .cd-field { flex: 1 1 auto; min-width: 0; }
.cd-composer .cd-field > div { padding: 0 !important; margin: 0 !important; }
.cd-round {
  display: flex !important; align-items: center; justify-content: center;
  width: 46px !important; min-width: 46px !important; height: 46px; padding: 0 !important; border-radius: 50% !important; flex: 0 0 auto;
}
.cd-round.rec { background: var(--cd-err) !important; color: #fff !important; box-shadow: 0 0 0 calc(4px + var(--lvl, 0) * 14px) rgba(239,107,107,.35); transition: box-shadow .09s linear; }
.cd-round.busy { background: var(--cd-card-2) !important; }
.cd-voice-note { display: flex; align-items: center; gap: 8px; padding: 6px 12px; margin-bottom: 8px; border-radius: 10px; background: var(--cd-card); color: var(--cd-dim); }
.cd-voice-note.err { color: var(--cd-warn); background: rgba(242,199,68,.1); }
.cd-voice-note .cd-btn { flex: 0 0 auto; padding: 6px 12px !important; }
.cd-meter { height: 6px; border-radius: 3px; background: var(--cd-card-2); overflow: hidden; flex: 1; }
.cd-meter > i { display: block; height: 100%; background: var(--cd-err); width: calc(var(--lvl, 0) * 100%); transition: width .09s linear; }

/* ---- pages ---- */
.cd-h { margin: 18px 0 8px; font-size: 1.05em; color: var(--cd-accent); font-weight: 700; }
.cd-item { display: flex; align-items: center; gap: 12px; padding: 11px 14px; border-radius: 12px; background: var(--cd-card); margin-bottom: 8px; }
.cd-item .cd-grow { flex: 1; min-width: 0; }
.cd-item .cd-title { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cd-item .cd-sub { color: var(--cd-dim); font-size: .85em; }
.cd-log { font-family: var(--cd-mono); font-size: .78em; color: var(--cd-dim); max-height: 140px; overflow: auto; white-space: pre-wrap; }
.cd-mem { white-space: pre-wrap; font-family: var(--cd-mono); font-size: .88em; }
.cd-warnbox { padding: 10px 12px; border-radius: 10px; background: rgba(242,199,68,.1); color: var(--cd-warn); font-size: .9em; margin: 6px 0; }
.cd-progress { height: 8px; border-radius: 4px; background: var(--cd-card-2); overflow: hidden; margin-top: 8px; }
.cd-progress > i { display: block; height: 100%; background: var(--cd-accent); }
.cd-ok { color: var(--cd-ok); } .cd-bad { color: var(--cd-err); } .cd-mutedtxt { color: var(--cd-dim); }

/* ---- QAM compact ---- */
.cd-q { padding: 0 2px; }
.cd-q .cd-status { padding: 2px 0 8px; }
.cd-clamp2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.cd-compact .cd-row { flex-direction: column; }
.cd-compact .cd-card { padding: 8px 10px; }
.cd-compact .cd-asst { border-left: none; padding-left: 0; }
.cd-q .cd-mode { margin: 4px 0 8px; }
.cd-q .cd-composer { gap: 8px; }
.cd-composer-q { flex-direction: column; align-items: stretch !important; }
.cd-composer-actions { display: flex; gap: 8px; align-items: center; }
.cd-composer-actions .cd-send { flex: 1 1 auto; }
.cd-draft {
  padding: 6px 10px; border-radius: 8px; background: var(--cd-card); border: 1px solid var(--cd-line);
  white-space: pre-wrap; word-break: break-word; font-size: .95em; line-height: 1.35;
}
.cd-latest > * + * { margin-top: 6px; }
.cd-latest .cd-block { padding: 2px 4px; }
.cd-q .cd-round { width: 40px !important; min-width: 40px !important; height: 40px; }

/* usage-limit bars: how much of the 5h and weekly windows is USED */
.cd-rbars { display: flex; min-width: 0; }
.cd-rbars-compact { flex-direction: column; gap: 8px; width: 100%; margin: 2px 0 12px; }
.cd-rbar { min-width: 0; }
.cd-rbar-top { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; font-size: .82em; margin-bottom: 4px; }
.cd-rbar-lbl { color: var(--cd-dim); white-space: nowrap; }
.cd-rbar-val { font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; }
.cd-rbar-when { color: var(--cd-dim); font-size: .78em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.cd-rbars-compact .cd-rbar-when { margin-top: 3px; }
.cd-rbar-track { position: relative; height: 7px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; box-shadow: inset 0 1px 2px rgba(0,0,0,.35); }
.cd-rbar-fill { height: 100%; border-radius: 99px; transition: width .6s ease; }
/* full screen: two slim one-line bars side by side */
.cd-rbars-slim { flex-direction: column; gap: 4px; width: 300px; margin-right: 12px; font-size: .8em; }
.cd-rbar-slim { display: grid; grid-template-columns: 22px 1fr 36px 52px; align-items: center; gap: 8px; }
.cd-rbar-slim .cd-rbar-track { height: 5px; }
.cd-rbar-slim .cd-rbar-val { text-align: right; }
.cd-rbar-slim .cd-rbar-when { font-size: .92em; }
.cd-rbar-five .cd-rbar-val { color: #f0a080; }
.cd-rbar-five .cd-rbar-fill { background: linear-gradient(90deg, #b8553a, #d97757 55%, #f4a582); box-shadow: 0 0 8px rgba(217,119,87,.45); }
.cd-rbar-seven .cd-rbar-val { color: #f2c46d; }
.cd-rbar-seven .cd-rbar-fill { background: linear-gradient(90deg, #a8742a, #e0a243 55%, #f6d08a); box-shadow: 0 0 8px rgba(224,162,67,.4); }
.cd-rbar-low .cd-rbar-val { color: var(--cd-err); }
.cd-rbar-low .cd-rbar-fill { background: linear-gradient(90deg, #a83a3a, #ef6b6b); box-shadow: 0 0 8px rgba(239,107,107,.5); }
`;
