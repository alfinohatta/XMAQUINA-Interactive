import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const robotCollections = [
  {
    title: 'Logistics & Delivery Bots',
    description: 'Autonomous robots revolutionizing supply chain and last-mile delivery services.',
    image: 'https://placehold.co/600x400.png',
    hint: 'delivery robot',
    status: 'Live',
  },
  {
    title: 'Agricultural Drones',
    description: 'Smart drones for crop monitoring, spraying, and maximizing farm yields.',
    image: 'https://placehold.co/600x400.png',
    hint: 'agricultural drone',
    status: 'Live',
  },
  {
    title: 'Security Patrol Units',
    description: 'Automated surveillance and patrol robots ensuring safety in commercial and private spaces.',
    image: 'https://placehold.co/600x400.png',
    hint: 'security robot',
    status: 'Accepting Deposits',
  },
  {
    title: 'Industrial Automation Arms',
    description: 'High-precision robotic arms for manufacturing, assembly, and quality control.',
    image: 'https://placehold.co/600x400.png',
    hint: 'robotic arm',
    status: 'Coming Soon',
  },
];

const CollectionsSection = () => {
  return (
    <section id="collections" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Explore Robot Collections</h2>
          <p className="text-muted-foreground text-lg mt-4">
            Invest in diverse fleets of autonomous machines across various high-growth industries. Each collection represents a unique opportunity to share in the revenues of a real-world robotics venture.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {robotCollections.map((collection, index) => (
            <Card key={index} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardContent className="p-0 relative">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                  data-ai-hint={collection.hint}
                />
                <Badge 
                  variant={collection.status === 'Live' ? 'default' : 'secondary'} 
                  className="absolute top-4 right-4 bg-primary/80 text-primary-foreground backdrop-blur-sm"
                >
                  {collection.status}
                </Badge>
              </CardContent>
              <CardHeader>
                <CardTitle>{collection.title}</CardTitle>
                <CardDescription>{collection.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
