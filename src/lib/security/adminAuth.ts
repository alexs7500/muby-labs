import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'muby_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

function getAdminEnv() {
  const username = process.env.ADMIN_USERNAME || '';
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  return {
    username,
    password,
    secret,
    configured: Boolean(username && password && secret),
  };
}

function safeEqualString(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export function verifyAdminCredentials(inputUser: string, inputPass: string): {
  configured: boolean;
  valid: boolean;
} {
  const env = getAdminEnv();
  if (!env.configured) {
    return { configured: false, valid: false };
  }
  const userMatch = safeEqualString(inputUser, env.username);
  const passMatch = safeEqualString(inputPass, env.password);
  return { configured: true, valid: userMatch && passMatch };
}

export function createAdminSessionToken(username: string): string {
  const env = getAdminEnv();
  if (!env.secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured');
  }
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ sub: username, exp: expiresAt })).toString(
    'base64url'
  );
  const sig = crypto
    .createHmac('sha256', env.secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const env = getAdminEnv();
  if (!env.secret) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  const expectedSig = crypto
    .createHmac('sha256', env.secret)
    .update(payload)
    .digest('base64url');

  if (!safeEqualString(sig, expectedSig)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    if (!decoded.exp || decoded.exp < Date.now()) {
      return false;
    }
    return Boolean(decoded.sub && safeEqualString(decoded.sub, env.username));
  } catch {
    return false;
  }
}

export async function isServerAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
