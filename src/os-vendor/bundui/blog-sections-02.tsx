import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock1Icon } from "lucide-react";

const posts = [
  {
    title: "The Future of Web Development",
    description: "Explore the advantages of serverless and how to implement it effectively.",
    date: "August 1, 2024",
    href: "#",
    imageSrc: sample3
  },
  {
    title: "Mastering React Hooks: A Comprehensive Guide",
    description: "Explore the advantages of serverless and how to implement it effectively.",
    date: "July 25, 2024",
    href: "#",
    imageSrc: sample4
  },
  {
    title: "Serverless Architectures: Benefits and Best Practices",
    description: "Explore the advantages of serverless and how to implement it effectively.",
    date: "July 18, 2024",
    href: "#",
    imageSrc: sample5
  }
];

export default function BlogSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <header className="mx-auto max-w-2xl space-y-2">
            <h2 className="font-heading text-4xl sm:text-5xl">Latest Blog Posts</h2>
            <p className="text-muted-foreground text-balance lg:text-lg">
              Stay up-to-date with our latest news, insights, and stories.
            </p>
          </header>
        </div>
        <div className="mx-auto grid gap-6 py-12 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Link className="group grid gap-4" href={post.href}>
              <Card key={i} className="hover:bg-muted/50 pt-0 shadow-none">
                <figure className="relative aspect-video overflow-hidden rounded-t-lg">
                  <Image
                    alt="blog post cover"
                    className="overflow-hidden object-cover transition-transform group-hover:scale-110"
                    fill
                    src={post.imageSrc}
                  />
                </figure>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground text-sm">{post.description}</p>
                  <time className="text-muted-foreground flex items-center gap-1 text-xs">
                    <Clock1Icon className="size-3" />
                    {post.date}
                  </time>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
