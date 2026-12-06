# AI feature design

## What it does

## Pattern

RAG / tool calling / agent / MCP server, and why this one.

## Inputs and outputs

- Input:
- Output (as a JSON schema if structured):

## Prompts

Where the system prompt lives in the repo, and its R-T-C-F-C parts.

## Tools (if any)

| Tool | Read or write? | Needs approval? | Input validation |
| --- | --- | --- | --- |
| | | | |

## Model choice

Which model and why. What would change if you used a smaller or local model?

## Failure modes

| What goes wrong | What the user sees | How we detect it |
| --- | --- | --- |
| The model is slow or down | | |
| The answer is wrong or made up | | |
| Someone tries prompt injection | | |
| Costs spike | | |

## Cost estimate

Fill in `cost-inputs.json` and run `npm run cost`. Paste the result here, with your assumptions.

## Evaluation plan

How you'll know it works: at least 10 test cases, written before the feature is finished.
