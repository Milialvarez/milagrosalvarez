/**
 * Datos que dependen de la fecha actual (edad, antigüedad en cada trabajo, etc.).
 * Se calculan en cada request y se le entregan siempre al modelo, sin depender de la
 * búsqueda vectorial: así "¿cuántos años tiene?" o "¿hace cuánto trabaja en Bord?"
 * se responden bien aunque pasen los meses.
 */

const TIME_ZONE_OFFSET_HOURS = -3; // America/Argentina/Buenos_Aires (sin horario de verano)

const MONTHS_ES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

interface YearMonthDay {
  year: number;
  month: number; // 1-12
  day: number;
}

export const BIRTH_DATE: YearMonthDay = { year: 2005, month: 4, day: 26 };

interface Job {
  company: string;
  role: string;
  start: YearMonthDay;
  /** null = trabajo actual. */
  end: YearMonthDay | null;
  /** Si es true, el día exacto no se conoce y solo se informa mes y año. */
  monthPrecision?: boolean;
}

export const JOBS: Job[] = [
  {
    company: "Bord LATAM",
    role: "Fullstack Developer",
    start: { year: 2026, month: 6, day: 15 },
    end: null,
  },
  {
    company: "Magno (Software Solutions)",
    role: "Desarrolladora de Software Fullstack",
    start: { year: 2025, month: 2, day: 1 },
    end: { year: 2026, month: 10, day: 31 },
    monthPrecision: true,
  },
];

/** Fecha "de hoy" en Argentina, independiente de la zona horaria del servidor (Vercel corre en UTC). */
export function getArgentinaToday(now: Date): YearMonthDay {
  const shifted = new Date(now.getTime() + TIME_ZONE_OFFSET_HOURS * 60 * 60 * 1000);
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() + 1, day: shifted.getUTCDate() };
}

export function calculateAge(birth: YearMonthDay, today: YearMonthDay): number {
  const hadBirthdayThisYear = today.month > birth.month || (today.month === birth.month && today.day >= birth.day);
  return today.year - birth.year - (hadBirthdayThisYear ? 0 : 1);
}

/** Meses completos transcurridos entre dos fechas. */
export function monthsBetween(from: YearMonthDay, to: YearMonthDay): number {
  const months = (to.year - from.year) * 12 + (to.month - from.month);
  return Math.max(0, to.day < from.day ? months - 1 : months);
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [
    years > 0 ? `${years} ${years === 1 ? "año" : "años"}` : "",
    months > 0 ? `${months} ${months === 1 ? "mes" : "meses"}` : "",
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" y ") : "menos de un mes";
}

function formatDate({ year, month, day }: YearMonthDay): string {
  return `${day} de ${MONTHS_ES[month - 1]} de ${year}`;
}

function formatMonthYear({ year, month }: YearMonthDay): string {
  return `${MONTHS_ES[month - 1]} de ${year}`;
}

export function describeProfileFacts(now: Date = new Date()): string {
  const today = getArgentinaToday(now);
  const age = calculateAge(BIRTH_DATE, today);

  const jobLines = JOBS.map((job) => {
    const end = job.end ?? today;
    const duration = formatDuration(monthsBetween(job.start, end));
    const start = job.monthPrecision ? formatMonthYear(job.start) : formatDate(job.start);
    const period = job.end
      ? `desde ${start} hasta ${formatMonthYear(job.end)} (terminó; duró aproximadamente ${duration})`
      : `desde el ${start} hasta hoy (trabajo actual; lleva aproximadamente ${duration})`;
    return `- ${job.role} en ${job.company}: ${period}.`;
  });

  return [
    `Fecha de hoy: ${formatDate(today)}.`,
    `Fecha de nacimiento de Milagros: ${formatDate({ ...BIRTH_DATE })}. Edad actual: ${age} años (cumple años cada ${BIRTH_DATE.day} de ${MONTHS_ES[BIRTH_DATE.month - 1]}).`,
    "Trabajos:",
    ...jobLines,
    "Experiencia profesional total: aproximadamente 2 años (incluye trabajo freelance previo para Magno).",
  ].join("\n");
}
