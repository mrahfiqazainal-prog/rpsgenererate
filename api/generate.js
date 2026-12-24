export default async function handler(req, res) {
  const { TOKENIZER_API_KEY: key, APP_PASSWORD: pass, TOKENIZER_MODEL } = process.env;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Gunakan POST' });
  if (!key || !pass) return res.status(500).json({ error: 'Environment variable belum diisi di Vercel' });
  const { password, prompt, model, list } = req.body || {};
  if (password !== pass) return res.status(401).json({ error: 'Kata sandi salah' });
  const base = 'https://tokenizer.id/v1';
  const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  try {
    const r = await fetch(base + (list ? '/models' : '/chat/completions'), list ? { headers } : {
      method: 'POST', headers,
      body: JSON.stringify({ model: model || TOKENIZER_MODEL, temperature: 0.4, max_tokens: 6000,
        messages: [{ role: 'system', content: 'Anda ahli kurikulum OBE. Jawab HANYA JSON valid, bahasa Indonesia.' },
                   { role: 'user', content: prompt }] })
    });
    res.status(r.status).send(await r.text());
  } catch (e) { res.status(502).json({ error: e.message }); }
}
