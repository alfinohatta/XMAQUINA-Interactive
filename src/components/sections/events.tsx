import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Genesis Fleet Drop: Logistics & Delivery Bots',
    date: 'December 1, 2024',
    time: '9:00 AM PST',
    description: 'Be part of history as we launch our very first robot fleet on the XMAQUINA platform. Early participants get bonus yield incentives.',
  },
  {
    title: 'DePIN Global Conference 2025',
    date: 'January 20-22, 2025',
    time: 'All Day Event',
    description: 'Join us at the largest DePIN conference in the world. Our CEO will be giving a keynote on the future of tokenized robotics.',
  },
  {
    title: 'Developer Workshop: Building on XMAQUINA',
    date: 'February 10, 2025',
    time: '1:00 PM EST',
    description: 'A technical deep-dive for developers wanting to integrate their hardware or build applications on our open-source protocol.',
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Join Us at Our Next Event</h2>
          <p className="text-muted-foreground text-lg mt-4">
            Connect with the XMAQUINA team, learn more about our technology, and discover how you can participate in the future of the autonomous economy.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <div className="text-sm text-muted-foreground pt-2 space-y-1">
                  <p className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {event.date}</p>
                  <p className="flex items-center gap-2"><Clock className="h-4 w-4" /> {event.time}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="outline">
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
