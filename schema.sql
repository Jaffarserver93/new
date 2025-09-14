CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description VARCHAR(255) NOT NULL,
  price INT NOT NULL,
  cta VARCHAR(255) NOT NULL
);

CREATE TABLE stats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(255) NOT NULL,
  value VARCHAR(255) NOT NULL
);

CREATE TABLE testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  review TEXT NOT NULL,
  rating INT NOT NULL
);

INSERT INTO services (title, description, price, cta) VALUES
('Domain Registration', 'Instant activation and easy management.', 299, 'Get Started'),
('Minecraft Hosting', '99.9% uptime guarantee for uninterrupted gaming.', 49, 'Choose Plan'),
('VPS Hosting', 'Powerful and scalable enterprise solutions.', 270, 'Launch VPS');

INSERT INTO stats (label, value) VALUES
('Happy Customers', '10K+'),
('Uptime', '99.9%'),
('Support', '24/7'),
('Rating', '5★');

INSERT INTO testimonials (name, review, rating) VALUES
('Arjun Sharma', 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', 5),
('Priya Patel', 'The domain registration was seamless and the pricing is very competitive for the Indian market.', 5),
('Rohit Kumar', 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', 4);
