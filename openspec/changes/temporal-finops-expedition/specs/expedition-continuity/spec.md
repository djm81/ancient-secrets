# Expedition continuity specification

## ADDED Requirements

### Requirement: EC-001 Ordered save migration extends the chronicle with expedition state

The expedition implementation SHALL introduce an ordered save-migration registry and embed an expedition block (per-era status and best credit, mastery scores, revealed inventions, codex completion) alongside the existing state and run. All existing game-continuity guarantees (GC-001, GC-002) and the dialogue/notes data introduced with version 2 SHALL continue to hold. Later additive migrations SHALL preserve the expedition block.

#### Scenario: Mid-expedition refresh

- **GIVEN** a player who completed Babylon, is mid-exploration in Athens, and has one invention revealed
- **WHEN** the page is refreshed and Continue is chosen
- **THEN** Babylon's completion, the revealed invention, current mastery, and the Athens in-progress exploration state are restored

#### Scenario: Mid-trial refresh resumes safely

- **GIVEN** a refresh occurs mid-way through a trial attempt
- **WHEN** the save is resumed
- **THEN** the era resumes at the trial entry with clues intact and a deterministic attempt state — either the identical seeded attempt or a cleanly restarted attempt, per the authored per-trial rule — and never a half-evaluated state

### Requirement: EC-002 Older saves migrate losslessly

A valid version 1 or version 2 save SHALL load through every ordered migration with all base-game state preserved exactly and a fresh initial expedition attached; version 1 saves additionally receive the existing v1→v2 dialogue/notes migration. Migration SHALL be pure, total for all valid older saves, and covered by unit tests.

#### Scenario: v2 mid-game save

- **GIVEN** a valid v2 save from before victory
- **WHEN** it is loaded through the expedition migration
- **THEN** play resumes exactly as v2 behavior dictated, with the expedition initialized but unreachable until victory

#### Scenario: v1 save migrates through the chain

- **GIVEN** a valid v1 save
- **WHEN** it is loaded through the migration chain
- **THEN** dialogue and note data initialize per the existing v1→v2 migration and a fresh expedition is attached

### Requirement: EC-003 Corrupted expedition data degrades without losing the base game

If the expedition block of an otherwise valid save is malformed, the game SHALL restore the base-game state and attach a fresh expedition rather than discarding the whole save. A wholly invalid save SHALL keep the existing GC-002 discard behavior.

#### Scenario: Malformed expedition block only

- **GIVEN** a current-schema save with valid state and run but a truncated expedition block
- **WHEN** the save is parsed
- **THEN** the base game resumes normally and the expedition restarts empty, with no exception thrown

#### Scenario: Truncated current attempt

- **GIVEN** a current-schema save with valid Florence state and run but a Babylon attempt missing a required field
- **WHEN** the save is parsed
- **THEN** the base game resumes normally and a fresh expedition is attached, with no exception thrown

#### Scenario: An older open client cannot change the migrated chronicle

- **GIVEN** an older tab and an updated client share an origin
- **WHEN** the updated client resumes a legacy chronicle and the older tab later writes or removes its own save
- **THEN** the updated client can resume its saved expedition from its versioned key

#### Scenario: Unknown import fields stay outside the restored game

- **GIVEN** a chronicle has valid mastery scores and curiosities plus unknown fields in those records
- **WHEN** the player imports it
- **THEN** the four scores and five curiosities restore in the game's defined order, without rendering unknown fields

#### Scenario: Version 5 to version 6 preserves Egypt and Babylon

- **GIVEN** a version 5 chronicle includes a Babylon folio or an active Egypt attempt
- **WHEN** the updated player resumes the chronicle
- **THEN** the earlier era data and mastery are preserved, and Athens is independently available
- **AND THEN** the updated client saves to its version 6 key, which a version 5 tab cannot overwrite or remove through its normal save path

#### Scenario: Version 6 to version 7 preserves prior progress
- **GIVEN** a v4, v5, or v6 chronicle with previous folios, mastery, or an active prior-era attempt
- **WHEN** it migrates to v7 and an older client later writes or removes its own key
- **THEN** all previously supported progression survives and the updated client continues from its isolated v7 key
- **AND** Rome's seed, clues, stage, failure, outcome, debrief completion, and cart persist through reload and offline play

#### Scenario: Continue immediately isolates a migrated save
- **GIVEN** only a supported v4, v5, or v6 source key exists
- **WHEN** Continue successfully restores that chronicle
- **THEN** a v7 copy is written before the next player action, so an older tab removing any old source key cannot erase the migrated chronicle
