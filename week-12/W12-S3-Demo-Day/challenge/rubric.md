# Final project rubric

Rubric checkpoint 5. Group project, marked out of 100. The team mark is adjusted for each member by their visible contribution and their own explain-it answers.

## Technical criteria: 20%

- A React front end, your own REST or GraphQL API, and a database, working together
- Authentication with login, logout and registration; users only see and change their own data
- Tests for the API, front end and AI feature (with fake model clients), run in CI on every pull request

## AI integration: 20%

- At least one of RAG with citations, tool calling, an agent with human approval, or an MCP server, working end to end
- Resilient calls: timeouts, retries and a fallback; validated output
- An evaluation set of at least 10 cases with a recorded score history
- Costs and limits documented: cost per request and per month, budgets or rate limits

## Security: 15%

- A threat model with controls in place and tested for the high risks
- The OWASP Top 10 and OWASP Top 10 for LLMs addressed in SECURITY-REVIEW.md, with evidence
- Red-team results recorded; no high scanner findings; no secrets in the repo or its history

## Deployment: 10%

- Live URL that loads without errors; deep links work; demo accounts provided
- Environment variables and secrets set on the host, not in the repo

## Repository quality: 10%

- README with description, screenshot, live links and setup steps; docs/ complete
- Sensible structure and naming, readable code, and descriptive commit messages

## Explain-it check and presentation: 15%

- A clear ten-minute presentation from the template, with a live demo, in which every member speaks
- Every member explains parts of the project they didn't write, including AI-written code, accurately and in their own words

## Collaboration: 10%

- Issues, branches and reviewed pull requests for all work
- No major disparities in contributions between members; meaningful review comments
