# Week 7 rubric: Group project, part 1 (the back end)

Rubric checkpoint 3. Marked out of 100. The team mark is adjusted for each member by their visible contribution.

## Planning and decisions: 15%

- ADR-001 considers at least two options and justifies the choice from the data and users
- Threat model with at least five risks and their controls
- API contract complete: requests, responses, errors and access rules

## API and data: 25%

- Every contract operation implemented, and the deployed API matches the contract
- Sensible data model with relationships and constraints or validation
- Correct status codes or GraphQL error codes

## Security: 20%

- Passwords hashed; JWT secret from the environment
- Logged-in and ownership checks on every protected operation, tested
- Server-side validation; parameterised or sanitised queries; no secrets in the repo

## Testing and CI: 20%

- Tests for every operation, including auth and ownership failures
- CI runs on every pull request and passes on main
- Branch protection on main

## Teamwork: 10%

- Issues, branches and reviewed pull requests for all work
- Review comments that are specific and useful
- Each member has authored and reviewed pull requests

## Explain-it check: 10%

- Each member explains a part of the back end they didn't write
