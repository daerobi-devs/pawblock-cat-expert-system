"use client";

import React, { useState } from "react";
import { DISEASES, RULES, SYMPTOMS } from "../../engine/explanation";
import { BookOpen, GitBranch, Search, Stethoscope } from "lucide-react";

type TabKey = "symptoms" | "rules" | "diseases";

export function KnowledgeExplorer() {
  const [tab, setTab] = useState<TabKey>("rules");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredSymptoms = SYMPTOMS.filter(
    (s) =>
      s.code.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.question.toLowerCase().includes(q)
  );

  const filteredRules = RULES.filter(
    (r) =>
      r.code.toLowerCase().includes(q) ||
      r.conclusion.toLowerCase().includes(q) ||
      r.premises.join(" ").toLowerCase().includes(q) ||
      r.explanation.toLowerCase().includes(q)
  );

  const filteredDiseases = DISEASES.filter(
    (d) =>
      d.code.toLowerCase().includes(q) ||
      d.name.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
  );

  return (
    <section
      id="knowledge-base"
      className="bg-white border border-[#E7DED1] rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B57A4E]">
            Basis Pengetahuan Terstruktur
          </p>
          <h2 className="font-pixel text-2xl md:text-3xl text-[#2D2A26] mt-1">
            Knowledge Base
          </h2>
          <p className="text-sm text-[#5C564E] mt-1.5 max-w-2xl">
            Seluruh fakta gejala, aturan produksi IF-THEN, dan daftar penyakit kucing
            bersumber dari Cornell Feline Health Center, MSD Veterinary Manual, dan
            International Cat Care.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#8C8378] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kode (G01, R07, P03)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FCF9F4] border border-[#E5D9C8] rounded-full focus:outline-none focus:ring-2 focus:ring-[#6BAF5D]"
          />
        </div>
      </div>

      {/* Pill Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("rules")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
            tab === "rules"
              ? "bg-[#6BAF5D] text-white shadow-sm"
              : "bg-[#F5E6D3]/70 text-[#2D2A26] hover:bg-[#F5E6D3]"
          }`}
        >
          <GitBranch className="w-4 h-4" />
          Aturan IF-THEN ({RULES.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("symptoms")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
            tab === "symptoms"
              ? "bg-[#6BAF5D] text-white shadow-sm"
              : "bg-[#F5E6D3]/70 text-[#2D2A26] hover:bg-[#F5E6D3]"
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          Gejala ({SYMPTOMS.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("diseases")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
            tab === "diseases"
              ? "bg-[#6BAF5D] text-white shadow-sm"
              : "bg-[#F5E6D3]/70 text-[#2D2A26] hover:bg-[#F5E6D3]"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Penyakit &amp; Solusi ({DISEASES.length})
        </button>
      </div>

      {/* Table / Cards */}
      {tab === "rules" && (
        <div className="overflow-x-auto border border-[#EFE6D9] rounded-2xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#FCF9F4] border-b border-[#EFE6D9] text-xs font-bold uppercase tracking-wider text-[#8C5834]">
                <th className="py-3.5 px-4 w-20">Rule</th>
                <th className="py-3.5 px-4 w-48">Premis (IF)</th>
                <th className="py-3.5 px-4 w-24">THEN</th>
                <th className="py-3.5 px-4 w-24">CF Pakar</th>
                <th className="py-3.5 px-4">Penjelasan Klinis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EBE0]">
              {filteredRules.map((r) => (
                <tr key={r.code} className="hover:bg-[#FCF9F4]/80">
                  <td className="py-3 px-4 font-mono font-bold text-[#559249]">
                    {r.code}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#2D2A26]">
                    {r.premises.join(` ${r.operator} `)}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#B57A4E]">
                    {r.conclusion}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6BAF5D]/15 text-[#437838] font-mono text-xs font-bold">
                      {r.cf_pakar.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#5C564E]">{r.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "symptoms" && (
        <div className="overflow-x-auto border border-[#EFE6D9] rounded-2xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#FCF9F4] border-b border-[#EFE6D9] text-xs font-bold uppercase tracking-wider text-[#8C5834]">
                <th className="py-3.5 px-4 w-20">Kode</th>
                <th className="py-3.5 px-4 w-48">Kategori</th>
                <th className="py-3.5 px-4">Gejala Klinis yang Diamati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EBE0]">
              {filteredSymptoms.map((s) => (
                <tr key={s.code} className="hover:bg-[#FCF9F4]/80">
                  <td className="py-3 px-4 font-mono font-bold text-[#559249]">
                    {s.code}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#8C5834]">
                    {s.category}
                  </td>
                  <td className="py-3 px-4 text-[#2D2A26]">{s.question}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "diseases" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDiseases.map((d) => (
            <div
              key={d.code}
              className="p-5 rounded-2xl bg-[#FCF9F4] border border-[#EAE0D0] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5D9C8] font-mono text-xs font-bold text-[#559249]">
                    {d.code} • {d.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      d.urgency.includes("Darurat")
                        ? "bg-red-100 text-red-700"
                        : d.urgency === "Tinggi"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-[#6BAF5D]/15 text-[#437838]"
                    }`}
                  >
                    {d.urgency}
                  </span>
                </div>
                <h3 className="font-bold text-[#2D2A26] text-base">{d.name}</h3>
                <p className="text-sm text-[#5C564E] mt-1.5 leading-relaxed">
                  {d.description}
                </p>
              </div>
              <div className="text-xs text-[#8C5834] pt-2 border-t border-[#EAE0D0] font-medium">
                Rujukan: {d.reference}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
