import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = createClient();
    const {
      data: { session },
      error,
    } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(`${origin}/auth/auth-code-error`);
    }

    if (session) {
      // --- Join Discord Server ---
      if (
        process.env.DISCORD_BOT_TOKEN &&
        process.env.DISCORD_SERVER_ID &&
        session.provider_token
      ) {
        try {
          await fetch(
            `https://discord.com/api/guilds/${process.env.DISCORD_SERVER_ID}/members/${session.user.id}`,
            {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
              },
              body: JSON.stringify({
                access_token: session.provider_token,
              }),
            }
          );
        } catch (e) {
          console.error('Failed to add user to Discord server', e);
        }
      }

      // --- Upsert User to DB ---
      if (
        process.env.SUPABASE_SERVICE_ROLE_KEY &&
        process.env.NEXT_PUBLIC_SUPABASE_URL
      ) {
        try {
          // Use service role client to upsert user
          const adminSupabase = createClient();
          const { error: upsertError } = await adminSupabase
            .from('users')
            .upsert({
              id: session.user.id,
              name: session.user.user_metadata.full_name,
              email: session.user.email,
              image: session.user.user_metadata.avatar_url,
            });

          if (upsertError) {
            console.error('Error upserting user:', upsertError.message);
          }
        } catch (e) {
          console.error('Exception during user upsert:', e);
        }
      }
    }
  }

  // return the user to an success page
  return NextResponse.redirect(`${origin}${next}`);
}
