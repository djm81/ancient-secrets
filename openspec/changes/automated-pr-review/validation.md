# Validation matrix: automated-pr-review

Evidence recorded on 6 December 2026.

| Requirement | Evidence | Status |
|---|---|---|
| Repository-owned CodeRabbit review policy | The Ruby checker parsed `.coderabbit.yaml` and verified required guidance for each path. The unit test rejected changed service-worker guidance. | Passed |
| CodeRabbit review is optional | The Ruby checker required `reviews.auto_review.enabled: false`. The unit test rejected `enabled: true`. `npm run check` and all 67 unit tests passed. The GitHub Actions workflows have no CodeRabbit step. | Passed |
| Local review and configuration validation are documented | README inspection confirmed the CLI command, sign-in, diff handling, and separate Ruby check. The CLI syntax was verified against the [CodeRabbit CLI documentation](https://docs.coderabbit.ai/cli#local-review). Running the Ruby command printed `CodeRabbit review-policy contract valid`. The unit tests rejected malformed YAML and policy violations locally. | Passed |

`openspec validate automated-pr-review --type change --strict --no-interactive` and `git diff --check` passed. A live CodeRabbit review is optional and was not needed for this change.
