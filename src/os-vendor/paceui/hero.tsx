import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Connect", href: "#connect" },
];

const metadataItems = [
    { label: "Role", value: "Design Engineer" },
    { label: "Location", value: "San Francisco, CA" },
    { label: "Focus", value: "Typography & Minimalism" },
];

export function Hero() {
    return (
        <header className="flex w-full max-w-6xl flex-col gap-12 py-8 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-16">
            <div className="flex w-full items-center justify-between">
                <a href="/" className="text-lg font-semibold">
                    Developer
                </a>
                <nav className="flex items-center gap-4">
                    <ul className="flex items-center gap-4">
                        {navItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className="text-muted-foreground hover:text-primary cursor-pointer text-sm font-medium transition-colors">
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="flex flex-col items-start gap-6">
                <div className="flex items-center gap-2 rounded-md border py-1 ps-2 pe-2.5">
                    <div className="size-1.5 rounded-sm bg-emerald-500" />
                    <span className="text-muted-foreground text-xs font-medium">Building PaceUI</span>
                </div>

                <div className="flex flex-col gap-3">
                    <h1 className="text-2xl leading-tight font-medium tracking-tight sm:text-4xl">
                        Design engineer crafting minimal interfaces.
                    </h1>
                    <p className="text-muted-foreground max-w-xl text-xs leading-relaxed font-normal sm:text-sm">
                        I specialize in building clean, editorial interfaces and typography-driven designs. Currently
                        working on open source design systems and frontend tools.
                    </p>
                </div>

                <div className="grid w-full max-w-xl grid-cols-3 gap-6 border-t border-b py-3">
                    {metadataItems.map((item) => (
                        <div key={item.label} className="flex flex-col gap-0.5">
                            <span className="text-muted-foreground text-xs">{item.label}</span>
                            <span className="text-sm font-medium">{item.value}</span>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="cursor-pointer"
                        render={
                            <a href="#work" className="flex items-center gap-1.5">
                                See Selected Work
                                <ArrowDown className="size-3.5" />
                            </a>
                        }></Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="cursor-pointer"
                        render={
                            <a target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                                Resume
                                <ArrowUpRight className="size-3.5" />
                            </a>
                        }></Button>
                </div>
            </div>
        </header>
    );
}
