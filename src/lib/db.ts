import { supabaseAdmin } from './supabase';
import type { OfficialLink, CommunityTool, Article, CreateOfficialLink, CreateCommunityTool, CreateArticle } from './types';

// Official Links
export async function getLinks(): Promise<OfficialLink[]> {
    const { data, error } = await supabaseAdmin
        .from('official_links')
        .select('*')
        .order('sort_order', { ascending: true });
    if (error) throw error;
    return data || [];
}

export async function createLink(link: CreateOfficialLink): Promise<OfficialLink> {
    const { data, error } = await supabaseAdmin
        .from('official_links')
        .insert(link)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateLink(id: string, link: Partial<CreateOfficialLink>): Promise<OfficialLink> {
    const { data, error } = await supabaseAdmin
        .from('official_links')
        .update({ ...link, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function deleteLink(id: string): Promise<void> {
    const { error } = await supabaseAdmin
        .from('official_links')
        .delete()
        .eq('id', id);
    if (error) throw error;
}

// Community Tools
export async function getTools(): Promise<CommunityTool[]> {
    const { data, error } = await supabaseAdmin
        .from('community_tools')
        .select('*')
        .order('sort_order', { ascending: true });
    if (error) throw error;
    return data || [];
}

export async function createTool(tool: CreateCommunityTool): Promise<CommunityTool> {
    const { data, error } = await supabaseAdmin
        .from('community_tools')
        .insert(tool)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateTool(id: string, tool: Partial<CreateCommunityTool>): Promise<CommunityTool> {
    const { data, error } = await supabaseAdmin
        .from('community_tools')
        .update({ ...tool, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function deleteTool(id: string): Promise<void> {
    const { error } = await supabaseAdmin
        .from('community_tools')
        .delete()
        .eq('id', id);
    if (error) throw error;
}

// Articles
export async function getArticles(): Promise<Article[]> {
    const { data, error } = await supabaseAdmin
        .from('articles')
        .select('*')
        .order('sort_order', { ascending: true });
    if (error) throw error;
    return data || [];
}

export async function createArticle(article: CreateArticle): Promise<Article> {
    const { data, error } = await supabaseAdmin
        .from('articles')
        .insert(article)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateArticle(id: string, article: Partial<CreateArticle>): Promise<Article> {
    const { data, error } = await supabaseAdmin
        .from('articles')
        .update({ ...article, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function deleteArticle(id: string): Promise<void> {
    const { error } = await supabaseAdmin
        .from('articles')
        .delete()
        .eq('id', id);
    if (error) throw error;
}
