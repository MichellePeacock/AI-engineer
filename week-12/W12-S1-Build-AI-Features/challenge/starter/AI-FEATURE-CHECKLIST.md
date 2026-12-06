# AI feature checklist

- [ ] The model is only called from the server, with the key in the environment
- [ ] Inputs validated and size-limited before any model call
- [ ] Structured output validated with zod (or an equivalent) before use
- [ ] Tools validate their inputs; write tools need human approval
- [ ] Untrusted content (documents, emails, web pages, tool results) is marked as data
- [ ] Model output rendered safely: no raw HTML, links allow-listed
- [ ] Timeouts, retries for 429 and 529, and a friendly fallback
- [ ] Per-user rate limit or daily budget; spend limit set in the console
- [ ] Usage and cost logged per request, without personal data
- [ ] At least 10 evaluation cases, run before and after every prompt change, with the scores recorded
- [ ] Tests use fake model clients and run in CI
