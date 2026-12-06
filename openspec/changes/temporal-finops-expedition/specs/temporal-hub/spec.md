# Temporal hub specification

## ADDED Requirements

### Requirement: TH-001 The workshop hub opens only after the base game is solved

The workshop hub SHALL become reachable when the base game's victory state is reached, from both a live playthrough and a resumed completed save. Before victory the hub, the Codex Rationum, and the Occhio del Tempo SHALL NOT be reachable or discoverable through any interaction, and the base game's ending SHALL be unchanged for players who stop there.

#### Scenario: Victory unlocks the hub

- **GIVEN** a player completes the base game's final puzzle
- **WHEN** the victory dialogue with the Maestro concludes
- **THEN** the workshop hub scene is offered, and the pre-existing ending remains intact if the player declines

#### Scenario: A completed pre-expedition save enters the hub

- **GIVEN** a valid version 1 or version 2 save whose state is post-victory
- **WHEN** the save is resumed under the new schema
- **THEN** the player can enter the workshop hub with a fresh, empty expedition

#### Scenario: Player leaves the workshop hub

- **GIVEN** a player opened the workshop hub from the completed base-game conclusion
- **WHEN** they choose to return to the chronicle
- **THEN** the completed-story conclusion is restored with its available next actions, and the player is never left at the terminal Maestro scene without a route forward

### Requirement: TH-002 Eras are chosen through fixed-choice dialogue with paced acts

The hub SHALL present era selection exclusively through authored fixed-choice dialogue at the Occhio del Tempo. Act I exposes Babylon, Egypt, and Athens after base-game victory; completing any two opens Act II (Rome, Champagne Fairs, Florence); completing any two Act II eras opens The Age to Come. Each available option SHALL show its status (never attempted, withdrawn, complete), remaining earlier-act eras remain selectable, and no free-text input SHALL exist.

#### Scenario: Player selects an era

- **GIVEN** the player opens the Occhio del Tempo timeline and travels to Act I
- **WHEN** they choose Babylon from the Act I station page
- **THEN** the Babylon era scene loads and the hub state records Babylon as in progress

#### Scenario: Chronological act pages

- **GIVEN** the player enters the Codex Rationum after the Florence finale
- **WHEN** they use the timeline to travel to an open act
- **THEN** they reach a dedicated act page with destination status and actions for that act's stations. Act I contains Babylon, Egypt, and Athens. Act II currently contains Rome.

#### Scenario: Era statuses are visible

- **GIVEN** the player has completed Babylon and Egypt, unlocked Act II, and withdrawn from Rome
- **WHEN** the player opens each act's station page
- **THEN** Act I marks Babylon complete and Act II marks Rome withdrawn with a retry option. Unvisited playable eras are marked unattempted.

### Requirement: TH-005 The Codex provides a three-act mystery and value-aware resolution

The folios SHALL reveal evidence about whether systems of value serve people or enable exploitation. Act unlocks, invention reveals, and the final Codex dialogue SHALL make that question legible; the final dialogue SHALL reflect the apprentice's authored dialogue values without making any value path unavailable.

#### Scenario: Final Codex reflects accumulated choices

- **GIVEN** a player has recovered all seven folios and earned an authored dialogue value
- **WHEN** they open the closing Codex dialogue
- **THEN** the resolution references the completed evidence and presents a value-consistent ending without changing puzzle completion

### Requirement: TH-003 Completed eras permanently reveal inventions in the workshop

Each era completion SHALL permanently uncover exactly one authored Da Vinci invention in a fixed workshop alcove. Revealed inventions SHALL be inspectable through fixed-choice dialogue containing an authored description, SHALL persist across sessions, and SHALL never revert. With all seven revealed, the workshop SHALL present a completed gallery state and unlock the closing Codex dialogue.

#### Scenario: First folio reveals an invention

- **GIVEN** the player completes the Babylon trial and debrief
- **WHEN** they return to the workshop hub
- **THEN** the anemometer alcove is uncovered with an announced, reduced-motion-safe reveal, and it remains uncovered after refresh and resume

#### Scenario: Codex completion

- **GIVEN** all seven eras are complete
- **WHEN** the player returns to the hub
- **THEN** the full gallery is present and the closing dialogue reading the Codex forward becomes available

### Requirement: TH-004 The hub meets the established experience-quality standard

Every hub interaction (era selection, alcove inspection, Ledger of Mastery, closing dialogue) SHALL be fully keyboard-operable with visible focus, SHALL honor reduced-motion and high-contrast settings, and SHALL announce state changes through the existing feedback channel.

#### Scenario: Keyboard-only hub traversal

- **GIVEN** a keyboard-only player in the hub
- **WHEN** they traverse era selection, open an invention alcove, and open the Ledger of Mastery
- **THEN** every control is reachable and operable in a logical order with visible focus, and each opened panel is announced

#### Scenario: Consistent Codex controls

- **GIVEN** a player opens the workshop or a playable Act I investigation, trial, or debrief
- **WHEN** the controls appear at desktop or phone width
- **THEN** each group has even button spacing and aligned edges, and button padding and minimum target height are consistent
- **AND THEN** buttons stack within the available width on a phone without clipping labels or changing tab order

#### Scenario: Audio marks deliberate time travel

- **GIVEN** a player is using the Occhio timeline or an act's station page
- **WHEN** they travel to an unlocked act or enter a station
- **THEN** a short, distinct cue plays for that destination if browser audio is available, including offline
- **AND THEN** the cues differ in timbre and rhythm, and the soundtrack briefly drops in level while a cue plays
- **AND THEN** the visible destination and its controls work independently of audio

#### Scenario: Destination music continues throughout the visit

- **GIVEN** the soundtrack is on and the player travels to an unlocked act or station
- **WHEN** the arrival cue ends and the player stays in that destination, including a station trial or debrief
- **THEN** the destination’s own recurring theme continues with its instrument palette and rhythm
- **AND THEN** another destination replaces it, and returning to the workshop restores Florence’s music

#### Scenario: An acoustic ensemble sets the scene

- **GIVEN** a player enters an act or station with music enabled
- **WHEN** its locally bundled soundtrack is available
- **THEN** a full-length, seamlessly looping ensemble arrangement starts on entry and remains available offline
- **AND THEN** the four station arrangements use distinct timbres, tonal movement, and rhythms informed by surviving evidence

#### Scenario: History stays available beside play

- **GIVEN** a player opens an act or one of its stations
- **WHEN** they expand its historical note
- **THEN** a short, destination-specific account explains what surviving evidence shows and where the game uses a fictional case, with source links
- **AND THEN** the note itself is available offline and collapsed on entry

#### Scenario: Music control stays available in the Codex

- **GIVEN** the player is anywhere in the Codex, including a long investigation or debrief
- **WHEN** they use its upper-right music control
- **THEN** it toggles background music with the same on/off state as the Florence control and resumes the current destination’s theme when enabled
- **AND THEN** muting music leaves the separate travel cues available

#### Scenario: Florence and Leonardo’s workshop share a theme

- **GIVEN** the player has enabled music and the recording is available
- **WHEN** they explore Florence or open the Codex workshop, Ledger of Mastery, or an invention alcove
- **THEN** the same Renaissance ensemble theme supports those scenes without restarting between them
- **AND THEN** traveling to an act changes the score, and returning to the workshop restores the Renaissance theme, including offline

#### Scenario: Rome opens at the Act I threshold

- **GIVEN** fewer than two Act I folios
- **THEN** the timeline explains the two-folio threshold and Act II remains locked
- **WHEN** any two of Babylon, Egypt, and Athens are recovered
- **THEN** Rome becomes playable, every Act I era stays playable, and Champagne Fairs, Florence, and The Age to Come stay future content

### Requirement: TH-006 Rome offers an optional arrival film and an earned debrief film

The Rome investigation SHALL offer a captioned arrival film. Only the earned self-propelled cart alcove SHALL offer the debrief film. Both films SHALL use explicit playback controls, provide a readable transcript, and work as optional extras to the existing game path.

#### Scenario: The arrival is on demand

- **GIVEN** a player enters Rome from the unlocked Act II page
- **WHEN** the investigation opens
- **THEN** the clues are immediately usable, the film stays collapsed without a video request, and the earned film is unavailable
- **WHEN** the player opens the film, plays it, and closes it
- **THEN** inline playback works, closing pauses playback, and the player can reopen and replay it

#### Scenario: The debrief film follows the existing reward rule

- **GIVEN** a player completes Rome and records Leonardo's debrief
- **WHEN** the player inspects the earned cart
- **THEN** the debrief film and its transcript are available and remain available after resuming the chronicle

#### Scenario: Film failure leaves the station playable

- **GIVEN** the player opens either film while its video is unavailable, including offline
- **WHEN** the video fails to load
- **THEN** the disclosure offers its still and equivalent transcript and the station and reward remain usable
- **AND THEN** the films never enlarge the core shell or the Act II illustration pack

### Requirement: TH-007 The Florence prologue establishes the mystery before play

The new-game opening SHALL use a fictional summons, a Florentine cloth merchant's account, and a missing Leonardo to frame the adventure. It SHALL present the contrast between the cost of making cloth and the value of the result in period language, conclude with a backwards-written note, and leave the whereabouts and solution for the player to discover.

#### Scenario: New players can watch or immediately enter the workshop

- **GIVEN** a player begins their first adventure
- **WHEN** the orientation opens
- **THEN** the captioned prologue can play, the player can enter the workshop immediately, the interaction guide remains available, and film playback stops on entry

#### Scenario: Reduced motion and unavailable media preserve orientation

- **GIVEN** the player requests reduced motion or the movie is unavailable
- **WHEN** they open the prologue
- **THEN** reduced motion prevents automatic playback, unavailable media exposes a cached still and the equivalent transcript, and the introductory interaction remains reachable without a movie

#### Scenario: Returning players can choose when to see the prologue

- **GIVEN** the title has a saved chronicle
- **WHEN** the player watches the opening from the title or chooses Continue Chronicle
- **THEN** title replay returns to its launch control without modifying the save, and Continue resumes the saved scene directly without requesting the movie

#### Scenario: An active offline shell allows native cinematic streaming

- **GIVEN** the game is controlled by its service worker at the origin root or at a project path
- **WHEN** the browser requests a Florence or Rome cinematic file or its caption track
- **THEN** the service worker SHALL leave the request to the browser so the server can satisfy media byte ranges
- **AND THEN** the cached still and transcript SHALL remain available if playback fails

#### Scenario: Florence starts playback with a fresh native player

- **GIVEN** a player opens the Florence prologue or replays it from the title
- **WHEN** the dialog opens
- **THEN** the game SHALL create a fresh inline player and defer starting game audio while the film opens
- **AND THEN** the English captions SHALL be available during playback, and reduced motion SHALL leave playback under the player's control

#### Scenario: Florence replay keeps player preferences and isolates retired requests

- **GIVEN** a player adjusts mute, volume, or English captions and reopens the Florence film
- **THEN** the fresh player SHALL retain those choices within the current page
- **AND THEN** a failure from the retired player SHALL leave the current player and its playback status alone

#### Scenario: Escape leaves the workshop ready for the next audio activation

- **GIVEN** a player dismisses the first-run film with Escape
- **THEN** the game SHALL let the player enter the workshop and start the score on the next activating interaction
