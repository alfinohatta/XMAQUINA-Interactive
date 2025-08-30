import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase, Zap } from 'lucide-react';

const jobOpenings = [
  {
    title: 'Protocol Architect (Solidity/Rust)',
    location: 'Remote-First',
    type: 'Full-Time',
    description: 'Be the architect of our decentralized future. Design, implement, and optimize the smart contracts that power the XMAQUINA machine economy. Deep expertise in EVM and a passion for mechanism design are essential.',
  },
  {
    title: 'Robotics & IoT Integration Engineer',
    location: 'Global / Remote',
    type: 'Full-Time',
    description: 'Bridge the physical and digital worlds. You will develop the software and hardware interfaces to securely connect diverse robotic fleets to our decentralized network, ensuring seamless data flow and operational integrity.',
  },
  {
    title: 'Senior Frontend Engineer (Next.js/Three.js)',
    location: 'Remote',
    type: 'Full-Time',
    description: 'Craft the window into the machine economy. Build a stunning, intuitive, and data-rich user experience that visualizes complex on-chain data and brings the world of tokenized robotics to life for our users.',
  },
  {
    title: 'Head of Ecosystem Growth',
    location: 'Remote',
    type: 'Full-Time',
    description: 'Lead the charge in building our global community. You will forge strategic partnerships with hardware manufacturers, fleet operators, and institutional investors to expand the XMAQUINA network.',
  },
];

const CareersSection = () => {
  return (
    <section id="careers" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Join Our Mission</h2>
          <p className="text-muted-foreground text-lg mt-4">
            We are assembling a team of pioneers to build the infrastructure for the next generation of autonomous economies. If you are driven by complex challenges and inspired by the potential of decentralized technology, we want to hear from you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {jobOpenings.map((job, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</span>
                  <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {job.type}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{job.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button>
                  <Zap className="mr-2 h-4 w-4" /> Apply Now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
