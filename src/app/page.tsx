'use client';

import { useState, useEffect, useCallback } from 'react';
import type { OfficialLink, CommunityTool, Article } from '@/lib/types';

type TabType = 'links' | 'tools' | 'articles';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('links');
  const [links, setLinks] = useState<OfficialLink[]>([]);
  const [tools, setTools] = useState<CommunityTool[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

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
      console.error('Failed to fetch data');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const tabs: { key: TabType; label: string; icon: string }[] = [
    { key: 'links', label: 'Official Links', icon: '🔗' },
    { key: 'tools', label: 'Community Tools', icon: '🛠️' },
    { key: 'articles', label: 'Articles', icon: '📝' },
  ];

  return (
    <>

      {/* Hero */}
      <section className="hero">
        <h1 className="hero-title">Liquid Space</h1>
        <p className="hero-subtitle">
          Your gateway to the Liquid ecosystem. Discover official resources,
          community tools, and insightful articles.
        </p>
      </section>

      {/* Tabs */}
      <div className="section-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`section-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="cards-container">
        {loading ? (
          <div className="loading">
            <div className="loading-spinner" />
          </div>
        ) : (
          <>
            {activeTab === 'links' && (
              <div className="cards-grid">
                {links.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">🔗</div>
                    <p className="empty-state-text">No official links yet</p>
                  </div>
                ) : (
                  links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-card"
                    >
                      <div className="link-card-icon">
                        {link.icon?.startsWith('http') ? (
                          <img src={link.icon} alt={link.title} style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }} />
                        ) : (
                          link.icon || '🔗'
                        )}
                      </div>
                      <div className="link-card-content">
                        <div className="link-card-title">{link.title}</div>
                        <div className="link-card-desc">{link.description}</div>
                      </div>
                      <span className="link-card-arrow">→</span>
                    </a>
                  ))
                )}
              </div>
            )}

            {activeTab === 'tools' && (
              <div className="cards-grid">
                {tools.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">🛠️</div>
                    <p className="empty-state-text">No community tools yet</p>
                  </div>
                ) : (
                  tools.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="content-card"
                    >
                      <div className="content-card-image">
                        {tool.image_url ? (
                          <img src={tool.image_url} alt={tool.title} />
                        ) : (
                          <span className="content-card-image-placeholder">🛠️</span>
                        )}
                      </div>
                      <div className="content-card-body">
                        <div className="content-card-title">{tool.title}</div>
                        <div className="content-card-desc">{tool.description}</div>
                      </div>
                    </a>
                  ))
                )}
              </div>
            )}

            {activeTab === 'articles' && (
              <div className="cards-grid">
                {articles.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">📝</div>
                    <p className="empty-state-text">No articles yet</p>
                  </div>
                ) : (
                  articles.map((article) => (
                    <a
                      key={article.id}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="content-card"
                    >
                      <div className="content-card-image">
                        {article.image_url ? (
                          <img src={article.image_url} alt={article.title} />
                        ) : (
                          <span className="content-card-image-placeholder">📝</span>
                        )}
                      </div>
                      <div className="content-card-body">
                        {article.source && (
                          <div className="content-card-source">{article.source}</div>
                        )}
                        <div className="content-card-title">{article.title}</div>
                        <div className="content-card-desc">{article.description}</div>
                      </div>
                    </a>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 <a href="https://tryliquid.space" target="_blank" rel="noopener noreferrer">Liquid Space</a>.
          All rights reserved. Built with 💜 by <a href="https://x.com/kersa1n" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'underline', textDecorationColor: 'var(--accent)' }}>kersa1n</a>.
        </p>
      </footer>
    </>
  );
}
