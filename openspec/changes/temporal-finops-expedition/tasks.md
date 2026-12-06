# Tasks: temporal-finops-expedition

Ordering follows the repository discipline: spec → tests → failing evidence → implementation → passing evidence → quality gates → docs. Each task targets roughly two hours; each wave leaves the site shippable. Depends on `responsive-investigative-surface` and `installable-offline-web-app`; see `openspec/IMPLEMENTATION_ORDER.md`.

## Wave A — vertical slice (schema, hub, engine, Babylon)

- [ ] A1. Confirm specs in this change are accepted; confirm responsive and offline foundation evidence is complete; record any scope adjustments back into proposal/design before coding.
- [x] A2. Write failing unit tests for the ordered migration registry: `createSave` embeds expedition, `parseSave` migrates valid v1 and v2 saves through every step, preserves later sibling fields, and degrades malformed expedition blocks (EC-002, EC-003). Record failing evidence. Initial Wave A test evidence is recorded in `TDD_EVIDENCE.md`; v1/v2 and malformed-block regression coverage is in `tests/game-core.test.js`.
- [x] A3. Implement the migration registry, expedition migration, and expedition-block validation in `game-core.js`; record passing evidence.
- [x] A4. Write failing unit tests for `expedition-core.js`: era status machine, withdraw semantics (EE-003), mastery deltas and rank derivation purity (MD-004, FM-001, FM-002), retry-never-demotes (FM-002).
- [x] A5. Implement `expedition-core.js`; record passing evidence.
- [x] A6. Author `era-content.js` structure and the complete Babylon investigation: scene graph, mentor, 2–4 clues, bounded reconciliation-plan controls, visible ledger/storehouse consequence, failure-category explanations, three debrief questions with per-option feedback, and hint tiers (EE-007).
- [x] A6b. Write the Babylon art briefs, generate and curate the three era images (backdrop, mentor portrait, trial tableau) via the image-generation skill, optimize into `assets/eras/babylon/` with alt text, and add the automated payload-budget check (EE-006). The initial mentor candidate was rejected for a modern-looking pencil/pen and regenerated with a reed stylus; see `assets/eras/babylon/ART_MANIFEST.md`.
- [x] A7. Write failing tests for the Babylon trial: deterministic generation and evaluation, solvability across the tested seed range (EE-002), failure-category selection (EE-003).
- [x] A8. Implement Babylon trial generation/evaluation; record passing evidence.
- [x] A9. Build the workshop hub scene in `maestros-secret.html`: post-victory Act I entry (TH-001, TH-002), first invention alcove and reveal (TH-003), mystery framing (TH-005), and keyboard/reduced-motion/announcement behavior (TH-004).
- [x] A10. Build the era scene/trial/debrief UI shell through the responsive Casebook and offline asset shell; wire Babylon end-to-end including consequence, withdraw, and debrief (MD-001, MD-002, EE-005..007).
- [x] A10 follow-up. Return from the workshop hub to the completed-story conclusion, rather than exposing the terminal Maestro scene with no onward navigation (TH-001); browser regression evidence recorded in `TDD_EVIDENCE.md`.
- [x] A10 follow-up. Allow a completed Babylon expedition to be revisited without reducing its recorded mastery or invention reveal (FM-002); regression evidence recorded in `TDD_EVIDENCE.md`.
- [x] A10 follow-up. Replace Babylon's opaque dropdown reconciliation with a staged evidence-led audit: flag the doubtful tablet, reconcile sealed deliveries, apply the public silver rule, and provide authored feedback for incorrect intermediate choices (EE-007); evidence recorded in `TDD_EVIDENCE.md`.
- [x] A10 review follow-up. Ensure Escape restores a usable conclusion route; preserve withdrawn evidence on retry; retain the actual failed audit category for debrief; and render only authored failure text. Focused unit/browser evidence is recorded in `TDD_EVIDENCE.md` (TH-001, EE-003, EE-007, MD-001, MD-002).
- [x] A10a review follow-up. Persist and validate Babylon audit stages and evaluated outcomes; reject malformed current-schema attempts and direct debrief completion; expose every CSS-based Babylon image through an equivalent accessible description; keep option ordering single-sourced. Evidence is recorded in `TDD_EVIDENCE.md` (EC-003, EE-002, EE-005, EE-006).
- [ ] A11. Run gates plus manual scenarios for TH-001..005, EE-003, EE-005..007, MD-001..002 across the declared viewport matrix, offline launch, and real iOS/Android devices; record in validation.md.

## Wave B — antiquity eras

- [x] B1. Author and integrate Egypt’s nilometer forecasting and granary budgeting trial, stage hints, debrief, mastery, and aerial screw. Record failing and passing evidence for the trial, save migration, and browser route.
- [x] B1a. Produce and review Egypt’s three illustrations, verify explicit offline download, and record desktop, mobile, and cross-browser evidence.
- [ ] B1b. Clear outstanding Wave A physical-device and installed-app release gates before promoting Egypt to the public site.
- [x] B2. Integrate Athens tribute allocation, trierarchy, cost per readied trireme, debrief, ornithopter, and version 6 save migration. Record the trial, replay, and migration evidence.
- [x] B2a. Produce and review the Athens illustration pack. Verify the opt-in download and offline decode. Record shared Codex button alignment evidence.
- [x] B3. Author Rome content (farmed-contract commitment choice, publicani audit) + tests → implement → evidence.
- [x] B3a. Extend proposal/design/scenarios for the bounded Rome slice and v7 continuity.
- [x] B3b. Record red tests before engine changes, implement seeded contract/audit, withdrawal/retry, mastery, cart, and v7 migration.
- [x] B3c. Verify normal browser entry, wrong decisions/audit, desktop/narrow/offline resume, one-answer debrief and final cart; run required gates and record evidence.
- [x] B3d. Integrate and verify optional Rome art pack; keep art outside core shell and retain physical-device gates as open.
- [ ] B4. Write art briefs and generate/curate/optimize the image sets for Egypt, Athens, and Rome with alt text; keep the payload-budget check green (EE-006).
- [ ] B5. Verify Act I → Act II unlocks and domain tagging for eras 1–4 match the design mapping table (TH-002, FM-001); update Ledger data; run gates and record manual era walkthrough evidence.

## Wave C — toward the Codex

- [ ] C1. Author Champagne Fairs content (letter-of-credit routing trial) + tests → implement → evidence.
- [ ] C2. Author Florence content (double-entry balancing, amortization, fraud entry; Pacioli as mentor) + tests → implement → evidence.
- [ ] C3. Author The Age to Come content (water-works variable-cost trial; explicit Inform/Optimize/Operate framing) + tests → implement → evidence.
- [ ] C4. Author and wire the value-aware closing Codex dialogue with framework attribution (MD-003, TH-005); manual scenario evidence.
- [ ] C5. Write art briefs and generate/curate/optimize the image sets for Champagne, Florence, and The Age to Come with alt text; keep the payload-budget check green (EE-006).
- [ ] C6. Extend authored hint tiers for all eras through the existing guidance interface; if the Worker gains the optional era enum, add request-validation tests for unknown values (EE-004).

## Wave D — polish and proof

- [ ] D1. Build the Ledger of Mastery surface: per-domain progress, rank with Crawl/Walk/Run correspondence, per-era statuses, locality statement (FM-003); manual + persistence evidence.
- [ ] D2. Complete the invention gallery states, the all-seven completion state, and reduced-motion variants of reveals (TH-003, TH-004).
- [ ] D3. Verify no expedition data leaves the browser by inspecting guidance traffic during play (FM-003); record evidence.
- [ ] D3b. Final EE-006 pass: payload budget across all seven eras, alt-text completeness, dialogue contrast over imagery in default and high-contrast modes, reduced-motion backdrop behavior, unchanged base-game initial payload; record evidence.
- [x] D4a. Document the playable Florence and Codex routes, station trials and rewards, Rome's two-folio unlock, and the planned destinations. Update the maintainer release checklist, project status, and implementation order. [Validation](validation.md#playable-level-documentation-6-december-2026)
- [ ] D4b. Complete the documentation for all seven eras. Retain the FinOps Foundation attribution, explain the educational scope, and reconcile `openspec/project.md` with the scene scope in the proposal.
- [ ] D5. Full validation matrix pass: every requirement in the five specs mapped to automated or recorded manual evidence in validation.md; run all gates.

## Rome cinematic pilot

- [x] Scope, test, and integrate the optional arrival film and earned cart debrief film. Verify keyboard and narrow playback, transcripts, offline failure, save continuity, and the media payload budget.

## Florence opening film

- [x] Author the prologue and verify the first-run handoff, replay, reduced motion, offline fallback, and fresh and resumed chronicle behavior.

## Cinematic delivery on Safari

- [x] Bypass the service worker for films and captions, bump the shell, and verify playback and offline fallback for Florence and Rome.
- [x] Create a fresh Florence player per opening, defer game audio and caption attachment, and verify captions, replay, and offline fallback.
- [x] Confirm that the integrated v36 player plays on the affected iPhone.
- [x] Preserve Florence replay preferences, isolate fallback to the current player, and defer Escape's audio handoff to the next activating gesture. Verify the three regressions and ship a new shell revision.
- [x] Confirm that the v37 preview works on the affected iPhone.
- [ ] Record separate iPhone checks for seeking, caption display, and offline fallback.
