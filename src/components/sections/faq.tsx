import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'What is DePIN and how does it relate to robotics?',
    answer: 'DePIN stands for Decentralized Physical Infrastructure Networks. It uses blockchain technology and token incentives to build and maintain real-world hardware infrastructure. At XMAQUINA, we apply this model to networks of autonomous robots, allowing anyone to co-own and profit from the physical work they perform.',
  },
  {
    question: 'How exactly is revenue generated and distributed to token holders?',
    answer: 'Revenue is generated from the real-world tasks the robots perform, such as delivery fees, service charges, or data collection. This revenue is collected, processed through our secure smart contracts, and then distributed on-chain to token holders proportional to the amount of the collection they own. This ensures transparent, automated, and timely payouts.',
  },
  {
    question: 'What are the risks involved and how are they mitigated?',
    answer: 'All investments carry risk. At XMAQUINA, we mitigate this by sourcing high-quality, insured robotic hardware and partnering with professional fleet operators for maintenance and security. While on-chain operations are highly secure, risks related to hardware malfunction or market demand for the robots\' services still exist.',
  },
  {
    question: 'What makes a robot eligible for tokenization on XMAQUINA?',
    answer: 'A robot must be autonomous, capable of generating verifiable revenue, and connect securely to our network to provide real-time operational data. We focus on high-utility robots in sectors like logistics, agriculture, security, and industrial automation to ensure strong potential for returns and long-term value.',
  },
  {
    question: 'How is the value of a robot collection determined?',
    answer: 'The initial value is based on the hardware cost, setup, and projected operational revenue. Over time, the value is influenced by its real-world performance, market demand for its services, and the overall growth of the XMAQUINA network. All performance data is transparently available for investors to analyze.',
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg mt-4">
            Have questions? We have answers. Here are some of the most common inquiries we receive.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
