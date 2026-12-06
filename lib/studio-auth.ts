// Signed session token for the /studio gate.
// Uses Web Crypto so it works in both the Edge middleware and Node route handlers.
// The cookie never contains the password: it holds an expiry and an HMAC over it,
// keyed by the configured credentials (changing the password invalidates sessions).

export const STUDIO_COOKIE = "studio_session";
export const STUDIO_SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

/** Compares two strings in time independent of where they first differ. */
export function safeEqual(a: string, b: string) {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function getStudioCredentials() {
  const username = process.env.STUDIO_USERNAME;
  const password = process.env.STUDIO_PASSWORD;
  if (!username || !password) return null;
  return { username, password };
}

function signingSecret(credentials: { username: string; password: string }) {
  return process.env.STUDIO_SESSION_SECRET || `${credentials.username}\u0000${credentials.password}`;
}

export async function createStudioToken(credentials: { username: string; password: string }) {
  const expires = Math.floor(Date.now() / 1000) + STUDIO_SESSION_MAX_AGE;
  const signature = await hmac(signingSecret(credentials), `studio:${expires}`);
  return `${expires}.${signature}`;
}

export async function verifyStudioToken(
  token: string | undefined,
  credentials: { username: string; password: string },
) {
  if (!token) return false;
  const [expiresRaw, signature] = token.split(".");
  const expires = Number(expiresRaw);
  if (!signature || !Number.isFinite(expires)) return false;
  if (expires < Math.floor(Date.now() / 1000)) return false;
  const expected = await hmac(signingSecret(credentials), `studio:${expires}`);
  return safeEqual(signature, expected);
}
