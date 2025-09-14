
import NextAuth from 'next-auth';
import Discord from 'next-auth/providers/discord';
import { upsertUser } from './lib/db';

const scopes = ['identify', 'email', 'guilds.join'];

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
      if (account?.provider === 'discord' && profile && user.id) {
        try {
          // Add user to Discord server
          if (process.env.DISCORD_BOT_TOKEN && process.env.DISCORD_SERVER_ID) {
            await fetch(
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
          }

          // Save user to database
          await upsertUser({
              id: profile.id as string,
              name: user.name,
              email: user.email,
              image: user.image,
          });

        } catch (error) {
          console.error('Error during sign in callback:', error);
          // Allow sign-in even if DB write or Discord join fails, but log the error.
        }
      }
      return true; // Always allow sign-in
    },
  },
});
