# Design: optional CodeRabbit CLI review

## Repository policy

The CLI can discover `.coderabbit.yaml` in the repository root. Its path instructions cover browser JavaScript and HTML, the service worker, the optional guidance Worker, OpenSpec, tests, workflows, and the README. `reviews.auto_review.enabled` is `false`, and contributors start reviews from their checkout when needed.

## Validation and fallback

The Ruby/Psych check verifies that automatic review is disabled and required path guidance is present. It reads a local YAML file and needs no CodeRabbit credentials or network access. The project's local checks and GitHub Actions work without the CLI or a GitHub App installation.

## Security and privacy

The CLI requires its own sign-in. A review sends the selected Git changes to CodeRabbit, so contributors should check the diff for credentials and private data first. The policy runs outside the game and has no access to player data.
