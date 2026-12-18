import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';

export const ADMIN_SESSION_COOKIE = 'df_admin_session';

const ADMIN_EMAIL = process.env.ADMIN_USERNAME || 'DemandMedia1205@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'flow#1234';
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || 'demandflow-cms-admin-secret-2026-df';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

export interface AdminSessionPayload {
  email: string;
  exp: number;
}

function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  const expectedEmail = ADMIN_EMAIL.trim().toLowerCase();
  return (
    timingSafeEqualString(normalizedEmail, expectedEmail) &&
    timingSafeEqualString(password, ADMIN_PASSWORD)
  );
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
}

export function createAdminSessionToken(email: string): string {
  const payload: AdminSessionPayload = {
    email,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null,
): AdminSessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, providedSig] = token.split('.');
  if (!encoded || !providedSig) return null;

  const expectedSig = signPayload(encoded);
  if (!timingSafeEqualString(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as AdminSessionPayload;
    if (!parsed.email || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSessionFromRequest(
  request: NextRequest,
): AdminSessionPayload | null {
  const cookieVal = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(cookieVal);
}

export function getAdminDisplayEmail(): string {
  return ADMIN_EMAIL;
}
