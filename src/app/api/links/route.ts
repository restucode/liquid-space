import { NextRequest, NextResponse } from 'next/server';
import { getLinks, createLink } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET() {
    try {
        const links = await getLinks();
        return NextResponse.json(links);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch links' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const body = await request.json();
        const link = await createLink(body);
        return NextResponse.json(link, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create link' }, { status: 500 });
    }
}
