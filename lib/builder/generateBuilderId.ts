/**
 * Generates Builder IDs in the form HH-GOA-XXXX (4 uppercase base36 chars).
 */

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** A fresh random Builder ID, e.g. HH-GOA-7A91 */
export function generateBuilderId(): string {
  let suffix = "";
  const bytes = new Uint8Array(4);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  for (let i = 0; i < 4; i++) {
    suffix += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return `HH-GOA-${suffix}`;
}

/** Deterministic Builder ID derived from stable input (e.g. name + timestamp seed). */
export function deriveBuilderId(seed: string): string {
  let hash = 2166136261; // FNV-1a
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let suffix = "";
  let h = hash >>> 0;
  for (let i = 0; i < 4; i++) {
    suffix += ALPHABET[h % ALPHABET.length];
    h = Math.floor(h / ALPHABET.length) || (h ^ 0x9e3779b9) >>> 0;
  }
  return `HH-GOA-${suffix}`;
}

export function isValidBuilderId(id: string): boolean {
  return /^HH-GOA-[0-9A-Z]{4}$/.test(id);
}
