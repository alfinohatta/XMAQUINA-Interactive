import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import ThreeScene from '@/components/three-scene';

const HomeSection = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>
      <div className="absolute inset-0 z-[-1]">
        <div className="w-full h-full opacity-50">
           <ThreeScene isHero={true} />
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="bg-background/30 backdrop-blur-sm rounded-lg p-8 inline-block shadow-2xl shadow-accent/10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tight text-foreground">
            Own the Future.
            <br />
            <span className="text-accent">Invest in Robots.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground/90">
            XMAQUINA is the DePIN platform for tokenized autonomous robots.
            <br />
            Turn intelligent machines into public investment opportunities.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="shadow-lg shadow-accent/20">
              Explore Collections <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-background/50 backdrop-blur-sm">
              Watch Intro <PlayCircle className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
