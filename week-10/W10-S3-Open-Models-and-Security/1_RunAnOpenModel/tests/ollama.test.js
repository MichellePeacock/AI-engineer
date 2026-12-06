const { chatOllama } = require("../src/ollama");
const { estimateMemoryGB, fitsOn } = require("../src/sizing");

const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

describe("chatOllama", () => {
  test("posts to the chat endpoint without streaming", async () => {
    const fetchImpl = jest.fn(async () => reply({ message: { role: "assistant", content: "High." }, eval_count: 12, total_duration: 2_400_000_000 }));
    const r = await chatOllama({ model: "llama3.2:3b", messages: [{ role: "user", content: "Hi" }], fetchImpl });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("http://localhost:11434/api/chat");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ model: "llama3.2:3b", messages: [{ role: "user", content: "Hi" }], stream: false });
    expect(r).toEqual({ text: "High.", outputTokens: 12, ms: 2400 });
  });

  test("explains when the model hasn't been pulled", async () => {
    const fetchImpl = async () => reply({ error: "model \"qwen2.5:7b\" not found, try pulling it first" }, 404);
    await expect(chatOllama({ model: "qwen2.5:7b", messages: [], fetchImpl })).rejects.toThrow(/Ollama error 404: model "qwen2.5:7b" not found/);
  });

  test("explains when Ollama isn't running", async () => {
    const fetchImpl = async () => { throw new TypeError("fetch failed"); };
    await expect(chatOllama({ model: "m", messages: [], fetchImpl })).rejects.toThrow("Can't reach Ollama. Is it running? Try: ollama serve");
  });

  test("can talk to Ollama on another machine", async () => {
    const fetchImpl = jest.fn(async () => reply({ message: { content: "ok" }, eval_count: 1, total_duration: 1e6 }));
    await chatOllama({ model: "m", messages: [], baseUrl: "http://gpu-box:11434", fetchImpl });
    expect(fetchImpl.mock.calls[0][0]).toBe("http://gpu-box:11434/api/chat");
  });
});

describe("sizing", () => {
  test.each([[7, 4, 4.2], [7, 16, 16.8], [70, 4, 42], [1, 8, 1.2], [3, 4, 1.8]])("%iB at %i bits needs about %d GB", (p, bits, gb) => {
    expect(estimateMemoryGB(p, bits)).toBe(gb);
  });

  test("leaves a quarter of the RAM free", () => {
    expect(fitsOn(7, 4, 8)).toBe(true);
    expect(fitsOn(7, 16, 16)).toBe(false);
    expect(fitsOn(70, 4, 32)).toBe(false);
    expect(fitsOn(70, 4, 64)).toBe(true);
  });
});
