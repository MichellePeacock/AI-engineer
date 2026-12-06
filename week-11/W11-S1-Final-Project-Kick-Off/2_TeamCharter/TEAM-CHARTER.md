# Team charter

## Team and roles

Everyone builds features. Roles add a responsibility on top, not instead.

| Name | Role | Also responsible for |
| --- | --- | --- |
| | Product lead | The backlog, priorities, the demo story |
| | Front-end lead | React app, UX, accessibility |
| | Back-end lead | API, database, auth |
| | AI and security lead | The AI feature, evaluations, threat model, security review |

## How we work

- Stand-up: when, where, and how long (keep it under 15 minutes)
- Where we talk:
- Where the work lives: GitHub issues on a project board
- Branches: `feature/<issue>-<short-name>`; every change through a reviewed pull request
- Reviews: within ... hours of being asked
- AI tools: allowed; every pull request with significant AI help includes an AI usage note

## Definition of done

A story is done when:

- [ ] Its acceptance criteria pass, with tests
- [ ] CI is green and a teammate has approved the pull request
- [ ] It's deployed and checked on the live site
- [ ] The person who wrote it can explain every line

## When things go wrong

- If someone is stuck for more than an hour, they ask
- If someone misses a commitment, we talk about it at stand-up, then with the trainer if it continues
- Disagreements about the stack: decide in 15 minutes and record it in an ADR

## Signed

(Each member adds their name and the date.)
