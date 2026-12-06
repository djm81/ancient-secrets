# Validation matrix: automated-pr-review

| Requirement | Evidence type | Evidence | Status |
|---|---|---|---|
| Repository-owned CodeRabbit review policy | local YAML parse and content inspection | 2026-08-02 — Ruby/Psych parsed `.coderabbit.yaml`; inspected instructions cover runtime, HTML, service worker, optional Worker, OpenSpec, tests, workflows, and README without Python/CLI assumptions. | passed |
| Automatic review covers `dev` and excludes drafts | checked-in Ruby/YAML contract + negative fixtures | 2026-08-02 22:28 CEST — `ruby scripts/check-coderabbit-config.rb` and `tests/coderabbit-config.test.js` assert `enabled: true`, `^dev$`, `^main$`, `drafts: false`, incremental review, no pause, and required non-empty guidance for every configured policy path. | passed |
| Local configuration contract is documented | README inspection and checked-in command | 2026-08-02 21:50 CEST — README invokes the same credential-free `ruby scripts/check-coderabbit-config.rb` contract. | passed |

On 6 December 2026, the README's Verify section listed the Ruby prerequisite, command, and expected output. Running the documented command printed `CodeRabbit review-policy contract valid`. `npm run check`, all 66 unit tests, strict validation of `automated-pr-review`, and `git diff --check` passed.

## Manual/service follow-up

After CodeRabbit is installed for the GitHub repository, open or update a non-draft pull request targeting `dev` and confirm its review/check appears. PR #24 had green GitHub CI and an independent browser review on 2 December 2026. A hosted CodeRabbit review remained unverified. [Independent review evidence](https://github.com/djm81/ancient-secrets/pull/24#issuecomment-7343219617)

On 6 December 2026, the latest merged pull requests targeting `dev` were [PR #23](https://github.com/djm81/ancient-secrets/pull/23) and [PR #24](https://github.com/djm81/ancient-secrets/pull/24). Their checks and discussion contain GitHub CI and maintainer evidence. Hosted CodeRabbit review remains unverified. The README's [For contributors section](../../../README.md#validate-the-coderabbit-configuration) now includes the command alongside the [maintainer guide](../../../docs/MAINTAINER_GUIDE.md#verify-the-game).
