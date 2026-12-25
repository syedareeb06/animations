import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import Image from "next/image";
import { ChevronRight, SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CTASection() {
  return (
    <section className="py-10 lg:py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-4 flex justify-center">
          <Badge variant="secondary">Get Started</Badge>
        </div>

        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="font-heading mb-6 text-4xl text-balance lg:text-5xl lg:leading-14">
            Your Vistaing journey starts <span className="font-serif italic">right now</span>
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl text-balance">
            Book a free 30 min call and see how we turn property views into serious buyers
          </p>
        </div>

        {/* CTA Button */}
        <div className="mb-16 flex justify-center">
          <Button size="lg" className="rounded-full">
            <SendIcon />
            Get Started
          </Button>
        </div>

        {/* Property Images Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src={sample3}
              alt="Modern mountain house with stone and glass exterior"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src={sample4}
              alt="Dubai skyline at sunset with luxury properties"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src={sample5}
              alt="Modern waterfront property with palm trees"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
