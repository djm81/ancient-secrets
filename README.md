# The Maestro's Secret

**Leonardo is missing. His workshop is full of clues.**

Florence, 1503. Leonardo da Vinci sends for you to help with a study that spans centuries. You arrive to find an empty workshop and a note written backwards. Search the room, test the objects in your satchel, and find out what he was looking for.

**[Play in your browser](https://djm81.github.io/ancient-secrets/maestros-secret.html)** · **[Run locally](#run-locally)** · [See the expeditions](#the-codex-rationum)

[![The baker offers a loaf in Florence, with the Duomo behind her and dialogue choices beside her](docs/screenshots/florence-baker.webp)](https://djm81.github.io/ancient-secrets/maestros-secret.html)

## A mystery in Florence

The opening film introduces Leonardo’s summons through a cloth merchant’s question about cost and value. Watch it on your first adventure or replay it from the title. **Begin Exploring** lets you go straight to the workshop, and a still and transcript are available offline. The film streams on demand.

Examine hotspots, collect useful objects, and decipher the clues they leave behind. Your route can change when you begin another chronicle. Optional curiosities are tucked into the city, and the conversations you have along the way shape the finale.

Open the **Casebook** if you prefer a list of nearby actions. Field Notes keep track of useful observations, and **Maestro's Guidance** offers a nudge when you want one. The game saves in your browser and includes keyboard controls, high contrast, and reduced motion. You can play without an account or an AI service.

For offline play, add the game to your Home Screen and open it once while connected. **Lanterns of Florence** plays through the Florence adventure and Leonardo’s Codex workshop. Use the **♪** control to toggle the soundtrack.

When an update is ready, choose **Restart with new version** while connected before your next offline session.

![Leonardo's candlelit workshop with the Casebook open beside the easel, flying machine, and workbench](docs/screenshots/florence-workshop.webp)

## The Codex Rationum

After the Florence finale, choose **Enter the Codex Rationum**. Use the Occhio del Tempo timeline to travel to **Act I** for Babylon, Egypt, or Athens, or to **Act II** for Rome once it opens. In each investigation you gather evidence, make a plan, and see what your decisions cost the people who depend on them.

Each act and station has its own arrival sound and a [research-informed ensemble soundtrack](assets/audio/codex/CREDITS.md). The tracks play offline and carry through the trial and debrief. Use the note button in the Codex’s upper-right corner to control the music. Expand **Historical note and sources** to see how artifacts and written records relate to each fictional case.

| Babylon | Egypt | Athens |
| :--- | :--- | :--- |
| [![A Babylonian storehouse and its investigation cards](docs/screenshots/babylon-expedition.webp)](docs/screenshots/babylon-expedition.webp) | [![Merit at the Theban granary and Egypt's investigation cards](docs/screenshots/egypt-expedition.webp)](docs/screenshots/egypt-expedition.webp) | [![Mneson overlooking the harbor of Piraeus and Athens' investigation cards](docs/screenshots/athens-expedition.webp)](docs/screenshots/athens-expedition.webp) |
| The tablet disagrees with the seals. Find the entry you can defend. | **The Measure of the River.** Read the Nile and leave enough grain for a hard year. | **The Price of an Oar.** Divide the city's silver and account for what it takes to ready the fleet. |

Each recovered folio opens one of Leonardo's inventions. In the debrief, choose one answer per question and see what makes the answer work. You can retry the quiz and keep your best recorded mastery. After any two Act I folios, Rome opens in Act II. The Price of a Promise compares a five-year commitment with annual direct collection, then audits a merchant’s toll against its original docket and posted tariff. Recover its folio to uncover the self-propelled cart. The other Act II destinations and final act remain planned. [Implementation status](openspec/IMPLEMENTATION_ORDER.md)

Each act has one **Cache Act illustrations in this browser** control. Use it while connected to keep that act's illustrations available offline in the same browser.

In Rome, you can watch a short arrival film before studying the clues. Recover Rome’s folio to watch Leonardo’s film in the cart alcove. Both films stream on demand and have transcripts you can read offline.

The expeditions use historical settings to teach ideas from the [FinOps Foundation's FinOps Framework](https://www.finops.org/framework/). The cases use fictional scenarios and amounts. [Babylon art notes](assets/eras/babylon/ART_MANIFEST.md) · [Egypt art notes](assets/era-packs/egypt/ART_MANIFEST.md) · [Athens art notes](assets/era-packs/athens/ART_MANIFEST.md) · [Rome art notes](assets/era-packs/rome/ART_MANIFEST.md)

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
