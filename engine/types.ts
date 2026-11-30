/**
 * Definisi tipe data inti untuk Sistem Pakar Skrining Penyakit Kucing (PawBlock).
 * Memisahkan kontrak data antara Knowledge Base (JSON), Inference Engine, dan Antarmuka Web.
 */

export interface Symptom {
  code: string;
  category: string;
  question: string;
}

export interface Disease {
  code: string;
  name: string;
  category: string;
  urgency: "Sedang" | "Tinggi" | "Darurat (Segera ke Dokter Hewan)";
  description: string;
  first_aid: string[];
  reference: string;
}

export interface Rule {
  code: string;
  premises: string[];
  operator: "AND" | "SINGLE";
  conclusion: string;
  cf_pakar: number;
  explanation: string;
}

export interface UserFactInput {
  code: string;
  cf_user: number; // Rentang valid: 0.0 s/d 1.0
}

export interface MatchedFact {
  code: string;
  question: string;
  cf_user: number;
}

export interface FiredRule {
  rule_code: string;
  conclusion_code: string;
  conclusion_name: string;
  matched_facts: MatchedFact[];
  cf_user_min: number;
  cf_pakar: number;
  cf_rule: number;
  explanation: string;
}

export interface CFCombinationStep {
  step: number;
  rule_code: string;
  cf_before: number;
  cf_added: number;
  cf_after: number;
  formula_text: string;
}

export interface DiagnosisConclusion {
  disease: Disease;
  cf_final: number;
  percentage: number;
  confidence_label: string;
  fired_rules: FiredRule[];
  combination_steps: CFCombinationStep[];
}

export interface InferenceExplanation {
  summary: string;
  working_memory: MatchedFact[];
  total_rules_evaluated: number;
  total_rules_fired: number;
  fired_rules: FiredRule[];
}

export interface ExpertSystemReport {
  status: "OK" | "EMPTY_INPUT" | "NO_MATCH";
  message: string;
  conclusions: DiagnosisConclusion[];
  explanation: InferenceExplanation;
}
