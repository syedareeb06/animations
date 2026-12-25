import sample3 from '../../assets/sample-3.jpeg';
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-10 lg:py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="rounded-2xl bg-gradient-to-r bg-cover bg-bottom px-8 py-10 md:px-16 md:py-20" style={{ backgroundImage: `url(${sample3})` }}>
          <header className="mb-8 max-w-2xl space-y-4">
            <h2 className="font-heading text-4xl leading-10 text-black lg:text-4xl">
              Benefit up to 33% when connecting to Sentium for 4 months or more
            </h2>
            <p className="text-lg text-black/60">
              Register and start using our cloud solutions today
            </p>
          </header>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
