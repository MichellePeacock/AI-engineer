# Architecture

## System diagram

GitHub renders Mermaid diagrams. Edit this one to match your project, and mark the trust boundaries.

```mermaid
flowchart LR
  user([User's browser]) -->|HTTPS| client[React app on Render]
  client -->|HTTPS + JWT| api[Express API on Render]
  api --> db[(Postgres + pgvector)]
  api -->|server-side key| llm[Claude API]
  api -->|embeddings| voyage[Voyage AI]
```

## Components

| Component | Technology | Hosting | Owner |
| --- | --- | --- | --- |
| | | | |

## Decisions

Link each architecture decision record in `docs/adr/` (use the Week 7 template):

- ADR-001: database and API style
- ADR-002: the AI pattern and model
- ADR-003:

## Data flow for the main user journey

1.
2.
3.
