"use client";
import { useState } from "react";
import { Share2, SlidersHorizontal, Trophy, Grid3X3 } from "lucide-react";
import { Card, SectionTitle } from "./ui";
import { BarCompare, RocCurve } from "./charts";
import { modelMetrics } from "@/lib/data";

export default function Models() {
  const [chosen, setChosen] = useState<"A" | "B">("B");
  const [tab, setTab] = useState(modelMetrics[0].key);
  const active = modelMetrics.find(m => m.key === tab)!;

  const models = [
    { id: "A" as const, icon: <Share2 size={22} />, name: "Regresión Logística clásica", sub: "clásica / interpretativa", color: "#206bc4", params: [["Penalty", "ninguna"], ["C", "1.0"], ["Balanceo", "sin balancear"], ["Solver", "lbfgs"], ["Features", "ventanas 6/12/24 h"]], note: "Coeficientes directos: ideal para explicar al equipo de mantenimiento por qué se dispara una alerta." },
    { id: "B" as const, icon: <SlidersHorizontal size={22} />, name: "Regresión Logística balanceada", sub: "regularizada y balanceada", color: "#f59e0b", params: [["Penalty", "L2"], ["C", "0.1"], ["Balanceo", "class_weight='balanced'"], ["Solver", "lbfgs"], ["Features", "ventanas 6/12/24 h + ratios"]], note: "Mejor recall en la clase minoritaria (fallas) con probabilidad mejor calibrada. Recomendada para producción." },
  ];

  const cm = chosen === "A" ? { tp: 83, fn: 17, fp: 23, tn: 377 } : { tp: 89, fn: 11, fp: 17, tn: 383 };
  const total = cm.tp + cm.fn + cm.fp + cm.tn;

  return (
    <div className="animate-fadeUp">
      <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Comparación de modelos</p>
      <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5 mb-1">Comparación de modelos</h1>
      <p className="text-[14px] text-[#667382] mt-0 mb-5">2 variantes de Regresión Logística · Validación temporal · Sin data leakage</p>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {models.map(m => (
          <button key={m.id} onClick={() => setChosen(m.id)} className={`text-left rounded-lg border p-5 cursor-pointer transition bg-white dark:bg-[#1a2129] ${chosen === m.id ? "border-[#206bc4] ring-2 ring-[#206bc4]/20" : "border-[#e2e7ee] dark:border-[#2b3542] hover:border-[#206bc4]/60"}`}>
            <div className="flex items-start gap-3.5">
              <span className="w-12 h-12 rounded-[10px] grid place-items-center shrink-0" style={{ background: m.id === "A" ? "#eaf2fb" : "#fef3e2", color: m.id === "A" ? "#206bc4" : "#b7791f" }}>{m.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[16px] font-bold text-[#1d2733] dark:text-white m-0">{m.name}</h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#f1f4f8] dark:bg-[#26313f] text-[#667382]">Modelo {m.id}</span>
                  {m.id === "B" && <span className="text-[11px] font-bold px-2 py-0.5 rounded-full text-white bg-[#206bc4] inline-flex items-center gap-1"><Trophy size={11} /> RECOMENDADO</span>}
                </div>
                <p className="text-[12.5px] text-[#667382] m-0 mt-0.5">{m.sub}</p>
              </div>
              <span className={`w-5 h-5 rounded-full border-2 grid place-items-center shrink-0 ${chosen === m.id ? "border-[#206bc4]" : "border-[#cbd5e1]"}`}>{chosen === m.id && <span className="w-2.5 h-2.5 rounded-full bg-[#206bc4]" />}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {m.params.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 text-[12.5px] border-b border-dashed border-[#e6ebf1] dark:border-[#26313f] pb-1.5"><span className="text-[#8a99ad]">{k}</span><b className="text-[#1d2733] dark:text-white font-medium text-right">{v}</b></div>
              ))}
            </div>
            <p className="text-[13px] text-[#667382] leading-relaxed mt-3 mb-0">{m.note}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1 bg-[#f1f4f8] dark:bg-[#111822] rounded-[6px] p-1 mb-4 w-fit max-w-full">
        {modelMetrics.map(m => (
          <button key={m.key} onClick={() => setTab(m.key)} className={`px-3.5 py-1.5 rounded-[4px] text-[12.5px] font-medium border-0 cursor-pointer ${tab === m.key ? "bg-white dark:bg-[#2b3542] shadow-sm text-[#1d2733] dark:text-white" : "bg-transparent text-[#667382]"}`}>{m.label}</button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-4 items-start">
        <Card className="lg:col-span-7">
          <SectionTitle>{active.label} <span className="font-normal text-[13px] text-[#667382]">— {active.desc}</span></SectionTitle>
          <div className="flex items-center gap-6 mb-2">
            <span className="text-[40px] font-bold text-[#1d2733] dark:text-white leading-none">{(chosen === "A" ? active.a : active.b).toFixed(2)}</span>
            <span className="text-[13px] text-[#667382] leading-snug">Modelo {chosen} · {active.higherBetter ? "más alto es mejor" : "más bajo es mejor"}<br /><b className="text-[#206bc4]">Valor de la métrica seleccionada</b></span>
          </div>
          {modelMetrics.map(m => <BarCompare key={m.key} label={m.label} a={m.a} b={m.b} invert={!m.higherBetter} />)}
          <p className="text-[12.5px] text-[#8a99ad] mt-3 mb-0">Conjunto de prueba: 500 ventanas temporales posteriores al entrenamiento (split temporal 70/30).</p>
        </Card>

        <div className="lg:col-span-5 space-y-4">
          <Card>
            <SectionTitle>Curva ROC</SectionTitle>
            <div className="flex justify-center"><RocCurve /></div>
          </Card>
          <Card>
            <SectionTitle><span className="inline-flex items-center gap-2"><Grid3X3 size={17} className="text-[#206bc4]" /> Matriz de confusión — Modelo {chosen}</span></SectionTitle>
            <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-center text-[13px] max-w-[320px] mx-auto">
              <span /> <span className="font-semibold text-[#667382] py-1">Predicho falla</span><span className="font-semibold text-[#667382] py-1">Predicho OK</span>
              <span className="font-semibold text-[#667382] flex items-center pr-1">Real falla</span>
              <div className="rounded-md py-4 bg-[#206bc4] text-white"><b className="text-[18px]">{cm.tp}</b><br /><span className="text-[11px] opacity-80">TP</span></div>
              <div className="rounded-md py-4 bg-[#fdecea] text-[#d4352b] dark:bg-[#3a1d1a]"><b className="text-[18px]">{cm.fn}</b><br /><span className="text-[11px] opacity-80">FN · no detectada</span></div>
              <span className="font-semibold text-[#667382] flex items-center pr-1">Real OK</span>
              <div className="rounded-md py-4 bg-[#fdf3e0] text-[#b7791f] dark:bg-[#3a2f1a]"><b className="text-[18px]">{cm.fp}</b><br /><span className="text-[11px] opacity-80">FP · falsa alarma</span></div>
              <div className="rounded-md py-4 bg-[#e6f4ea] text-[#2b7a3d] dark:bg-[#1a2e22]"><b className="text-[18px]">{cm.tn}</b><br /><span className="text-[11px] opacity-80">TN</span></div>
            </div>
            <p className="text-center text-[12px] text-[#8a99ad] mt-3 mb-0">n = {total} ventanas · Accuracy {(((cm.tp + cm.tn) / total) * 100).toFixed(1)}%</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
