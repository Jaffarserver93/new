-- Create services table
CREATE TABLE services (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  cta TEXT NOT NULL
);

-- Insert sample services data
INSERT INTO services (title, description, price, cta) VALUES
('Domain Registration', 'Instant activation and easy management.', 299, 'Get Started'),
('Minecraft Hosting', '99.9% uptime guarantee for uninterrupted gaming.', 49, 'Choose Plan'),
('VPS Hosting', 'Powerful and scalable enterprise solutions.', 270, 'Launch VPS');

-- Create stats table
CREATE TABLE stats (
  id SERIAL PRIMARY KEY,
  label TEXT NOT NULL,
  value TEXT NOT NULL
);

-- Insert sample stats data
INSERT INTO stats (label, value) VALUES
('Happy Customers', '10K+'),
('Uptime', '99.9%'),
('Support', '24/7'),
('Rating', '5★');

-- Create testimonials table
CREATE TABLE testimonials (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  review TEXT NOT NULL,
  rating INTEGER NOT NULL
);

-- Insert sample testimonials data
INSERT INTO testimonials (name, review, rating) VALUES
('Arjun Sharma', 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', 5),
('Priya Patel', 'The domain registration was seamless and the pricing is very competitive for the Indian market.', 5),
('Rohit Kumar', 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', 4);

-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name TEXT,
  avatar_url TEXT
);

-- Function to automatically create a user profile on new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
