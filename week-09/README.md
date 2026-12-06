# Week 9: Models from first principles

AI Professional Solutions Engineer · Step8Up Academy

| Session | Topic | Exercise folders |
| --- | --- | --- |
| W9-S1 | LLMs and prompting | 1_TokenBudget, 2_PromptBuilder, 3_RedactBeforeYouSend |
| W9-S2 | Calling models from code | 1_FirstCall, 2_StructuredExtraction, 3_ToolCalling |
| W9-S3 | Embeddings and RAG | 1_SimilarityByHand, 2_IngestPgvector, 3_AnswerWithSources |

**Weekly challenge:** a RAG assistant over a real dataset. See `W9-S3-Embeddings-and-RAG/challenge`.

**Security spotlight this week:** what you send to a provider, keys and spend limits, personal data in prompts, validating model output and tool inputs, and poisoned documents in RAG.

**AI use from this week:** AI coding tools are now allowed. You must be able to explain, test and defend every change they make, and every challenge needs a short AI usage note.

**Requirements:** Node.js 22 or newer. An Anthropic API key from platform.claude.com with a small amount of credit, and a spend limit set. Postgres with the pgvector extension (or a Supabase project) for Session 3. Optional: a Voyage AI key for real embeddings.

**Tests never call the real API.** They use a fake client, so `npm test` works with no key and no cost.
