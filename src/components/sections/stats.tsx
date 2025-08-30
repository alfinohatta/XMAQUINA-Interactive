import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Bot, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Value Locked',
    value: '$12.8M',
    icon: <DollarSign className="h-8 w-8 text-accent" />,
    description: 'Across all robot collections.',
  },
  {
    title: 'Active Robots',
    value: '1,420',
    icon: <Bot className="h-8 w-8 text-accent" />,
    description: 'Currently deployed and earning.',
  },
  {
    title: 'Token Holders',
    value: '5,683',
    icon: <Users className="h-8 w-8 text-accent" />,
    description: 'Investors in the XMAQUINA ecosystem.',
  },
  {
    title: 'Avg. Annual Yield',
    value: '14.2%',
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    description: 'Based on last quarter performance.',
  },
];

const StatsSection = () => {
  return (
    <section id="stats" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground pt-1">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
