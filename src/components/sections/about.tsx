import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Pioneering the Future of Autonomous Economies
            </h2>
            <p className="text-muted-foreground text-lg">
              XMAQUINA is at the forefront of the DePIN revolution, creating a decentralized platform where autonomous robots become valuable, tokenized assets. We are building the critical infrastructure to bridge the digital world of blockchain with the physical world of automation, enabling a new era of shared ownership and collaborative growth in the machine economy.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Our Mission</h3>
                  <p className="text-muted-foreground">To democratize access to the economic output of automation. We transform intelligent, revenue-generating machines into transparent, community-owned assets on the blockchain, empowering anyone to participate in the future of robotics.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Our Vision</h3>
                  <p className="text-muted-foreground">We envision a future where the productivity of autonomous systems creates widespread prosperity. Our open platform is designed to foster global innovation, accelerate the deployment of beneficial robotics, and ensure equitable growth for all stakeholders.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Our Philosophy</h3>
                  <p className="text-muted-foreground">We believe in transparency, decentralization, and alignment of incentives. By building on open protocols and empowering our community, we create a resilient and trustworthy ecosystem where technology serves humanity's collective interests.</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <Card className="overflow-hidden shadow-lg">
              <CardContent className="p-0">
                <Image
                  src="https://placehold.co/600x600.png"
                  alt="XMAQUINA team working on robotics"
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint="robotics futuristic"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
