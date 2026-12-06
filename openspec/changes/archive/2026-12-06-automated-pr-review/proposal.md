# Change: optional CodeRabbit CLI review

## Why

Contributors can use CodeRabbit for a second pass on local changes. The project keeps its review guidance in the repository so the CLI can use it without a GitHub App installation.

## What changes

- Keep the root `.coderabbit.yaml` and its path-specific guidance.
- Disable automatic pull-request reviews in the repository policy.
- Document the optional CLI review and the credential-free configuration check in the README.

## Capabilities

- **automated-pr-review** records the repository's CodeRabbit policy and the optional CLI workflow.

## Impact

- The existing local checks and GitHub Actions remain the merge gates. The CLI needs a CodeRabbit sign-in and sends selected changes to CodeRabbit when a contributor chooses to run it.
- Game runtime, saves, and deployment are unaffected.

## Rollback

Revert the policy and documentation together. A revert requires no migration of player data or deployed assets.
