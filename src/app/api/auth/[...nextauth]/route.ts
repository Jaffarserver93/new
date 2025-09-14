'use server';

import NextAuth from 'next-auth';
import Discord from 'next-auth/providers/discord';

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
    async signIn({ account, profile }) {
      if (account?.provider === 'discord' && profile) {
        try {
          // Check if profile.id exists
          if (!profile.id) {
            console.error('Discord profile ID is missing.');
            return false;
          }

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
          return true;
        } catch (error) {
          console.error('Error adding user to Discord server:', error);
          return false;
        }
      }
      return true;
    },
  },
});
