const BARLEY_TABLET = ['Barley tablet with seal impressions · The Met', 'https://www.metmuseum.org/art/collection/search/329081'];
const WILBOUR_PAPYRUS = ['The Wilbour Papyrus · Brooklyn Museum', 'https://opencollection.brooklynmuseum.org/objects/152126'];
const TRIBUTE_LIST = ['Athenian Tribute List, 454/3 BCE · Attic Inscriptions Online', 'https://www.atticinscriptions.com/inscription/IGI3/259'];

export const CODEX_HISTORY = {
  'act-one': {
    title: 'What survives of an ancient ledger',
    text: 'Clay, papyrus, and stone preserve different kinds of evidence. A tablet from ancient Mesopotamia appears to record barley and carries an impression made by a rolled seal. An Egyptian papyrus records fields and assessments. The stone lists at Athens record the portion of tribute dedicated to Athena. Each object answers a different question about what people counted and why. The three game cases are fictional investigations inspired by records like these.',
    sources: [BARLEY_TABLET, WILBOUR_PAPYRUS, TRIBUTE_LIST]
  },
  'act-two': {
    title: 'A hill made from shipping jars',
    text: 'Rome’s Monte Testaccio grew from broken transport jars discarded near the river port. Some handles still bear stamped marks. Painted labels can record an exporter, the contents, or checks made along the way. A container could carry part of the record along with the cargo. Aulus’s docket and tariff are invented for the game.',
    sources: [['Monte Testaccio · Rome’s archaeological authority', 'https://sovraintendenzaroma.it/i_luoghi/roma_antica/monumenti/monte_testaccio']]
  },
  babylon: {
    title: 'A rule set in stone',
    text: 'At the top of Hammurabi’s basalt stele, the king stands before Shamash, a god associated with justice. Below the relief, cuneiform judgments describe specific cases and their consequences. The game pairs a disputed delivery record with a public lending rule. Nabu-etir, the deliveries, and the figures in this particular dispute are fictional.',
    sources: [['The Code of Hammurabi · Louvre', 'https://www.louvre.fr/en/the-code-of-hammurabi'], BARLEY_TABLET]
  },
  egypt: {
    title: 'Measuring fields on the Nile',
    text: 'The Wilbour Papyrus records the measurement and assessment of fields in Middle Egypt. Written around 1147 BCE, it is about 150 years later than Merit’s fictional Theban case. It shows the detail that could go into assessing agricultural land. The water readings, grain shares, and reserve rule in Merit’s case are invented.',
    sources: [WILBOUR_PAPYRUS]
  },
  athens: {
    title: 'One sixtieth for Athena',
    text: 'The earliest surviving Athenian tribute list begins in 454/3 BCE. Each entry records the one-sixtieth share dedicated to Athena, so the amounts carved in stone represent only a fraction of what the named communities paid. Mneson’s fleet budget, pledges, and cost per ship are fictional teaching figures.',
    sources: [TRIBUTE_LIST]
  },
  rome: {
    title: 'A port charge you could challenge',
    text: 'Tacitus describes complaints about tax collectors under Nero, along with orders to publish regulations and provide recourse against collectors. Polybius describes public contracts in the earlier Roman Republic. Aulus is fictional. The five-year terms, treasury rule, tariff, cargo, and every amount in his case are invented.',
    sources: [
      ['Tacitus, Annals 13.50–51', 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/13b%2A.html'],
      ['Polybius, Histories 6.17', 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6%2A.html']
    ]
  }
};
