// Real embeddings from Voyage AI (the provider Anthropic recommends). Needs VOYAGE_API_KEY.
// voyage-4-lite returns 1024 numbers per text by default.
async function voyageEmbed(texts, { apiKey = process.env.VOYAGE_API_KEY, model = "voyage-4-lite", inputType = "document", fetchImpl = fetch } = {}) {
  if (!apiKey) throw new Error("VOYAGE_API_KEY is not set");
  const res = await fetchImpl("https://api.voyageai.com/v1/embeddings", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ input: texts, model, input_type: inputType }),
  });
  if (!res.ok) throw new Error(`Voyage error ${res.status}`);
  const body = await res.json();
  return body.data.map((d) => d.embedding);
}

module.exports = { voyageEmbed };
