import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Gamepad2, ArrowRight } from 'lucide-react';

export function Cta() {
  return (
    <section id="cta" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline">
          Ready to Get Started?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Join thousands of creators and businesses powering their digital dreams with JXFRCloud™.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button asChild size="lg" className="bg-red-gradient font-bold text-lg transition-transform hover:scale-105 w-full sm:w-auto group">
            <Link href="#hero">
              <Globe className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
              Register Domain
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" className="bg-purple-gradient font-bold text-lg transition-transform hover:scale-105 w-full sm:w-auto group">
            <Link href="#services">
               <Gamepad2 className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
              Start Hosting
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
