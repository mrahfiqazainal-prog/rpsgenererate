// ============ STATE ============
let cpmkCount = 0;
let subCpmkCount = 0;
let generatedData = null;

// ============ INIT ============
window.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('tokenizer_api_key');
    const savedBaseUrl = localStorage.getItem('tokenizer_base_url');
    const savedProxy = localStorage.getItem('tokenizer_use_proxy');

    if (savedKey) document.getElementById('apiKey').value = savedKey;
    if (savedBaseUrl) document.getElementById('baseUrl').value = savedBaseUrl;
    if (savedProxy === 'true') document.getElementById('useProxy').checked = true;

    addCPMK();
    addSubCPMK();

    document.getElementById('apiKey').addEventListener('change', (e) => {
        localStorage.setItem('tokenizer_api_key', e.target.value);
    });
    document.getElementById('baseUrl').addEventListener('change', (e) => {
        localStorage.setItem('tokenizer_base_url', e.target.value);
    });
    document.getElementById('useProxy').addEventListener('change', (e) => {
        localStorage.setItem('tokenizer_use_proxy', e.target.checked);
    });
});

// ============ DYNAMIC INPUTS ============
function addCPMK() {
    cpmkCount++;
    const container = document.getElementById('cpmkList');
    const div = document.createElement('div');
    div.className = 'item-row';
    div.innerHTML = `
        <span class="item-number">CPMK ${cpmkCount}</span>
        <input type="text" placeholder="Contoh: Mengaudit antarmuka platform digital UMKM...">
        <button class="btn-remove" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(div);
}

function addSubCPMK() {
    subCpmkCount++;
    const container = document.getElementById('subCpmkList');
    const div = document.createElement('div');
    div.className = 'item-row';
    div.innerHTML = `
        <span class="item-number">Sub ${subCpmkCount}</span>
        <input type="text" placeholder="Contoh: Menjelaskan prinsip dasar UX...">
        <button class="btn-remove" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(div);
}

// ============ SAMPLE DATA ============
function loadSample() {
    document.getElementById('namaMK').value = 'UI & UX';
    document.getElementById('kodeMK').value = '38.2.07.06';
    document.getElementById('sks').value = '2';
    document.getElementById('semester').value = 'III (Ganjil)';
    document.getElementById('prodi').value = 'Bisnis Digital';
    document.getElementById('dosenPengembang').value = 'Muhammad Rahfiqa Zainal, M.Kom';
    document.getElementById('koordinator').value = 'Era Sonita, M.Sc';
    document.getElementById('gkm').value = 'Indika Juang Putra, MBA';
    document.getElementById('kaprodi').value = 'Rusydi Fauzan, MM';
    document.getElementById('deskripsi').value = 'Mata kuliah ini membekali mahasiswa dengan kemampuan merancang dan mengimplementasikan antarmuka pengguna (UI) dan pengalaman pengguna (UX) yang berpusat pada manusia untuk platform digital UMKM.';

    document.getElementById('cpmkList').innerHTML = '';
    cpmkCount = 0;
    const sampleCPMK = [
        'Mengaudit antarmuka platform digital UMKM saat ini dari sisi pengalaman pengguna (user experience).',
        'Membuat rancangan visual (wireframe) yang intuitif untuk meningkatkan konversi penjualan di web/aplikasi.',
        'Mengimplementasikan desain responsif menggunakan elemen HTML/CSS yang ramah pengguna.',
        'Merumuskan strategi desain yang berpusat pada manusia (human-centered design) untuk loyalitas pelanggan.'
    ];
    sampleCPMK.forEach((cpmk) => {
        addCPMK();
    });
    document.querySelectorAll('#cpmkList input').forEach((input, i) => {
        if (sampleCPMK[i]) input.value = sampleCPMK[i];
    });

    document.getElementById('subCpmkList').innerHTML = '';
    subCpmkCount = 0;
    const sampleSubCPMK = [
        'Menjelaskan prinsip-prinsip dasar User Experience (UX) dan 10 Heuristic Evaluation untuk platform digital.',
        'Melakukan User Research sederhana untuk memahami perilaku dan kesulitan pelanggan UMKM.',
        'Mengidentifikasi "pain points" pada antarmuka UMKM saat ini dan menyusun laporan audit UX.',
        'Menerapkan prinsip Information Architecture (IA) untuk menyusun alur navigasi.',
        'Membuat Low-Fidelity wireframe untuk merancang tata letak elemen strategis.',
        'Mengembangkan High-Fidelity prototype yang interaktif.',
        'Menggunakan teknik Flexbox dan CSS Grid untuk tata letak adaptif.',
        'Menerapkan prinsip aksesibilitas web (WCAG).',
        'Mentransformasikan rancangan visual menjadi kode HTML/CSS.',
        'Merumuskan strategi "Emotional Design" untuk brand UMKM.',
        'Menganalisis kaitan UX dengan retensi dan loyalitas pelanggan.',
        'Menyusun artikel portofolio di LinkedIn.'
    ];
    sampleSubCPMK.forEach(() => {
        addSubCPMK();
    });
    document.querySelectorAll('#subCpmkList input').forEach((input, i) => {
        if (sampleSubCPMK[i]) input.value = sampleSubCPMK[i];
    });

    showStatus('✅ Contoh data UI & UX berhasil dimuat!', 'success');
}

// ============ TEST CONNECTION ============
async function testConnection() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const baseUrl = document.getElementById('baseUrl').value.trim().replace(/\/$/, '');
    const useProxy = document.getElementById('useProxy').checked;
    const model = document.getElementById('model').value;

    if (!apiKey) {
        showStatus('❌ API Key wajib diisi dulu!', 'error');
        return;
    }

    showStatus('🔄 Menguji koneksi ke API...\nBase URL: ' + baseUrl + '\nModel: ' + model, 'loading');

    let endpointUrl = `${baseUrl}/chat/completions`;
    if (useProxy) {
        endpointUrl = `https://corsproxy.io/?${encodeURIComponent(endpointUrl)}`;
    }

    try {
        const response = await fetch(endpointUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [{ role: 'user', content: 'Balas dengan "OK" saja.' }],
                max_tokens: 10
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`HTTP ${response.status}: ${err}`);
        }

        const data = await response.json();
        console.log('✅ Test response:', data);
        showStatus(`✅ Koneksi BERHASIL!\nModel: ${model}\nResponse: ${data.choices[0].message.content}`, 'success');
    } catch (error) {
        console.error('Test error:', error);
        let msg = error.message;
        if (msg.includes('Failed to fetch')) {
            msg = 'Gagal terhubung. Coba:\n1. Centang "Gunakan CORS Proxy"\n2. Cek Base URL di dashboard tokenizer.id\n3. Pastikan internet stabil';
        }
        showStatus(`❌ Gagal: ${msg}`, 'error');
    }
}

// ============ GENERATE RPS ============
async function generateRPS() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const baseUrl = document.getElementById('baseUrl').value.trim().replace(/\/$/, '');
    const useProxy = document.getElementById('useProxy').checked;

    if (!apiKey) {
        showStatus('❌ API Key wajib diisi!', 'error');
        return;
    }

    const namaMK = document.getElementById('namaMK').value.trim();
    if (!namaMK) {
        showStatus('❌ Nama Mata Kuliah wajib diisi!', 'error');
        return;
    }

    const cpmkList = Array.from(document.querySelectorAll('#cpmkList input'))
        .map(i => i.value.trim()).filter(v => v);
    
    const subCpmkList = Array.from(document.querySelectorAll('#subCpmkList input'))
        .map(i => i.value.trim()).filter(v => v);

    if (cpmkList.length === 0 || subCpmkList.length === 0) {
        showStatus('❌ CPMK dan Sub-CPMK wajib diisi minimal 1!', 'error');
        return;
    }

    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    btn.textContent = '⏳ Generating...';
    showStatus('🔄 Mengirim permintaan ke AI... Mohon tunggu 30-90 detik.', 'loading');

    const prompt = buildPrompt(namaMK, cpmkList, subCpmkList);
    const model = document.getElementById('model').value;

    let endpointUrl = `${baseUrl}/chat/completions`;
    if (useProxy) {
        endpointUrl = `https://corsproxy.io/?${encodeURIComponent(endpointUrl)}`;
    }

    try {
        const response = await fetch(endpointUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    { role: 'system', content: 'Anda adalah ahli kurikulum pendidikan tinggi Indonesia. Selalu respon dalam format JSON yang valid, tanpa markdown, tanpa penjelasan tambahan.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            let errorDetail = '';
            try {
                const errData = await response.json();
                errorDetail = errData.error?.message || JSON.stringify(errData);
            } catch {
                errorDetail = await response.text();
            }
            throw new Error(`HTTP ${response.status}: ${errorDetail}`);
        }

        const data = await response.json();
        console.log('✅ Response dari AI:', data);
        
        const content = data.choices[0].message.content;
        
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (!jsonMatch) throw new Error('AI tidak mengembalikan format JSON. Response: ' + content.substring(0, 300));
        
        generatedData = JSON.parse(jsonMatch[0]);
        renderTable(generatedData);
        
        document.getElementById('downloadBtn').disabled = false;
        document.getElementById('resultSection').style.display = 'block';
        showStatus(`✅ RPS berhasil di-generate! (${generatedData.length} minggu)\nSilakan scroll ke bawah untuk preview, lalu klik "Download Word".`, 'success');
        
    } catch (error) {
        console.error('Error detail:', error);
        let errorMsg = error.message;
        
        if (error.message.includes('Failed to fetch')) {
            errorMsg = '🚫 Gagal terhubung ke API.\n\nKemungkinan penyebab:\n1. CORS diblokir → Centang "Gunakan CORS Proxy"\n2. Base URL salah → Cek di dashboard tokenizer.id\n3. Koneksi internet terputus';
        } else if (error.message.includes('401')) {
            errorMsg = '🔑 API Key tidak valid. Cek kembali di dashboard tokenizer.id';
        } else if (error.message.includes('404')) {
            errorMsg = '🔍 Model atau endpoint tidak ditemukan. Cek Base URL dan nama model.';
        } else if (error.message.includes('429')) {
            errorMsg = '⏳ Rate limit tercapai atau saldo habis. Top up dulu di tokenizer.id';
        }
        
        showStatus(`❌ ${errorMsg}`, 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = '🚀 Generate RPS dengan AI';
    }
}

function buildPrompt(namaMK, cpmkList, subCpmkList) {
    const cpmkText = cpmkList.map((c, i) => `CPMK ${i+1}: ${c}`).join('\n');
    const subCpmkText = subCpmkList.map((s, i) => `Sub-CPMK ${i+1}: ${s}`).join('\n');

    return `Anda adalah dosen ahli yang menyusun RPS (Rencana Pembelajaran Semester) untuk 16 pertemuan.

Mata Kuliah: ${namaMK}

CPMK:
${cpmkText}

Sub-CPMK:
${subCpmkText}

Tugas: Susun 16 minggu pembelajaran dengan ketentuan:
- Minggu 8 = UTS (Ujian Tengah Semester)
- Minggu 16 = UAS (Ujian Akhir Semester)
- Minggu 7 dan 15 = Review/Persiapan Ujian
- Minggu lainnya = materi berdasarkan Sub-CPMK secara berurutan dan logis
- Total bobot = 100% (UTS 30%, UAS 30%, sisanya dibagi ke minggu lain)
- Indikator: 2-3 poin per minggu
- Materi: 2-3 topik per minggu
- Metode: 2-3 metode (contoh: Project Based Learning, Diskusi, Demonstrasi)
- Pengalaman Belajar: 2-3 aktivitas
- Penilaian: sebutkan Kriteria dan Bentuk
- Referensi: gunakan [1], [2], dst atau "-"

KEMBALIKAN HANYA dalam format JSON Array (tanpa markdown, tanpa penjelasan):
[
  {
    "minggu": 1,
    "sub_cpmk": "Sub-CPMK 1: [teks sub-cpmk]",
    "indikator": "1. ...\n2. ...",
    "materi": "- Topik 1\n- Topik 2",
    "metode": "1. Metode A\n2. Metode B",
    "pengalaman": "1. Aktivitas 1\n2. Aktivitas 2",
    "penilaian": "Kriteria: ...\nBentuk: ...",
    "referensi": "[1], [2]",
    "bobot": "3%"
  }
]

Untuk UTS (minggu 8): isi sub_cpmk dengan "UJIAN TENGAH SEMESTER (UTS)", materi dengan jenis ujian, bobot "30%".
Untuk UAS (minggu 16): isi sub_cpmk dengan "UJIAN AKHIR SEMESTER (UAS)", materi dengan jenis ujian, bobot "30%".`;
}

// ============ RENDER TABLE ============
function renderTable(data) {
    const tbody = document.getElementById('rpsTableBody');
    tbody.innerHTML = '';
    
    data.forEach(row => {
        const tr = document.createElement('tr');
        const isUTSUAS = row.minggu === 8 || row.minggu === 16 || 
                         (row.sub_cpmk && (row.sub_cpmk.includes('UTS') || row.sub_cpmk.includes('UAS')));
        if (isUTSUAS) tr.className = 'uts-uas';
        
        tr.innerHTML = `
            <td><strong>${row.minggu}</strong></td>
            <td>${escapeHtml(row.sub_cpmk || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.indikator || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.materi || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.metode || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.pengalaman || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.penilaian || '').replace(/\n/g, '<br>')}</td>
            <td>${escapeHtml(row.referensi || '')}</td>
            <td><strong>${escapeHtml(row.bobot || '')}</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============ DOWNLOAD WORD ============
async function downloadWord() {
    if (!generatedData) return;

    showStatus('📝 Membuat file Word...', 'loading');

    try {
        const { Document, Packer, Paragraph, Table, TableRow, TableCell, 
                TextRun, WidthType, AlignmentType, BorderStyle } = docx;

        const universitas = document.getElementById('universitas').value;
        const fakultas = document.getElementById('fakultas').value;
        const prodi = document.getElementById('prodi').value;
        const namaMK = document.getElementById('namaMK').value;
        const kodeMK = document.getElementById('kodeMK').value;
        const sks = document.getElementById('sks').value;
        const semester = document.getElementById('semester').value;
        const tanggal = document.getElementById('tanggal').value;
        const dosenPengembang = document.getElementById('dosenPengembang').value;
        const koordinator = document.getElementById('koordinator').value;
        const gkm = document.getElementById('gkm').value;
        const kaprodi = document.getElementById('kaprodi').value;
        const deskripsi = document.getElementById('deskripsi').value;

        const cpmkList = Array.from(document.querySelectorAll('#cpmkList input'))
            .map(i => i.value.trim()).filter(v => v);
        const subCpmkList = Array.from(document.querySelectorAll('#subCpmkList input'))
            .map(i => i.value.trim()).filter(v => v);

        const tglFormat = tanggal ? new Date(tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';

        // Header Identitas MK
        const identitasTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                createHeaderRow('Mata Kuliah', namaMK),
                createHeaderRow('Kode Mata Kuliah', kodeMK),
                createHeaderRow('Bobot (SKS)', sks),
                createHeaderRow('Semester', semester),
                createHeaderRow('Tanggal Penyusunan', tglFormat),
            ]
        });

        // Otorisasi
        const otorisasiTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                new TableRow({
                    children: ['Dosen Pengembang RPS', 'Koordinator Rumpun Ilmu', 'Gugus Kendali Mutu', 'Ketua Program Studi']
                        .map(h => new TableCell({
                            children: [new Paragraph({
                                children: [new TextRun({ text: h, bold: true, size: 18 })],
                                alignment: AlignmentType.CENTER
                            })],
                            shading: { fill: 'F0F4FF' }
                        }))
                }),
                new TableRow({
                    children: [dosenPengembang, koordinator, gkm, kaprodi]
                        .map(v => new TableCell({
                            children: [new Paragraph({
                                children: [new TextRun({ text: v, size: 18 })],
                                alignment: AlignmentType.CENTER
                            })]
                        }))
                })
            ]
        });

        // CPMK Table
        const cpmkRows = cpmkList.map((c, i) => new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: `CPMK ${i+1}`, bold: true, size: 18 })] })],
                    width: { size: 15, type: WidthType.PERCENTAGE },
                    shading: { fill: 'F0F4FF' }
                }),
                new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: c, size: 18 })] })],
                    width: { size: 85, type: WidthType.PERCENTAGE }
                })
            ]
        }));

        const cpmkTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: cpmkRows
        });

        // Sub-CPMK Table
        const subCpmkRows = subCpmkList.map((s, i) => new TableRow({
            children: [
                new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: `Sub-CPMK ${i+1}`, bold: true, size: 18 })] })],
                    width: { size: 15, type: WidthType.PERCENTAGE },
                    shading: { fill: 'F0F4FF' }
                }),
                new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: s, size: 18 })] })],
                    width: { size: 85, type: WidthType.PERCENTAGE }
                })
            ]
        }));

        const subCpmkTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: subCpmkRows
        });

        // Main RPS Table (16 Minggu)
        const headers = ['Mg', 'Sub-CPMK', 'Indikator', 'Materi', 'Metode', 'Pengalaman Belajar', 'Penilaian', 'Ref', 'Bobot'];
        const headerRow = new TableRow({
            tableHeader: true,
            children: headers.map(h => new TableCell({
                children: [new Paragraph({
                    children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 16 })],
                    alignment: AlignmentType.CENTER
                })],
                shading: { fill: '667EEA' }
            }))
        });

        const dataRows = generatedData.map(row => {
            const isUTSUAS = row.minggu === 8 || row.minggu === 16;
            const values = [
                String(row.minggu), row.sub_cpmk, row.indikator, row.materi, 
                row.metode, row.pengalaman, row.penilaian, row.referensi, row.bobot
            ];
            return new TableRow({
                children: values.map((val, i) => new TableCell({
                    children: [new Paragraph({
                        children: [new TextRun({ 
                            text: String(val || ''), 
                            size: 16,
                            bold: isUTSUAS && (i === 0 || i === 8)
                        })],
                        alignment: i === 0 || i === 8 ? AlignmentType.CENTER : AlignmentType.LEFT
                    })],
                    shading: isUTSUAS ? { fill: 'FEF3C7' } : undefined
                }))
            });
        });

        const rpsTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [headerRow, ...dataRows]
        });

        const doc = new Document({
            sections: [{
                properties: { 
                    page: { 
                        margin: { top: 720, bottom: 720, left: 720, right: 720 },
                        size: { orientation: 'landscape' }
                    } 
                },
                children: [
                    // Header Universitas
                    new Paragraph({
                        children: [new TextRun({ text: universitas, bold: true, size: 24 })],
                        alignment: AlignmentType.CENTER
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: fakultas, size: 20 })],
                        alignment: AlignmentType.CENTER
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: `PROGRAM STUDI ${prodi}`, bold: true, size: 20 })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 300 }
                    }),
                    // Judul
                    new Paragraph({
                        children: [new TextRun({ text: 'RENCANA PEMBELAJARAN SEMESTER (RPS)', bold: true, size: 28 })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 300 }
                    }),
                    // Identitas
                    identitasTable,
                    new Paragraph({ children: [] }),
                    // Otorisasi
                    new Paragraph({
                        children: [new TextRun({ text: 'OTORISASI', bold: true, size: 20 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    otorisasiTable,
                    new Paragraph({ children: [] }),
                    // CPMK
                    new Paragraph({
                        children: [new TextRun({ text: 'CAPAIAN PEMBELAJARAN MATA KULIAH (CPMK)', bold: true, size: 20 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    cpmkTable,
                    new Paragraph({ children: [] }),
                    // Sub-CPMK
                    new Paragraph({
                        children: [new TextRun({ text: 'KEMAMPUAN AKHIR TIAP TAHAPAN BELAJAR (SUB-CPMK)', bold: true, size: 20 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    subCpmkTable,
                    new Paragraph({ children: [] }),
                    // Deskripsi
                    new Paragraph({
                        children: [new TextRun({ text: 'DESKRIPSI MATA KULIAH', bold: true, size: 20 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: deskripsi, size: 18 })],
                        spacing: { after: 200 }
                    }),
                    // Tabel 16 Minggu
                    new Paragraph({
                        children: [new TextRun({ text: 'RENCANA PEMBELAJARAN MINGGUAN', bold: true, size: 20 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    rpsTable,
                    new Paragraph({
                        children: [new TextRun({ 
                            text: `\n\nDibuat otomatis dengan AI pada ${new Date().toLocaleDateString('id-ID')}`, 
                            italics: true, size: 16, color: '888888' 
                        })],
                        alignment: AlignmentType.RIGHT,
                        spacing: { before: 400 }
                    })
                ]
            }]
        });

        const blob = await Packer.toBlob(doc);
        saveAs(blob, `RPS_${namaMK.replace(/\s+/g, '_')}.docx`);
        showStatus('✅ File Word berhasil di-download!', 'success');
    } catch (error) {
        console.error(error);
        showStatus(`❌ Gagal membuat Word: ${error.message}`, 'error');
    }
}

function createHeaderRow(label, value) {
    return new TableRow({
        children: [
            new TableCell({
                children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 18 })] })],
                width: { size: 30, type: WidthType.PERCENTAGE },
                shading: { fill: 'F0F4FF' }
            }),
            new TableCell({
                children: [new Paragraph({ children: [new TextRun({ text: value, size: 18 })] })],
                width: { size: 70, type: WidthType.PERCENTAGE }
            })
        ]
    });
}

// ============ UTILS ============
function showStatus(msg, type) {
    const el = document.getElementById('status');
    el.textContent = msg;
    el.className = `status show ${type}`;
    if (type === 'success' || type === 'error') {
        setTimeout(() => el.classList.remove('show'), 8000);
    }
}