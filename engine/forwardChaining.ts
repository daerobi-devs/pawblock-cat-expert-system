import { Disease, FiredRule, MatchedFact, Rule, Symptom, UserFactInput } from "./types";

/**
 * Validasi dan bangun Working Memory dari fakta gejala yang diinput pengguna.
 * Menangani nilai di luar rentang [0, 1] atau kode gejala tidak dikenal secara aman.
 */
export function buildWorkingMemory(
  inputs: UserFactInput[],
  symptoms: Symptom[]
): {
  memoryMap: Map<string, number>;
  validFacts: MatchedFact[];
} {
  const symptomByCode = new Map(symptoms.map((s) => [s.code, s]));
  const memoryMap = new Map<string, number>();
  const validFacts: MatchedFact[] = [];

  for (const item of inputs) {
    const symptom = symptomByCode.get(item.code);
    if (!symptom) continue;

    // Pastikan nilai CF berada pada rentang valid [0, 1]
    const clampedCF = Math.max(0, Math.min(1, Number(item.cf_user) || 0));
    if (clampedCF <= 0) continue;

    // Jika kode gejala dikirim duplikat, pertahankan keyakinan tertinggi
    const prev = memoryMap.get(item.code) ?? 0;
    const finalCF = Math.max(prev, clampedCF);
    memoryMap.set(item.code, finalCF);
  }

  for (const [code, cf_user] of memoryMap.entries()) {
    const sym = symptomByCode.get(code)!;
    validFacts.push({
      code,
      question: sym.question,
      cf_user,
    });
  }

  return { memoryMap, validFacts };
}

/**
 * Mesin Inferensi Forward Chaining:
 * Menelusuri seluruh aturan (IF premises THEN conclusion) secara maju dari Working Memory.
 * Sebuah aturan aktif (fired) apabila SEMUA premis gejalanya terpenuhi di Working Memory.
 */
export function evaluateForwardChaining(
  memoryMap: Map<string, number>,
  rules: Rule[],
  symptoms: Symptom[],
  diseases: Disease[]
): Omit<FiredRule, "cf_rule">[] {
  const symptomMap = new Map(symptoms.map((s) => [s.code, s]));
  const diseaseMap = new Map(diseases.map((d) => [d.code, d]));
  const fired: Omit<FiredRule, "cf_rule">[] = [];

  for (const rule of rules) {
    // Evaluasi premis IF: seluruh kode gejala pada rule.premises harus tersedia
    const isTriggered = rule.premises.every((premiseCode) =>
      memoryMap.has(premiseCode)
    );

    if (!isTriggered) continue;

    const matchedFacts: MatchedFact[] = rule.premises.map((premiseCode) => ({
      code: premiseCode,
      question: symptomMap.get(premiseCode)?.question ?? premiseCode,
      cf_user: memoryMap.get(premiseCode) ?? 0,
    }));

    // Untuk operator AND, ambil nilai keyakinan pengguna minimum (logika fuzzy MIN)
    const cfUserMin = Math.min(...matchedFacts.map((f) => f.cf_user));
    const disease = diseaseMap.get(rule.conclusion);

    fired.push({
      rule_code: rule.code,
      conclusion_code: rule.conclusion,
      conclusion_name: disease ? disease.name : rule.conclusion,
      matched_facts: matchedFacts,
      cf_user_min: cfUserMin,
      cf_pakar: rule.cf_pakar,
      explanation: rule.explanation,
    });
  }

  return fired;
}
