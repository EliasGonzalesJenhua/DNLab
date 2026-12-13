"use client";
import { useState } from "react";
import { Calendar, Coins, Clock, Layers, Thermometer, Activity, Gauge, Database, Share2, SlidersHorizontal, BarChart3, FileText, Check, Info, Plus, ArrowRight, Wrench } from "lucide-react";
import { Card, IconBox, Label, SectionTitle, FactoryIllustration } from "./ui";
import { modelMetrics } from "@/lib/data";
import { Sparkline } from "./charts";

export default function Overview({ onNewView, onReport, goTab, criticalCount }: { onNewView: () => void; onReport: () => void; goTab: (t: string) => void; criticalCount: number }) {
  const [sensor, setSensor] = useState<null | "temp" | "vib" | "press">(null);
  const [metricKey, setMetricKey] = useState<string | null>(null);
  const metric = modelMetrics.find(m => m.key === metricKey);

  const sensorData = {
    temp: { label: "Temperatura", unit: "°C", value: "88 °C", sub: "Motor M1 · límite 95 °C", series: [64,66,68,71,74,79,82,85,87,88,88,87], color: "#e8590c" },
    vib: { label: "Vibración", unit: "mm/s", value: "8,4 mm/s", sub: "Bomba BH-14 · zona C ISO 10816", series: [2.1,2.4,2.9,3.4,4.1,5.2,6.0,6.8,7.4,8.0,8.4,8.4], color: "#206bc4" },
    press: { label: "Presión", unit: "bar", value: "96 bar", sub: "BH-14 · consigna 135 bar", series: [132,130,128,124,120,115,110,105,100,98,96,96], color: "#2b7a3d" },
  } as const;

  return (
    <div className="animate-fadeUp">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#667382] dark:text-[#8a99ad] m-0">Overview</p>
          <h1 className="text-[24px] leading-tight font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">Mantenimiento Predictivo</h1>
          <p className="text-[14px] text-[#667382] dark:text-[#8a99ad] m-0 mt-0.5">Monitoreo de maquinaria y asistencia técnica</p>
        </div>
        <div className="flex gap-2">
          <button onClick={onNewView} className="h-[36px] px-4 rounded-[6px] bg-white dark:bg-[#1a2129] border border-[#d7dee8] dark:border-[#334155] text-[13.5px] font-medium text-[#1d2733] dark:text-white hover:bg-[#f6f8fa] transition">Nueva vista</button>
          <button onClick={onReport} className="h-[36px] px-4 rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-[13.5px] font-medium inline-flex items-center gap-1.5 transition shadow-sm"><Plus size={16} strokeWidth={2.5} /> Generar reporte</button>
        </div>
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
        <div className="lg:col-span-5 rounded-lg border border-[#dbe7f5] dark:border-[#2b3d55] bg-gradient-to-br from-[#eef4fc] to-[#e3eef9] dark:from-[#17263c] dark:to-[#14202f] p-5 flex items-center justify-between gap-4 overflow-hidden">
          <div>
            <h2 className="text-[18px] font-bold text-[#16222f] dark:text-white m-0 leading-snug">Mantenimiento predictivo industrial</h2>
            <p className="text-[14px] text-[#5b6b7f] dark:text-[#9db4cc] mt-2 mb-0 leading-relaxed max-w-[300px]">Predicción de fallas operativas mediante telemetría y consulta de manuales técnicos</p>
            <button onClick={() => goTab("prediccion")} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#206bc4] hover:gap-2.5 transition-all bg-transparent border-0 cursor-pointer p-0">Ver predicciones <ArrowRight size={15} /></button>
          </div>
          <FactoryIllustration />
        </div>

        <div className="lg:col-span-4">
          <Card className="h-full flex flex-col justify-center">
            <Label>Horizonte de predicción</Label>
            <div className="flex items-center gap-4 mt-5">
              <IconBox><Calendar size={24} strokeWidth={1.8} /></IconBox>
              <span className="text-[26px] font-bold text-[#1d2733] dark:text-white leading-none">72 horas</span>
            </div>
            <button onClick={() => goTab("prediccion")} className="text-left mt-4 text-[12.5px] text-[#206bc4] font-medium bg-transparent border-0 cursor-pointer p-0 hover:underline">Cambiar horizonte 24h / 48h →</button>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="h-full flex flex-col justify-center">
            <Label>Costo de parada<br />no planificada</Label>
            <div className="flex items-center gap-4 mt-3">
              <IconBox><Coins size={24} strokeWidth={1.8} /></IconBox>
              <div>
                <div className="text-[24px] font-bold text-[#1d2733] dark:text-white leading-none">$1,800</div>
                <div className="text-[14px] font-semibold text-[#1d2733] dark:text-white mt-1">USD / hora</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
        <div className="lg:col-span-5">
          <Card className="h-full">
            <Label>Tiempo de búsqueda en manuales</Label>
            <div className="flex items-center gap-4 mt-4">
              <IconBox><Clock size={24} strokeWidth={1.8} /></IconBox>
              <span className="text-[24px] font-bold text-[#1d2733] dark:text-white">30–45 minutos</span>
            </div>
            <p className="text-[12.5px] text-[#667382] ml-16 mb-0">→ con el Asistente RAG: <b className="text-[#206bc4]">menos de 10 segundos</b></p>
          </Card>
        </div>
        <div className="lg:col-span-7">
          <Card className="h-full">
            <Label>Modelos comparados</Label>
            <div className="flex items-center gap-4 mt-4">
              <IconBox><Layers size={24} strokeWidth={1.8} /></IconBox>
              <span className="text-[20px] font-bold text-[#1d2733] dark:text-white leading-tight">2 variantes de Regresión Logística</span>
              {criticalCount > 0 && <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#d4352b] bg-[#fdecea] dark:bg-[#3a1d1a] px-2.5 py-1 rounded-full"><span className="w-2 h-2 rounded-full bg-[#d4352b] animate-pulseDot" />{criticalCount} en alerta crítica</span>}
            </div>
          </Card>
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
        <div className="lg:col-span-5">
          <Card className="h-full">
            <SectionTitle>Telemetría industrial</SectionTitle>
            <div className="grid grid-cols-3 gap-2.5">
              <button onClick={() => setSensor("temp")} className={`h-[44px] rounded-[6px] border flex items-center justify-center gap-2 text-[13.5px] font-medium transition cursor-pointer ${sensor === "temp" ? "border-[#206bc4] bg-[#eaf2fb] text-[#206bc4]" : "border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-transparent text-[#1d2733] dark:text-white hover:border-[#206bc4]"}`}><Thermometer size={19} className="text-[#206bc4]" /> Temperatura</button>
              <button onClick={() => setSensor("vib")} className={`h-[44px] rounded-[6px] border flex items-center justify-center gap-2 text-[13.5px] font-medium transition cursor-pointer ${sensor === "vib" ? "border-[#206bc4] bg-[#eaf2fb] text-[#206bc4]" : "border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-transparent text-[#1d2733] dark:text-white hover:border-[#206bc4]"}`}><Activity size={19} className="text-[#206bc4]" /> Vibración</button>
              <button onClick={() => setSensor("press")} className={`h-[44px] rounded-[6px] border flex items-center justify-center gap-2 text-[13.5px] font-medium transition cursor-pointer ${sensor === "press" ? "border-[#206bc4] bg-[#eaf2fb] text-[#206bc4]" : "border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-transparent text-[#1d2733] dark:text-white hover:border-[#206bc4]"}`}><Gauge size={19} className="text-[#206bc4]" /> Presión</button>
            </div>

            <div className="mt-4 rounded-lg border border-dashed border-[#c8d3e0] dark:border-[#334155] min-h-[118px] grid place-items-center px-4 py-4">
              {!sensor ? (
                <button onClick={() => goTab("telemetria")} className="bg-transparent border-0 cursor-pointer text-center group">
                  <Database size={26} className="mx-auto text-[#8a99ad]" strokeWidth={1.6} />
                  <p className="text-[13px] text-[#667382] dark:text-[#8a99ad] mt-2 mb-0 group-hover:text-[#206bc4]">Datos de sensores pendientes de integrar<br /><span className="text-[12px] text-[#206bc4] font-medium">Tocá un sensor para ver su simulación en vivo →</span></p>
                </button>
              ) : (
                <div className="w-full flex items-center justify-between gap-4 animate-fadeUp">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-[#8a99ad] m-0 font-semibold">{sensorData[sensor].label} · últimas 12 h</p>
                    <p className="text-[26px] font-bold m-0 mt-1" style={{ color: sensorData[sensor].color }}>{sensorData[sensor].value}</p>
                    <p className="text-[12.5px] text-[#667382] m-0">{sensorData[sensor].sub}</p>
                  </div>
                  <Sparkline data={[...sensorData[sensor].series]} color={sensorData[sensor].color} w={180} h={64} />
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="h-full">
            <SectionTitle>Evaluación de modelos</SectionTitle>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <button onClick={() => goTab("modelos")} className="text-left rounded-[6px] bg-[#eaf2fb] dark:bg-[#1e3a5c]/60 px-4 py-3 flex items-center gap-3 border-0 cursor-pointer hover:ring-1 ring-[#206bc4] transition">
                <Share2 size={22} className="text-[#206bc4] shrink-0" />
                <span className="text-[13.5px] leading-snug text-[#1d2733] dark:text-white font-medium">Regresión Logística<br />clásica / interpretativa</span>
              </button>
              <button onClick={() => goTab("modelos")} className="text-left rounded-[6px] bg-[#eaf2fb] dark:bg-[#1e3a5c]/60 px-4 py-3 flex items-center gap-3 border-0 cursor-pointer hover:ring-1 ring-[#206bc4] transition">
                <SlidersHorizontal size={22} className="text-[#206bc4] shrink-0" />
                <span className="text-[13.5px] leading-snug text-[#1d2733] dark:text-white font-medium">Regresión Logística<br />regularizada y balanceada</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1 mt-3 bg-[#f1f4f8] dark:bg-[#111822] rounded-[6px] p-1">
              {modelMetrics.map(m => (
                <button key={m.key} onClick={() => setMetricKey(m.key === metricKey ? null : m.key)} className={`px-2.5 sm:px-3.5 py-1.5 rounded-[4px] text-[12.5px] font-medium border-0 cursor-pointer transition ${metricKey === m.key ? "bg-white dark:bg-[#2b3542] text-[#1d2733] dark:text-white shadow-sm" : "bg-transparent text-[#425466] dark:text-[#a8b6c8] hover:text-[#206bc4]"}`}>{m.label}</button>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-dashed border-[#c8d3e0] dark:border-[#334155] min-h-[104px] grid place-items-center px-4 py-3">
              {!metric ? (
                <div className="text-center">
                  <BarChart3 size={24} className="mx-auto text-[#8a99ad]" strokeWidth={1.6} />
                  <p className="text-[13px] text-[#667382] dark:text-[#8a99ad] mt-2 mb-0">Resultados pendientes de entrenamiento<br /><span className="text-[12px] text-[#206bc4] font-medium">Seleccioná una métrica para ver el resultado →</span></p>
                </div>
              ) : (
                <div className="w-full animate-fadeUp px-2">
                  <div className="flex justify-between items-baseline">
                    <p className="text-[13px] font-semibold text-[#1d2733] dark:text-white m-0">{metric.label} <span className="font-normal text-[#667382]">· {metric.desc}</span></p>
                    <span className="text-[11px] font-bold text-[#206bc4] bg-[#eaf2fb] px-2 py-0.5 rounded-full">Gana {metric.higherBetter ? (metric.b > metric.a ? "la balanceada" : "la clásica") : (metric.b < metric.a ? "la balanceada" : "la clásica")}</span>
                  </div>
                  {[["Clásica", metric.a, "#8fb2d4"], ["Balanceada", metric.b, "#206bc4"]].map(([n, v, c]) => (
                    <div key={n as string} className="flex items-center gap-3 mt-2.5">
                      <span className="w-[86px] text-[12px] text-[#667382]">{n}</span>
                      <div className="flex-1 h-2.5 bg-[#eef2f6] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((v as number) * 100, 100)}%`, background: c as string }} /></div>
                      <b className="text-[13px] text-[#1d2733] dark:text-white w-10 text-right">{(v as number).toFixed(2)}</b>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Row 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5">
          <Card className="h-full">
            <SectionTitle>Asistencia técnica RAG</SectionTitle>
            <div className="flex gap-4">
              <IconBox><FileText size={26} strokeWidth={1.6} /></IconBox>
              <div>
                <p className="text-[15px] font-bold text-[#1d2733] dark:text-white m-0">Consulta de manuales técnicos PDF</p>
                <p className="text-[13px] text-[#425466] dark:text-[#a8b6c8] mt-1.5 mb-0">3 a 5 manuales técnicos</p>
                <p className="text-[12.5px] text-[#667382] dark:text-[#8a99ad] mt-0.5 mb-0">Causa probable · Verificación · Intervención · EPP · Referencia de página</p>
                <button onClick={() => goTab("rag")} className="mt-3.5 inline-flex items-center gap-1.5 h-[32px] px-3 rounded-[6px] border border-[#206bc4] text-[#206bc4] text-[12.5px] font-semibold bg-transparent cursor-pointer hover:bg-[#206bc4] hover:text-white transition"><Wrench size={14} /> Preguntar al asistente</button>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="h-full">
            <SectionTitle>Preparación de datos</SectionTitle>
            <div className="flex gap-5">
              <IconBox><Database size={26} strokeWidth={1.6} /></IconBox>
              <ul className="m-0 p-0 list-none space-y-2.5">
                {["Ventanas móviles: 6 h, 12 h y 24 h", "Validación temporal", "Prevención de Data Leakage"].map(t => (
                  <li key={t} className="flex items-center gap-2.5 text-[14px] text-[#1d2733] dark:text-white"><Check size={18} className="text-[#206bc4]" strokeWidth={3} />{t}</li>
                ))}
              </ul>
              <button onClick={() => goTab("telemetria")} className="ml-auto self-start text-[12.5px] font-semibold text-[#206bc4] bg-transparent border-0 cursor-pointer hover:underline shrink-0">Ver telemetría →</button>
            </div>
          </Card>
        </div>
      </div>

      <p className="flex items-center gap-2 text-[13px] text-[#667382] dark:text-[#8a99ad] mt-5 mb-0">
        <Info size={17} /> Vista de planificación — sin resultados de modelos cargados
      </p>
    </div>
  );
}
