import { type NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getAdminDisplayEmail,
  getAdminSessionFromRequest,
  verifyAdminCredentials,
} from '@/lib/cms/cmsAuth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  return NextResponse.json({
    success: true,
    data: {
      authenticated: Boolean(session),
      email: session?.email ?? null,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      username?: string;
      password?: string;
    };
    const email = (body.email ?? body.username ?? '').trim();
    const password = body.password ?? '';

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_CREDENTIALS',
            message: 'Invalid admin email or password.',
          },
        },
        { status: 401 },
      );
    }

    const canonicalEmail = getAdminDisplayEmail();
    const token = createAdminSessionToken(canonicalEmail);
    const response = NextResponse.json({
      success: true,
      data: {
        authenticated: true,
        email: canonicalEmail,
      },
    });

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'BAD_REQUEST', message: 'Invalid login request body.' },
      },
      { status: 400 },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    data: { authenticated: false },
  });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
