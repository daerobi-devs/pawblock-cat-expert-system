import symptomsData from "../knowledge_base/symptoms.json";
import diseasesData from "../knowledge_base/diseases.json";
import rulesData from "../knowledge_base/rules.json";
import {
  DiagnosisConclusion,
  Disease,
  ExpertSystemReport,
  FiredRule,
  Rule,
  Symptom,
  UserFactInput,
} from "./types";
import { buildWorkingMemory, evaluateForwardChaining } from "./forwardChaining";
import {
  combineCertaintyFactors,
  computeRuleCF,
  getConfidenceLabel,
} from "./certaintyFactor";

export const SYMPTOMS: Symptom[] = symptomsData.symptoms as Symptom[];
export const DISEASES: Disease[] = diseasesData.diseases as Disease[];
export const RULES: Rule[] = rulesData.rules as Rule[];

export const CONFIDENCE_OPTIONS = [
  { label: "Tidak", value: 0.0 },
  { label: "Ragu", value: 0.4 },
  { label: "Cukup", value: 0.6 },
  { label: "Yakin", value: 0.8 },
  { label: "Pasti", value: 1.0 },
];

/**
 * Orkestrator Utama & Explanation Facility:
 * 1. Membangun Working Memory dari input pengguna (menangani input kosong/invalid).
 * 2. Menjalankan Forward Chaining untuk menemukan aturan yang aktif (Fired Rules).
 * 3. Menghitung CF per aturan & menggabungkan CF untuk penyakit yang sama.
 * 4. Menyusun laporan terstruktur berisi kesimpulan, jejak fakta, aturan aktif, dan langkah hitung.
 */
export function runCatExpertSystem(inputs: UserFactInput[]): ExpertSystemReport {
  const { memoryMap, validFacts } = buildWorkingMemory(inputs, SYMPTOMS);

  // Penanganan kasus input kosong
  if (validFacts.length === 0) {
    return {
      status: "EMPTY_INPUT",
      message:
        "Belum ada gejala yang dipilih. Silakan pilih minimal 1 gejala beserta tingkat keyakinannya.",
      conclusions: [],
      explanation: {
        summary: "Inferensi dihentikan karena Working Memory kosong.",
        working_memory: [],
        total_rules_evaluated: RULES.length,
        total_rules_fired: 0,
        fired_rules: [],
      },
    };
  }

  const rawFired = evaluateForwardChaining(memoryMap, RULES, SYMPTOMS, DISEASES);

  // Hitung CF_rule untuk setiap aturan yang aktif
  const firedRules: FiredRule[] = rawFired.map((r) => ({
    ...r,
    cf_rule: computeRuleCF(r.cf_pakar, r.cf_user_min),
  }));

  // Penanganan kasus tidak ada aturan yang cocok
  if (firedRules.length === 0) {
    return {
      status: "NO_MATCH",
      message:
        "Kombinasi gejala yang dipilih belum memenuhi premis lengkap dari aturan manapun pada basis pengetahuan. Tambahkan gejala pendukung lain atau konsultasikan langsung ke dokter hewan.",
      conclusions: [],
      explanation: {
        summary: `Dari ${validFacts.length} gejala di Working Memory dan ${RULES.length} aturan yang dievaluasi, tidak ada aturan yang seluruh premisnya terpenuhi.`,
        working_memory: validFacts,
        total_rules_evaluated: RULES.length,
        total_rules_fired: 0,
        fired_rules: [],
      },
    };
  }

  // Kelompokkan aturan aktif berdasarkan kode penyakit
  const grouped = new Map<string, FiredRule[]>();
  for (const fr of firedRules) {
    const list = grouped.get(fr.conclusion_code) ?? [];
    list.push(fr);
    grouped.set(fr.conclusion_code, list);
  }

  const diseaseMap = new Map(DISEASES.map((d) => [d.code, d]));
  const conclusions: DiagnosisConclusion[] = [];

  for (const [diseaseCode, ruleList] of grouped.entries()) {
    const disease = diseaseMap.get(diseaseCode);
    if (!disease) continue;

    const { cfFinal, steps } = combineCertaintyFactors(ruleList);
    const percentage = Number((cfFinal * 100).toFixed(2));

    conclusions.push({
      disease,
      cf_final: cfFinal,
      percentage,
      confidence_label: getConfidenceLabel(percentage),
      fired_rules: [...ruleList].sort((a, b) => b.cf_rule - a.cf_rule),
      combination_steps: steps,
    });
  }

  // Urutkan kesimpulan dari persentase CF tertinggi ke terendah
  conclusions.sort((a, b) => b.percentage - a.percentage);

  const top = conclusions[0];
  return {
    status: "OK",
    message: `Skrining selesai: ditemukan ${conclusions.length} indikasi penyakit dengan dugaan utama ${top.disease.name} (${top.percentage.toFixed(2)}%).`,
    conclusions,
    explanation: {
      summary: `Forward Chaining mengevaluasi ${RULES.length} aturan terhadap ${validFacts.length} fakta gejala, mengaktifkan ${firedRules.length} aturan, dan menghasilkan ${conclusions.length} kesimpulan terukur.`,
      working_memory: validFacts,
      total_rules_evaluated: RULES.length,
      total_rules_fired: firedRules.length,
      fired_rules: firedRules,
    },
  };
}
