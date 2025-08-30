import React from 'react';
import Image from 'next/image';

const partners = [
  { name: 'Future Robotics', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'Innovate Corp', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'Decentralized Ventures', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'Automaton AI', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'Blockchain Capital', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
  { name: 'Quantum Leap Tech', logo: 'https://placehold.co/150x50.png', hint: 'company logo' },
];

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Trusted Partners</h2>
          <p className="text-muted-foreground text-lg mt-4">
            We collaborate with industry leaders in robotics, AI, and blockchain to build a robust and secure ecosystem for the future of automation.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {partners.map((partner, index) => (
            <div key={index} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={150}
                height={50}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
