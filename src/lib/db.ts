import type { Service, Stat, Testimonial } from '@/types';
import { createClient } from '@supabase/supabase-js';
import type { User } from 'next-auth';

// Using mock data as we are not connected to a database.
// This avoids errors related to database connection issues.

export async function getServices(): Promise<Service[]> {
  const mockServices: Service[] = [
    { title: 'Domain Registration', description: 'Instant activation and easy management.', price: 299, cta: 'Get Started' },
    { title: 'Minecraft Hosting', description: '99.9% uptime guarantee for uninterrupted gaming.', price: 49, cta: 'Choose Plan' },
    { title: 'VPS Hosting', description: 'Powerful and scalable enterprise solutions.', price: 270, cta: 'Launch VPS' },
  ];
  
  return mockServices;
}

export async function getStats(): Promise<Stat[]> {
  const mockStats: Stat[] = [
    { label: 'Happy Customers', value: '10K+' },
    { label: 'Uptime', value: '99.9%' },
    { label: 'Support', value: '24/7' },
    { label: 'Rating', value: '5★' },
  ];

  return mockStats;
}

export async function getTestimonials(): Promise<Testimonial[]> {
    const mockTestimonials: Testimonial[] = [
    { name: 'Arjun Sharma', review: 'Blazing fast servers and top-notch support. My Minecraft server has never run better!', rating: 5 },
    { name: 'Priya Patel', review: 'The domain registration was seamless and the pricing is very competitive for the Indian market.', rating: 5 },
    { name: 'Rohit Kumar', review: 'I was looking for a reliable VPS and JXFRCloud delivered. The performance is excellent for my business.', rating: 4 },
  ];

  return mockTestimonials;
}

export async function upsertUser(user: User & { id: string }) {
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { error } = await supabaseAdmin
      .from('users')
      .upsert({
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
      });

    if (error) {
        throw new Error(`Error upserting user: ${error.message}`);
    }
}
