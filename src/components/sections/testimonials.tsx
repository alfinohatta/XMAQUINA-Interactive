import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Alexandra Chen',
    title: 'Early Investor',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'woman portrait',
    quote: 'XMAQUINA has completely changed my perspective on investing. I now own a piece of a fleet of delivery robots, and watching my earnings grow in real-time is incredible. It feels like investing in the actual future.',
  },
  {
    name: 'David Rodriguez',
    title: 'Robotics Fleet Operator',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'man portrait',
    quote: 'Tokenizing our new line of agricultural drones with XMAQUINA allowed us to scale our operations faster than we ever thought possible. The platform is seamless, and the community funding model is a game-changer.',
  },
  {
    name: 'Sophia Williams',
    title: 'DeFi Analyst',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'woman smiling',
    quote: 'The level of on-chain transparency XMAQUINA provides for real-world assets is unprecedented. It\'s the most legitimate and well-executed DePIN project I\'ve seen, bridging the gap between digital finance and physical infrastructure.',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Community is Saying</h2>
          <p className="text-muted-foreground text-lg mt-4">
            Hear from the investors and partners who are building the future with us.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/1 lg:basis-1/1">
                <div className="p-1">
                  <Card className="bg-background">
                    <CardContent className="p-8 text-center flex flex-col items-center">
                      <p className="text-lg italic text-foreground mb-6">"{testimonial.quote}"</p>
                      <Avatar className="h-16 w-16 mb-4">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                      <p className="text-muted-foreground">{testimonial.title}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
