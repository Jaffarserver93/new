import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Stats } from '@/components/stats';
import { Testimonials } from '@/components/testimonials';
import { Cta } from '@/components/cta';
import { Footer } from '@/components/footer';
import { getServices, getStats, getTestimonials } from '@/lib/db';

export default async function Home() {
  const [services, stats, testimonials] = await Promise.all([
    getServices(),
    getStats(),
    getTestimonials(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(circle_at_top_left,#9D4EDD30,transparent_30%),radial-gradient(circle_at_bottom_right,#F7258520,transparent_30%)]"></div>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services services={services} />
        <Stats stats={stats} />
        <Testimonials testimonials={testimonials} />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
