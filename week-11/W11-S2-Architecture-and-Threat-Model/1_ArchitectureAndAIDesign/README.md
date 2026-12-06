# Exercise 1: Architecture and AI design

20 minutes · individual or pairs

## User story

As a team, we want our architecture and AI design written down, so we build the same thing and can explain it at demo day.

## Brief

Draw your system in ARCHITECTURE.md with trust boundaries, and record your key decisions as ADRs.

Fill in AI-DESIGN.md, including failure modes, then estimate the monthly cost for three models with npm run cost.

## Acceptance criteria

- A Mermaid diagram with every component and trust boundary
- ADRs for the stack and the AI pattern and model
- AI-DESIGN.md with tools, failure modes and an evaluation plan
- A cost estimate for three models, with assumptions
- Merged through a pull request

## Suggested steps

1. Draw the diagram
2. Write the ADRs
3. Design the AI feature
4. Estimate costs
5. Merge

## Files

- `ARCHITECTURE.md`: system diagram (Mermaid), components and data flow
- `AI-DESIGN.md`: the AI feature's design, failure modes and evaluation plan
- `cost-inputs.json` and `npm run cost`: estimate the monthly cost for three models

```bash
npm install
npm test
npm run cost
```
