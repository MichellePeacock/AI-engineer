# Exercise 2: ADR and contract

20 minutes · individual or pairs

## User story

As a team, we want our key decisions and API agreed and written down, so we can build in parallel without clashing.

## Brief

Choose your project from the brief. Write ADR-001 for your database and API style, including a ten-minute threat model, and API-CONTRACT.md for every endpoint or operation.

Then turn the contract into issues on a project board, each assigned to someone.

## Acceptance criteria

- ADR-001 committed, with at least two options considered and the reason for the choice
- At least five risks with controls in the threat model section
- API-CONTRACT.md covers every operation: request, response, errors and access rule
- Issues created for every operation, assigned and on a project board
- All changes merged through reviewed pull requests

## Suggested steps

1. Agree the project idea
2. Write the ADR together, then the threat model
3. Write the contract
4. Create and assign the issues
5. Merge everything through pull requests

## Files

- `PROJECT-BRIEF.md`: three project options, or propose your own
- `ADR-TEMPLATE.md`: copy to `docs/adr/ADR-001-database-and-api.md`
- `API-CONTRACT-TEMPLATE.md`: copy to `docs/API-CONTRACT.md`
