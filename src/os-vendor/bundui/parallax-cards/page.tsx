"use client";

import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { useRef } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { useScroll } from "motion/react";

import { Button } from "@/components/ui/button";
import ParallaxCardEffect from "./parallax-card-effect";
import { cn } from "@/lib/utils";

const cardItems = [
  {
    title: "Urban Reflections",
    description:
      "An exploration of how cities shape our perception of light, shadow, and movement. Each frame reflects the rhythm of everyday urban life.",
    src: __s3,
    className: "bg-red-200 dark:bg-red-900"
  },
  {
    title: "Wilderness Silence",
    description:
      "A visual journey into untouched landscapes where silence becomes the most powerful storyteller.",
    src: __s4,
    className: "bg-green-200 dark:bg-green-900"
  },
  {
    title: "Ocean Whispers",
    description:
      "Capturing the ever-changing moods of the sea, from calm horizons to raging storms that leave a timeless imprint.",
    src: __s5,
    className: "bg-orange-200 dark:bg-orange-900"
  },
  {
    title: "Desert Dreams",
    description:
      "Through vast emptiness and shifting sands, this project highlights the fragile beauty of desert environments.",
    src: __s6,
    className: "bg-indigo-200 dark:bg-indigo-900"
  },
  {
    title: "Mountain Echoes",
    description:
      "The monumental presence of mountains and their interplay with light and atmosphere form the essence of this series.",
    src: __s3,
    className: "bg-purple-200 dark:bg-purple-900"
  }
];

export type CardItemType = (typeof cardItems)[number];

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const ParallaxCardItem = ({ item, id }: { item: CardItemType; id: number }) => {
    const targetScale = 1 - (cardItems.length - id) * 0.05;

    return (
      <ParallaxCardEffect
        id={id}
        progress={scrollYProgress}
        range={[id * 0.25, 1]}
        targetScale={targetScale}
        className={cn("relative flex flex-col rounded-xl px-14 py-8", item.className)}>
        <div className="space-y-4 text-center">
          <h4 className="font-heading text-center text-3xl">{item.title}</h4>
          <p className="text-balance opacity-80">{item.description}</p>
          <Button>
            See more <ChevronRightIcon />
          </Button>
        </div>
      </ParallaxCardEffect>
    );
  };

  return (
    <>
      <div ref={containerRef}>
        <div className="flex h-[400px] items-center justify-center gap-2 text-xl">
          Scroll <ChevronDownIcon />
        </div>
        <div className="mx-auto max-w-2xl pt-14">
          {cardItems.map((cardItem, i) => (
            <ParallaxCardItem item={cardItem} key={i} id={i} />
          ))}
        </div>
      </div>
    </>
  );
}
