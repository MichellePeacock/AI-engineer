// Same prompt, several local models. Pull them first, for example:
//   ollama pull llama3.2:1b && ollama pull llama3.2:3b && ollama pull qwen2.5:7b
const { chatOllama } = require("./src/ollama");

const models = process.argv.slice(2).length ? process.argv.slice(2) : ["llama3.2:1b", "llama3.2:3b"];
const prompt = "A customer writes: 'My order ORD-1002 hasn't arrived and it's been two weeks.' Classify the urgency as low, medium or high, and give a one-sentence reason.";

(async () => {
  for (const model of models) {
    try {
      const r = await chatOllama({ model, messages: [{ role: "user", content: prompt }] });
      console.log(`\n=== ${model}: ${r.outputTokens} tokens in ${r.ms} ms ===\n${r.text}`);
    } catch (err) {
      console.log(`\n=== ${model} ===\n${err.message}`);
    }
  }
})();
