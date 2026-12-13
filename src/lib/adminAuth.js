import crypto from 'crypto';

const COOKIE_NAME = 'sand_admin_session';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

function secret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || process.env.ADMIN_API_TOKEN || '';
}

function safeEqual(a, b) {
  if (!a || !b) return false;
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function sign(value) {
  return crypto.createHmac('sha256', secret()).update(value).digest('hex');
}

export function checkAdminPassword(password) {
  return safeEqual(password, process.env.ADMIN_PASSWORD);
}

export function createSessionCookie() {
  const expires = Date.now() + SESSION_MS;
  const value = `${expires}.${sign(String(expires))}`;
  return {
    name: COOKIE_NAME,
    value,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MS / 1000,
    },
  };
}

export function clearSessionCookie() {
  return {
    name: COOKIE_NAME,
    value: '',
    options: { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 },
  };
}

function hasValidSession(request) {
  if (!secret()) return false;
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const [expires, signature] = decodeURIComponent(match[1]).split('.');
  return Number(expires) > Date.now() && safeEqual(signature, sign(expires));
}

export function isAdminAuthorized(request) {
  const authorization = request.headers.get('authorization') || '';
  const bearer = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  return safeEqual(bearer, process.env.ADMIN_API_TOKEN) || hasValidSession(request);
}

export function unauthorized() {
  return Response.json(
    { error: 'Unauthorized. Sign in to the admin panel, or use a valid admin API token.' },
    { status: 401 }
  );
}
