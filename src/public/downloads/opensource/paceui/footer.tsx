import { useEffect, useState } from "react";

import { Check, Copy } from "lucide-react";

import { Separator } from "@/components/ui/separator";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com",
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com",
    },
    {
        label: "Twitter",
        href: "https://x.com",
    },
];

export function Footer() {
    const [copied, setCopied] = useState(false);
    const [timeString, setTimeString] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTimeString(
                now.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                }),
            );
        };
        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    const copyEmail = async () => {
        await navigator.clipboard.writeText("hello@example.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section
            id="connect"
            className="flex w-full max-w-6xl flex-col gap-16 py-16 ps-4 pe-4 sm:ps-8 sm:pe-8 md:py-24">
            <div className="grid w-full grid-cols-1 items-start gap-12 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                    <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">Connect</span>
                    <h2 className="text-3xl leading-none font-medium tracking-tight sm:text-5xl">
                        Let's build something together.
                    </h2>
                </div>

                <div className="flex flex-col items-start gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-muted-foreground text-xs font-medium">Get in Touch</span>
                        <button
                            onClick={copyEmail}
                            className="group hover:text-primary flex cursor-pointer items-center gap-2 text-xl font-medium tracking-tight transition-colors">
                            hello@example.com
                            {copied ? (
                                <Check className="size-4 text-emerald-500" />
                            ) : (
                                <Copy className="text-muted-foreground size-4" />
                            )}
                        </button>
                    </div>

                    <div className="flex w-full flex-col gap-2">
                        <span className="text-muted-foreground text-xs font-medium">Elsewhere</span>
                        <div className="flex flex-col gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors">
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex w-full flex-col gap-6">
                <Separator />

                <div className="text-muted-foreground flex flex-col gap-4 text-xs font-normal sm:flex-row sm:items-center sm:justify-between">
                    <span>&copy; {new Date().getFullYear()} Developer.</span>
                    <div className="flex items-center gap-4">
                        <span>{timeString}</span>
                        <span>Built with React & Tailwind</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
