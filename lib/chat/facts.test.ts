import { describe, expect, it } from "vitest";
import { BIRTH_DATE, calculateAge, describeProfileFacts, formatDuration, getArgentinaToday, monthsBetween } from "./facts";

describe("calculateAge", () => {
  it("cuenta 21 años antes y después del cumpleaños de 2026 según corresponda", () => {
    expect(calculateAge(BIRTH_DATE, { year: 2026, month: 4, day: 25 })).toBe(20);
    expect(calculateAge(BIRTH_DATE, { year: 2026, month: 4, day: 26 })).toBe(21);
    expect(calculateAge(BIRTH_DATE, { year: 2026, month: 12, day: 1 })).toBe(21);
    expect(calculateAge(BIRTH_DATE, { year: 2027, month: 4, day: 26 })).toBe(22);
  });
});

describe("monthsBetween / formatDuration", () => {
  it("cuenta meses completos", () => {
    expect(monthsBetween({ year: 2026, month: 6, day: 15 }, { year: 2026, month: 12, day: 1 })).toBe(5);
    expect(monthsBetween({ year: 2026, month: 6, day: 15 }, { year: 2026, month: 12, day: 15 })).toBe(6);
  });

  it("formatea años y meses en español", () => {
    expect(formatDuration(0)).toBe("menos de un mes");
    expect(formatDuration(1)).toBe("1 mes");
    expect(formatDuration(20)).toBe("1 año y 8 meses");
    expect(formatDuration(24)).toBe("2 años");
  });
});

describe("getArgentinaToday", () => {
  it("usa la fecha de Argentina aunque en UTC ya sea el día siguiente", () => {
    // 01:30 UTC del 2 de dic = 22:30 del 1 de dic en Argentina
    expect(getArgentinaToday(new Date("2026-12-02T01:30:00Z"))).toEqual({ year: 2026, month: 12, day: 1 });
  });
});

describe("describeProfileFacts", () => {
  it("incluye edad, fecha de hoy y antigüedad en Bord", () => {
    const facts = describeProfileFacts(new Date("2026-12-01T15:00:00Z"));
    expect(facts).toContain("Fecha de hoy: 1 de diciembre de 2026");
    expect(facts).toContain("Edad actual: 21 años");
    expect(facts).toContain("Bord LATAM: desde el 15 de junio de 2026 hasta hoy");
    expect(facts).toContain("5 meses");
  });
});
