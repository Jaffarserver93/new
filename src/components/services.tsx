import type { Service } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Server, Database, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ServicesProps {
  services: Service[];
}

const serviceDetails: { [key: string]: { icon: React.ReactNode, features: string[], buttonClass: string } } = {
  'Domain Registration': {
    icon: <Globe className="w-8 h-8 text-white" />,
    features: [
      'Instant Domain Activation',
      'Free DNS Management',
      'Domain Privacy Protection',
    ],
    buttonClass: 'bg-red-gradient'
  },
  'Minecraft Hosting': {
    icon: <Server className="w-8 h-8 text-white" />,
    features: [
      'Indian Server Locations',
      '99.9% Uptime Guarantee',
      '24/7 Premium Support',
    ],
    buttonClass: 'bg-purple-gradient'
  },
  'VPS Hosting': {
    icon: <Database className="w-8 h-8 text-white" />,
    features: [
      'V4 Processors',
      'NVMe SSD Storage',
      'Instant Deployment',
    ],
    buttonClass: 'bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 shadow-lg shadow-orange-500/25'
  },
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const details = serviceDetails[service.title] || { 
              icon: <Globe className="h-8 w-8 text-white" />, 
              features: [], 
              buttonClass: 'bg-purple-gradient'
            };
            return (
              <Card key={service.title} className="glass-card p-2 rounded-3xl group hover:scale-105 transition-all duration-500 border hover:border-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/25 animate-pulse">
                    {details.icon}
                  </div>
                  <h3 className="text-3xl font-bold font-headline mb-4">{service.title}</h3>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {details.features.map(feature => (
                      <li key={feature} className="flex items-center text-muted-foreground text-base">
                        <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={`${details.buttonClass} w-full font-semibold text-lg py-6 rounded-xl transition-transform hover:scale-105 group`}>
                    <Link href="#">
                      {service.cta}
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
