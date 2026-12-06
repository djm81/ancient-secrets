# The Maestro's Secret

**Leonardo is missing. His workshop is full of clues.**

Florence, 1503. Leonardo da Vinci sends for you to help with a study that spans centuries. You arrive to find an empty workshop and a note written backwards. Search the room, test the objects in your satchel, and find out what he was looking for.

**[Play in your browser](https://djm81.github.io/ancient-secrets/maestros-secret.html)** · **[Run locally](#run-locally)** · [See the expeditions](#the-codex-rationum)

[![The baker offers a loaf in Florence, with the Duomo behind her and dialogue choices beside her](docs/screenshots/florence-baker.webp)](https://djm81.github.io/ancient-secrets/maestros-secret.html)

## A mystery in Florence

On your first adventure, *A Summons to Florence* introduces Leonardo's letter through a cloth merchant's account. Choose **Begin Exploring** to go straight to the workshop. Use **Watch Opening Film** on the title screen to replay the film. The film streams on demand, and a still and transcript are available offline.

Examine hotspots, collect useful objects, and decipher the clues they leave behind. Your route can change when you begin another chronicle. Optional curiosities are tucked into the city, and the conversations you have along the way shape the finale.

Open the **Casebook** if you prefer a list of nearby actions. Field Notes keep track of useful observations, and **Maestro's Guidance** offers a nudge when you want one. The game saves in your browser and includes keyboard controls, high contrast, and reduced motion. You can play without an account or an AI service.

For offline play, add the game to your Home Screen and open it once while connected. **Lanterns of Florence** plays through the Florence adventure and Leonardo’s Codex workshop. Use the **♪** control to toggle the soundtrack.

When an update is ready, choose **Restart with new version** while connected before your next offline session.

![Leonardo's candlelit workshop with the Casebook open beside the easel, flying machine, and workbench](docs/screenshots/florence-workshop.webp)

## The Codex Rationum

After the Florence finale, choose **Enter the Codex Rationum**. The Occhio del Tempo timeline leads to the expeditions. Pass a trial and record Leonardo's debrief to recover its folio and reveal an invention in the workshop. You can repeat the debrief to improve your best recorded mastery.

### Act I · Seeing the ledger

You can visit Babylon, Egypt, and Athens in any order. Recover any two of their folios to unlock Rome. You can return for the third Act I folio later.

| Station | Investigation | Workshop reward |
| --- | --- | --- |
| Babylon, c. 1750 BCE | Compare the jar seals with the grain ledger and check a silver charge against the legal cap. | Anemometer |
| Egypt, c. 1300 BCE | In *The Measure of the River*, use Nile flood records to forecast the harvest and plan a reserve for a lean year. | Aerial screw |
| Athens, c. 447 BCE | In *The Price of an Oar*, allocate tribute, assign a citizen to cover the fleet's funding gap, and calculate the cost per readied trireme. | Ornithopter |

| Babylon | Egypt | Athens |
| :--- | :--- | :--- |
| [![A Babylonian storehouse and its investigation cards](docs/screenshots/babylon-expedition.webp)](docs/screenshots/babylon-expedition.webp) | [![Merit at the Theban granary and Egypt's investigation cards](docs/screenshots/egypt-expedition.webp)](docs/screenshots/egypt-expedition.webp) | [![Mneson overlooking the harbor of Piraeus and Athens' investigation cards](docs/screenshots/athens-expedition.webp)](docs/screenshots/athens-expedition.webp) |

### Act II · Bearing the cost

**Rome, c. 58 CE.** In *The Price of a Promise*, compare a five-year guarantee with annual direct collection. Then use the original cargo docket and posted tariff to correct a merchant's toll. Pass the trial and record the debrief to unlock the self-propelled cart.

Open **Watch Rome’s arrival film** during the investigation. The cart alcove offers **Watch the earned debrief film** once you earn it. Both films stream on demand and have offline transcripts.

The roadmap lists Champagne Fairs and Florence in 1494 as future Act II stations and The Age to Come as the planned Act III destination. [Implementation order](openspec/IMPLEMENTATION_ORDER.md)

### Sound, art, and sources

Each act and station has an arrival sound and an ensemble soundtrack that plays offline. Use the note button to control the music. While connected, choose **Cache Act I illustrations in this browser** or **Cache Act II illustrations in this browser** on the act page. The artwork stays available offline in that browser. [Soundtrack credits](assets/audio/codex/CREDITS.md)

The historical settings introduce ideas from the FinOps Framework through fictional cases and amounts. Expand **Historical note and sources** in the game to see how each case draws on artifacts and written records. [FinOps Framework](https://www.finops.org/framework/) · [Babylon art notes](assets/eras/babylon/ART_MANIFEST.md) · [Egypt art notes](assets/era-packs/egypt/ART_MANIFEST.md) · [Athens art notes](assets/era-packs/athens/ART_MANIFEST.md) · [Rome art notes](assets/era-packs/rome/ART_MANIFEST.md)

## Run locally

Clone the repository and serve it with Python 3.

```bash
git clone https://github.com/djm81/ancient-secrets.git
cd ancient-secrets
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [The Maestro's Secret on localhost](http://127.0.0.1:8000/maestros-secret.html). This also works when GitHub Pages is unavailable.

## For contributors

- [Maintainer guide](docs/MAINTAINER_GUIDE.md) covers verification, optional AI guidance, and Pages promotion.
- [Project rationale and status](docs/VALUE_PROPOSITION.md) explains the static game, the guidance boundary, and what is planned.
- [Expedition validation](openspec/changes/temporal-finops-expedition/validation.md) records the tested game paths and outstanding device evidence.

### Optional CodeRabbit review

CodeRabbit review is optional. To review local changes for a pull request targeting `dev`, run this command from the repository root after signing in to the CodeRabbit CLI.

```bash
coderabbit review --base dev
```

The CLI reads `.coderabbit.yaml` for the project's review guidance and sends the selected diff to CodeRabbit. Check the diff for credentials and private data first. The regular checks in the [maintainer guide](docs/MAINTAINER_GUIDE.md#verify-the-game) run without the CLI or GitHub App.

[CodeRabbit CLI setup and sign-in](https://docs.coderabbit.ai/cli#getting-started)

### Validate the CodeRabbit configuration

With Ruby installed, run this command from the repository root.

```bash
ruby scripts/check-coderabbit-config.rb
```

The check prints `CodeRabbit review-policy contract valid` when the YAML and required policy settings pass. It runs locally without credentials or network access.
