import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send, Rocket, Handshake } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Connect with the Future</h2>
          <p className="text-muted-foreground text-lg mt-4">
            Whether you are a visionary investor, a hardware partner, or a future team member, our doors are open. Let's build the autonomous economy together.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Direct Message</CardTitle>
              <CardDescription>Send us a secure message and our team will respond within 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full Name" />
                  <Input type="email" placeholder="Email Address" />
                </div>
                <Input placeholder="Subject" />
                <Textarea placeholder="How can we help you?" rows={5} />
                <Button type="submit" className="w-full">
                  <Send className="mr-2 h-4 w-4" /> Transmit Message
                </Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-8 flex flex-col justify-center">
            <div>
              <h3 className="text-2xl font-semibold font-headline mb-4">Contact Channels</h3>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-start gap-3">
                  <Handshake className="h-5 w-5 text-accent mt-1" />
                  <span>
                    <span className="text-foreground font-semibold block">Partnerships:</span>
                    <a href="mailto:partners@xmaquina.com" className="hover:text-accent">partners@xmaquina.com</a>
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-accent mt-1" />
                  <span>
                    <span className="text-foreground font-semibold block">General Inquiries:</span>
                    <a href="mailto:inquiries@xmaquina.com" className="hover:text-accent">inquiries@xmaquina.com</a>
                  </span>
                </p>
                 <p className="flex items-start gap-3">
                  <Rocket className="h-5 w-5 text-accent mt-1" />
                   <span>
                    <span className="text-foreground font-semibold block">Careers:</span>
                    <a href="mailto:careers@xmaquina.com" className="hover:text-accent">careers@xmaquina.com</a>
                  </span>
                </p>
              </div>
            </div>
             <div>
              <h3 className="text-2xl font-semibold font-headline mb-4">Our Headquarters</h3>
               <p className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-accent mt-1" />
                <span>42 Tech Hub, Innovation City, 98765<br/>Global Operations, Remote-First</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
