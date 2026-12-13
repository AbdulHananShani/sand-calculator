import { NextResponse } from 'next/server';
import {
  checkAdminPassword,
  clearSessionCookie,
  createSessionCookie,
  isAdminAuthorized,
} from '@/lib/adminAuth';

export async function GET(request) {
  return NextResponse.json({ authenticated: isAdminAuthorized(request) });
}

export async function POST(request) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: 'Admin login is not configured. Set ADMIN_PASSWORD in Vercel environment variables.' },
      { status: 503 }
    );
  }
  const body = await request.json().catch(() => ({}));
  if (!checkAdminPassword(body.password)) {
    return NextResponse.json({ error: 'Incorrect password. Please try again.' }, { status: 401 });
  }
  const response = NextResponse.json({ authenticated: true });
  const cookie = createSessionCookie();
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  const cookie = clearSessionCookie();
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
