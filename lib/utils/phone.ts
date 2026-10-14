/**
 * Normalizes any Kenyan phone number format to standard E.164 (+254XXXXXXXXX).
 * Handles:
 * - "0712345678" -> "+254712345678"
 * - "712345678"  -> "+254712345678"
 * - "254712345678" -> "+254712345678"
 * - "+254 712 345 678" -> "+254712345678"
 * - "0112345678" (Airtel 01XX) -> "+254112345678"
 */
export function normalizeKenyaPhone(input: string): string {
  if (!input) return "";
  let digits = input.trim().replace(/[\s\-\(\)]/g, "");

  if (digits.startsWith("+254")) {
    return digits;
  }
  if (digits.startsWith("254")) {
    return `+${digits}`;
  }
  if (digits.startsWith("0")) {
    return `+254${digits.slice(1)}`;
  }
  if (digits.startsWith("+")) {
    return digits;
  }
  if (digits.length > 0) {
    return `+254${digits}`;
  }
  return "";
}

/**
 * Extracts the 9 local digits suitable for displaying alongside a "+254" prefix.
 * e.g. "0712345678" -> "712345678"
 *      "+254712345678" -> "712345678"
 */
export function extractKenyaLocalDigits(input: string): string {
  let cleaned = input.trim().replace(/[\s\-\(\)]/g, "");
  if (cleaned.startsWith("+254")) {
    return cleaned.slice(4);
  }
  if (cleaned.startsWith("254")) {
    return cleaned.slice(3);
  }
  if (cleaned.startsWith("0")) {
    return cleaned.slice(1);
  }
  return cleaned;
}
