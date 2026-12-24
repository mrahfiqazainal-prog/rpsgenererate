# Generator RPS
1. Upload semua isi folder ini (termasuk folder `api`) ke repository GitHub.
2. Di Vercel: Add New > Project > pilih repository > Framework "Other".
3. Settings > Environment Variables, isi:
   - TOKENIZER_API_KEY = token dari tokenizer.id
   - APP_PASSWORD = kata sandi buatan Anda
   - TOKENIZER_MODEL = nama model (lihat dashboard tokenizer.id)
4. Deploy (atau Redeploy bila variabel baru ditambahkan).

Jangan menulis token di file mana pun yang diunggah ke GitHub.
