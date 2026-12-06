# Planned implementation order

Status as of 6 December 2026. The repository includes the Florence mystery, all three Act I stations, and Rome in Act II. The responsive layout and offline shell are implemented. Before promoting a release, check the [expedition release evidence](changes/temporal-finops-expedition/validation.md), [offline validation](changes/installable-offline-web-app/validation.md), and [responsive validation](changes/responsive-investigative-surface/validation.md). The [playable level guide](../README.md#the-codex-rationum) describes each station.

## 1. Playability foundations

1. `responsive-investigative-surface` — establishes the phone, tablet, desktop, orientation, keyboard, and touch contract before adding content. The iPhone Safari touch, safe-area, and VoiceOver focus evidence is recorded; native desktop Edge/Safari full loops and VoiceOver announcement evidence remain outstanding.
2. `installable-offline-web-app` — implemented: the installable, offline app shell caches only approved same-origin core assets and never AI requests or model assets. Complete the recorded installed-device, update, and recovery matrix before release certification.

## 2. Story and game vertical slice

3. `temporal-finops-expedition`, Wave A. Babylon establishes the investigation, debrief, save, and invention loop. The Wave A physical-device checks remain open.
4. `temporal-finops-expedition`, Waves B to D. Egypt and Athens complete Act I. Rome is implemented in Wave B3 and opens after any two Act I folios. Champagne Fairs and Florence in 1494 remain planned for Act II. The Age to Come remains planned for Act III.

## 3. Optional AI and authoring enhancements

5. `ai-case-study-docs` — baseline threat model and accepted-risk register before any AI-surface implementation.
6. `ai-guardrail-evals` — reusable contract and offline adversarial harness.
7. `on-device-guidance` — browser-native Prompt API only; it must preserve the app-shell cache boundary.
8. `adaptive-guidance`, `verified-puzzle-pipeline`, then `local-npc-conversation` and `expedition-debrief-judge` only when their declared dependencies and threat-model updates are complete.

## Non-negotiable release gates

- Never add an era or AI surface to a layout that has not passed the responsive matrix.
- Never claim offline support until the installed app launches and completes a saved chronicle without a network connection.
- Never update a service worker during an active chronicle without an explicit restart/new-version handoff.
- Every delivery wave runs `npm run check`, `npm test`, `git diff --check`, its OpenSpec validation, and its recorded browser/device scenarios.
