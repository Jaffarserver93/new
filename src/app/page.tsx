import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Stats } from '@/components/stats';
import { Testimonials } from '@/components/testimonials';
import { Cta } from '@/components/cta';
import { Footer } from '@/components/footer';
import { Features } from '@/components/features';
import { getServices, getStats, getTestimonials } from '@/lib/db';
import { auth } from '@/app/api/auth/[...nextauth]/route';


export default async function Home() {
  const session = await auth();

  const [services, stats, testimonials] = await Promise.all([
    getServices(),
    getStats(),
    getTestimonials(),
  ]);

  return (
    <div className="flex flex-col min-h-screen gradient-background">
      <Header user={session?.user} />
      <main className="flex-1">
        <Hero user={session?.user} />
        <Services services={services} />
        <Stats stats={stats} />
        <Features />
        <Testimonials testimonials={testimonials} />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
