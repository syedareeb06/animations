import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <header className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Badge variant="outline">
              🚀 Launch Faster
              <ArrowUpRight />
            </Badge>
            <h1 className="font-heading my-4 text-4xl text-balance md:text-5xl lg:leading-14">
              All-in-One Platform for Managing Your SaaS
            </h1>
            <p className="text-muted-foreground mb-8 text-balance lg:text-lg">
              Streamline operations, track metrics, and scale your SaaS business with ease.
              Everything you need, in one powerful dashboard.
            </p>
            <div className="flex justify-center gap-2">
              <Button asChild>
                <Link href="#">Start Free Trial</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="#">Request a Demo</Link>
              </Button>
            </div>
          </header>
          <img
            src={sample3}
            alt="Dashboard interface of the SaaS platform"
            className="aspect-square w-full rounded-md object-cover"
          />
        </div>
      </div>
    </section>
  );
}
