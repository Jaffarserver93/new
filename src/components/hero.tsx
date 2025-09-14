'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DomainSuggester } from '@/components/domain-suggester';
import { DiscordIcon } from './icons/discord-icon';
import { Gamepad2, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

export function Hero({ user }: { user?: User | null }) {
  const supabase = createClient();

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'discord',
      options: {
        redirectTo: `${location.origin}/api/auth/callback`,
      },
    });
  };

  return (
    <section id="hero" className="relative text-center py-20 sm:py-32 lg:py-40">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl font-headline bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
          Power Your Digital Dreams
        </h1>
        <p className="mt-6 text-lg max-w-3xl mx-auto text-muted-foreground sm:text-xl">
          Premium domain registration, blazing-fast Minecraft hosting, and enterprise VPS solutions designed for Indian users.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-purple-gradient font-bold text-lg h-14 px-8 transition-transform hover:scale-105 w-full sm:w-auto group">
            <Link href="#services">
              <Gamepad2 className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
              Start Hosting
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          {!user && (
            <Button variant="outline" size="lg" onClick={handleLogin} className="h-14 px-8 text-lg w-full sm:w-auto">
                <DiscordIcon className="h-6 w-6 mr-2" />
                Login with Discord
            </Button>
          )}
        </div>
        <DomainSuggester />
      </div>
    </section>
  );
}
