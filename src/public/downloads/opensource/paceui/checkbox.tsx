import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { AnimatePresence, type Transition, motion } from "motion/react";

import { cn } from "@/lib/utils";

export interface CheckboxProps extends CheckboxPrimitive.Root.Props {
    transition?: Transition;
}

function Checkbox({
    className,
    transition = { type: "spring", stiffness: 500, damping: 25, mass: 0.8 },
    disabled,
    ...props
}: CheckboxProps) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            disabled={disabled}
            nativeButton={true}
            className={cn(
                "border-input dark:bg-input/30 data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-checked:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:data-indeterminate:bg-primary data-indeterminate:border-primary aria-invalid:aria-checked:border-primary aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-[3px]",
                className,
            )}
            render={
                <motion.button
                    whileHover={disabled ? undefined : { scale: 1.05 }}
                    whileTap={disabled ? undefined : { scale: 0.92 }}
                    transition={transition}
                />
            }
            {...props}>
            <CheckboxPrimitive.Indicator
                        data-slot="checkbox-indicator"
                        keepMounted
                        render={(_indicatorProps, indicatorState) => (
                            <AnimatePresence initial={false} mode="wait">
                                {indicatorState.indeterminate ? (
                                    <motion.svg
                                        key="indeterminate"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="size-3.5">
                                        <motion.path
                                            d="M5 12h14"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1 }}
                                            exit={{ pathLength: 0, opacity: 0 }}
                                            transition={{
                                                pathLength: {
                                                    type: "spring",
                                                    stiffness: 450,
                                                    damping: 30,
                                                    duration: 0.2,
                                                },
                                                opacity: { duration: 0.1 },
                                            }}
                                        />
                                    </motion.svg>
                                ) : indicatorState.checked ? (
                                    <motion.svg
                                        key="checked"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="size-3.5">
                                        <motion.path
                                            d="M4 12.5L9 17L20 6"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1 }}
                                            exit={{ pathLength: 0, opacity: 0 }}
                                            transition={{
                                                pathLength: {
                                                    type: "spring",
                                                    stiffness: 450,
                                                    damping: 30,
                                                    duration: 0.25,
                                                },
                                                opacity: { duration: 0.08 },
                                            }}
                                        />
                                    </motion.svg>
                                ) : null}
                            </AnimatePresence>
                        )}
                    />
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox };
