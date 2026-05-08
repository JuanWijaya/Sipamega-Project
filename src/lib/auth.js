import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-change-this'
);
const COOKIE_NAME = 'sipamega_session';

export function verifyCredentials(username, password) {
  const raw = process.env.ADMIN_CREDENTIALS || '';
  const pairs = raw.split(',').map(p => p.trim());
  for (const pair of pairs) {
    const [u, p] = pair.split(':');
    if (u === username && p === password) return true;
  }
  return false;
}

export async function createToken(username) {
  const token = await new SignJWT({ username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(JWT_SECRET);
  return token;
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

export async function getSession() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export const COOKIE_NAME_EXPORT = COOKIE_NAME;
