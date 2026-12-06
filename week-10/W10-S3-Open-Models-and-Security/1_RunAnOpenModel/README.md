# Exercise 1: Run an open model

20 minutes · individual or pairs

## User story

As a developer, I want to run a model on my own machine, so I can choose between privacy, cost and quality with evidence.

## Brief

Write chatOllama, which calls Ollama's chat API with clear errors, and the sizing functions that estimate memory and check a model fits.

Then pull two models and run the same triage prompt on both with compare.js.

## Acceptance criteria

- chatOllama posts to /api/chat with stream false
- It returns text, output tokens and milliseconds
- Clear errors for an unpulled model and for Ollama not running
- Memory estimates and fit checks match the tests
- Two models compared, with a recommendation

## Suggested steps

1. Install Ollama and pull a model
2. Write chatOllama
3. Write the sizing functions
4. Run the tests
5. Run compare.js and write your verdict

## Install Ollama

Download it from ollama.com (macOS, Windows or Linux), then:

```bash
ollama pull llama3.2:1b      # about 1.3 GB
ollama pull llama3.2:3b      # about 2 GB
ollama run llama3.2:3b       # chat in the terminal; /bye to quit
```

## Run it

```bash
npm install
npm test
npm run compare
npm run compare -- llama3.2:1b llama3.2:3b qwen2.5:7b
```

Note the speed and the quality of each answer, and how much memory your machine has. Which would you choose for a support triage feature, and why?
