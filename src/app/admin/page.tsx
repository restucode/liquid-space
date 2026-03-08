'use client';

import { useState, useEffect, useCallback } from 'react';
import type { OfficialLink, CommunityTool, Article } from '@/lib/types';

type TabType = 'links' | 'tools' | 'articles';
type ModalMode = 'create' | 'edit' | null;

interface FormData {
    title: string;
    url: string;
    icon: string;
    image_url: string;
    description: string;
    source: string;
    sort_order: number;
}

const emptyForm: FormData = {
    title: '',
    url: '',
    icon: '🔗',
    image_url: '',
    description: '',
    source: '',
    sort_order: 0,
};

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [token, setToken] = useState('');
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState<TabType>('links');
    const [links, setLinks] = useState<OfficialLink[]>([]);
    const [tools, setTools] = useState<CommunityTool[]>([]);
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalMode, setModalMode] = useState<ModalMode>(null);
    const [editId, setEditId] = useState<string | null>(null);
    const [form, setForm] = useState<FormData>(emptyForm);
    const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [uploadingImage, setUploadingImage] = useState(false);

    const showToast = useCallback((type: 'success' | 'error', msg: string) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 3000);
    }, []);

    const authHeaders = useCallback(() => ({
        'Content-Type': 'application/json',
        'x-admin-token': token,
    }), [token]);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [linksRes, toolsRes, articlesRes] = await Promise.all([
                fetch('/api/links'),
                fetch('/api/tools'),
                fetch('/api/articles'),
            ]);
            const [linksData, toolsData, articlesData] = await Promise.all([
                linksRes.json(),
                toolsRes.json(),
                articlesRes.json(),
            ]);
            setLinks(Array.isArray(linksData) ? linksData : []);
            setTools(Array.isArray(toolsData) ? toolsData : []);
            setArticles(Array.isArray(articlesData) ? articlesData : []);
        } catch (_err) {
            showToast('error', 'Failed to load data');
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        const savedToken = localStorage.getItem('admin_token');
        if (savedToken) {
            setToken(savedToken);
            setIsAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) fetchData();
    }, [isAuthenticated, fetchData]);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });
            const data = await res.json();
            if (res.ok && data.token) {
                setToken(data.token);
                localStorage.setItem('admin_token', data.token);
                setIsAuthenticated(true);
            } else {
                setError('Invalid password');
            }
        } catch {
            setError('Connection failed');
        }
    }

    function handleLogout() {
        setToken('');
        setIsAuthenticated(false);
        localStorage.removeItem('admin_token');
    }

    function getEndpoint(): string {
        const map = { links: '/api/links', tools: '/api/tools', articles: '/api/articles' };
        return map[activeTab];
    }

    async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, targetField: 'image_url' | 'icon' = 'image_url') {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];
        setUploadingImage(true);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'x-admin-token': token },
                body: formData,
            });

            if (res.ok) {
                const data = await res.json();
                setForm((prev) => ({ ...prev, [targetField]: data.publicUrl }));
                showToast('success', 'Image uploaded successfully');
            } else {
                const data = await res.json();
                showToast('error', data.error || 'Failed to upload image');
            }
        } catch {
            showToast('error', 'Network error during upload');
        } finally {
            setUploadingImage(false);
        }
    }

    function openCreate() {
        setForm({ ...emptyForm, sort_order: getCurrentItems().length + 1 });
        setEditId(null);
        setModalMode('create');
    }

    function openEdit(item: OfficialLink | CommunityTool | Article) {
        setForm({
            title: item.title,
            url: item.url,
            icon: 'icon' in item ? item.icon : '🔗',
            image_url: 'image_url' in item ? item.image_url : '',
            description: item.description,
            source: 'source' in item ? item.source : '',
            sort_order: item.sort_order,
        });
        setEditId(item.id);
        setModalMode('edit');
    }

    function getCurrentItems(): (OfficialLink | CommunityTool | Article)[] {
        if (activeTab === 'links') return links;
        if (activeTab === 'tools') return tools;
        return articles;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const endpoint = getEndpoint();
        const body: Record<string, unknown> = {
            title: form.title,
            url: form.url,
            description: form.description,
            sort_order: form.sort_order,
        };

        if (activeTab === 'links') {
            body.icon = form.icon;
        } else {
            body.image_url = form.image_url;
        }
        if (activeTab === 'articles') {
            body.source = form.source;
        }

        try {
            const url = modalMode === 'edit' ? `${endpoint}/${editId}` : endpoint;
            const method = modalMode === 'edit' ? 'PUT' : 'POST';
            const res = await fetch(url, {
                method,
                headers: authHeaders(),
                body: JSON.stringify(body),
            });
            if (res.ok) {
                showToast('success', modalMode === 'edit' ? 'Updated successfully' : 'Created successfully');
                setModalMode(null);
                fetchData();
            } else {
                const data = await res.json();
                showToast('error', data.error || 'Operation failed');
            }
        } catch {
            showToast('error', 'Request failed');
        }
    }

    async function handleDelete() {
        if (!deleteId) return;
        try {
            const res = await fetch(`${getEndpoint()}/${deleteId}`, {
                method: 'DELETE',
                headers: authHeaders(),
            });
            if (res.ok) {
                showToast('success', 'Deleted successfully');
                setDeleteId(null);
                fetchData();
            } else {
                showToast('error', 'Delete failed');
            }
        } catch {
            showToast('error', 'Request failed');
        }
    }

    // Login screen
    if (!isAuthenticated) {
        return (
            <div className="admin-login">
                <div className="admin-login-card">
                    <h1 className="admin-login-title">Admin Panel</h1>
                    <p className="admin-login-subtitle">Enter password to continue</p>
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Enter admin password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">
                            Sign In
                        </button>
                        {error && <p className="error-msg">{error}</p>}
                    </form>
                </div>
                <a href="/" style={{ display: 'inline-block', marginTop: 24, color: 'var(--text-muted)', fontSize: 14 }}>
                    ← Back to homepage
                </a>
            </div>
        );
    }

    const items = getCurrentItems();

    return (
        <>
            {/* Navbar */}
            <nav className="navbar">
                <div className="navbar-inner">
                    <a href="/" className="navbar-logo">
                        <span>Liquid Space Admin</span>
                    </a>
                    <div className="navbar-links">
                        <a href="/" className="navbar-link">🏠 Homepage</a>
                        <button className="navbar-link" onClick={handleLogout} style={{ color: 'var(--error)' }}>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="admin-container">
                {/* Header */}
                <div className="admin-header">
                    <h1 className="admin-title">Dashboard</h1>
                    <button className="btn btn-primary" onClick={openCreate}>
                        + Add New
                    </button>
                </div>

                {/* Tabs */}
                <div className="admin-tabs">
                    {([
                        { key: 'links' as TabType, label: '🔗 Official Links', count: links.length },
                        { key: 'tools' as TabType, label: '🛠️ Community Tools', count: tools.length },
                        { key: 'articles' as TabType, label: '📝 Articles', count: articles.length },
                    ]).map((tab) => (
                        <button
                            key={tab.key}
                            className={`admin-tab ${activeTab === tab.key ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.key)}
                        >
                            {tab.label} ({tab.count})
                        </button>
                    ))}
                </div>

                {/* Items */}
                {loading ? (
                    <div className="loading"><div className="loading-spinner" /></div>
                ) : items.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📭</div>
                        <p className="empty-state-text">No items yet. Click &ldquo;Add New&rdquo; to get started.</p>
                    </div>
                ) : (
                    <div className="admin-table-container">
                        {items.map((item) => (
                            <div key={item.id} className="admin-item">
                                <div className="admin-item-icon">
                                    {'icon' in item ? (
                                        item.icon?.startsWith('http') ? (
                                            <img src={item.icon} alt="icon" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }} />
                                        ) : item.icon
                                    ) : '📄'}
                                </div>
                                <div className="admin-item-info">
                                    <div className="admin-item-title">{item.title}</div>
                                    <div className="admin-item-url">{item.url}</div>
                                </div>
                                <div className="admin-item-actions">
                                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(item)}>
                                        ✏️ Edit
                                    </button>
                                    <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(item.id)}>
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            {modalMode && (
                <div className="modal-overlay" onClick={() => setModalMode(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">
                            {modalMode === 'create' ? 'Add New' : 'Edit'} {activeTab === 'links' ? 'Link' : activeTab === 'tools' ? 'Tool' : 'Article'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    className="form-input"
                                    placeholder="Enter title"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">URL</label>
                                <input
                                    className="form-input"
                                    placeholder="https://..."
                                    value={form.url}
                                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                                    required
                                />
                            </div>
                            {activeTab === 'links' && (
                                <div className="form-group">
                                    <label className="form-label">Icon (emoji or image)</label>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload(e, 'icon')}
                                            disabled={uploadingImage}
                                            className="form-input"
                                            style={{ flex: 1 }}
                                        />
                                        {uploadingImage && <div className="loading-spinner" style={{ width: 24, height: 24, margin: '0' }} />}
                                    </div>
                                    <input
                                        className="form-input"
                                        placeholder="🔗 or paste image URL"
                                        value={form.icon}
                                        onChange={(e) => setForm({ ...form, icon: e.target.value })}
                                        style={{ marginTop: '8px' }}
                                    />
                                    {form.icon?.startsWith('http') && (
                                        <div style={{ marginTop: '8px' }}>
                                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Current Icon Preview:</p>
                                            <img src={form.icon} alt="Preview" style={{ height: '48px', width: '48px', borderRadius: '8px', objectFit: 'contain', background: 'rgba(255,255,255,0.05)', padding: '4px' }} />
                                        </div>
                                    )}
                                </div>
                            )}
                            {activeTab !== 'links' && (
                                <div className="form-group">
                                    <label className="form-label">Image Upload</label>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            disabled={uploadingImage}
                                            className="form-input"
                                            style={{ flex: 1 }}
                                        />
                                        {uploadingImage && <div className="loading-spinner" style={{ width: 24, height: 24, margin: '0' }} />}
                                    </div>
                                    <input
                                        className="form-input"
                                        placeholder="Or paste an image URL manually"
                                        value={form.image_url}
                                        onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                                        style={{ marginTop: '8px' }}
                                    />
                                    {form.image_url && (
                                        <div style={{ marginTop: '8px' }}>
                                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Current Image Preview:</p>
                                            <img src={form.image_url} alt="Preview" style={{ height: '64px', borderRadius: '4px', objectFit: 'cover' }} />
                                        </div>
                                    )}
                                </div>
                            )}
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-input"
                                    placeholder="Short description"
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                />
                            </div>
                            {activeTab === 'articles' && (
                                <div className="form-group">
                                    <label className="form-label">Source</label>
                                    <input
                                        className="form-input"
                                        placeholder="e.g. Medium, Blog"
                                        value={form.source}
                                        onChange={(e) => setForm({ ...form, source: e.target.value })}
                                    />
                                </div>
                            )}
                            <div className="form-group">
                                <label className="form-label">Sort Order</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    value={form.sort_order}
                                    onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })}
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setModalMode(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {modalMode === 'create' ? 'Create' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteId && (
                <div className="modal-overlay" onClick={() => setDeleteId(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 400, textAlign: 'center' }}>
                        <h2 className="modal-title">Delete Item?</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>
                            This action cannot be undone. The item will be permanently removed.
                        </p>
                        <div className="modal-actions" style={{ justifyContent: 'center' }}>
                            <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>
                                Cancel
                            </button>
                            <button className="btn btn-danger" onClick={handleDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className={`toast toast-${toast.type}`}>
                    {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
                </div>
            )}
        </>
    );
}
