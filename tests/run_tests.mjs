/**
 * Script Pengujian Otomatis (Zero Dependencies, Node.js ESM)
 * Memverifikasi 8 kasus uji di tests/test_cases.json terhadap knowledge_base/rules.json.
 * Jalankan dengan: node tests/run_tests.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const symptoms = JSON.parse(
  fs.readFileSync(path.join(rootDir, "knowledge_base/symptoms.json"), "utf8")
).symptoms;
const diseases = JSON.parse(
  fs.readFileSync(path.join(rootDir, "knowledge_base/diseases.json"), "utf8")
).diseases;
const rules = JSON.parse(
  fs.readFileSync(path.join(rootDir, "knowledge_base/rules.json"), "utf8")
).rules;
const testCases = JSON.parse(
  fs.readFileSync(path.join(rootDir, "tests/test_cases.json"), "utf8")
).test_cases;

const symptomSet = new Set(symptoms.map((s) => s.code));
const diseaseMap = new Map(diseases.map((d) => [d.code, d]));

function runInference(inputs) {
  const memory = new Map();
  for (const item of inputs) {
    if (!symptomSet.has(item.code)) continue;
    const cf = Math.max(0, Math.min(1, Number(item.cf_user) || 0));
    if (cf > 0) memory.set(item.code, Math.max(memory.get(item.code) ?? 0, cf));
  }

  if (memory.size === 0) {
    return { status: "EMPTY_INPUT", top: null, fired: [], conclusions: [] };
  }

  const fired = [];
  for (const r of rules) {
    if (r.premises.every((p) => memory.has(p))) {
      const minUser = Math.min(...r.premises.map((p) => memory.get(p)));
      const cfRule = Number((r.cf_pakar * minUser).toFixed(4));
      fired.push({ code: r.code, conclusion: r.conclusion, cf_rule: cfRule });
    }
  }

  if (fired.length === 0) {
    return { status: "NO_MATCH", top: null, fired: [], conclusions: [] };
  }

  const grouped = new Map();
  for (const fr of fired) {
    const list = grouped.get(fr.conclusion) ?? [];
    list.push(fr);
    grouped.set(fr.conclusion, list);
  }

  const conclusions = [];
  for (const [dCode, list] of grouped.entries()) {
    list.sort((a, b) => b.cf_rule - a.cf_rule);
    let cf = list[0].cf_rule;
    for (let i = 1; i < list.length; i++) {
      cf = Number((cf + list[i].cf_rule * (1 - cf)).toFixed(4));
    }
    conclusions.push({
      code: dCode,
      name: diseaseMap.get(dCode)?.name ?? dCode,
      cf_final: cf,
      percentage: Number((cf * 100).toFixed(2)),
    });
  }

  conclusions.sort((a, b) => b.percentage - a.percentage);
  return {
    status: "OK",
    top: conclusions[0],
    fired: fired.map((f) => f.code),
    conclusions,
  };
}

let passed = 0;
console.log("=== HASIL PENGUJIAN SISTEM PAKAR PAWBLOCK (8 KASUS UJI) ===\n");

for (const tc of testCases) {
  const res = runInference(tc.inputs);
  const statusMatch = res.status === tc.expected_status;
  const topMatch =
    (res.top ? res.top.code : null) === tc.expected_top_disease;
  const rulesMatch =
    tc.expected_fired_rules.every((r) => res.fired.includes(r)) &&
    res.fired.length === tc.expected_fired_rules.length;

  const ok = statusMatch && topMatch && rulesMatch;
  if (ok) passed++;

  console.log(
    `[${ok ? "PASS" : "FAIL"}] ${tc.id} - ${tc.name}`
  );
  console.log(
    `       Status: ${res.status} | Top: ${
      res.top ? `${res.top.code} (${res.top.percentage}%)` : "None"
    } | Rules: [${res.fired.join(", ")}]`
  );
}

console.log(`\nRingkasan: ${passed}/${testCases.length} kasus uji LULUS.`);
if (passed !== testCases.length) {
  process.exit(1);
}
