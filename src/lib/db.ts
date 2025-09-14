import mysql from 'mysql2/promise';
import type { Service, Stat, Testimonial } from '@/types';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function getServices(): Promise<Service[]> {
  const mockServices: Service[] = [
    { title: 'Domain Registration', description: 'Instant activation and easy management.', price: 299, cta: 'Get Started' },
    { title: 'Minecraft Hosting', description: '99.9% uptime guarantee for uninterrupted gaming.', price: 49, cta: 'Choose Plan' },
    { title: 'VPS Hosting', description: 'Powerful and scalable enterprise solutions.', price: 270, cta: 'Launch VPS' },
  ];
  try {
    const [rows] = await pool.query('SELECT title, description, price, cta FROM services');
    if ((rows as any[]).length === 0) return mockServices;
    return rows as Service[];
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return mockServices;
  }
}

export async function getStats(): Promise<Stat[]> {
  const mockStats: Stat[] = [
    { label: 'Happy Customers', value: '10K+' },
    { label: 'Uptime', value: '99.9%' },
    { label: 'Support', value: '24/7' },
    { label: 'Rating', value: '5★' },
  ];
  try {
    const [rows] = await pool.query('SELECT label, value FROM stats');
    if ((rows as any[]).length === 0) return mockStats;
    return rows as Stat[];
  } catch (error) {
    console.error('Failed to fetch stats:', error);
    return mockStats;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
    const mockTestimonials: Testimonial[] = [
    { name: 'Arjun Sharma', review: 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', rating: 5 },
    { name: 'Priya Patel', review: 'The domain registration was seamless and the pricing is very competitive for the Indian market.', rating: 5 },
    { name: 'Rohit Kumar', review: 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', rating: 4 },
  ];
  try {
    const [rows] = await pool.query('SELECT name, review, rating FROM testimonials');
    if ((rows as any[]).length === 0) return mockTestimonials;
    return rows as Testimonial[];
  } catch (error) {
    console.error('Failed to fetch testimonials:', error);
    return mockTestimonials;
  }
}
