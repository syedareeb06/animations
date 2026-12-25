import * as React from "react";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";
import { AnimatePresence, type Transition, motion } from "motion/react";

import { cn } from "@/lib/utils";

export interface AccordionProps extends AccordionPrimitive.Root.Props {}

function Accordion({ className, children, ...props }: AccordionProps) {
    return (
        <AccordionPrimitive.Root data-slot="accordion" className={cn("flex w-full flex-col", className)} {...props}>
            {children}
        </AccordionPrimitive.Root>
    );
}

export interface AccordionItemProps extends AccordionPrimitive.Item.Props {}

function AccordionItem({ className, children, ...props }: AccordionItemProps) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn("border-b last:border-b-0", className)}
            {...props}>
            {children}
        </AccordionPrimitive.Item>
    );
}

export interface AccordionTriggerProps extends AccordionPrimitive.Trigger.Props {
    chevron?: boolean;
    icon?: React.ReactNode;
}

function AccordionTrigger({ chevron = true, icon, className, children, ...props }: AccordionTriggerProps) {
    const defaultIcon = icon || <ChevronDownIcon className="text-muted-foreground size-4 shrink-0" />;

    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                {...props}
                render={(triggerProps, state) => (
                    <button
                        {...triggerProps}
                        className={cn(
                            "focus-visible:ring-ring/50 focus-visible:border-ring group/accordion-trigger flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50",
                            triggerProps.className,
                            className,
                        )}>
                        <span>{children}</span>
                        {chevron && (
                            <motion.span
                                data-slot="accordion-trigger-icon"
                                className="pointer-events-none flex shrink-0 translate-y-0.5 items-center justify-center"
                                initial={false}
                                animate={{ rotate: state.open ? 180 : 0 }}
                                transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                                {defaultIcon}
                            </motion.span>
                        )}
                    </button>
                )}
            />
        </AccordionPrimitive.Header>
    );
}

export interface AccordionContentProps extends AccordionPrimitive.Panel.Props {
    transition?: Transition;
}

function AccordionContent({
    transition = { type: "spring", stiffness: 200, damping: 24 },
    className,
    children,
    ...props
}: AccordionContentProps) {
    return (
        <AccordionPrimitive.Panel
            data-slot="accordion-content"
            keepMounted
            {...props}
            render={(panelProps, state) => (
                <AnimatePresence initial={false}>
                    {state.open && (
                        <motion.div
                            {...panelProps}
                            key="accordion-panel"
                            initial={{ height: 0, opacity: 0, "--mask-stop": "0%", y: 12 }}
                            animate={{ height: "auto", opacity: 1, "--mask-stop": "100%", y: 0 }}
                            exit={{ height: 0, opacity: 0, "--mask-stop": "0%", y: 12 }}
                            transition={transition}
                            style={{
                                maskImage: "linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
                                WebkitMaskImage:
                                    "linear-gradient(black var(--mask-stop), transparent var(--mask-stop))",
                                overflow: "hidden",
                            }}>
                            <div className={cn("pt-0 pb-4 text-sm", className)}>{children}</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        />
    );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
