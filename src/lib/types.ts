export interface OfficialLink {
    id: string;
    title: string;
    url: string;
    icon: string;
    description: string;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface CommunityTool {
    id: string;
    title: string;
    url: string;
    image_url: string;
    description: string;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface Article {
    id: string;
    title: string;
    url: string;
    image_url: string;
    description: string;
    source: string;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export type ItemType = 'links' | 'tools' | 'articles';

export interface CreateOfficialLink {
    title: string;
    url: string;
    icon: string;
    description: string;
    sort_order?: number;
}

export interface CreateCommunityTool {
    title: string;
    url: string;
    image_url: string;
    description: string;
    sort_order?: number;
}

export interface CreateArticle {
    title: string;
    url: string;
    image_url: string;
    description: string;
    source: string;
    sort_order?: number;
}
