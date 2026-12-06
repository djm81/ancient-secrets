## 1. Specification and failing evidence

- [x] 1.1 Add proposal, design, review-policy specification, and validation matrix.
- [x] 1.2 Record the missing-configuration failing contract check in `TDD_EVIDENCE.md`.

## 2. Implementation

- [x] 2.1 Add `.coderabbit.yaml`, adapted for this static game rather than copied verbatim from the source repository.
- [x] 2.2 Add README review-operating-model and local validation instructions.

## 3. Verification

- [x] 3.1 Record passing YAML and path-policy contract evidence.
- [x] 3.2 Run `npm run check`, `npm test`, `git diff --check`, and the documented local contract check.
- [x] 3.3 Inspect the changed configuration and README diff; record the result in `validation.md`.

## 4. Optional CLI review

- [x] Replace the hosted review requirement with optional CLI review in the proposal, design, and specification.
- [x] Verify the local checker rejects enabled automatic review and preserves required path guidance.
- [x] Document CLI review, its sign-in and diff handling, and the credential-free configuration check.
- [x] Record passing evidence and run strict OpenSpec validation.
