"use client";
import { useMemo, useState } from "react";
import { CalendarClock, DollarSign, Target, Wrench, Search } from "lucide-react";
import { Card, SectionTitle, Label } from "./ui";
import { Sparkline } from "./charts";
import { genSeries, type Machine, riskLevel } from "@/lib/data";

export default function Prediction({ machines, onCreateOrder, toast }: { machines: Machine[]; onCreateOrder: (m: Machine) => void; toast: (msg: string) => void }) {
  const [horizon, setHorizon] = useState(72);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");

  const adjusted = useMemo(() => machines.map(m => {
    const factor = horizon === 24 ? 0.55 : horizon === 48 ? 0.8 : 1;
    const risk = Math.min(98, Math.round(m.risk * factor));
    return { ...m, adjRisk: risk, adjCost: Math.round(1800 * (risk / 100) * horizon * 0.4) };
  }).sort((a, b) => b.adjRisk - a.adjRisk), [machines, horizon]);

  const filtered = adjusted.filter(m => (filter === "Todos" || riskLevel(m.adjRisk).label === filter) && (m.name + m.code + m.plant).toLowerCase().includes(query.toLowerCase()));
  const selected = adjusted.find(m => m.id === selectedId) || adjusted[0];
  const predicted = adjusted.filter(m => m.adjRisk >= 55).length;
  const avoided = adjusted.reduce((s, m) => s + (m.risk >= 55 ? 1800 * Math.round(m.risk / 10) : 0), 0);

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
        <div>
          <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Predicción de fallas</p>
          <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">Predicción de fallas</h1>
          <p className="text-[14px] text-[#667382] m-0">Probabilidad de falla operativa según telemetría reciente</p>
        </div>
        <div className="flex items-center gap-1 bg-[#f1f4f8] dark:bg-[#111822] p-1 rounded-[6px] border border-[#e2e7ee] dark:border-[#2b3542]">
          {[24, 48, 72].map(h => (
            <button key={h} onClick={() => setHorizon(h)} className={`px-3.5 py-1.5 rounded-[4px] text-[12.5px] font-semibold border-0 cursor-pointer inline-flex items-center gap-1.5 ${horizon === h ? "bg-white dark:bg-[#2b3542] shadow-sm text-[#1d2733] dark:text-white" : "bg-transparent text-[#667382]"}`}><CalendarClock size={14} />{h} h</button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        <Card><div className="flex justify-between"><Label>Fallas predichas ({horizon} h)</Label><span className="text-[#d4352b]"><Target size={20} /></span></div><p className="text-[26px] font-bold m-0 mt-2 text-[#1d2733] dark:text-white">{predicted} equipos</p><p className="text-[12.5px] text-[#667382] m-0">Riesgo ≥ 55% en el horizonte</p></Card>
        <Card><div className="flex justify-between"><Label>Costo evitado estimado</Label><span className="text-[#2b7a3d]"><DollarSign size={20} /></span></div><p className="text-[26px] font-bold m-0 mt-2 text-[#2b7a3d]">${avoided.toLocaleString("es-AR")}</p><p className="text-[12.5px] text-[#667382] m-0">USD — parada evitada a $1,800/h</p></Card>
        <Card><div className="flex justify-between"><Label>Horizonte activo</Label><span className="text-[#206bc4]"><CalendarClock size={20} /></span></div><p className="text-[26px] font-bold m-0 mt-2 text-[#1d2733] dark:text-white">{horizon} horas</p><p className="text-[12.5px] text-[#667382] m-0">Ventana de predicción solicitada</p></Card>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 items-start">
        <Card className="lg:col-span-8 p-0 overflow-hidden">
          <div className="px-5 py-4 flex flex-wrap gap-3 items-center border-b border-[#e6ebf1] dark:border-[#2b3542]">
            <SectionTitle><span className="-mb-0 block">Equipos por riesgo</span></SectionTitle>
            <div className="ml-auto flex flex-wrap gap-2">
              <div className="relative">
                <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8a99ad]" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar equipo…" className="h-[34px] pl-8 pr-3 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-[#111822] text-[13px] w-[170px] outline-none focus:border-[#206bc4] text-[#1d2733] dark:text-white" />
              </div>
              <select value={filter} onChange={e => setFilter(e.target.value)} className="h-[34px] px-2.5 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-[#111822] text-[13px] text-[#1d2733] dark:text-white outline-none">
                {["Todos", "Crítico", "Alto", "Medio", "Bajo"].map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] border-collapse min-w-[640px]">
              <thead><tr className="text-left text-[#667382] bg-[#f8fafc] dark:bg-[#111822]">{["Equipo", "Prob. de falla", "Tendencia", "Falla est. en", "Estado"].map(h => <th key={h} className="py-3 px-4 font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {filtered.map(m => {
                  const lvl = riskLevel(m.adjRisk);
                  return (
                    <tr key={m.id} onClick={() => setSelectedId(m.id)} className={`border-t border-[#eef2f6] dark:border-[#26313f] cursor-pointer transition ${selected?.id === m.id ? "bg-[#eaf2fb] dark:bg-[#1e3a5c]/40" : "hover:bg-[#f8fafc] dark:hover:bg-[#111822]"}`}>
                      <td className="py-3 px-4"><b className="text-[#1d2733] dark:text-white">{m.name}</b><br /><span className="text-[12px] text-[#667382]">{m.code} · {m.plant}</span></td>
                      <td className="py-3 px-4 min-w-[150px]">
                        <div className="flex items-center gap-2"><div className="flex-1 h-2 bg-[#eef2f6] dark:bg-[#26313f] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${m.adjRisk}%`, background: lvl.color }} /></div><b style={{ color: lvl.color }}>{m.adjRisk}%</b></div>
                      </td>
                      <td className="py-3 px-4"><Sparkline data={genSeries(16, 50, 8, m.adjRisk / 18, m.id)} color={lvl.color} w={86} h={28} /></td>
                      <td className="py-3 px-4 font-medium text-[#425466] dark:text-[#a8b6c8]">{m.adjRisk >= 55 ? m.eta : "—"}</td>
                      <td className="py-3 px-4"><span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ color: lvl.color, background: lvl.bg }}>{lvl.label}</span></td>
                    </tr>
                  );
                })}
                {!filtered.length && <tr><td colSpan={5} className="py-10 text-center text-[#667382]">Sin equipos para ese filtro</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-4">
          {selected && (
            <Card className="animate-fadeUp" key={selected.id}>
              <Label>Equipo seleccionado</Label>
              <h3 className="text-[17px] font-bold text-[#1d2733] dark:text-white m-0 mt-1.5">{selected.name}</h3>
              <p className="text-[12.5px] text-[#667382] mt-1 mb-0">{selected.code} · {selected.type} · {selected.plant}</p>
              <div className="flex items-center gap-3 mt-4 bg-[#f8fafc] dark:bg-[#111822] rounded-lg p-3.5">
                <span className="text-[30px] font-bold leading-none" style={{ color: riskLevel(selected.adjRisk).color }}>{selected.adjRisk}%</span>
                <span className="text-[12.5px] text-[#667382] leading-snug">probabilidad de falla<br />en {horizon} horas</span>
                <span className="ml-auto text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ color: riskLevel(selected.adjRisk).color, background: riskLevel(selected.adjRisk).bg }}>{riskLevel(selected.adjRisk).label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                {[["Temp.", `${selected.temperature}°C`], ["Vibración", `${selected.vibration} mm/s`], ["Presión", `${selected.pressure} bar`]].map(([l, v]) => (
                  <div key={l} className="border border-[#e6ebf1] dark:border-[#2b3542] rounded-[6px] py-2.5"><p className="text-[11px] text-[#8a99ad] m-0 uppercase tracking-wide">{l}</p><p className="text-[14px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">{v}</p></div>
                ))}
              </div>
              <p className="text-[13px] text-[#425466] dark:text-[#a8b6c8] leading-relaxed mt-4 mb-0"><b className="text-[#1d2733] dark:text-white">Causa probable:</b> {selected.cause || "—"}</p>
              {selected.adjRisk >= 55 && <p className="text-[13px] text-[#425466] dark:text-[#a8b6c8] leading-relaxed mt-1.5 mb-0"><b className="text-[#1d2733] dark:text-white">Impacto si no se actúa:</b> parada no planificada ≈ ${selected.adjCost.toLocaleString("es-AR")} USD en {horizon} h.</p>}
              <button onClick={() => { onCreateOrder(selected); toast(`Orden de trabajo creada para ${selected.name}`); }} className="mt-4 w-full h-[38px] rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-[13.5px] font-semibold border-0 cursor-pointer inline-flex items-center justify-center gap-2"><Wrench size={16} /> Crear orden de trabajo</button>
            </Card>
          )}
          <Card>
            <SectionTitle>¿Cómo se calcula?</SectionTitle>
            <ul className="m-0 pl-4 text-[13px] text-[#667382] space-y-1.5 leading-relaxed">
              <li>Ventanas móviles de <b>6 h, 12 h y 24 h</b> por sensor.</li>
              <li>Validación temporal — sin fuga de información futura.</li>
              <li>Umbral de alerta: probabilidad ≥ 55%.</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
