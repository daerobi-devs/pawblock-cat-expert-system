# PawBlock — Sistem Pakar Skrining Awal Penyakit Kucing

## 1. Judul, Deskripsi & Identitas

- **Nama Aplikasi:** PawBlock (Sistem Pakar Skrining Awal Penyakit Kucing)
- **Domain:** Kesehatan Hewan Peliharaan (Feline Health)
- **Metode AI:** Forward Chaining + Certainty Factor (CF)
- **Nama Pembuat:** Daerobi
- **NIM / Kelas:** `241011401811` / `05TPLP012` (Semester 5 — Teknik Informatika, Universitas Pamulang)

### Ringkasan Fungsi
PawBlock adalah aplikasi web Sistem Pakar yang membantu pemilik kucing melakukan skrining awal terhadap **8 penyakit umum pada kucing** berdasarkan **24 gejala klinis** dan **20 aturan produksi (`IF-THEN`)**. Aplikasi memisahkan secara tegas antara Basis Pengetahuan (`knowledge_base/`), Mesin Inferensi (`engine/`), Pengujian (`tests/`), dan Antarmuka Web (`src/`).

> **Disclaimer Akademik & Medis:** Aplikasi ini dibangun khusus untuk keperluan edukasi dan skrining awal berbasis aturan, **bukan pengganti diagnosis dokter hewan profesional**. Jika kucing menunjukkan gejala gawat darurat (muntah hebat, dehidrasi berat, atau tidak bisa buang air kecil), segera bawa ke klinik dokter hewan berlisensi.

---

## 2. Teknologi & Cara Menjalankan

### Prasyarat
- **Node.js** versi 18 atau lebih baru (`node -v`)
- **npm** (`npm -v`)

### Struktur Direktori
```text
cat-expert-system/
├── README.md                    # Dokumentasi teknis utama (6 bagian wajib)
├── knowledge_base/              # Basis pengetahuan terpisah dalam JSON
│   ├── symptoms.json            # 24 fakta gejala klinis (G01-G24)
│   ├── diseases.json            # 8 penyakit kucing & pertolongan pertama (P01-P08)
│   └── rules.json               # 20 aturan IF-THEN & bobot CF pakar (R01-R20)
├── engine/                      # Mesin inferensi & Explanation Facility
│   ├── types.ts                 # Kontrak tipe data
│   ├── forwardChaining.ts       # Pembentukan Working Memory & evaluasi aturan maju
│   ├── certaintyFactor.ts       # Perhitungan CF_rule & CF_combine
│   └── explanation.ts           # Orkestrator & penyusun jejak penjelasan
├── tests/                       # Skenario & skrip verifikasi otomatis
│   ├── test_cases.json          # 8 kasus uji (termasuk edge-case)
│   └── run_tests.mjs            # Runner uji otomatis tanpa dependensi luar
└── src/                         # Antarmuka Web Next.js + Tailwind CSS
    ├── app/                     # Entry point halaman & layout
    └── components/              # Komponen UI (PawBlockApp, KnowledgeExplorer, VoxelArt)
```

### Perintah Instalasi & Menjalankan
```bash
# 1. Masuk ke direktori proyek
cd D:\cat-expert-system

# 2. Instal dependensi
npm install

# 3. Jalankan pengujian otomatis 8 skenario uji (CLI)
node tests/run_tests.mjs

# 4. Jalankan aplikasi web di localhost
npm run dev
```
Buka `http://localhost:3000` (atau port yang ditampilkan terminal) melalui browser.

### Menjalankan dengan Docker (Opsional / Siap Hosting)
```bash
docker compose up -d --build
```
Aplikasi akan berjalan pada port `3000` menggunakan multi-stage `Dockerfile` (Next.js standalone).

---

## 3. Basis Pengetahuan (Knowledge Base)

### Sumber Rujukan Domain
Seluruh definisi gejala klinis, keterkaitan aturan, dan saran pertolongan pertama merujuk pada literatur kedokteran hewan berikut:
1. **Cornell Feline Health Center** — *Cat Health Topics* (Feline Panleukopenia, FLUTD, Ringworm, Gastrointestinal Parasites).
2. **MSD / Merck Veterinary Manual** — *Feline Diseases* (Feline Respiratory Disease Complex, Notoedric Mange, Oral Inflammation in Cats).
3. **International Cat Care** — *Cat Health Advice* (Ear Mites / *Otodectes cynotis*).

### Daftar Gejala (`knowledge_base/symptoms.json`)
| Kode | Kategori | Deskripsi Gejala |
| :---: | :--- | :--- |
| `G01` | Pencernaan & Umum | Kucing muntah berulang kali (cairan bening, busa kuning, atau makanan belum tercerna) |
| `G02` | Pencernaan & Umum | Diare parah (feses cair, berbau sangat menyengat, atau disertai bercak darah) |
| `G03` | Pencernaan & Umum | Demam tinggi, sangat lemas (letargi), dan menolak makan maupun minum total |
| `G04` | Pencernaan & Umum | Perut terlihat membuncit (pot-belly) meski badan terasa kurus atau tulang punggung menonjol |
| `G05` | Pencernaan & Umum | Terlihat cacing seperti butiran beras atau benang putih di sekitar anus maupun feses |
| `G06` | Pencernaan & Umum | Bulu tampak kusam, kasar, dan berat badan turun meski nafsu makan masih ada |
| `G07` | Pernapasan & Mata | Bersin-bersin berulang dan keluar cairan/ingus dari hidung |
| `G08` | Pernapasan & Mata | Mata berair terus-menerus, merah, bengkak, atau tertutup kotoran mata (belekan) |
| `G09` | Pernapasan & Mata | Terdapat sariawan/luka di lidah atau langit-langit mulut sehingga kesulitan makan |
| `G10` | Saluran Kemih | Sering bolak-balik ke litter box dan mengejan lama, urin sedikit atau tidak keluar |
| `G11` | Saluran Kemih | Mengeong kesakitan saat mencoba buang air kecil atau menjilati area kelamin berlebihan |
| `G12` | Saluran Kemih | Urin berwarna kemerahan (bercampur darah) atau tiba-tiba pipis di luar litter box |
| `G13` | Kulit & Bulu | Gatal hebat sehingga terus menggaruk area tepi telinga, wajah, atau leher sampai luka |
| `G14` | Kulit & Bulu | Muncul kerak tebal kekuningan/abu-abu yang keras dan berkeriput di tepi telinga/hidung |
| `G15` | Kulit & Bulu | Kerontokan bulu berbentuk bulat/melingkar (pitak) dengan kulit bersisik/kemerahan |
| `G16` | Kulit & Bulu | Bercak kerontokan bulu menyebar di wajah/kaki/ekor dengan serpihan seperti ketombe |
| `G17` | Telinga | Kucing sering menggeleng-gelengkan kepala atau memiringkan kepala ke satu sisi |
| `G18` | Telinga | Kotoran telinga berwarna cokelat tua hingga hitam kering mirip bubuk kopi |
| `G19` | Telinga | Telinga berbau tidak sedap dan area belakang telinga lecet akibat sering digaruk |
| `G20` | Mulut & Gigi | Bau mulut sangat menyengat (halitosis) disertai air liur menetes terus-menerus |
| `G21` | Mulut & Gigi | Gusi terlihat merah menyala, bengkak, atau mudah berdarah di sepanjang garis gigi |
| `G22` | Mulut & Gigi | Tampak lapar mendekati mangkuk, namun langsung mundur atau mengunyah satu sisi |
| `G23` | Pencernaan & Umum | Tanda dehidrasi (kulit tengkuk lambat kembali saat dicubit lembut, gusi kering) |
| `G24` | Pernapasan & Mata | Napas terdengar berbunyi (grok-grok) atau bernapas lewat mulut karena hidung tersumbat |

### Daftar Aturan IF-THEN (`knowledge_base/rules.json`)
| Rule | Premis (`IF`) | Kesimpulan (`THEN`) | CF Pakar | Penjelasan |
| :---: | :--- | :---: | :---: | :--- |
| `R01` | `G01 AND G02 AND G03` | `P01` (Panleukopenia) | `0.90` | Trias klinis muntah, diare parah, dan demam/lemas berat |
| `R02` | `G01 AND G02 AND G23` | `P01` (Panleukopenia) | `0.85` | Muntah & diare disertai tanda dehidrasi cepat |
| `R03` | `G01 AND G03` | `P01` (Panleukopenia) | `0.65` | Indikasi awal infeksi sistemik akut |
| `R04` | `G07 AND G08` | `P02` (Flu Kucing) | `0.85` | Gejala klasik bersin berlendir dan mata belekan |
| `R05` | `G07 AND G09` | `P02` (Flu Kucing) | `0.85` | Bersin disertai sariawan lidah khas Calicivirus |
| `R06` | `G07 AND G24` | `P02` (Flu Kucing) | `0.75` | Kongesti saluran napas atas disertai napas berbunyi |
| `R07` | `G10 AND G11` | `P03` (FLUTD) | `0.90` | Mengejan di litter box + nyeri berkemih (darurat) |
| `R08` | `G10 AND G12` | `P03` (FLUTD) | `0.85` | Sulit berkemih disertai urin kemerahan (hematuria) |
| `R09` | `G11 AND G12` | `P03` (FLUTD) | `0.80` | Nyeri berkemih dan pipis berdarah di luar litter box |
| `R10` | `G13 AND G14` | `P04` (Scabies) | `0.90` | Gatal hebat + kerak tebal di tepi daun telinga |
| `R11` | `G14` | `P04` (Scabies) | `0.70` | Kerak khas tepi telinga/hidung secara tunggal |
| `R12` | `G15 AND G16` | `P05` (Ringworm) | `0.90` | Pitak melingkar bersisik menyebar dengan ketombe |
| `R13` | `G15` | `P05` (Ringworm) | `0.75` | Lesi pitak melingkar khas Dermatophytosis |
| `R14` | `G17 AND G18` | `P06` (Ear Mites) | `0.90` | Geleng kepala + kotoran telinga mirip bubuk kopi |
| `R15` | `G18 AND G19` | `P06` (Ear Mites) | `0.85` | Kotoran hitam kering + telinga bau dan lecet |
| `R16` | `G04 AND G05` | `P07` (Cacingan) | `0.95` | Perut buncit + temuan cacing langsung di anus/feses |
| `R17` | `G04 AND G06` | `P07` (Cacingan) | `0.75` | Perut buncit + bulu kusam & berat badan turun |
| `R18` | `G05` | `P07` (Cacingan) | `0.85` | Temuan visual segmen cacing di anus/feses |
| `R19` | `G20 AND G21` | `P08` (Gingivitis) | `0.90` | Bau mulut menyengat + drooling + gusi merah bengkak |
| `R20` | `G21 AND G22` | `P08` (Gingivitis) | `0.85` | Gusi bengkak/berdarah + nyeri saat mengunyah |

---

## 4. Metode Inferensi & Contoh Perhitungan

### Alur Penalaran
1. **Pembentukan Working Memory (`engine/forwardChaining.ts`):** Input gejala dan keyakinan pengguna (`Tidak = 0.0`, `Ragu = 0.4`, `Cukup = 0.6`, `Yakin = 0.8`, `Pasti = 1.0`) divalidasi lalu disimpan ke peta fakta aktif.
2. **Evaluasi Forward Chaining (`evaluateForwardChaining`):** Seluruh 20 aturan diperiksa secara maju. Aturan aktif (*fired*) apabila seluruh premis pada `rule.premises` ada di *Working Memory*.
3. **Perhitungan Certainty Factor (`engine/certaintyFactor.ts`):**
   - Untuk setiap aturan aktif dengan operator `AND`:
     $$\text{CF}_{\text{rule}} = \text{CF}_{\text{pakar}} \times \min(\text{CF}_{\text{user\_premis}})$$
   - Jika lebih dari satu aturan mengarah pada penyakit yang sama, nilainya digabungkan secara berurutan:
     $$\text{CF}_{\text{combine}} = \text{CF}_1 + \text{CF}_2 \times (1 - \text{CF}_1)$$

### Contoh Perhitungan Langkah Demi Langkah (Kasus `TC01`: Panleukopenia)
**Input Pengguna:** `G01 = 1.0`, `G02 = 0.8`, `G03 = 0.8`, `G23 = 0.8`.

1. **Aturan Aktif (Forward Chaining):**
   - `R01` (`G01 AND G02 AND G03 -> P01`, `CF_pakar = 0.90`):
     `min(1.0, 0.8, 0.8) = 0.8` $\rightarrow$ `CF_R01 = 0.90 × 0.8 = 0.7200`
   - `R02` (`G01 AND G02 AND G23 -> P01`, `CF_pakar = 0.85`):
     `min(1.0, 0.8, 0.8) = 0.8` $\rightarrow$ `CF_R02 = 0.85 × 0.8 = 0.6800`
   - `R03` (`G01 AND G03 -> P01`, `CF_pakar = 0.65`):
     `min(1.0, 0.8) = 0.8` $\rightarrow$ `CF_R03 = 0.65 × 0.8 = 0.5200`
2. **Kombinasi CF untuk `P01`:**
   - Tahap 1 (`R01` + `R02`): `0.7200 + 0.6800 × (1 - 0.7200) = 0.7200 + 0.1904 = 0.9104`
   - Tahap 2 (Hasil + `R03`): `0.9104 + 0.5200 × (1 - 0.9104) = 0.9104 + 0.0466 = 0.9570`
3. **Kesimpulan Akhir:** `P01 — Feline Panleukopenia` dengan keyakinan **95.70%** (*Sangat Kuat*).

---

## 5. Fitur Penjelasan (Explanation Facility)

Modul `engine/explanation.ts` menghasilkan objek `ExpertSystemReport` yang langsung ditampilkan di antarmuka web pada bagian **Explanation Facility**:
- **Ringkasan Inferensi:** Jumlah fakta masuk, total aturan dievaluasi (`20`), jumlah aturan aktif, dan jumlah penyakit terdeteksi.
- **Tabel Aturan Aktif (*Fired Rules*):** Menampilkan kode rule, fakta gejala yang memenuhi premis beserta nilai `CF_user`, nilai `CF_pakar`, `min(CF_user)`, dan hasil `CF_rule`.
- **Rincian Rumus Kombinasi CF:** Menampilkan rumus tahap demi tahap dari `CF_awal` hingga `CF_final`.
- **Penanganan Error & Edge Case:**
  - `EMPTY_INPUT`: Jika pengguna belum memilih gejala, aplikasi menampilkan pesan validasi ramah tanpa crash.
  - `NO_MATCH`: Jika gejala yang dipilih belum melengkapi premis aturan manapun, aplikasi menjelaskan bahwa tidak ada aturan yang aktif dan menyarankan melengkapi gejala atau berkonsultasi ke dokter hewan.

---

## 6. Skenario Pengujian (`tests/test_cases.json`)

Seluruh 8 kasus uji berikut dapat diverifikasi otomatis melalui perintah `node tests/run_tests.mjs` maupun melalui tombol **8 Skenario Uji Cepat** di antarmuka web:

| ID | Skenario Uji | Input Gejala (`CF_user`) | Hasil Diharapkan | Hasil Keluaran Aplikasi | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `TC01` | Panleukopenia Akut | `G01(1.0), G02(0.8), G03(0.8), G23(0.8)` | `OK` • Top `P01` (`R01, R02, R03`) | `OK` • `P01 (95.70%)` • `[R01, R02, R03]` | **PASS** |
| `TC02` | Flu Kucing (3 Rule) | `G07(1.0), G08(0.8), G09(0.8), G24(0.6)` | `OK` • Top `P02` (`R04, R05, R06`) | `OK` • `P02 (94.37%)` • `[R04, R05, R06]` | **PASS** |
| `TC03` | FLUTD Darurat | `G10(1.0), G11(1.0), G12(0.8)` | `OK` • Top `P03` (`R07, R08, R09`) | `OK` • `P03 (98.85%)` • `[R07, R08, R09]` | **PASS** |
| `TC04` | Komplikasi Scabies + Ear Mites | `G13(0.8), G14(1.0), G17(0.8), G18(0.8)` | `OK` • Top `P04` (`R10, R11, R14`) | `OK` • `P04 (91.60%)` • `[R10, R11, R14]` | **PASS** |
| `TC05` | Ringworm (Keyakinan Ragu) | `G15(0.6), G16(0.4)` | `OK` • Top `P05` (`R12, R13`) | `OK` • `P05 (64.80%)` • `[R12, R13]` | **PASS** |
| `TC06` | Multi-Diagnosis Cacingan + Gingivitis | `G04(0.8), G05(1.0), G20(0.8), G21(0.8)` | `OK` • Top `P07` (`R16, R18, R19`) | `OK` • `P07 (96.40%)` • `[R16, R18, R19]` | **PASS** |
| `TC07` | Edge Case: Input Kosong | *(kosong)* | `EMPTY_INPUT` • Tidak crash | `EMPTY_INPUT` • Pesan validasi tampil | **PASS** |
| `TC08` | Edge Case: Tidak Ada Aturan Cocok | `G06(0.8)` | `NO_MATCH` • Tidak crash | `NO_MATCH` • Penjelasan tidak ada rule aktif | **PASS** |
