/** Minimal i18n: Italian is the base language, English overrides. Missing keys fall back to Italian. */

const it = {
  // generic
  appName: "Claude Deck",
  ready: "Pronto",
  working: "Sta lavorando…",
  waiting: "Aspetta te",
  stopped: "Fermo",
  ok: "OK",
  cancel: "Annulla",
  close: "Chiudi",
  back: "Indietro",
  save: "Salva",
  edit: "Modifica",
  send: "Invia",
  stop: "Ferma",
  yes: "Sì",
  no: "No",
  loading: "Caricamento…",
  error: "Errore",
  // modes
  modePlan: "Piano",
  modeAuto: "Auto",
  modePlanHint: "Claude indaga e propone un piano, senza modificare nulla finché non lo approvi",
  modeAutoHint: "Claude esegue in autonomia; chiede solo per le azioni rischiose",
  autoFallback: "La modalità Auto non è disponibile sul tuo account: uso «Accetta modifiche».",
  // tabs / pages
  tabChat: "Chat",
  tabSessions: "Conversazioni",
  tabMemory: "Memoria",
  tabSettings: "Impostazioni",
  openFull: "Schermo intero",
  newChat: "Nuova conversazione",
  restart: "Riavvia Claude",
  // composer
  placeholder: "Scrivi o detta un messaggio…",
  dictate: "Detta",
  dictating: "Ti ascolto…",
  transcribing: "Trascrivo…",
  stopDictation: "Fine dettatura",
  voiceNoModel: "Manca il modello vocale. Scaricalo dalle impostazioni.",
  voiceNoBinary: "Motore vocale non trovato (bin/whisper-cli).",
  voiceNoMic: "Nessun microfono rilevato.",
  voiceNoAudio: "Nessun audio dal microfono. Controlla che sia collegato e non silenziato.",
  voiceNoSpeech: "Non ho sentito nulla.",
  voiceNoRecorder: "Nessun registratore audio disponibile (parecord/pw-record/arecord).",
  voiceFailed: "Trascrizione non riuscita.",
  voiceOpenSettings: "Apri impostazioni voce",
  // empty state
  welcomeTitle: "Come posso aiutarti?",
  welcomeBody: "Posso diagnosticare problemi, riparare e installare cose su questo dispositivo.",
  sug1: "Un gioco non si avvia: aiutami a capire perché",
  sug2: "Controlla lo spazio su disco e dimmi cosa posso pulire",
  sug3: "Il Bluetooth o l'audio non funzionano: diagnostica",
  sug4: "Controlla lo stato di Decky Loader e dei plugin",
  // cards
  permTitleTool: "Claude vuole usare uno strumento",
  permBash: "Claude vuole eseguire un comando",
  permEdit: "Claude vuole modificare un file",
  permWrite: "Claude vuole scrivere un file",
  permRead: "Claude vuole leggere un file",
  permWeb: "Claude vuole accedere al web",
  allow: "Consenti",
  allowAlways: "Consenti per la sessione",
  deny: "Nega",
  denyReason: "Nega con motivo…",
  denyPrompt: "Cosa deve fare invece Claude?",
  planTitle: "Piano proposto",
  planApprove: "Approva ed esegui (Auto)",
  planRevise: "Modifica il piano…",
  planReviseDone: "Cosa vuoi cambiare nel piano?",
  planReject: "Annulla",
  planApproved: "Piano approvato",
  planRejected: "Piano non approvato",
  questionTitle: "Claude ha una domanda",
  other: "Altro…",
  otherPrompt: "La tua risposta",
  confirm: "Conferma",
  answered: "Risposto",
  allowed: "Consentito",
  denied: "Negato",
  cancelled: "Annullato",
  // tools
  toolRunning: "in corso",
  toolDone: "fatto",
  toolFailed: "errore",
  toolDenied: "negato",
  showOutput: "Mostra output",
  hideOutput: "Nascondi output",
  thinking: "Sta ragionando…",
  newerBelow: "Altro sotto",
  stickHint: "Levetta destra per scorrere",
  answerBelow: "Rispondi qui sotto, sopra la barra del messaggio",
  memorySaved: "Memoria aggiornata",
  // notices
  nClaudeMissing: "Claude Code non è installato. Aprilo dalle impostazioni per installarlo.",
  nSpawnFailed: "Impossibile avviare Claude Code.",
  nWriteFailed: "Messaggio non consegnato: il processo non risponde.",
  nResumeFailed: "Non riesco a riprendere quella conversazione: ne inizio una nuova.",
  nProcessExited: "Claude si è fermato inaspettatamente. Il prossimo messaggio riprende la conversazione.",
  nMemoryUnavailable: "La memoria persistente non è disponibile in questa sessione.",
  nModeFailed: "Impossibile cambiare modalità.",
  interrupted: "Interrotto",
  turnDone: "completato",
  turnFailed: "terminato con errore",
  turns: "turni",
  // sessions
  sessionsTitle: "Conversazioni recenti",
  sessionsEmpty: "Nessuna conversazione salvata.",
  sessionCurrent: "In corso",
  sessionResume: "Riprendi",
  sessionDelete: "Elimina",
  sessionDeleteConfirm: "Eliminare definitivamente questa conversazione?",
  ago_s: "ora",
  ago_m: "{n} min fa",
  ago_h: "{n} h fa",
  ago_d: "{n} g fa",
  // memory
  memoryTitle: "Memoria persistente",
  memoryDesc: "Claude la legge a ogni nuova conversazione e può aggiornarla da solo.",
  memoryAdd: "Aggiungi nota…",
  memoryAddPrompt: "Nota da ricordare",
  memoryEdit: "Modifica tutto…",
  memoryClear: "Azzera memoria",
  memoryClearConfirm: "Cancellare tutta la memoria?",
  memoryEmpty: "(vuota)",
  // settings
  setupTitle: "Configurazione",
  setupClaude: "Claude Code",
  setupLogin: "Account Claude",
  setupMic: "Microfono",
  setupVoiceEngine: "Motore vocale",
  setupVoiceModel: "Modello vocale",
  setupSudo: "Password sudo",
  notInstalled: "Non installato",
  installClaude: "Installa Claude Code",
  installing: "Installazione in corso…",
  loggedAs: "Collegato come {email}",
  notLoggedIn: "Non collegato",
  login: "Accedi",
  loginOpenBrowser: "Apri la pagina di accesso",
  loginCodePrompt: "Incolla qui il codice di accesso",
  loginWaiting: "In attesa dell'accesso nel browser…",
  loginDone: "Accesso completato",
  micOk: "Rilevato",
  micNone: "Non rilevato",
  engineOk: "Pronto",
  engineMissing: "Mancante",
  download: "Scarica",
  retry: "Riprova",
  downloading: "Scarico… {pct}%",
  cancelDownload: "Annulla download",
  modelInstalled: "Installato",
  sudoSet: "Impostata",
  sudoNotSet: "Non impostata",
  sudoSetBtn: "Imposta password…",
  sudoPrompt: "Password dell'utente (sudo)",
  sudoTest: "Verifica password",
  sudoRemove: "Rimuovi password",
  sudoWarn:
    "Salvata in chiaro in un file privato (chmod 600). Claude può usarla — e leggerla — quindi equivale a dargli accesso root. Resta salvata anche quando aggiorni il plugin: rimuovila da qui prima di disinstallare. Su SteamOS imposta prima la password con `passwd`.",
  sudoOk: "Password corretta",
  sudoWrong: "Password errata",
  sudoNone: "Nessuna password salvata",
  sudoFail: "Verifica non riuscita",
  behavior: "Comportamento",
  resumeOnOpen: "Riprendi l'ultima conversazione all'apertura",
  model: "Modello",
  modelDefault: "Predefinito",
  effort: "Impegno di ragionamento",
  effortDefault: "Predefinito",
  workdir: "Cartella di lavoro",
  workdirPrompt: "Cartella di lavoro (vuoto = home)",
  voice: "Voce",
  voiceLanguage: "Lingua dettatura",
  langAuto: "Automatica",
  voiceModel: "Modello di riconoscimento",
  voiceSilence: "Pausa per fine frase",
  voiceAutosend: "Invia subito dopo la dettatura",
  interfaceTitle: "Interfaccia",
  quickTitle: "Richieste rapide",
  quickHint: "I riquadri che vedi in una nuova conversazione (massimo 4). Se le togli tutte tornano quelle predefinite.",
  quickPrompt: "Testo della richiesta rapida",
  quickAdd: "Aggiungi richiesta",
  quickReset: "Ripristina predefinite",
  textScale: "Dimensione testo",
  notifications: "Notifiche quando Claude ha bisogno di te",
  about: "Informazioni",
  version: "Versione {v}",
  aboutBody: "Claude Deck usa il tuo Claude Code locale e il tuo account. Nessun dato passa da altri server.",
  // misc
  rateLimit: "Limite 5h {a}% · 7g {b}%",
  copied: "Copiato",
  toastPermTitle: "Claude ha bisogno di te",
  toastDoneTitle: "Claude ha finito",
  hintSelect: "Seleziona",
  hintBack: "Indietro",
  hintDictate: "Detta",
  hintMode: "Piano/Auto",
  hintTabs: "Schede",
  hintAlways: "Per la sessione",
  hintDenyReason: "Nega con motivo",
  hintSend: "Invia",
  // language / settings entry
  language: "Lingua / Language",
  langSystem: "Automatica (sistema: {name})",
  toolMemory: "Memoria",
  setupPending: "{n} da configurare",
};

export type Key = keyof typeof it;

const en: Record<Key, string> = {
  appName: "Claude Deck",
  ready: "Ready",
  working: "Working…",
  waiting: "Waiting for you",
  stopped: "Stopped",
  ok: "OK",
  cancel: "Cancel",
  close: "Close",
  back: "Back",
  save: "Save",
  edit: "Edit",
  send: "Send",
  stop: "Stop",
  yes: "Yes",
  no: "No",
  loading: "Loading…",
  error: "Error",
  modePlan: "Plan",
  modeAuto: "Auto",
  modePlanHint: "Claude investigates and proposes a plan, changing nothing until you approve it",
  modeAutoHint: "Claude acts on its own and only asks for risky actions",
  autoFallback: "Auto mode isn't available on your account: using “Accept edits”.",
  tabChat: "Chat",
  tabSessions: "Conversations",
  tabMemory: "Memory",
  tabSettings: "Settings",
  openFull: "Full screen",
  newChat: "New conversation",
  restart: "Restart Claude",
  placeholder: "Type or dictate a message…",
  dictate: "Dictate",
  dictating: "Listening…",
  transcribing: "Transcribing…",
  stopDictation: "Stop dictation",
  voiceNoModel: "Voice model missing. Download it from the settings.",
  voiceNoBinary: "Speech engine not found (bin/whisper-cli).",
  voiceNoMic: "No microphone detected.",
  voiceNoAudio: "No audio from the microphone. Check it is connected and not muted.",
  voiceNoSpeech: "I didn't hear anything.",
  voiceNoRecorder: "No audio recorder available (parecord/pw-record/arecord).",
  voiceFailed: "Transcription failed.",
  voiceOpenSettings: "Open voice settings",
  welcomeTitle: "How can I help?",
  welcomeBody: "I can diagnose problems, repair and install things on this device.",
  sug1: "A game won't start: help me find out why",
  sug2: "Check disk space and tell me what I can clean up",
  sug3: "Bluetooth or audio isn't working: diagnose it",
  sug4: "Check the state of Decky Loader and its plugins",
  permTitleTool: "Claude wants to use a tool",
  permBash: "Claude wants to run a command",
  permEdit: "Claude wants to edit a file",
  permWrite: "Claude wants to write a file",
  permRead: "Claude wants to read a file",
  permWeb: "Claude wants to access the web",
  allow: "Allow",
  allowAlways: "Allow for this session",
  deny: "Deny",
  denyReason: "Deny with reason…",
  denyPrompt: "What should Claude do instead?",
  planTitle: "Proposed plan",
  planApprove: "Approve and run (Auto)",
  planRevise: "Revise the plan…",
  planReviseDone: "What should change in the plan?",
  planReject: "Cancel",
  planApproved: "Plan approved",
  planRejected: "Plan not approved",
  questionTitle: "Claude has a question",
  other: "Other…",
  otherPrompt: "Your answer",
  confirm: "Confirm",
  answered: "Answered",
  allowed: "Allowed",
  denied: "Denied",
  cancelled: "Cancelled",
  toolRunning: "running",
  toolDone: "done",
  toolFailed: "failed",
  toolDenied: "denied",
  showOutput: "Show output",
  hideOutput: "Hide output",
  thinking: "Thinking…",
  newerBelow: "More below",
  stickHint: "Right stick to scroll",
  answerBelow: "Answer below, above the message box",
  memorySaved: "Memory updated",
  nClaudeMissing: "Claude Code isn't installed. Open the settings to install it.",
  nSpawnFailed: "Could not start Claude Code.",
  nWriteFailed: "Message not delivered: the process isn't responding.",
  nResumeFailed: "I can't resume that conversation: starting a new one.",
  nProcessExited: "Claude stopped unexpectedly. The next message resumes the conversation.",
  nMemoryUnavailable: "Persistent memory isn't available in this session.",
  nModeFailed: "Could not change mode.",
  interrupted: "Interrupted",
  turnDone: "completed",
  turnFailed: "ended with an error",
  turns: "turns",
  sessionsTitle: "Recent conversations",
  sessionsEmpty: "No saved conversations.",
  sessionCurrent: "Current",
  sessionResume: "Resume",
  sessionDelete: "Delete",
  sessionDeleteConfirm: "Permanently delete this conversation?",
  ago_s: "now",
  ago_m: "{n} min ago",
  ago_h: "{n} h ago",
  ago_d: "{n} d ago",
  memoryTitle: "Persistent memory",
  memoryDesc: "Claude reads it at the start of every conversation and can update it itself.",
  memoryAdd: "Add note…",
  memoryAddPrompt: "Note to remember",
  memoryEdit: "Edit all…",
  memoryClear: "Clear memory",
  memoryClearConfirm: "Erase all memory?",
  memoryEmpty: "(empty)",
  setupTitle: "Setup",
  setupClaude: "Claude Code",
  setupLogin: "Claude account",
  setupMic: "Microphone",
  setupVoiceEngine: "Speech engine",
  setupVoiceModel: "Voice model",
  setupSudo: "sudo password",
  notInstalled: "Not installed",
  installClaude: "Install Claude Code",
  installing: "Installing…",
  loggedAs: "Signed in as {email}",
  notLoggedIn: "Not signed in",
  login: "Sign in",
  loginOpenBrowser: "Open the sign-in page",
  loginCodePrompt: "Paste the sign-in code here",
  loginWaiting: "Waiting for sign-in in the browser…",
  loginDone: "Signed in",
  micOk: "Detected",
  micNone: "Not detected",
  engineOk: "Ready",
  engineMissing: "Missing",
  download: "Download",
  retry: "Retry",
  downloading: "Downloading… {pct}%",
  cancelDownload: "Cancel download",
  modelInstalled: "Installed",
  sudoSet: "Set",
  sudoNotSet: "Not set",
  sudoSetBtn: "Set password…",
  sudoPrompt: "User password (sudo)",
  sudoTest: "Verify password",
  sudoRemove: "Remove password",
  sudoWarn:
    "Stored in clear text in a private file (chmod 600). Claude can use — and read — it, so this is equivalent to giving it root. It stays saved when you update the plugin: remove it here before uninstalling. On SteamOS set the password with `passwd` first.",
  sudoOk: "Password is correct",
  sudoWrong: "Wrong password",
  sudoNone: "No password saved",
  sudoFail: "Verification failed",
  behavior: "Behavior",
  resumeOnOpen: "Resume the last conversation on open",
  model: "Model",
  modelDefault: "Default",
  effort: "Reasoning effort",
  effortDefault: "Default",
  workdir: "Working directory",
  workdirPrompt: "Working directory (empty = home)",
  voice: "Voice",
  voiceLanguage: "Dictation language",
  langAuto: "Automatic",
  voiceModel: "Recognition model",
  voiceSilence: "End-of-sentence pause",
  voiceAutosend: "Send right after dictation",
  interfaceTitle: "Interface",
  quickTitle: "Quick prompts",
  quickHint: "The boxes shown on a new conversation (up to 4). Remove them all to get the defaults back.",
  quickPrompt: "Quick prompt text",
  quickAdd: "Add prompt",
  quickReset: "Restore defaults",
  textScale: "Text size",
  notifications: "Notify me when Claude needs me",
  about: "About",
  version: "Version {v}",
  aboutBody: "Claude Deck uses your local Claude Code and your account. No data goes through other servers.",
  rateLimit: "Limit 5h {a}% · 7d {b}%",
  copied: "Copied",
  toastPermTitle: "Claude needs you",
  toastDoneTitle: "Claude is done",
  hintSelect: "Select",
  hintBack: "Back",
  hintDictate: "Dictate",
  hintMode: "Plan/Auto",
  hintTabs: "Tabs",
  hintAlways: "For the session",
  hintDenyReason: "Deny with reason",
  hintSend: "Send",
  language: "Lingua / Language",
  langSystem: "Automatic (system: {name})",
  toolMemory: "Memory",
  setupPending: "{n} to set up",
};

export type Lang = "it" | "en";
export const SUPPORTED: readonly Lang[] = ["it", "en"];
export const LANG_NAMES: Record<Lang, string> = { it: "Italiano", en: "English" };

/** Steam names its UI languages ("italian", "brazilian", "schinese"...); only ours matter here. */
const STEAM_NAMES: Record<string, Lang> = { italian: "it", english: "en" };

/** Maps a Steam language name or a BCP-47 tag ("it-IT", "en_US") to a supported language. */
export function languageFromValue(value: string | undefined | null): Lang | undefined {
  if (!value) return undefined;
  const v = String(value).trim().toLowerCase().replace("_", "-");
  if (!v) return undefined;
  if (STEAM_NAMES[v]) return STEAM_NAMES[v];
  const base = v.split("-")[0];
  return (SUPPORTED as readonly string[]).includes(base) ? (base as Lang) : undefined;
}

export type LangSource = () => string | undefined | null;

/** Where the system (Steam) language can be read, most authoritative first. */
function defaultSources(): LangSource[] {
  return [
    // Steam passes its language name to its UI page
    () => new URLSearchParams(window.location.search).get("LANGUAGE"),
    () => (window as any).LocalizationManager?.GetPreferredLocales?.()?.[0],
    () => (window as any).LocalizationManager?.m_rgLocalesToUse?.[0],
    // only when Steam says nothing at all
    () => navigator.language,
  ];
}

/**
 * The system language. The first source that answers decides; if that language isn't one we
 * translate the answer is English (never a lower-priority source, never a guess).
 */
export function detectSystemLanguage(sources: LangSource[] = defaultSources()): Lang {
  for (const get of sources) {
    let value: string | undefined | null;
    try {
      value = get();
    } catch {
      continue; // source not available in this environment
    }
    if (value && String(value).trim()) return languageFromValue(value) ?? "en";
  }
  return "en";
}

export function resolveLanguage(pref: "auto" | Lang): Lang {
  if (pref === "auto") return detectSystemLanguage();
  return (SUPPORTED as readonly string[]).includes(pref) ? pref : "en";
}

// Right language from the very first paint, before the backend has answered.
let lang: Lang = detectSystemLanguage();

export function systemLanguage(): Lang {
  return detectSystemLanguage();
}

export function setLanguage(pref: "auto" | Lang): void {
  lang = resolveLanguage(pref);
}

export function currentLanguage(): Lang {
  return lang;
}

export function t(key: Key, vars?: Record<string, string | number>): string {
  let s = (lang === "en" ? en[key] : it[key]) ?? it[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  }
  return s;
}
