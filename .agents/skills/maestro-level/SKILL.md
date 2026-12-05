---
name: maestro-level
description: >-
  Use for each new or revised Codex Rationum act or station in The Maestro’s Secret, including advent levels. Scope the planned release, build the trial and Leonardo debrief, research historical notes and media, and verify navigation, saves, layout, and offline play.
---

# Build a Codex Rationum level

1. In the game repository, read `AGENTS.md` and `openspec/project.md`. Inspect the current branch and worktree. Locate the requested station or the next planned station in the active OpenSpec change. Start with `openspec/changes/temporal-finops-expedition/` while it owns the work. Read its proposal, design, tasks, relevant specs, and validation matrix. Compare the planned slice with the released acts and stations in code. If the round includes promotion, confirm the release target and date from the request and current plan. Name any material assumption before editing.
2. Define the station’s act, unlock, time and place, FinOps insight, clue-to-decision sequence, consequence, debrief, and reward. Update OpenSpec before changing behavior. Translate each material scenario into a test or a recorded manual check. Create or update the change’s `TDD_EVIDENCE.md` and record the failing behavior checks before runtime edits.
3. For historical notes, illustrations, and sound, read [Historical research and media](references/historical-media.md). Research the gameplay setting and visible artifacts before briefing the art or writing claims. Follow that reference when reviewing or replacing existing media as well.
4. For implementation or review, read [Integration and verification](references/integration-and-verification.md). Use the existing workshop → Occhio del Tempo → act → station flow. Keep the clue, meaningful decision, consequence, Leonardo feedback, and inspectable reward connected. Preserve prior station access and saves, and keep the station playable with the network and optional media unavailable.
5. Run the relevant gates and walk the player route. Record observed results in `validation.md` and red/green evidence in `TDD_EVIDENCE.md`. Update task and release documentation only where the verified behavior warrants it. Report scope, remaining verification, and the save-safe rollback path. Follow the project’s release gates if the round also includes promotion.
