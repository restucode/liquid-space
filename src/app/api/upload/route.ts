import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { requireAuth } from '@/lib/auth';

export async function POST(request: NextRequest) {
    const authError = requireAuth(request);
    if (authError) return authError;

    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const ext = file.name.split('.').pop();
        const filename = `${Date.now()}-${Math.random().toString(36).substring(2)}.${ext}`;

        const { error } = await supabaseAdmin.storage
            .from('images')
            .upload(filename, file, {
                contentType: file.type,
                upsert: false
            });

        if (error) {
            console.error('Supabase upload error:', error);
            return NextResponse.json({ error: error.message || 'Supabase config error' }, { status: 500 });
        }

        const { data } = supabaseAdmin.storage.from('images').getPublicUrl(filename);

        return NextResponse.json({ publicUrl: data.publicUrl });
    } catch (e) {
        console.error('Upload handler error:', e);
        return NextResponse.json({ error: 'Internal server error during upload' }, { status: 500 });
    }
}
