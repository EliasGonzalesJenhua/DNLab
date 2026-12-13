import { ReactNode } from "react";

export function Card({ children, className = "", darkPad = false }: { children: ReactNode; className?: string; darkPad?: boolean }) {
  return (
    <div className={`bg-white dark:bg-[#1a2129] border border-[#e2e7ee] dark:border-[#2b3542] rounded-lg ${darkPad ? "p-5" : "p-5"} ${className}`}>{children}</div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-[17px] font-bold text-[#1d2733] dark:text-white m-0 mb-4">{children}</h3>;
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#667382] dark:text-[#8a99ad] m-0">{children}</p>;
}

export function IconBox({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "gray" }) {
  return (
    <div className={`w-12 h-12 shrink-0 rounded-[10px] grid place-items-center ${tone === "blue" ? "bg-[#eaf2fb] text-[#206bc4] dark:bg-[#1e3a5c] dark:text-[#7fb0e8]" : "bg-[#f1f4f8] text-[#667382]"}`}>
      {children}
    </div>
  );
}

export function FactoryIllustration() {
  return (
    <svg viewBox="0 0 240 150" className="w-[190px] h-[118px] shrink-0 hidden sm:block" aria-hidden>
      <ellipse cx="172" cy="26" rx="22" ry="10" fill="#b8d2ec" opacity="0.7" />
      <ellipse cx="192" cy="20" rx="16" ry="8" fill="#c6dbef" opacity="0.8" />
      <rect x="98" y="52" width="10" height="58" fill="#7fa8cb" />
      <rect x="95" y="48" width="16" height="7" fill="#5b84ad" />
      <rect x="122" y="42" width="11" height="68" fill="#8fb2d4" />
      <rect x="119" y="38" width="17" height="7" fill="#5b84ad" />
      <path d="M70 110 V78 l18-10 v42 Z" fill="#a9c6e2" />
      <rect x="88" y="82" width="62" height="28" fill="#8fb2d4" />
      <rect x="150" y="92" width="26" height="18" fill="#7fa8cb" />
      <rect x="96" y="90" width="9" height="9" fill="#dbeafe" />
      <rect x="110" y="90" width="9" height="9" fill="#dbeafe" />
      <rect x="124" y="90" width="9" height="9" fill="#dbeafe" />
      <rect x="138" y="90" width="9" height="9" fill="#dbeafe" />
      <rect x="58" y="96" width="20" height="14" fill="#a9c6e2" />
      <line x1="40" y1="110" x2="205" y2="110" stroke="#7fa8cb" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(185 102)">
        <circle cx="0" cy="0" r="17" fill="#5b84ad" />
        <circle cx="0" cy="0" r="7" fill="#dcecf9" />
        {[0,60,120,180,240,300].map(a=>(
          <rect key={a} x="-3.5" y="-23" width="7" height="9" rx="2" fill="#5b84ad" transform={`rotate(${a})`} />
        ))}
      </g>
    </svg>
  );
}

export function Modal({ open, onClose, title, subtitle, children, footer }: { open: boolean; onClose: () => void; title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-[#0b1522]/55 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#1a2129] w-full max-w-lg rounded-t-2xl sm:rounded-xl shadow-2xl animate-fadeUp max-h-[92vh] flex flex-col">
        <div className="flex items-start justify-between px-6 py-5 border-b border-[#e6ebf1] dark:border-[#2b3542]">
          <div>
            <h2 className="text-[18px] font-bold text-[#1d2733] dark:text-white m-0">{title}</h2>
            {subtitle && <p className="text-[13px] text-[#667382] mt-1 mb-0">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="w-8 h-8 grid place-items-center rounded-md hover:bg-[#f1f4f8] text-[#667382] text-lg leading-none">×</button>
        </div>
        <div className="px-6 py-5 overflow-y-auto">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-[#e6ebf1] dark:border-[#2b3542] flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export const inputCls = "w-full h-[38px] px-3 rounded-[6px] border border-[#d7dee8] dark:border-[#334155] bg-white dark:bg-[#111822] text-[14px] text-[#1d2733] dark:text-white outline-none focus:border-[#206bc4] focus:ring-2 focus:ring-[#206bc4]/20";
export const labelCls = "block text-[12px] font-semibold text-[#425466] dark:text-[#a8b6c8] mb-1.5";
