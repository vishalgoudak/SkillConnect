const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Trim a string value safely; returns empty string for non-strings.
 */
function sanitizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Validate email format and maximum length.
 */
function isValidEmail(value, maxLen = 190) {
  const email = sanitizeText(value);
  return email.length > 0 && email.length <= maxLen && EMAIL_REGEX.test(email);
}

/**
 * Validate optional or required http/https URLs to prevent javascript: URI injection.
 */
function isValidHttpUrl(value, maxLen = 500) {
  const raw = sanitizeText(value);
  if (!raw) return true;
  if (raw.length > maxLen) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Parse a positive integer ID from route params or request body.
 */
function parsePositiveInt(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

/**
 * Check string length bounds after trimming.
 */
function isWithinLength(value, minLen, maxLen) {
  const text = sanitizeText(value);
  return text.length >= minLen && text.length <= maxLen;
}

/**
 * Validate an optional YYYY-MM-DD date string. Returns null if empty, false if invalid.
 */
function parseOptionalDate(value) {
  const raw = sanitizeText(value);
  if (!raw) return null;
  if (!DATE_REGEX.test(raw)) return false;
  const parsed = new Date(`${raw}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== raw) {
    return false;
  }
  return raw;
}

/**
 * Normalize a list of skills from an array or comma-separated string.
 */
function sanitizeSkillList(value, maxItems = 20, maxItemLen = 60) {
  const rawList = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  const seen = new Set();
  const result = [];
  for (const entry of rawList) {
    const cleaned = sanitizeText(entry).slice(0, maxItemLen);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
    if (result.length >= maxItems) break;
  }
  return result;
}

/**
 * Check whether a value belongs to an allowed set.
 */
function isOneOf(value, allowed) {
  return allowed.includes(value);
}

module.exports = {
  sanitizeText,
  isValidEmail,
  isValidHttpUrl,
  parsePositiveInt,
  isWithinLength,
  parseOptionalDate,
  sanitizeSkillList,
  isOneOf
};
