-- Create site_stats table for visit counter
CREATE TABLE IF NOT EXISTS site_stats (
  id SERIAL PRIMARY KEY,
  visit_count INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert initial row
INSERT INTO site_stats (id, visit_count) VALUES (1, 0) ON CONFLICT (id) DO NOTHING;

-- Create messages table for contact form
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read BOOLEAN DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE site_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies for site_stats (public read, authenticated update)
CREATE POLICY "Allow public read access on site_stats"
  ON site_stats FOR SELECT
  USING (true);

CREATE POLICY "Allow public update on site_stats"
  ON site_stats FOR UPDATE
  USING (true);

-- Policies for messages (public insert, authenticated read)
CREATE POLICY "Allow public insert on messages"
  ON messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow authenticated read on messages"
  ON messages FOR SELECT
  USING (auth.role() = 'authenticated');
