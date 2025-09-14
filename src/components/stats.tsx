import type { Stat } from '@/types';

interface StatsProps {
  stats: Stat[];
}

export function Stats({ stats }: StatsProps) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-lg gradient-border">
                <p className="text-4xl sm:text-5xl font-extrabold text-primary font-headline">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
