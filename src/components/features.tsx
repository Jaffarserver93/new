import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, Sun, Moon } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

const features = [
  {
    icon: <Sun className="h-8 w-8 text-accent" />,
    title: 'Light Mode',
    description: 'A clean and bright interface, perfect for daytime use and well-lit environments.',
  },
  {
    icon: <Moon className="h-8 w-8 text-accent" />,
    title: 'Dark Mode',
    description: 'A sleek, eye-friendly interface that reduces strain in low-light conditions.',
  },
  {
    icon: <Palette className="h-8 w-8 text-accent" />,
    title: 'System Preference',
    description: 'Automatically syncs with your device’s theme for a seamless experience.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline">
            Customize Your Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose a theme that suits your style. Switch between light, dark, or system default at any time.
          </p>
          <div className="mt-8 flex justify-center">
             <ModeToggle />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="glass-card flex flex-col transition-all duration-300 hover:scale-105 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="flex-row items-center gap-4">
                {feature.icon}
                <CardTitle className="text-2xl font-bold font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
