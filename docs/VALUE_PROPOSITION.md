# Project rationale and status

The Maestro's Secret is a short point-and-click game and an engineering case study you can run in a browser. The Florence mystery gives players objects and clues to work through. The Codex Rationum continues that approach in historical scenarios about how people measure costs and make tradeoffs.

## What you can inspect

- **Authored progression.** Puzzle rules and trial outcomes come from the game code. The optional AI guide can reword the next hint. The Worker independently validates the request against the allowed action, and a failure returns the game to authored hints. [Game rules](../js/game-core.js) · [Worker implementation](../workers/maestro-guide.js)
- **Local play and recovery.** The save stays in the player's browser. The offline shell uses a versioned cache and waits for an explicit restart before switching versions. The game exposes export and import for chronicle recovery. [Offline validation](../openspec/changes/installable-offline-web-app/validation.md)
- **Historical FinOps puzzles.** Babylon covers ledger reconciliation, Egypt covers harvest forecasts and reserves, and Athens covers cost allocation and cost per ship. Rome compares a commitment with direct collection and uses cargo records to correct a toll. [Playable expeditions](../README.md#the-codex-rationum) · [FinOps Framework](https://www.finops.org/framework/)
- **Evidence beside the code.** The OpenSpec changes link intended behavior to unit, browser, and manual checks. [Implementation order](../openspec/IMPLEMENTATION_ORDER.md) · [Expedition validation](../openspec/changes/temporal-finops-expedition/validation.md)

## Implementation status

| Capability | Status |
| --- | --- |
| Florence mystery, responsive Casebook, local save and recovery | Implemented |
| Optional bounded AI guide with authored fallback | Implemented. Authored guidance is the default configuration. |
| Installable browser shell | Implemented. Installed mobile and screen-reader certification remains open. |
| Act I · Seeing the ledger | Babylon, Egypt, and Athens open after the Florence finale. |
| Act II · Bearing the cost | Rome opens after any two Act I folios. Champagne Fairs and Florence in 1494 are planned. |
| Act III · Choosing the future | The Age to Come is planned. [Expedition proposal](../openspec/changes/temporal-finops-expedition/proposal.md) |
| Additional AI features | Proposed. See the roadmap below. |

Implementation status describes the repository. The public revision is recorded in [GitHub Pages deployments](https://github.com/djm81/ancient-secrets/deployments).

## Planned AI roadmap

| Proposal | Scope |
| --- | --- |
| [AI case study](../openspec/changes/ai-case-study-docs/proposal.md) | Publish the threat model and trace claims to evidence. |
| [Guardrail evaluations](../openspec/changes/ai-guardrail-evals/proposal.md) | Exercise the guidance boundary with an adversarial test corpus. |
| [On-device guidance](../openspec/changes/on-device-guidance/proposal.md) | Offer an optional browser-native backend. |
| [Adaptive guidance](../openspec/changes/adaptive-guidance/proposal.md) | Suggest a hint tier using local game state. |
| [Verified puzzle pipeline](../openspec/changes/verified-puzzle-pipeline/proposal.md) | Generate and verify puzzle variants at authoring time. |
| [Local NPC conversation](../openspec/changes/local-npc-conversation/proposal.md) | Interpret optional player text on device within a fixed intent boundary. |
| [Expedition debrief judge](../openspec/changes/expedition-debrief-judge/proposal.md) | Evaluate optional written answers against a fixed rubric. |
