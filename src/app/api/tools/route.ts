import { NextRequest, NextResponse } from 'next/server';
import { getTools, createTool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET() {
    try {
        const tools = await getTools();
        return NextResponse.json(tools);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch tools' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const body = await request.json();
        const tool = await createTool(body);
        return NextResponse.json(tool, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create tool' }, { status: 500 });
    }
}
