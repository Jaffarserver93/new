import Link from 'next/link';
import { Cloud, Heart } from 'lucide-react';
import { DiscordIcon } from '@/components/icons/discord-icon';

export function Footer() {
  return (
    <footer id="contact" className="bg-background/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Cloud className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">JXFRCloud™</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium hosting solutions designed for Indian gamers and businesses.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#services" className="text-muted-foreground hover:text-foreground">Domain Registration</Link></li>
                <li><Link href="#services" className="text-muted-foreground hover:text-foreground">Minecraft Hosting</Link></li>
                <li><Link href="#services" className="text-muted-foreground hover:text-foreground">VPS Hosting</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Support Tickets</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Status Page</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Documentation</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p className="flex items-center gap-1.5">
            © 2024 JXFRCloud™. Made with <Heart className="h-4 w-4 text-accent fill-accent" /> for Indian Gamers.
          </p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
             <Link href="#" aria-label="Discord Server" className="text-muted-foreground hover:text-foreground">
                <DiscordIcon className="h-6 w-6" />
             </Link>
             <p>Powered by JXFR.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
