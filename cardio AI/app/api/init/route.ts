import { NextResponse } from 'next/server';
import { initDatabase } from '@/lib/db';

export async function GET() {
  const dbUrl = process.env.TURSO_DATABASE_URL;
  const hasToken = !!process.env.TURSO_AUTH_TOKEN;

  try {
    await initDatabase();
    return NextResponse.json({
      status: 'Database initialized successfully',
      dbUrl: dbUrl?.substring(0, 30) + '...',
      hasToken
    });
  } catch (error) {
    console.error('Init error:', error);
    return NextResponse.json({
      error: 'Failed to initialize database',
      details: String(error),
      dbUrl: dbUrl?.substring(0, 30) + '...',
      hasToken
    }, { status: 500 });
  }
}
