'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function signInWithDiscord() {
  const supabase = createClient();
  const origin = process.env.NEXT_PUBLIC_SITE_URL;

  if (!origin) {
    console.error('Missing NEXT_PUBLIC_SITE_URL environment variable');
    return;
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'discord',
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    console.error('Error signing in with Discord:', error);
    // You could redirect to an error page here
    return;
  }

  if (data.url) {
    redirect(data.url);
  }
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}
