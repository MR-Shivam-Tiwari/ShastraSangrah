import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  SESSION_SECONDS,
  checkPassword,
  createSession,
  isAdminConfigured,
} from '@/lib/adminSession';

export async function POST(request) {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: 'Admin login is not set up.' }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!checkPassword(body?.password)) {
    // Slows down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return NextResponse.json({ error: 'Incorrect password. Please try again.' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_SECONDS,
  });
  return response;
}
