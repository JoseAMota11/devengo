export const MAX_PREVIEW_AMOUNT = 100_000_000;

export type MoneyParseResult =
  | { status: "empty" }
  | { status: "valid"; numericValue: number; normalized: string }
  | { status: "invalid"; reason: string };

const dopNumberFormatter = new Intl.NumberFormat("es-DO", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a finite non-negative amount as DOP with explicit RD$ prefix.
 * Visual presentation only — does not perform fiscal calculations.
 */
export function formatDopPreview(amount: number): string {
  if (!Number.isFinite(amount)) {
    return "RD$ —";
  }
  const sign = amount < 0 ? "-" : "";
  return `${sign}RD$ ${dopNumberFormatter.format(Math.abs(amount))}`;
}

/**
 * Formats a valid user input string on blur with thousands separators and 2 decimals
 * (without currency prefix). Leaves empty and invalid inputs untouched.
 */
export function formatMoneyInputOnBlur(raw: string): string {
  const parsed = parseMoneyInput(raw);
  if (parsed.status !== "valid") {
    return raw;
  }
  return dopNumberFormatter.format(parsed.numericValue);
}

/**
 * Parses user monetary input without silently coercing empty values to zero.
 * Accepts digits, optional thousand commas (e.g. 85,000.50), optional RD$/$ prefix,
 * and up to 2 decimal places. Rejects ambiguous separators or negative numbers.
 */
export function parseMoneyInput(raw: string): MoneyParseResult {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { status: "empty" };
  }

  // Strip optional RD$ / DOP / $ prefix and surrounding spaces
  const stripped = trimmed.replace(/^(?:RD\$|DOP|\$)\s*/i, "").trim();
  if (stripped === "") {
    return { status: "empty" };
  }

  if (stripped.startsWith("-")) {
    return {
      status: "invalid",
      reason: "Ingresa un monto mayor o igual a cero.",
    };
  }

  // Reject internal whitespace (e.g. "65 00" or "1 2 3.5")
  if (/\s/.test(stripped)) {
    return {
      status: "invalid",
      reason:
        "No uses espacios dentro del monto. Usa comas para miles y punto para decimales (ej. 65,000.00).",
    };
  }

  // Reject characters other than digits, commas, and dots
  if (!/^[0-9,.]+$/.test(stripped)) {
    return {
      status: "invalid",
      reason: "Usa solo números, comas de miles y punto decimal (ej. 65,000.00).",
    };
  }

  // Reject multiple dots
  const dotParts = stripped.split(".");
  if (dotParts.length > 2) {
    return {
      status: "invalid",
      reason: "Usa un solo punto para los centavos (ej. 65,000.50).",
    };
  }

  const integerPartRaw = dotParts[0] ?? "";
  const decimalPart = dotParts[1];

  // Validate comma grouping if commas are present (must be unambiguous thousands groups)
  if (integerPartRaw.includes(",")) {
    if (!/^[1-9]\d{0,2}(,\d{3})+$/.test(integerPartRaw)) {
      return {
        status: "invalid",
        reason:
          "Formato de separadores ambiguo. Usa comas para miles y punto para decimales (ej. 65,000.00).",
      };
    }
  } else if (!/^\d+$/.test(integerPartRaw)) {
    return {
      status: "invalid",
      reason: "Ingresa un monto numérico válido.",
    };
  }

  if (decimalPart !== undefined) {
    if (!/^\d{1,2}$/.test(decimalPart)) {
      return {
        status: "invalid",
        reason: "Usa hasta dos decimales para los centavos (ej. .50).",
      };
    }
  }

  const normalizedInt = integerPartRaw.replace(/,/g, "");
  const normalized =
    decimalPart !== undefined ? `${normalizedInt}.${decimalPart}` : normalizedInt;
  const numericValue = Number(normalized);

  if (!Number.isFinite(numericValue) || numericValue < 0) {
    return {
      status: "invalid",
      reason: "Ingresa un monto numérico válido.",
    };
  }

  if (numericValue > MAX_PREVIEW_AMOUNT) {
    return {
      status: "invalid",
      reason: `El monto máximo admitido en esta vista es ${formatDopPreview(MAX_PREVIEW_AMOUNT)}.`,
    };
  }

  return {
    status: "valid",
    numericValue,
    normalized,
  };
}
