/**
 * Convocatorias Trinity — fuente única de datos
 * Editar aquí para actualizar fechas sin tocar los componentes.
 */

export type TrinityExamFamily = "ise-gese" | "ise-digital";

export interface TrinityConvocatoria {
  /** ISO date YYYY-MM-DD */
  date: string;
  /** Día de la semana en español */
  day: string;
  type: "ISE / GESE" | "ISE Digital";
  modules?: ("R&W" | "S&L")[];
}

export const trinityConvocatorias: Record<TrinityExamFamily, TrinityConvocatoria[]> = {
  "ise-gese": [
    { date: "2026-04-15", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-05-06", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-06-03", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-06-17", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-07-15", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-08-05", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-09-09", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-10-07", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-11-04", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
    { date: "2026-12-02", day: "Miércoles", type: "ISE / GESE", modules: ["R&W", "S&L"] },
  ],
  "ise-digital": [
    { date: "2026-08-06", day: "Jueves", type: "ISE Digital" },
    { date: "2026-08-13", day: "Jueves", type: "ISE Digital" },
    { date: "2026-09-03", day: "Jueves", type: "ISE Digital" },
    { date: "2026-09-10", day: "Jueves", type: "ISE Digital" },
    { date: "2026-09-17", day: "Jueves", type: "ISE Digital" },
    { date: "2026-09-24", day: "Jueves", type: "ISE Digital" },
  ],
};

export function formatTrinityDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];
  return `${day} ${months[month - 1]} ${year}`;
}
