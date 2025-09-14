import mysql from 'mysql2/promise';
import type { Service, Stat, Testimonial } from '@/types';

// It's not recommended to keep credentials in the code.
// We will use environment variables to store them.
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000, // 10 seconds
};

async function getDbConnection() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.connect();
    return connection;
  } catch (error) {
    console.error('Failed to connect to the database:', error);
    return null;
  }
}

export async function getServices(): Promise<Service[]> {
  const mockServices: Service[] = [
    { title: 'Domain Registration', description: 'Instant activation and easy management.', price: 299, cta: 'Get Started' },
    { title: 'Minecraft Hosting', description: '99.9% uptime guarantee for uninterrupted gaming.', price: 49, cta: 'Choose Plan' },
    { title: 'VPS Hosting', description: 'Powerful and scalable enterprise solutions.', price: 270, cta: 'Launch VPS' },
  ];
  
  const connection = await getDbConnection();
  if (!connection) {
    console.log('Using mock services due to database connection failure.');
    return mockServices;
  }

  try {
    const [rows] = await connection.query('SELECT title, description, price, cta FROM services');
    if ((rows as any[]).length === 0) return mockServices;
    return rows as Service[];
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return mockServices;
  } finally {
    await connection.end();
  }
}

export async function getStats(): Promise<Stat[]> {
  const mockStats: Stat[] = [
    { label: 'Happy Customers', value: '10K+' },
    { label: 'Uptime', value: '99.9%' },
    { label: 'Support', value: '24/7' },
    { label: 'Rating', value: '5★' },
  ];
  
  const connection = await getDbConnection();
  if (!connection) {
    console.log('Using mock stats due to database connection failure.');
    return mockStats;
  }

  try {
    const [rows] = await connection.query('SELECT label, value FROM stats');
    if ((rows as any[]).length === 0) return mockStats;
    return rows as Stat[];
  } catch (error) {
    console.error('Failed to fetch stats:', error);
    return mockStats;
  } finally {
    await connection.end();
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
    const mockTestimonials: Testimonial[] = [
    { name: 'Arjun Sharma', review: 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', rating: 5 },
    { name: 'Priya Patel', review: 'The domain registration was seamless and the pricing is very competitive for the Indian market.', rating: 5 },
    { name: 'Rohit Kumar', review: 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', rating: 4 },
  ];

  const connection = await getDbConnection();
  if (!connection) {
    console.log('Using mock testimonials due to database connection failure.');
    return mockTestimonials;
  }

  try {
    const [rows] = await connection.query('SELECT name, review, rating FROM testimonials');
    if ((rows as any[]).length === 0) return mockTestimonials;
    return rows as Testimonial[];
  } catch (error) {
    console.error('Failed to fetch testimonials:', error);
    return mockTestimonials;
  } finally {
    if (connection) await connection.end();
  }
}
