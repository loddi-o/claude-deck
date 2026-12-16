# Changelog

## 0.3.0 – 2026-12-16
- **Claude Deck al posto di «Aiuto» nel Quick Access.** La scheda Aiuto di Steam (in fondo alla colonna di icone del menu a destra) diventa la scheda di Claude Deck, con la sua icona: il pannello si apre con un tocco, senza passare dalla scheda Decky. La sostituzione avviene a runtime sulla scheda già esistente (stessa posizione e stessa chiave), quindi focus e navigazione restano quelli di Steam; se Steam cambia struttura la scheda Aiuto resta semplicemente com'è.
- **Barre dei limiti di utilizzo sempre visibili.** Due barre mostrano quanto hai usato del limite di **5 ore** (arancione) e di quello **settimanale** (ambra), con il tempo che manca al ripristino. Diventano rosse oltre l'85%. Nel pannello del Quick Access stanno sotto lo stato; a schermo intero sono due righe sottili nella barra in alto. I valori arrivano dagli eventi `rate_limit_event` di Claude Code e vengono salvati (`rate.json` nella cartella dati del plugin), così le barre sono piene già all'avvio.
- **Corretto: lo stick destro scorreva al contrario.** Ora stick su = sale, stick giù = scende.

## 0.2.0 – 2026-12-15
- **Stick destro come rotella del mouse.** A schermo intero la conversazione scorre in modo continuo con lo stick destro, con qualsiasi controller gestito da Steam Input (DualSense, Xbox, Steam Deck…). Il plugin attiva i messaggi analogici di Steam (`GAMEPAD_ANALOG_SCROLL`) solo mentre la pagina è aperta. Se lo stick è mappato anche come frecce, quelle pressioni non spostano il focus mentre scorri. **L2/R2** scorrono a pagine, **R3** torna in fondo.
- **Un'animazione indica lo stick destro.** In basso a destra compare una levetta «R» che oscilla con la scritta «Levetta destra per scorrere». Diventa arancione («Altro sotto») quando ci sono messaggi più in basso.
- **Il D-pad non si perde più nella chat.** La conversazione non è più un bersaglio del focus del gamepad (resta l'hover di mouse e touch): dalle schede Chat / Conversazioni / Memoria / Impostazioni il basso porta subito alla barra del messaggio.
- **Pulsanti delle richieste sopra la barra del messaggio.** Per permessi, piani e domande il contenuto resta nella chat e i pulsanti (Consenti / Nega / opzioni) compaiono sopra il campo di testo.
- **Richieste rapide modificabili.** *Impostazioni ▸ Richieste rapide* permette di cambiare, togliere o aggiungere i riquadri della nuova conversazione (massimo 4) e di ripristinare quelli predefiniti. Sono salvate nelle impostazioni del plugin (`quick_prompts`).
- **Corretto: la barra del messaggio finiva sotto la legenda di Steam** (MENU / INDIETRO) a schermo intero.
- **Corretto: il D-pad a volte non scendeva** dalle schede al resto della pagina. I gestori delle direzioni ora restituiscono `false` quando non consumano il tasto, altrimenti Steam lo inghiottiva.
- **Corretto: i valori di `flow-children` non validi** (`horizontal`/`vertical`), che Steam ignorava, sono stati sostituiti con `row`/`column`. La riga attiva per la navigazione viene letta da `FocusNavController` (focus virtuale) e non più da `document.activeElement`.
- **QAM:** campo di testo a tutta larghezza con anteprima del messaggio intero (prima era tagliato) e pulsante Invia più grande. L'ultima risposta di Claude si legge per intero.
- Il testo non va perso se l'invio fallisce; la dettatura torna a riposo dopo un errore.
- Il backend riporta la versione corretta (prima diceva ancora 0.1.0).
- Test: valori di `flow-children`, gestori del D-pad, validazione di `quick_prompts`.

## 0.1.2 – 2026-11-05
- **Corretto il download del modello vocale dentro Decky.** Il Python incorporato in Decky non trovava l'archivio dei certificati e il download falliva con `CERTIFICATE_VERIFY_FAILED`. Ora il plugin usa il bundle di certificati del sistema (SteamOS, Fedora/Bazzite, Debian) e, se non basta, ripiega su `curl`. `clean_env` scarta inoltre le variabili `SSL_CERT_*` che puntano a file inesistenti o alla cartella temporanea di PyInstaller.
- Dopo un download fallito o annullato la pagina Impostazioni mostra l'errore e un pulsante **Riprova** (prima restava su «Scarico… 0%»).
- README dettagliato in inglese e italiano con screenshot, demo e istruzioni; `THIRD_PARTY_NOTICES.md`.
- Test: TLS e ripiego su curl (reali, con Python privo di certificati), `clean_env`, schermata di errore di download.

## 0.1.1 – 2026-11-05
- **Impostazioni sempre in evidenza**: pulsante «Impostazioni» in cima al pannello del QAM (con il numero di cose ancora da configurare) e ingranaggio nella barra del titolo del plugin.
- **Lingua**: interfaccia in italiano e inglese. Di default segue la lingua di Steam (`LocalizationManager` / parametro `LANGUAGE`, poi `navigator.language`); se non è supportata, inglese. Si cambia da *Impostazioni ▸ Lingua / Language* (in cima alla pagina).
- Claude risponde nella lingua scelta quando il tuo testo non indica altro; i testi rivolti al modello (memoria, rifiuti, ecc.) sono ora in inglese.
- **Aggiornamenti**: la password sudo salvata non viene più cancellata quando reinstalli il plugin (Decky esegue la disinstallazione a ogni aggiornamento). Per rimuoverla usa *Rimuovi password* prima di disinstallare. Nota: l'aggiornamento 0.1.0 → 0.1.1 esegue ancora la disinstallazione della 0.1.0, quindi la password va reinserita una volta.
- Test: rilevamento lingua, `setupIssues`, prompt con lingua di risposta, `_uninstall`.

## 0.1.0 – 2026-11-05
Prima versione.

- Claude Code agentico dal Quick Access Menu (sottoprocesso `claude` con protocollo `stream-json`).
- QAM compatto + pagina a schermo intero (Chat · Conversazioni · Memoria · Impostazioni), pensata per il gamepad; tastiera fisica supportata.
- Modalità **Piano** e **Auto**; richieste di permesso, piano e domande come card con pulsanti (Consenti / Consenti per la sessione / Nega / Nega con motivo).
- Dettatura vocale offline (whisper.cpp) con fine-frase automatica; il testo finisce nel campo messaggio.
- Memoria: ripresa delle conversazioni + memoria persistente (`memory.md`, strumenti MCP `remember`/`recall`/`forget`).
- `sudo` non interattivo tramite wrapper + askpass (password salvata in file 0600, scelta dell'utente).
- Prompt di sistema su misura per SteamOS / Bazzite (rootfs read-only, Flatpak, distrobox, ujust…).
- Interfaccia in italiano e inglese.
