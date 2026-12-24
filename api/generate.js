export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { targetUrl, apiKey, model, temperature = 0.4, messages } = req.body || {};
    const endpoint = targetUrl || "https://tokenizer.id/v1/chat/completions";

    if (!apiKey) {
      return res.status(400).json({ error: "API key is required" });
    }

    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model: model || 'gpt-6.2-sol', temperature, messages })
    });

    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", "application/json");
    return res.send(text);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Proxy error" });
  }
}
