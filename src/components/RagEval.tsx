"use client";
import { useEffect, useState } from "react";
import { Play, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Card, SectionTitle, Label } from "./ui";
import { ragEvalCases } from "@/lib/data";

export default function RagEval({ toast }: { toast: (m: string) => void }) {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [jitter, setJitter] = useState(0);
  const [filter, setFilter] = useState<"all" | "pass" | "fail">("all");

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setProgress(p => {
      if (p >= 100) { clearInterval(id); setRunning(false); setJitter(j => (j + 1) % 3); toast("Evaluación RAG completada — 8 casos relevados"); return 100; }
      return p + 4;
    }), 90);
    return () => clearInterval(id);
  }, [running, toast]);

  const adj = (v: number) => Math.min(0.99, Math.max(0.3, v + jitter * 0.015));
  const cases = ragEvalCases.map(c => ({ ...c, score: adj(c.score) }));
  const shown = cases.filter(c => filter === "all" || (filter === "pass" ? c.score >= 0.75 : c.score < 0.75));
  const avg = (k: "score" | "ctx") => cases.reduce((s, c) => s + adj(c[k]), 0) / cases.length;

  const metrics = [
    { label: "Faithfulness", desc: "Fidelidad de la respuesta a la fuente", value: avg("score"), color: "#206bc4" },
    { label: "Context Precision", desc: "Relevancia del contexto recuperado", value: avg("ctx"), color: "#2b7a3d" },
    { label: "Answer Relevancy", desc: "La respuesta atiende la pregunta", value: adj(0.87), color: "#f59e0b" },
    { label: "Context Recall", desc: "Cobertura de la información necesaria", value: adj(0.84), color: "#e8590c" },
  ];

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
        <div>
          <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Evaluación RAG</p>
          <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">Evaluación RAG</h1>
          <p className="text-[14px] text-[#667382] m-0">Calidad de respuestas del asistente contra los manuales indexados</p>
        </div>
        <button disabled={running} onClick={() => { setProgress(0); setRunning(true); }} className="h-[36px] px-4 rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] disabled:opacity-60 text-white text-[13.5px] font-semibold border-0 cursor-pointer inline-flex items-center gap-2">
          {running ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />} {running ? `Evaluando… ${progress}%` : "Ejecutar evaluación"}
        </button>
      </div>

      {running && <div className="h-2 bg-[#eef2f6] dark:bg-[#26313f] rounded-full overflow-hidden mb-4"><div className="h-full bg-[#206bc4] rounded-full transition-all" style={{ width: `${progress}%` }} /></div>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {metrics.map(m => (
          <Card key={m.label}>
            <Label>{m.label}</Label>
            <div className="flex items-end gap-3 mt-2.5">
              <p className="text-[28px] font-bold leading-none m-0" style={{ color: m.color }}>{m.value.toFixed(2)}</p>
              <p className="text-[11.5px] text-[#8a99ad] leading-snug m-0 pb-0.5">{m.desc}</p>
            </div>
            <div className="h-2 rounded-full bg-[#eef2f6] dark:bg-[#26313f] mt-3 overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${m.value * 100}%`, background: m.color }} /></div>
          </Card>
        ))}
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-4 flex flex-wrap items-center gap-3 border-b border-[#e6ebf1] dark:border-[#2b3542]">
          <SectionTitle><span className="block">Casos de prueba ({shown.length})</span></SectionTitle>
          <div className="ml-auto flex gap-1 bg-[#f1f4f8] dark:bg-[#111822] p-1 rounded-[6px]">
            {([["all", "Todos"], ["pass", "Aprobados"], ["fail", "A revisar"]] as const).map(([v, l]) => (
              <button key={v} onClick={() => setFilter(v)} className={`px-3 py-1.5 rounded-[4px] text-[12.5px] font-medium border-0 cursor-pointer ${filter === v ? "bg-white dark:bg-[#2b3542] shadow-sm text-[#1d2733] dark:text-white" : "bg-transparent text-[#667382]"}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] border-collapse min-w-[720px]">
            <thead><tr className="text-left text-[#667382] bg-[#f8fafc] dark:bg-[#111822]">{["Pregunta", "Respuesta esperada", "Contexto", "Score", "Resultado"].map(h => <th key={h} className="py-3 px-4 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {shown.map((c, i) => (
                <tr key={i} className="border-t border-[#eef2f6] dark:border-[#26313f] hover:bg-[#f8fafc] dark:hover:bg-[#111822]">
                  <td className="py-3 px-4 font-medium text-[#1d2733] dark:text-white max-w-[240px]">{c.q}</td>
                  <td className="py-3 px-4 text-[#667382] max-w-[240px]">{c.expected}</td>
                  <td className="py-3 px-4"><div className="w-24 h-2 bg-[#eef2f6] dark:bg-[#26313f] rounded-full overflow-hidden"><div className="h-full bg-[#2b7a3d] rounded-full" style={{ width: `${c.ctx * 100}%` }} /></div><span className="text-[11px] text-[#8a99ad]">{c.ctx.toFixed(2)}</span></td>
                  <td className="py-3 px-4"><b style={{ color: c.score >= 0.75 ? "#2b7a3d" : "#d4352b" }}>{c.score.toFixed(2)}</b></td>
                  <td className="py-3 px-4">{c.score >= 0.75 ? <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2b7a3d] bg-[#e6f4ea] px-2.5 py-1 rounded-full"><CheckCircle2 size={13} /> APROBADO</span> : <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#d4352b] bg-[#fdecea] px-2.5 py-1 rounded-full"><XCircle size={13} /> A REVISAR</span>}</td>
                </tr>
              ))}
              {!shown.length && <tr><td colSpan={5} className="py-10 text-center text-[#667382]">Sin casos en este filtro</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3.5 text-[12px] text-[#8a99ad] bg-[#f8fafc] dark:bg-[#111822]">Umbral de aprobación: 0,75 · El caso “EPP dieléctrico” requiere reforzar el fragmento de seguridad eléctrica en el manual del motor.</div>
      </Card>
    </div>
  );
}
