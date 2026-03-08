import { NextRequest, NextResponse } from 'next/server';
import { updateTool, deleteTool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        const body = await request.json();
        const tool = await updateTool(id, body);
        return NextResponse.json(tool);
    } catch {
        return NextResponse.json({ error: 'Failed to update tool' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        await deleteTool(id);
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete tool' }, { status: 500 });
    }
}
