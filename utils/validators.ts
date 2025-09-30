// utils/validators.ts
export function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
export function nonEmpty(s: string) {
  return s.trim().length > 0;
}
export function minLen(s: string, n: number) {
  return s.trim().length >= n;
}
