# Maintainer guide

The Maestro's Secret uses vanilla browser modules and local save data. The GitHub Pages workflow publishes the static game. The optional Cloudflare Worker can reword an authored hint through a validated request. Game progression, hints, and saves work with the Worker disabled.

## Verify the game

Use Node.js 22 or newer and install the browser-test dependencies.

```bash
npm ci
npx playwright install chromium
npm run check
npm test
npm run test:browser
npm run test:a11y
git diff --check
openspec validate temporal-finops-expedition --strict
openspec validate responsive-investigative-surface --strict
openspec validate installable-offline-web-app --strict
ruby scripts/check-coderabbit-config.rb
```

Use the recorded scenarios for [Florence controls and viewport coverage](../openspec/changes/responsive-investigative-surface/validation.md), [offline launch and save recovery](../openspec/changes/installable-offline-web-app/validation.md), and [expedition validation](../openspec/changes/temporal-finops-expedition/validation.md). The [implementation order](../openspec/IMPLEMENTATION_ORDER.md) links each release prerequisite to its evidence.

The [CodeRabbit policy](../.coderabbit.yaml) applies to ready-for-review pull requests into `dev` and `main` when the GitHub App is installed. GitHub CI and the recorded manual checks are separate gates.

### Check the playable levels

| Level | Release check |
| --- | --- |
| Florence mystery | Open the film on a first run and replay it from the title. Enter the workshop with **Begin Exploring**. Finish the mystery and confirm **Enter the Codex Rationum** opens the timeline. |
| Act I · Babylon | Reconcile the grain delivery and silver charge. Record Leonardo's debrief and confirm the anemometer appears. |
| Act I · Egypt | Use the flood record to forecast the harvest and budget a reserve. Record the debrief and confirm the aerial screw appears. |
| Act I · Athens | Allocate tribute, assign a citizen pledge, and calculate the cost per ship. Record the debrief and confirm the ornithopter appears. |
| Act II · Rome | Confirm Act II stays locked with one Act I folio and opens with two. Finish the contract comparison and toll audit. Record Leonardo's debrief and confirm the cart alcove and earned film appear. |

Check the roster on the Pages landing page against the Occhio del Tempo timeline. Keep Champagne Fairs, Florence in 1494, and The Age to Come in the planned roster. [Player-facing level guide](../README.md#the-codex-rationum)

## Optional AI guidance

By default, the empty endpoint in [`js/runtime-config.js`](../js/runtime-config.js) selects authored guidance.

1. Deploy [`workers/maestro-guide.js`](../workers/maestro-guide.js) with Cloudflare Wrangler.
2. Store `OPENAI_API_KEY` as a Worker secret. Keep it out of repository files.
3. Set `ALLOWED_ORIGIN` to the published Pages origin. Keep the five-requests-per-minute binding from [`wrangler.toml`](../wrangler.toml), use an account-unique `namespace_id`, and configure an edge rate limit for `POST /api/maestro-guide`. The Worker requires both the origin and rate-limit binding when an AI key is configured.
4. Set `MAESTRO_GUIDE_ENDPOINT` in [`js/runtime-config.js`](../js/runtime-config.js) to the public Worker URL ending in `/api/maestro-guide`.

Clear the endpoint or disable the Worker to return to authored guidance.

## Promote to GitHub Pages

GitHub Pages uses **Settings → Pages → Source → GitHub Actions**. The [Pages workflow](../.github/workflows/jekyll-gh-pages.yml) runs the game and accessibility checks before building and publishing `main`. Its manual trigger can republish the current `main` after Pages is re-enabled.

Before approving a promotion, check the [expedition release evidence](../openspec/changes/temporal-finops-expedition/validation.md) and the [offline release evidence](../openspec/changes/installable-offline-web-app/validation.md). After deployment, open the public [home page](https://djm81.github.io/ancient-secrets/) and launch the game in a fresh browser session. Check an existing chronicle and confirm that the update waits for **Restart with new version**.

For an update rehearsal, load the previous release with cacheable HTML and save progress. Serve the candidate at the same origin. Accept **Restart with new version**, then reopen offline and confirm the candidate loads the save. The worker installs the landing and game pages with `cache: 'reload'` so it receives the latest HTML. Keep the shell cache, lifecycle import, and worker URL revisions in sync. Verify a v6 save with an Act I folio migrates while the original key is retained. Finish Rome offline and reopen the saved cart.

**Cache Act I illustrations in this browser** caches nine illustrations for Babylon, Egypt, and Athens, totaling 1,067,531 bytes. **Cache Act II illustrations in this browser** caches three Rome illustrations, totaling 376,330 bytes. Keep optional artwork outside `CORE_ASSETS`.

For the iPhone audio check, turn off Silent Mode and verify media volume in Control Center. Accept the update in the Home Screen app while connected. Close it in the app switcher, disable the network, reopen from its icon, and listen for the soundtrack after tapping **Continue Chronicle**. Record audible playback separately from saved progress and VoiceOver speech.

The v30 shell precaches six ensemble loops, about 2.5 MB in total. Check that the selected recording starts on each arrival, continues through the trial and debrief, and stops when the player returns to Florence. Leave enough time on a station for the recording to loop. [Track credits and remastering](../assets/audio/codex/CREDITS.md)

The v31 shell adds **Lanterns of Florence**. After an offline launch, check that it plays when entering Florence, continues as the player changes rooms and enters the Codex workshop, and returns after leaving an act for Leonardo’s workshop. [Track credits and remastering](../assets/audio/codex/CREDITS.md#the-maestros-secret--lanterns-of-florence)

The v32 shell adds Rome's optional arrival and earned debrief films. Serve the MP4 files under `assets/cinematics/rome/` from the same origin. Keep them outside the shell and Act II illustration caches. The films use the existing workshop and Rome illustrations and have no audio track so the game’s soundtrack and mute control apply. Verify that opening Rome requests no MP4 until the player opens its film, that closing the disclosure pauses playback, and that both disclosures show the cached workshop still and transcript after an offline playback failure. Return to the non-film version with a new shell revision and the same save key.

The v33 shell adds the Florence opening film to first-run orientation. Serve its MP4 and WebVTT from the game origin and keep them outside the core cache. Verify **Begin Exploring** is available during playback, returning players can resume directly, and title replay leaves their chronicle intact. Check playback and captions, reduced motion, and the transcript and still on a cold offline launch. During the film, the game’s background score is silent. Verify that the Florence theme is audible again after entering the workshop. [Opening film credits](../assets/cinematics/florence/CREDITS.md)

The v34 shell refreshes the root entry page and caches its workshop still. Check the play link, engineering links, and displayed station roster at desktop and phone widths. Keep the listed stations aligned with the current Codex menu. A rollback can restore the earlier landing content with a new shell revision while retaining the same save key.

The v35 shell lets the browser request cinematics and captions directly from Pages, including when a service worker controls the game. The v36 shell creates a new Florence video player on each opening and adds English captions once playback starts. The v37 shell preserves playback preferences across replays and starts the workshop soundtrack on the next activating input after Escape. Use **Restart with new version** if prompted, then reload once so v37 controls the page. On iPhone Safari, use **Watch Opening Film**, confirm playback and seeking, and check the English captions. On a fresh visit after the shell has cached, turn off the network before opening the film and verify the still and transcript. To roll back the bypass, remove the cinematic exception and publish a new shell revision with the same save key.

Rome uses save version 7 with its own `maestros-secret:chronicle:v7` key; readers also accept v6, v5, and the original legacy key. If an expedition needs to be hidden, publish a forward fix that retains the version 7 save reader and stored progress. Increment the app-shell revision so installed clients get the fix through the restart prompt.
