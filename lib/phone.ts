/**
 * Accepts the ways Indian buyers actually type a mobile number
 * (98xxxxxxxx, 098xxxxxxxx, +91 98xxx xxxxx, 91-98xxxxxxxx) and returns the
 * plain 10-digit number the lead API expects, or null if it isn't one.
 */
export function normalizeIndianMobile(value: string): string | null {
  let d = value.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}
