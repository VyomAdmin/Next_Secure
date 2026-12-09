import { NextResponse } from 'next/server';

export const runtime = 'edge';

const MAX_BYTES = 10_000;

// Receives CSP violation reports (report-uri). Logged to the host's runtime logs; nothing is stored.
export async function POST(request: Request) {
    const text = await request.text();
    if (text.length > 0 && text.length <= MAX_BYTES) {
        console.warn('[csp-report]', text);
    }
    return new NextResponse(null, { status: 204 });
}
