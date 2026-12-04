# Offline game shell specification

## ADDED Requirements

### Requirement: OGS-001 A successful online launch enables offline core play

After one successful online launch, the cached core game SHALL launch and resume a valid chronicle with network disabled, including authored guidance and local fonts. Era art SHALL be cached in the active release after the player first enters that era online, then remain available for that era offline.

#### Scenario: Offline resume

- **GIVEN** a player previously launched the current game version online and saved a valid chronicle
- **WHEN** they disable network access and launch the installed app
- **THEN** the chronicle resumes and authored guidance remains usable without a network error

#### Scenario: Touch activation can start audio in an offline chronicle

- **GIVEN** the cached game has relaunched with a suspended audio context and the browser grants audio activation when a tap completes
- **WHEN** the player taps Continue Chronicle
- **THEN** the game requests audio from the completed tap and the music control reports playback when the context runs

#### Scenario: Visited era artwork remains offline

- **GIVEN** a player entered Babylon online under the current release
- **WHEN** they later disable network access and revisit Babylon
- **THEN** its local backdrop, mentor portrait, and trial tableau resolve from the active release cache

### Requirement: OGS-002 The cache excludes remote and AI-sensitive traffic

The service worker SHALL cache only approved same-origin GET assets. It SHALL NOT cache POST requests, remote guidance/judge responses, provider/model assets, secrets, or player-entered content.

#### Scenario: Guidance request is never cached

- **GIVEN** an optional guidance endpoint is configured
- **WHEN** a player requests guidance while the service worker controls the page
- **THEN** the request is handled normally or falls back to authored guidance, and no response is written to the app cache

### Requirement: OGS-003 Updates never interrupt an active chronicle

A newly available service-worker version SHALL wait until explicit restart or a clean title/new-chronicle boundary; it SHALL not reload, replace assets, or discard an active chronicle automatically.

#### Scenario: Update during puzzle play

- **GIVEN** a player is mid-puzzle while a new worker version is available
- **WHEN** the update is detected
- **THEN** play continues unchanged and the update becomes active only after the player chooses restart or reaches a clean boundary

#### Scenario: Another open chronicle accepts an update

- **GIVEN** two open chronicles are controlled by the current worker and a newer worker is waiting
- **WHEN** the player in one chronicle chooses restart with the new edition
- **THEN** only that chronicle reloads into the new edition, while the other remains controlled by its existing worker and can resolve its original cached assets

#### Scenario: A refreshed client does not mix shell versions

- **GIVEN** a browser is controlled by an older cached shell
- **WHEN** it explicitly restarts or opens a release-revision URL while online
- **THEN** its HTML, modules, and local era art resolve to the same current release rather than combining new markup with stale cached assets

#### Scenario: An update installs while old entry HTML remains fresh in the HTTP cache

- **GIVEN** the browser HTTP cache contains still-fresh root, index, or game HTML from an earlier release
- **WHEN** a newer service worker installs
- **THEN** its entry HTML requests bypass that HTTP cache and its new core cache contains the current origin HTML
- **AND** all core assets remain one install batch whose failure rejects installation

### Requirement: OGS-004 Save recovery is local, explicit, and schema-validated

The player SHALL be able to export and import a chronicle through a user-initiated local file flow. Imports SHALL use the same schema validation as normal saves and SHALL reject malformed or incompatible data without replacing the current chronicle.

#### Scenario: Corrupt import preserves current progress

- **GIVEN** a valid current chronicle
- **WHEN** the player attempts to import a malformed save file
- **THEN** the import is rejected with understandable feedback and the current chronicle remains unchanged

### Requirement: OGS-005 Optional era packs are disclosed and failure-safe

Future non-core era assets SHALL be cached only after a player chooses an offline pack with an approximate size disclosure and storage check. Cache failure or eviction SHALL leave core play and saved progress usable.

#### Scenario: One browser cache action per act

- **GIVEN** the player opens an act from the Occhio timeline
- **WHEN** they choose its browser cache action after reviewing the approximate size
- **THEN** the browser caches one optional pack covering every station in that act. Act I covers Babylon, Egypt, and Athens. Act II covers Rome.

#### Scenario: Insufficient storage for an era pack

- **GIVEN** an era pack whose required storage exceeds the available budget
- **WHEN** the player requests the download
- **THEN** the pack is not partially marked available, the core game remains usable, and the player receives a clear retry/online alternative
