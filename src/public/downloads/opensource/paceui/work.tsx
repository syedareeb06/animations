import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const projects = [
    {
        title: "PaceUI",
        year: "2026",
        description: "A premium library of minimalist components and templates optimized for developer workflows.",
        tags: ["React", "TypeScript", "Tailwind CSS"],
        demoUrl: "https://paceui.com",
        sourceUrl: "https://github.com",
    },
    {
        title: "LayerStudio",
        year: "2025",
        description: "An intuitive collaborative workspace for canvas-based design and vector design engineering.",
        tags: ["Next.js", "WebGL", "Tailwind CSS", "Zustand"],
        demoUrl: "https://example.com",
        sourceUrl: "https://github.com",
    },
    {
        title: "Krypton",
        year: "2025",
        description: "A fast, privacy-focused developer analytics engine designed for zero-config deployments.",
        tags: ["Go", "ClickHouse", "React", "Docker"],
        demoUrl: "https://example.com",
        sourceUrl: "https://github.com",
    },
];

export function SelectedWork() {
    return (
        <section id="work" className="flex w-full max-w-6xl flex-col gap-12 py-16 ps-4 pe-4 sm:ps-6 sm:pe-6">
            <div className="flex flex-col gap-2">
                <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
                    Selected Work
                </span>
                <h2 className="text-xl font-medium tracking-tight sm:text-2xl">Projects built with craft & focus.</h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2">
                {projects.map((project) => (
                    <div key={project.title} className="group flex cursor-pointer flex-col gap-4">
                        <div className="bg-muted relative flex aspect-video w-full flex-col overflow-hidden rounded-md border transition-transform duration-300 group-hover:scale-[1.01]">
                            <div className="bg-card flex h-6 items-center gap-1 border-b ps-3">
                                <div className="bg-border size-1.5 rounded-xs" />
                                <div className="bg-border size-1.5 rounded-xs" />
                                <div className="bg-border size-1.5 rounded-xs" />
                            </div>
                            <div className="flex grow items-center justify-center p-6">
                                <div className="bg-card flex w-full max-w-xs flex-col gap-3 rounded-md border p-4">
                                    <div className="bg-muted h-3 w-16 rounded-xs" />
                                    <div className="bg-muted h-2 w-full rounded-xs" />
                                    <div className="bg-muted h-2 w-3/4 rounded-xs" />
                                    <div className="flex gap-1">
                                        <div className="bg-muted h-4 w-10 rounded-xs" />
                                        <div className="bg-muted h-4 w-10 rounded-xs" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium tracking-tight sm:text-base">{project.title}</h3>
                                <span className="text-muted-foreground text-xs font-medium">{project.year}</span>
                            </div>
                            <p className="text-muted-foreground text-xs leading-relaxed font-normal sm:text-sm">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="rounded-md">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                            <div className="mt-2 flex items-center gap-4">
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary flex cursor-pointer items-center gap-1 text-xs font-medium transition-colors">
                                    Live Demo
                                    <ArrowUpRight className="size-3" />
                                </a>
                                <a
                                    href={project.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary flex cursor-pointer items-center gap-1 text-xs font-medium transition-colors">
                                    Source
                                    <ArrowUpRight className="size-3" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
