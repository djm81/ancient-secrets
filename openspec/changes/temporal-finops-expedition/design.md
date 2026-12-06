# Design: The Codex Rationum

## 1. Narrative architecture

### Frame story

Solving the current game admits the player to the Maestro's workshop. Leonardo shows the **Codex Rationum**, a ledger-codex he assembled with Fra Luca Pacioli (their collaboration is historical: Pacioli's *Summa de Arithmetica* of 1494 codified double-entry bookkeeping; Leonardo illustrated Pacioli's *Divina Proportione*). Seven folios are missing. Each folio records how one civilization mastered a piece of what we now call FinOps. The **Occhio del Tempo** — a fictional workshop device combining Leonardo's real camera obscura and perspectograph studies — projects the player into each era.

Loop per era:

1. **Choose** an era through fixed-choice dialogue with Leonardo from the currently unlocked act.
2. **Investigate** the era scene, meet the era mentor, and collect two to four clue artifacts that establish a bounded plan.
3. **Hypothesize and test** — choose and execute a deterministic plan using the era's real instruments; the scene and mentor visibly react. The player may **withdraw** at any point.
4. **Return & debrief** — Leonardo reviews the attempt, asks three fixed multiple-choice questions, and explains every answer, naming the timeless discipline behind the era's practice.
5. **Reveal** — a passed trial returns a folio; Leonardo uncovers one hidden invention in the workshop; the Ledger of Mastery updates and may unlock the next act.

### Three-act pacing

- **Act I — Seeing the ledger:** Babylon, Egypt, and Athens are available after the base-game victory. Completing any two opens Act II; the third remains available.
- **Act II — Bearing the cost:** Rome, Champagne Fairs, and Florence are available after Act I. Completing any two opens the final act; the remaining folios stay available.
- **Act III — Choosing the future:** The Age to Come becomes available after Act II. The final Codex dialogue requires all seven folios and reflects the apprentice's authored values (insight, compassion, ambition) plus the evidence they recovered.

Completing all seven folios reconstructs the Codex and unlocks a closing dialogue in which Leonardo reads the Codex forward — the explicit bridge to the modern FinOps Framework, credited to finops.org.

### The seven eras

Each era maps real, documented financial operations onto FinOps Framework domains and capabilities (finops.org/framework: domains *Understand Usage & Cost*, *Quantify Business Value*, *Optimize Usage & Cost*, *Manage the FinOps Practice*; phases *Inform → Optimize → Operate*).

| # | Era & mentor | Historical instruments | Trial | FinOps capabilities taught | Invention revealed |
|---|---|---|---|---|---|
| 1 | **Babylon, ~1750 BCE** — temple scribe of Esagila | Cuneiform grain/silver ledgers; Code of Hammurabi interest caps (silver 20%, grain 33⅓%) | Reconcile a temple grain ledger: inspect sealed deliveries against a damp tablet, flag its anomalous line, establish the corrected total, then apply the public silver rule before sealing the entry | Data Ingestion, Allocation, Anomaly Management; Governance/Policy (law-bound rates) | Anemometer |
| 2 | **Egypt, ~1300 BCE** — overseer of granaries | Nilometer flood readings; harvest tax assessment; multi-year grain reserves | Read three nilometer seasons, forecast the harvest, budget grain across granaries and a lean-year reserve | Planning & Estimating, Forecasting, Budgeting | Aerial screw |
| 3 | **Athens, ~447 BCE** — trapezites (banker) at the Delian treasury | League tribute; liturgies (trierarchy = a citizen funds a trireme); silver owls; public accounting steles | Allocate a season's tribute across fleet, Parthenon works, and festivals to meet stated goals; assign liturgies fairly; compute cost-per-trireme | Showback/Chargeback, Unit Economics, KPIs & Benchmarking, "business value drives decisions" | Ornithopter |
| 4 | **Rome, c. 58 CE** — Aulus, fictional customs clerk | Published tariff and original cargo dockets; fictional five-year guarantee and annual direct-collection teaching case | Choose between a committed five-year farmed contract and year-by-year direct collection under uncertain yields; then audit a publicanus ledger for overcharges | Rate Optimization, commitment-based discounts, Anomaly Management, Governance Policy & Risk, Invoicing & Chargeback | Self-propelled cart |
| 5 | **Champagne Fairs, ~1250 CE** — a Templar treasurer | Letters of credit; fair-cycle settlement; multi-currency exchange; road risk | Route a payment from Bruges to Genoa across fair stops: pick the path minimizing total fees and loss risk given exchange spreads and escort costs | Architecting & Workload Placement (routing cost), Rate Optimization, Invoicing & Chargeback, risk management | Giant crossbow |
| 6 | **Florence, 1494 CE** — Fra Luca Pacioli himself | Double-entry method from the *Summa*; Medici branch books; venture amortization | Balance a branch ledger with paired debits/credits, amortize a galley venture across voyages, and expose the one fraudulent entry the balance conceals | Reporting & Analytics, full Inform loop, Amortization/Allocation, FinOps Education & Enablement (Pacioli literally wrote the book) | Mechanical knight |
| 7 | **The Age to Come** — Leonardo speculating | Leonardo's canal and water studies as metaphor: rented millraces vs owned wheels, water meters, sluice budgets | Operate a water-works ledger where capacity is rented by the hour: meter usage, right-size the sluices, choose lease commitments, set an overflow alert | Variable cost model, Usage Optimization, Rate Optimization, Budgeting alerts, Inform/Optimize/Operate named explicitly | Ideal city model |

Era order is free; trial difficulty is self-contained. Era 7 is recommended last and framed as speculation, not history.

### Withdraw ("escape") path

Withdrawing from a trial is always available, never punished with lost progress: the player keeps collected clues, Leonardo explains the specific rule or concept the attempt missed (authored per failure category, not generic), and the trial can be retried with a fresh seed. Mastery credit for a withdrawn trial is reduced, not zeroed — mirroring the maturity model's premise that practices grow crawl → walk → run.

## 2. FinOps fidelity

- Framework mapping uses the current finops.org structure: six principles, three phases, four domains and their capabilities, core personas, Crawl/Walk/Run maturity. Era mentors personify personas (scribe = Practitioner, customs clerk = Practitioner, trapezites = Finance, Pacioli = Education/Enablement, Leonardo = Leadership).
- Debrief questions are the explicit translation layer: each asks "what was the timeless discipline here?" with era-language and modern-language options, so the player builds the mapping themselves.
- The Ledger of Mastery aggregates per-domain scores (four domains) from trial outcomes and debrief answers, and derives an overall rank: **Garzone** (Crawl), **Discepolo** (Walk), **Maestro dei Conti** (Run).
- Attribution: README and the closing dialogue credit the FinOps Foundation framework; the game claims education, not certification.

## 3. Technical architecture

### Modules (browser-safe pure ES modules, mirroring `game-core.js` discipline)

- `js/expedition-core.js` — expedition state machine: era status (`locked`/`available`/`in-progress`/`withdrawn`/`complete`), trial evaluation, mastery scoring, rank derivation, invention reveal set. Pure functions, seed-injectable randomness (`random = Math.random` parameter pattern already used by `createRun`).
- `js/era-content.js` — frozen authored data: era definitions, scene node graphs, clue texts, trial parameter tables, debrief question banks, failure-category explanations, invention descriptions. No logic.
- `js/game-core.js` — this first planned additive save change introduces the ordered migration registry; `createSave` embeds an `expedition` block; `parseSave` runs valid v1 and v2 saves through every migration step (`expedition: createInitialExpedition()`). Later additive changes register their own ordered steps and preserve the expedition block.
- `maestros-secret.html` — hub scene, era scenes, trial and debrief UI as additional inline-SVG scenes and dialogue panels in the existing house style.

### State & data flow

```
player input (fixed choices only)
  → expedition-core transitions (pure, deterministic per seed)
    → render (SVG scene + dialogue panel + announced feedback)
    → createSave(state, run, expedition) → localStorage (existing browser-storage.js)
```

Trials are parameterized from `era-content.js` tables plus a per-attempt seed, so every trial outcome is reproducible in Node's test runner without a browser. Debrief scoring is a pure fold over (trial outcome, answer choices).

### Trust boundaries & guidance

- No new network surface. The existing guidance client may include an optional `era` identifier in `summarizeForGuidance` output; the Worker treats it as an enum, validates it against the known era list, and ignores unknown values. Authored fallback hints per era ship in `era-content.js` and are the required path.
- No player free text exists anywhere in the expedition; the privacy posture of the base game is unchanged.

### Persistence & rollback

- The expedition migration adds `expedition: { eras: {...}, mastery: {...}, inventions: [...], codexComplete: bool }`. Migration from valid v1 and v2 saves is total and lossless, reusing the existing v1→v2 dialogue/notes migration. Later migrations preserve this block; rolled-back code rejects an unrecognised later schema safely rather than partially restoring it.
- Corrupted expedition blocks degrade to a fresh expedition without touching base-game progress.

### Accessibility

Every new scene and dialogue follows the standards already specified in `experience-quality`: full keyboard operation, visible focus, reduced-motion variants of the Occhio del Tempo transition and invention reveals, high-contrast support, and `aria-live` announcements for trial feedback, mastery changes, and reveals.

## 4. Art direction and asset pipeline

### Visual identity

- Each era carries a distinct, historically grounded palette and three realistic painterly images: a **scene backdrop** (the era location), a **mentor portrait**, and a **trial tableau** (the instruments of the trial — tablets, nilometer, steles, ledgers, fair stalls, water-works). The hub keeps the existing inline-SVG house style; era imagery begins the moment the Occhio del Tempo transition ends, making the style shift itself a storytelling device ("stepping into a painting").
- All interaction inside eras uses the established dialogue-panel pattern from the base game: fixed multiple-choice options in an accessible panel rendered **over** the era imagery (scrim/gradient behind text), never text baked into images.

### Authoring pipeline (build-time, never runtime)

- Images are generated during authoring with an image-generation skill from authored art briefs (one brief per image recorded alongside `era-content.js`: composition, period-accurate details, palette, mood). Generated candidates are curated by hand; the chosen image is optimized (modern compressed format, e.g. WebP/AVIF with fallback) and committed under `assets/eras/<era>/` or `assets/era-packs/<era>/` for explicitly downloaded packs.
- Historical review is part of curation: no anachronistic instruments, scripts, or architecture in the selected images.

### Budgets and accessibility

- Payload budget: **≤ 200 KB per image, ≤ 3.0 MB total** across all era imagery (compressed, largest served variant). Recorded here so EE-006 validation is deterministic.
- Every image ships authored alt text describing its content and role. Dialogue panels meet contrast requirements over any imagery via scrim; high-contrast mode swaps to a solid panel background. Reduced motion disables any parallax or slow-pan treatment of backdrops. Images lazy-load per era; the base game's initial payload is unchanged.

## 5. Smallest-architecture justification

No framework, no router, no build step is added. The expedition reuses the existing scene/dialogue rendering approach, the existing save/storage modules, and the existing guidance boundary. The only structural additions are two pure modules and one schema version — the minimum that keeps seven eras of content data-driven and unit-testable.

## 6. Delivery staging (mirrors tasks.md)

- **Wave A — vertical slice:** ordered save migration + hub + engine + Babylon end-to-end (investigate, plan, consequence, withdraw, debrief, mastery, reveal). Proves every mechanic once.
- **Wave B — antiquity:** Egypt, Athens, Rome.
- **Wave C — toward the Codex:** Champagne, Florence, The Age to Come, closing dialogue.
- **Wave D — polish & proof:** Ledger of Mastery surface polish, invention gallery states, README/attribution, full validation matrix.

Each wave lands behind the previous one's evidence; the game ships playable after every wave because eras are independently reachable.

## 7. Wave B1 implementation slice

**The Measure of the River.** At a Theban granary around 1300 BCE, Merit must finish her assessment before the boats leave. The apprentice studies the historical flood record, a grain assessment rule, and the two granaries' obligations. The flood record, grain shares, and reserve exercise use fictional numbers and local rules. Leonardo links the exercise to Planning & Estimating, Forecasting, and Budgeting under Quantify Business Value.

The player matches this year's nilometer mark to the comparable harvest among three recorded seasons, calculates a fifth of the forecast for the granary assessment, then assigns that share to the quay, village, and lean-year reserve. A wrong choice gets stage-specific feedback and leaves the player at the current stage. A correct budget visibly fills the reserve. Leonardo asks three questions and reveals the aerial screw after debrief. Withdrawal carries the latest mistake or unfinished stage to Leonardo. Clues remain available on retry, and the next seed changes the forecast case after withdrawal.

Keep the shared era registry and attempt shape. Store Egypt's stage and seed in the same chronicle block as Babylon. A correct choice advances the stage immediately. Reconstruct the validated forecast and assessment from the seed on resume, which avoids storing duplicate values. A version 4 chronicle gains the fresh Egypt entry in version 5 while preserving Babylon. Version 5 writes to its own browser-storage key. A remaining older client can read, write, or remove only the legacy key. The updated client reads the legacy key only when the version 5 key is absent. Egypt's artwork has an explicit per-era offline download in the workshop. Completing that download makes all three illustrations available offline without putting them in the opening request or the application install precache. The pack uses a distinct asset path so an older active service worker with Babylon’s automatic art cache cannot store Egypt art before consent. Trial controls, clue text, and progression also work when art is unavailable.

Egypt is independently selectable alongside Babylon. This slice implements only Egypt's route and aerial screw alcove. Act II content and the remaining Wave B tasks retain their own backlog entries. Native Wave A and installed app evidence remains a release dependency.

## 8. Wave B2 implementation slice

**The Price of an Oar.** An envoy wants the harbor's accounts displayed before the fleet sails. Mneson, a fictional banker at Piraeus around 447 BCE, asks the apprentice to balance a season's tribute across fleet readiness, Parthenon works, and the festival. A citizen's separate trierarchy contribution closes the fleet's funding gap. The case uses fictional amounts and an authored rotation rule. Athens' public inscriptions record a portion of allied tribute. The trial's spending plan is a fictional document. [Athenian Tribute List, IG I³ 259](https://www.atticinscriptions.com/inscription/IGI3/259)

The three clues establish the tribute and fleet target, the temple and festival obligations, and the trierarchy candidates. The choices use whole silver minae. A valid allocation spends exactly the tribute and meets every obligation. The valid assignment covers the gap and follows the rotation rule. The unit cost is the sum of tribute spent on the fleet and the citizen's pledge divided by the number of ships readied. An unsupported allocation or assignment stays at the same stage and explains the issue. An incorrect unit-cost entry still allows the funded fleet to sail. The public account leaves that figure open for correction, and Leonardo names the missed calculation before asking his three fixed questions. The trial credit reflects the missed calculation. A finished folio reveals the ornithopter.

Use the existing expedition registry and persist only the seed, stage, and outcome. Treat an incorrect posted unit cost as an authored category on a passed Athens trial. The approved allocation, eligible sponsor, and actual unit cost derive from the preset. The next Athens retry after withdrawal keeps the clues and changes the case. Version 6 reads version 5 when its own key is absent and preserves Babylon and Egypt, including in-progress attempts. Athens is the third Act I choice. Any two completed Act I folios satisfy the threshold and announce readiness in the Codex. The Act II destinations open as they are authored.

### Athens art briefs

- **Piraeus harbor.** Look out from a timber portico at early light. Set shipsheds and oared vessels beyond a limestone quay. Use deep marine teal, warm stone, and shadows on the left behind the title.
- **Mneson.** Show the fictional banker in an umber mantle and a terracotta chiton. Frame him chest-up in a timber stall, with light on his face and no modern items.
- **Tribute table.** Show worn silver owls, a balance, a wax tablet, a stylus, and ship's rope against dark timber. Keep budget entries and all instructions in accessible HTML. Use the same sea-washed palette as the harbor.

The workshop and all three Act I levels share button padding, minimum height, and group spacing. The three era choices align in a row on wide screens and stack on phones. Clue buttons align along the bottom of their desktop cards. Trial actions and debrief choices share the width of their panels.

### Leonardo's quiz

Each question accepts one choice per round. After a miss, the feedback explains both the chosen option and the correct one. After the third question, the player sees the number correct out of three and can record that round or repeat it before leaving. A correct answer earns one point in the quiz result. A miss earns zero. The Ledger keeps the best recorded era credit. The trial outcome still decides whether the folio and invention are earned. Repeating the quiz neither replays the trial nor adds points to previously earned mastery.

## Wave B3: Rome, The Price of a Promise

The workshop opens on a compact Occhio timeline. An open act has a dedicated station page, an act-wide browser cache action, and a route back to the timeline. Act I contains Babylon, Egypt, and Athens. Act II contains Rome after two Act I folios.

Play a short synthesized travel cue on explicit entry into each act or station. Each cue has its own rhythm and timbre and briefly lowers the soundtrack. The cues use the existing Web Audio context and need no audio downloads. The Codex keeps its music control above the scrollable content and shares the existing soundtrack state with Florence. Each act and station offers a collapsed historical note about a surviving object or text, with source links and a distinction between the artifact and the authored case.

Each act and station has a recurring score that continues after its arrival cue. A station retains its score through investigation, trial, consequence, and debrief. A new destination fades out the prior score, including notes already queued, and the workshop and Florence keep the original lute music. The act scores are original themes for the fictional Codex. The station scores take their instrument palettes from [a Mesopotamian lute plaque](https://collections.louvre.fr/ark:/53355/cl010119268), [an Egyptian flute player](https://www.metmuseum.org/art/collection/search/545916) and [sistrum](https://www.metmuseum.org/art/collection/search/553814), [an Athenian lyre painting](https://www.metmuseum.org/art/collection/search/251413), and [a reproduction of the Pompeii cornu](https://www.metmuseum.org/art/collection/search/501667). Sources checked 4 December 2026.

Each destination uses a mastered recording of an original ensemble piece. Its musical references, selected Suno take, and loop edit are recorded in [the soundtrack credits](../../../assets/audio/codex/CREDITS.md). The six same-origin tracks belong to the offline shell and total about 2.5 MB. The existing destination score plays if a recording fails to load or decode. Arrival effects sit below the recorded arrangement so its instrumentation is audible immediately.

Florence and the Codex workshop, ledger, and invention alcoves share one recording. Its original lute-led phrases take inspiration from [Spinacino’s 1507 lute print](https://jbc.bj.uj.edu.pl/dlibra/publication/304486). Keep room-specific filtering and the existing quick lute fallback for audio activation. Fade that fallback out once the recording starts. The ensemble recording is available offline alongside the six act and station tracks.

Reuse ERAS, FINOPS_DOMAINS, and the seeded discriminated attempt state. Rome transitions strictly investigate → contract → audit → correction → evaluated. All three clues are required. Only offered choices can be submitted. Wrong choices remain at the same stage and persist a stage-specific failure explanation. No direct completion API bypasses evaluation.

Four authored cases rotate across 48 seeds. Compute guarantee net per year as committed gross less annual oversight cost; multiply by five. Direct annual net is each receipt estimate less annual collection cost; add all five. The posted rule chooses direct only if every annual net estimate meets the floor and its five-year sum exceeds the guarantee; otherwise choose guarantee. Direct estimates remain uncertain; the guarantee binds five years and sacrifices annual flexibility. Tariff rows display docket identity, cargo quantity, per-unit rate, and claimed amount. One row duplicates a cargo charge or uses an inflated rate; quantity × posted tariff proves its corrected charge and subtraction proves the refund.

Rome begins only after any two Act I inventions. Existing Act I eras remain playable. Save v6→v7 adds a fresh Rome record, never replacing earlier records; the v7 write key reads v6, v5, and legacy keys in order. Old clients cannot overwrite or remove v7 through their normal paths. A completed revisit withdrawal preserves the folio, reward, credit, clues, and changes the next case.

Art: assets/era-packs/rome/{portico,clerk,toll-table}.webp, authored accessible descriptions, opt-in cache pack, excluded from CORE_ASSETS. Missing art must not block any interaction. No new service, secret, personal data, or network requirement. Forward rollback hides Rome while retaining the v7 parser/key and publishes a new shell revision.

Historical boundary: [Tacitus, Annals 13.50–51](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/13b%2A.html), accessed 4 December 2026, describes complaints, published regulations, and recourse under Nero. [Polybius, Histories 6.17](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6%2A.html), accessed 4 December 2026, supplies Republican contracting context only, not a uniform Imperial model. All trial numbers and contract terms are invented.

## Rome cinematic pilot

A collapsed film disclosure appears before the Rome investigation clues. A second disclosure sits below the cart study in the existing earned alcove. Each shows a poster and a native inline player on opening. Playback requires an explicit player action and remains replayable using native controls. The films use captioned motion over paintings, with the current game soundtrack supplying audio. Each film also has an authored on-page transcript equivalent to its visual and written beats.

Defer the same-origin MP4 source until its disclosure opens and use no media preload. Pause the film when the disclosure or Codex closes. On failure, show the poster and transcript and let the next opening retry. The film files total at most 4 MB (4,000,000 bytes) and stay outside precached or user-cached packs. Bump the offline shell revision for the changed HTML. Roll forward with a new shell omitting the film disclosures to roll back the pilot while retaining the current chronicle parser and save key.

## Florence opening film

Play the short prologue in the existing first-time orientation when a new player deliberately begins. Keep Begin Exploring reachable before playback ends, retain the interaction guide, and use the existing saved orientation flag. A player using reduced motion gets a ready-to-play still instead of automatic playback. The title offers a replay that does not read or write chronicle progress. Continue Chronicle bypasses the opening.

The film mixes the current Florence theme with a distant bell and uses native volume controls. Silence the game’s background score while the opening is displayed and restore it on entry to the workshop. The captioned same-origin MP4 is at most 4 MB (4,000,000 bytes) and remains outside all application precaches. Use a cached Florence still and an equivalent on-page transcript if the film fails. Closing the film pauses it and restores focus to either the title launcher or the first workshop interaction. Roll back by publishing a new shell without the opening controls and preserve the save schema and existing orientation flag.

## Cinematic requests and the offline shell

Return from the service worker fetch handler before calling `respondWith` for any URL under `assets/cinematics/` relative to the registration scope. This leaves native media byte-range requests and the caption track on the browser's network path. The game still handles an unavailable film with its cached still and in-page transcript. Version the worker and lifecycle module together with the shell cache. If needed, remove the bypass in a later shell revision and retain the chronicle key.

## Create the Florence player when the film opens

Create a native inline video element on every opening and replay, after making the dialog visible. Leave game audio inactive on the launch gesture and defer the first-run score until Begin Exploring. Use the existing cached still as the player background and fallback. Attach the English captions once playback starts so the video can open with the same minimal settings that played on the affected iPhone. The Rome player and existing chronicle format stay unchanged.

Keep the viewer's mute, volume, and caption selection when replacing the Florence player within the page. Only the current player can activate the still and transcript fallback. Begin Exploring can start the score immediately. Escape requests the score for the next activating game input so WebKit does not leave audio waiting on a non-activating key.
