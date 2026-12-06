# automated-pr-review Specification

## Purpose
Define the repository-owned CodeRabbit policy and the optional review workflow for local checkouts of The Maestro's Secret.

## Requirements

### Requirement: Repository-owned CodeRabbit review policy

The repository SHALL contain a root `.coderabbit.yaml` that uses CodeRabbit's version 2 schema. It SHALL provide path-specific guidance on material correctness, security, privacy, accessibility, offline cache behavior, deterministic game state, and OpenSpec evidence.

#### Scenario: Review guidance follows game boundaries

- **GIVEN** a contributor runs a CLI review from the checkout
- **WHEN** the review includes browser runtime, Worker, service worker, OpenSpec, tests, workflow, or documentation files
- **THEN** the repository policy provides guidance appropriate to those paths.

### Requirement: CodeRabbit review is optional

The repository SHALL disable automatic CodeRabbit pull-request reviews. Contributors MAY run the CodeRabbit CLI from their checkout. The project checks SHALL run without a CodeRabbit GitHub App installation or CLI sign-in.

#### Scenario: Contributor skips the optional review

- **GIVEN** the contributor has no CodeRabbit CLI sign-in and the repository has no CodeRabbit GitHub App installation
- **WHEN** the contributor runs the project checks
- **THEN** the checks run without CodeRabbit service access.

### Requirement: Local review and configuration validation are documented

The README SHALL show how to start an optional CodeRabbit CLI review and how to validate the configuration locally without CodeRabbit credentials or network access.

#### Scenario: Contributor validates configuration locally

- **WHEN** a contributor runs the documented configuration check on malformed YAML, an enabled automatic review policy, or altered required path guidance
- **THEN** the check fails locally without calling CodeRabbit.
