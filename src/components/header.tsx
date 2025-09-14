'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cloud, Menu, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ user }: { user?: User | null }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'discord',
      options: {
        redirectTo: `${location.origin}/api/auth/callback`,
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  const UserMenu = () => {
    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src={user.user_metadata.avatar_url}
                  alt={user.user_metadata.full_name}
                />
                <AvatarFallback>
                  {user.user_metadata.full_name
                    ?.split(' ')
                    .map((n: string) => n[0])
                    .join('') || <UserIcon />}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {user.user_metadata.full_name}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
    return <Button onClick={handleLogin}>Login</Button>;
  };

  const NavContent = () => (
    <>
      {navLinks.map(({ href, label }) => (
        <Button key={label} variant="ghost" asChild className="text-base">
          <Link href={href}>{label}</Link>
        </Button>
      ))}
    </>
  );

  return (
    <header
      id="home"
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'border-b border-border/40 bg-background/80 backdrop-blur-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Cloud className="h-8 w-8 text-primary" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-headline">JXFRCloud™</span>
            <span className="hidden sm:block text-xs text-muted-foreground -mt-1">
              Premium Hosting Solutions
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <NavContent />
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <div className="hidden md:flex">
            <UserMenu />
          </div>
          <div className="md:hidden">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card w-auto max-w-[calc(100vw-2rem)] sm:max-w-md rounded-2xl">
                <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
                <nav className="flex flex-col items-center gap-6 py-8">
                  {navLinks.map(({ href, label }) => (
                    <DialogClose key={label} asChild>
                      <Link
                        href={href}
                        className="text-2xl font-bold tracking-tight transition-colors hover:text-primary"
                      >
                        {label}
                      </Link>
                    </DialogClose>
                  ))}
                  <DialogClose asChild>
                    <UserMenu />
                  </DialogClose>
                </nav>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
