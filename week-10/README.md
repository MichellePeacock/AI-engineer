# Week 10: Agents, open models and security

AI Professional Solutions Engineer · Step8Up Academy

| Session | Topic | Exercise folders |
| --- | --- | --- |
| W10-S1 | Claude Code under the hood | 1_ClaudeMdForARepo, 2_TestFirstWithClaude, 3_ReviewClaudesDiff |
| W10-S2 | Agents and MCP | 1_AgentLoop, 2_BuildAnMcpServer, 3_WriteASkill |
| W10-S3 | Open models and security | 1_RunAnOpenModel, 2_PhishingOrNot, 3_PromptInjectionLab |

**Weekly challenge and rubric checkpoint 4:** the AI build. See `W10-S3-Open-Models-and-Security/challenge`.

**Security spotlight this week:** reviewing AI-generated code, tool permissions, human approval, MCP supply chain, the OWASP Top 10 for web apps and for LLMs, CSRF, phishing, prompt injection and exfiltration.

**AI use:** AI coding tools are in play. Every change must be explained, tested and defended, and the checkpoint has a weighted explain-it check.

**Requirements:** Node.js 22 or newer; Claude Code installed and signed in; an Anthropic API key with a spend limit; Ollama with at least one small model pulled (for example `ollama pull llama3.2:1b`) for Session 3.

**Tests never call a real model.** They use fake clients, so `npm test` works offline with no key.
