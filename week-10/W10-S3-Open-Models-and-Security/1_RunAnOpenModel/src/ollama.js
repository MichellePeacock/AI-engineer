// Talk to a model running on your own machine through Ollama's HTTP API.
// Nothing leaves your computer, and there's no per-token bill.
//
// TODO 1: chatOllama({ model, messages, baseUrl = "http://localhost:11434", fetchImpl = fetch })
//   POST `${baseUrl}/api/chat` with JSON { model, messages, stream: false }
//   If fetch itself throws (nothing listening), throw new Error("Can't reach Ollama. Is it running? Try: ollama serve")
//   If the response isn't ok, throw new Error(`Ollama error ${res.status}: ${body.error}`)
//     (Ollama's error body is { error: "..." }, for example when the model hasn't been pulled)
//   Return { text: body.message.content, outputTokens: body.eval_count, ms: Math.round(body.total_duration / 1e6) }
//     (total_duration is in nanoseconds)
async function chatOllama({ model, messages, baseUrl = "http://localhost:11434", fetchImpl = fetch }) {
  throw new Error("Not implemented");
}

module.exports = { chatOllama };
