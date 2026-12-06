# Validation matrix: temporal-finops-expedition

Status: **Babylon, Egypt, and Athens browser evidence recorded.** Four era implementations, real-device offline confirmation, and the broader physical viewport matrix remain pending. See the Wave B1 and B2 matrices and `tasks.md`.

| Requirement | Evidence type | Evidence | Status |
|---|---|---|---|
| TH-001 hub gated on victory | unit (state gate) + browser/manual | `TDD_EVIDENCE.md` — “prove the completed conclusion survives every Codex exit” and “recoverable Codex exit”; Wave A browser notes below. | automated pass; broader device matrix pending |
| TH-002 fixed-choice era selection & statuses | unit (status machine) + browser/manual | `TDD_EVIDENCE.md` — A2–A5 state machine and FM-002 revisit coverage; Wave A Babylon browser route. | automated pass; remaining eras pending |
| TH-003 persistent invention reveals; gallery completion | unit (reveal set) + manual | — | pending |
| TH-004 hub experience quality | manual (keyboard, reduced motion, announcements) | — | pending |
| TH-005 three-act mystery and value-aware resolution | unit (act gate) + manual ending | — | pending |
| EE-001 seven authored offline eras | unit (content completeness) + manual offline run | — | pending |
| EE-002 deterministic, authentic, solvable trials | unit (seeded generation, solvability sweep) | `TDD_EVIDENCE.md` — A2–A5 and “validate Babylon attempt transitions and malformed saves”; Babylon is swept across 48 deterministic seeds. | automated pass; remaining eras pending |
| EE-003 withdraw semantics & failure categories | unit + browser/manual | `TDD_EVIDENCE.md` — “recoverable Codex exit and truthful Babylon withdrawal”; `tests/expedition-core.test.js` and `tests/browser/expedition.spec.js` cover retained clues and grain/rate-specific debriefs. | automated Babylon pass; remaining eras and device validation pending |
| EE-004 era hints via bounded guidance | unit (fallback, enum validation) + manual | — | pending |
| EE-005 era experience quality | browser + manual | `TDD_EVIDENCE.md` — readable feedback and semantic Babylon imagery; Wave A viewport notes below. | automated pass; real-device visual confirmation pending |
| EE-006 era visual identity, dialogue-over-imagery, payload budget | unit (budget check, alt-text completeness) + browser/manual (contrast, reduced motion) | `TDD_EVIDENCE.md` — A6–A10 art/payload evidence and semantic imagery regression; Wave A 393 KiB budget and viewport notes below. | automated pass; all-era and real-device pass pending |
| EE-007 investigate → hypothesize → test → consequence loop | unit (plan/consequence state) + browser/manual | `TDD_EVIDENCE.md` — “teach the reconciliation as an audit” and semantic imagery/single-source option coverage; Wave A audit route below. | automated pass; remaining eras pending |
| MD-001 debrief after every outcome | unit (routing) + browser/manual | `TDD_EVIDENCE.md` — A6–A10 Babylon loop and validated attempt transitions. | automated pass; remaining eras pending |
| MD-002 fixed MCQ with per-option feedback | unit (bank stability) + browser/manual | `TDD_EVIDENCE.md` — non-patterned Babylon debrief choices and recoverable withdrawal coverage. | automated pass; remaining eras pending |
| MD-003 closing Codex dialogue & attribution | manual | — | pending |
| MD-004 deterministic mastery scoring | unit | `TDD_EVIDENCE.md` — A2–A5 pure expedition state and deterministic debrief-order coverage. | automated pass; broader era attribution pending |
| FM-001 per-domain mastery attribution | unit | `TDD_EVIDENCE.md` — A2–A5 pure expedition state coverage. | automated pass; remaining eras pending |
| FM-002 rank derivation; retry never demotes | unit + browser | `TDD_EVIDENCE.md` — A2–A5 and “revisit a completed era” coverage. | automated pass; remaining eras pending |
| FM-003 honest local Ledger; no score egress | manual (UI + network inspection) | — | pending |
| EC-001 ordered schema migration; mid-expedition/mid-trial resume | unit + manual refresh scenarios | `TDD_EVIDENCE.md` — A2–A5 migration registry and valid v3-to-v4 attempt migration. | automated pass; real-device refresh pending |
| EC-002 lossless v1/v2 migration | unit | `TDD_EVIDENCE.md` — A2–A5 ordered migration registry. | automated pass |
| EC-003 expedition-block degradation | unit | `TDD_EVIDENCE.md` — A2–A5 and truncated current-attempt regression. | automated pass |

## Manual scenario notes

Recorded here with date, browser, viewport (desktop + narrow), and observed behavior when each wave's manual checks run.

### Wave A implementation checkpoint — 2026-08-01

- Automated: `npm run check`, `npm test` (43/43), and `git diff --check` passed. Babylon’s seeded reconciliation is swept over 48 seeds; v1/v2 migration and malformed-expedition recovery are covered.
- Browser: `npm run test:browser` passed 47/47. A migrated post-victory save entered the Codex, collected all three Babylon clues, selected the 90-gur reconciliation and 20-per-100 silver rate, and reached the visible storehouse consequence. `npm run test:a11y` passed 4/4, including the Codex hub.
- Asset budget: Babylon images total 393 KiB; individual assets are 108 KiB, 106 KiB, and 179 KiB. The initial game payload does not reference any era image; those assets are only requested when the Codex opens.
- Manual visual inspection: Playwright Chromium at 1280 × 800 and 390 × 844 showed an unclipped, readable Codex hero, clear Babylon call-to-action, single-column narrow cards, and no title-screen overlay after the existing fade completed. High-contrast and reduced-motion behavior have automated coverage; real device/offline confirmation remains required.
- Follow-up visual repair: 2026-08-01 — the Florence ending action row now uses a wrapping flex group with a 10 px gap, preventing the “Enter the Codex Rationum” and “Begin Another Chronicle” buttons from touching at narrow widths.
- Follow-up interaction repair: 2026-08-01 — **Return to the Study** now closes Leonardo’s terminal dialog while Escape retains the focused, safe terminal-dialogue flow. The selected ending remains unchanged until the player makes a choice.
- Follow-up historical art review: 2026-08-01 — the reconciliation tableau was visually re-reviewed after replacement. It now shows a hollow wedge-cut reed stylus and an open oil lamp; the modern-looking pen/pencil, candle, and shiny ink-like vessel are absent. The replacement is 179 KiB and remains under the per-image budget.
- Follow-up hub return repair: 2026-08-02 — Playwright resumed a completed chronicle, entered the Codex, and chose **Return to the story conclusion**. The completed-story modal returned with its Codex entry point; the terminal Maestro scene was not exposed as a dead end. The versioned offline shell check passed with `maestros-secret-shell-v6`.
- Follow-up terminal-dialogue repair: 2026-08-02 — Playwright opened Leonardo’s final dialogue and confirmed **Return to the Study** was absent, while Escape retained the focused dialogue and did not select an ending. The versioned offline shell check passed with `maestros-secret-shell-v7`.
- Follow-up completed-era replay: 2026-08-02 — a completed Babylon save opened the Codex with **Revisit Babylon** and re-entered the investigation. The saved best credit, mastery, and anemometer reveal were preserved; the versioned shell advances to `maestros-secret-shell-v9`.
- Follow-up Babylon clue acknowledgement: 2026-08-02 — each collected clue changes to **Recorded in ledger** and an accessible status announces `1 of 3`, `2 of 3`, then `3 of 3` clues recorded. The reconciliation remains unavailable until all three are recorded; the versioned shell advances to `maestros-secret-shell-v10`.
- Follow-up stale-module repair: 2026-08-02 — **Revisit Babylon** had been receiving an older cached `expedition-core.js`, which still rejected completed eras. Revisioned application modules now use exact cache matching and exact precache entries; focused Playwright replay entered the Babylon investigation under `maestros-secret-shell-v11`.
- Follow-up evidence-led Babylon audit: 2026-08-02 — the reconciliation now carries a readable evidence ledger beside each step. Players first challenge the unsupported 100-gur damp-tablet claim, then correct the grain total from sealed deliveries, then apply the stele’s 20-per-100 public rule before sealing the entry. The focused Playwright route exercises the incorrect tablet decision and its explanation before completing the route. The versioned shell advances to `maestros-secret-shell-v12`.
- Follow-up feedback contrast repair: 2026-08-02 — the pale clue/audit feedback panel had inherited pale shell text, leaving its content visually blank. It now specifies dark ink on the pale panel; source, focused Babylon, and registered-shell checks passed. The versioned shell advances to `maestros-secret-shell-v13`.
- Follow-up debrief option order: 2026-08-02 — Babylon’s authored answer options now rotate deterministically from the attempt seed and question index; correct answers are no longer always first, while the question text and option-specific teaching feedback remain unchanged. Unit, focused Babylon, and offline-shell checks passed. The versioned shell advances to `maestros-secret-shell-v14`.
- Review follow-up: 2026-08-02 — Escape from the Codex now restores the completed-story conclusion rather than leaving the player in the inert cellar. A withdrawn Babylon retry retains all recorded clues, and wrong grain/rate selections persist their specific failure category so Leonardo’s withdrawal debrief explains the actual audit mistake. The authored failure lookup rejects inherited object keys. Focused Playwright coverage passed 3/3; the service-worker release advances to v15 in the associated offline-shell change.
- Security review follow-up: 2026-08-02 — a forged Babylon `<option>` value previously became an HTML control in reconciliation feedback. The focused Playwright regression first reproduced the injected control, then passed after the handler derived its value from the authored select index. The repaired page ships through the v16 offline release cache.
- Review follow-up: 2026-08-02 — Babylon now persists and validates its audit stage and evaluated outcome; direct debrief completion, forged failure categories, and out-of-order transitions are rejected. Valid v3 attempts migrate to save version 4, while a truncated current attempt safely restores Florence with a fresh expedition. Every CSS-backed Babylon hero adds the corresponding authored scene description to the accessibility tree, and grain option ordering is single-sourced. Focused unit/browser coverage passed.
- Review follow-up: 2026-08-02 22:30 CEST — the terminal-dialogue regression now proves Tab and Shift+Tab cycle only among enabled finale choices and never escape the dialog before a finale is selected. The Wave A matrix records the existing Babylon evidence rather than leaving implemented requirements marked pending.
- Review follow-up: 2026-08-02 — the EE-003 matrix now links the authored Babylon withdrawal and failure-category regressions. The 2026-08-01 Wave A checkpoints remain `npm test` 43/43 and `npm run test:browser` 47/47; the current final gates passed `npm test` 52/52 and `npm run test:browser` 54/54.
- Still required before Wave A can be declared fully validated: real-device and installed-app offline confirmation, plus the broader responsive-device evidence that remains outstanding in its own change.

## Wave B1 Egypt matrix

Status as of 2026-12-02 Europe/Berlin. Egypt has implementation, automated regression coverage, cross-browser playthroughs, and desktop/mobile visual review. Physical and installed-app release checks remain open under Wave A and the offline foundation.

| Scenario | Verification | Result |
| --- | --- | --- |
| Victory unlocks Egypt beside Babylon; legacy chronicle retains prior completion and invention | Version 2 victory fixture through the Codex; version 4 migration in `tests/egypt-expedition.test.js`; existing full Florence and Babylon browser routes | Pass |
| Three clues, seeded forecast, one-fifth assessment, balanced allocation, visible reserve | Node sweeps 48 seeds against the recorded mark and the allocation constraints. Chromium and Firefox complete the three stages and check the reserve. | Pass |
| Wrong choice, stage-specific hints, withdrawal and changed retry, three debrief questions | Browser observes stage-specific feedback while focus stays on the submitted control. It resumes a pending withdrawal after refresh and checks that retry uses a different mark without losing clues. Node checks stage-specific reveals and mastery. | Pass |
| Refresh at a saved stage, local mastery, inspectable aerial screw, revisit | Chromium checks refresh at assessment and four points in Quantify Business Value after a perfect debrief. WebKit repeats the aerial screw inspection after reload. Node tests best-credit replay. Unrecorded debrief answers restart at question one after reload. | Pass |
| Optional art download, same-origin caching, offline refresh and completion | Chromium checks consent, then retrieves all three WebP responses while offline and completes the trial and debrief. Independent Firefox verification completes both with and without downloaded illustrations. Pack quota, failed fetch, and eviction have Node checks. | Pass |
| Narrow touch, keyboard, reduced motion, high contrast, and scene readability | Chromium screenshots inspected at 1280 × 720 and 390 × 844. Axe passes at 390 × 844 in default and high-contrast settings. WebKit emulated touch at 390 × 844 and 844 × 390 completes the casebook, shows the reserve, and retrieves the saved reveal. Independent Firefox also completes the narrow route. | Pass in tested browser contexts |
| Physical and installed-device release certification | Wave A real-device checks and the native responsive/offline matrices remain open. Emulation does not certify installation, physical iOS/Android, or VoiceOver announcements. | Open |

Final local gates on 2026-12-02. `npm run check`, `npm test` (57), `npm run test:browser -- --workers=1` (59), `npm run test:a11y -- --workers=1` (5), `git diff --check`, and strict OpenSpec validation for `temporal-finops-expedition`, `responsive-investigative-surface`, and `installable-offline-web-app`. An independent Playwright Firefox pass covered seven Egypt checks.

## PR #23 review and installed desktop evidence, 2026-12-02

| Check | Evidence | Result |
| --- | --- | --- |
| Independent local review | Fixed cross-version save clobbering, backward Tab escaping the expedition dialog, the selected-answer focus indicator, stale download guidance, and the optional-art cache assertion. Fixed Babylon audit resume and restored accepted answers from the seeded trial. | Pass |
| Codex Security Standard audit | Four source findings from the initial PR revision. Save import and the Ledger now use only the defined mastery and curiosity fields. The optional Worker checks the exact route, applies the limiter before reading, and caps accumulated request data at 4 KiB. Independent static review confirmed the original paths are closed. No live Worker or WAF configuration was used. | Remediations verified |
| Native Chrome installed app offline | Chrome 157.0.8103.80 on macOS 27.2.1. In a separate Chrome profile, installed the v19 game via Chrome's PWA API and observed standalone display mode with an active service worker. Saved at Egypt's assessment, closed the app, stopped the origin server, confirmed it was unreachable, and relaunched. Completed the reserve plan and debrief, then verified the aerial screw in the stored v5 chronicle. | Pass |
| Native Chrome recovery in the installed app | With the origin still stopped, exported and read the completed chronicle, rejected a malformed file, then imported the valid export and inspected the aerial screw. | Pass |
| Native Chrome installed update handoff | Started an installed v17 client and offered v19 from the same local origin. The v17 client remained controlled by v17 until **Restart with new version**. A v17 save write left the new key unchanged; after restart, the v19 standalone app resumed Egypt. | Pass |
| Physical and missing native browsers | Physical iOS and Android devices were unavailable. The SafariDriver session was blocked by Safari's disabled Allow Remote Automation setting; native desktop Edge was unavailable. No native mobile installation, rotation, screen-reader, or installed app results are claimed. | Open, blocks release |

The review fixes were rerun with 61 Node tests, 61 Chromium browser tests, five dedicated accessibility checks, `npm run check`, strict OpenSpec validation of the four affected or prerequisite changes, and `git diff --check`. The two hosted review requests did not produce replies before the local review was performed.

Rollback preserves the version 5 parser and versioned storage key. Hide the Egypt entry and publish a new shell revision so the installed app receives the rollback through the restart handoff.

## Appetize mobile-browser evidence, 2026-12-02

Tested PR #23 runtime commit `524d7470dea728a98d8f01dc99c6df96968bdc5d` over a temporary authenticated HTTPS preview. The preview served a Git archive of the PR's static game files. Its separate entry page supplied a synthetic version 2 post-Florence chronicle. Both flows used the browsers' touch controls and native select pickers.

| Appetize target | Observed behavior | Result |
| --- | --- | --- |
| iPhone 15 Pro simulator, iOS 26.0 Safari | Continued the chronicle through the Codex, read all three clues in portrait, and rotated during the forecast. A wrong forecast produced the specific flood-mark explanation. Returned to portrait, passed the forecast and assessment, and assigned 8 sacks to the quay, 12 to the village, and 15 to the reserve. Completed all three debrief questions, inspected the aerial screw, and reopened the chronicle with the reward still inspectable. | Pass |
| Pixel 8 emulator, Android 15.0 Chrome | Continued the chronicle through the Codex, read all three clues in portrait, and confirmed the forecast in landscape. Reopened the browser page and resumed at the assessment. Assigned 8 sacks to the quay, 12 to the village, and 5 to the reserve. Completed all three debrief questions, inspected the aerial screw, and reopened the chronicle with the reward still inspectable. | Pass |
| Illustration download | Both browsers confirmed that Egypt's illustration pack was saved after the explicit download from the workshop. | Pass |
| Mobile installed-app and physical-device matrix | This run covered online browser play, browser reopening, and the download confirmation. The follow-up below records the mobile installation and screen-reader attempts. | Open |

Checked screenshots of the portrait investigation, reserve consequence, and invention reveal. The shorter landscape viewport sometimes required scrolling to reach the next control. Both cloud sessions and the temporary preview were stopped after testing.

## Appetize installed-app and screen-reader follow-up, 2026-12-02

The game checks used the same `524d7470dea728a98d8f01dc99c6df96968bdc5d` runtime and synthetic chronicle. Both sessions were stopped with the account near its monthly time limit.

| Check | Observed behavior | Result |
| --- | --- | --- |
| Android installed-app offline relaunch | On Pixel 8, Android 15.0 and Chrome 144.0.7559.90, Chrome found the manifest, reported zero installability errors, and the page had an active service-worker controller. Chrome offered **Install** and showed **Installing Maestro's Secret…** after confirmation. The emulator showed no WebAPK package or verified standalone launcher entry. Cold relaunch with the network disabled and restoration of the Egypt save remain unverified. | Open |
| iOS installed-app offline relaunch | On iPhone 15 Pro, iOS 27.2 Safari, the page loaded. No home-screen web app was verified before the preview session ended. Cold relaunch with the network disabled and restoration of the Egypt save remain unverified. | Open |
| VoiceOver | In a fresh iOS 27.2 simulator session, a touch on the Settings switch opened the system **VoiceOver Gestures** prompt. The PR preview was unavailable in that session. Game navigation and announcements remain unverified. | Partial |
| TalkBack | TalkBack 15.0 was enabled and Android listed its service as enabled. With its **Display speech output** option selected, browser debugging controls triggered Egypt's clue counter (**2 of 3 clues recorded.**) and wrong-forecast feedback (**You chose a harvest from a different flood mark.**). Both updates were visible in the game. The captures showed no TalkBack speech overlay, and the device log did not confirm either utterance. Gesture navigation and announcements remain unverified. | Partial |

Wave A A11 and Wave B1 B1b remain open. The release still needs the required physical iOS and Android play checks, verified cold offline launch and saved-state recovery from an installed mobile app, and actual VoiceOver and TalkBack announcement evidence. The linked prerequisite matrices still track native desktop Safari and Edge coverage. Native desktop Chrome's installed offline, update, and recovery results remain recorded above.

## Wave B2 Athens and Codex layout

Verified 2 December 2026, Europe/Berlin. Browser and Playwright CLI used a synthetic version 5 post-Florence chronicle with a completed Babylon folio. The trial, debrief, and workshop controls ran in the actual game.

| Scenario | Observed result | Evidence |
| --- | --- | --- |
| Victory unlocks Athens and preserves older eras | The workshop offered all three Act I levels. Migrated Babylon retained its folio. The Node migration test retained Egypt at assessment and preserved the earlier mastery and invention. Removing the older key in a second Chromium tab left the version 6 Athens attempt available on reload. | Browser, Playwright CLI, and `tests/athens-expedition.test.js` |
| Seeded choices, guidance, and feedback | All 48 seeds offered one valid allocation, one fair and sufficient pledge, and one supported unit cost. Chromium rejected a bad allocation and a pledge from the prior trierarch. The allocation button retained focus after rejection. All three authored guidance tiers gave distinct stage-specific text. | Node and Playwright CLI |
| Withdrawal and replay | Chromium resumed the pending withdrawal debrief and then kept the three clues in a changed case. Interrogate reproduced a second-withdrawal bug after a prior completion. The corrected regression retains the clues, chooses a different case, and keeps earned credit, the ornithopter, and Act II progress. | Playwright CLI and the completed-revisit regression in `tests/athens-expedition.test.js` |
| Funded fleet and unit-cost consequence | The correct path posted a silver cost per readied trireme. On the other path, a wrong unit cost left the public line blank after reload. Leonardo explained the calculation, the unit test confirmed the lower trial credit, and both outcomes revealed the ornithopter after debrief. The workshop showed Act II readiness at two recovered folios. | Browser, Playwright CLI, and Node |
| Optional art and offline play | Chromium requested no Athens art before entry and cached none during play before explicit consent. Athens completed offline without the art pack. After consent, all three WebP files decoded offline. The revised portrait has no standing scale. The table shows a plain beam, cord-hung pans, a small bronze weight, and irregular coins. | Playwright CLI and [Athens art record](../../../assets/era-packs/athens/ART_MANIFEST.md) |
| Codex button alignment | Workshop, clue, trial, and debrief checks passed for Babylon, Egypt, and Athens at 1280 × 800, 844 × 390, 390 × 844, and 320 × 568. The Browser plugin also inspected all three trials. Chromium resumed Athens with focus on the active heading, reached the choice by keyboard, and reported zero axe violations in the Athens trial with default and high-contrast settings. Reduced-motion mode stayed enabled on the narrow offline run. | Browser and Playwright CLI |

Independent Interrogate reviewers exercised trial transitions, save continuity, offline play, and the player flow. Two reviewers independently reproduced the completed-revisit defect. The mechanics sweep also passed 1,152 debrief combinations and 2,400 exact save/resume checkpoints. The offline reviewer completed Athens without the pack in Chromium. The experience reviewer ran the five Athens Node tests and could not bind a local server for a separate browser run.

Final local gates passed with 66 unit tests, 61 repository browser tests, and five repository accessibility tests. Strict OpenSpec validation and `git diff --check` passed. The Browser and Playwright checks use desktop and emulated viewport sizes. Physical-device, installed mobile cold-launch, and screen-reader announcement checks remain open for public promotion.

To roll back Athens after release, hide its selection with a forward fix and keep the version 6 parser, chronicle key, and existing folio data. Use a new app-shell revision for the rollback.

### Leonardo’s quiz

On 2 December 2026, Playwright exercised each Act I withdrawal quiz in Chromium at 390 × 844. After the first choice, all options became disabled, focus moved to the written result, and Tab reached the next-question control. The incorrect result kept the dark red edge and showed both the selected option's reasoning and the correct answer with its reasoning. The correct result used a dark green edge and explained the correct choice. Each quiz scored two of three, then reordered the options for a fresh round that scored three of three. Local mastery did not change until the player recorded a result. Browser inspection confirmed the text and both colors in Athens. The independent handler probe ran all eight answer patterns for each era. An unrecorded round restarts if the page reloads. The trial outcome and recorded mastery remain saved.

## Pages promotion rehearsal, 2 December 2026

The candidate applies the Egypt and Athens commits from `dev` onto the current `main` release tree. Before the documentation changes, its tree matched `dev` at `4caef16`.

Chromium opened the project-relative `/ancient-secrets/` landing page and launched the version 17 shell from `main`. A synthetic version 4 chronicle with a completed Babylon folio migrated to version 6 under the candidate. A still-open version 17 tab wrote its legacy save without changing the new Athens save. **Restart with new version** activated shell version 21, resumed Athens at one recorded clue, and retained the clue through an offline reload.

The maintainer deferred physical Android play, installed-app, and TalkBack checks for this promotion on 2 December 2026 because an Android device was unavailable. The deferral applies to this promotion.

### Physical iPhone Safari launch

On 2 December 2026, remote Safari Web Inspector confirmed that a physical iPhone loaded the promotion candidate over HTTPS. The game document and web app manifest returned HTTP 200. The game selected phone portrait layout and offered **Continue Chronicle** for the synthetic test save.

The maintainer tested all three Athens clues by touch with VoiceOver and reported that VoiceOver read them well. Spoken trial and quiz feedback remain open. The maintainer confirmed offline gameplay from the Home Screen with the updated icon and audible sound in Florence after turning off iPhone Silent Mode, including while offline. The v22 touch-audio fix passed the browser regression. The exact network-disabled cold-launch and save-recovery steps remain open. [Offline validation](../installable-offline-web-app/validation.md)

## Wave B3 Rome — 4 December 2026 (Europe/Berlin)

| Scenario | Evidence | Status |
| --- | --- | --- |
| EE-008 deterministic, uniquely solvable contract and tariff audit; ordered transitions | Eight Rome Node scenarios exercise all 48 seeds, both contract answers, three disputed cargo rows, exact arithmetic, offered-choice checks, ordered transitions, malformed saves, and fresh-seed retries. | Pass |
| Withdrawal every stage; evidence-retaining retry and completed revisit | Node checks withdraw at investigate/contract/audit/correction and repeat completed revisits. Chromium rejects a contract choice, resumes the pending withdrawal debrief, retries with all clues and a changed case, then withdraws from a completed revisit while retaining folio/cart/mastery. | Pass |
| v4/v5/v6 continuity, v7 isolated writes, offline stage resume | Node preserves older supported progress and an active Athens attempt. Chromium starts each old key, verifies the immediate v7 copy, removes all old keys, and still resumes the Babylon folio. A separate narrow Rome route completes after offline reload with no art pack. Existing Continue already persists via applyWorldState → goScene; no speculative resume change was needed. | Pass |
| Any two Act I folios unlock Rome; later destinations remain future | Node tests all three pairs and rejects early entry. Chromium verifies one-folio lock, two-folio normal entry, retained Act I buttons, and the explicit later-destination text. | Pass |
| Desktop/narrow controls, wrong feedback, one-answer quiz, final cart | Chromium at 1280 × 720 and 390 × 844: wrong contract/row/correction keep the current stage and focused submit control; saved stage and seed survive reload; correct correction posts refund before debrief. One-answer lock, selected/correct explanations, quiz scoring, reward persistence and inspectable cart schematic pass. Zero axe violations in the narrow Rome trial with default and high-contrast settings; reduced motion enabled. Screenshots inspected. | Pass in tested contexts |
| Optional art pack: explicit consent and offline decode | No Rome art request before entry; no Rome art cached by ordinary entry. Explicit workshop action caches all three WebPs; each decodes offline. 376,330 bytes total, each below 200,000 bytes. Art absent/offline never blocks the casebook. Desktop investigation capture waits for both Aulus and portico decode. | Pass |
| Physical iOS/Android, installed mobile, actual screen-reader announcement | Existing release matrix. Browser emulation and axe do not certify these. No future-act or physical release task is marked complete. | Open |

Final gates: `npm run check`; `npm test` (76); `npx playwright test --workers=1` (67, including six @a11y tests); `git diff --check`; strict OpenSpec validation of temporal-finops-expedition, responsive-investigative-surface, and installable-offline-web-app. All pass. The first full run found one test-only stale `?rev=v21` import in Egypt's offline fixture; aligning it to the v24 graph restored that route. No baseline behavior failure remains in the full suite.

Four independent Interrogate reviewers exercised the Rome rules, save continuity, browser interaction, and offline installation at `e045b66`. No findings were verified. The rules probe derived solutions from the posted evidence and exercised all 48 seeds. Separate runs verified v4 through v6 save isolation, keyboard and accessibility checks at 320 and 390 CSS pixels, and all three Rome illustrations after explicit offline download. An interrupted illustration download left no partial pack. These browser runs used a synthetic two-folio save.

In a Chromium upgrade rehearsal under `/ancient-secrets/`, the v23 game saved the Hand Mirror before the origin switched to v24. The worker waited for **Restart with new version**. With the network disabled, v24 loaded its current HTML and restored the mirror, including after an older tab wrote to the v6 key. In a separate in-app Browser playthrough, the displayed docket recorded a claimed toll of 24 sesterces, a corrected charge of 12, and a refund of 12. Leonardo locked the answers after the first choice, and recording the debrief opened the cart alcove.

Playwright produces `rome-investigation-desktop.png`, `rome-cart-desktop.png`, `rome-contract-mobile.png`, and `rome-contract-mobile-contrast.png` under its Rome test-result folders. The inspected copies are retained in `/private/tmp/ancient-secrets-rome/evidence/` for the local handoff.

Limits and rollback: figures, rates, decision policy, and contract are fictional; Tacitus supplies the published-rule/complaint frame and Polybius earlier Republican context. The optional pack can fail for quota or network reasons; authored text remains usable. Physical and installed mobile evidence stays open. A forward rollback hides Rome but retains the v7 parser, key, and earned progress, then increments the shell revision.

### Codex timeline and act illustration caches, 4 December 2026

The v25 workshop has a neutral title and two timeline destinations. Chromium confirmed that one folio leaves Act II locked, two open it, and Act I stays available. At 1280 × 720, timeline and Act I station buttons share their respective top edges. At 390 × 844, keyboard entry focuses the Act II heading and Rome is the only listed station. Both act screens passed the axe check.

Chromium used one explicit cache action per act, found nine files in Act I and three in Act II, removed Babylon's lazy shell copies, then reloaded offline and decoded all 12 images. The separate offline gameplay route still completed with no Rome pack. No save schema changed. To roll back, revert the act layout and cache action in a new shell revision while keeping v7 progress and previously cached artwork readable.

In the in-app Browser, **Restart with new version** reopened the same preview chronicle with two folios. The existing save could travel to either act, and each cache action displayed its offline confirmation. The preview was left on the timeline. The standalone Chromium accessibility run passed all seven tests.

### Rome historical note spacing, 4 December 2026

The v26 shell places the standard 10 px expedition gap above Rome’s historical note disclosure. Chromium measured the gap on the consequence screen at 1280 px and 390 px, opened the note to expose its links, and continued to the debrief. The full browser suite, including offline shell and Rome resume, passed 68 tests. A rollback can remove the scoped margin and advance the shell revision again.

### Codex travel cues and music control, 4 December 2026

The v27 Chromium run exercised both act destinations and all four stations offline with the background soundtrack muted. Web Audio scheduled six distinct sets of effect tones. At 390 × 844, the 44 px control stayed above the scrollable Rome case and in the upper-right. Keyboard activation muted the soundtrack, navigation retained that state, and re-enabling it was reflected in the Florence control. Both the historic touch-audio regressions and the new checks passed in the full 70-test run. Physical-device listening remains outside these checks. A rollback can revert the audio cues and toolbar in a fresh shell revision and preserve v7 progress.

### Historical notes and travel sound clarity, 4 December 2026

The v28 shell includes sourced historical disclosures in Act I, Act II, Babylon, Egypt, Athens, and Rome. In-app Browser opened Act I, Babylon, and Act II in an isolated chronicle. Chromium opened all six notes offline at 390 × 844 and verified the source link markup. The Egypt keyboard regression confirmed the closed disclosure is in the focus order and its hidden links are skipped.

The browser exercised six travel destinations offline with music muted, and a separate entry with music enabled showed the soundtrack level dropping and returning to normal. Rendering the actual cues in Chromium Web Audio confirmed six distinct signals. Each had peaks above 0.10 of full scale after 600 ms and an overall peak below 0.90 of full scale. The 71 browser tests and 76 unit tests passed. Physical-device playback and listening remain open. Roll back by restoring the prior note and cue wiring in a fresh shell revision while retaining v7 progress.

### Continuing act and station scores, 4 December 2026

The v29 offline browser test observed six soundtrack changes in the act and station routes and verified that each previous score disconnected. It carried Babylon’s theme across the trial and withdrawal debrief, checked that Rome scheduled a later measure after its arrival cue, and verified that toggling music in Rome replayed the same opening phrase. WebKit rendered six measures for every destination, spanning 11–18 seconds, with a signal in each final measure. The 72 browser tests and 76 unit tests passed. Physical-device listening remains open. To roll back, restore the previous score routing and advance the shell revision while keeping v7 progress.

### Research-informed ensemble recordings, 4 December 2026

The v30 shell precached all six selected Suno recordings, totaling 2,495,053 bytes. The browser decoded and started the corresponding loop in each destination with the network disabled. Babylon retained its recording through the trial and debrief. Rome retained its loop beyond the arrival cue and restarted the same recording after muting and unmuting. WebKit started the 50.93-second Act II loop and 53.17-second Rome loop.

The mastered recordings span 48.88–55.25 seconds and measure around −21.44 LUFS after encoding. The source phrases, research, and edit command are in [the soundtrack credits](../../../assets/audio/codex/CREDITS.md). All 73 browser tests and 77 unit tests passed. Physical-device listening remains open. Roll back by restoring the prior procedural score routing in a fresh shell revision and retaining v7 progress.

### Florence and Leonardo’s workshop theme, 5 December 2026

The v31 shell adds **Lanterns of Florence**, a 54.95-second loop mastered from the maintainer’s preferred Suno take. Desktop Chromium played it from a new chronicle and retained it when traveling to the piazza. At 390 px with the network disabled, it stayed on while the player entered the Codex and opened the ledger, switched to Act I when traveling, and returned to Florence’s theme on the timeline. WebKit observed the same continuity into the workshop and decoded the sequence Florence, Act II, Florence at 54.95, 50.93, and 54.95 seconds. All 74 browser tests and 77 unit tests passed. Physical-device listening remains open. To roll back, restore the procedural Florence theme in a fresh shell revision and retain v7 progress.

### Rome cinematic pilot · TH-006, 5 December 2026

- Chromium exercised Rome through the unlocked Act II route. The collapsed arrival made no film requests. Enter opened the disclosure and the player stayed paused until playback was requested. Browser playback advanced, closing paused it, and reopening allowed replay. The visible player, captions, and transcript were inspected at 1280 × 720 and 390 × 844. Axe passed with the film and transcript open. The debrief film appeared only in the earned cart alcove after recording the debrief, and still played after resuming the chronicle.
- Offline in a fresh film context, both videos failed gracefully. The cached workshop still decoded, each transcript opened, and the normal Rome trial, debrief, and cart completion all worked. The two H.264 files decode at 1280 × 720 and 14.2 seconds each. Their total is 2,395,604 bytes. Neither belongs to the shell precache or illustration pack.
- At the same `/ancient-secrets/` origin, Playwright CLI served the prior shell (`8d75441`, v31) and then v32 with `Cache-Control: no-store`. Chrome kept the update waiting until **Restart with new version** was pressed. With the network off after activation, the same saved Rome clue and attempt reopened and the unavailable film showed its decoded still and transcript. The separate offline browser regression disables the regular HTTP cache and verified Florence resume and authored guidance using only the service worker cache.
- These are local browser observations. Physical iPhone Home Screen and VoiceOver playback remain unverified for the pilot. Rollback ships a new shell without the optional film controls and keeps the existing chronicle parser and save key.

### Florence opening film · TH-007, 5 December 2026

- The 24.68-second, 2,381,363-byte prologue is H.264 with AAC audio and an English sound-caption track. All four cuts were inspected, and the final sound mix decoded with a peak of −8.1 dBFS. The opening uses the game’s lute theme, a distant bell, and historically informed Florence art. [Artwork, historical sources, and sound credits](../../../assets/cinematics/florence/CREDITS.md)
- Chromium verified no film request on the title without an action, first-run playback, the visible **Begin Exploring** action at desktop and 390 × 844, and the transcript and keyboard focus handoff to the mirror. The background-music output stayed silent while the opening played and returned on entry to the workshop. Axe reported no violations in the opened orientation. A replay under reduced motion began paused, closed back to its launch button, and left the legacy chronicle unchanged. Continue skipped the film and entered the saved Piazza.
- On a controlled Chromium page, a first offline launch showed the decoded cached poster and opening transcript when the film failed. WebKit verified playing, skipping, reduced motion, replay focus, normal resume, and the same media fallback with an isolated failed MP4 request. Playwright’s headless WebKit returned an internal navigation error when attempting a cold offline reload. Physical iPhone Home Screen and VoiceOver playback still need device confirmation.
- Rollback uses a new shell revision with the prior orientation UI and without the prologue launch controls. The orientation preference and existing chronicle key continue to work under the previous UI.

### Cinematic request bypass · TH-006 and TH-007, 6 December 2026

- The v35 routing test verified that the three MP4s and Florence captions bypass the fetch handler at both the origin root and a project path. The Florence still and a similar URL outside the cinematic directory still use the cache handler.
- Chromium advanced playback in the Florence opening and replay, and in the Rome arrival and earned debrief. The Florence replay ran under an active worker and preserved the returning chronicle. The cold Florence offline check and both Rome offline checks exposed their stills and transcripts and left the workshop, trial, and earned cart usable.
- Inspected the Florence and Rome arrival players at desktop and 390 CSS pixels. Both showed the player and transcript controls. The 79 browser tests and the nine standalone accessibility checks passed.
- On the affected iPhone, the v35 game requested the MP4 directly and received valid `206` responses but still switched to the transcript. The standalone player and the temporary in-game diagnostic with a fresh video element both played on that phone. The audio-isolated diagnostic with the original element still failed. To roll back the fetch change, remove the exception in a fresh shell revision and preserve the save key.

### Fresh Florence player · TH-007, 6 December 2026

- Under the v36 worker on the HTTPS preview, desktop WebKit advanced the fresh Florence player and loaded both English cues from the existing caption file. Chromium verified that the workshop score starts on Begin Exploring, reduced-motion replay constructs a new paused player, chronicle data is preserved, and a cold offline launch shows the still and transcript.
- Inspected the playing Florence dialog at desktop and 390 CSS pixels. Its playback and workshop entry controls remained visible. The maintainer confirmed that the v36 game plays on the affected iPhone. Seeking, caption display, and offline fallback are separate device checks.
- A rollback can restore the prior opening player and soundtrack trigger in a new shell revision while retaining the save key and network bypass.

### Florence replay and audio review follow-up · TH-007, 6 December 2026

- The v37 replay regression verifies mute, volume, and English captions survive reopening, including an intermediate replay closed before playback. The fresh-player startup sequence remains in use.
- Chromium and WebKit kept the current film playing with the still and failure status hidden after a delayed request failed on the retired player. The offline checks independently confirmed that failure on the current player still exposes its still and transcript.
- On the v37 HTTPS preview, desktop WebKit played a muted, captioned replay. After initial activation expired, Escape entered the workshop with no audio context and showed Play music. Enter on the mirror created a running context and changed the control to Mute music.
- The desktop and 390 CSS pixel screenshots both showed playback controls, Begin Exploring, and the transcript disclosure. The maintainer confirmed the v37 preview works on the affected iPhone. If a rollback is needed, ship the prior player behavior as a new shell revision while retaining the save key and network bypass.

### Playable level documentation, 6 December 2026

- [PR #28](https://github.com/djm81/ancient-secrets/pull/28) updates the [player level guide](../../../README.md#the-codex-rationum), [maintainer checklist](../../../docs/MAINTAINER_GUIDE.md#check-the-playable-levels), [project status](../../../docs/VALUE_PROPOSITION.md#implementation-status), and [implementation order](../../IMPLEMENTATION_ORDER.md).
- Compared the playable routes, station names, and art pack sizes with `CODEX_ACTS` and `ERAS`. Verified that any two Act I folios unlock Rome and one folio leaves it locked.
- Checked 57 local links and anchors. All 80 unit tests and seven targeted browser tests passed. The browser run covered the Florence opening, Babylon and Egypt trials, Rome's unlock and film reward, and the act illustration controls.
