import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Cadet',
    price: 'Free',
    description: 'Perfect for newcomers to explore the world of tokenized robotics and decentralized physical infrastructure.',
    features: [
      'Access to public robot collections',
      'Basic performance analytics dashboard',
      'Community forum access',
      'Bi-weekly newsletter with market insights',
    ],
    isFeatured: false,
  },
  {
    name: 'Commander',
    price: '$79',
    price_period: '/ month',
    description: 'For serious investors who need advanced tools and priority access to scale their portfolio.',
    features: [
      'Everything in Cadet, plus:',
      '48-hour priority access to new fleet offerings',
      'Advanced portfolio analytics & yield projection',
      'Real-time on-chain performance data',
      'Direct-line priority support',
    ],
    isFeatured: true,
  },
  {
    name: 'Fleet Admiral',
    price: 'Custom',
    description: 'For enterprises and institutions tokenizing or managing large-scale robotic fleets.',
    features: [
      'Everything in Commander, plus:',
      'White-label platform solutions',
      'Custom smart contract development',
      'Full API access for custom integrations',
      'Dedicated fleet management console',
      '24/7 dedicated technical account manager',
    ],
    isFeatured: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Find Your Command Center</h2>
          <p className="text-muted-foreground text-lg mt-4">
            From individual enthusiasts to large-scale enterprises, our tiered plans provide the tools you need to command your stake in the autonomous future.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={tier.isFeatured ? 'border-accent shadow-accent/20 shadow-lg' : ''}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="text-4xl font-bold pt-4">
                  {tier.price}
                  {tier.price_period && <span className="text-lg font-normal text-muted-foreground">{tier.price_period}</span>}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.name === 'Fleet Admiral' ? 'Contact Sales' : 'Select Plan'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
