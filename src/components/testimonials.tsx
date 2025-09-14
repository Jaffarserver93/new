import type { Testimonial } from '@/types';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'
        }`}
      />
    ))}
  </div>
);

const testimonialAvatars: { [key: string]: string } = {
  'Arjun Sharma': PlaceHolderImages.find(p => p.id === 'testimonial-arjun')?.imageUrl || '',
  'Priya Patel': PlaceHolderImages.find(p => p.id === 'testimonial-priya')?.imageUrl || '',
  'Rohit Kumar': PlaceHolderImages.find(p => p.id === 'testimonial-rohit')?.imageUrl || '',
};


export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline">
            Loved by Creators
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="glass-card flex flex-col justify-between">
              <CardContent className="p-6">
                <StarRating rating={testimonial.rating} />
                <p className="mt-4 text-foreground/90 italic">"{testimonial.review}"</p>
              </CardContent>
              <div className="p-6 pt-0 flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonialAvatars[testimonial.name]} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
