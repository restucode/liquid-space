import { NextRequest, NextResponse } from 'next/server';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const TOKEN_HEADER = 'x-admin-token';

function getStaticToken(): string {
    if (typeof window !== 'undefined') return ''; // Safety check for client
    return Buffer.from(`admin_token:${ADMIN_PASSWORD}`).toString('base64');
}

export function verifyPassword(password: string): string | null {
    if (password === ADMIN_PASSWORD) {
        return getStaticToken();
    }
    return null;
}

export function verifyToken(request: NextRequest): boolean {
    const token = request.headers.get(TOKEN_HEADER);
    if (!token) return false;
    return token === getStaticToken();
}

export function requireAuth(request: NextRequest): NextResponse | null {
    if (!verifyToken(request)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return null;
}
