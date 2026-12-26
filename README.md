# 🎓 RPS Generator - AI Powered

Aplikasi web untuk menghasilkan **Rencana Pembelajaran Semester (RPS)** secara otomatis menggunakan AI melalui API [tokenizer.id](https://tokenizer.id/).

## ✨ Fitur

- 📝 Input metadata lengkap (Universitas, Fakultas, Prodi, Dosen, dll)
- 🎯 Input CPMK & Sub-CPMK dinamis
- 🤖 Generate 16 minggu pembelajaran dengan AI (GPT-4, Claude, Llama)
- 📊 Preview tabel RPS secara real-time
- 📥 Export ke Microsoft Word (.docx) dengan format UIN Bukittinggi
- 💾 API Key & Base URL tersimpan lokal di browser
- 🔌 Test koneksi API sebelum generate
- 🛡️ CORS Proxy untuk mengatasi error "Failed to fetch"
- 📱 Responsif untuk mobile & desktop

## 🚀 Cara Menggunakan

### 1. Dapatkan API Key
1. Daftar di [tokenizer.id](https://tokenizer.id/)
2. Top up saldo (mulai Rp10.000 via QRIS)
3. Buat API Key di dashboard

### 2. Jalankan Aplikasi

**Opsi A: Jalankan Lokal (Recommended)**
```bash
# Di folder project, jalankan:
python -m http.server 8000

# Lalu buka: http://localhost:8000