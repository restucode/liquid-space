import { NextRequest, NextResponse } from 'next/server';
import { updateLink, deleteLink } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        const body = await request.json();
        const link = await updateLink(id, body);
        return NextResponse.json(link);
    } catch {
        return NextResponse.json({ error: 'Failed to update link' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        await deleteLink(id);
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete link' }, { status: 500 });
    }
}
