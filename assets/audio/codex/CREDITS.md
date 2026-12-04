# The Codex Rationum soundtrack

Six original Suno instrumentals were produced for the game under a Pro subscription on 4 December 2026. Each loop uses the second of the two takes selected by the project maintainer. The act themes bridge several settings and belong to the fictional Codex. The station themes take their cues from surviving objects and scholarship, with original melodies and arrangements.

| Destination | Arrangement | Source excerpt (seconds) | Research |
| --- | --- | --- | --- |
| Act I · Hands That Count | Plucked strings, wood taps, chime, and flute answer | 2.135–52.665 | [Louvre-Lens exhibition on music in antiquity](https://www.louvre.fr/louvreplus/video-presentation-de-l-exposition-musiques-echos-de-l-antiquite) |
| Act II · What the Port Owes | Low winds, hand percussion, and a distant horn | 1.433–52.364 | [Study of the pipes from Pompeii](https://www.mdpi.com/2571-9408/7/5/121) |
| Babylon · Clay and Barley | Plucked strings in open intervals and a muted frame-drum pulse | 1.068–49.948 | [Old Babylonian string-tuning text](https://doi.org/10.1017/S0021088900000735) and [Larsa musician plaque](https://collections.louvre.fr/ark:/53355/cl010119268) |
| Egypt · The Nile’s Measure | Flute-led phrases with harp-like plucks and a light rattle | 3.114–55.784 | [Berlin’s musical archaeology project](https://www.smb.museum/en/museums-institutions/ethnologisches-museum/collection-research/research/musicking-in-ancient-egypt/) and [The Met’s sistrum](https://www.metmuseum.org/art/collection/search/553814) |
| Athens · Between the Oars | Lyre-like strings and overlapping reed lines | 0.363–55.617 | [Austrian Academy’s aulos research](https://www.oeaw.ac.at/kal/agm/aulos/index.htm) and [Oxford’s work on Greek melody and metre](https://ora.ox.ac.uk/bookmarks/uuid%3A67b893a1-ed38-4e81-8e40-2b582e341e55) |
| Rome · Dockets at the Quay | Rounded brass calls over lower winds and a walking pulse | 1.520–54.691 | [The Met’s Pompeii cornu reproduction](https://www.metmuseum.org/art/collection/search/501667) and [study of Roman tibiae](https://www.mdpi.com/2571-9408/7/5/121) |

The recorded tracks are bundled with the offline shell. To remaster a loop from its authorized download, run `node scripts/loop-codex-track.mjs input.mp3 output.mp3 start-seconds end-seconds` with FFmpeg on the path. The script blends the end into the approach to the selected opening beat and targets −21 LUFS before encoding. See [Suno’s paid-plan usage rights](https://help.suno.com/en/articles/9601665).

## The Maestro’s Secret · Lanterns of Florence

The second Suno take of **Lanterns of Florence** is the shared theme for the base adventure and Leonardo’s Codex workshop, Ledger of Mastery, and invention alcoves. The original lute-led ensemble takes inspiration from [Spinacino’s 1507 lute print](https://jbc.bj.uj.edu.pl/dlibra/publication/304486). The game uses a loop from 0.818 to 55.768 seconds. The recording was created under a Pro subscription on 4 December 2026 and is included in the offline shell.
