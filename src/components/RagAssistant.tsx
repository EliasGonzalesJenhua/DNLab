"use client";
import { useRef, useState } from "react";
import { Send, Bot, User, FileText, CheckCircle2, AlertTriangle, ShieldCheck, Wrench, SearchCheck, Lightbulb, Trash2, Clock } from "lucide-react";
import { Card } from "./ui";
import { answerRag, suggestedQuestions, type RagAnswer } from "@/lib/data";

type Msg = { role: "user" | "bot"; text?: string; answer?: RagAnswer };
type HistItem = { id?: number; question: string; answer?: string; createdAt?: string };

export default function RagAssistant({ history, onSave, toast }: { history: HistItem[]; onSave: (q: string, a: RagAnswer) => void; toast: (m: string) => void }) {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "Hola, soy tu asistente técnico RAG. Consulto los manuales PDF indexados y te respondo con causa probable, verificación, intervención, EPP y referencia de página." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const ask = (raw: string) => {
    const q = raw.trim();
    if (!q || loading) return;
    setMessages(m => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const ans = answerRag(q);
      setMessages(m => [...m, { role: "bot", answer: ans }]);
      setLoading(false);
      onSave(q, ans);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
    }, 1100);
  };

  return (
    <div className="animate-fadeUp">
      <p className="text-[11px] tracking-[0.08em] uppercase text-[#667382] m-0 font-medium">Asistente RAG</p>
      <h1 className="text-[24px] font-bold text-[#1d2733] dark:text-white m-0 mt-0.5 mb-1">Asistencia técnica RAG</h1>
      <p className="text-[14px] text-[#667382] mt-0 mb-5">Consulta de manuales técnicos PDF en segundos en lugar de 30–45 minutos.</p>

      <div className="grid lg:grid-cols-12 gap-4 items-start">
        <Card className="lg:col-span-3 p-0 overflow-hidden">
          <div className="px-4 py-3.5 border-b border-[#e6ebf1] dark:border-[#2b3542] flex items-center justify-between">
            <h3 className="font-bold text-[14px] text-[#1d2733] dark:text-white m-0 flex items-center gap-2"><Clock size={16} className="text-[#206bc4]" /> Consultas recientes</h3>
            {history.length > 0 && <button onClick={() => { setMessages([{ role: "bot", text: "Conversación limpia. ¿En qué equipo trabajamos?" }]); toast("Conversación reiniciada"); }} className="text-[#8a99ad] hover:text-[#d4352b] bg-transparent border-0 cursor-pointer" title="Limpiar chat"><Trash2 size={15} /></button>}
          </div>
          <div className="max-h-[420px] overflow-y-auto divide-y divide-[#eef2f6] dark:divide-[#26313f]">
            {history.length === 0 && <p className="px-4 py-6 text-[13px] text-[#8a99ad] text-center">Todavía no hay consultas guardadas.<br />Las que hagas se guardan y aparecen acá.</p>}
            {history.map((h, i) => (
              <button key={h.id ?? i} onClick={() => ask(h.question)} className="w-full text-left px-4 py-3 bg-transparent border-0 cursor-pointer hover:bg-[#f6f8fa] dark:hover:bg-[#111822]">
                <p className="text-[13px] font-medium text-[#1d2733] dark:text-white m-0 leading-snug line-clamp-2">{h.question}</p>
                <p className="text-[11px] text-[#8a99ad] m-0 mt-1">{h.createdAt ? new Date(h.createdAt).toLocaleString("es-AR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}</p>
              </button>
            ))}
          </div>
          <div className="px-4 py-3.5 border-t border-[#e6ebf1] dark:border-[#2b3542] bg-[#f8fafc] dark:bg-[#111822]">
            <p className="text-[12px] text-[#667382] m-0 leading-relaxed"><b className="text-[#1d2733] dark:text-white">5 manuales</b> · 2.876 fragmentos indexados · chunks de ~500 tokens con referencia de página.</p>
          </div>
        </Card>

        <Card className="lg:col-span-9 p-0 overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#e6ebf1] dark:border-[#2b3542] flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#206bc4] text-white grid place-items-center shrink-0"><Bot size={20} /></span>
            <div>
              <p className="font-bold text-[14.5px] text-[#1d2733] dark:text-white m-0 leading-tight">Asistente de manuales técnicos</p>
              <p className="text-[12px] text-[#2b7a3d] m-0 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#2b7a3d] animate-pulseDot" /> En línea · responde con fuentes</p>
            </div>
            <span className="ml-auto hidden sm:inline-flex text-[11px] font-semibold text-[#206bc4] bg-[#eaf2fb] px-2.5 py-1 rounded-full">RAG · 5 PDFs</span>
          </div>

          <div className="px-5 py-4 space-y-4 overflow-y-auto max-h-[560px] min-h-[360px] bg-[#fbfcfe] dark:bg-[#141b24]">
            {messages.map((m, i) => m.role === "user" ? (
              <div key={i} className="flex justify-end gap-2.5 animate-fadeUp">
                <div className="max-w-[80%] bg-[#206bc4] text-white rounded-xl rounded-br-sm px-4 py-3 text-[13.5px] leading-relaxed">{m.text}</div>
                <span className="w-8 h-8 rounded-full bg-[#e6ebf1] dark:bg-[#2b3542] text-[#425466] dark:text-white grid place-items-center shrink-0"><User size={16} /></span>
              </div>
            ) : (
              <div key={i} className="flex gap-2.5 animate-fadeUp">
                <span className="w-8 h-8 rounded-full bg-[#206bc4] text-white grid place-items-center shrink-0"><Bot size={16} /></span>
                <div className="max-w-[88%] flex-1">
                  {m.text && <div className="bg-white dark:bg-[#1a2129] border border-[#e6ebf1] dark:border-[#2b3542] rounded-xl rounded-tl-sm px-4 py-3 text-[13.5px] text-[#1d2733] dark:text-white leading-relaxed shadow-sm">{m.text}</div>}
                  {m.answer && <AnswerCard a={m.answer} />}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5 animate-fadeUp">
                <span className="w-8 h-8 rounded-full bg-[#206bc4] text-white grid place-items-center shrink-0"><Bot size={16} /></span>
                <div className="bg-white dark:bg-[#1a2129] border border-[#e6ebf1] dark:border-[#2b3542] rounded-xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5">
                  <span className="typing-dot w-2 h-2 rounded-full bg-[#206bc4] inline-block" /><span className="typing-dot w-2 h-2 rounded-full bg-[#206bc4] inline-block" /><span className="typing-dot w-2 h-2 rounded-full bg-[#206bc4] inline-block" />
                  <span className="text-[12.5px] text-[#667382] ml-2">Buscando en los manuales…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="px-5 pt-3 pb-2 flex flex-wrap gap-1.5 border-t border-[#e6ebf1] dark:border-[#2b3542]">
            {suggestedQuestions.map(q => (
              <button key={q} onClick={() => ask(q)} disabled={loading} className="text-[12px] font-medium px-2.5 py-1.5 rounded-full border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-transparent text-[#206bc4] hover:bg-[#eaf2fb] cursor-pointer disabled:opacity-50 transition max-w-full truncate">{q}</button>
            ))}
          </div>

          <form onSubmit={e => { e.preventDefault(); ask(input); }} className="px-5 pb-5 pt-1 flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ej.: La bomba hidráulica vibra a 8 mm/s, ¿qué reviso?" className="flex-1 h-[42px] px-3.5 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-[#111822] text-[14px] text-[#1d2733] dark:text-white outline-none focus:border-[#206bc4] focus:ring-2 focus:ring-[#206bc4]/20" />
            <button type="submit" disabled={loading || !input.trim()} className="h-[42px] px-4 rounded-[6px] bg-[#206bc4] hover:bg-[#1a5aa8] disabled:opacity-50 text-white text-[13.5px] font-semibold border-0 cursor-pointer inline-flex items-center gap-2 shrink-0"><Send size={16} /> Consultar</button>
          </form>
        </Card>
      </div>
    </div>
  );
}

function AnswerCard({ a }: { a: RagAnswer }) {
  const block = (icon: React.ReactNode, title: string, items: string[] | string) => (
    <div className="mt-3">
      <p className="text-[12px] font-bold uppercase tracking-wide text-[#206bc4] m-0 flex items-center gap-1.5">{icon}{title}</p>
      {typeof items === "string" ? <p className="text-[13.5px] text-[#1d2733] dark:text-white/90 leading-relaxed mt-1.5 mb-0">{items}</p> : (
        <ul className="m-0 mt-1.5 pl-0 list-none space-y-1">
          {items.map((it, i) => <li key={i} className="text-[13px] text-[#425466] dark:text-[#a8b6c8] leading-relaxed flex gap-2"><CheckCircle2 size={15} className="text-[#2b7a3d] shrink-0 mt-0.5" />{it}</li>)}
        </ul>
      )}
    </div>
  );
  return (
    <div className="bg-white dark:bg-[#1a2129] border border-[#e6ebf1] dark:border-[#2b3542] rounded-xl rounded-tl-sm px-4 py-4 shadow-sm">
      {block(<Lightbulb size={15} />, "Causa probable", a.causa)}
      {block(<SearchCheck size={15} />, "Verificación", a.verificacion)}
      {block(<Wrench size={15} />, "Intervención", a.intervencion)}
      {block(<ShieldCheck size={15} />, "EPP", a.epp)}
      <div className="mt-4 pt-3 border-t border-dashed border-[#d7dee8] dark:border-[#334155] flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#206bc4] bg-[#eaf2fb] px-2.5 py-1 rounded-full"><FileText size={13} /> {a.fuente} · Pág. {a.pagina}</span>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-full" style={{ color: a.confianza >= 0.8 ? "#2b7a3d" : "#b7791f", background: a.confianza >= 0.8 ? "#e6f4ea" : "#fdf3e0" }}>
          {a.confianza >= 0.8 ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />} Confianza {Math.round(a.confianza * 100)}%
        </span>
        {a.keywords.map(k => <span key={k} className="text-[11px] text-[#8a99ad] bg-[#f1f4f8] dark:bg-[#26313f] px-2 py-1 rounded-full">{k}</span>)}
      </div>
    </div>
  );
}
