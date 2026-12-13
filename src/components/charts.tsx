"use client";

export function Sparkline({ data, color = "#206bc4", w = 110, h = 34 }: { data: number[]; color?: string; w?: number; h?: number }) {
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / range) * (h - 6)}`).join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={`${pts} ${w},${h} 0,${h}`} fill={color} opacity="0.12" stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={w} cy={h - 3 - ((data[data.length - 1] - min) / range) * (h - 6)} r="3" fill={color} />
    </svg>
  );
}

export function LineChart({ series, height = 280, unit = "", labels }: { series: { name: string; color: string; data: number[] }[]; height?: number; unit?: string; labels?: string[] }) {
  const W = 820, H = height, padL = 44, padR = 14, padT = 14, padB = 28;
  const all = series.flatMap(s => s.data);
  let min = Math.min(...all), max = Math.max(...all);
  const pad = (max - min) * 0.18 || 1; min -= pad; max += pad;
  const x = (i: number, n: number) => padL + (i / (n - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);
  const ticks = 5;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
        {Array.from({ length: ticks + 1 }).map((_, i) => {
          const v = min + ((max - min) * i) / ticks; const yy = y(v);
          return (
            <g key={i}>
              <line x1={padL} x2={W - padR} y1={yy} y2={yy} stroke="#e6ebf1" strokeWidth="1" strokeDasharray={i === 0 ? "" : "3 4"} className="dark:stroke-[#2b3542]" />
              <text x={padL - 8} y={yy + 4} textAnchor="end" fontSize="11" fill="#8a99ad">{v.toFixed(v > 20 ? 0 : 1)}</text>
            </g>
          );
        })}
        {series.map(s => {
          const pts = s.data.map((v, i) => `${x(i, s.data.length)},${y(v)}`).join(" ");
          return (
            <g key={s.name}>
              <polyline points={`${x(0, s.data.length)},${y(s.data[0])} ${pts} ${x(s.data.length - 1, s.data.length)},${y(s.data[s.data.length - 1])}`} fill="none" opacity="0" />
              <polyline points={pts} fill="none" stroke={s.color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={x(s.data.length - 1, s.data.length)} cy={y(s.data[s.data.length - 1])} r="4" fill={s.color} stroke="#fff" strokeWidth="2" />
            </g>
          );
        })}
        {labels && labels.map((l, i) => (
          <text key={i} x={x(i, labels.length)} y={H - 8} textAnchor="middle" fontSize="11" fill="#8a99ad">{l}</text>
        ))}
      </svg>
      <div className="flex flex-wrap gap-4 mt-1">
        {series.map(s => (
          <span key={s.name} className="inline-flex items-center gap-1.5 text-[12px] text-[#425466] dark:text-[#a8b6c8]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
            {s.name} <b className="text-[#1d2733] dark:text-white">{s.data[s.data.length - 1]}{unit}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export function RocCurve() {
  const curve = (k: number) => Array.from({ length: 41 }, (_, i) => {
    const fpr = i / 40;
    const tpr = Math.pow(fpr, 1 / (1 + k)) * 0.5 + Math.pow(fpr, 0.45) * 0.5;
    return `${(40 + Math.min(fpr, 1) * 230).toFixed(1)},${(210 - Math.min(tpr, 1) * 180).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 280 240" className="w-full max-w-[320px]">
      <line x1="40" y1="210" x2="270" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="40" y1="30" x2="40" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="40" y1="210" x2="270" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
      {[0, 0.25, 0.5, 0.75, 1].map(v => (
        <g key={v}>
          <text x={40 + v * 230} y={228} textAnchor="middle" fontSize="10" fill="#8a99ad">{v.toFixed(2).replace("0.", ".")}</text>
          <text x={32} y={214 - v * 180} textAnchor="end" fontSize="10" fill="#8a99ad">{v.toFixed(2).replace("0.", ".")}</text>
        </g>
      ))}
      <polyline points={curve(1.2)} fill="none" stroke="#206bc4" strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points={curve(2.2)} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="155" y="72" fontSize="11" fill="#206bc4" fontWeight="700">Reg. Logística balanceada · 0,96</text>
      <text x="155" y="88" fontSize="11" fill="#b7791f" fontWeight="700">Reg. Logística clásica · 0,94</text>
      <text x="155" y="236" textAnchor="middle" fontSize="11" fill="#667382">Tasa de falsos positivos →</text>
      <text x="14" y="120" fontSize="11" fill="#667382" transform="rotate(-90 14 120)" textAnchor="middle">Sensibilidad →</text>
    </svg>
  );
}

export function BarCompare({ label, a, b, invert = false }: { label: string; a: number; b: number; invert?: boolean }) {
  const winA = invert ? a < b : a > b;
  const fmt = (v: number) => v.toFixed(2);
  return (
    <div className="py-3 border-b border-[#eef2f6] dark:border-[#26313f] last:border-0">
      <div className="flex justify-between text-[13px] mb-2">
        <span className="font-medium text-[#1d2733] dark:text-white">{label}</span>
        <span className="text-[#667382]">A <b className="text-[#1d2733] dark:text-white">{fmt(a)}</b> vs B <b className="text-[#206bc4]">{fmt(b)}</b></span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="w-4 text-[11px] text-[#8a99ad]">A</span>
          <div className="flex-1 h-2.5 bg-[#eef2f6] dark:bg-[#26313f] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(a * 100, 100)}%`, background: winA ? "#206bc4" : "#9db8d6" }} /></div>
          {winA && <span className="text-[10px] font-bold text-[#206bc4] bg-[#eaf2fb] px-1.5 py-0.5 rounded">MEJOR</span>}
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 text-[11px] text-[#8a99ad]">B</span>
          <div className="flex-1 h-2.5 bg-[#eef2f6] dark:bg-[#26313f] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(b * 100, 100)}%`, background: !winA ? "#206bc4" : "#9db8d6" }} /></div>
          {!winA && <span className="text-[10px] font-bold text-[#206bc4] bg-[#eaf2fb] px-1.5 py-0.5 rounded">MEJOR</span>}
        </div>
      </div>
    </div>
  );
}
