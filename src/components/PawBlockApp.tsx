"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  FlaskConical,
  GitBranch,
  HeartPulse,
  Info,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import {
  CONFIDENCE_OPTIONS,
  DISEASES,
  RULES,
  SYMPTOMS,
  runCatExpertSystem,
} from "../../engine/explanation";
import { ExpertSystemReport, UserFactInput } from "../../engine/types";
import testCasesData from "../../tests/test_cases.json";
import { VoxelCatHeroScene, VoxelGrassBlock } from "./VoxelArt";
import { KnowledgeExplorer } from "./KnowledgeExplorer";

interface TestCasePreset {
  id: string;
  name: string;
  description: string;
  inputs: UserFactInput[];
  expected_status: string;
  expected_top_disease: string | null;
}

const TEST_CASES = testCasesData.test_cases as TestCasePreset[];

const CATEGORY_CARDS = [
  {
    name: "Pencernaan & Umum",
    subtitle: "Muntah, diare, dehidrasi, cacingan",
    bg: "from-[#F5E6D3] to-[#EED5B8]",
    accent: "#B57A4E",
  },
  {
    name: "Pernapasan & Mata",
    subtitle: "Bersin, ingus, belekan, sariawan",
    bg: "from-[#A7D8FF]/70 to-[#DCEFFF]",
    accent: "#2B6CB0",
  },
  {
    name: "Saluran Kemih",
    subtitle: "Mengejan di litter box, urin darah",
    bg: "from-[#6BAF5D]/25 to-[#E3F3DF]",
    accent: "#48813D",
  },
  {
    name: "Kulit & Bulu",
    subtitle: "Gatal hebat, kerak telinga, pitak",
    bg: "from-[#F5E6D3] to-[#FBF3E9]",
    accent: "#9A643D",
  },
];

export function PawBlockApp() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [symptomSearch, setSymptomSearch] = useState<string>("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [report, setReport] = useState<ExpertSystemReport | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(SYMPTOMS.map((s) => s.category)));
    return ["Semua", ...unique];
  }, []);

  const visibleSymptoms = useMemo(() => {
    const q = symptomSearch.trim().toLowerCase();
    return SYMPTOMS.filter((s) => {
      const matchCat =
        selectedCategory === "Semua" || s.category === selectedCategory;
      const matchQ =
        !q ||
        s.code.toLowerCase().includes(q) ||
        s.question.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [selectedCategory, symptomSearch]);

  const selectedEntries = useMemo(() => {
    const symMap = new Map(SYMPTOMS.map((s) => [s.code, s]));
    return Object.entries(answers)
      .filter(([, v]) => v > 0)
      .map(([code, cf_user]) => ({
        code,
        cf_user,
        symptom: symMap.get(code),
      }));
  }, [answers]);

  const selectedCount = selectedEntries.length;

  const handleToggleSymptom = (code: string) => {
    setActivePresetId(null);
    setAnswers((prev) => {
      const next = { ...prev };
      if ((next[code] ?? 0) > 0) {
        delete next[code];
      } else {
        // Default keyakinan saat dicentang: Yakin (0.8) agar cepat digunakan
        next[code] = 0.8;
      }
      return next;
    });
  };

  const handleSelectCF = (code: string, value: number) => {
    setActivePresetId(null);
    setAnswers((prev) => {
      const next = { ...prev };
      if (value <= 0) {
        delete next[code];
      } else {
        next[code] = value;
      }
      return next;
    });
  };

  const handleRunScreening = () => {
    const inputs: UserFactInput[] = Object.entries(answers).map(
      ([code, cf_user]) => ({ code, cf_user })
    );
    const output = runCatExpertSystem(inputs);
    setReport(output);
    const el = document.getElementById("hasil-skrining");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLoadTestCase = (tc: TestCasePreset) => {
    const nextAnswers: Record<string, number> = {};
    for (const item of tc.inputs) {
      nextAnswers[item.code] = item.cf_user;
    }
    setSelectedCategory("Semua");
    setAnswers(nextAnswers);
    setActivePresetId(tc.id);
    const output = runCatExpertSystem(tc.inputs);
    setReport(output);
  };

  const handleReset = () => {
    setAnswers({});
    setReport(null);
    setActivePresetId(null);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#2D2A26]">
      {/* Main Centered Canvas Container ala Blockfolio */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Top Navigation Bar */}
        <header className="bg-white/95 backdrop-blur border border-[#E7DED1] rounded-full px-5 py-3 shadow-sm flex items-center justify-between gap-4 sticky top-4 z-30">
          <a href="#beranda" className="flex items-center gap-2.5">
            <VoxelGrassBlock className="w-8 h-8" />
            <span className="font-bold text-lg tracking-tight text-[#2D2A26]">
              PawBlock
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C564E]">
            <a href="#beranda" className="hover:text-[#6BAF5D] transition">
              Beranda
            </a>
            <a href="#konsultasi" className="hover:text-[#6BAF5D] transition">
              Konsultasi
            </a>
            <a href="#skenario-uji" className="hover:text-[#6BAF5D] transition">
              Skenario Uji
            </a>
            <a href="#knowledge-base" className="hover:text-[#6BAF5D] transition">
              Basis Pengetahuan
            </a>
          </nav>

          <a
            href="#konsultasi"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#6BAF5D] hover:bg-[#559249] text-white text-sm font-semibold transition shadow-sm"
          >
            <span>Mulai Skrining</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </header>

        {/* Hero Section bergaya Blockfolio */}
        <section
          id="beranda"
          className="bg-white border border-[#E7DED1] rounded-[32px] p-6 md:p-10 shadow-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5E6D3]/80 border border-[#E5D2BC] text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C5834]">
                <Cpu className="w-3.5 h-3.5 text-[#6BAF5D]" />
                Sistem Pakar • Forward Chaining + CF
              </div>

              <h1 className="font-pixel text-4xl sm:text-5xl leading-[1.15] tracking-tight text-[#2D2A26]">
                Check
                <br />
                Care
                <br />
                <span className="text-[#6BAF5D]">Protect</span>
              </h1>

              <p className="text-sm sm:text-base text-[#5C564E] leading-relaxed max-w-md">
                Skrining awal kesehatan kucing kesayangan Anda berbasis{" "}
                <strong className="text-[#2D2A26]">{SYMPTOMS.length} gejala klinis</strong>,{" "}
                <strong className="text-[#2D2A26]">{RULES.length} aturan IF-THEN</strong>, dan{" "}
                <strong className="text-[#2D2A26]">{DISEASES.length} penyakit umum</strong>{" "}
                dengan penjelasan langkah inferensi yang transparan.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#konsultasi"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6BAF5D] hover:bg-[#559249] text-white text-sm font-semibold transition shadow-sm"
                >
                  <span>Mulai Konsultasi</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#knowledge-base"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FCF9F4] text-[#2D2A26] border border-[#D8CBB8] text-sm font-semibold transition"
                >
                  <GitBranch className="w-4 h-4 text-[#6BAF5D]" />
                  <span>Lihat Aturan AI</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#E5D9C8] shadow-sm">
                <VoxelCatHeroScene />
              </div>
            </div>
          </div>

          {/* Disclaimer Wajib Topik Kesehatan */}
          <div className="mt-8 p-4 rounded-2xl bg-[#FCF9F4] border border-[#E8D8C3] flex items-start gap-3 text-xs sm:text-sm text-[#6B543C]">
            <ShieldAlert className="w-5 h-5 text-[#B57A4E] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#2D2A26]">Disclaimer Akademik &amp; Medis:</strong>{" "}
              PawBlock adalah prototipe Sistem Pakar untuk keperluan{" "}
              <strong>edukasi dan skrining awal</strong>, bukan pengganti pemeriksaan
              dokter hewan profesional. Jika kucing mengalami muntah hebat, sesak napas,
              atau tidak bisa buang air kecil, segera bawa ke klinik dokter hewan terdekat.
            </p>
          </div>

          {/* Featured Category Strip ala Blockfolio */}
          <div className="mt-8">
            <div className="text-center mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C5834]">
                Fokus Skrining Kesehatan Kucing
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CATEGORY_CARDS.map((card) => (
                <button
                  key={card.name}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(card.name);
                    document
                      .getElementById("konsultasi")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`text-left p-4 rounded-2xl bg-gradient-to-br ${card.bg} border border-[#E5D9C8]/80 hover:-translate-y-0.5 transition shadow-xs`}
                >
                  <div
                    className="w-8 h-8 rounded-xl bg-white/80 flex items-center justify-center mb-2.5"
                    style={{ color: card.accent }}
                  >
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-sm text-[#2D2A26]">{card.name}</div>
                  <div className="text-xs text-[#5C564E] mt-0.5">{card.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Skenario Uji Cepat (8 Test Cases dari tests/test_cases.json) */}
        <section
          id="skenario-uji"
          className="bg-white border border-[#E7DED1] rounded-3xl p-6 md:p-8 shadow-sm space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B57A4E]">
                Validasi &amp; Demonstrasi
              </p>
              <h2 className="font-pixel text-xl md:text-2xl text-[#2D2A26] mt-0.5">
                8 Skenario Uji Cepat
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#559249] bg-[#6BAF5D]/15 px-3.5 py-1.5 rounded-full self-start sm:self-center">
              <FlaskConical className="w-3.5 h-3.5" />
              Termasuk Edge Case (Kosong &amp; No Match)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TEST_CASES.map((tc) => {
              const isActive = activePresetId === tc.id;
              return (
                <button
                  key={tc.id}
                  type="button"
                  onClick={() => handleLoadTestCase(tc)}
                  className={`text-left p-3.5 rounded-2xl border transition ${
                    isActive
                      ? "bg-[#6BAF5D]/12 border-[#6BAF5D] ring-1 ring-[#6BAF5D]"
                      : "bg-[#FCF9F4] border-[#EAE0D0] hover:border-[#6BAF5D]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#559249]">
                      {tc.id}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#E5D9C8] text-[#8C5834]">
                      {tc.inputs.length} gejala
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[#2D2A26] mt-1.5 line-clamp-2">
                    {tc.name}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Form Konsultasi Interaktif (Split 2 Kolom + Sticky Panel Ringkasan) */}
        <section
          id="konsultasi"
          className="bg-white border border-[#E7DED1] rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#EFE6D9] pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B57A4E]">
                Input Fakta (Working Memory)
              </p>
              <h2 className="font-pixel text-2xl md:text-3xl text-[#2D2A26] mt-1">
                Pilih Gejala Kucing
              </h2>
              <p className="text-sm text-[#5C564E] mt-1">
                Klik gejala yang terlihat pada kucing Anda, lalu sesuaikan tingkat
                keyakinannya jika perlu.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#8C8378] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={symptomSearch}
                onChange={(e) => setSymptomSearch(e.target.value)}
                placeholder="Cari gejala (muntah, bersin, gatal)..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#FCF9F4] border border-[#E5D9C8] rounded-full focus:outline-none focus:ring-2 focus:ring-[#6BAF5D]"
              />
            </div>
          </div>

          {/* Filter Kategori Gejala */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition border ${
                  selectedCategory === cat
                    ? "bg-[#2D2A26] text-white border-[#2D2A26]"
                    : "bg-[#FCF9F4] text-[#5C564E] border-[#E5D9C8] hover:border-[#B57A4E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Split Layout: Kiri Daftar Gejala (8 col) | Kanan Sticky Ringkasan & CTA (4 col) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Kiri: Daftar Kartu Gejala Bersih */}
            <div className="lg:col-span-8 space-y-2.5">
              {visibleSymptoms.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#FCF9F4] border border-[#EAE0D0] text-center text-sm text-[#8C5834]">
                  Tidak ada gejala yang cocok dengan pencarian &ldquo;{symptomSearch}&rdquo;.
                </div>
              ) : (
                visibleSymptoms.map((sym) => {
                  const val = answers[sym.code] ?? 0;
                  const isChecked = val > 0;
                  return (
                    <div
                      key={sym.code}
                      className={`rounded-2xl border transition ${
                        isChecked
                          ? "bg-[#6BAF5D]/10 border-[#6BAF5D] shadow-xs"
                          : "bg-[#FCF9F4]/60 border-[#EAE0D0] hover:border-[#C9B9A3]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleSymptom(sym.code)}
                        className="w-full p-4 text-left flex items-start gap-3.5"
                      >
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                            isChecked
                              ? "bg-[#6BAF5D] border-[#6BAF5D] text-white"
                              : "bg-white border-[#CFC1AE]"
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E5D9C8] text-[#559249]">
                              {sym.code}
                            </span>
                            <span className="text-[11px] font-semibold text-[#B57A4E]">
                              {sym.category}
                            </span>
                          </div>
                          <p className="text-sm text-[#2D2A26] font-medium leading-snug">
                            {sym.question}
                          </p>
                        </div>
                      </button>

                      {/* Tingkat Keyakinan muncul rapi HANYA saat gejala dicentang */}
                      {isChecked && (
                        <div className="px-4 pb-3.5 pt-1 ml-8 flex flex-wrap items-center gap-2 border-t border-[#6BAF5D]/20">
                          <span className="text-[11px] font-semibold text-[#437838] mr-1">
                            Tingkat Keyakinan (CF User):
                          </span>
                          {CONFIDENCE_OPTIONS.filter((o) => o.value > 0).map((opt) => {
                            const active = val === opt.value;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => handleSelectCF(sym.code, opt.value)}
                                className={`px-3 py-1 rounded-full text-xs font-semibold transition border ${
                                  active
                                    ? "bg-[#6BAF5D] text-white border-[#6BAF5D]"
                                    : "bg-white text-[#5C564E] border-[#DCE5D8] hover:border-[#6BAF5D]"
                                }`}
                              >
                                {opt.label} ({opt.value})
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Kanan: Sticky Panel Working Memory & Tombol Aksi */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#FCF9F4] border border-[#E7DED1] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#EAE0D0] pb-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B57A4E]">
                    Ringkasan Input
                  </div>
                  <div className="text-sm font-bold text-[#2D2A26]">
                    {selectedCount} Gejala Dipilih
                  </div>
                </div>
                {selectedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#D8CBB8] bg-white hover:bg-[#F5E6D3]/60 text-xs font-semibold text-[#5C564E] transition"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>

              {selectedEntries.length === 0 ? (
                <div className="py-6 text-center text-xs text-[#8C8378] leading-relaxed">
                  Belum ada gejala dicentang. Klik gejala di sebelah kiri (atau pilih
                  salah satu <strong>8 Skenario Uji Cepat</strong> di atas).
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {selectedEntries.map(({ code, cf_user, symptom }) => (
                    <div
                      key={code}
                      className="p-2.5 rounded-xl bg-white border border-[#E5D9C8] flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-[#559249]">
                            {code}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#6BAF5D]/15 text-[#437838] font-bold">
                            CF {cf_user}
                          </span>
                        </div>
                        <p className="text-[#5C564E] line-clamp-2 mt-0.5">
                          {symptom?.question}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectCF(code, 0)}
                        aria-label={`Hapus ${code}`}
                        className="p-1 rounded-md text-[#8C8378] hover:text-red-600 hover:bg-red-50 transition shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleRunScreening}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#6BAF5D] hover:bg-[#559249] text-white text-sm font-bold transition shadow-sm"
              >
                <Stethoscope className="w-4 h-4" />
                <span>Jalankan Skrining AI</span>
              </button>
            </aside>
          </div>
        </section>

        {/* Hasil Skrining & Explanation Facility */}
        {report && (
          <section id="hasil-skrining" className="space-y-6">
            <div className="bg-white border border-[#E7DED1] rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EFE6D9] pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6BAF5D]">
                    Hasil Analisis Sistem Pakar
                  </p>
                  <h2 className="font-pixel text-2xl text-[#2D2A26] mt-1">
                    Kesimpulan Skrining
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCF9F4] border border-[#E5D9C8] text-xs font-mono font-bold text-[#8C5834]">
                  Status: {report.status}
                </span>
              </div>

              {/* Ringkasan Metrik Inferensi */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#FCF9F4] border border-[#EAE0D0]">
                  <div className="text-xs text-[#8C5834]">Fakta Input</div>
                  <div className="text-xl font-bold text-[#2D2A26]">
                    {report.explanation.working_memory.length} Gejala
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FCF9F4] border border-[#EAE0D0]">
                  <div className="text-xs text-[#8C5834]">Aturan Dievaluasi</div>
                  <div className="text-xl font-bold text-[#2D2A26]">
                    {report.explanation.total_rules_evaluated} Rules
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#6BAF5D]/12 border border-[#6BAF5D]/30">
                  <div className="text-xs text-[#437838]">Aturan Aktif (Fired)</div>
                  <div className="text-xl font-bold text-[#437838]">
                    {report.explanation.total_rules_fired} Rules
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#A7D8FF]/25 border border-[#A7D8FF]">
                  <div className="text-xs text-[#2B6CB0]">Indikasi Penyakit</div>
                  <div className="text-xl font-bold text-[#1E4E8C]">
                    {report.conclusions.length} Hasil
                  </div>
                </div>
              </div>

              {/* Penanganan EMPTY_INPUT & NO_MATCH */}
              {report.status !== "OK" ? (
                <div className="p-5 rounded-2xl bg-[#FCF9F4] border border-[#E5C8A3] flex items-start gap-3 text-sm text-[#6B4A2B]">
                  <AlertTriangle className="w-5 h-5 text-[#B57A4E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#2D2A26] mb-1">
                      {report.status === "EMPTY_INPUT"
                        ? "Input Gejala Masih Kosong"
                        : "Belum Ada Aturan yang Terpenuhi"}
                    </div>
                    <p>{report.message}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {report.conclusions.map((item, idx) => (
                    <div
                      key={item.disease.code}
                      className={`p-5 md:p-6 rounded-2xl border ${
                        idx === 0
                          ? "bg-[#FCF9F4] border-[#6BAF5D] ring-1 ring-[#6BAF5D]/30"
                          : "bg-white border-[#EAE0D0]"
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-3 py-0.5 rounded-full bg-[#6BAF5D] text-white text-xs font-bold">
                              Peringkat #{idx + 1}
                            </span>
                            <span className="font-mono text-xs font-bold text-[#8C5834]">
                              {item.disease.code} • {item.disease.category}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                item.disease.urgency.includes("Darurat")
                                  ? "bg-red-100 text-red-700"
                                  : item.disease.urgency === "Tinggi"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-[#6BAF5D]/15 text-[#437838]"
                              }`}
                            >
                              {item.disease.urgency}
                            </span>
                          </div>
                          <h3 className="text-lg md:text-xl font-bold text-[#2D2A26]">
                            {item.disease.name}
                          </h3>
                        </div>

                        <div className="md:text-right shrink-0">
                          <div className="font-pixel text-2xl md:text-3xl text-[#559249]">
                            {item.percentage.toFixed(2)}%
                          </div>
                          <div className="text-xs font-mono text-[#5C564E] mt-0.5">
                            CF = {item.cf_final.toFixed(4)} ({item.confidence_label})
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[#5C564E] mt-3 leading-relaxed">
                        {item.disease.description}
                      </p>

                      {/* Pertolongan Pertama */}
                      <div className="mt-4 p-4 rounded-xl bg-white border border-[#EAE0D0]">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C5834] mb-2">
                          <CheckCircle2 className="w-4 h-4 text-[#6BAF5D]" />
                          Saran Penanganan Awal
                        </div>
                        <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#2D2A26]">
                          {item.disease.first_aid.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                        <div className="mt-3 pt-2 border-t border-[#F2EBE0] text-xs text-[#8C5834]">
                          Rujukan: {item.disease.reference}
                        </div>
                      </div>

                      {/* Langkah Perhitungan CF Combine */}
                      <div className="mt-3 p-4 rounded-xl bg-[#F9FAFB] border border-[#EAE0D0] text-xs">
                        <div className="font-bold text-[#2D2A26] mb-1.5 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#6BAF5D]" />
                          Langkah Kombinasi Certainty Factor ({item.disease.code}):
                        </div>
                        <ul className="space-y-1 font-mono text-[#5C564E]">
                          {item.combination_steps.map((st) => (
                            <li key={st.step}>
                              Tahap {st.step}: {st.formula_text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Explanation Facility: Jejak Aturan Aktif */}
              {report.explanation.fired_rules.length > 0 && (
                <div className="pt-4 border-t border-[#EFE6D9] space-y-3">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-[#6BAF5D]" />
                    <div>
                      <h3 className="font-bold text-[#2D2A26] text-base">
                        Explanation Facility (Jejak Aturan Aktif / Fired Rules)
                      </h3>
                      <p className="text-xs text-[#5C564E]">
                        {report.explanation.summary}
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-[#EFE6D9] rounded-2xl">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#FCF9F4] border-b border-[#EFE6D9] text-xs font-bold uppercase text-[#8C5834]">
                          <th className="py-2.5 px-3">Rule</th>
                          <th className="py-2.5 px-3">Fakta Terpenuhi (CF User)</th>
                          <th className="py-2.5 px-3">Kesimpulan</th>
                          <th className="py-2.5 px-3">CF Pakar</th>
                          <th className="py-2.5 px-3">min(CF User)</th>
                          <th className="py-2.5 px-3">CF Rule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2EBE0]">
                        {report.explanation.fired_rules.map((fr) => (
                          <tr key={fr.rule_code} className="hover:bg-[#FCF9F4]/60">
                            <td className="py-2.5 px-3 font-mono font-bold text-[#559249]">
                              {fr.rule_code}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-xs text-[#2D2A26]">
                              {fr.matched_facts
                                .map((f) => `${f.code} (${f.cf_user})`)
                                .join(" AND ")}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold text-[#B57A4E]">
                              {fr.conclusion_code}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-xs">
                              {fr.cf_pakar.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-xs">
                              {fr.cf_user_min.toFixed(2)}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold text-[#559249]">
                              {fr.cf_rule.toFixed(4)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Knowledge Base Explorer */}
        <KnowledgeExplorer />

        {/* Footer ala Design System Strip di Referensi Blockfolio */}
        <footer className="bg-white border border-[#E7DED1] rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <VoxelGrassBlock className="w-7 h-7" />
            <div>
              <div className="font-bold text-sm text-[#2D2A26]">
                PawBlock — Sistem Pakar Skrining Penyakit Kucing
              </div>
              <div className="text-xs text-[#8C5834]">
                Forward Chaining + Certainty Factor • Dokumentasi Teknis di README.md
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5834] mr-1">
              Palet:
            </span>
            {["#6BAF5D", "#B57A4E", "#F5E6D3", "#A7D8FF", "#F9FAFB"].map((hex) => (
              <span
                key={hex}
                title={hex}
                className="w-6 h-6 rounded-lg border border-[#DCD0BF] inline-block"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
