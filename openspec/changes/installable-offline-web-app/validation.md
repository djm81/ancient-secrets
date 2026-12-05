# Validation matrix: installable-offline-web-app

Status: **in progress** — automated requirements and native desktop Chrome/Safari smoke evidence are recorded. Physical installation/offline/update/resume coverage on iOS Safari, Android Chrome/Samsung Internet, desktop Edge, and Firefox remains required before release certification.

| Requirement | Evidence type | Evidence | Status |
|---|---|---|---|
| PWA-001 installable identity and direct game launch | manifest test + manual install | `node --test tests/installable-offline-web-app.test.js` passed 1/1 on 2026-07-29: stable project-relative manifest identity, game `start_url`, standalone display, local 192/512 maskable icons, Apple metadata, and no Google-hosted font CSS. | automated pass; manual install pending |
| PWA-002 progressive install guidance | browser test + platform manual | `offline-app.spec.js` verifies no install action without a prompt; native Chrome exposed the in-game **INSTALL** control and browser install affordance; native Safari showed **File → Add to Dock** guidance in Field Notes. | automated pass; broader platform manual pending |
| OGS-001 offline core launch and authored guidance | browser offline test + manual device | `offline-app.spec.js` passed: active controller/cache inventory, online launch and save, service-worker-ready reload, offline reload/resume, authored guidance, and no console/page errors. | automated pass; installed-device manual pending |
| OGS-002 cache boundary excludes remote/AI content | service-worker unit + network inspection | `offline-shell.test.js` passed: explicit core list, GET-only path, same-origin restriction, Worker/model exclusion, network-first navigation, and active-cache offline fallback. Native Chrome’s `maestros-secret-shell-v1` inventory is a historical desktop checkpoint. | automated pass; network-inspection manual pending |
| OGS-003 update handoff protects active chronicles | service-worker simulation + lifecycle test + browser lifecycle test | `offline-shell.test.js` executes the worker lifecycle and proves that accepting an update deletes no old cache, claims no other clients, and posts `UPDATE_READY` only to the requester. `pwa-lifecycle.test.js` proves the requester reloads only after that message. Full browser suite passed 45/45. | automated pass; device update manual pending |
| OGS-004 validated local save recovery | unit + manual export/import | `save-recovery.test.js` passed 2/2 for valid, corrupt, and future-version saves. Native Safari exposed user-initiated **Export chronicle** and **Import chronicle** controls. | automated pass; physical file-flow manual pending |
| OGS-005 optional offline era packs are consented and failure-safe | unit + manual storage test | `era-packs.test.js` passed for consent, estimate, insufficient storage, and failure. Chromium checks cover explicit Egypt and Athens downloads, offline decode of their illustrations, and offline play without the packs. See the [expedition evidence](../temporal-finops-expedition/validation.md). | browser pass; remaining physical-device checks open |

## Fresh old HTTP-cache entry during installation — 2026-12-02

- OGS-001/OGS-003: `node --test --test-name-pattern='install bypasses|install rejects' tests/offline-shell.test.js` failed before implementation (1 passed, 1 failed: actual cache mode `default`, expected `reload`) and passed after implementation (2/2). The runtime check covers root/index/game under the project subpath, other assets retaining default cache mode, one core precache batch, and install rejection on a failed batch.
- The repair installs v23 entry HTML using `Request` objects with `cache: 'reload'`. Shell cache, lifecycle import, and worker registration all use v23. Save formats, routing, activation, and cache retention are unchanged.
- Gates passed: `npm run check`, `npm test` (68/68), `git diff --check`, and strict OpenSpec validation. Full Chromium browser suite passed 62/62 and accessibility passed 5/5 at 23:27 CET using the repository tests with a temporary port-4189 config; exact commands are in `TDD_EVIDENCE.md`.
- Independent Chromium warmed-cache replay passed: prior v17 HTML was warmed with `Cache-Control: max-age=600`, then the same origin switched to the candidate. A cache-busted navigation installed v23 while v17 remained controller. The v23 cache contained current game HTML, explicit restart activated v23, and the offline page imported v23 and restored a saved Hand Mirror. The same fixture reproduced the original v22 failure. Public Pages separately served HTTP 200 v17 with `Cache-Control: max-age=600` after baseline restoration. This evidence exercises a cacheable prior release, not merely a fresh-profile/no-store launch.

## Cache-coherence regression — 2026-08-02

- Historical v8/v9 checkpoints established revisioned assets and replay behavior. The v15 review checkpoint matched static modules/art by their exact revisioned URLs, while a failed navigation opened only `maestros-secret-shell-v15` and used `ignoreSearch` only within that active cache. This prevents both mixed-release static assets and an older retained cache winning the offline shell fallback.
- The new deterministic worker-runtime check passed in the 2026-08-02 20:05 CEST regression suite (10/10 combined unit/offline tests); focused Babylon browser review regressions passed 3/3. Final browser regression passed 52/52 and accessibility regression 4/4 at 20:08 CEST. Browser/device installation certification remains pending.
- Security follow-up at 21:13 CEST: the Babylon DOM-XSS repair advances the worker and lifecycle registration to `maestros-secret-shell-v16`. `node --test tests/offline-shell.test.js` passed 5/5, proving the active v16 cache and matching lifecycle registration; installed-device update confirmation remains pending.
- Review follow-up at 21:50 CEST: Babylon era art is no longer part of install-time core precache. Its first online request is written only to `maestros-secret-shell-v17`, so a visited era remains offline-ready without downloading 393 KiB of era art for players who never enter the Codex. The worker-runtime regression passed; installed-device update confirmation remains pending.
- Review follow-up at 22:28 CEST: lazy era-art caching now matches only the scope-relative `assets/eras/` prefix. A same-origin near-match remains on the ordinary static path and cannot open or write the active era-art cache; the focused worker/config suite passed 9/9.

## Native desktop manual smoke evidence — 2026-07-29

- **Safari:** fresh local tab loaded the game, completed start → onboarding → desktop-landscape Casebook, and exposed the Field Notes recovery controls plus truthful **File → Add to Dock** guidance. Safari's native Add-to-Dock sheet then created and launched the standalone local app. Its fresh title screen is expected: browser and Dock-app storage are not represented as shared.
- **Chrome:** fresh local tab loaded the manifest-backed game and exposed both Chrome’s browser install affordance and the in-game **INSTALL** action. Start → onboarding → desktop-landscape Casebook completed, and a reload presented **Continue Chronicle**.
- **Chrome installed app:** Chrome's native install dialog created the standalone **The Maestro's Secret.app**. After taking the Hand Mirror, closing the app, and relaunching it, **Continue Chronicle** restored the saved objective and selected Hand Mirror. This is local installed-app/resume evidence; it does not substitute for the outstanding offline-network and cross-device matrix.
- **Chrome developer tools:** Console had no errors. It displayed Chrome's expected informational diagnostic that the native banner was deferred by `beforeinstallprompt.preventDefault()` pending the player selecting **INSTALL**. An in-console Cache Storage inspection returned `controller: true`, active worker state `activated`, `maestros-secret-shell-v1`, and 26 entries.
- These are local-server smoke checks, not installed-app or network-disabled physical-device certification. The Playwright offline contract supplies automated coverage for the latter flow.

Required commands: `npm run check`, `npm test`, `npm run test:browser`, `npm run test:a11y`, `git diff --check`, and `openspec validate installable-offline-web-app --strict`.

## Native Chrome installed update, recovery, and offline completion, 2026-12-02

Chrome 157.0.8103.80 on macOS 27.2.1 installed the PR #23 candidate in a separate profile. Standalone display and the active v19 controller were observed after relaunch with the local origin stopped. The saved Egypt assessment resumed, the debrief completed, and the persistent aerial screw was visible. Export produced a valid JSON backup, a malformed import left the saved progress readable, and reimport restored the reveal. A separate installed v17-to-v19 run observed the required explicit restart and preserved the v5 Egypt chronicle while the v17 client wrote to its legacy key. The art-pack check confirmed that no Egypt artwork was cached before consent and that the downloaded art worked offline.

This closes the native Chrome desktop offline, update, and recovery cases for the candidate. Physical iOS and Android, Safari's native installed mode on this revision, and the remaining native platform matrix stay open.

## iPhone Home Screen and touch audio, 2026-12-02

- The maintainer reported that the Home Screen link and icon worked and the game was playable with the network disabled. No music was heard on the v21 preview. Exact cold-launch and saved-state recovery steps still need confirmation.
- The v22 Playwright regression cached the game, disabled network access, and resumed an existing chronicle on a touch-enabled page. A Web Audio probe held a premature resume request open until a completed touch could initiate playback. The v21 code stalled on **Starting music**. The v22 code reached **Mute music** after the context was running.
- Playwright WebKit 26.5 also resumed from the worker cache and the native audio clock advanced after the local origin was stopped. WebKit's Playwright offline-emulation mode returned an internal error on reload, so this check used a real origin shutdown.
- The iPhone fetched v22. The maintainer reported that the music button toggled in Florence and that turning off iPhone Silent Mode restored audible sound. They also confirmed sound worked offline with Silent Mode off.
- Physical cold-launch and save-recovery details remain open. For that check, keep Silent Mode off, close the Home Screen app in the app switcher, disable the network, reopen from the icon, and verify saved progress after **Continue Chronicle**.

## Browser cache actions by act, 2026-12-04

Chromium verified the revision 25 worker loaded the game offline and served all 12 explicitly cached images across both acts. The check deleted Babylon images from the active shell before the offline reload, proving that the Act I pack serves them on its own. The full browser suite also verified that a Rome chronicle with no art pack can resume and complete offline. [Expedition validation](../temporal-finops-expedition/validation.md)
