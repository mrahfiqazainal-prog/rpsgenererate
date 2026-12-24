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

    const candidates = [model, "gpt-6.1-sol", "gpt-6-sol"].filter(
      (m, idx, arr) => m && arr.indexOf(m) === idx
    );
    if (candidates.length === 0) candidates.push("gpt-6.2-sol");

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    let lastStatus = 500;
    let lastText = "";

    for (let mIdx = 0; mIdx < candidates.length; mIdx++) {
      const currentModel = candidates[mIdx];

      for (let attempt = 0; attempt <= 2; attempt++) {
        const upstream = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: currentModel,
            temperature,
            messages
          })
        });

        const text = await upstream.text();
        lastStatus = upstream.status;
        lastText = text;

        if (upstream.ok) {
          res.status(200);
          res.setHeader("Content-Type", "application/json");
          return res.send(text);
        }

        const isRateLimit =
          upstream.status === 429 || /rate_limit|rate limit/i.test(text);

        if (isRateLimit && attempt < 2) {
          await sleep((attempt + 1) * 2500);
          continue;
        }

        if (isRateLimit && mIdx < candidates.length - 1) {
          await sleep(1500);
          break;
        }

        res.status(upstream.status);
        res.setHeader("Content-Type", "application/json");
        return res.send(text);
      }
    }

    res.status(lastStatus || 429);
    res.setHeader("Content-Type", "application/json");
    return res.send(lastText || '{"error":{"message":"upstream provider rate limit exceeded","type":"rate_limit_error"}}');
  } catch (err) {
    return res.status(500).json({ error: err.message || "Proxy error" });
  }
}
