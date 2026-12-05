export const RD_TIME_ZONE = "America/Santo_Domingo";

const ISO_CIVIL_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

const esDoDateFormatter = new Intl.DateTimeFormat("es-DO", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const rdCivilDatePartsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: RD_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export type CivilDateValidationResult =
  | { status: "empty"; reason: string }
  | { status: "valid"; isoDate: string; formattedEsDo: string }
  | { status: "invalid"; reason: string };

/**
 * Returns the current civil date (YYYY-MM-DD) in Dominican Republic local time
 * (America/Santo_Domingo, UTC-4 without DST).
 */
export function getCurrentRdCivilDate(now: Date = new Date()): string {
  const parts = rdCivilDatePartsFormatter.formatToParts(now);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    throw new Error("No se pudo determinar la fecha civil de República Dominicana.");
  }

  return `${year}-${month}-${day}`;
}

/**
 * Formats an ISO civil date (YYYY-MM-DD) for es-DO display without UTC offset drift.
 * Returns null if the input is empty or not a valid calendar date.
 */
export function formatCivilDateEsDo(isoDate: string): string | null {
  const match = ISO_CIVIL_DATE_REGEX.exec(isoDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const utcDate = new Date(Date.UTC(year, month - 1, day));
  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== month - 1 ||
    utcDate.getUTCDate() !== day
  ) {
    return null;
  }

  return esDoDateFormatter.format(utcDate);
}

/**
 * Validates a civil date input string without UTC timezone drift.
 */
export function validateCivilDate(isoDate: string): CivilDateValidationResult {
  const trimmed = isoDate.trim();
  if (trimmed === "") {
    return {
      status: "empty",
      reason: "Selecciona una fecha de vigencia válida.",
    };
  }

  const formattedEsDo = formatCivilDateEsDo(trimmed);
  if (!formattedEsDo) {
    return {
      status: "invalid",
      reason: "Ingresa una fecha civil válida (AAAA-MM-DD).",
    };
  }

  return {
    status: "valid",
    isoDate: trimmed,
    formattedEsDo,
  };
}
