# TDD evidence: temporal-finops-expedition

Discipline: spec → tests → **failing evidence** → implementation → **passing evidence**. Every entry records command, timestamp, expected failing result, and passing result. Justified exceptions (e.g., purely visual behavior) are noted explicitly and covered in validation.md manual scenarios instead.

Status: **Wave A in progress** — Babylon is the first vertical slice. Assumption recorded on 2026-08-01: this wave implements Babylon and the shared foundations it needs, while the remaining six eras stay unavailable until their later accepted waves.

## Entry template

```
### <task id> — <short description>
- Spec refs: <requirement ids>
- Test: <file / test name>
- Command: npm test [-- filter]
- Failing evidence: <timestamp> — <observed failure>
- Passing evidence: <timestamp> — <observed pass>
- Notes / exceptions: <if any>
```

## Entries

### Review follow-up — record evidence status and terminal-dialogue focus cycling
- Spec refs: TH-001, EE-002, EE-005, EE-006, EE-007, MD-001, MD-002, MD-004, FM-001, FM-002, EC-001, EC-002, EC-003.
- Tests and commands: `npm run test:browser -- tests/browser/game.spec.js --grep "terminal dialogue requires"`; validation-matrix review.
- Expected failing result / justified exception: 2026-08-02 — this is an evidence and coverage repair. The terminal dialogue already traps focus, but the focused regression does not prove Tab and Shift+Tab wrapping; the Babylon requirements have passing evidence but their matrix rows still read `pending`.
- Passing evidence: 2026-08-02 22:30 CEST — the focused Playwright terminal-dialogue test passed 1/1, proving Tab and Shift+Tab remain within the two enabled finale choices. The validation matrix now marks the evidenced Babylon/shared requirements as automated passes while retaining future-era and device work as pending. Final gates at 22:31 CEST: `npm run check`, `npm test` (52/52), `npm run test:browser` (54/54), and `npm run test:a11y` (4/4) passed.

### Review follow-up — record Babylon withdrawal evidence in the validation matrix
- Spec refs: EE-003.
- Evidence review: `TDD_EVIDENCE.md` — “recoverable Codex exit and truthful Babylon withdrawal”; `tests/expedition-core.test.js`; `tests/browser/expedition.spec.js`.
- Expected failing result / justified exception: 2026-08-02 — this is a documentation-traceability repair. The withdrawal/failure-category behavior and final gate totals already pass, but the EE-003 matrix row remains `pending` with no evidence link.
- Passing evidence: 2026-08-02 — the EE-003 row now links the authored withdrawal/failure-category regressions and accurately distinguishes the passed Babylon slice from pending remaining-era/device work. `npm run check`, `npm test` (52/52), strict OpenSpec validation, and `git diff --check` passed.

### Review follow-up — validate Babylon attempt transitions and malformed saves
- Spec refs: EC-003, EE-002, EE-003, MD-001, MD-004.
- Tests and commands: `node --test tests/expedition-core.test.js tests/game-core.test.js`.
- Expected failing result: 2026-08-02 — new regressions will prove that a missing current-schema `attempt` must not make `isValidExpedition` throw, and that an available or withdrawn Babylon era must not receive a passing debrief without a recorded evaluated outcome.
- Implementation reference: `js/expedition-core.js` now stores `investigate`/`audit`/`grain`/`rate`/`seal`/`evaluated` stages and an evaluated outcome; `js/game-core.js` migrates valid v3 attempts to v4 and falls back safely for malformed current attempts.
- Passing evidence: 2026-08-02 21:50 CEST — `node --test tests/expedition-core.test.js tests/game-core.test.js tests/offline-shell.test.js` passed 19/19. The direct debrief, out-of-order transition, forged failure category, and truncated-current-attempt regressions all pass. Final gates at 21:52 CEST: `npm run check`, `npm test` (49/49), `npm run test:browser` (54/54), and `npm run test:a11y` (4/4) passed.

### Review follow-up — semantic Babylon imagery and single-sourced grain options
- Spec refs: EE-005, EE-006, EE-007.
- Tests and commands: `npm run test:browser -- tests/browser/expedition.spec.js`.
- Expected failing result: 2026-08-02 — the CSS backdrop/tableau descriptions are absent from the accessibility tree, and the grain render/handler each own a positional option order.
- Implementation reference: `maestros-secret.html` inserts an equivalent visually-hidden authored description for every Babylon hero image and uses `deliveryOptionOrder(trial)` for both grain-option rendering and selected-index reconstruction.
- Passing evidence: 2026-08-02 21:49 CEST — `npm run test:browser -- tests/browser/expedition.spec.js` passed 9/9, including the tableau-description regression. Final browser/a11y gates at 21:52 CEST passed 54/54 and 4/4.

### Security review follow-up — never render Babylon select values as markup
- Spec refs: EE-002, EE-005, EE-007.
- Test: `tests/browser/expedition.spec.js` — hostile Babylon selection stays text.
- Command: `npm run test:browser -- tests/browser/expedition.spec.js --grep "hostile Babylon selection"`.
- Expected failing result: 2026-08-02 21:11 CEST — the new regression will add a forged `<button>` option to the grain select. The current handler reads its DOM `.value` and interpolates it into `trialFeedback`, so a same-ID control is created when the trial rerenders.
- Implementation reference: derive selections from the authored option index and only render the corresponding static values.
- Passing evidence: 2026-08-02 21:12 CEST — the focused Playwright regression passed 1/1. The forged option produced no `#injected-control`; the reconciliation uses only the authored option at the selected index. Final regression at 21:15 CEST: `npm run test:browser` passed 53/53 and `npm run test:a11y` passed 4/4.

### Review follow-up — prove the completed conclusion survives every Codex exit
- Spec refs: TH-001, TH-004.
- Tests: `tests/browser/expedition.spec.js` — explicit return and Escape from the Codex.
- Command: `npm run test:browser -- tests/browser/expedition.spec.js --grep "completed-story conclusion"`.
- Expected failing result / justified exception: 2026-08-02 20:32 CEST — this is a coverage-only review follow-up: the production route already restores the ending modal, so no production behavior is expected to fail. The prior tests were insufficient because they asserted only modal/button visibility, not the selected ending’s content.
- Implementation reference: strengthen both flows to assert the stable `Florence’s Light` ending title after returning from the Codex.
- Passing evidence: 2026-08-02 20:33 CEST — the focused Playwright regression passed 2/2; explicit return and Escape both restored the visible `Florence’s Light` conclusion before exposing the Codex entry.

### Review follow-up — recoverable Codex exit and truthful Babylon withdrawal
- Spec refs: TH-001, EE-003, EE-007, MD-001, MD-002.
- Tests: `tests/browser/expedition.spec.js` and `tests/expedition-core.test.js`.
- Commands: `npm run test:browser -- tests/browser/expedition.spec.js --grep "review follow-up"` and `node --test tests/expedition-core.test.js`.
- Failing evidence: 2026-08-02 20:03 CEST — `node --test tests/expedition-core.test.js tests/offline-shell.test.js` failed because a withdrawn retry had `[]` clues and `constructor` returned an inherited function; focused Playwright failed 3/3 because Escape exposed no Codex entry and grain/rate withdrawals showed no category-specific debrief.
- Passing evidence: 2026-08-02 20:05 CEST — the focused browser regressions passed 3/3. The unit/offline suite passed 10/10: Escape restores the completed-story modal, the two rejected choices reach their authored debriefs, withdrawn clues survive retry, and inherited keys fall back to authored copy. Final regression at 20:08 CEST: `npm run test:browser` passed 52/52 and `npm run test:a11y` passed 4/4.
- Notes / exceptions: The route repair must preserve the existing completed-story modal rather than expose the terminal Maestro scene or discard the current expedition state.

### A2–A5 — migration registry and pure expedition state
- Spec refs: EC-001, EC-002, EC-003, EE-002, EE-003, FM-001, FM-002, MD-004
- Test: `tests/expedition-core.test.js`, `tests/game-core.test.js`
- Command: `node --test tests/expedition-core.test.js tests/game-core.test.js`
- Failing evidence: 2026-08-01 — `node --test tests/expedition-core.test.js tests/game-core.test.js` failed 1/7 because `js/expedition-core.js` did not exist; the six pre-existing game-core tests remained green.
- Passing evidence: 2026-08-01 — `node --test tests/expedition-core.test.js tests/game-core.test.js` passed 10/10 after the pure modules and v3 migration were added.
- Notes / exceptions: Babylon is the only authored era in Wave A; its deterministic trial is swept across a bounded seed range.

### A6–A10 — Babylon authored loop and local art
- Spec refs: TH-001, TH-002, TH-003, TH-004, EE-001, EE-005, EE-006, EE-007, MD-001, MD-002
- Test: `tests/temporal-finops-expedition.test.js`, `tests/browser/game.spec.js`
- Command: `node --test tests/temporal-finops-expedition.test.js` (then browser/manual evidence)
- Failing evidence: 2026-08-01 — `node --test tests/temporal-finops-expedition.test.js` failed because the Codex entry and expedition modal did not exist. The first browser run then exposed a clue-action parsing error that prevented the trial from unlocking.
- Passing evidence: 2026-08-01 — `node --test tests/temporal-finops-expedition.test.js` passed 1/1; the focused browser flow passed after the clue-action fix. Final regression: `npm run test:browser` 47/47 and `npm run test:a11y` 4/4.
- Notes / exceptions: Visual quality, contrast, reduced motion, and live-region behavior require recorded browser/manual evidence in `validation.md`.

### A6–A10 follow-up — separate ending actions
- Spec refs: TH-004, EE-005
- Test: `tests/temporal-finops-expedition.test.js`
- Command: `node --test tests/temporal-finops-expedition.test.js`
- Failing evidence: 2026-08-01 23:48 CEST — the test failed because the ending modal had no `end-actions` group; rendered buttons were contiguous (0 px vertical separation).
- Passing evidence: 2026-08-01 23:48 CEST — the test passed after the two ending actions were grouped in a flex container with a 10 px gap.
- Notes / exceptions: The shell cache was also advanced from v2 to v3 so an already-open offline client receives the repaired HTML after accepting the standard update prompt. The focused browser check initially failed with v2 present, then passed with v3.

### ID-001 follow-up — leave Leonardo's terminal dialogue
- Spec refs: `interactive-dialogue` ID-001, TH-004
- Test: `tests/browser/game.spec.js` — `ID-001: Leonardo’s terminal dialogue retains focus on Escape and can return to the study`
- Command: `npm run test:browser -- tests/browser/game.spec.js --grep "terminal dialogue retains"`
- Failing evidence: 2026-08-01 23:52 CEST — clicking **Return to the Study** left Leonardo's terminal dialogue visible; the authored hint was rendered behind it.
- Passing evidence: 2026-08-01 23:53 CEST — the dialog closes, Escape still retains the safe focus-trapped dialog, and the unchosen ending state remains unchanged.
- Notes / exceptions: The service-worker cache advances from v3 to v4 so open/offline clients can receive this UI repair through the standard update flow.

### A6b follow-up — historical reconciliation tableau
- Spec refs: EE-006
- Test: `tests/temporal-finops-expedition.test.js` plus visual asset review
- Command: `node --test tests/temporal-finops-expedition.test.js`
- Failing evidence: 2026-08-01 23:58 CEST — the manifest did not document the required open oil lamp, while visual review found a modern-looking pen/pencil and candle in the original tableau.
- Passing evidence: 2026-08-01 23:58 CEST — the test passed after the replacement tableau and manifest documented a cut-reed stylus and open oil lamp; the final JPEG is 179 KiB (under the 200 KiB budget).
- Notes / exceptions: This is a visual/historical curation repair. The British Museum documents both a cut reed for cuneiform and an Akkadian oil lamp with a wick, cited in the art manifest. The service-worker cache advances from v4 to v5 to deliver the corrected static asset.

### A10 follow-up — leave the workshop hub safely
- Spec refs: TH-001
- Test: `tests/browser/expedition.spec.js` — `the Codex return restores the completed-story conclusion`
- Command: `npm run test:browser -- tests/browser/expedition.spec.js --grep "Codex return restores"`
- Failing evidence: 2026-08-02 00:08 CEST — the focused browser test failed while the old `Return to Florence` action closed the Codex modal and exposed the terminal Maestro scene; the completed-story modal was not present.
- Passing evidence: 2026-08-02 00:10 CEST — focused browser regression passed; the repaired action restores the completed-story modal and its Codex entry point. Full regression at 00:11 CEST: `npm run test:browser` passed 48/48 and `npm run test:a11y` passed 4/4.
- Notes / exceptions: The fix restores the existing ending modal rather than inventing post-ending scene navigation. The service-worker cache advances from v5 to v6 so open/offline clients receive the repaired HTML through the standard update flow; its focused shell-cache check also passed at 00:10 CEST.

### FM-002 follow-up — revisit a completed era
- Spec refs: FM-002, TH-002
- Test: `tests/expedition-core.test.js` and `tests/browser/expedition.spec.js` — completed Babylon can be revisited
- Command: `node --test tests/expedition-core.test.js` (then focused browser evidence)
- Failing evidence: 2026-08-02 00:31 CEST — `node --test tests/expedition-core.test.js` failed because `beginEra` threw `That era cannot begin.` for a completed Babylon state while the hub offered an active entry control.
- Passing evidence: 2026-08-02 00:32 CEST — unit regression passed 3/3 and focused browser regression passed: a completed save presented **Revisit Babylon** and entered the investigation view.
- Notes / exceptions: Revisiting resets only the current attempt and clues; the highest recorded credit, mastery, and invention stay intact. The service-worker cache advances from v8 to v9 so open/offline clients receive the repaired HTML through the standard update flow.

### EE-007 follow-up — acknowledge every Babylon clue
- Spec refs: EE-005, EE-007
- Test: `tests/browser/expedition.spec.js` — Babylon vertical-slice investigation
- Command: `npm run test:browser -- tests/browser/expedition.spec.js --grep "vertical slice"`
- Failing evidence: 2026-08-02 00:35 CEST — failed as expected: the test could not locate the named Babylon clue-progress status after the first selection.
- Passing evidence: 2026-08-02 00:38 CEST — focused Playwright regression passed: each selection announced `1 of 3`, `2 of 3`, then `3 of 3` clues recorded; all three cards became **Recorded in ledger** before the reconciliation became available.
- Notes / exceptions: The trial remains locked until all three clues are recorded; this repair makes that existing state legible rather than changing the solution. The versioned shell advances from v9 to v10 so existing clients load the new feedback after the standard update flow.

### Historical cache checkpoint reconciliation — v7→v8 and v10→v11
- Scope: release-cache propagation only; the related gameplay fixes are covered by their own entries and tests.
- Historical record: v7→v8 delivered the era-selection repair preceding the v8→v9 completed-era replay entry. v10→v11 delivered exact revisioned module matching before the v11→v12 audit-flow entry.
- Evidence exception: neither transition retained a standalone pre-commit failing/passing command in this iterative local session. To avoid inventing evidence, these are explicitly historical release checkpoints rather than completed TDD entries.
- Current authoritative evidence: `openspec/changes/installable-offline-web-app/TDD_EVIDENCE.md` records the exact-match v11 checkpoint and the 2026-08-02 20:05 CEST v15 active-cache regression (10/10 combined unit/offline tests). New cache work must be evidenced there before implementation.

### EE-007 follow-up — teach the reconciliation as an audit
- Spec refs: EE-007
- Test: `tests/browser/expedition.spec.js` — Babylon vertical-slice investigation
- Command: `npm run test:browser -- tests/browser/expedition.spec.js --grep "vertical slice"`
- Failing evidence: 2026-08-02 00:49 CEST — failed as expected because the initial dropdown-only trial had no **Audit the doubtful tablet** stage.
- Passing evidence: 2026-08-02 00:52 CEST — focused Playwright flow passed: it displayed the evidence ledger, explained why accepting the 100-gur tablet was unsupported, then required the player to flag the anomaly, select 90 gur from the seals, apply 20 shekels per 100 from the stele, and explicitly seal the corrected entry.
- Notes / exceptions: The trial stays deterministic and uses the existing historical instruments; this is a learning-flow repair, not a new progression branch. The versioned shell advances from v11 to v12 so open clients receive the new UI after the standard update flow.

### EE-005 follow-up — readable expedition feedback
- Spec refs: EE-005
- Test: `tests/temporal-finops-expedition.test.js`
- Command: `node --test tests/temporal-finops-expedition.test.js`
- Failing evidence: 2026-08-02 00:55 CEST — failed as expected: no explicit dark text color was applied to the pale `trial-feedback` surface.
- Passing evidence: 2026-08-02 00:56 CEST — source contrast contract, focused Babylon flow, and registered-shell browser checks passed. Feedback now renders in dark ink (`#29190d`) on the pale panel.
- Notes / exceptions: This is a color-contrast repair; feedback wording and interaction behavior remain unchanged. The versioned shell advances from v12 to v13 so an open client receives the CSS repair through the standard update flow.

### MD-002 follow-up — non-patterned Babylon debrief choices
- Spec refs: MD-002, MD-004
- Test: `tests/expedition-core.test.js`
- Command: `node --test tests/expedition-core.test.js`
- Failing evidence: 2026-08-02 00:58 CEST — failed as expected because `orderBabylonDebriefOptions` did not exist and the source-order UI put Babylon’s correct answer first every time.
- Passing evidence: 2026-08-02 00:59 CEST — unit regression passed: a seed-0 Babylon debrief positions correct answers at indices 0, 2, and 1, repeats the same order for the same attempt, and changes predictably for another seed. The focused Babylon browser route and offline shell checks also passed.
- Notes / exceptions: Options remain authored fixed choices and their feedback remains attached; only presentation order varies deterministically by attempt seed and question index. The versioned shell advances from v13 to v14 so open clients receive the repair through the standard update flow.

### ID-001 follow-up — remove the terminal dead-end exit
- Spec refs: `interactive-dialogue` ID-001
- Test: `tests/browser/game.spec.js` — `ID-001: Leonardo’s terminal dialogue requires a finale choice`
- Command: `npm run test:browser -- tests/browser/game.spec.js --grep "requires a finale choice"`
- Failing evidence: 2026-08-02 00:18 CEST — focused browser regression failed because **Return to the Study** was rendered inside Leonardo’s terminal dialogue.
- Passing evidence: 2026-08-02 00:19 CEST — focused browser regression passed after the terminal control was hidden; Escape retained the dialogue and the unchosen ending state.
- Notes / exceptions: This is a terminal-flow repair: the existing Escape behavior still retains focus in the dialogue, while a completed ending continues to open the Codex entry point. The service-worker cache advances from v6 to v7 so open/offline clients receive the repaired HTML through the standard update flow.

## Wave B1 Egypt

- Planned on 2026-12-01 Europe/Berlin. Run `node --test tests/egypt-expedition.test.js` and the focused Egypt Playwright scenarios before implementation.
- Expected red evidence. The seed/choice contract and Egypt chronicle entry are absent, and the existing workshop has no Egypt action.
- Red, 2026-12-01 23:58 CET. The four focused Node tests failed on schema 4 instead of 5, unavailable Egypt, and missing Egypt trial generation.
- Browser red, 2026-12-01 23:58 CET. `npx playwright test tests/browser/egypt.spec.js --workers=1 --grep 'evidence, forecast'` reached the post-victory workshop and timed out waiting for the missing “Set the Occhio for Egypt” action.
- Core green, 2026-12-02 00:01 CET. `node --test tests/egypt-expedition.test.js tests/expedition-core.test.js tests/game-core.test.js` passed 17 tests, including all 48 seeds and the version 4 migration.
- Offline red, 2026-12-02 CET. `node --test tests/era-packs.test.js` failed because the download status operation was absent.
- Offline green, 2026-12-02 CET. `node --test tests/era-packs.test.js` passed the quota, failure, explicit download, repeat, and eviction scenarios. The registered service-worker browser test also verified all three WebP responses and successful offline completion.
- Accessibility red, 2026-12-02 CET. Axe in Firefox found 2.29:1 and 2.48:1 contrast for two text styles on a black high-contrast assessment panel. White text in high contrast and an opacity wait which lets axe observe the final modal state resolved the failing browser check.
- Integrated green, 2026-12-02 CET. `CI=1 npm run test:browser -- --workers=1` passed all 59 tests. `CI=1 npm run test:a11y -- --workers=1` passed all five checks. The independent Firefox browser verification passed seven Egypt checks. A WebKit touch-emulation playthrough completed the level across two orientations and reopened the aerial screw after reload.
- Release evidence remains open for physical devices and installed applications. See the Wave B1 validation matrix.

## PR #23 review follow-up, 2026-12-02 CET

- Before implementation. The review identified shared storage across old and new clients, a backward-focus escape, and a persisted Babylon stage that reopens at investigation. The security scan identified unchecked extra mastery and curiosity fields at the chronicle import boundary and two guidance Worker admission gaps. Run the new focused browser and Node tests against the previous behavior.
- Red. `node --test tests/save-recovery.test.js tests/worker.test.js` failed the four targeted assertions for unknown fields, early byte-bound cancellation, rate limiting before body read, and route enforcement. The focused three-case browser run failed because the old key was rewritten to v5, Shift+Tab moved out of the expedition controls, and Babylon resumed at investigation instead of the saved silver stage.
- Green. All 61 Node and 61 Chromium browser tests passed, including the four save/Worker tests and three focused browser regressions. All five dedicated accessibility checks passed. The fixture helper now deliberately resets both keys when replacing its synthetic chronicle between scenarios.
- Native Chrome 157.0.8103.80 on macOS passed an actual standalone v19 install, offline relaunch and Egypt completion with the server stopped, file export/import, and explicit v17-to-v19 update. A v17 save write left the new Egypt save intact. The physical-device matrix remains open.

## Wave B2 Athens

- Started 2 December 2026, Europe/Berlin.
- First command `node --test tests/athens-expedition.test.js`. The assertions should fail while the Athens registry, trial, and version 6 migration are absent.
- The same command must pass after implementation. Browser and offline evidence belongs in the Wave B2 validation matrix.
- Red run on 2 December 2026 at 09:25 CET. Five cases failed because the Athens trial and registry were absent and the save version remained 5.

### Codex control alignment follow-up

- Started 2 December 2026, Europe/Berlin. The Playwright CLI alignment probe checks workshop gaps, clue-card button baselines, trial control width, and debrief padding in Babylon, Egypt, and Athens. First run should show the missing or inconsistent spacing. Run the same probe after the layout change at 1280 × 800 and 390 × 844.
- Red run on 2 December 2026 at 09:39 CET. Workshop gap, clue baselines, trial edges, and debrief edges or padding failed across Babylon, Egypt, or Athens. Browser snapshots came from the live game with a synthetic post-Florence chronicle.
- Interrogate replay extension. The unit test failed with zero retained clues after withdrawal from a previously completed Athens revisit. The accepted path must retain the earned folio and carry the recorded clues into a different case.
- Green checks on 2 December 2026 at 09:42 CET. The Athens unit suite passed all five tests, including the completed-revisit retry. Playwright passed 52 alignment assertions in Babylon, Egypt, and Athens at 1280 × 800, 844 × 390, 390 × 844, and 320 × 568. The complete Athens browser playthrough also passed.

### Leonardo’s quiz follow-up

- Started 2 December 2026, Europe/Berlin. The Playwright CLI quiz probe checks disabled choices, answer explanations, green and red rules, the final score, a fresh quiz round, and unchanged recorded mastery until the player records a result. Expected red result before implementation: choices remain enabled after an answer.
- Red runs. Playwright reproduced that a submitted Babylon choice could be replaced. The Node debrief check also reproduced a missing-answer array being counted as complete.
- Green runs finished 2 December 2026 at 09:50 CET. The Node test rejects an incomplete answers array. The Playwright CLI quiz probe passed in Babylon, Egypt, and Athens. Each withdrawal debrief locked the first choice, explained a miss in red and a correct choice in green, graded 2 of 3, then graded a fresh round at 3 of 3. No quiz credit was stored before recording. The Browser plugin confirmed both feedback states and the retry on the Athens phone viewport.

## Wave B3 Rome — 4 December 2026 (Europe/Berlin)

Workshop feedback follow-up, 4 December 2026. The first Chromium run failed the navigation grouping and shared offline control checks. The final scope adds dedicated act pages and one browser cache action per act. The revised checks cover the neutral workshop title, Act II's unlock threshold, station placement, and offline decoding of both acts' full illustration packs.

- Red at 22:21 CET. `npm run test:browser -- tests/browser/rome.spec.js --grep 'timeline opens|each act caches' --workers=1` exited 1. Both checks failed as expected because the named Occhio timeline and **Travel to Act I** were absent.
- The first single-worker integration run also surfaced unequal desktop station button heights when a longer label wrapped. The final layout reserves the same two-line height when stations share a row and stacks station cards at narrower widths.
- Green at 22:30 CET. `npm run test:browser -- --workers=1` passed 68 tests, including the two new cases. Chromium verified Act II locked with one folio, keyboard focus on the act heading after entry with two, aligned desktop buttons, the 390 px layout, and offline decoding of all 12 illustrations after removing Babylon's lazy shell copies. `npm run check`, `npm test` (76), and strict OpenSpec validation also passed.

Rome historical note spacing, 4 December 2026 at 22:44 CET. TH-004 already calls for even spacing. The in-app Browser measured zero pixels between **Return to Leonardo for a debrief** and **Historical note and sources** at 612 px. Before the CSS change, `npm run test:browser -- tests/browser/rome.spec.js --grep 'rejects wrong decisions' --workers=1` should fail the expected 10 px gap at desktop and phone widths.

- Red on 4 December at 22:45 CET. The targeted Playwright assertion measured 0 px at 1280 px and stopped at that first failure.
- Green on 4 December at 22:46 CET. `npm run test:browser -- --workers=1` passed 68 tests, including 10 px spacing at 1280 px and 390 px and opening the historical note. `npm run check`, 76 unit tests, strict OpenSpec validation, and `git diff --check` also passed.

Codex audio, 4 December 2026 at 22:50 CET. The act and station cues use the existing local Web Audio engine. The shared soundtrack toggle stays available in the Codex above the scrolling content. Before implementation, `npm run test:browser -- tests/browser/rome.spec.js --grep 'distinct travel cues|Codex music control' --workers=1` should report no destination oscillators and no in-Codex music button.

- Red at 22:50 CET. The offline Act I travel action produced no oscillator starts, and the Codex dialog had no **Mute music** control.
- Green at 22:53 CET. `npm run test:browser -- --workers=1` passed 70 tests. Native Chromium Web Audio scheduled six distinct destination cues offline with the soundtrack off. The phone test scrolled Rome to its historical note while the 44 px music control remained in the upper-right, then restored playback and verified that Florence reflected the same setting. All 76 unit tests passed.

Historical notes and cue clarity follow-up on 4 December 2026. `npm run test:browser -- tests/browser/rome.spec.js --grep 'distinct travel cues|historical notes across' --workers=1` should fail before implementation because Act I has no historical disclosure and Act I travel does not lower the background soundtrack.

- Red at 23:02 CET. The act travel check recorded no drop in the soundtrack level, and the Act I historical disclosure was absent. The subsequent green pass also checks actual PCM rendered by Web Audio, rather than counting oscillator calls alone.
- Green at 23:07 CET. All 71 browser tests and 76 unit tests passed. The browser opened all six notes offline, rendered all six cues to PCM, and observed the soundtrack volume ramp back to normal after travel. It also checked that keyboard navigation reaches each collapsed note and skips the source links while the note is closed.

Recurring destination scores, 4 December 2026. Before implementation, `npm run test:browser -- tests/browser/rome.spec.js --grep 'destination music continues' --workers=1` should fail when Act I reuses Florence’s existing soundtrack after its arrival cue.

- Red at 23:29 CET. After traveling to Act I offline, the first numbered soundtrack signal was still the only one. The browser test requires a new score that schedules notes beyond the arrival cue.
- Green at 23:33 CET. The 72-test browser suite passed. The offline test observed a new soundtrack route at each destination and verified that its predecessor disconnected. Babylon’s score continued into the withdrawal debrief, and Rome’s scheduler added another measure. Toggling music in Rome replayed Rome’s opening phrase. A separate WebKit render produced six measures per destination with signal in the last measure. All 76 unit tests passed.

Acoustic ensemble follow-up. Before implementation, `npm run test:browser -- tests/browser/rome.spec.js --grep 'acoustic ensemble tracks' --workers=1` should fail because the installed shell has no full-length recorded loop for Act I.

- Red on 4 December 2026. Act I played its procedural score, and the audio probe found zero looping recordings when it expected one over 36 seconds.
- Green on 4 December 2026. The 73-test Chromium suite verified that all six chosen recordings were cached, decoded to the expected durations offline, and kept playing in their destinations. The Rome recording persisted beyond the arrival cue and restarted correctly after toggling music. WebKit separately decoded and started the actual Act II and Rome loops. All 77 unit tests passed.

Maestro ensemble follow-up. Before implementation, `npm run test:browser -- tests/browser/rome.spec.js --grep 'Florence and the Codex workshop share' --workers=1` should fail because Florence plays the procedural lute and never starts a recorded loop.

- Red across 4–5 December 2026 in Berlin. The game started Florence normally, and the playback probe received an empty list of recorded loops where it expected one.
- Green on 5 December 2026. All 74 Chromium tests passed. The new offline scenario observed the 54.95-second recording, continuity into the piazza and through the Codex workshop and ledger, and its return after Act I. WebKit observed Florence, Act II, and Florence again without restarting the theme on entry to the Codex workshop. All 77 unit tests passed.

Spec-first contract: EE-008, EC-003 v7 migration, TH-002 threshold, MD-002 Rome debrief. Before engine changes, run `node --test tests/rome-expedition.test.js`. Expected red: missing Rome trial, transition, hints, registry entry, and SAVE_VERSION 7. Browser tests will cover the normal workshop route, wrong decisions and charges, withdrawal, reload/offline, quiz locking, and cart reveal at desktop and narrow widths. Physical-device and installed-mobile checks are outside this run and stay open.

Red captured 4 December 2026: `node --test tests/rome-expedition.test.js` exits 1 with all six scenarios failing before engine implementation: missing `canEnterRome` / `createRomeTrial`, Rome absent from ERAS, and SAVE_VERSION is 6 rather than 7. A first import-level red was replaced by namespace access so each behavior could fail independently.

Migration-window follow-up, 4 December 2026: before changing `resumeChronicle`, add `Continue immediately isolates v4, v5, and v6 migration from every older save writer`. Run `npx playwright test tests/browser/rome.spec.js --grep "Continue immediately" --workers=1`. Expected red: v7 key absent immediately after Continue and workshop entry. The fix will write the migrated copy on successful resume before the next player action.

The migration-window probe was already green (1/1). Inspection shows `resumeChronicle` calls `applyWorldState` → `goScene`, which already persists the current-schema copy. No speculative resume change was made; the regression now protects that existing safety across v4/v5/v6 keys.

Green, 4 December 2026: `node --test tests/rome-expedition.test.js` now has eight passing scenarios; `npm test` passes 76; `npm run check` and `git diff --check` pass. The full Chromium run `npx playwright test --workers=1` passes 67, including desktop/narrow/offline Rome, wrong decisions and charges, withdrawal/retry, quiz locking, cart reveal/persistence, optional-art decode, and immediate old-key isolation. The existing Egypt offline test needed its dynamically imported content URL updated from v21 to the new v24 cached graph; the succeeding full run includes it. Strict OpenSpec validation passes for the expedition and both presentation/offline prerequisites. See validation.md for observed scenarios and open physical-device limits.

### Rome cinematic pilot · TH-006

5 December 2026, Europe/Berlin. Run `npm run test:browser -- tests/browser/rome.spec.js --grep "Rome films" --workers=1` before runtime and media edits. The arrival film disclosure and earned debrief film are expected to be missing. Run `node --test --test-name-pattern="Rome films" tests/offline-shell.test.js` for the expected missing media files and payload check.

Red at 00:33 CET. The Node budget check returned `ENOENT` for the arrival asset. The Chromium cases reached Rome and failed waiting for the arrival disclosure (first while checking visibility and then while exercising the offline opening). Strict OpenSpec validation passed.

Upgrade rehearsal red on 5 December 2026 at 00:39 CET. Playwright CLI served the prior commit and candidate in sequence under `/ancient-secrets/` with HTTP `Cache-Control: no-store`. The v31 chronicle saved a Rome clue and accepted the update. A cold offline reload could not resume because the cached guidance module still imported `game-core.js?rev=v21`, which the shell did not cache. Reproduce in the repository with `npm run test:browser -- tests/browser/offline-app.spec.js --grep "cached chronicle resumes" --workers=1`, hardened to disable the regular HTTP cache. Expected red is the missing Continue Chronicle control after offline reload.

Green at 00:42 CET. The hardened cold-offline regression passed once the guidance client imported the same `v25` game-core URL as the shell. The prior-to-candidate no-store rehearsal also passed with the saved clue and attempt intact. `npm run test:browser -- --workers=2` passed all 76 scenarios, including eight accessibility-tagged cases. `npm run check`, all 78 unit tests, `git diff --check`, and strict validation of the expedition, responsive, and offline changes passed. See [validation](validation.md#rome-cinematic-pilot--th-006-5-december-2026) for the observed film behavior and physical-device limits.

### Florence opening film · TH-007

5 December 2026, Europe/Berlin. Before runtime edits, run `npm run test:browser -- tests/browser/game.spec.js --grep "Florence opening film" --workers=1`. Expected red: the first-time assistant has no film player, the saved-title replay does not exist, and opening offline provides no prologue transcript. The media budget check should likewise fail until the opening MP4 exists.

Red at 00:50 CET. The three Chromium scenarios reached the title or first-time orientation and failed on the missing summons, replay launcher, and offline film status. The Node budget test failed on the missing MP4 and strict OpenSpec validation passed.

Green at 01:02 CET. All 79 Chromium browser scenarios passed in the serial run, including the three Florence prologue checks. All 79 unit tests, `npm run check`, `git diff --check`, and strict validation of the expedition, responsive, and offline changes passed. WebKit passed playback and replay after closing the preview explicitly restored focus to its launcher. A separate WebKit smoke test confirmed the missing-MP4 fallback. See [validation](validation.md#florence-opening-film--th-007-5-december-2026) for the cold offline limitation and the save-safe rollback.

### Cinematic request bypass · TH-006 and TH-007

6 December 2026, 20:40 CET. Before editing the service worker, run `node --test --test-name-pattern='cinematic fetches' tests/offline-shell.test.js`. The current worker is expected to call `respondWith` for a film in the GitHub Pages scope. The passing condition is that films and captions bypass the worker at both root and project scopes, while a non-cinematic asset still uses the cache handler.

Red at 20:40 CET. The regression failed because `respondWith` received a pending promise for the Florence MP4 at the root scope.

Green at 20:42 CET. The regression passed at both scopes with the early return in place. `npm run check`, `npm test` (80), `npm run test:browser -- --workers=1` (79), `npm run test:a11y -- --workers=1` (9), strict OpenSpec validation of this change, and `git diff --check` passed.

### Fresh Florence player · TH-007

6 December 2026, 21:03 CET. Run `npm run test:browser -- tests/browser/game.spec.js --grep 'Florence opening film' --workers=1` before changing the player. Expect the current page to have a persistent video before any launch, begin the first-run game audio graph before closing the film, and reuse its player on reopening. The regression checks fresh construction, English caption cues, replay, and the already-covered offline fallback.

Red at 21:03 CET. Two Chromium cases failed on premature creation of the video element and its caption track. The existing offline fallback passed.

The focused run passed all six checks. The first full run exposed two MA-001 tests that expected the score to start during the film. Both checks now exercise Begin Exploring, and the direct-tap check also verifies there is no earlier audio resume.

Green at 21:07 CET. The final serial run passed all 79 browser tests and all nine standalone accessibility checks. The 80 unit tests, syntax checks, strict OpenSpec validation, and whitespace check passed. Desktop WebKit played the v36 HTTPS preview with both English captions available under the active worker.

### Florence replay and audio review follow-up · TH-007

6 December 2026, 21:22 CET. Run `npm run test:browser -- tests/browser/game.spec.js --grep 'Florence review' --workers=1` before editing the runtime. The current head should reset muted replay to full volume, show failure UI after the retired request fails, and initialize game audio on Escape.

Red at 21:28 CET. All three cases failed. Replay returned `muted: false`, `volume: 1`, and captions `disabled`. A retired player caused the current failure status to become visible. Escape created one audio context where zero were expected.

Green at 21:31 CET. The final focused run passed 15 scenarios, including all three regressions. The full run passed 82 browser tests and nine standalone accessibility checks. The 80 unit tests, syntax, strict OpenSpec, and whitespace checks passed. Desktop WebKit on the v37 preview preserved replay settings and started the score on Enter after Escape.
