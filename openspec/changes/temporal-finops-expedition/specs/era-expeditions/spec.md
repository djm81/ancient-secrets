# Era expeditions specification

## ADDED Requirements

### Requirement: EE-001 Eras are authored, data-driven, and complete offline

The game SHALL ship seven authored eras (Babylon, Egypt, Athens, Rome, Champagne Fairs, Florence 1494, The Age to Come) defined entirely in static content modules: scene graph, mentor dialogue, three clue artifacts, trial parameters, hints, and failure explanations. Every era SHALL be fully explorable and completable with no network access and no Worker deployed.

#### Scenario: Offline era completion

- **GIVEN** the site is served statically with no guidance endpoint configured
- **WHEN** the player explores an era, collects its clues, and passes its trial
- **THEN** the full loop including debrief and invention reveal completes using authored content only

### Requirement: EE-002 Each trial is deterministic, era-authentic, and solvable from in-era knowledge

Each era SHALL contain exactly one trial whose mechanics use that era's documented financial instruments (per the design mapping table), whose parameters derive from authored tables plus a per-attempt seed, and whose evaluation is a pure function reproducible in the Node test runner. Everything needed to solve a trial SHALL be learnable from its era's clues and mentor dialogue; no modern FinOps vocabulary SHALL be required to pass. Solving SHALL be possible on every generated parameter set.

#### Scenario: Deterministic trial evaluation

- **GIVEN** a fixed seed for the Babylon ledger trial
- **WHEN** the trial is generated twice and the same answers are evaluated
- **THEN** both runs produce identical parameters, identical verdicts, and identical mastery deltas

#### Scenario: Audit transitions cannot be bypassed

- **GIVEN** a Babylon attempt is persisted
- **WHEN** an invalid stage, outcome, failure category, or direct debrief-completion request is supplied
- **THEN** the state transition is rejected
- **AND THEN** only the authored investigate → audit → grain → rate → seal → evaluated route can award Babylon credit or its invention

#### Scenario: Every generated trial is solvable

- **GIVEN** any seed across the tested seed range for each of the seven trials
- **WHEN** the trial is generated
- **THEN** at least one answer set exists that the evaluator accepts as a pass

#### Scenario: Era knowledge suffices

- **GIVEN** the Rome trial's clues describe farmed contracts, direct collection, and audit marks in era language
- **WHEN** a player applies only those clues
- **THEN** the trial is passable without any reference to modern terminology

### Requirement: EE-003 Withdrawing is always available and never destroys progress

Every trial SHALL offer a clearly labeled withdraw action at any point. Withdrawing SHALL preserve collected clues and era exploration state, route the player to Leonardo's debrief with an authored explanation matched to the specific failure category of the attempt, mark the era as withdrawn, and allow unlimited retries with a fresh seed. Withdrawal SHALL reduce, not zero, the mastery credit available from that era until a later pass.

#### Scenario: Withdraw and retry

- **GIVEN** a player mid-way through the Champagne routing trial
- **WHEN** they withdraw after choosing an overpriced route segment
- **THEN** the debrief explains fee-versus-risk routing specifically, the era is marked withdrawn, clues remain collected, and a retry generates a fresh seed

#### Scenario: Failure categories select explanations

- **GIVEN** two withdrawn Babylon attempts, one with an unbalanced ledger and one with an illegal interest rate
- **WHEN** each debrief runs
- **THEN** each shows the explanation authored for its failure category, not a generic message

### Requirement: EE-004 Era hints follow the bounded-guidance contract

Each era SHALL provide authored nudge, hint, and reveal tiers scoped to its trial, served through the existing fixed-tier guidance interface. When the optional Worker is configured, guidance requests MAY include the era as a validated enum; unknown or missing era values SHALL fall back to authored era hints without error. No player-entered text SHALL be introduced.

#### Scenario: Authored era hints without a Worker

- **GIVEN** no guidance endpoint is configured
- **WHEN** the player requests a hint during the Egypt trial
- **THEN** the authored Egypt hint for the current trial stage is shown at the requested tier

#### Scenario: Invalid era value at the Worker

- **GIVEN** a guidance request whose era field is not in the known era list
- **WHEN** the Worker validates the request
- **THEN** the request is handled as era-less and the client's authored fallback remains available

### Requirement: EE-005 Era scenes meet the established experience-quality standard

Every era scene, clue interaction, trial control, and withdraw action SHALL be keyboard-operable with visible focus, honor reduced motion and high contrast, and announce trial feedback (accepted step, rejected step, pass, withdraw) through the existing feedback channel.

#### Scenario: Announced trial feedback

- **GIVEN** a screen-reader user in the Florence trial
- **WHEN** they post a balancing entry that the evaluator rejects
- **THEN** the rejection and its era-language reason are announced without moving focus unexpectedly

### Requirement: EE-006 Each era presents an authored, realistic visual identity

Each era SHALL have a realistic backdrop, mentor portrait, and trial tableau. Generate the images from recorded art briefs during authoring, review their historical details, and ship them as optimized local assets. Images SHALL carry authored descriptions and load on demand. The game SHALL use fixed-choice dialogue over the illustrations and render all dialogue as accessible text.

#### Scenario: Era imagery loads offline with alt text

- **GIVEN** the player has downloaded the era assets through the applicable offline policy
- **WHEN** the player enters the era without a network connection
- **THEN** the backdrop, mentor portrait, and trial tableau render from local assets and each exposes its authored alt text through a semantic image or equivalent accessible description

#### Scenario: Dialogue stays readable over imagery

- **GIVEN** a dialogue panel with multiple-choice options over the brightest region of an era backdrop
- **WHEN** rendered in default and high-contrast modes
- **THEN** the panel meets contrast requirements in both, using a solid background in high contrast
- **AND THEN** any backdrop motion stops when reduced motion is enabled

#### Scenario: Payload budget holds

- **GIVEN** the complete set of committed era images
- **WHEN** compressed sizes are measured in the automated check
- **THEN** no image exceeds 200 KB and the total does not exceed 3.0 MB, and the base game makes no initial requests for era imagery

### Requirement: EE-007 Every era is an investigation with an authored consequence

Each era SHALL follow investigate → hypothesize → test → consequence: two to four authored clues establish the trial, the player chooses a bounded plan through click/tap controls, and a visible scene or mentor reaction occurs before the debrief. The default responsive surface SHALL show only contextual actions while preserving a complete accessible action list.

#### Scenario: Babylon investigation produces an observable consequence

- **GIVEN** the Babylon clues establish a suspicious ledger entry
- **WHEN** the player chooses and tests a valid reconciliation plan
- **THEN** the ledger/storehouse state visibly changes, the mentor reacts, and the debrief follows that consequence

#### Scenario: Babylon reconciliation teaches before it tests

- **GIVEN** the player has recorded Babylon's jar seals, damp tablet, and stele clues
- **WHEN** they prepare the reconciliation
- **THEN** the trial presents the sealed deliveries, the tablet's disputed claim, and the public silver rule beside the relevant choice
- **AND** the player must flag the doubtful tablet, establish the evidence-backed grain total, and apply the lawful rate in that order
- **AND** an incorrect intermediate choice explains the evidence or rule before the player can continue

#### Scenario: Egypt budgets a forecast harvest

- **GIVEN** the three Egypt clues record the comparable flood seasons, local grain assessment, and granary obligations
- **WHEN** the player matches the current mark, calculates the one-fifth share, and allocates its full amount to the two obligations and the lean-year reserve
- **THEN** each valid choice advances the trial, an invalid choice keeps the current stage with authored feedback, and a valid final allocation visibly funds the reserve before Leonardo's debrief

#### Scenario: Egypt resumes offline and can be retried

- **GIVEN** the player has entered Egypt after victory and saved its optional illustrations for offline play
- **WHEN** they reload offline during the trial, or withdraw after a mistake and return after debrief
- **THEN** a reload preserves the seeded stage, the downloaded art remains available, and a retry keeps the collected clues and changes the forecast case

#### Scenario: Egypt's folio reveals the aerial screw

- **GIVEN** a player finishes Egypt's trial and records its three debrief answers
- **WHEN** the workshop opens or the chronicle is next resumed
- **THEN** the aerial screw is available to inspect, Egypt contributes to Quantify Business Value, and any prior Babylon progress remains intact

#### Scenario: Athens balances tribute and assigns the trierarchy

- **GIVEN** three recorded clues establish the available tribute, spending obligations, and trierarchy candidates
- **WHEN** the player submits an offered allocation or assignment that fails those rules
- **THEN** the trial stays at its current stage and explains the relevant rule
- **AND WHEN** the player submits the valid allocation and assignment
- **THEN** the ledger records both and asks for the fleet's cost per readied trireme

#### Scenario: Athens separates readiness from the posted unit cost

- **GIVEN** an Athens plan funds the fleet and satisfies the spending and trierarchy rules
- **WHEN** the player posts the correct unit cost
- **THEN** the fleet sails and the public account displays the posted unit cost
- **AND WHEN** the player instead posts an incorrect unit cost
- **THEN** the fleet still sails, the public account shows the missing figure, and Leonardo explains the calculation and awards reduced trial credit
- **AND THEN** completing the debrief reveals the ornithopter in either case

#### Scenario: Athens resumes and retries locally

- **GIVEN** the Athens trial is in progress or awaiting debrief
- **WHEN** the chronicle is reopened
- **THEN** the same case, completed stages, and trial outcome are available
- **AND WHEN** the player withdraws from an unfinished trial and later retries
- **THEN** the clues remain recorded, the case changes, and Leonardo uses the pertinent authored explanation

### Requirement: EE-008 Rome compares a commitment and audits a public charge

Rome SHALL require recorded evidence, a deterministic common-period net comparison under an explicit treasury rule, and an original-docket tariff audit before awarding its folio. All unfinished stages SHALL permit withdrawal without losing earned progress.

#### Scenario: Evidence determines the five-year choice
- **GIVEN** all three Rome clues and a seeded five-year guarantee/direct-collection case
- **WHEN** the player compares annual net estimates with the posted floor and both five-year net totals
- **THEN** exactly one offered plan satisfies the posted rule, and the accepted plan varies across cases
- **AND** wrong choices remain at contract with a specific explanation; incomplete evidence and unoffered choices are rejected

#### Scenario: A docket and tariff prove the correction
- **GIVEN** an accepted contract plan and three customs rows paired with original cargo dockets
- **WHEN** the player selects the duplicated or inflated row and calculates quantity times posted rate
- **THEN** audit advances to correction, the correct charge completes the trial, and Aulus visibly posts the correction and refund before debrief
- **AND** wrong rows and amounts remain at the current stage with a specific explanation

#### Scenario: Every unfinished Rome stage permits withdrawal
- **GIVEN** investigate, contract, audit, or correction
- **WHEN** the player withdraws and records the debrief
- **THEN** notes survive, the next seed uses a different case, and the stage or last mistake selects Leonardo's explanation
- **AND** a previously recovered Rome folio and cart remain earned through repeated withdrawals
