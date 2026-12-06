# Final project brief

Build and ship an AI solution that real users could rely on. Teams of three or four, weeks 11 and 12, demo day in Week 12, Session 3.

## Every project must have

1. **A full stack:** a React front end, your own API (REST or GraphQL) and a database (Postgres, Supabase or MongoDB)
2. **Authentication:** register, log in, log out, and users only see and change their own data
3. **At least one AI feature** built from first principles: RAG with citations, tool calling, an agent with human approval, or an MCP server. Costs and limits documented
4. **Security:** a threat model, the OWASP web and LLM top risks addressed, and no secrets in the repo
5. **Tests and CI:** tests for the API, the front end and the AI feature (with fake model clients), run on every pull request
6. **Deployment:** live on Render (or similar), loading without errors
7. **Teamwork:** issues, branches and reviewed pull requests, with balanced contributions

## Example ideas

Pick one, adapt one, or pitch your own.

| Idea | AI feature | Watch out for |
| --- | --- | --- |
| Course helper for a training provider | RAG over course material, with citations and "I don't know" | Copyright of the material; answers that do learners' work for them |
| Small business inbox assistant | Agent that drafts replies and books meetings, with approval | Prompt injection in emails; sending without approval |
| Recipe planner for a household | Tool calling to plan meals from what's in the fridge and a budget | Allergies are safety-critical: never trust the model alone |
| Charity volunteer matcher | Structured extraction from volunteer forms, then matching | Personal data and fairness in matching |
| IT helpdesk triage | Classification and routing, with an MCP server for the ticket system | Over-permissioned tools; leaking other users' tickets |

## Your own idea must

- Solve a real problem for a specific group of users
- Need AI for a good reason: say what would be worse without it
- Be buildable by your team in two weeks, with a clear minimum viable product
- Use only data you're allowed to use, with no real personal data in development

## Key dates

| When | What |
| --- | --- |
| W11-S1 | Teams, pitch and backlog |
| W11-S2 | Architecture, wireframes and threat model |
| W11-S3 | Repo scaffolded; data layer and API under way |
| W12-S1 | AI feature built and evaluated |
| W12-S2 | Tests, security review and deployment |
| W12-S3 | Demo day: presentation and explain-it check |
