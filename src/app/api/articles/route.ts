import { NextRequest, NextResponse } from 'next/server';
import { getArticles, createArticle } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET() {
    try {
        const articles = await getArticles();
        return NextResponse.json(articles);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const body = await request.json();
        const article = await createArticle(body);
        return NextResponse.json(article, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
    }
}
