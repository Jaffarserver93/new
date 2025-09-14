'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cloud, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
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
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col p-6 pt-12">
                  <nav className="flex flex-col items-start gap-4">
                    {navLinks.map(({ href, label }) => (
                      <SheetClose key={label} asChild>
                         <Link href={href} className="text-2xl font-medium">{label}</Link>
                      </SheetClose>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
