# The Maestro's Secret

A compact Renaissance point-and-click adventure set in Florence in 1503. You play Leonardo da Vinci's apprentice, following a trail of mirror writing, mechanisms, locked boxes, and hidden curiosities to find the missing Maestro. It is also a small, inspectable case study in static-first web-game and responsible AI product engineering.

[Play the game on GitHub Pages](https://djm81.github.io/ancient-secrets/)

> **Why this project is different — and where it honestly isn't yet:** read the [value proposition](docs/VALUE_PROPOSITION.md). Short version: the game is competent genre work; the differentiators are the provably bounded AI architecture, the requirement-to-evidence chain, and the FinOps teaching niche — with shipped and proposed claims labeled separately.

## Highlights

- One self-contained HTML game: illustrated SVG scenes, responsive layout, inventory, dialogue, sound effects, and generative lute music. The optional Casebook starts closed and opens from **SHOW CASEBOOK** when wanted; it presents up to three relevant scene actions plus an accessible **All observations** fallback, and switches between a portrait tray, landscape rail, desktop rail, and desktop/tablet portrait dock without resetting a chronicle. The first music notes are scheduled inside a direct player action; the music control explicitly reports starting, playing, or muted and retries safely after a temporary suspension.
- Replayable mysteries: every new chronicle randomizes the strongbox code, its Roman-numeral clue location, the Piazza gear route, and the Duomo bell sequence.
- A nested Il Duomo adventure: solve the vestibule's star-and-bell lock to reach the Whispering Gallery and its alternate clue path.
- Five optional curiosities reward close observation without blocking completion.
- Illustrated conversations with Brother Matteo, the baker, and Leonardo let players earn distinct, successful finale paths without turning the puzzle trail into a dead end.
- A reusable Field Notes folio records useful observations from every marked clue object; visible arrows always name a reachable scene.
- Versioned browser save/resume, user-initiated chronicle export/import recovery, keyboard-operable hotspots, high contrast, reduced-motion support, and announced interaction feedback.
- Installable offline-first shell: after one successful online launch, the core game, local artwork, icons, fonts, and authored guidance are available from a versioned cache. Installation is optional and browser-specific.
- A bounded Maestro’s Guidance interface: fixed hint tiers with an authored fallback; optional AI wording never changes game state or blocks progression.

## Engineering choices

- **Static-first:** GitHub Pages hosts the complete game. Browser storage holds only the current chronicle; no account or analytics is required.
- **Deliberate offline boundary:** the service worker precaches only approved same-origin `GET` shell assets. It excludes POST, Worker, AI, model, and remote-origin traffic; updates wait for the player to select **Restart with new version**.
- **Bounded guidance:** the player chooses Nudge, Stronger Hint, or Reveal Next Step. The game sends no free text, identity, or save history. The Worker independently validates the whitelisted game summary and may only word the already-calculated next action.
- **Safe fallback:** if no Worker URL is configured—or the Worker, model provider, CORS policy, or rate limit fails—the game displays an authored hint and remains fully playable.
- **Evidence-led changes:** OpenSpec changes under [`openspec/changes/`](openspec/changes/) map requirements to tests and manual QA evidence. All accepted requirements are additionally captured as a [SpecFact requirements bundle](.specfact/projects/ancient-secrets/) (`specfact requirements validate --bundle .specfact/projects/ancient-secrets`) so evidence coverage is machine-checkable.

### Pull-request review

CodeRabbit’s repository-owned policy lives in [`.coderabbit.yaml`](.coderabbit.yaml). Once the CodeRabbit GitHub App is installed, it automatically and incrementally reviews non-draft pull requests targeting `dev` or `main`; the policy does not pause incremental reviews after a fixed number of commits. Its guidance is tailored to this static game: player-state determinism, offline cache/update safety, accessibility, privacy, optional bounded guidance, and OpenSpec evidence. It supplements the required local checks; it does not replace them.

Run the [local CodeRabbit configuration check](#validate-the-coderabbit-configuration) before proposing a policy change.

Draft pull requests are intentionally excluded from automatic review. Mark a PR ready for review (or explicitly request CodeRabbit) after its evidence and description are ready.

## The Codex Rationum

Implementation follows the [implementation order](openspec/IMPLEMENTATION_ORDER.md): responsive play surface, installable offline shell, Babylon vertical slice, then further story and optional AI work. The offline shell has automated and native desktop smoke evidence; broader installed-device certification remains tracked in its OpenSpec validation matrix.

After the Florence ending, choose **Enter the Codex Rationum** to visit Leonardo’s workshop. Set the Occhio for Babylon, Egypt, or Athens in any order. Recover any two Act I folios to satisfy the Codex threshold for Act II. The Act II destinations open as they are authored. The full seven-era expedition remains planned and specified in [`openspec/changes/temporal-finops-expedition/`](openspec/changes/temporal-finops-expedition/). Leonardo introduces the Codex as a ledger assembled with Fra Luca Pacioli; the seven missing folios each connect an older financial practice to a modern discipline.

The seven eras form a paced three-act mystery: players choose within an act, inventions and Codex evidence unlock the next act, and the final folio resolves what the apprentice will build with that knowledge. Each era is a self-contained investigation grounded in documented instruments of its time:

| Era | Trial | Timeless discipline |
|---|---|---|
| Babylon, ~1750 BCE | **Implemented:** reconcile a temple grain ledger; price loans within Hammurabi's interest cap | Cost visibility, allocation, anomaly detection |
| Egypt, ~1300 BCE | **Implemented:** match flood marks to a harvest, assess the granary share, and fund two granaries and a lean-year reserve | Planning, forecasting, budgeting |
| Athens, ~447 BCE | **Implemented:** allocate tribute, assign a trierarchy, and report cost per readied trireme | Showback, chargeback, unit economics, benchmarking |
| Rome, ~70 CE | Choose farmed tax contracts vs. direct collection; audit the publicani | Commitment discounts, rate optimization, governance |
| Champagne Fairs, ~1250 | Route a Templar letter of credit from Bruges to Genoa at least cost and risk | Placement, settlement, rate optimization |
| Florence, 1494 | Balance Medici books with Pacioli; expose the fraud the totals conceal | Reporting, the full Inform loop |
| The Age to Come | Operate Leonardo's metered water-works on rented capacity | The variable cost model, end to end |

Mechanics: investigate clues, choose and test a bounded plan, see an authored scene/mentor consequence, then pass (or withdraw from and retry) a deterministic trial and debrief with Leonardo through fixed multiple-choice dialogue. Every recovered folio uncovers one of Leonardo's hidden inventions in the workshop, and a local **Ledger of Mastery** tracks understanding across the four FinOps domains toward a rank of Garzone, Discepolo, or Maestro dei Conti (mirroring the Crawl/Walk/Run maturity model).

Leonardo's debrief accepts one answer per question. After a miss, the feedback explains both the selected option and the correct one. After the third question, record the score for the Ledger of Mastery or retry the quiz. The Ledger keeps the best recorded era credit.

The concept translates the [FinOps Framework](https://www.finops.org/framework/) (FinOps Foundation) into pre-cloud financial operations; it teaches the discipline's ideas and claims no certification. The Babylon loop is fully authored and static-first: inspect three clues, challenge a doubtful tablet against sealed deliveries, establish the corrected grain total, apply the public silver rule, and seal the entry before seeing the storehouse consequence. Leonardo’s fixed-choice debrief then connects the audit to its timeless discipline; option order varies deterministically by attempt, so answer position is not a clue. Its art is local, lazy-loaded, and under 200 KiB per image; dialogue remains fixed-choice, with authored Babylon guidance and no AI service required.

In **The Measure of the River**, Merit needs a grain plan before the boats leave Thebes. Study three clues, forecast the harvest, and use the assessment to protect the village's lean-year reserve. A completed debrief reveals Leonardo's aerial screw and records progress under Quantify Business Value. Merit and the quantities are fictional. [Historical and art notes](assets/era-packs/egypt/ART_MANIFEST.md) · [FinOps domain](https://www.finops.org/framework/domains/quantify-business-value/)

Egypt's three illustrations load when the level needs them. Use the workshop's Egypt download to save about 351 KiB of art for offline play. If the download fails or the browser evicts it, the level still provides its clues, choices, and image descriptions.

In **The Price of an Oar**, Mneson asks you to divide the season's tribute between fleet readiness, Parthenon works, and the festival. Assign the remaining trierarchy under the trial's rotation rule, then post a cost per readied trireme. When the fleet is funded, a wrong unit cost leaves the figure open for Leonardo's debrief. The completed folio reveals the ornithopter. Mneson, the rotation rule, and the trial amounts are fictional. Use the workshop to download the three Athens illustrations for offline play. [Historical and art notes](assets/era-packs/athens/ART_MANIFEST.md)

## Planned AI roadmap

Seven further proposal-stage changes, specified under [`openspec/changes/`](openspec/changes/) and not yet implemented, grow the game's demonstrable AI capability while keeping every existing guarantee: the game stays fully playable without any AI service, model output never mutates game state, and every AI feature ships requirement-level jailbreak scenarios verified by an evaluation harness.

| Change | What it adds |
|---|---|
| [`ai-guardrail-evals`](openspec/changes/ai-guardrail-evals/proposal.md) | The guardrail contract as reusable requirements, an adversarial red-team corpus replayed in CI, and a live-model evaluation gate for model swaps |
| [`on-device-guidance`](openspec/changes/on-device-guidance/proposal.md) | An opt-in browser-native Prompt API backend for the Maestro's Guidance — same validated boundary, no application-initiated guidance request |
| [`local-npc-conversation`](openspec/changes/local-npc-conversation/proposal.md) | Bounded free-text conversation with NPCs, processed entirely on device; game state changes only through a closed, deterministic intent enum |
| [`adaptive-guidance`](openspec/changes/adaptive-guidance/proposal.md) | A telemetry-free local struggle model that suggests the right hint tier — deterministic, dismissible, no AI required |
| [`verified-puzzle-pipeline`](openspec/changes/verified-puzzle-pipeline/proposal.md) | Authoring-time generate-then-verify puzzle variants: a model proposes, a deterministic solver proves solvability, a human curates, only frozen static data ships |
| [`expedition-debrief-judge`](openspec/changes/expedition-debrief-judge/proposal.md) | Optional free-form debrief answers for the Codex Rationum, graded by an LLM judge constrained to rubric booleans with authored feedback and an opt-in consent flow |
| [`ai-case-study-docs`](openspec/changes/ai-case-study-docs/proposal.md) | A public AI-engineering case study and a threat model covering every AI surface, with claim-level traceability to requirements and evidence |

The ordering is deliberate: the guardrail contract and evaluation harness land first, so every later AI feature is born inside a tested boundary rather than retrofitted into one.

## Optional AI guidance deployment

The live guide is deliberately optional. By default, `js/runtime-config.js` contains an empty endpoint and the game uses authored guidance instantly.

1. Deploy `workers/maestro-guide.js` with Cloudflare Wrangler.
2. Add `OPENAI_API_KEY` as a Worker secret; never add it to repository files or `js/runtime-config.js`.
3. Set Worker `ALLOWED_ORIGIN` to the published GitHub Pages origin. `wrangler.toml` provisions a five-requests-per-minute Worker rate-limit binding; retain it (and use an account-unique `namespace_id`) and add a Cloudflare WAF rate-limit rule for `POST /api/maestro-guide` as a second edge boundary. The Worker fails closed if an AI key is present without its origin or rate-limit binding.
4. Set `MAESTRO_GUIDE_ENDPOINT` in `js/runtime-config.js` to the public Worker URL ending in `/api/maestro-guide`. The Worker serves guidance only at this path, so the handler and the documented WAF rule cover the same route.

Rollback is immediate: clear that endpoint or disable the Worker. The static game and authored hints continue to work.

## Verify

Requires Node.js 22 or newer.

Install browser-test dependencies once with `npm ci`, then install the Chromium test browser with `npx playwright install chromium`.

GitHub Actions runs this same quality gate on every branch push and pull request. It is read-only and does not deploy; the existing Pages workflow remains responsible for publishing from `main`.

```bash
npm run check
npm test
npm run test:browser
npm run test:a11y
openspec validate temporal-finops-expedition --strict
openspec validate responsive-investigative-surface --strict
openspec validate installable-offline-web-app --strict
```

Manual QA: exercise the responsive matrix at 320 × 568, 390 × 844, 430 × 932, 667 × 375, 844 × 390, 1024 × 1365, 1280 × 800, and 1440 × 900. At each size, start a fresh chronicle; confirm the Casebook starts closed, use **SHOW CASEBOOK** to take the mirror, then hide it and confirm the scene/objective remain unchanged. Verify each primary control remains at least 44 CSS px; complete the mirror-to-note sequence with only Tab, Enter, and Space; and enable high contrast plus reduced motion. Confirm phone portrait uses the compact character artwork above a standalone copy card, without a duplicate desktop parchment placeholder. Expand **All observations** to verify complete scene-action access. Rotate from 390 × 844 to 844 × 390 and confirm the selected inventory item, Casebook focus, and current scene persist; while the dialogue is open, confirm its compact art is a left-side panel beside the copy and the character is not cropped into a shallow banner. On physical current iOS Safari, additionally check safe-area clearance, touch activation, rotation, and VoiceOver announcements/focus behavior. Android Chrome physical validation and the full Firefox run are documented, user-approved skips for `responsive-investigative-surface`; do not treat them as passing coverage. Native desktop Edge and Safari full loops, plus VoiceOver announcement evidence, remain required before the OpenSpec change is complete. Confirm sound after an explicit start or music-button activation (including on physical iOS release QA); and request each guidance tier with and without the Worker enabled.

For the installable shell, first open the published game while online, then reload it with the network disabled and resume a saved chronicle. Confirm authored Guidance works offline; inspect the browser console for errors and Cache Storage for the versioned `maestros-secret-shell-*` cache. Test the browser-specific install path (Chrome/Edge prompt, Safari **File → Add to Dock**, iOS Share → **Add to Home Screen**) without claiming the browser page and installed app share storage. To test an update, publish a new service-worker version while a chronicle is open: the worker must wait, the non-modal update notice must appear, and only **Restart with new version** may activate it. Export/import one valid chronicle and one malformed or newer-schema file; the latter must be rejected without replacing the active save. The complete matrix and remaining device evidence live in [`openspec/changes/installable-offline-web-app/validation.md`](openspec/changes/installable-offline-web-app/validation.md).

For Babylon, complete the base Florence ending, enter the Codex, inspect the jar seals, damp tablet, and law stele, then challenge the unsupported tablet claim, correct the three deliveries, and apply the lawful silver charge before sealing the entry. Repeat by withdrawing after an unlawful rate: the debrief must name the rule missed, retain the clues, and permit a fresh attempt. Check the Codex at desktop and narrow widths with high contrast and reduced motion enabled; the Babylon art and pale feedback panels must remain legible beneath a solid dialogue surface in high contrast. The remaining multi-device/offline certification is tracked in the expedition validation matrix.

For Egypt, enter from a completed Florence chronicle. Study the flood record, grain assessment, and granary orders. Make a wrong choice and request each authored hint tier. Refresh mid-trial and confirm the same reading and stage. Finish the reserve budget and Leonardo’s three questions, then inspect the aerial screw, reload, and confirm the folio and mastery remain recorded. Repeat with the network disabled after downloading the illustration pack. [Expedition validation matrix](openspec/changes/temporal-finops-expedition/validation.md)

For Athens, complete the three clues in any order. Try an allocation that misses an obligation, then assign a citizen who served last season. Verify the feedback and correct both choices. Refresh before posting the cost. On one run post the full per-ship cost. On another, omit the citizen's pledge and check that the fleet still sails and Leonardo explains the missing cost. Finish the debrief, inspect the ornithopter, and reload to check the folio. Repeat offline with and without the Athens illustration pack.

### Validate the CodeRabbit configuration

With Ruby installed, run this command from the repository root.

```bash
ruby scripts/check-coderabbit-config.rb
```

The check prints `CodeRabbit review-policy contract valid` when the YAML and required policy settings pass. It runs locally without credentials or network access.

## Point-and-click design

The game borrows the readable visual language of classic point-and-click adventures: hotspots identify objects worth examining, the satchel lets players select and apply items, and short contextual dialogue nudges rather than spells out solutions. Item puzzles have been adjusted for a small web game: their state is visible in the scene, wrong attempts are safe, and the main paths are compact enough for a short session.

Randomized routes add variety without making a run opaque. A player still learns the same core verbs—look, take, combine, and interpret clues—but the required order and the place that reveals the lock code can change.

### Dialogue and scene integrity

The game uses one declarative scene graph for Workshop, Piazza, Scriptorium, Duomo, Gallery, and Secret Study traversal. An arrow only appears when its destination is present and currently reachable; the Duomo’s gallery arrow appears after the bell lock opens. Every intentionally marked object is registered as a puzzle, reusable clue, curiosity, transition, or dialogue trigger. The Window, Easel, Candle, Candelabra, and Florence view add persistent Field Notes rather than one-off flavour text.

Two early conversations record one authored value—insight, compassion, or ambition. At the finale, the matching earned resolution is available. The puzzle trail never depends on the value chosen, and older valid version-1 saves migrate with empty dialogue and note data.

### AI-assisted art workflow

The three dialogue backdrops are local WebP files generated with Codex’s built-in image tool, manually reviewed, and documented in [`assets/dialogue/ART_MANIFEST.md`](assets/dialogue/ART_MANIFEST.md). Prompts prohibit imitation of named games, studios, artists, or existing compositions; the attached workshop reference influenced only warmth and lighting. This is an offline production workflow—not a runtime dependency—and the static game remains playable without AI services.

## Publish with GitHub Pages

The included workflow builds the repository with Jekyll and deploys it whenever `main` is pushed. Athens adds same-origin static files and a version 6 chronicle migration. The game reads a version 5 or legacy save when no version 6 save exists. Older open clients continue writing their own keys. If a rollback is needed, publish a forward fix that hides the Athens entry and retains the version 6 parser and expedition data. Increment the shell revision so installed clients receive the fix through the restart prompt. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source once. The site root then launches the game automatically through `index.html`; no filename needs to be added to the URL.

To preview locally, open `index.html` in a browser. The root page now introduces the project before linking into the game.
