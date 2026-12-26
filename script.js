// ============ STATE ============
let cpmkCount = 0;
let subCpmkCount = 0;
let generatedData = null;

// ============ INIT ============
window.addEventListener('DOMContentLoaded', () => {
    // Load saved API key
    const savedKey = localStorage.getItem('tokenizer_api_key');
    if (savedKey) document.getElementById('apiKey').value = savedKey;

    // Add initial items
    addCPMK();
    addSubCPMK();

    // Save API key on change
    document.getElementById('apiKey').addEventListener('change', (e) => {
        localStorage.setItem('tokenizer_api_key', e.target.value);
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
        <input type="text" placeholder="Contoh: Menganalisis antarmuka platform digital...">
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
    document.getElementById('dosen').value = 'Muhammad Rahfiqa Zainal, M.Kom';
    document.getElementById('deskripsi').value = 'Mata kuliah ini membekali mahasiswa dengan kemampuan merancang dan mengimplementasikan antarmuka pengguna (UI) dan pengalaman pengguna (UX) yang berpusat pada manusia untuk platform digital UMKM.';

    // Clear and add sample CPMK
    document.getElementById('cpmkList').innerHTML = '';
    cpmkCount = 0;
    const sampleCPMK = [
        'Mengaudit antarmuka platform digital UMKM dari sisi user experience.',
        'Membuat rancangan visual (wireframe) yang intuitif untuk meningkatkan konversi.',
        'Mengimplementasikan desain responsif menggunakan HTML/CSS.',
        'Merumuskan strategi human-centered design untuk loyalitas pelanggan.'
    ];
    sampleCPMK.forEach(() => {
        addCPMK();
        document.querySelectorAll('#cpmkList input').forEach((input, i) => {
            if (sampleCPMK[i]) input.value = sampleCPMK[i];
        });
    });

    // Clear and add sample Sub-CPMK
    document.getElementById('subCpmkList').innerHTML = '';
    subCpmkCount = 0;
    const sampleSubCPMK = [
        'Menjelaskan prinsip dasar UX dan 10 Heuristic Evaluation.',
        'Melakukan User Research sederhana untuk UMKM.',
        'Mengidentifikasi pain points dan menyusun laporan audit UX.',
        'Menerapkan Information Architecture untuk alur navigasi.',
        'Membuat Low-Fidelity wireframe di Figma.',
        'Mengembangkan High-Fidelity prototype interaktif.',
        'Menggunakan Flexbox dan CSS Grid untuk layout responsif.',
        'Menerapkan prinsip aksesibilitas web (WCAG).',
        'Mentransformasikan desain ke kode HTML/CSS.',
        'Merumuskan strategi Emotional Design untuk brand UMKM.',
        'Menganalisis kaitan UX dengan retensi pelanggan.',
        'Menyusun artikel portofolio di LinkedIn.'
    ];
    sampleSubCPMK.forEach(() => {
        addSubCPMK();
        document.querySelectorAll('#subCpmkList input').forEach((input, i) => {
            if (sampleSubCPMK[i]) input.value = sampleSubCPMK[i];
        });
    });

    showStatus('✅ Contoh data UI & UX berhasil dimuat!', 'success');
}

// ============ GENERATE RPS ============
async function generateRPS() {
    const apiKey = document.getElementById('apiKey').value.trim();
    if (!apiKey) {
        showStatus('❌ API Key wajib diisi!', 'error');
        return;
    }

    const namaMK = document.getElementById('namaMK').value.trim();
    if (!namaMK) {
        showStatus('❌ Nama Mata Kuliah wajib diisi!', 'error');
        return;
    }

    // Collect CPMK
    const cpmkList = Array.from(document.querySelectorAll('#cpmkList input'))
        .map(i => i.value.trim()).filter(v => v);
    
    // Collect Sub-CPMK
    const subCpmkList = Array.from(document.querySelectorAll('#subCpmkList input'))
        .map(i => i.value.trim()).filter(v => v);

    if (cpmkList.length === 0 || subCpmkList.length === 0) {
        showStatus('❌ CPMK dan Sub-CPMK wajib diisi minimal 1!', 'error');
        return;
    }

    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    btn.textContent = '⏳ Generating...';
    showStatus('🔄 Mengirim permintaan ke AI... Mohon tunggu 30-60 detik.', 'loading');

    const prompt = buildPrompt(namaMK, cpmkList, subCpmkList);
    const model = document.getElementById('model').value;

    try {
        const response = await fetch('https://api.tokenizer.id/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    { role: 'system', content: 'Anda adalah ahli kurikulum pendidikan tinggi Indonesia yang ahli menyusun RPS. Selalu respon dalam format JSON yang valid.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // Parse JSON dari response
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (!jsonMatch) throw new Error('AI tidak mengembalikan format JSON yang valid.');
        
        generatedData = JSON.parse(jsonMatch[0]);
        renderTable(generatedData);
        
        document.getElementById('downloadBtn').disabled = false;
        document.getElementById('resultSection').style.display = 'block';
        showStatus(`✅ RPS berhasil di-generate! (${generatedData.length} minggu)`, 'success');
        
    } catch (error) {
        console.error(error);
        showStatus(`❌ Error: ${error.message}`, 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = '🚀 Generate RPS dengan AI';
    }
}

function buildPrompt(namaMK, cpmkList, subCpmkList) {
    const cpmkText = cpmkList.map((c, i) => `${i+1}. ${c}`).join('\n');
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

Untuk UTS/UAS, isi field sub_cpmk dengan "UJIAN TENGAH SEMESTER" / "UJIAN AKHIR SEMESTER" dan bobot "30%".`;
}

// ============ RENDER TABLE ============
function renderTable(data) {
    const tbody = document.getElementById('rpsTableBody');
    tbody.innerHTML = '';
    
    data.forEach(row => {
        const tr = document.createElement('tr');
        const isUTSUAS = row.minggu === 8 || row.minggu === 16;
        if (isUTSUAS) tr.className = 'uts-uas';
        
        tr.innerHTML = `
            <td><strong>${row.minggu}</strong></td>
            <td>${escapeHtml(row.sub_cpmk || '')}</td>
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
                TextRun, WidthType, BorderStyle, AlignmentType, HeadingLevel } = docx;

        const namaMK = document.getElementById('namaMK').value;
        const kodeMK = document.getElementById('kodeMK').value;
        const sks = document.getElementById('sks').value;
        const semester = document.getElementById('semester').value;
        const prodi = document.getElementById('prodi').value;
        const dosen = document.getElementById('dosen').value;
        const deskripsi = document.getElementById('deskripsi').value;

        // Header table
        const headerTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                createHeaderRow('Mata Kuliah', namaMK),
                createHeaderRow('Kode', kodeMK),
                createHeaderRow('SKS', sks),
                createHeaderRow('Semester', semester),
                createHeaderRow('Program Studi', prodi),
                createHeaderRow('Dosen Pengampu', dosen),
            ]
        });

        // Main RPS Table
        const headers = ['Mg', 'Sub-CPMK', 'Indikator', 'Materi', 'Metode', 'Pengalaman Belajar', 'Penilaian', 'Ref', 'Bobot'];
        const headerRow = new TableRow({
            tableHeader: true,
            children: headers.map(h => new TableCell({
                children: [new Paragraph({
                    children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 18 })],
                    alignment: AlignmentType.CENTER
                })],
                shading: { fill: '667EEA' }
            }))
        });

        const dataRows = generatedData.map(row => new TableRow({
            children: [
                row.minggu, row.sub_cpmk, row.indikator, row.materi, 
                row.metode, row.pengalaman, row.penilaian, row.referensi, row.bobot
            ].map((val, i) => new TableCell({
                children: [new Paragraph({
                    children: [new TextRun({ text: String(val || ''), size: 18 })],
                    alignment: i === 0 || i === 8 ? AlignmentType.CENTER : AlignmentType.LEFT
                })]
            }))
        }));

        const rpsTable = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [headerRow, ...dataRows]
        });

        const doc = new Document({
            sections: [{
                properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
                children: [
                    new Paragraph({
                        children: [new TextRun({ text: 'RENCANA PEMBELAJARAN SEMESTER (RPS)', bold: true, size: 32 })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 200 }
                    }),
                    new Paragraph({ children: [] }),
                    headerTable,
                    new Paragraph({ children: [] }),
                    new Paragraph({
                        children: [new TextRun({ text: 'DESKRIPSI MATA KULIAH', bold: true, size: 22 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: deskripsi, size: 20 })],
                        spacing: { after: 200 }
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: 'RENCANA PEMBELAJARAN MINGGUAN', bold: true, size: 22 })],
                        spacing: { before: 200, after: 100 }
                    }),
                    rpsTable,
                    new Paragraph({
                        children: [new TextRun({ text: `\n\nDibuat otomatis dengan AI pada ${new Date().toLocaleDateString('id-ID')}`, italics: true, size: 18, color: '888888' })],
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
                children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 20 })] })],
                width: { size: 30, type: WidthType.PERCENTAGE },
                shading: { fill: 'F0F4FF' }
            }),
            new TableCell({
                children: [new Paragraph({ children: [new TextRun({ text: value, size: 20 })] })],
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
        setTimeout(() => el.classList.remove('show'), 5000);
    }
}