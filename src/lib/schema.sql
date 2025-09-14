-- Create the services table if it doesn't exist
CREATE TABLE IF NOT EXISTS services (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price NUMERIC,
    cta TEXT
);

-- Create the stats table if it doesn't exist
CREATE TABLE IF NOT EXISTS stats (
    id SERIAL PRIMARY KEY,
    label TEXT NOT NULL,
    value TEXT
);

-- Create the testimonials table if it doesn't exist
CREATE TABLE IF NOT EXISTS testimonials (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    review TEXT,
    rating INTEGER
);

-- Create the users table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.users (
  id uuid NOT NULL,
  full_name text NULL,
  avatar_url text NULL,
  CONSTRAINT users_pkey PRIMARY KEY (id),
  CONSTRAINT users_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Insert initial data into services only if the table is empty
INSERT INTO services (title, description, price, cta)
SELECT 'Domain Registration', 'Instant activation and easy management.', 299, 'Get Started'
WHERE NOT EXISTS (SELECT 1 FROM services);

INSERT INTO services (title, description, price, cta)
SELECT 'Minecraft Hosting', '99.9% uptime guarantee for uninterrupted gaming.', 49, 'Choose Plan'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE title = 'Minecraft Hosting');

INSERT INTO services (title, description, price, cta)
SELECT 'VPS Hosting', 'Powerful and scalable enterprise solutions.', 270, 'Launch VPS'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE title = 'VPS Hosting');

-- Insert initial data into stats only if the table is empty
INSERT INTO stats (label, value)
SELECT 'Happy Customers', '10K+'
WHERE NOT EXISTS (SELECT 1 FROM stats);

INSERT INTO stats (label, value)
SELECT 'Uptime', '99.9%'
WHERE NOT EXISTS (SELECT 1 FROM stats WHERE label = 'Uptime');

INSERT INTO stats (label, value)
SELECT 'Support', '24/7'
WHERE NOT EXISTS (SELECT 1 FROM stats WHERE label = 'Support');

INSERT INTO stats (label, value)
SELECT 'Rating', '5★'
WHERE NOT EXISTS (SELECT 1 FROM stats WHERE label = 'Rating');

-- Insert initial data into testimonials only if the table is empty
INSERT INTO testimonials (name, review, rating)
SELECT 'Arjun Sharma', 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', 5
WHERE NOT EXISTS (SELECT 1 FROM testimonials);

INSERT INTO testimonials (name, review, rating)
SELECT 'Priya Patel', 'The domain registration was seamless and the pricing is very competitive for the Indian market.', 5
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name = 'Priya Patel');

INSERT INTO testimonials (name, review, rating)
SELECT 'Rohit Kumar', 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', 4
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name = 'Rohit Kumar');

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on new user creation in auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
