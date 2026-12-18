import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      data: {
        status: 'ok',
        service: 'demandflow-web',
        version: process.env.APP_VERSION ?? '0.1.0',
        deployColor: process.env.DEPLOY_COLOR ?? 'blue',
        uptimeSeconds: Number(process.uptime().toFixed(2)),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    },
    { status: 200 },
  );
}
