# Threat model

Use STRIDE for the whole system and the OWASP Top 10 for LLMs for the AI feature.
Categories: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service,
Elevation of privilege, or LLM01 to LLM10. Likelihood and impact are Low, Medium or High.
Every threat links to the issue that adds its control. The EX row is an example: delete it when you're done.

| ID | Component | Threat | Category | Likelihood | Impact | Control | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EX | AI assistant | A document in the knowledge base tells the model to reveal other users' data | LLM01 | Medium | High | Retrieved text wrapped as data; retrieval filtered by user id; no tools that read other users' data | #0 |

## Trust boundaries

Where does data cross from untrusted to trusted? (The browser, uploaded files, retrieved documents, model output, tool results, third-party APIs.)

## Accepted risks

Risks you've decided not to fix, and why.
