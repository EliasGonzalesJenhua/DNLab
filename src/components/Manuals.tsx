"use client";
import { useMemo, useState } from "react";
import { FileText, Search, Upload, BookOpen, Layers, FileDown, Eye, X } from "lucide-react";
import { Card, Label, Modal, inputCls, labelCls, IconBox } from "./ui";
import type { Manual } from "@/lib/data";

export default function Manuals({ manuals, onAdd, toast }: { manuals: Manual[]; onAdd: (m: Omit<Manual, "id">) => void; toast: (m: string) => void }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Todos");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<Manual | null>(null);
  const [form, setForm] = useState({ title: "", equipment: "", category: "General", pages: "120" });

  const cats = ["Todos", ...Array.from(new Set(manuals.map(m => m.category)))];
  const filtered = manuals.filter(m => (cat === "Todos" || m.category === cat) && (m.title + m.equipment).toLowerCase().includes(query.toLowerCase()));
  const totalPages = manuals.reduce((s, m) => s + m.pages, 0);
  const totalChunks = manuals.reduce((s, m) => s + (m.chunks || 0), 0);

  const submit = () => {
    if (!form.title.trim()) { toast("El título del manual es obligatorio"); return; }
    const pages = Number(form.pages) || 100;
    onAdd({ title: form.title, equipment: form.equipment || "Todos los equipos", category: form.category, pages, size: `${(pages / 28).toFixed(1)} MB`, chunks: pages * 4 });
    setOpen(false); setForm({ title: "", equipment: "", category: "General", pages: "120" });
    toast("Manual agregado e indexado correctamente");
  };

  const download = (m: Manual) => {
    const content = `MANUAL TÉCNICO (extracto demo)\n${"=".repeat(44)}\nTítulo: ${m.title}\nEquipo: ${m.equipment}\nCategoría: ${m.category}\nPáginas: ${m.pages}\nFragmentos indexados: ${m.chunks}\n\nEn la aplicación real este botón descarga el PDF original.\nEl Asistente RAG ya puede consultar este manual con referencia de página.`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = `${m.title.replace(/[^\w]+/g, "-")}.txt`; a.click();
    URL.revokeObjectURL(url);
    toast(`Descargando: ${m.title}`);
  };

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
        <div>
          <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Manuales técnicos</p>
          <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5">Manuales técnicos</h1>
          <p className="text-[14px] text-[#667382] m-0">Base documental PDF que alimenta al Asistente RAG</p>
        </div>
        <button onClick={() => setOpen(true)} className="h-[36px] px-4 rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-[13.5px] font-medium border-0 cursor-pointer inline-flex items-center gap-1.5"><Upload size={16} /> Agregar manual</button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <Card><div className="flex justify-between"><Label>Manuales</Label><BookOpen size={18} className="text-[#206bc4]" /></div><p className="text-[24px] font-bold m-0 mt-2 text-[#1d2733] dark:text-white">{manuals.length}</p><p className="text-[12px] text-[#667382] m-0">PDF indexados</p></Card>
        <Card><div className="flex justify-between"><Label>Páginas totales</Label><FileText size={18} className="text-[#206bc4]" /></div><p className="text-[24px] font-bold m-0 mt-2 text-[#1d2733] dark:text-white">{totalPages}</p><p className="text-[12px] text-[#667382] m-0">Consultables por el RAG</p></Card>
        <Card><div className="flex justify-between"><Label>Fragmentos (chunks)</Label><Layers size={18} className="text-[#206bc4]" /></div><p className="text-[24px] font-bold m-0 mt-2 text-[#1d2733] dark:text-white">{totalChunks.toLocaleString("es-AR")}</p><p className="text-[12px] text-[#667382] m-0">~500 tokens c/u</p></Card>
      </div>

      <div className="flex flex-wrap gap-2.5 mb-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a99ad]" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por título o equipo…" className="w-full h-[38px] pl-9 pr-3 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-[#1a2129] text-[13.5px] outline-none focus:border-[#206bc4] text-[#1d2733] dark:text-white" />
        </div>
        <div className="flex gap-1 bg-[#f1f4f8] dark:bg-[#111822] p-1 rounded-[6px] border border-[#e2e7ee] dark:border-[#2b3542] flex-wrap">
          {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-[4px] text-[12.5px] font-medium border-0 cursor-pointer ${cat === c ? "bg-white dark:bg-[#2b3542] shadow-sm text-[#1d2733] dark:text-white" : "bg-transparent text-[#667382]"}`}>{c}</button>)}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(m => (
          <Card key={m.id} className="hover:border-[#206bc4]/50 transition group">
            <div className="flex gap-3.5">
              <IconBox><span className="flex flex-col items-center"><FileText size={22} /><span className="text-[8px] font-bold -mt-0.5">PDF</span></span></IconBox>
              <div className="min-w-0">
                <h3 className="text-[14px] font-bold text-[#1d2733] dark:text-white m-0 leading-snug">{m.title}</h3>
                <p className="text-[12.5px] text-[#667382] m-0 mt-1">{m.equipment}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4">
              <span className="text-[11px] font-semibold text-[#206bc4] bg-[#eaf2fb] px-2 py-1 rounded-full">{m.category}</span>
              <span className="text-[11px] text-[#667382] bg-[#f1f4f8] dark:bg-[#26313f] px-2 py-1 rounded-full">{m.pages} páginas</span>
              <span className="text-[11px] text-[#667382] bg-[#f1f4f8] dark:bg-[#26313f] px-2 py-1 rounded-full">{m.size}</span>
              <span className="text-[11px] text-[#667382] bg-[#f1f4f8] dark:bg-[#26313f] px-2 py-1 rounded-full">{m.chunks} chunks</span>
            </div>
            <div className="flex gap-2 mt-4 pt-3.5 border-t border-[#eef2f6] dark:border-[#26313f]">
              <button onClick={() => setPreview(m)} className="flex-1 h-[34px] rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-transparent text-[12.5px] font-semibold text-[#425466] dark:text-white cursor-pointer inline-flex items-center justify-center gap-1.5 hover:border-[#206bc4] hover:text-[#206bc4]"><Eye size={15} /> Vista previa</button>
              <button onClick={() => download(m)} className="flex-1 h-[34px] rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-[12.5px] font-semibold border-0 cursor-pointer inline-flex items-center justify-center gap-1.5"><FileDown size={15} /> Descargar</button>
            </div>
          </Card>
        ))}
        {!filtered.length && <div className="sm:col-span-2 lg:col-span-3"><Card className="text-center py-12"><p className="text-[#667382] m-0">Sin manuales para “{query}”</p></Card></div>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Agregar manual técnico" subtitle="Se indexa automáticamente para el Asistente RAG" footer={<><button onClick={() => setOpen(false)} className="h-[36px] px-4 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-transparent text-[13px] font-medium cursor-pointer text-[#1d2733] dark:text-white">Cancelar</button><button onClick={submit} className="h-[36px] px-4 rounded-[6px] bg-[#206bc4] text-white text-[13px] font-semibold border-0 cursor-pointer">Agregar e indexar</button></>}>
        <div className="space-y-4">
          <div><label className={labelCls}>Título del manual *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Ej.: Bomba centrífuga — Desmontaje del sello" className={inputCls} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>Equipo</label><input value={form.equipment} onChange={e => setForm({ ...form, equipment: e.target.value })} placeholder="Ej.: Bomba BC-02" className={inputCls} /></div>
            <div><label className={labelCls}>Páginas</label><input type="number" min="1" value={form.pages} onChange={e => setForm({ ...form, pages: e.target.value })} className={inputCls} /></div>
          </div>
          <div><label className={labelCls}>Categoría</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className={inputCls}>{["General", "Hidráulica", "Eléctrica", "Neumática", "Mecánica", "Telemetría"].map(c => <option key={c}>{c}</option>)}</select></div>
          <div className="rounded-lg border border-dashed border-[#c8d3e0] dark:border-[#334155] p-4 text-center text-[13px] text-[#667382]">Arrastrá el PDF acá o hacé clic para elegirlo<br /><span className="text-[11.5px] text-[#8a99ad]">(demo: el manual se crea con los datos del formulario)</span></div>
        </div>
      </Modal>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.title || ""} subtitle={preview ? `${preview.equipment} · ${preview.pages} páginas · ${preview.category}` : ""} footer={<button onClick={() => setPreview(null)} className="h-[36px] px-4 rounded-[6px] bg-[#206bc4] text-white text-[13px] font-semibold border-0 cursor-pointer">Cerrar</button>}>
        {preview && (
          <div className="space-y-3 text-[13.5px] text-[#425466] dark:text-[#a8b6c8] leading-relaxed">
            <div className="bg-[#f8fafc] dark:bg-[#111822] rounded-lg p-4">
              <p className="font-bold text-[#1d2733] dark:text-white m-0 mb-1">Extracto indexado (simulado)</p>
              <p className="m-0">“Antes de intervenir, detener el equipo de forma controlada y aplicar bloqueo y etiquetado (LOTO). Verificar ausencia de presión remanente y utilizar el EPP indicado en la tabla de seguridad de este capítulo…”</p>
            </div>
            <p><b className="text-[#1d2733] dark:text-white">Tamaño:</b> {preview.size} · <b className="text-[#1d2733] dark:text-white">Fragmentos:</b> {preview.chunks} · <b className="text-[#1d2733] dark:text-white">Estado:</b> indexado y disponible en el Asistente RAG.</p>
            <button onClick={() => download(preview)} className="h-[36px] px-4 rounded-[6px] border border-[#206bc4] text-[#206bc4] bg-transparent text-[13px] font-semibold cursor-pointer inline-flex items-center gap-2"><FileDown size={15} /> Descargar extracto</button>
          </div>
        )}
      </Modal>
    </div>
  );
}
