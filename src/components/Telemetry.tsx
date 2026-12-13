"use client";
import { useEffect, useMemo, useState } from "react";
import { Thermometer, Activity, Gauge, Radio, AlertTriangle, Cpu } from "lucide-react";
import { Card, SectionTitle, Label } from "./ui";
import { LineChart, Sparkline } from "./charts";
import { genSeries, type Machine, riskLevel } from "@/lib/data";

export default function Telemetry({ machines }: { machines: Machine[] }) {
  const [selected, setSelected] = useState(machines[0]?.name || "");
  const [windowH, setWindowH] = useState(12);
  const [toggles, setToggles] = useState({ temp: true, vib: true, press: false });
  const [liveTick, setLiveTick] = useState(0);
  const [live, setLive] = useState(true);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setLiveTick(t => t + 1), 2200);
    return () => clearInterval(id);
  }, [live]);

  const machine = machines.find(m => m.name === selected) || machines[0];
  const points = windowH === 6 ? 30 : windowH === 12 ? 48 : 72;

  const tempSeries = useMemo(() => genSeries(points, (machine?.temperature || 70) - 10, 3.2, 10 / points, machine?.id || 1), [points, machine, liveTick]); // eslint-disable-line
  const vibSeries = useMemo(() => genSeries(points, (machine?.vibration || 3) - 1, 0.7, 1.2 / points, (machine?.id || 1) + 5), [points, machine, liveTick]); // eslint-disable-line
  const pressSeries = useMemo(() => genSeries(points, (machine?.pressure || 120) + 8, 4, -8 / points, (machine?.id || 1) + 9), [points, machine, liveTick]); // eslint-disable-line

  const series = [
    ...(toggles.temp ? [{ name: `Temperatura normalizada`, color: "#e8590c", data: tempSeries }] : []),
    ...(toggles.vib ? [{ name: "Vibración", color: "#206bc4", data: vibSeries }] : []),
    ...(toggles.press ? [{ name: "Presión", color: "#2b7a3d", data: pressSeries }] : []),
  ].filter(s => s.data.length > 1);

  // For mixed units we normalise temp/press display in chart legend via separate minicharts below; main chart uses vib+temp scaled visually via own ranges.
  const labels = Array.from({ length: points }, (_, i) => i % Math.ceil(points / 6) === 0 ? `-${windowH - Math.floor(i / (points / windowH))}h` : "");

  const kpis = [
    { icon: <Cpu size={20} />, label: "Máquinas monitoreadas", value: String(machines.length), sub: "3 plantas · 18 sensores" },
    { icon: <Radio size={20} />, label: "Sensores activos", value: live ? "18 / 18" : "Pausado", sub: "Actualización cada 10 s" },
    { icon: <AlertTriangle size={20} />, label: "Alertas últimas 24 h", value: "7", sub: "2 críticas · 5 de advertencia" },
    { icon: <Activity size={20} />, label: "Uptime de telemetría", value: "99,2%", sub: "Últimos 30 días" },
  ];

  if (!machine) return null;

  const toggleBtn = (key: keyof typeof toggles, icon: React.ReactNode, label: string, color: string) => (
    <button onClick={() => setToggles(t => ({ ...t, [key]: !t[key] }))} className={`inline-flex items-center gap-2 h-[36px] px-3.5 rounded-[6px] border text-[13px] font-medium transition cursor-pointer ${toggles[key] ? "text-white border-transparent" : "bg-white dark:bg-transparent border-[#d7dee8] dark:border-[#334155] text-[#425466] dark:text-[#a8b6c8]"}`} style={toggles[key] ? { background: color } : undefined}>{icon}{label}</button>
  );

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
        <div>
          <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Telemetría</p>
          <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">Telemetría industrial</h1>
          <p className="text-[14px] text-[#667382] m-0">Sensores en vivo · Ventanas móviles 6 h, 12 h y 24 h</p>
        </div>
        <button onClick={() => setLive(!live)} className={`h-[36px] px-4 rounded-[6px] text-[13px] font-semibold border cursor-pointer inline-flex items-center gap-2 ${live ? "bg-[#e6f4ea] text-[#2b7a3d] border-[#bfe3cc]" : "bg-white dark:bg-transparent border-[#d7dee8] text-[#425466]"}`}>
          <span className={`w-2 h-2 rounded-full ${live ? "bg-[#2b7a3d] animate-pulseDot" : "bg-[#8a99ad]"}`} /> {live ? "En vivo — tocá para pausar" : "Pausado — reanudar"}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {kpis.map(k => (
          <Card key={k.label}>
            <div className="flex justify-between"><Label>{k.label}</Label><span className="text-[#206bc4]">{k.icon}</span></div>
            <p className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-2">{k.value}</p>
            <p className="text-[12.5px] text-[#667382] m-0">{k.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-3 p-0 overflow-hidden">
          <div className="px-4 py-3.5 border-b border-[#e6ebf1] dark:border-[#2b3542]"><h3 className="font-bold text-[14px] text-[#1d2733] dark:text-white m-0">Equipos</h3></div>
          <div className="divide-y divide-[#eef2f6] dark:divide-[#26313f]">
            {machines.map(m => (
              <button key={m.id} onClick={() => setSelected(m.name)} className={`w-full text-left px-4 py-3.5 border-0 cursor-pointer transition ${selected === m.name ? "bg-[#eaf2fb] dark:bg-[#1e3a5c]/50" : "bg-transparent hover:bg-[#f6f8fa] dark:hover:bg-[#111822]"}`}>
                <div className="flex justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[#1d2733] dark:text-white leading-tight">{m.name}</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ color: riskLevel(m.risk).color, background: riskLevel(m.risk).bg }}>{riskLevel(m.risk).label}</span>
                </div>
                <div className="flex justify-between mt-1.5 text-[12px] text-[#667382]"><span>{m.code} · {m.plant}</span><span>{m.temperature}°C · {m.vibration} mm/s · {m.pressure} bar</span></div>
              </button>
            ))}
          </div>
        </Card>

        <div className="lg:col-span-9 space-y-4">
          <Card>
            <div className="flex flex-wrap justify-between gap-3 items-center">
              <div>
                <SectionTitle>
                  <span className="flex items-center gap-2">{machine.name} <span className="text-[12px] font-medium text-[#667382] bg-[#f1f4f8] dark:bg-[#26313f] px-2 py-0.5 rounded-full">{machine.code}</span></span>
                </SectionTitle>
              </div>
              <div className="flex gap-1 bg-[#f1f4f8] dark:bg-[#111822] p-1 rounded-[6px]">
                {[6, 12, 24].map(h => (
                  <button key={h} onClick={() => setWindowH(h)} className={`px-3 py-1.5 rounded-[4px] text-[12.5px] font-semibold border-0 cursor-pointer ${windowH === h ? "bg-white dark:bg-[#2b3542] shadow-sm text-[#1d2733] dark:text-white" : "bg-transparent text-[#667382]"}`}>{h} h</button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {toggleBtn("temp", <Thermometer size={16} />, `Temperatura ${tempSeries[tempSeries.length - 1]} °C`, "#e8590c")}
              {toggleBtn("vib", <Activity size={16} />, `Vibración ${vibSeries[vibSeries.length - 1]} mm/s`, "#206bc4")}
              {toggleBtn("press", <Gauge size={16} />, `Presión ${pressSeries[pressSeries.length - 1]} bar`, "#2b7a3d")}
            </div>
            <p className="text-[12px] text-[#8a99ad] mb-1">Gráfico combinado con escalas propias por sensor — usá las tarjetas de abajo para valores absolutos en vivo.</p>
            {series.length ? <LineChart series={series} height={260} labels={labels} /> : <p className="text-center py-16 text-[#667382]">Activá al menos un sensor</p>}
          </Card>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Temperatura", value: `${machine.temperature} °C`, sub: machine.temperature > 85 ? "Por encima de 85 °C — vigilar" : "Dentro de rango", color: "#e8590c", data: tempSeries },
              { label: "Vibración", value: `${machine.vibration} mm/s`, sub: machine.vibration >= 7.1 ? "Zona C ISO 10816 — intervenir" : machine.vibration >= 2.8 ? "Zona B — monitorear" : "Zona A — normal", color: "#206bc4", data: vibSeries },
              { label: "Presión", value: `${machine.pressure} bar`, sub: machine.pressure < 110 ? "Por debajo de consigna" : "Presión nominal", color: "#2b7a3d", data: pressSeries },
            ].map(c => (
              <Card key={c.label}>
                <Label>{c.label}</Label>
                <div className="flex items-end justify-between mt-2">
                  <div><p className="text-[22px] font-bold m-0" style={{ color: c.color }}>{c.value}</p><p className="text-[12px] text-[#667382] m-0">{c.sub}</p></div>
                  <Sparkline data={c.data.slice(-18)} color={c.color} w={96} h={36} />
                </div>
              </Card>
            ))}
          </div>

          <Card>
            <SectionTitle>Últimas lecturas — {machine.name}</SectionTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px] border-collapse min-w-[520px]">
                <thead><tr className="text-left text-[#667382] border-b border-[#e6ebf1] dark:border-[#2b3542]">{["Hora", "Temperatura", "Vibración", "Presión", "Estado"].map(h => <th key={h} className="py-2.5 pr-4 font-medium">{h}</th>)}</tr></thead>
                <tbody>
                  {[0, 1, 2, 3, 4].map(i => (
                    <tr key={i} className="border-b border-[#eef2f6] dark:border-[#26313f]">
                      <td className="py-2.5 pr-4 text-[#667382]">{new Date(Date.now() - i * 600000 - liveTick * 1000).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })}</td>
                      <td className="py-2.5 pr-4 font-medium">{tempSeries[tempSeries.length - 1 - i] ?? "—"} °C</td>
                      <td className="py-2.5 pr-4 font-medium">{vibSeries[vibSeries.length - 1 - i] ?? "—"} mm/s</td>
                      <td className="py-2.5 pr-4 font-medium">{pressSeries[pressSeries.length - 1 - i] ?? "—"} bar</td>
                      <td className="py-2.5"><span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ color: riskLevel(machine.risk).color, background: riskLevel(machine.risk).bg }}>{i === 0 ? "Ahora" : riskLevel(machine.risk).label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
