
import NextAuth from 'next-auth';
import Discord from 'next-auth/providers/discord';
import { createClient } from '@supabase/supabase-js';

const scopes = ['identify', 'email', 'guilds.join'];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
      authorization: { params: { scope: scopes.join(' ') } },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'discord' && profile) {
        try {
          // Add user to Discord server
          if (process.env.DISCORD_BOT_TOKEN && process.env.DISCORD_SERVER_ID) {
            const response = await fetch(
              `https://discord.com/api/guilds/${process.env.DISCORD_SERVER_ID}/members/${profile.id}`,
              {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                },
                body: JSON.stringify({
                  access_token: account.access_token,
                }),
              }
            );
            if (!response.ok) {
              console.error('Failed to add user to Discord server:', await response.json());
              // We won't block sign-in if this fails, just log it.
            }
          }
          
          return true; // Allow sign-in regardless of database operation
        } catch (error) {
          console.error('Error during sign in callback:', error);
          return false; // Block sign-in on unexpected error
        }
      }
      return true;
    },
  },
});
