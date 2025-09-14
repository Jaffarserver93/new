import type { Service } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Server, Database } from 'lucide-react';
import Link from 'next/link';

interface ServicesProps {
  services: Service[];
}

const serviceIcons: { [key: string]: React.ReactNode } = {
  'Domain Registration': <Globe className="h-8 w-8 text-accent" />,
  'Minecraft Hosting': <Server className="h-8 w-8 text-accent" />,
  'VPS Hosting': <Database className="h-8 w-8 text-accent" />,
};

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-20 sm:py-32 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to power your projects, from gaming servers to enterprise applications.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="glass-card flex flex-col transition-all duration-300 hover:scale-105 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="flex-row items-center gap-4">
                {serviceIcons[service.title] || <Globe className="h-8 w-8 text-accent" />}
                <CardTitle className="text-2xl font-bold font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter className="flex flex-col sm:flex-row items-center justify-between">
                <p className="text-3xl font-bold">
                  ₹{service.price}
                  <span className="text-sm font-normal text-muted-foreground">/mo</span>
                </p>
                <Button asChild className="bg-purple-gradient mt-4 sm:mt-0 font-semibold transition-transform hover:scale-105">
                  <Link href="#">{service.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
