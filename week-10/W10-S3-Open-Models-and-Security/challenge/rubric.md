# Week 10 rubric: Checkpoint 4, the AI build

Rubric checkpoint 4. Individual. Marked out of 100.

## AI functionality: 25%

- Tool calling or an MCP server works end to end, with clear tool descriptions and validated inputs
- If RAG: retrieval, citations and refusals work; if an agent: it completes its goal and stops for the right reasons
- Structured output or validation wherever model output drives the code

## Human approval and guard rails: 20%

- Every action that changes data or leaves the system needs approval, and declining is handled
- Turn limit and budget or rate limit; keys only on the server; input size limits

## Security review: 20%

- SECURITY-REVIEW.md covers all ten OWASP LLM risks, with evidence for those that apply
- Automated tests for at least one injection attempt and one exfiltration attempt
- Untrusted content marked, output rendered safely, least privilege for tools

## Code quality and testing: 15%

- Tests run without a real API key (fake clients), and pass in CI
- Readable structure; no secrets in the repo or its history

## Explain-it check: 20%

- The learner explains the loop or pipeline, one tool, one defence and one design trade-off, in their own words
- The AI usage note is honest and specific, and the learner can explain code that AI tools wrote
