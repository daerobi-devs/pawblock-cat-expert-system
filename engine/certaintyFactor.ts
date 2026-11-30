import { CFCombinationStep, FiredRule } from "./types";

/**
 * Menghitung Certainty Factor untuk satu aturan yang aktif:
 *   CF_rule = CF_pakar * min(CF_user_premis)
 */
export function computeRuleCF(cfPakar: number, cfUserMin: number): number {
  return Number((cfPakar * cfUserMin).toFixed(4));
}

/**
 * Mengombinasikan beberapa bukti (aturan aktif) yang mengarah pada kesimpulan penyakit sama:
 *   CF_combine(CF1, CF2) = CF1 + CF2 * (1 - CF1)
 *
 * Mengembalikan nilai CF akhir sekaligus jejak langkah perhitungannya untuk Explanation Facility.
 */
export function combineCertaintyFactors(rules: FiredRule[]): {
  cfFinal: number;
  steps: CFCombinationStep[];
} {
  if (rules.length === 0) {
    return { cfFinal: 0, steps: [] };
  }

  // Urutkan aturan dari CF terbesar agar penelusuran kombinasi konsisten dan mudah dibaca
  const sorted = [...rules].sort((a, b) => b.cf_rule - a.cf_rule);
  let currentCF = sorted[0].cf_rule;

  const steps: CFCombinationStep[] = [
    {
      step: 1,
      rule_code: sorted[0].rule_code,
      cf_before: 0,
      cf_added: sorted[0].cf_rule,
      cf_after: currentCF,
      formula_text: `CF_awal (${sorted[0].rule_code}) = ${sorted[0].cf_pakar.toFixed(2)} * ${sorted[0].cf_user_min.toFixed(2)} = ${currentCF.toFixed(4)}`,
    },
  ];

  for (let i = 1; i < sorted.length; i++) {
    const next = sorted[i];
    const prev = currentCF;
    const combined = prev + next.cf_rule * (1 - prev);
    currentCF = Number(combined.toFixed(4));

    steps.push({
      step: i + 1,
      rule_code: next.rule_code,
      cf_before: prev,
      cf_added: next.cf_rule,
      cf_after: currentCF,
      formula_text: `${prev.toFixed(4)} + ${next.cf_rule.toFixed(4)} * (1 - ${prev.toFixed(4)}) = ${currentCF.toFixed(4)}`,
    });
  }

  return { cfFinal: currentCF, steps };
}

/**
 * Mengelompokkan persentase CF akhir ke dalam kategori interpretasi yang mudah dipahami pengguna.
 */
export function getConfidenceLabel(percentage: number): string {
  if (percentage >= 80) return "Sangat Kuat";
  if (percentage >= 60) return "Kuat";
  if (percentage >= 40) return "Sedang (Indikatif)";
  return "Rendah (Perlu Observasi)";
}
