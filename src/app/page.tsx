"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Mail, Clock, Phone, Headphones, HeartPulse, Check, Menu, X, ChevronLeft, ChevronRight, ArrowRight, ArrowUp, MapPin, Send, ShoppingBag, Plus, Minus, Package,
  ShieldCheck, Play, Eye, Target, Award, Signal, Gauge, Zap, MessageCircle, Search, ExternalLink,
  CheckCircle2, ChevronDown,
} from "lucide-react";
import { covidParagraphs, covidBibliography } from "@/lib/covidArticle";

const Facebook = ({ size = 16 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z" /></svg>);
const Instagram = ({ size = 16 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>);
const Twitter = ({ size = 16 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4 4l6.1 8.2L4.3 20h2.3l4.4-6 3.4 6H20l-6.4-8.6L19.4 4H17l-3.9 5.3L10.2 4H4zm2.5 1.7h2.6l8.5 11.4h-2.6L6.5 5.7z" /></svg>);
const Linkedin = ({ size = 16 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z" /></svg>);
const SOCIALS = [Facebook, Instagram, Twitter, Linkedin];

type View = "home" | "about" | "products" | "news" | "contact" | "article";
type CartPresentation = "440g" | "850g";
type CartItem = { presentation: CartPresentation; quantity: number };
const NAV: { label: string; view: View }[] = [
  { label: "Inicio", view: "home" }, { label: "Nosotros", view: "about" }, { label: "Tienda", view: "products" },
  { label: "Novedades", view: "news" }, { label: "Contáctanos", view: "contact" },
];

const VIEW_PATHS: Record<View, string> = {
  home: "/", about: "/about.html", products: "/products.html", news: "/news.html",
  contact: "/contact.html", article: "/nutricion-clinica-covid19.html",
};

function resolveView(pathname: string): View {
  if (pathname === "/index.html") return "home";
  return (Object.entries(VIEW_PATHS).find(([, path]) => path === pathname)?.[0] as View | undefined) ?? "home";
}

const HEROES = [
  { img: "/dnlab/slider/main-slider-1-1.jpg", eyebrow: "Es el momento de activar tus defensas", title: ["Refuerza tu", "sistema", "inmune"] },
  { img: "/dnlab/slider/main-slider-1-2.jpg", eyebrow: "Es el momento de activar tus defensas", title: ["Protege tu", "organismo", "a diario"] },
  { img: "/dnlab/slider/main-slider-2-3.jpg", eyebrow: "Es el momento de activar tus defensas", title: ["Mantente", "Fuerte y", "Sano"] },
];

const TESTIMONIALS = [
  { text: "Mi mamá es paciente oncológica y es especial para los sabores, con Inmunocare HP no tengo el inconveniente que tenía con otras fórmulas muy dulces o de sabor muy fuerte. A demás me rinde una semana más que las otras.", name: "Carla Espinoza", avatar: "/dnlab/resources/testimonials-1-2.png" },
  { text: "En mi consultorio como geriatra utilizo inmunocare HP en mis pacientes con fragilidad ya que he comprobado que mejora su estado nutricional, evita la pérdida muscular y mejora la función inmune.", name: "Dr. Jorge Cieza", avatar: "/dnlab/resources/testimonials-1-3.png" },
  { text: "Utilizo Inmunocare HP cuando he tenido mucho trabajo en la oficina o no tengo tiempo para comer saliendo a la universidad y realmente he notado la diferencia en mi rendimiento intelectual y fisico.", name: "Andrea García", avatar: "/dnlab/resources/testimonials-1-6.png" },
  { text: "Definitivamente mi mejor aliado post-operatorio. Probé Inmunocare HP cuando me estaba recuperando de una cirugía bariátrica, me fue muy bien sobre todo por la tolerancia, el sabor y la proteína!", name: "Luis Valdivia", avatar: "/dnlab/resources/testimonials-1-5.png" },
];

type Post = { day: string; month: string; tag: string; title: string; author: string; img: string; avatar: string; kind: "youtube" | "article"; url?: string };
const POSTS: Post[] = [
  { day: "15", month: "Abr", tag: "Webinar Zoom", title: "Evidencia Clínica de las fórmulas hiperproteicas", author: "Dra. Vanessa Fuchs", img: "/dnlab/blog/blog-1-1.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "youtube", url: "https://www.youtube.com/watch?v=NxjkAAOnjTE&t=1s" },
  { day: "10", month: "Abr", tag: "Webinar Zoom", title: "Estado Nutricional en Pacientes Oncológicos", author: "Dra. Vanessa Fuchs", img: "/dnlab/blog/blog-1-2.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "youtube", url: "https://www.youtube.com/watch?v=W1m72X7UuFU" },
  { day: "05", month: "Abr", tag: "Artículo Científico", title: "Nutrición Clínica en tiempos de COVID-19", author: "María Ballesteros, Irene Bretón", img: "/dnlab/blog/blog-1-3.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "article" },
  { day: "30", month: "Mar", tag: "Webinar Zoom", title: "Alimentos Funcionales y Sistema Inmunológico", author: "Lic. Angela Kimura Ovando", img: "/dnlab/blog/blog-1-4.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "youtube", url: "https://www.youtube.com/watch?v=ng3Wgs47_5I" },
  { day: "30", month: "Mar", tag: "Webinar Zoom", title: "Soporte Nutricional en UCI Covid", author: "Lic. Leticia Peralta", img: "/dnlab/blog/blog-1-5.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "youtube", url: "https://www.youtube.com/watch?v=yBDyQK_5iZ4" },
  { day: "30", month: "Mar", tag: "Webinar Zoom", title: "Covid 19 Realidad Nacional", author: "Dr. Juan Villena Vizcarra", img: "/dnlab/blog/blog-1-6.png", avatar: "/dnlab/blog/blog-author-1-2.png", kind: "youtube", url: "https://www.youtube.com/watch?v=UW-pXltOV0s" },
];

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2.5 text-[#798490] m-0 ${center ? "justify-center" : ""}`} style={{ fontSize: 18, fontWeight: 400 }}>
      {children}<span className="inline-block w-[43px] h-[3px] bg-[#008fd5] rounded-full" />
    </p>
  );
}

function ThmBtn({ children, onClick, href, external }: { children: React.ReactNode; onClick?: () => void; href?: string; external?: boolean }) {
  const cls = "inline-flex items-center gap-2 bg-[#008fd5] hover:bg-[#004aa1] text-white text-[16px] font-medium rounded px-9 py-[15px] transition shadow-[0_10px_24px_rgba(0,169,163,0.24)] border-0 cursor-pointer no-underline";
  if (href) return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={cls}>{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
}

export function DNLabApp({ initialView = "home" }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hero, setHero] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [testiPage, setTestiPage] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [videoOpen, setVideoOpen] = useState(false);
  const [articleFull, setArticleFull] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: "", email: "" });
  const [quoteSent, setQuoteSent] = useState(false);
  const [quoteSending, setQuoteSending] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  const toast = (msg: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t.slice(-2), { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800);
  };

  const go = (v: View) => {
    setView(v);
    setMenuOpen(false);
    setSearchOpen(false);
    setArticleFull(false);
    const nextPath = VIEW_PATHS[v];
    if (window.location.pathname !== nextPath) window.history.pushState({ dnlabView: v }, "", nextPath);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  };

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 750); return () => clearTimeout(t); }, []);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("dnlab-inmunocare-cart");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const restored = parsed.filter((item): item is CartItem => item && (item.presentation === "440g" || item.presentation === "850g") && Number.isFinite(item.quantity) && item.quantity > 0).map(item => ({ presentation: item.presentation, quantity: Math.min(99, Math.floor(item.quantity)) }));
          setCartItems(restored);
        }
      }
    } catch {
      window.localStorage.removeItem("dnlab-inmunocare-cart");
    } finally {
      setCartReady(true);
    }
  }, []);
  useEffect(() => {
    if (!cartReady) return;
    try {
      if (cartItems.length) window.localStorage.setItem("dnlab-inmunocare-cart", JSON.stringify(cartItems));
      else window.localStorage.removeItem("dnlab-inmunocare-cart");
    } catch { /* storage may be disabled; the in-memory cart still works */ }
  }, [cartItems, cartReady]);
  useEffect(() => {
    const onPopState = () => {
      setView(resolveView(window.location.pathname));
      setMenuOpen(false);
      setSearchOpen(false);
      setArticleFull(false);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  useEffect(() => {
    const id = setInterval(() => setHero(h => (h + 1) % HEROES.length), 5000);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearInterval(id); window.removeEventListener("scroll", onScroll); };
  }, []);
  useEffect(() => {
    const id = setInterval(() => setTestiPage(p => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".grid").forEach(grid => {
      if (grid.querySelector(":scope > .reveal")) grid.classList.add("stagger-grid");
    });
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }), { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [view]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const viewportHeight = window.innerHeight;
        layers.forEach(layer => {
          const rect = layer.getBoundingClientRect();
          if (rect.bottom < -140 || rect.top > viewportHeight + 140) return;
          const speed = Number(layer.dataset.parallax ?? 0.12);
          const offset = Math.max(-44, Math.min(112, -rect.top * speed));
          layer.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
        });
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      layers.forEach(layer => layer.style.removeProperty("--parallax-y"));
    };
  }, [view]);

  const navActive = view === "article" ? "Novedades" : NAV.find(n => n.view === view)?.label;
  const visibleTestis = [
    TESTIMONIALS[(testiPage + TESTIMONIALS.length - 1) % TESTIMONIALS.length],
    TESTIMONIALS[testiPage % TESTIMONIALS.length],
    TESTIMONIALS[(testiPage + 1) % TESTIMONIALS.length],
  ];

  const searchResults = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    if (!q) return [];
    const pages = NAV.map(n => ({ title: n.label, sub: "Página", action: () => go(n.view) }));
    const posts = POSTS.filter(p => (p.title + p.author + p.tag).toLowerCase().includes(q)).map(p => ({
      title: p.title, sub: p.kind === "article" ? "Artículo científico" : "Webinar en YouTube",
      action: () => p.kind === "article" ? go("article") : window.open(p.url, "_blank"),
    }));
    const prod = [{ title: "InmunoCare HP — Fórmula Nutricional Hiperproteica", sub: "Productos", action: () => go("products") }].filter(p => (p.title).toLowerCase().includes(q));
    return [...pages, ...posts, ...prod].slice(0, 7);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQ]);

  const openPost = (p: Post) => { if (p.kind === "article") go("article"); else if (p.url) window.open(p.url, "_blank", "noopener"); };
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const changeCartQuantity = (presentation: CartPresentation, delta: number) => {
    setCartItems(current => {
      const existing = current.find(item => item.presentation === presentation);
      if (!existing) return delta > 0 ? [...current, { presentation, quantity: Math.min(99, delta) }] : current;
      return current.map(item => item.presentation === presentation ? { ...item, quantity: Math.min(99, Math.max(0, item.quantity + delta)) } : item).filter(item => item.quantity > 0);
    });
    setQuoteSent(false);
  };
  const addInmunocareToQuote = (presentation: CartPresentation = "850g") => {
    setCartItems(current => {
      const existing = current.find(item => item.presentation === presentation);
      return existing
        ? current.map(item => item.presentation === presentation ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item)
        : [...current, { presentation, quantity: 1 }];
    });
    setCartReady(true);
    setQuoteSent(false);
    setCartOpen(true);
    toast(`InmunoCareHP ${presentation} agregado al carrito`);
  };
  const removeCartItem = (presentation: CartPresentation) => {
    setCartItems(current => current.filter(item => item.presentation !== presentation));
    setQuoteSent(false);
  };
  const clearCart = () => { setCartItems([]); setQuoteSent(false); };
  const submitQuote = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!cartItems.length) { toast("Agrega una presentación de InmunoCareHP al carrito."); return; }
    if (!quoteForm.name.trim() || !quoteForm.email.includes("@")) { toast("Completa tu nombre y un correo válido."); return; }
    setQuoteSending(true);
    try {
      const products = cartItems.map(item => `InmunoCareHP ${item.presentation} × ${item.quantity}`).join(", ");
      const response = await fetch("/api/dnlab", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "quote", name: quoteForm.name, email: quoteForm.email, products: `${products} (precio y disponibilidad a confirmar)` }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("No se pudo guardar la solicitud");
      setQuoteSent(true);
      toast("Solicitud de cotización registrada correctamente");
    } catch {
      toast("No pudimos registrar la solicitud. Escríbenos a ventas@inmunocarehp.com");
    } finally {
      setQuoteSending(false);
    }
  };

  return (
    <div className="bg-white text-[#798490]" style={{ fontWeight: 300 }}>
      {/* Preloader (como el loader.png del sitio original) */}
      <div className={`fixed inset-0 z-[100] bg-white grid place-items-center transition-opacity duration-500 ${loaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <img src="/dnlab/logo-dark.png" alt="DNLab" className="h-14 mx-auto animate-pulse" />
          <div className="w-36 h-[3px] bg-[#eff2f6] rounded-full mx-auto mt-5 overflow-hidden"><div className="h-full w-1/2 bg-[#008fd5] rounded-full animate-[loadbar_0.9s_ease_infinite_alternate]" style={{ animationName: "loadbar" }} /></div>
          <style>{`@keyframes loadbar{from{transform:translateX(-60%)}to{transform:translateX(220%)}}`}</style>
        </div>
      </div>

      {/* ── Topbar ── */}
      <div className="bg-[#eff2f6] text-[13px]">
        <div className="max-w-[1140px] mx-auto px-5 h-[42px] flex items-center justify-between">
          <div className="flex items-center gap-4 text-[#0c2139]">
            <a href="https://www.facebook.com/InmunoCareHP" target="_blank" rel="noreferrer" aria-label="Facebook DNLab" className="hover:text-[#008fd5] transition"><Facebook size={14} /></a>
            <a href="#inicio" aria-label="Instagram" className="hover:text-[#008fd5] transition"><Instagram size={14} /></a>
            <a href="#inicio" aria-label="Twitter" className="hover:text-[#008fd5] transition"><Twitter size={14} /></a>
            <a href="#inicio" aria-label="LinkedIn" className="hover:text-[#008fd5] transition"><Linkedin size={14} /></a>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:contacto@dnlab.com.pe" className="hidden sm:inline-flex items-center gap-2 hover:text-[#008fd5]"><Mail size={14} className="text-[#008fd5]" /> contacto@dnlab.com.pe</a>
            <span className="inline-flex items-center gap-2"><Clock size={14} className="text-[#008fd5]" /> Lun - Vie 8:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* ── Header ── */}
      <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-[0_6px_24px_rgba(12,33,57,0.10)]" : ""}`}>
        <div className="max-w-[1140px] mx-auto px-5 h-[84px] flex items-center justify-between gap-4">
          <button onClick={() => go("home")} className="bg-transparent border-0 cursor-pointer p-0 shrink-0" aria-label="DNLab — Inicio">
            <img src="/dnlab/logo-dark.png" alt="DNLab — Daily Nutrition Lab" className="h-[52px] w-auto" />
          </button>
          <nav className="hidden lg:flex items-center gap-9">
            {NAV.map(n => (
              <button key={n.label} onClick={() => go(n.view)} className={`relative text-[15px] py-2 bg-transparent border-0 cursor-pointer transition ${navActive === n.label ? "text-[#0c2139] font-medium" : "text-[#53606e] hover:text-[#008fd5]"}`}>
                {n.label}
                {navActive === n.label && <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#008fd5] rounded-full" />}
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => { setCartOpen(true); setQuoteSent(false); }} className="relative w-10 h-10 grid place-items-center rounded-full border border-[#DDEBE9] text-[#0B4F4A] hover:bg-[#EAF8F5] bg-white cursor-pointer transition" aria-label="Mi carrito">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#00A9A3] text-white text-[9px] font-bold grid place-items-center">{cartCount}</span>}
            </button>
            <button onClick={() => { setSearchOpen(!searchOpen); setSearchQ(""); }} className="w-10 h-10 grid place-items-center rounded-full hover:bg-[#eff2f6] text-[#0c2139] bg-transparent border-0 cursor-pointer" aria-label="Buscar"><Search size={18} /></button>
            <span className="w-px h-9 bg-[#e6eaef]" />
            <a href="tel:+51977376316" className="flex items-center gap-3 group">
              <span className="w-11 h-11 rounded-full border border-[#cfe3f5] grid place-items-center text-[#008fd5] group-hover:bg-[#008fd5] group-hover:text-white transition"><Headphones size={19} /></span>
              <span className="leading-tight">
                <span className="block text-[9px] tracking-[0.12em] text-[#8e96a0] font-semibold">CENTRAL TELEFÓNICA</span>
                <span className="block text-[15px] font-bold text-[#0c2139]">977 376 316</span>
              </span>
            </a>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => { setCartOpen(true); setQuoteSent(false); }} className="md:hidden relative w-10 h-10 grid place-items-center rounded-full border border-[#DDEBE9] text-[#0B4F4A] bg-white cursor-pointer" aria-label="Mi carrito">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#00A9A3] text-white text-[9px] font-bold grid place-items-center">{cartCount}</span>}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 grid place-items-center rounded-md hover:bg-[#eff2f6] border-0 bg-transparent cursor-pointer text-[#0c2139]" aria-label="Menú">{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
        {searchOpen && (
          <div className="border-t border-[#e6eaef] bg-white animate-fadeUp">
            <div className="max-w-[1140px] mx-auto px-5 py-4">
              <div className="flex items-center gap-3 border-b-2 border-[#008fd5] pb-2">
                <Search size={20} className="text-[#008fd5] shrink-0" />
                <input autoFocus value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search Here..." className="flex-1 text-[17px] outline-none text-[#0c2139] bg-transparent placeholder:text-[#a9b4c2]" />
                <button onClick={() => setSearchOpen(false)} className="text-[#8e96a0] hover:text-[#0c2139] bg-transparent border-0 cursor-pointer"><X size={20} /></button>
              </div>
              {searchQ.trim() && (
                <div className="py-3">
                  {searchResults.length === 0 && <p className="text-[14px] py-2">Sin resultados para “{searchQ}”</p>}
                  {searchResults.map((r, i) => (
                    <button key={i} onClick={() => { r.action(); setSearchOpen(false); }} className="w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-md hover:bg-[#eff2f6] bg-transparent border-0 cursor-pointer">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[#008fd5] bg-[#e8f4fc] px-2 py-1 rounded-full shrink-0">{r.sub}</span>
                      <span className="text-[14.5px] text-[#0c2139]">{r.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {menuOpen && (
          <nav className="lg:hidden border-t border-[#e6eaef] px-5 py-3 bg-white animate-fadeUp">
            {NAV.map(n => <button key={n.label} onClick={() => go(n.view)} className={`block w-full text-left py-3 text-[16px] border-b border-[#f1f1f1] last:border-0 bg-transparent border-x-0 border-t-0 cursor-pointer ${navActive === n.label ? "text-[#008fd5] font-medium" : "text-[#425466]"}`}>{n.label}</button>)}
            <a href="tel:+51977376316" className="flex items-center gap-2 py-3.5 text-[15px] font-semibold text-[#008fd5]"><Phone size={16} /> 977 376 316</a>
          </nav>
        )}
      </header>

      {view === "home" && <HomeView go={go} hero={hero} setHero={setHero} testiPage={testiPage} setTestiPage={setTestiPage} visibleTestis={visibleTestis} openPost={openPost} onQuote={addInmunocareToQuote} />}
      {view === "about" && <AboutView go={go} setVideoOpen={setVideoOpen} testiPage={testiPage} setTestiPage={setTestiPage} visibleTestis={visibleTestis} />}
      {view === "products" && <ProductsView onQuote={addInmunocareToQuote} toast={toast} />}
      {view === "news" && <NewsView openPost={openPost} />}
      {view === "contact" && <ContactView toast={toast} />}
      {view === "article" && <ArticleView go={go} openPost={openPost} full={articleFull} setFull={setArticleFull} />}

      <Footer go={go} openPost={openPost} />

      {cartOpen && (
        <div className="fixed inset-0 z-[85]">
          <button type="button" aria-label="Cerrar carrito" className="absolute inset-0 bg-[#0B4F4A]/45 backdrop-blur-[2px] border-0 cursor-default" onClick={() => setCartOpen(false)} />
          <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className="quote-drawer absolute right-0 top-0 h-full w-[min(460px,95vw)] bg-white shadow-2xl flex flex-col animate-fadeUp">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#DDEBE9]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#EAF8F5] text-[#00A9A3] grid place-items-center"><ShoppingBag size={19} /></span>
                <div><h2 id="cart-title" className="text-[17px] font-semibold text-[#0B4F4A] m-0">Mi carrito</h2><p className="text-[11px] text-[#718681] m-0">{cartCount} {cartCount === 1 ? "unidad" : "unidades"} · InmunoCareHP</p></div>
              </div>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar" className="w-9 h-9 rounded-full grid place-items-center text-[#607572] hover:bg-[#EAF8F5] border-0 bg-transparent cursor-pointer"><X size={18} /></button>
            </div>

            {quoteSent ? (
              <div className="flex-1 px-7 py-10 grid place-items-center text-center animate-fadeUp">
                <div>
                  <span className="mx-auto w-16 h-16 rounded-full bg-[#EAF8F5] text-[#008C87] grid place-items-center"><Check size={28} /></span>
                  <h3 className="text-[20px] text-[#0B4F4A] font-semibold mt-5 mb-2">Solicitud recibida</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#607572] m-0">Registramos tu consulta para {cartItems.map(item => `${item.quantity} × ${item.presentation}`).join(" y ")}. Confirmaremos precio, disponibilidad y entrega a <b>{quoteForm.email}</b>.</p>
                  <button type="button" onClick={() => setCartOpen(false)} className="mt-6 px-5 h-11 rounded-full bg-[#00A9A3] hover:bg-[#008C87] text-white text-[13px] font-semibold border-0 cursor-pointer">Continuar navegando</button>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex-1 px-7 py-10 grid place-items-center text-center">
                <div>
                  <span className="mx-auto w-16 h-16 rounded-full bg-[#EAF8F5] text-[#00A9A3] grid place-items-center"><ShoppingBag size={25} /></span>
                  <h3 className="text-[18px] text-[#0B4F4A] font-semibold mt-5 mb-2">Tu carrito está vacío</h3>
                  <p className="text-[13px] text-[#718681] leading-relaxed m-0 max-w-[280px]">Agrega una o ambas presentaciones de InmunoCareHP para consultar precio y disponibilidad.</p>
                  <button type="button" onClick={() => { setCartOpen(false); go("products"); }} className="mt-6 px-5 h-11 rounded-full bg-[#00A9A3] hover:bg-[#008C87] text-white text-[13px] font-semibold border-0 cursor-pointer">Ver presentaciones</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[11px] uppercase tracking-[.14em] text-[#718681] font-semibold m-0">Presentaciones seleccionadas</p>
                    <button type="button" onClick={clearCart} className="text-[11px] text-[#718681] hover:text-[#0B4F4A] underline bg-transparent border-0 cursor-pointer">Vaciar carrito</button>
                  </div>
                  <div className="space-y-3">
                    {cartItems.map(item => (
                      <div className="quote-product-row" key={item.presentation}>
                        <div className="quote-product-image"><img src={`https://inmunocarehp.com/assets/images/producto-${item.presentation}.png`} alt={`InmunoCareHP ${item.presentation}`} /></div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-[14px] text-[#0B4F4A] font-semibold m-0">InmunoCareHP {item.presentation}</h3>
                          <p className="text-[11.5px] text-[#718681] leading-relaxed mt-1 mb-3">Precio y stock por confirmar</p>
                          <div className="flex items-center gap-2">
                            <button type="button" onClick={() => changeCartQuantity(item.presentation, -1)} disabled={item.quantity <= 1} aria-label={`Reducir cantidad ${item.presentation}`} className="quote-quantity-button disabled:opacity-40"><Minus size={13} /></button>
                            <span className="w-7 text-center text-[13px] font-semibold text-[#0B4F4A]">{item.quantity}</span>
                            <button type="button" onClick={() => changeCartQuantity(item.presentation, 1)} aria-label={`Aumentar cantidad ${item.presentation}`} className="quote-quantity-button"><Plus size={13} /></button>
                            <button type="button" onClick={() => removeCartItem(item.presentation)} className="ml-2 text-[11px] text-[#718681] hover:text-[#0B4F4A] underline bg-transparent border-0 cursor-pointer">Quitar</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="quote-note-box mt-5"><CheckCircle2 size={16} /><span>El precio, el stock y las condiciones de entrega se confirman con el equipo antes de cualquier compra.</span></div>
                  <form id="quote-form" onSubmit={submitQuote} className="space-y-4 mt-7">
                    <div><label htmlFor="quote-name" className="quote-label">Nombre *</label><input id="quote-name" required value={quoteForm.name} onChange={e => setQuoteForm({ ...quoteForm, name: e.target.value })} placeholder="Tu nombre" className="quote-input" /></div>
                    <div><label htmlFor="quote-email" className="quote-label">Correo electrónico *</label><input id="quote-email" required type="email" value={quoteForm.email} onChange={e => setQuoteForm({ ...quoteForm, email: e.target.value })} placeholder="tu@email.com" className="quote-input" /></div>
                    <p className="text-[11px] leading-relaxed text-[#82928f] m-0">Al enviar, autorizas a InmunoCareHP a contactarte para responder esta solicitud.</p>
                  </form>
                </div>
                <div className="px-6 py-4 border-t border-[#DDEBE9] bg-[#F7FBFA]">
                  <button type="submit" form="quote-form" disabled={quoteSending} className="w-full h-12 rounded-full bg-[#00A9A3] hover:bg-[#008C87] disabled:opacity-60 text-white text-[14px] font-semibold border-0 cursor-pointer transition">{quoteSending ? "Enviando solicitud…" : `Solicitar cotización · ${cartCount} ${cartCount === 1 ? "unidad" : "unidades"}`}</button>
                  <p className="text-center text-[10.5px] text-[#82928f] m-0 mt-2">No se realiza ningún cobro desde este formulario.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* WhatsApp flotante (original: floating-wpp) */}
      <a href="https://wa.me/51977376316?text=Hola%20DNLab%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20productos" target="_blank" rel="noreferrer" className="group fixed bottom-5 left-5 z-[60] flex items-center" aria-label="WhatsApp DNLab">
        <span className="wa-pulse w-[56px] h-[56px] rounded-full bg-[#25d366] grid place-items-center shadow-lg shrink-0">
          <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] fill-white" aria-hidden><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4 29l7.3-2.3c1.4.8 3 1.2 4.7 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 17.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l.9 2.3c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.1.3.7 1.2 1.6 2 1.1.9 2 1.2 2.3 1.3.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z" /></svg>
        </span>
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-300 whitespace-nowrap bg-white shadow-lg rounded-full text-[12.5px] font-medium text-[#22543d] ml-0 group-hover:ml-2.5 group-hover:px-3.5 group-hover:py-2">Escríbenos por WhatsApp</span>
      </a>

      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Volver arriba" className={`fixed bottom-5 right-5 z-[60] w-11 h-11 rounded-full bg-[#0c2139] hover:bg-[#008fd5] text-white grid place-items-center shadow-lg border-0 cursor-pointer transition-all ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}><ArrowUp size={18} /></button>

      {/* Modal video producto (about.html: intro.mp4) */}
      {videoOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0b1522]/80 backdrop-blur-sm" onClick={() => setVideoOpen(false)} />
          <div className="relative w-full max-w-[820px] animate-fadeUp">
            <button onClick={() => setVideoOpen(false)} className="absolute -top-11 right-0 text-white hover:text-[#008fd5] bg-transparent border-0 cursor-pointer inline-flex items-center gap-1 text-[14px]"><X size={20} /> Cerrar</button>
            <video src="https://www.dnlab.com.pe/assets/videos/intro.mp4" controls autoPlay playsInline className="w-full rounded-lg shadow-2xl bg-black aspect-video" />
            <p className="text-white text-center mt-4 text-[16px]">Conoce nuestro producto <b>InmunoCare HP</b></p>
          </div>
        </div>
      )}

      <div className="fixed bottom-24 right-5 z-[95] space-y-2 w-[min(340px,calc(100vw-40px))]">
        {toasts.map(t => (
          <div key={t.id} className="bg-[#0c2139] text-white rounded-md shadow-xl px-4 py-3 flex items-start gap-2.5 animate-fadeUp">
            <CheckCircle2 size={18} className="text-[#4bb2ed] shrink-0 mt-px" />
            <p className="text-[13.5px] leading-snug m-0 flex-1" style={{ fontWeight: 400 }}>{t.msg}</p>
            <button onClick={() => setToasts(x => x.filter(y => y.id !== t.id))} className="text-white/60 hover:text-white bg-transparent border-0 cursor-pointer p-0"><X size={15} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return <DNLabApp />;
}

/* ───────────────────────── HOME (index.html) ───────────────────────── */
function HomeView({ go, hero, setHero, testiPage, setTestiPage, visibleTestis, openPost, onQuote }: { go: (v: View) => void; hero: number; setHero: (n: number) => void; testiPage: number; setTestiPage: (n: number) => void; visibleTestis: typeof TESTIMONIALS; openPost: (p: Post) => void; onQuote: () => void }) {
  return (
    <main>
      {/* Slider principal */}
      <section className="relative h-[520px] md:h-[600px] overflow-hidden bg-[#0c2139]">
        {HEROES.map((h, i) => <img key={i} src={h.img} alt="" data-parallax="0.19" className={`parallax-media absolute inset-0 w-full h-full object-cover transition-opacity duration-[1100ms] ${i === hero ? "opacity-100 hero-img" : "opacity-0"}`} />)}
        <div data-parallax="0.09" className="absolute inset-0 bg-[linear-gradient(93deg,rgba(7,63,59,0.80)_0%,rgba(7,63,59,0.52)_42%,rgba(7,63,59,0.05)_72%)]" />
        <div className="hero-atmosphere" aria-hidden="true">
          <span className="hero-orbit hero-orbit--one" data-parallax="0.06" />
          <span className="hero-orbit hero-orbit--two" data-parallax="-0.035" />
          <span className="hero-glow" data-parallax="0.025" />
        </div>
        <div className="relative max-w-[1140px] mx-auto px-5 h-full flex items-center">
          <div key={hero} data-parallax="0.035" className="max-w-[560px] animate-fadeUp">
            <p className="text-white/85 text-[17px] m-0 mb-4" style={{ fontWeight: 300 }}>{HEROES[hero].eyebrow}</p>
            <h1 className="text-white m-0 leading-[1.12]" style={{ fontSize: "clamp(42px,6vw,64px)", fontWeight: 300 }}>
              {HEROES[hero].title.map((l, i) => <span key={i} className="block">{l}</span>)}
            </h1>
            <div className="mt-9"><ThmBtn onClick={() => go("products")}>Nuestros Productos</ThmBtn></div>
          </div>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-10">
          {HEROES.map((_, i) => <button key={i} onClick={() => setHero(i)} aria-label={`Slide ${i + 1}`} className={`rounded-full border-0 cursor-pointer transition-all ${i === hero ? "w-3 h-3 bg-white" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/75"}`} />)}
        </div>
        <a href="#home-about" className="hero-scroll-hint"><span className="hero-scroll-mouse" /> Desliza</a>
      </section>

      {/* Mantente Fuerte, Mantente Sano */}
      <section id="home-about" className="py-[95px] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-5 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative reveal mx-auto w-full max-w-[470px]">
            <span className="absolute -left-4 md:-left-8 top-0 w-[13px] h-[220px] bg-[#008fd5] rounded-full" />
            <img src="/dnlab/resources/about-2-1.png" alt="Protege tu organismo" data-parallax="0.065" className="parallax-media w-full h-[440px] object-cover rounded-sm shadow-[0_24px_50px_rgba(12,33,57,0.14)]" />
            <div data-parallax="-0.045" className="absolute bottom-8 -left-3 md:-left-14 bg-white shadow-[0_18px_40px_rgba(12,33,57,0.16)] rounded-sm px-6 py-5 animate-floaty">
              <HeartPulse size={30} className="text-[#008fd5] mb-2" strokeWidth={1.8} />
              <p className="text-[14px] leading-snug text-[#0c2139] m-0" style={{ fontWeight: 400 }}>Protege tu<br />Organismo</p>
            </div>
          </div>
          <div className="reveal">
            <Eyebrow>Daily Nutrition Lab</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-5 leading-[1.35]" style={{ fontSize: 38, fontWeight: 400 }}>Mantente Fuerte,<br />Mantente Sano</h2>
            <p className="text-[15px] leading-[1.9] max-w-[500px]">
              Muchas personas y empresas buscan formas de mejorar la calidad de vida alrededor del mundo. En DNLab tenemos el compromiso de brindar productos con la mas alta calidad e innovación que contribuyan de forma directa a la salud y al bienestar de los pacientes.
            </p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 mt-7 max-w-[450px] list-none p-0 m-0">
              {["Calidad", "Innovación", "Compromiso", "Accesibilidad"].map(c => (
                <li key={c} className="flex items-center gap-2.5 text-[14.5px] text-[#33475e]"><span className="w-[19px] h-[19px] rounded-full bg-[#008fd5] text-white grid place-items-center shrink-0"><Check size={11} strokeWidth={3.5} /></span>{c}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-7 mt-10">
              <ThmBtn onClick={() => go("about")}>Acerca de DNLab</ThmBtn>
              <a href="tel:+51977376316" className="flex items-center gap-3 group">
                <span className="w-12 h-12 rounded-full bg-[#eff2f6] grid place-items-center text-[#008fd5] group-hover:bg-[#008fd5] group-hover:text-white transition"><Headphones size={20} /></span>
                <span className="leading-tight"><span className="block text-[9px] tracking-[0.14em] text-[#8e96a0] font-semibold">LLÁMANOS</span><span className="block text-[15px] font-bold text-[#0c2139]">977 376 316</span></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué DNLab? */}
      <section className="grid lg:grid-cols-2">
        <div className="bg-[#004aa1] relative overflow-hidden">
          <div className="max-w-[570px] ml-auto px-5 pt-11 lg:pl-16 lg:pr-6">
            <p className="flex items-center gap-3.5 text-white text-[16px] m-0 pb-7" style={{ fontWeight: 400 }}>
              <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" fill="none" stroke="white" strokeWidth="1.5" aria-hidden><circle cx="20" cy="20" r="16" /><ellipse cx="20" cy="20" rx="8" ry="16" /><line x1="4" y1="20" x2="36" y2="20" /><path d="M7 12h26M7 28h26" /></svg>
              Nutrición inteligente y avanzada
            </p>
            <img src="/dnlab/resources/why-choose-1-1.jpg" alt="Equipo DNLab" data-parallax="0.055" className="parallax-media w-full h-[310px] md:h-[350px] object-cover rounded-t-md shadow-2xl reveal" />
          </div>
        </div>
        <div className="bg-[#eff2f6]">
          <div className="max-w-[570px] px-5 lg:pl-16 lg:pr-10 py-14 lg:py-[80px] reveal">
            <Eyebrow>Beneficios</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-4" style={{ fontSize: 36, fontWeight: 400 }}>¿Por qué DNLab?</h2>
            <p className="text-[15px] leading-[1.9] max-w-[450px]">Porque somos una empresa que brinda productos innovadores y de alta calidad desarrollados con tecnología e insumos de ultima generación.</p>
            <div className="grid sm:grid-cols-2 gap-8 mt-9 max-w-[490px]">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] text-[#0c2139] m-0 mb-2.5" style={{ fontWeight: 500 }}><ChevronRight size={15} className="text-[#008fd5]" strokeWidth={3} /> Insumos de alta calidad</h3>
                <p className="text-[13.5px] leading-[1.85] m-0">Suministrados por empresas transnacionales líderes en nutrición humana.</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-[15px] text-[#0c2139] m-0 mb-2.5" style={{ fontWeight: 500 }}><ChevronRight size={15} className="text-[#008fd5]" strokeWidth={3} /> Soporte Científico</h3>
                <p className="text-[13.5px] leading-[1.85] m-0">Equipo multidisciplinario con profesionales de la salud e industria alimentaria.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeProductSpotlight go={go} onQuote={onQuote} />
      <Testimonials page={testiPage} setPage={setTestiPage} items={visibleTestis} />
      <BlogSection posts={POSTS.slice(0, 3)} openPost={openPost} />
      <PointsOfSale />
    </main>
  );
}

function HomeProductSpotlight({ go, onQuote }: { go: (v: View) => void; onQuote: () => void }) {
  const points = [
    { icon: <HeartPulse size={17} />, title: "Inmunoglobulina", detail: "de calostro bovino" },
    { icon: <ShieldCheck size={17} />, title: "20 g de proteína", detail: "de alto valor biológico" },
    { icon: <CheckCircle2 size={17} />, title: "Fibra prebiótica", detail: "y vitaminas esenciales" },
  ];
  return (
    <section className="home-product-showcase relative overflow-hidden py-[86px] md:py-[106px]">
      <span className="home-product-backdrop home-product-backdrop--one" data-parallax="0.035" aria-hidden="true" />
      <span className="home-product-backdrop home-product-backdrop--two" data-parallax="-0.025" aria-hidden="true" />
      <div className="relative max-w-[1140px] mx-auto px-5 grid lg:grid-cols-[1fr_1.05fr] gap-9 lg:gap-14 items-center">
        <div className="home-product-art reveal">
          <div className="home-product-halo" data-parallax="0.035" aria-hidden="true" />
          <span className="home-product-float-tag home-product-float-tag--top" data-parallax="-0.045"><span className="home-product-tag-icon"><HeartPulse size={17} /></span> Nutrición avanzada</span>
          <img src="/dnlab/prod-inmunocarehp.png" alt="InmunoCare HP, fórmula nutricional hiperproteica DNLab" data-parallax="0.055" className="parallax-media home-product-jar" />
          <span className="home-product-float-tag home-product-float-tag--bottom" data-parallax="0.07"><b>HP</b><span>Alta proteína<br />por porción</span></span>
        </div>
        <div className="home-product-copy reveal">
          <Eyebrow>Nuestro producto destacado</Eyebrow>
          <p className="home-product-kicker">FÓRMULA NUTRICIONAL HIPERPROTEICA</p>
          <h2><span>Inmuno</span><em>Care HP</em></h2>
          <p className="home-product-description">Una fórmula con calostro bovino y fibra prebiótica, pensada para complementar las necesidades nutricionales e inmunológicas de cada etapa.</p>
          <div className="home-product-points">
            {points.map(point => (
              <div className="home-product-point" key={point.title}>
                <span className="home-product-point-icon">{point.icon}</span>
                <span><b>{point.title}</b><small>{point.detail}</small></span>
              </div>
            ))}
          </div>
          <div className="home-product-actions">
            <ThmBtn onClick={() => go("products")}>Conoce InmunoCare HP <ArrowRight size={16} /></ThmBtn>
            <button type="button" onClick={onQuote} className="home-product-quote-link"><ShoppingBag size={16} /> Añadir al carrito</button>
            <a href="tel:+51977376316" className="home-product-phone"><Phone size={16} /> 977 376 316</a>
          </div>
          <p className="home-product-note">Desarrollado con respaldo científico y tecnología de última generación.</p>
        </div>
      </div>
    </section>
  );
}

function Testimonials({ page, setPage, items }: { page: number; setPage: (n: number) => void; items: typeof TESTIMONIALS }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const moveCards = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 2;
    event.currentTarget.querySelectorAll<HTMLElement>(".testimonial-depth").forEach(card => {
      const depth = Number(card.dataset.depth || 0.6);
      card.style.setProperty("--depth-x", `${(x * 18 * depth).toFixed(1)}px`);
      card.style.setProperty("--depth-y", `${(y * 13 * depth).toFixed(1)}px`);
      card.style.setProperty("--depth-rx", `${(-y * 2.4 * depth).toFixed(1)}deg`);
      card.style.setProperty("--depth-ry", `${(x * 3.8 * depth).toFixed(1)}deg`);
    });
  };
  const resetCards = () => {
    stageRef.current?.querySelectorAll<HTMLElement>(".testimonial-depth").forEach(card => {
      card.style.setProperty("--depth-x", "0px");
      card.style.setProperty("--depth-y", "0px");
      card.style.setProperty("--depth-rx", "0deg");
      card.style.setProperty("--depth-ry", "0deg");
    });
  };
  const previous = () => setPage((page + TESTIMONIALS.length - 1) % TESTIMONIALS.length);
  const next = () => setPage((page + 1) % TESTIMONIALS.length);

  return (
    <section className="testimonials-section relative overflow-hidden py-[92px] md:py-[110px]">
      <div data-parallax="0.035" className="testimonial-dot-field absolute inset-x-0 top-0 h-[300px] pointer-events-none" aria-hidden="true" />
      <span className="testimonial-cloud testimonial-cloud--left" data-parallax="-0.025" aria-hidden="true" />
      <span className="testimonial-cloud testimonial-cloud--right" data-parallax="0.04" aria-hidden="true" />
      <div className="max-w-[1140px] mx-auto px-5 relative z-10">
        <div className="text-center mb-10 md:mb-12 reveal">
          <Eyebrow center>Nuestros clientes</Eyebrow>
          <h2 className="text-[#0c2139] mt-3 mb-2" style={{ fontSize: 36, fontWeight: 400 }}>Testimonios</h2>
          <p className="testimonial-section-intro">Experiencias que acompañan una nutrición mejor.</p>
        </div>

        <div ref={stageRef} className="testimonial-stage" onPointerMove={moveCards} onPointerLeave={resetCards} aria-label="Carrusel de testimonios DNLab">
          <span className="testimonial-stage-orbit testimonial-stage-orbit--one" data-parallax="0.035" aria-hidden="true" />
          <span className="testimonial-stage-orbit testimonial-stage-orbit--two" data-parallax="-0.025" aria-hidden="true" />
          <div key={page} className="testimonial-track">
            {items.map((t, i) => {
              const position = i === 1 ? "center" : i === 0 ? "left" : "right";
              return (
                <article key={t.name} data-position={position} data-depth={i === 1 ? 1 : 0.58} aria-hidden={i !== 1} className="testimonial-depth">
                  <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                  <p className="testimonial-quote">{t.text}</p>
                  <div className="testimonial-author">
                    <img src={t.avatar} alt="" />
                    <span><b>{t.name}</b><small>Comunidad DNLab</small></span>
                    {i === 1 && <span className="testimonial-current">{String(page + 1).padStart(2, "0")} / 04</span>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="testimonial-controls">
          <button onClick={previous} className="testimonial-arrow" aria-label="Testimonio anterior"><ChevronLeft size={19} /></button>
          <div className="testimonial-dots" role="group" aria-label="Elegir testimonio">
            {TESTIMONIALS.map((t, i) => (
              <button key={t.name} onClick={() => setPage(i)} aria-label={`Ver testimonio de ${t.name}`} aria-pressed={page === i} className={`testimonial-dot ${page === i ? "is-active" : ""}`} />
            ))}
          </div>
          <button onClick={next} className="testimonial-arrow" aria-label="Siguiente testimonio"><ChevronRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post, openPost }: { post: Post; openPost: (p: Post) => void }) {
  return (
    <article className="group cursor-pointer reveal" onClick={() => openPost(post)}>
      <div className="relative overflow-hidden rounded-sm">
        <img src={post.img} alt={post.title} data-parallax="0.045" className="parallax-media w-full h-[210px] object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
        {post.kind === "youtube" && (
          <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition bg-[#0c2139]/35">
            <span className="w-14 h-14 rounded-full bg-[#008fd5] text-white grid place-items-center shadow-xl"><Play size={22} className="ml-0.5 fill-white" /></span>
          </span>
        )}
        <span className="absolute top-4 left-4 w-[50px] h-[50px] rounded-full bg-[#004aa1] text-white grid place-items-center text-center leading-none shadow-lg">
          <span><b className="block text-[15px]">{post.day}</b><span className="block text-[9px] mt-0.5">{post.month}</span></span>
        </span>
      </div>
      <div className="bg-white shadow-[0_16px_36px_rgba(12,33,57,0.12)] mx-5 -mt-[44px] relative rounded-sm p-5 pb-4 transition-transform duration-300 group-hover:-translate-y-1">
        <p className="flex items-center gap-4 text-[11.5px] m-0 mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[#008fd5] font-medium"><SparkleIcon /> {post.tag}</span>
          <span className="inline-flex items-center gap-1.5"><MessageCircle size={13} /> 2 Comments</span>
          {post.kind === "youtube" ? <ExternalLink size={13} className="ml-auto text-[#8e96a0]" /> : null}
        </p>
        <h3 className="text-[17px] leading-snug text-[#0c2139] m-0 group-hover:text-[#008fd5] transition" style={{ fontWeight: 500 }}>{post.title}</h3>
        <p className="flex items-center gap-2 text-[12px] mt-3.5 mb-0">
          <img src={post.avatar} alt="" className="w-7 h-7 rounded-full object-cover bg-[#eff2f6]" /> {post.author}
          <span className="ml-auto text-[#008fd5] font-medium">{post.kind === "article" ? "Leer" : "Ver video"}</span>
        </p>
      </div>
    </article>
  );
}
const SparkleIcon = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>);

function BlogSection({ posts, openPost }: { posts: Post[]; openPost: (p: Post) => void }) {
  return (
    <section className="pb-[95px]">
      <div className="max-w-[1140px] mx-auto px-5">
        <div className="text-center mb-12 reveal">
          <Eyebrow center>Nuestro Blog</Eyebrow>
          <h2 className="text-[#0c2139] mt-3 mb-0" style={{ fontSize: 36, fontWeight: 400 }}>Novedades</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7 stagger-grid">
          {posts.map(p => <BlogCard key={p.title} post={p} openPost={openPost} />)}
        </div>
      </div>
    </section>
  );
}

function PointsOfSale() {
  const logos = [
    { src: "/dnlab/logo-boticasysalud.png", alt: "Boticas y Salud" },
    { src: "/dnlab/logo-universal.png", alt: "Farmacia Universal" },
    { src: "/dnlab/logo-boticasperu.png", alt: "Boticas Perú" },
    { src: "/dnlab/logo-alinen.png", alt: "ALINEN" },
    { src: "/dnlab/logo-24horas.png", alt: "Cadena de Boticas 24 Horas" },
  ];
  return (
    <section className="bg-[#eff2f6] py-[85px]">
      <div className="max-w-[1140px] mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-6 items-end mb-11 reveal">
          <div>
            <Eyebrow>Nuestros productos</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-0" style={{ fontSize: 36, fontWeight: 400 }}>Puntos de Venta</h2>
          </div>
          <p className="text-[14px] leading-[1.9] max-w-[400px] md:justify-self-end m-0">Puede encontrar nuestros productos en los locales de nuestros distribuidores asociados:</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {logos.map(l => (
            <div key={l.alt} className="bg-white h-[115px] rounded-sm shadow-sm grid place-items-center px-6 hover:shadow-[0_16px_34px_rgba(12,33,57,0.12)] hover:-translate-y-1 transition reveal">
              <img src={l.src} alt={l.alt} className="max-h-[64px] w-auto max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="relative py-[92px] overflow-hidden bg-[#0c2139]">
      <img src="/dnlab/backgrounds/page-header-bg-1-1.jpg" alt="" data-parallax="0.075" className="parallax-media absolute inset-0 w-full h-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-[linear-gradient(93deg,rgba(7,63,59,0.90),rgba(0,140,135,0.62))]" />
      <div className="relative max-w-[1140px] mx-auto px-5 text-center">
        <p className="text-white/70 text-[14px] m-0 mb-3">Inicio <ChevronRight size={13} className="inline -mt-0.5" /> {title}</p>
        <h1 className="text-white m-0" style={{ fontSize: "clamp(34px,5vw,48px)", fontWeight: 400 }}>{title}</h1>
        {sub && <p className="text-white/80 text-[16px] mt-3 mb-0">{sub}</p>}
      </div>
    </section>
  );
}

/* ───────────────────────── ACERCA DE (about.html) ───────────────────────── */
function AboutView({ go, setVideoOpen, testiPage, setTestiPage, visibleTestis }: { go: (v: View) => void; setVideoOpen: (b: boolean) => void; testiPage: number; setTestiPage: (n: number) => void; visibleTestis: typeof TESTIMONIALS }) {
  const pilares = [
    { eyebrow: "Nuestra", title: "Visión", icon: <Eye size={30} />, text: "Ser reconocidos como una empresa de excelencia en el sector salud que aporta soluciones y tecnología adecuadas a sus clientes y usuarios." },
    { eyebrow: "Nuestra", title: "Misión", icon: <Target size={30} />, text: "Brindar productos de salud confiables y seguros para mejorar la calidad de vida de los pacientes." },
    { eyebrow: "Nuestros", title: "Principios", icon: <Award size={30} />, text: "Los valores que sustentan la misión de DNLab y avalan sus principios son: Liderazgo, calidad, confiabilidad, respeto, compromiso, integridad e innovación." },
  ];
  const objetivos = [
    ["Liderazgo:", "Construido y sostenido en el tiempo."],
    ["Calidad:", "Lograda mediante tecnología y estrictos controles."],
    ["Confiabilidad:", "Brindando productos con la más alta calidad e innovación."],
    ["Compromiso:", "Con la calidad de nuestros productos."],
    ["Integridad:", "Fomentando la ética en nuestras acciones."],
    ["Innovación:", "Buscando siempre nuevos y mejores productos que contribuyan a la salud de las personas."],
  ];
  return (
    <main>
      <PageHeader title="Acerca de" sub="Conozca sobre nosotros" />
      <section className="py-[95px] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-5 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative reveal">
            <span className="absolute -left-4 md:-left-7 top-6 w-[13px] h-[190px] bg-[#008fd5] rounded-full z-10" />
            <img src="/dnlab/resources/about-3-1.jpg" alt="DNLab" data-parallax="0.045" className="parallax-media w-[86%] h-[420px] object-cover rounded-sm shadow-[0_24px_50px_rgba(12,33,57,0.14)]" />
            <img src="/dnlab/resources/about-3-2.jpg" alt="Equipo DNLab" data-parallax="0.075" className="parallax-media absolute -bottom-10 right-0 w-[52%] h-[230px] object-cover rounded-sm border-[6px] border-white shadow-[0_20px_44px_rgba(12,33,57,0.20)]" />
          </div>
          <div className="reveal pt-6 lg:pt-0">
            <Eyebrow>Daily Nutrition Lab</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-5 leading-[1.35]" style={{ fontSize: 36, fontWeight: 400 }}>Algunas palabras sobre la empresa</h2>
            <p className="text-[15px] leading-[1.9]">Muchas personas y empresas buscan formas de mejorar la calidad de vida alrededor del mundo. En DNLab tenemos el compromiso de brindar productos con la mas alta calidad e innovación que contribuyan de forma directa a la salud y al bienestar de los pacientes.</p>
            <div className="flex flex-wrap items-center gap-7 mt-9">
              <ThmBtn onClick={() => go("products")}>Conoce nuestros productos</ThmBtn>
              <a href="tel:+51977376316" className="flex items-center gap-3 group">
                <span className="w-12 h-12 rounded-full bg-[#eff2f6] grid place-items-center text-[#008fd5] group-hover:bg-[#008fd5] group-hover:text-white transition"><Headphones size={20} /></span>
                <span className="leading-tight"><span className="block text-[9px] tracking-[0.14em] text-[#8e96a0] font-semibold">LLÁMANOS</span><span className="block text-[15px] font-bold text-[#0c2139]">977 376 316</span></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[95px]">
        <div className="max-w-[1140px] mx-auto px-5 grid md:grid-cols-3 gap-6">
          {pilares.map(p => (
            <article key={p.title} className="reveal bg-[#eff2f6] rounded-sm p-8 pt-9 hover:bg-[#004aa1] group transition-colors duration-300">
              <span className="w-[68px] h-[68px] rounded-full bg-white text-[#008fd5] grid place-items-center shadow-sm group-hover:bg-[#008fd5] group-hover:text-white transition mb-5">{p.icon}</span>
              <p className="text-[13px] text-[#008fd5] font-medium m-0">{p.eyebrow}</p>
              <h2 className="text-[#0c2139] group-hover:text-white transition mt-1 mb-3" style={{ fontSize: 28, fontWeight: 400 }}>{p.title}</h2>
              <p className="text-[14px] leading-[1.9] m-0 group-hover:text-white/85 transition">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#eff2f6] py-[90px]">
        <div className="max-w-[1140px] mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
          <img src="/dnlab/resources/about-2-2.jpg" alt="Objetivos DNLab" data-parallax="0.04" className="parallax-media w-full h-[400px] object-cover rounded-sm shadow-[0_24px_50px_rgba(12,33,57,0.14)] reveal" />
          <div className="reveal">
            <Eyebrow>Daily Nutrition Lab</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-7" style={{ fontSize: 34, fontWeight: 400 }}>Objetivos de la Empresa</h2>
            <ul className="list-none p-0 m-0 divide-y divide-[#dde4ec]">
              {objetivos.map(([k, v]) => (
                <li key={k} className="flex gap-3 py-3.5 text-[14.5px] leading-relaxed">
                  <CheckCircle2 size={19} className="text-[#008fd5] shrink-0 mt-0.5" />
                  <span><b className="text-[#0c2139]" style={{ fontWeight: 500 }}>{k}</b> {v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Testimonials page={testiPage} setPage={setTestiPage} items={visibleTestis} />

      {/* Video CTA */}
      <section className="relative py-[110px] overflow-hidden">
        <img src="/dnlab/backgrounds/video-bg-1-1.jpg" alt="" data-parallax="0.06" className="parallax-media absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0B4F4A]/72" />
        <div className="relative text-center px-5 reveal">
          <button onClick={() => setVideoOpen(true)} aria-label="Reproducir video InmunoCare HP" className="mx-auto w-[86px] h-[86px] rounded-full bg-[#008fd5] hover:bg-white hover:text-[#008fd5] text-white grid place-items-center shadow-2xl border-0 cursor-pointer transition animate-floaty"><Play size={32} className="ml-1 fill-current" /></button>
          <h3 className="text-white mt-8 mb-0" style={{ fontSize: "clamp(26px,4vw,38px)", fontWeight: 400 }}>Conoce nuestro producto<br />InmunoCare HP</h3>
        </div>
      </section>
    </main>
  );
}

/* ─────────────────── LANDING INMUNOCAREHP (inmunocarehp.com) ─────────────────── */
function InmunoProductNav() {
  const links = [
    ["Inicio", "inmuno-inicio"], ["Características", "inmuno-caracteristicas"], ["Beneficios", "inmuno-beneficios"],
    ["Comprar", "inmuno-tienda"], ["Testimonios", "inmuno-testimonios"], ["Puntos de Venta", "inmuno-puntos"], ["Contacto", "inmuno-contacto"],
  ];
  return (
    <nav className="inmuno-product-nav" aria-label="Navegación InmunoCareHP">
      <div className="max-w-[1140px] mx-auto px-5 flex items-center gap-2 overflow-x-auto">
        <span className="inmuno-nav-brand">Inmuno<span>CareHP</span></span>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} className="inmuno-nav-link">{label}</a>)}
      </div>
    </nav>
  );
}

function InmunoContact({ toast }: { toast: (message: string) => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) { toast("Completa tu nombre, correo y mensaje."); return; }
    setSending(true);
    try {
      const response = await fetch("/api/dnlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, subject: form.subject || "Consulta InmunoCareHP" }) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("No se pudo guardar la consulta");
      setSent(true);
      toast("Consulta enviada al equipo de InmunoCareHP");
    } catch {
      toast("No se pudo enviar. También puedes escribir a ventas@inmunocarehp.com");
    } finally { setSending(false); }
  };
  return (
    <section id="inmuno-contacto" className="inmuno-contact-section py-[88px]">
      <div className="max-w-[1140px] mx-auto px-5 grid lg:grid-cols-[.85fr_1.15fr] gap-10 items-start">
        <div className="reveal">
          <Eyebrow>Atención InmunoCareHP</Eyebrow>
          <h2 className="inmuno-section-heading mt-3">¿Tienes alguna pregunta?</h2>
          <p className="inmuno-section-intro">Envíanos un mensaje. El equipo de InmunoCareHP puede orientarte sobre presentaciones y disponibilidad.</p>
          <div className="inmuno-contact-list">
            <a href="tel:+51981392592" className="inmuno-contact-item"><span><Phone size={19} /></span><div><b>Teléfono</b><small>981 392 592</small></div><ChevronRight size={17} /></a>
            <a href="mailto:ventas@inmunocarehp.com" className="inmuno-contact-item"><span><Mail size={19} /></span><div><b>Email</b><small>ventas@inmunocarehp.com</small></div><ChevronRight size={17} /></a>
            <a href="https://wa.me/51981392592?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20InmunoCareHP" target="_blank" rel="noreferrer" className="inmuno-contact-item"><span><MessageCircle size={19} /></span><div><b>WhatsApp</b><small>Chat directo para consultas rápidas</small></div><ChevronRight size={17} /></a>
          </div>
        </div>
        <div className="inmuno-contact-form-card reveal">
          {sent ? (
            <div className="inmuno-contact-success"><span><CheckCircle2 size={28} /></span><h3>¡Gracias por escribirnos!</h3><p>Recibimos tu consulta y te contactaremos a {form.email}.</p><button type="button" onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>Enviar otro mensaje</button></div>
          ) : (
            <form onSubmit={submit}>
              <h3>Envíanos un mensaje</h3>
              <div className="inmuno-form-grid">
                <label>Nombre completo *<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Tu nombre" /></label>
                <label>Correo electrónico *<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="tu@email.com" /></label>
                <label>Teléfono<input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Tu teléfono" /></label>
                <label>Asunto<input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Consulta sobre InmunoCareHP" /></label>
                <label className="inmuno-form-full">Mensaje *<textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="¿En qué podemos ayudarte?" /></label>
              </div>
              <p className="inmuno-privacy-note">Usaremos tus datos únicamente para responder esta consulta.</p>
              <button className="inmuno-submit-button" disabled={sending}><Send size={16} />{sending ? "Enviando…" : "Enviar mensaje"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function InmunoTestimonials() {
  const testimonials = [
    { initial: "D", name: "Dra. María González", role: "Nutricionista Clínica", quote: "InmunoCareHP ha sido fundamental para mis pacientes con altas demandas nutricionales. La combinación de proteína de alto valor biológico y calostro bovino proporciona excelentes resultados en la recuperación." },
    { initial: "D", name: "Dr. Carlos Mendoza", role: "Médico Internista", quote: "Recomiendo InmunoCareHP a mis pacientes post-operatorios. El contenido de inmunoglobulinas y la fibra prebiótica contribuyen significativamente a una mejor recuperación y fortalecimiento del sistema inmune." },
    { initial: "L", name: "Lic. Ana Torres", role: "Enfermera Especializada", quote: "Como profesional de la salud, valoro la calidad nutricional de InmunoCareHP. Es fácil de administrar tanto por vía oral como por sonda, y mis pacientes han mostrado mejoras notables en su estado nutricional." },
    { initial: "P", name: "Pedro Ramírez", role: "Paciente recuperado", quote: "Después de mi cirugía, mi doctor me recomendó InmunoCareHP. El sabor es agradable y sentí que mi recuperación fue más rápida. Ahora lo sigo usando como complemento nutricional." },
  ];
  return (
    <section id="inmuno-testimonios" className="inmuno-testimonials-section py-[90px]">
      <div className="inmuno-testimonials-glow" data-parallax="0.035" aria-hidden="true" />
      <div className="max-w-[1140px] mx-auto px-5 relative">
        <div className="text-center mb-11 reveal"><Eyebrow center>TESTIMONIOS</Eyebrow><h2 className="inmuno-section-heading mt-3">Lo que dicen nuestros usuarios</h2><p className="inmuno-section-intro mx-auto">Testimonios de profesionales de la salud y pacientes.</p></div>
        <div className="inmuno-testimonial-grid">
          {testimonials.map((item, index) => (
            <article key={item.name} className="inmuno-testimonial-card reveal" data-parallax={index % 2 === 0 ? "0.018" : "-0.018"}>
              <span className="inmuno-testimonial-mark" aria-hidden="true">“</span>
              <p>{item.quote}</p>
              <div className="inmuno-testimonial-person"><span className="inmuno-testimonial-avatar">{item.initial}</span><span><b>{item.name}</b><small>{item.role}</small></span><CheckCircle2 size={18} className="inmuno-testimonial-check" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductsView({ onQuote, toast }: { onQuote: (presentation: "440g" | "850g") => void; toast: (message: string) => void }) {
  const features = [
    { icon: <Signal size={23} />, title: "20g de proteína", text: "Alto valor biológico por toma para mantener y desarrollar masa muscular." },
    { icon: <CheckCircle2 size={23} />, title: "Sin azúcar añadida", text: "Endulzada con Stevia y Sucralosa, ideal para el control de peso." },
    { icon: <ShieldCheck size={23} />, title: "Única con inmunoglobulina", text: "Calostro bovino que contribuye al fortalecimiento del sistema inmunológico." },
    { icon: <Award size={23} />, title: "Vitaminas y minerales", text: "Complejo vitamínico y mineral para complementar la nutrición." },
  ];
  const benefits = [
    { icon: <ShieldCheck size={25} />, title: "REFUERZA", text: "Con inmunoglobulina calostro de bovino. Refuerza el sistema inmunológico." },
    { icon: <HeartPulse size={25} />, title: "PROTEGE", text: "Fórmula hiperproteica. Protección contra invasión de bacterias, virus y otros." },
    { icon: <Gauge size={25} />, title: "MEJORA", text: "Optimiza la tolerancia gastrointestinal. Protección contra problemas digestivos." },
    { icon: <Zap size={25} />, title: "ACELERA", text: "InmunoCareHP mejora la masa muscular y acelera la recuperación de lesiones." },
  ];
  const presentations: { size: "440g" | "850g"; image: string; label: string }[] = [
    { size: "440g", image: "https://inmunocarehp.com/assets/images/producto-440g.png", label: "Presentación 440 g" },
    { size: "850g", image: "https://inmunocarehp.com/assets/images/producto-850g.png", label: "Presentación 850 g" },
  ];
  return (
    <main className="inmuno-landing">
      <InmunoProductNav />
      <section id="inmuno-inicio" className="inmuno-hero relative overflow-hidden">
        <div className="inmuno-hero-orb inmuno-hero-orb--one" data-parallax="0.035" aria-hidden="true" />
        <div className="inmuno-hero-orb inmuno-hero-orb--two" data-parallax="-0.025" aria-hidden="true" />
        <div className="max-w-[1140px] mx-auto px-5 py-[70px] md:py-[95px] grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center relative">
          <div className="inmuno-hero-copy reveal">
            <span className="inmuno-eyebrow"><i /> NUTRICIÓN INTELIGENTE PARA CADA ETAPA</span>
            <p className="inmuno-hero-kicker">FÓRMULA HIPERPROTEICA</p>
            <h1>InmunoCare<span>HP</span></h1>
            <h2>Con calostro bovino y fibra prebiótica</h2>
            <p className="inmuno-hero-description">Una fórmula completa para cubrir altas demandas nutricionales e inmunológicas. Puede utilizarse como complemento nutricional por vía oral o sonda de alimentación.</p>
            <div className="inmuno-hero-actions"><a href="#inmuno-tienda" className="inmuno-main-button">Ver presentaciones <ChevronDown size={16} /></a><a href="https://wa.me/51981392592?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20InmunoCareHP" target="_blank" rel="noreferrer" className="inmuno-whatsapp-link"><MessageCircle size={18} /> Consultar por WhatsApp</a></div>
            <div className="inmuno-hero-facts"><span><b>20 g</b><small>proteína por toma</small></span><span><b>Sin</b><small>azúcar añadida</small></span><span><b>2</b><small>presentaciones</small></span></div>
          </div>
          <div className="inmuno-hero-art reveal">
            <div className="inmuno-hero-halo" data-parallax="0.025" aria-hidden="true" />
            <img src="https://inmunocarehp.com/assets/images/producto-850g.png" alt="Envase InmunoCareHP de 850 g" data-parallax="0.065" className="parallax-media inmuno-main-pack" />
            <span className="inmuno-floating-badge inmuno-floating-badge--top"><ShieldCheck size={17} /> Calostro bovino</span>
            <span className="inmuno-floating-badge inmuno-floating-badge--bottom"><CheckCircle2 size={17} /> Fibra prebiótica</span>
          </div>
        </div>
      </section>

      <section id="inmuno-caracteristicas" className="inmuno-feature-section py-[82px]">
        <div className="max-w-[1140px] mx-auto px-5">
          <div className="inmuno-section-heading-wrap reveal"><Eyebrow>CARACTERÍSTICAS DEL PRODUCTO</Eyebrow><h2 className="inmuno-section-heading mt-3">Nutrición completa en cada toma</h2><p className="inmuno-section-intro">Una fórmula completa diseñada para cubrir altas demandas nutricionales e inmunológicas.</p></div>
          <div className="inmuno-feature-grid">
            {features.map((feature, index) => <article key={feature.title} className="inmuno-feature-card reveal"><span className="inmuno-feature-icon">{feature.icon}</span><span className="inmuno-feature-index">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="inmuno-beneficios" className="inmuno-benefits-section py-[82px]">
        <div className="max-w-[1140px] mx-auto px-5">
          <div className="inmuno-section-heading-wrap reveal"><Eyebrow>POR QUÉ ELEGIR INMUNOCAREHP</Eyebrow><h2 className="inmuno-section-heading mt-3">Una fórmula que te acompaña</h2><p className="inmuno-section-intro">Una fórmula completa que ayuda a tu cuerpo cuando más lo necesita.</p></div>
          <div className="inmuno-benefit-grid">
            {benefits.map((benefit, index) => <article key={benefit.title} className="inmuno-benefit-card reveal"><span className="inmuno-benefit-number">0{index + 1}</span><span className="inmuno-benefit-icon">{benefit.icon}</span><h3>{benefit.title}</h3><p>{benefit.text}</p><span className="inmuno-benefit-line" /></article>)}
          </div>
        </div>
      </section>

      <section id="inmuno-tienda" className="inmuno-store-section py-[88px]">
        <div className="max-w-[1140px] mx-auto px-5">
          <div className="inmuno-store-heading reveal"><div><Eyebrow>ELIGE TU PRESENTACIÓN</Eyebrow><h2 className="inmuno-section-heading mt-3">Nuestros productos</h2><p className="inmuno-section-intro">Consulta disponibilidad y recibe orientación para elegir la presentación adecuada.</p></div><span className="inmuno-store-note"><Package size={17} /> Precio y stock por confirmar</span></div>
          <div className="inmuno-product-grid">
            {presentations.map((product, index) => (
              <article className="inmuno-product-card reveal" key={product.size}>
                <div className={`inmuno-product-image ${index === 0 ? "inmuno-product-image--small" : "inmuno-product-image--large"}`}>
                  <span className="inmuno-product-badge">{product.label}</span>
                  <img src={product.image} alt={`InmunoCareHP ${product.size}`} data-parallax={index === 0 ? "0.045" : "-0.045"} className="inmuno-product-media" loading="lazy" />
                  <span className="inmuno-product-glow" aria-hidden="true" />
                </div>
                <div className="inmuno-product-card-body"><span className="inmuno-product-category">FÓRMULA NUTRICIONAL HIPERPROTEICA</span><h3>InmunoCareHP {product.size}</h3><p>Fórmula completa con calostro bovino y fibra prebiótica para cubrir altas demandas nutricionales e inmunológicas.</p><div className="inmuno-product-card-footer"><span><CheckCircle2 size={15} /> Consultar disponibilidad</span><button type="button" onClick={() => onQuote(product.size)} aria-label={`Añadir InmunoCareHP ${product.size} al carrito`}><ShoppingBag size={16} /> Añadir al carrito</button></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InmunoTestimonials />

      <section id="inmuno-puntos" className="inmuno-points-intro"><div className="max-w-[1140px] mx-auto px-5 reveal"><Eyebrow>ENCUENTRA INMUNOCAREHP</Eyebrow><h2 className="inmuno-section-heading mt-3">También disponible en farmacias</h2><p className="inmuno-section-intro">Encuentra InmunoCareHP en los puntos de venta y distribuidores asociados.</p></div></section>
      <PointsOfSale />
      <InmunoContact toast={toast} />
    </main>
  );
}

/* ───────────────────────── NOVEDADES (news.html) ───────────────────────── */
function NewsView({ openPost }: { openPost: (p: Post) => void }) {
  return (
    <main>
      <PageHeader title="Novedades" />
      <section className="py-[90px]">
        <div className="max-w-[1140px] mx-auto px-5">
          <div className="text-center mb-12 reveal">
            <Eyebrow center>Nuestro Blog</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-0" style={{ fontSize: 36, fontWeight: 400 }}>Novedades</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {POSTS.map(p => <BlogCard key={p.title} post={p} openPost={openPost} />)}
          </div>
        </div>
      </section>
    </main>
  );
}

/* ───────────────────────── CONTACTO (contact.html) ───────────────────────── */
function ContactView({ toast }: { toast: (m: string) => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const blocks = [
    { icon: <Phone size={22} />, title: "Central Telefónica", value: "977 376 316", href: "tel:+51977376316" },
    { icon: <Mail size={22} />, title: "E-mail", value: "contacto@dnlab.com.pe", href: "mailto:contacto@dnlab.com.pe" },
    { icon: <MapPin size={22} />, title: "Nuestra oficina", value: "Avenida Javier Prado Este 488 San Isidro, Lima, Perú", href: undefined as string | undefined },
  ];
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || form.message.trim().length < 8) { toast("Completá Su Nombre, un email válido y el Mensaje."); return; }
    setSending(true);
    try { await fetch("/api/dnlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, subject: form.subject || "Consulta general" }) }); } catch { /* demo */ }
    setSending(false); setSent(true);
    toast("Mensaje enviado correctamente");
  };
  const inputCls = "w-full h-[52px] px-4 rounded-sm border border-[#d7e0ea] text-[15px] text-[#0c2139] outline-none focus:border-[#008fd5] focus:ring-2 focus:ring-[#008fd5]/20 bg-white placeholder:text-[#a9b4c2]";
  return (
    <main>
      <PageHeader title="Contacto" />
      <section className="py-[90px]">
        <div className="max-w-[1140px] mx-auto px-5">
          <div className="text-center mb-12 reveal">
            <Eyebrow center>Contáctenos</Eyebrow>
            <h2 className="text-[#0c2139] mt-3 mb-3" style={{ fontSize: 36, fontWeight: 400 }}>Envíenos un mensaje</h2>
            <p className="text-[15px] m-0">Estaremos gustosos de recibir sus comentarios y consultas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {blocks.map(b => (
              <div key={b.title} className="reveal bg-[#eff2f6] rounded-sm p-7 text-center hover:bg-[#004aa1] group transition-colors duration-300">
                <span className="mx-auto w-[68px] h-[68px] rounded-full bg-white text-[#008fd5] grid place-items-center shadow-sm group-hover:bg-[#008fd5] group-hover:text-white transition mb-4">{b.icon}</span>
                <h4 className="text-[#0c2139] group-hover:text-white transition m-0 mb-1.5" style={{ fontSize: 17, fontWeight: 500 }}>{b.title}</h4>
                {b.href ? <a href={b.href} className="text-[14px] group-hover:text-white/90 transition no-underline break-all">{b.value}</a> : <p className="text-[14px] m-0 group-hover:text-white/90 transition">{b.value}</p>}
              </div>
            ))}
          </div>
          {sent ? (
            <div className="max-w-[640px] mx-auto bg-[#f0f9f3] border border-[#bfe3cc] rounded-lg text-center p-10 animate-fadeUp">
              <span className="mx-auto w-16 h-16 rounded-full bg-[#02ac66] text-white grid place-items-center mb-4"><Check size={30} strokeWidth={3} /></span>
              <h3 className="text-[#0c2139] m-0" style={{ fontSize: 22, fontWeight: 500 }}>¡Mensaje enviado!</h3>
              <p className="text-[14.5px] mt-2 mb-0">Gracias, {form.name.split(" ")[0]}. Estaremos gustosos de responderle a {form.email}.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }} className="mt-6 h-[44px] px-6 rounded bg-[#008fd5] text-white text-[14px] font-medium border-0 cursor-pointer hover:bg-[#004aa1] transition">Enviar otro mensaje</button>
            </div>
          ) : (
            <form onSubmit={submit} className="max-w-[820px] mx-auto reveal">
              <div className="grid sm:grid-cols-2 gap-5">
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Su Nombre" className={inputCls} />
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Su Email" className={inputCls} />
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Teléfono" className={inputCls} />
                <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Asunto" className={inputCls} />
              </div>
              <textarea rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Mensaje" className={`${inputCls} h-auto py-3.5 mt-5 resize-none`} />
              <div className="text-center mt-8">
                <button disabled={sending} className="inline-flex items-center gap-2 bg-[#008fd5] hover:bg-[#004aa1] disabled:opacity-60 text-white text-[15px] font-medium rounded px-10 py-[15px] border-0 cursor-pointer transition"><Send size={16} /> {sending ? "Enviando…" : "Enviar Mensaje"}</button>
              </div>
            </form>
          )}
        </div>
      </section>
      <div className="google-map__home-two">
        <iframe title="Mapa — Oficina DNLab, San Isidro, Lima" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1950.6156224827098!2d-77.02482277195102!3d-12.096315536997963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c86563d4c809%3A0xda5e38afd3134606!2sCalle%20German%20Schreiber%20Gulsmanco%20276%2C%20San%20Isidro%2015047!5e0!3m2!1ses-419!2spe!4v1605647733625!5m2!1ses-419!2spe" className="w-full h-[420px] border-0 grayscale-[15%]" loading="lazy" allowFullScreen />
      </div>
    </main>
  );
}

/* ───────────────────────── ARTÍCULO (nutricion-clinica-covid19.html) ───────────────────────── */
function ArticleView({ go, openPost, full, setFull }: { go: (v: View) => void; openPost: (p: Post) => void; full: boolean; setFull: (b: boolean) => void }) {
  const shown = full ? covidParagraphs : covidParagraphs.slice(0, 3);
  const recents = POSTS.filter(p => p.kind !== "article").slice(0, 3);
  return (
    <main>
      <PageHeader title="Nutrición Clínica en tiempos de COVID-19" sub="05 Abr · Artículo Científico · 2 Comments" />
      <section className="py-[85px]">
        <div className="max-w-[1140px] mx-auto px-5 grid lg:grid-cols-[1fr_340px] gap-12 items-start">
          <article className="reveal">
            <img src="/dnlab/blog/blog-d-1-1.jpg" alt="Nutrición Clínica en tiempos de COVID-19" data-parallax="0.04" className="parallax-media w-full h-[360px] object-cover rounded-sm shadow-[0_20px_44px_rgba(12,33,57,0.12)] mb-8" />
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] m-0 mb-6">
              <span className="inline-flex items-center gap-2"><img src="/dnlab/blog/blog-author-1-2.png" alt="" className="w-8 h-8 rounded-full object-cover bg-[#eff2f6]" /> <b className="text-[#0c2139]" style={{ fontWeight: 500 }}>María Ballesteros, Irene Bretón</b></span>
              <span className="inline-flex items-center gap-1.5 text-[#008fd5] font-medium"><SparkleIcon /> Artículo Científico</span>
              <span className="inline-flex items-center gap-1.5"><MessageCircle size={14} /> 2 Comments</span>
            </p>
            <h2 className="text-[#0c2139] mb-6" style={{ fontSize: 32, fontWeight: 400, lineHeight: 1.35 }}>Nutrición Clínica en tiempos de COVID-19</h2>
            {shown.map((p, i) => (
              <p key={i} className="text-[15.5px] leading-[1.95] mb-0 mt-5 first:mt-0">{p}</p>
            ))}
            {!full && (
              <button onClick={() => setFull(true)} className="mt-8 inline-flex items-center gap-2 bg-[#008fd5] hover:bg-[#004aa1] text-white text-[14px] font-medium rounded px-7 py-[13px] border-0 cursor-pointer transition">Seguir leyendo <ChevronDown size={16} /></button>
            )}
            <h3 className="text-[#0c2139] mt-12 mb-5" style={{ fontSize: 24, fontWeight: 500 }}>Bibliografía</h3>
            <ol className="list-none p-0 m-0 space-y-3">
              {covidBibliography.map((b, i) => (
                <li key={i} className="flex gap-3.5 text-[13px] leading-[1.8] bg-[#f8fafc] border border-[#e6eaef] rounded-sm px-4 py-3">
                  <span className="w-7 h-7 rounded-full bg-[#004aa1] text-white grid place-items-center text-[12px] font-bold shrink-0 mt-0.5">{i + 1}</span><span>{b.replace(/^\d+\.\s*/, "")}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3 mt-10 pt-7 border-t border-[#e6eaef]">
              <button onClick={() => go("news")} className="inline-flex items-center gap-2 h-[46px] px-6 rounded bg-[#004aa1] hover:bg-[#008fd5] text-white text-[14px] font-medium border-0 cursor-pointer transition">← Volver a Novedades</button>
              <button onClick={() => go("contact")} className="inline-flex items-center gap-2 h-[46px] px-6 rounded bg-white border-2 border-[#008fd5] text-[#008fd5] hover:bg-[#008fd5] hover:text-white text-[14px] font-medium cursor-pointer transition">Consultar a un especialista</button>
            </div>
          </article>
          <aside className="space-y-8 lg:sticky lg:top-28 reveal">
            <div className="bg-[#eff2f6] rounded-sm p-6">
              <h4 className="text-[#0c2139] m-0 mb-4" style={{ fontSize: 17, fontWeight: 500 }}>Publicaciones recientes</h4>
              <div className="space-y-4">
                {recents.map(p => (
                  <button key={p.title} onClick={() => openPost(p)} className="flex gap-3.5 items-center text-left w-full bg-transparent border-0 cursor-pointer p-0 group">
                    <img src={p.img} alt="" className="w-[72px] h-[58px] object-cover rounded-sm shrink-0" />
                    <span><span className="block text-[11px] text-[#008fd5] font-medium mb-1">{p.day} {p.month}, 2021</span><span className="block text-[13.5px] leading-snug text-[#0c2139] group-hover:text-[#008fd5] transition" style={{ fontWeight: 500 }}>{p.title}</span></span>
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-[#004aa1] rounded-sm p-6 text-white">
              <h4 className="m-0 mb-2.5" style={{ fontSize: 17, fontWeight: 500 }}>¿Necesita orientación nutricional?</h4>
              <p className="text-white/80 text-[13.5px] leading-relaxed m-0 mb-5">Nuestro equipo multidisciplinario de profesionales de la salud está para ayudarle.</p>
              <a href="tel:+51977376316" className="inline-flex items-center gap-2 bg-white text-[#004aa1] hover:bg-[#0c2139] hover:text-white text-[13.5px] font-semibold rounded px-5 py-3 no-underline transition"><Phone size={15} /> 977 376 316</a>
            </div>
            <div className="bg-white border border-[#e6eaef] rounded-sm p-6">
              <h4 className="text-[#0c2139] m-0 mb-4" style={{ fontSize: 17, fontWeight: 500 }}>Categorías</h4>
              {["Webinar Zoom", "Artículo Científico"].map(c => (
                <button key={c} onClick={() => go("news")} className="w-full flex items-center justify-between py-2.5 border-b border-[#eef2f6] last:border-0 bg-transparent border-x-0 border-t-0 cursor-pointer text-[14px] text-[#425466] hover:text-[#008fd5]">
                  {c}<span className="text-[11px] font-bold bg-[#eff2f6] text-[#008fd5] px-2 py-0.5 rounded-full">{c === "Webinar Zoom" ? "5" : "1"}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

/* ───────────────────────── FOOTER (original) ───────────────────────── */
function Footer({ go, openPost }: { go: (v: View) => void; openPost: (p: Post) => void }) {
  const footerPosts = [
    { img: "/dnlab/resources/footer-post-1-1.png", date: "16 Abr, 2021", title: "Las Fórmulas Hiperproteicas", post: POSTS[0] },
    { img: "/dnlab/resources/footer-post-1-2.png", date: "20 Abr, 2021", title: "Pacientes Oncológicos", post: POSTS[1] },
  ];
  return (
    <footer className="bg-[#0c2139] text-white">
      <div className="max-w-[1140px] mx-auto px-5 pt-[75px] pb-12 grid md:grid-cols-2 lg:grid-cols-[1.25fr_0.65fr_1fr_1.05fr] gap-11">
        <div>
          <button onClick={() => go("home")} className="bg-transparent border-0 cursor-pointer p-0" aria-label="DNLab — Inicio">
            <img src="/dnlab/logo-light.png" alt="DNLab" className="h-[54px] w-auto" />
          </button>
          <p className="text-[13.5px] leading-[1.9] text-[#9db4cc] mt-5 max-w-[290px]">En DNLab tenemos el compromiso de brindar productos con la mas alta calidad e innovación.</p>
          <a href="tel:+51977376316" className="flex items-center gap-3 mt-7 group w-fit">
            <span className="w-11 h-11 rounded-full border border-white/25 grid place-items-center text-[#4bb2ed] group-hover:bg-[#008fd5] group-hover:text-white transition"><Headphones size={18} /></span>
            <span className="leading-tight"><span className="block text-[8.5px] tracking-[0.14em] text-[#7d9bb8] font-semibold">CENTRAL TELEFÓNICA</span><span className="block text-[15px] font-bold">977 376 316</span></span>
          </a>
        </div>
        <div>
          <h3 className="m-0 mb-5" style={{ fontSize: 17, fontWeight: 500 }}>Website</h3>
          <ul className="list-none m-0 p-0 space-y-3">
            {NAV.map(n => <li key={n.label}><button onClick={() => go(n.view)} className="text-[14px] text-[#9db4cc] hover:text-white hover:pl-1.5 transition-all bg-transparent border-0 cursor-pointer p-0">{n.label}</button></li>)}
          </ul>
        </div>
        <div>
          <h3 className="m-0 mb-5" style={{ fontSize: 17, fontWeight: 500 }}>Novedades</h3>
          <div className="space-y-4">
            {footerPosts.map(f => (
              <button key={f.title} onClick={() => openPost(f.post)} className="flex items-center gap-3.5 text-left bg-transparent border-0 cursor-pointer p-0 group w-full">
                <img src={f.img} alt="" className="w-[62px] h-[50px] object-cover rounded-[3px] shrink-0" />
                <span><span className="block text-[11px] text-[#4bb2ed] font-medium mb-0.5">{f.date}</span><span className="block text-[13.5px] text-white/85 leading-snug group-hover:text-white transition">{f.title}</span></span>
              </button>
            ))}
          </div>
        </div>
        <div className="bg-[#09192c] rounded-md p-6 self-start">
          <h3 className="m-0 mb-4" style={{ fontSize: 16, fontWeight: 500 }}>Contacto</h3>
          <ul className="list-none m-0 p-0 space-y-3.5 text-[13px] text-[#9db4cc]">
            <li className="flex gap-2.5"><Mail size={15} className="text-[#008fd5] shrink-0 mt-px" /><a href="mailto:contacto@dnlab.com.pe" className="hover:text-white break-all">contacto@dnlab.com.pe</a></li>
            <li className="flex gap-2.5"><Clock size={15} className="text-[#008fd5] shrink-0 mt-px" /> Lun - Vie 8:00 AM - 6:00 PM</li>
            <li className="flex gap-2.5"><MapPin size={15} className="text-[#008fd5] shrink-0 mt-px" /> Avenida Javier Prado Este 488 piso 9, San Isidro, Lima, Perú</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-[1140px] mx-auto px-5 py-[18px] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-[#7d9bb8] m-0">© Copyright 2021 by Daily Nutrition Lab</p>
          <div className="flex items-center gap-2">
            <a href="https://www.facebook.com/InmunoCareHP" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white text-[#0c2139] grid place-items-center hover:bg-[#008fd5] hover:text-white transition"><Facebook size={14} /></a>
            {SOCIALS.slice(1).map((Icon, i) => <a key={i} href="#top" onClick={e => e.preventDefault()} aria-label="Red social" className="w-8 h-8 rounded-full bg-white text-[#0c2139] grid place-items-center hover:bg-[#008fd5] hover:text-white transition"><Icon size={14} /></a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
