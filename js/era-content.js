export const BABYLON_ID = 'babylon';
export const EGYPT_ID = 'egypt';
export const ATHENS_ID = 'athens';
export const ROME_ID = 'rome';

export const FINOPS_DOMAINS = Object.freeze({
  understand: 'Understand Usage & Cost',
  value: 'Quantify Business Value',
  optimize: 'Optimize Usage & Cost',
  practice: 'Manage the FinOps Practice'
});

export const BABYLON_CONTENT = Object.freeze({
  id: BABYLON_ID,
  title: 'Babylon, c. 1750 BCE',
  mentor: 'Nabu-etir, temple scribe of Esagila',
  invention: 'anemometer',
  pack: Object.freeze({ id: BABYLON_ID, title: 'Babylon illustrations', bytes: 401857 }),
  art: Object.freeze({
    backdrop: 'assets/eras/babylon/temple-ledger.jpg?rev=v8',
    mentor: 'assets/eras/babylon/temple-scribe.jpg?rev=v8',
    tableau: 'assets/eras/babylon/grain-tablets.jpg?rev=v8',
    alt: Object.freeze({
      backdrop: 'A sunlit Babylonian temple storehouse, its mud-brick walls framing grain jars and a canal beyond.',
      mentor: 'A Babylonian temple scribe sits at a low table with a reed stylus and clay tablet.',
      tableau: 'Clay tablets, barley measures, balance stones, and a reed stylus arranged for a temple ledger audit.'
    })
  }),
  clues: Object.freeze([
    Object.freeze({ id: 'deliveries', title: 'Jar seals', text: 'Three sealed deliveries reached Esagila: 40, 30, and 20 gur of grain. The storehouse count should agree with the tablets.' }),
    Object.freeze({ id: 'ledger', title: 'The damp tablet', text: 'The copyist pressed one entry badly. A true ledger adds the three sealed deliveries, rather than trusting a blurred line.' }),
    Object.freeze({ id: 'law', title: 'The stele of the law', text: 'For silver, the lawful yearly charge is one fifth: 20 shekels on a loan of 100. A larger claim is not to be entered.' })
  ]),
  hints: Object.freeze({
    nudge: 'Begin with the jar seals. A temple ledger should agree with what actually arrived.',
    hint: 'Add the three deliveries, then compare the total to the offered tablet. Silver may grow by one fifth, not more.',
    reveal: 'Choose the tablet totaling 90 gur and the silver rate of 20 shekels per hundred.'
  }),
  failure: Object.freeze({
    'unbalanced-ledger': 'The seals and the tablet disagree. Before a steward can allocate grain, the record must describe what actually arrived.',
    'illegal-interest': 'The tablet asks more than the stele permits. A useful record is not enough when the rule that governs it is ignored.',
    'incomplete-plan': 'A scribe needs both a reconciled storehouse total and a lawful silver rate before the entry can be sealed.'
  }),
  debrief: Object.freeze([
    Object.freeze({ prompt: 'Why did the jar seals matter before any grain could be promised onward?', options: Object.freeze([
      Object.freeze({ text: 'They made the recorded amount trustworthy enough to allocate.', correct: true, feedback: 'Yes. The seals grounded the tablet in observed deliveries: the first discipline is knowing what is truly present.' }),
      Object.freeze({ text: 'They made the jars more valuable than silver.', correct: false, feedback: 'Not quite. The seals establish reliable evidence; they do not change the grain’s value.' }),
      Object.freeze({ text: 'They let the scribe avoid keeping a ledger.', correct: false, feedback: 'A ledger is still needed. The seals are evidence used to reconcile it.' })] ) }),
    Object.freeze({ prompt: 'What did the interest cap protect the temple from?', options: Object.freeze([
      Object.freeze({ text: 'A rule-free claim that shifted unfair cost onto a borrower.', correct: true, feedback: 'Exactly. The cap is governance: a shared rule that makes a charge inspectable and bounded.' }),
      Object.freeze({ text: 'The need to count grain.', correct: false, feedback: 'Counting remains essential; the cap governs the loan’s price, not the existence of the grain.' }),
      Object.freeze({ text: 'The weather at harvest.', correct: false, feedback: 'Weather affects supply, but the stele speaks to the terms of a silver loan.' })] ) }),
    Object.freeze({ prompt: 'Which practice carries the scribe’s work across centuries?', options: Object.freeze([
      Object.freeze({ text: 'Make observed cost and use visible before deciding.', correct: true, feedback: 'Yes. Clear evidence, allocation, and anomaly checks are the beginning of good financial operations.' }),
      Object.freeze({ text: 'Choose the most ornate tablet.', correct: false, feedback: 'An ornament may impress, but it cannot reconcile a storehouse.' }),
      Object.freeze({ text: 'Keep the rules secret from borrowers.', correct: false, feedback: 'The stele is public precisely so a claim can be judged against a shared rule.' })] ) })
  ])
});

export const EGYPT_CONTENT = Object.freeze({
  id: EGYPT_ID,
  title: 'Egypt, c. 1300 BCE',
  mentor: 'Merit, overseer of the Theban granaries',
  invention: 'aerial-screw',
  pack: Object.freeze({ id: EGYPT_ID, title: 'Egypt illustrations', bytes: 359288 }),
  art: Object.freeze({
    backdrop: 'assets/era-packs/egypt/nile-granaries.webp?rev=v1',
    mentor: 'assets/era-packs/egypt/merit.webp?rev=v1',
    tableau: 'assets/era-packs/egypt/flood-table.webp?rev=v1',
    alt: Object.freeze({
      backdrop: 'Mudbrick granaries overlook the Nile at sunset, with small boats at the quay.',
      mentor: 'Merit stands beside a mudbrick granary holding a roll of papyrus.',
      tableau: 'Grain samples and a reed pen lie on a workbench beside the river gauge.'
    })
  }),
  clues: Object.freeze([
    Object.freeze({
      id: 'flood-record', title: 'Flood record',
      text: 'Merit unrolls three years of flood marks with the grain counted after each harvest. “Find our mark in the old record. That season is the best estimate we have before the grain arrives.”'
    }),
    Object.freeze({
      id: 'grain-assessment', title: 'Grain assessment',
      text: 'A reed tally divides five sacks into two groups. “One sack in five goes to our granaries,” Merit says. “The rest stays with the growers. Divide your harvest estimate by five.”'
    }),
    Object.freeze({
      id: 'granary-orders', title: 'Granary orders',
      text: 'The quay needs eight sacks and the village twelve. The sealed reserve needs at least five for a lean year. Fill the two orders exactly, then put every remaining sack into the reserve.'
    })
  ]),
  trial: Object.freeze({
    seasons: Object.freeze([
      Object.freeze({ mark: 11, harvest: 125 }),
      Object.freeze({ mark: 13, harvest: 150 }),
      Object.freeze({ mark: 15, harvest: 175 })
    ]),
    assessedShareDivisor: 5,
    quay: 8,
    village: 12,
    reserveMinimum: 5
  }),
  hints: Object.freeze({
    investigate: Object.freeze({
      nudge: 'Merit left three records in the casebook. Look through them before you send the boats away.',
      hint: 'Study the flood record, grain assessment, and granary orders to unlock the trial.',
      reveal: 'Study each of the three clues, then choose Prepare the assessment.'
    }),
    forecast: Object.freeze({
      nudge: 'Begin at the river gauge. Its mark is your evidence for this year.',
      hint: 'Compare this year’s mark to the three recorded seasons. Use the harvest paired with the same mark.'
    }),
    share: Object.freeze({
      nudge: 'Merit’s tally divides the harvest between the growers and the granaries.',
      hint: 'Set aside one sack for every five in the forecast. Divide the forecast by five.'
    }),
    budget: Object.freeze({
      nudge: 'Read the quay and village orders before counting out the reserve.',
      hint: 'Set aside eight sacks for the quay and twelve for the village. Put every remaining sack in the lean-year reserve.'
    })
  }),
  failure: Object.freeze({
    'incomplete-plan': 'The boats can wait. Read the flood record, the assessment rule, and both orders before you put numbers to a promise.',
    'forecast-mismatch': 'You chose a harvest from a different flood mark. Match the mark on the stone to the same mark in the old record before you make a promise.',
    'share-mismatch': 'The assessment needs one fifth of the forecast. If you ask for more, the extra grain has to come out of the growers’ share.',
    'budget-mismatch': 'The two granaries need their exact orders, and the remainder belongs in the lean-year reserve. A plan must account for the whole assessment.',
    'unfinished-forecast': 'You found the old records. Next time, match this year’s flood mark to one of them to forecast the harvest.',
    'unfinished-share': 'You found a comparable harvest. Next time, divide your forecast by five to calculate the granaries’ share.',
    'unfinished-budget': 'You calculated the granaries’ share. Next time, fill the two orders and set aside the remaining grain for a lean year.'
  }),
  debrief: Object.freeze([
    Object.freeze({ prompt: 'Why did Merit match this year’s flood mark to an old harvest?', options: Object.freeze([
      Object.freeze({ text: 'To forecast from a comparable season.', correct: true, feedback: 'Yes. Forecasting uses relevant past observations to estimate what is likely to happen next.' }),
      Object.freeze({ text: 'To guarantee that the river would provide the same harvest.', correct: false, feedback: 'The river promises nothing. A comparable season gives Merit a working forecast that she can revise when the grain arrives.' }),
      Object.freeze({ text: 'To collect the largest harvest in the record.', correct: false, feedback: 'A large past harvest tells little on its own. A forecast starts with the conditions you can observe today.' })
    ]) }),
    Object.freeze({ prompt: 'When did the harvest forecast become a usable plan?', options: Object.freeze([
      Object.freeze({ text: 'When we calculated the share the granaries could actually use.', correct: true, feedback: 'Exactly. Planning and estimating turn an expected harvest into a resource limit for the people who need to act.' }),
      Object.freeze({ text: 'When we promised away the entire harvest.', correct: false, feedback: 'Only one fifth was available to Merit. A usable plan starts by defining which resources she can commit.' }),
      Object.freeze({ text: 'When we stopped checking which obligations mattered.', correct: false, feedback: 'Merit needed both the estimated share and the orders it had to cover. Either one alone leaves the plan incomplete.' })
    ]) }),
    Object.freeze({ prompt: 'What did the sealed lean-year reserve do for the village?', options: Object.freeze([
      Object.freeze({ text: 'It protected a future need in the current budget.', correct: true, feedback: 'Yes. A budget can set aside part of today’s resources so a later shortfall does not cancel what matters.' }),
      Object.freeze({ text: 'It recorded grain that had already been eaten.', correct: false, feedback: 'That would be a record of actual use. Merit held this grain back so it would be there when the harvest fell short.' }),
      Object.freeze({ text: 'It let each granary promise the same sack.', correct: false, feedback: 'A sack can only fill one order. The reserve was an explicit part of the budget, counted once.' })
    ]) })
  ])
});

export const ATHENS_CONTENT = Object.freeze({
  id: ATHENS_ID,
  title: 'Athens, c. 447 BCE',
  mentor: 'Mneson, banker at Piraeus',
  invention: 'ornithopter',
  pack: Object.freeze({ id: ATHENS_ID, title: 'Athens illustrations', bytes: 306386 }),
  art: Object.freeze({
    backdrop: 'assets/era-packs/athens/piraeus-harbor.webp?rev=v1',
    mentor: 'assets/era-packs/athens/mneson.webp?rev=v1',
    tableau: 'assets/era-packs/athens/tribute-table.webp?rev=v1',
    alt: Object.freeze({
      backdrop: 'Early light falls across the limestone quay and oared vessels of Piraeus, seen from a timber portico.',
      mentor: 'Mneson, a fictional Athenian banker in an umber mantle, sits at the harbor with a wax tablet and cloth purse.',
      tableau: 'Irregular silver coins, a weighing beam, two cord-hung pans, a small bronze weight, and a wax tally rest on a timber table.'
    })
  }),
  clues: Object.freeze([
    Object.freeze({ id: 'tribute-account', title: 'The tribute account', text: 'An envoy waits for the harbor account to be displayed. Count the season’s tribute in whole silver minae. Divide all of it between fleet readiness, Parthenon works, and the festival. The fleet’s remaining gap must be met by a separate citizen pledge.' }),
    Object.freeze({ id: 'public-obligations', title: 'The public obligations', text: 'The works and festival each have a minimum promise. Keep both promises and the fleet’s minimum, without spending more or less than the tribute. The cost of each readied trireme is the fleet allocation plus the citizen pledge, divided by the number of ships.' }),
    Object.freeze({ id: 'trierarchy-roll', title: 'The trierarchy roll', text: 'Mneson lays out three citizen pledges. The citizen assigned this season must cover the whole fleet gap and must not have served last season. A large pledge alone does not make an assignment fair.' })
  ]),
  trial: Object.freeze({
    cases: Object.freeze([
      Object.freeze({ tribute: 120, minFleet: 60, minWorks: 40, minFestival: 20, gap: 20, ships: 8 }),
      Object.freeze({ tribute: 150, minFleet: 80, minWorks: 45, minFestival: 25, gap: 30, ships: 10 }),
      Object.freeze({ tribute: 180, minFleet: 100, minWorks: 50, minFestival: 30, gap: 44, ships: 12 })
    ])
  }),
  hints: Object.freeze({
    investigate: Object.freeze({ nudge: 'The envoy needs an account that everyone at the quay can inspect.', hint: 'Study the tribute account, public obligations, and trierarchy roll before proposing a plan.', reveal: 'Study all three clues, then choose Prepare the harbor account.' }),
    allocation: Object.freeze({ nudge: 'Each public promise needs a place in the same account.', hint: 'Add fleet, works, and festival. Spend exactly the tribute and meet each minimum.' }),
    sponsorship: Object.freeze({ nudge: 'A pledge has to answer two questions: is it enough, and is it this citizen’s turn?', hint: 'Choose a citizen who did not serve last season and whose pledge covers the entire fleet gap.' }),
    unitCost: Object.freeze({ nudge: 'The ships use both public silver and the citizen’s pledge.', hint: 'Add the fleet’s tribute allocation to the eligible pledge, then divide by the number of readied triremes.' })
  }),
  failure: Object.freeze({
    'incomplete-plan': 'The harbor account is unfinished. Read all three records before promising tribute or a citizen’s silver.',
    'allocation-mismatch': 'This allocation does not spend exactly the tribute while meeting the fleet, works, and festival promises. Check every minimum and the total.',
    'sponsorship-mismatch': 'The assigned citizen must cover the whole fleet gap and must not have served last season. Check the pledge and rotation together.',
    'unit-cost-mismatch': 'The fleet is funded, but its cost line is still blank. Add the public fleet allocation and the citizen’s pledge, then divide by the readied triremes. Leaving out either source understates the cost.',
    'unfinished-allocation': 'Next time, allocate exactly the tribute across the fleet, works, and festival while keeping all three promises.',
    'unfinished-sponsorship': 'The public tribute is allocated. Next time, choose a sufficient citizen pledge that also follows the rotation rule.',
    'unfinished-unitCost': 'The ships are funded. Next time, combine both funding sources and divide by the number of triremes before posting the account.'
  }),
  debrief: Object.freeze([
    Object.freeze({ prompt: 'What made the tribute allocation usable for the harbor?', options: Object.freeze([
      Object.freeze({ text: 'It assigned every mina while keeping each public promise.', correct: true, feedback: 'Yes. An allocation makes shared resources accountable to the outcomes and obligations they support.' }),
      Object.freeze({ text: 'It spent all the tribute on the largest obligation.', correct: false, feedback: 'A large fleet allocation alone could break the works and festival promises. The whole plan must be funded.' }),
      Object.freeze({ text: 'It left the smaller obligations outside the account.', correct: false, feedback: 'Omitting an obligation hides a real cost. An inspectable allocation accounts for every promised use.' })
    ]) }),
    Object.freeze({ prompt: 'Why did Mneson check last season’s trierarchy roll?', options: Object.freeze([
      Object.freeze({ text: 'A sufficient pledge also had to follow the shared rotation rule.', correct: true, feedback: 'Exactly. Governance makes responsibility explicit and applies a common rule alongside the funding requirement.' }),
      Object.freeze({ text: 'The richest citizen should always pay twice.', correct: false, feedback: 'A large pledge does not override the case’s rotation rule. Responsibility must be assigned fairly as well as funded.' }),
      Object.freeze({ text: 'The roll replaced the need to check the pledge.', correct: false, feedback: 'Rotation and sufficiency are separate checks. The eligible citizen must still cover the entire gap.' })
    ]) }),
    Object.freeze({ prompt: 'What belongs in the cost of each readied trireme?', options: Object.freeze([
      Object.freeze({ text: 'Public fleet silver plus the citizen’s pledge, divided by readied ships.', correct: true, feedback: 'Yes. Unit economics combines all relevant costs and relates them to one delivered outcome, making value easier to judge.' }),
      Object.freeze({ text: 'Only the public fleet allocation divided by ships.', correct: false, feedback: 'That leaves the citizen’s real contribution invisible. Both sources paid for the readied fleet.' }),
      Object.freeze({ text: 'The entire city tribute without counting ships.', correct: false, feedback: 'Works and the festival support other outcomes. Cost per trireme needs the fleet’s full cost and its ship count.' })
    ]) })
  ])
});

export const ROME_CONTENT = Object.freeze({
  id: ROME_ID,
  title: 'Rome, c. 58 CE',
  mentor: 'Aulus, customs clerk',
  invention: 'self-propelled-cart',
  pack: Object.freeze({ id: ROME_ID, title: 'Rome illustrations', bytes: 376330 }),
  art: Object.freeze({
    backdrop: 'assets/era-packs/rome/portico.webp?rev=v24',
    mentor: 'assets/era-packs/rome/clerk.webp?rev=v24',
    tableau: 'assets/era-packs/rome/toll-table.webp?rev=v24',
    alt: Object.freeze({
      backdrop: 'A Roman customs portico beside the Tiber, with cargo amphorae and a moored river boat in warm morning light.',
      mentor: 'Aulus, a fictional Roman customs clerk in a plain tunic and mantle, sits beside an open wax tablet under a portico.',
      tableau: 'A Roman customs worktable holds wax tablets, a rolled cargo docket, a stylus, and a sealed amphora beside a posted tariff.'
    })
  }),
  clues: Object.freeze([
    Object.freeze({ id: 'five-year-offer', title: 'The five-year promise', text: 'A contractor offers the treasury the same payment each year for five years, less the treasury’s annual oversight cost. The agreement binds all five years: the treasury cannot switch each year. Direct collection keeps that yearly choice, but receipts are estimates and collection has an annual cost. Compare net receipts over the same five years.' }),
    Object.freeze({ id: 'treasury-rule', title: 'The treasury’s rule', text: 'First subtract each plan’s annual cost. Direct collection is eligible only if every annual net estimate meets the posted treasury floor. Among eligible plans choose the larger five-year net total; on a tie, take the committed guarantee. An estimate is not a guarantee. Aulus points to the figures below: “Read the weak year as well as the sum.”' }),
    Object.freeze({ id: 'tariff-docket', title: 'The tariff and original dockets', text: 'The posted teaching tariff charges 2 sesterces per oil amphora, 3 per wool bale, and 1 per grain sack. Each numbered cargo docket describes one arrival, charged once. Match its quantity to the claim. A repeated docket is no second cargo; a clerk’s higher rate cannot replace the posted rate. The corrected charge is quantity × posted rate, and the refund is claimed charge minus corrected charge.' })
  ]),
  trial: Object.freeze({
    cases: Object.freeze([
      Object.freeze({ guarantee: 110, oversightCost: 10, directCost: 20, floor: 90, receipts: Object.freeze([130, 140, 135, 145, 150]), disputed: 0, duplicate: true }),
      Object.freeze({ guarantee: 115, oversightCost: 10, directCost: 20, floor: 90, receipts: Object.freeze([100, 150, 155, 160, 165]), disputed: 1, duplicate: false }),
      Object.freeze({ guarantee: 120, oversightCost: 10, directCost: 15, floor: 90, receipts: Object.freeze([110, 115, 120, 115, 125]), disputed: 2, duplicate: true }),
      Object.freeze({ guarantee: 105, oversightCost: 10, directCost: 15, floor: 85, receipts: Object.freeze([120, 115, 130, 125, 135]), disputed: 1, duplicate: true })
    ])
  }),
  hints: Object.freeze({
    investigate: Object.freeze({ nudge: 'Aulus has three records: an offer, a treasury rule, and the evidence behind the tolls.', hint: 'Study all three clues and compare their figures before preparing the customs account.', reveal: 'Record all three clues, then choose Prepare the customs account.' }),
    contract: Object.freeze({ nudge: 'A large total can hide a weak year. Both plans also have costs.', hint: 'Subtract annual costs, check every direct net estimate against the floor, then compare the eligible five-year net totals.' }),
    audit: Object.freeze({ nudge: 'A posted rule can be checked against an original cargo docket.', hint: 'Multiply each docket’s quantity by its posted rate. A duplicate docket records the same arrival twice; an inflated rate also breaks the tariff.' }),
    correction: Object.freeze({ nudge: 'Correct the charge for the actual cargo, rather than copying the claimed amount.', hint: 'Use only the original docket’s quantity times its posted rate. Subtract that result from the claimed amount to find the refund.' })
  }),
  failure: Object.freeze({
    'incomplete-plan': 'Aulus needs the five-year offer, the treasury’s rule, and the original cargo evidence before he can post an answerable account.',
    'contract-mismatch': 'The treasury’s rule checks each direct annual net estimate against the floor before comparing five-year net totals. Subtract both annual costs; a larger gross sum or a single strong year is insufficient.',
    'audit-mismatch': 'That row agrees with its original docket and the posted tariff. Find the row whose claimed charge exceeds quantity × posted rate; repeated marks do not prove a second arrival.',
    'correction-mismatch': 'The correction must charge the original cargo once at the posted tariff. Multiply the docket quantity by its rate; the excess belongs back with the merchant.',
    'unfinished-contract': 'You found the terms. Next compare five annual net estimates with the floor and compare both five-year net totals before accepting a commitment.',
    'unfinished-audit': 'You chose the plan from its terms. Next check each claimed toll against its original docket and the posted rate.',
    'unfinished-correction': 'You located the doubtful row. Next charge the original cargo once at its posted rate and return the excess.'
  }),
  debrief: Object.freeze([
    Object.freeze({ prompt: 'What did the five-year committed guarantee trade away?', options: Object.freeze([
      Object.freeze({ text: 'Yearly flexibility in exchange for predictable net receipts under the stated terms.', correct: true, feedback: 'Yes. The commitment fixes the treasury’s receipts and oversight cost for five years. Direct collection keeps yearly choice but leaves receipts uncertain. Neither plan is best in every case.' }),
      Object.freeze({ text: 'Every collection cost, without giving up any choice.', correct: false, feedback: 'The guarantee still has an oversight cost, and it binds five years. Cost certainty has terms and a loss of flexibility; it does not make administration free.' }),
      Object.freeze({ text: 'The right to inspect merchants’ charges.', correct: false, feedback: 'The treasury still audits the public tariff under either plan. A commitment does not excuse a duplicated docket or inflated charge.' })
    ]) }),
    Object.freeze({ prompt: 'Why compare both plans over five years after subtracting their costs?', options: Object.freeze([
      Object.freeze({ text: 'To compare net value on the same horizon while checking the annual floor.', correct: true, feedback: 'Exactly. Common periods and full costs make the alternatives comparable. The annual floor also exposes a weak year that a strong total can conceal.' }),
      Object.freeze({ text: 'Because the highest single year always pays for all future years.', correct: false, feedback: 'One strong year does not establish a five-year result or satisfy every year’s floor. Read every annual estimate and include costs.' }),
      Object.freeze({ text: 'Because a forecast becomes guaranteed when five numbers are added.', correct: false, feedback: 'Adding estimates does not remove uncertainty. The total is an expected result, while the guarantee depends on the contract’s stated terms.' })
    ]) }),
    Object.freeze({ prompt: 'What made the merchant’s correction defensible?', options: Object.freeze([
      Object.freeze({ text: 'The original docket’s quantity multiplied by the published tariff, counted once.', correct: true, feedback: 'Yes. Audit evidence connects actual cargo to an inspectable rate. The difference between the claim and that supported charge is the refund, regardless of the collection plan.' }),
      Object.freeze({ text: 'The contractor’s need to recover a larger profit.', correct: false, feedback: 'A contractor’s target cannot change the posted tariff. Actual cargo and the public rule determine this charge.' }),
      Object.freeze({ text: 'A second mark on the same docket proving a second cargo.', correct: false, feedback: 'A copied mark is not another arrival. Reconcile the original numbered docket before accepting a repeated charge.' })
    ]) })
  ])
});

export const ERAS = Object.freeze({
  [BABYLON_ID]: BABYLON_CONTENT,
  [EGYPT_ID]: EGYPT_CONTENT,
  [ATHENS_ID]: ATHENS_CONTENT,
  [ROME_ID]: ROME_CONTENT
});

function codexAct(id, label, title, eras) {
  const contents = eras.map(era => ERAS[era]);
  return Object.freeze({
    id, label, title, eras: Object.freeze(eras),
    pack: Object.freeze({ id, bytes: contents.reduce((total, { pack }) => total + pack.bytes, 0) }),
    files: Object.freeze(contents.flatMap(({ art }) => [art.backdrop, art.mentor, art.tableau]))
  });
}

export const CODEX_ACTS = Object.freeze({
  'act-one': codexAct('act-one', 'Act I', 'Seeing the ledger', [BABYLON_ID, EGYPT_ID, ATHENS_ID]),
  'act-two': codexAct('act-two', 'Act II', 'Bearing the cost', [ROME_ID])
});
