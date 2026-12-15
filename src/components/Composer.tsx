import { DialogButton, Focusable, GamepadButton, TextField } from "@decky/ui";
import { FaMicrophone, FaPaperPlane, FaStop, FaTimes } from "react-icons/fa";
import { api } from "../api";
import { edgeGuard } from "../nav";
import { t } from "../i18n";
import type { Key } from "../i18n";
import {
  dismissVoiceError,
  openFullScreen,
  sendDraft,
  setDraft,
  setTab,
  toggleDictation,
  toggleMode,
  useStore,
} from "../store";
import { Btn } from "./ui";

const VOICE_ERRORS: Record<string, Key> = {
  no_model: "voiceNoModel",
  no_binary: "voiceNoBinary",
  no_audio: "voiceNoAudio",
  no_speech: "voiceNoSpeech",
  no_recorder: "voiceNoRecorder",
  whisper_failed: "voiceFailed",
  timeout: "voiceFailed",
};

export function MicButton() {
  const { voice } = useStore();
  const rec = voice.state === "recording";
  const busy = voice.state === "transcribing";
  return (
    <DialogButton
      className={`cd-round cd-mic ${rec ? "rec" : busy ? "busy" : ""}`}
      style={{ ["--lvl" as any]: voice.level }}
      onClick={() => void toggleDictation()}
      disabled={busy}
    >
      {busy ? <span className="cd-spin">◐</span> : rec ? <FaStop /> : <FaMicrophone />}
    </DialogButton>
  );
}

export function VoiceBanner() {
  const { voice, setup } = useStore();
  if (voice.state === "recording") {
    return (
      <div className="cd-voice-note" style={{ ["--lvl" as any]: voice.level }}>
        <FaMicrophone style={{ color: "var(--cd-err)" }} />
        <span>{t("dictating")}</span>
        <div className="cd-meter">
          <i />
        </div>
      </div>
    );
  }
  if (voice.state === "transcribing") {
    return (
      <div className="cd-voice-note">
        <span className="cd-spin">◐</span> {t("transcribing")}
      </div>
    );
  }
  if (voice.error) {
    const noMic = voice.error === "no_audio" && setup && !setup.mic.has_mic;
    const key = noMic ? "voiceNoMic" : VOICE_ERRORS[voice.error] ?? "voiceFailed";
    const fixable = voice.error === "no_model" || voice.error === "no_binary";
    return (
      <div className="cd-voice-note err">
        <span style={{ flex: 1 }}>{t(key)}</span>
        {fixable && (
          <Btn
            kind="ghost"
            onClick={() => {
              dismissVoiceError();
              setTab("settings");
              openFullScreen();
            }}
          >
            {t("voiceOpenSettings")}
          </Btn>
        )}
        <Btn kind="ghost" onClick={dismissVoiceError}>
          <FaTimes />
        </Btn>
      </div>
    );
  }
  return null;
}

/** Characters that still fit on one line of the QAM text field; past this the draft is also shown wrapped. */
const QAM_FIELD_CHARS = 26;

export function Composer({ compact }: { compact?: boolean }) {
  const { draft, status, voice } = useStore();
  const working = status.status !== "idle";
  const canSend = draft.trim().length > 0;
  const field = (
    <div className="cd-field">
      <TextField
        value={draft}
        placeholder={t("placeholder")}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e: any) => {
          if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey) {
            e.preventDefault();
            void sendDraft();
          }
        }}
      />
    </div>
  );
  const stopOrSend =
    working && !canSend ? (
      <DialogButton className={compact ? "cd-btn cd-send" : "cd-round cd-send"} onClick={() => void api.interrupt()}>
        <FaStop /> {compact && t("stop")}
      </DialogButton>
    ) : (
      <DialogButton
        className={compact ? "cd-btn primary cd-send" : "cd-round cd-send"}
        disabled={!canSend}
        onClick={() => void sendDraft()}
      >
        <FaPaperPlane /> {compact && t("send")}
      </DialogButton>
    );
  const legend = {
    onSecondaryButton: () => void toggleDictation(),
    onSecondaryActionDescription: voice.state === "recording" ? t("stopDictation") : t("hintDictate"),
    onOptionsButton: () => void toggleMode(),
    onOptionsActionDescription: t("hintMode"),
  };

  if (compact) {
    // The QAM is ~300px wide: the field gets the whole row (mic and send would leave it a few
    // words wide) and a long draft is repeated wrapped below it so it can be read in full.
    return (
      <Focusable className="cd-composer cd-composer-q" flow-children="column" {...legend}>
        {field}
        {draft.length > QAM_FIELD_CHARS && <div className="cd-draft">{draft}</div>}
        <Focusable className="cd-composer-actions" flow-children="row">
          <MicButton />
          {stopOrSend}
        </Focusable>
      </Focusable>
    );
  }

  return (
    <Focusable
      className="cd-composer cd-hrow"
      flow-children="row"
      // the message box is the bottom of the page: nothing below or beside it is ours
      onGamepadDirection={edgeGuard([GamepadButton.DIR_DOWN]) as any}
      {...legend}
    >
      <MicButton />
      {field}
      {stopOrSend}
    </Focusable>
  );
}
