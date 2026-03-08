import { NextRequest, NextResponse } from 'next/server';
import { updateArticle, deleteArticle } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        const body = await request.json();
        const article = await updateArticle(id, body);
        return NextResponse.json(article);
    } catch {
        return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        await deleteArticle(id);
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
    }
}
