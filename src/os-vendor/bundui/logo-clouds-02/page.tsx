import { MarqueeEffect } from "@/components/marquee-effect";

const BRANDS = ["OpenAI", "Copilot", "DeepSeek", "Gemini", "Grok", "Lovable"];

export default function LogoClouds() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-3xl px-4">
        <MarqueeEffect gap={28}>
          {BRANDS.map((name) => (
            <span key={name} className="inline-flex items-center rounded-full border border-border bg-muted/60 px-4 py-1.5 text-sm font-semibold tracking-tight text-foreground">
              {name}
            </span>
          ))}
        </MarqueeEffect>
      </div>
    </section>
  );
}
