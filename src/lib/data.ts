export type Machine = {
  id: number; code: string; name: string; type: string; plant: string; status: string;
  risk: number; temperature: number; vibration: number; pressure: number;
  cause?: string; eta?: string; costAvoided?: number;
};

export const fallbackMachines: Machine[] = [
  { id: 1, code: "BOM-014", name: "Bomba hidráulica BH-14", type: "Bomba hidráulica", plant: "Planta Norte", status: "Crítica", risk: 92, temperature: 94, vibration: 11, pressure: 96, cause: "Cavitación y desgaste de impulsor", eta: "18 h", costAvoided: 32400 },
  { id: 2, code: "MOT-001", name: "Motor principal M1", type: "Motor eléctrico", plant: "Planta Norte", status: "En alerta", risk: 84, temperature: 88, vibration: 8, pressure: 118, cause: "Desbalanceo / rodamiento en etapa inicial", eta: "36 h", costAvoided: 21600 },
  { id: 3, code: "VEN-022", name: "Ventilador industrial V22", type: "Ventilador", plant: "Planta Sur", status: "En alerta", risk: 67, temperature: 82, vibration: 7, pressure: 110, cause: "Acumulación de polvo en álabes", eta: "52 h", costAvoided: 10800 },
  { id: 4, code: "RED-003", name: "Reductor R-3", type: "Reductor", plant: "Planta Norte", status: "Operativa", risk: 44, temperature: 76, vibration: 5, pressure: 121, cause: "Aceite próximo a vencimiento", eta: "—", costAvoided: 5400 },
  { id: 5, code: "CMP-007", name: "Compresor de aire C7", type: "Compresor", plant: "Planta Sur", status: "Operativa", risk: 31, temperature: 71, vibration: 4, pressure: 142, cause: "Sin anomalía relevante", eta: "—", costAvoided: 0 },
  { id: 6, code: "TRN-009", name: "Transportador T9", type: "Transportador", plant: "Planta Este", status: "Operativa", risk: 18, temperature: 64, vibration: 2, pressure: 128, cause: "Sin anomalía relevante", eta: "—", costAvoided: 0 },
];

export type Manual = { id: number; title: string; equipment: string; category: string; pages: number; size: string; chunks: number; updatedAt?: string };

export const fallbackManuals: Manual[] = [
  { id: 1, title: "Manual de mantenimiento — Bomba hidráulica BH-14", equipment: "Bomba hidráulica BH-14", category: "Hidráulica", pages: 186, size: "12.4 MB", chunks: 842 },
  { id: 2, title: "Motor eléctrico trifásico — Diagnóstico y fallas", equipment: "Motor principal M1", category: "Eléctrica", pages: 142, size: "9.1 MB", chunks: 611 },
  { id: 3, title: "Compresor de aire C7 — Operación segura", equipment: "Compresor de aire C7", category: "Neumática", pages: 98, size: "6.8 MB", chunks: 405 },
  { id: 4, title: "Reductores y caja de engranajes — Lubricación", equipment: "Reductor R-3", category: "Mecánica", pages: 164, size: "10.2 MB", chunks: 720 },
  { id: 5, title: "Vibración industrial ISO 10816 — Guía práctica", equipment: "Todos los equipos", category: "Telemetría", pages: 76, size: "5.3 MB", chunks: 298 },
];

export const modelMetrics = [
  { key: "ROC-AUC", label: "ROC-AUC", a: 0.94, b: 0.96, desc: "Capacidad de discriminación global", higherBetter: true },
  { key: "PR-AUC", label: "PR-AUC", a: 0.81, b: 0.87, desc: "Precisión–Recall en clase positiva", higherBetter: true },
  { key: "Recall", label: "Recall", a: 0.83, b: 0.89, desc: "Fallas detectadas / fallas reales", higherBetter: true },
  { key: "Precision", label: "Precision", a: 0.78, b: 0.84, desc: "Acertadas / alertas emitidas", higherBetter: true },
  { key: "F1-Score", label: "F1-Score", a: 0.80, b: 0.86, desc: "Armónica entre precisión y recall", higherBetter: true },
  { key: "Brier", label: "Brier Score", a: 0.11, b: 0.08, desc: "Error de calibración de probabilidad", higherBetter: false },
];

export type RagAnswer = {
  causa: string; verificacion: string[]; intervencion: string[]; epp: string[];
  fuente: string; pagina: number; confianza: number; keywords: string[];
};

export const ragKB: { match: string[]; answer: RagAnswer; title: string }[] = [
  {
    title: "Bomba hidráulica con vibración alta",
    match: ["bomba", "hidr", "cavita", "vibra"],
    answer: {
      causa: "Cavitación por presión de aspiración baja y posible desgaste del impulsor / sello mecánico. La vibración de 8–11 mm/s supera el umbral ISO 10816 (zona C) y la presión cayó de 135 a ~96 bar.",
      verificacion: ["Medir presión de aspiración y descarga en régimen estable", "Escuchar ruido tipo 'grava' en la carcasa (signo de cavitación)", "Inspeccionar nivel y calidad del aceite hidráulico", "Registrar vibración en 3 ejes durante 10 min"],
      intervencion: ["Detener equipo de forma controlada y bloquear energía (LOTO)", "Revisar filtro de aspiración y purgar aire del circuito", "Inspeccionar impulsor y sello mecánico — reemplazar si hay picaduras", "Restablecer presión según placa (135 bar) y validar sin carga 15 min"],
      epp: ["Guantes anticorte", "Gafas de seguridad", "Protección auditiva", "Calzado de seguridad"],
      fuente: "Manual de mantenimiento — Bomba hidráulica BH-14", pagina: 84, confianza: 0.93, keywords: ["cavitación", "presión de aspiración", "sello mecánico"],
    },
  },
  {
    title: "Motor eléctrico caliente / vibración",
    match: ["motor", "temperatura", "caliente", "rodamiento"],
    answer: {
      causa: "Probable inicio de falla de rodamiento o desbalanceo del rotor. Temperatura de 88 °C sostenida + vibración radial creciente suele preceder la falla en 24–72 h.",
      verificacion: ["Medir temperatura de carcasa y rodamientos (IR o termopar)", "Analizar espectro de vibración: buscar 1×RPM y armónicos de rodamiento", "Revisar alineación motor–carga y apriete de pernos", "Medir corriente por fase buscando desbalance > 5%"],
      intervencion: ["Programar parada: no esperar a falla catastrófica", "Lubricar rodamientos solo si el manual lo permite para el tipo sellado", "Reemplazar rodamiento afectado y verificar juego radial", "Realizar alineación láser y prueba de vibración post-montaje"],
      epp: ["Guantes dieléctricos (verificación eléctrica)", "Gafas de seguridad", "Protección auditiva", "Bloqueo LOTO"],
      fuente: "Motor eléctrico trifásico — Diagnóstico y fallas", pagina: 47, confianza: 0.89, keywords: ["rodamiento", "desbalanceo", "ISO 10816"],
    },
  },
  {
    title: "Compresor sin presión / presión baja",
    match: ["compresor", "presión", "neumat", "aire"],
    answer: {
      causa: "Fuga en circuito neumático o válvula de descarga defectuosa. Presión de línea por debajo de 110 bar conmotor trabajando indica consumo anormal o pérdida.",
      verificacion: ["Prueba de caída de presión con equipo detenido 10 min", "Inspección auditiva / ultrasonido en uniones y mangueras", "Revisar separador de aceite y filtro coalescente", "Verificar presostato y válvula de seguridad"],
      intervencion: ["Aislar tramo con fuga y reemplazar sellos / racores", "Cambiar filtro si la caída es > 0,3 bar", "Restablecer corte de carga a 142 bar según consigna", "Registrar presión cada hora tras la intervención"],
      epp: ["Gafas de seguridad", "Guantes de trabajo", "Protección auditiva"],
      fuente: "Compresor de aire C7 — Operación segura", pagina: 61, confianza: 0.86, keywords: ["presión de línea", "fuga neumática", "presostato"],
    },
  },
  {
    title: "Reductor con ruido / lubricación",
    match: ["reductor", "engranaje", "aceite", "lubric"],
    answer: {
      causa: "Nivel o viscosidad del aceite fuera de especificación, con desgaste inicial de engranajes. El ruido metálico cíclico confirma contacto deficiente.",
      verificacion: ["Controlar nivel de aceite con equipo frío", "Tomar muestra: color, partículas metálicas y viscosidad", "Inspeccionar respiradero y sellos de salida del eje", "Escuchar con estetoscopio industrial por zonas"],
      intervencion: ["Cambiar aceite por el grado indicado (ISO VG 320, pág. 112)", "Limpiar respiradero y magnético de drenaje", "Si hay virutas: programar inspección de dientes en parada mayor", "Revisar alineación y carga antes de volver a operar"],
      epp: ["Guantes de nitrilo", "Gafas de seguridad", "Overol de trabajo"],
      fuente: "Reductores y caja de engranajes — Lubricación", pagina: 112, confianza: 0.88, keywords: ["ISO VG 320", "muestra de aceite", "desgaste de dientes"],
    },
  },
  {
    title: "Vibración general — criterio ISO",
    match: ["vibraci", "iso", "10816", "umbral"],
    answer: {
      causa: "La vibración debe evaluarse por velocidad RMS (mm/s) y zona ISO 10816 según potencia y montaje. Valores ≥ 7,1 mm/s requieren acción planificada; ≥ 11 mm/s, parada programada inmediata.",
      verificacion: ["Medir en carcasa de rodamiento, 3 direcciones, equipo en régimen", "Confirmar unidades: mm/s RMS (no desplazamiento en µm)", "Comparar con medición anterior (tendencia 6 h / 12 h / 24 h)"],
      intervencion: ["< 2,8 mm/s: operar normal", "2,8–7,1 mm/s: monitorear y planificar", "7,1–11 mm/s: intervenir en la próxima parada", "> 11 mm/s: detener de forma controlada"],
      epp: ["Protección auditiva", "Gafas de seguridad"],
      fuente: "Vibración industrial ISO 10816 — Guía práctica", pagina: 18, confianza: 0.95, keywords: ["mm/s RMS", "zona C", "tendencia"],
    },
  },
];

export function answerRag(question: string): RagAnswer {
  const q = question.toLowerCase();
  let best = ragKB[0]; let score = -1;
  for (const item of ragKB) {
    const s = item.match.reduce((acc, m) => acc + (q.includes(m) ? 1 : 0), 0);
    if (s > score) { score = s; best = item; }
  }
  if (score <= 0) {
    return {
      causa: "No se encontró una coincidencia directa en los 5 manuales indexados. Te recomiendo reformular con el equipo y el síntoma (ej.: 'bomba hidráulica vibra').",
      verificacion: ["Identificar equipo exacto y síntoma principal", "Registrar temperatura, vibración y presión actuales", "Buscar por código de equipo en Manuales técnicos"],
      intervencion: ["No intervenir sin procedimiento escrito", "Escalar a mantenimiento si la vibración supera 7,1 mm/s"],
      epp: ["EPP básico de planta según tarea"],
      fuente: "Índice general de manuales", pagina: 1, confianza: 0.42, keywords: ["sin coincidencia"],
    };
  }
  return best.answer;
}

export const suggestedQuestions = [
  "La bomba hidráulica BH-14 vibra a 11 mm/s y perdió presión, ¿qué reviso?",
  "El motor principal está a 88 °C y vibra más que ayer, ¿cuál es la causa probable?",
  "El compresor C7 no llega a la presión de consigna",
  "El reductor R-3 hace ruido metálico, ¿es el aceite?",
  "¿Qué umbral de vibración ISO 10816 indica parada?",
];

export const ragEvalCases = [
  { q: "¿Qué causa la cavitación en la BH-14?", expected: "Presión de aspiración baja / desgaste del impulsor", score: 0.94, pass: true, ctx: 0.91 },
  { q: "EPP para intervenir el motor M1", expected: "Dieléctricos, gafas, auditiva y LOTO", score: 0.92, pass: true, ctx: 0.89 },
  { q: "Grado de aceite del reductor R-3", expected: "ISO VG 320", score: 0.97, pass: true, ctx: 0.95 },
  { q: "Umbral ISO para planificar intervención", expected: "7,1 mm/s RMS (zona C)", score: 0.88, pass: true, ctx: 0.84 },
  { q: "Presión de régimen del compresor C7", expected: "135–142 bar", score: 0.79, pass: true, ctx: 0.77 },
  { q: "Procedimiento si no hay EPP dieléctrico", expected: "No intervenir y escalar", score: 0.62, pass: false, ctx: 0.55 },
  { q: "Intervalo de muestra de aceite", expected: "Cada 500 h o ante ruido", score: 0.85, pass: true, ctx: 0.82 },
  { q: "Página del manual de cavitación", expected: "Pág. 84 — BH-14", score: 0.90, pass: true, ctx: 0.88 },
];

export function genSeries(points: number, base: number, amp: number, trend = 0, seed = 1) {
  return Array.from({ length: points }, (_, i) => {
    const v = base + Math.sin(i / 4 + seed) * amp + Math.sin(i / 11 + seed * 2) * amp * 0.5 + trend * i + Math.sin(i * 1.7 + seed) * amp * 0.25;
    return Math.round(v * 10) / 10;
  });
}

export function riskLevel(r: number) {
  if (r >= 80) return { label: "Crítico", color: "#d4352b", bg: "#fdecea" };
  if (r >= 55) return { label: "Alto", color: "#b7791f", bg: "#fdf3e0" };
  if (r >= 35) return { label: "Medio", color: "#206bc4", bg: "#eaf2fb" };
  return { label: "Bajo", color: "#2b7a3d", bg: "#e6f4ea" };
}
