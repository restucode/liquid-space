-- TryLiquid Space Database Schema
-- Run this in your Supabase SQL Editor

-- Official Links
CREATE TABLE IF NOT EXISTS official_links (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  icon TEXT DEFAULT '🔗',
  description TEXT DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Community Tools
CREATE TABLE IF NOT EXISTS community_tools (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  image_url TEXT DEFAULT '',
  description TEXT DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Articles
CREATE TABLE IF NOT EXISTS articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  image_url TEXT DEFAULT '',
  description TEXT DEFAULT '',
  source VARCHAR(100) DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disable RLS for simplicity (server-side access via service role key)
ALTER TABLE official_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Allow all access via service role (default for service key)
CREATE POLICY "Allow all for service role" ON official_links FOR ALL USING (true);
CREATE POLICY "Allow all for service role" ON community_tools FOR ALL USING (true);
CREATE POLICY "Allow all for service role" ON articles FOR ALL USING (true);

-- Seed Official Links
INSERT INTO official_links (title, url, icon, description, sort_order) VALUES
('Official Website', 'https://tryliquid.xyz/', '🌐', 'The official TryLiquid website', 1),
('App', 'https://app.tryliquid.xyz/', '📱', 'Launch the TryLiquid application', 2),
('Documentation', 'https://docs.tryliquid.xyz/', '📖', 'Read the official documentation', 3),
('Support', 'https://tryliquid.xyz/support', '💬', 'Get help and support', 4),
('Brand Kit', 'https://tryliquid.xyz/brand', '🎨', 'Official brand guidelines and assets', 5),
('X (Twitter)', 'https://x.com/liquidtrading', '𝕏', 'Follow us on X', 6),
('Instagram', 'https://www.instagram.com/liquidperps?igsh=MTRrbmlsc2hreWJlbQ==', '📸', 'Follow us on Instagram', 7),
('YouTube', 'https://www.youtube.com/@Liquid-Perps', '▶️', 'Watch our videos on YouTube', 8),
('Telegram', 'https://t.me/liquid_perps', '✈️', 'Join our Telegram community', 9),
('Discord', 'https://discord.gg/liquidtrading', '💜', 'Join our Discord server', 10),
('Contributor Page', 'https://buildwithliquid.xyz/', '🛠️', 'Build with Liquid - Contributor hub', 11);

-- Seed Community Tools
INSERT INTO community_tools (title, url, image_url, description, sort_order) VALUES
('Community Brand Kit', 'https://brandkit-tryliquid.netlify.app/', '', 'Community-made brand kit tool for TryLiquid', 1);

-- ==========================================
-- STORAGE CONFIGURATION
-- ==========================================

-- Create "images" bucket if it doesn't exist and make it public
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to read any file in the "images" bucket
CREATE POLICY "Public Read Access" 
ON storage.objects FOR SELECT 
USING ( bucket_id = 'images' );

-- Allow the Service Role to insert/upload files into the bucket
CREATE POLICY "Service Role Upload Access" 
ON storage.objects FOR INSERT 
WITH CHECK ( bucket_id = 'images' );
