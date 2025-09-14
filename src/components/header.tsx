'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cloud, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        isScrolled ? 'border-b border-border/40 bg-background/80 backdrop-blur-lg' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Cloud className="h-8 w-8 text-primary" />
          <div className="flex flex-col">
            <span className="text-xl font-bold font-headline">JXFRCloud™</span>
            <span className="hidden sm:block text-xs text-muted-foreground -mt-1">Premium Hosting Solutions</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-2">
          <NavContent />
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button>Login</Button>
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
                        <Link href={href} className="text-2xl font-bold tracking-tight transition-colors hover:text-primary">{label}</Link>
                    </DialogClose>
                  ))}
                </nav>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
