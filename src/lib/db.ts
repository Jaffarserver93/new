import { createClient } from '@supabase/supabase-js';
import type { Service, Stat, Testimonial } from '@/types';

// It's not recommended to keep credentials in the code.
// We will use environment variables to store them.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

function getSupabase() {
  if (supabaseUrl && supabaseAnonKey) {
    return createClient(supabaseUrl, supabaseAnonKey);
  }
  return null;
}

export async function getServices(): Promise<Service[]> {
  const mockServices: Service[] = [
    { title: 'Domain Registration', description: 'Instant activation and easy management.', price: 299, cta: 'Get Started' },
    { title: 'Minecraft Hosting', description: '99.9% uptime guarantee for uninterrupted gaming.', price: 49, cta: 'Choose Plan' },
    { title: 'VPS Hosting', description: 'Powerful and scalable enterprise solutions.', price: 270, cta: 'Launch VPS' },
  ];
  
  const supabase = getSupabase();
  if (!supabase) {
    console.log('Using mock services due to missing Supabase credentials.');
    return mockServices;
  }

  try {
    const { data, error } = await supabase.from('services').select('*');
    if (error) throw error;
    if (!data || data.length === 0) return mockServices;
    return data as Service[];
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
  
  const supabase = getSupabase();
  if (!supabase) {
    console.log('Using mock stats due to missing Supabase credentials.');
    return mockStats;
  }

  try {
    const { data, error } = await supabase.from('stats').select('*');
    if (error) throw error;
    if (!data || data.length === 0) return mockStats;
    return data as Stat[];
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

  const supabase = getSupabase();
  if (!supabase) {
    console.log('Using mock testimonials due to missing Supabase credentials.');
    return mockTestimonials;
  }

  try {
    const { data, error } = await supabase.from('testimonials').select('*');
    if (error) throw error;
    if (!data || data.length === 0) return mockTestimonials;
    return data as Testimonial[];
  } catch (error) {
    console.error('Failed to fetch testimonials:', error);
    return mockTestimonials;
  }
}
