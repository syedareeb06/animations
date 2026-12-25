import * as React from "react";

import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { AnimatePresence, type Transition, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const ROLL_SPRING = { type: "spring", stiffness: 500, damping: 34 } as const;
const SHAKE_KEYFRAMES = [0, -5, 4, -2, 0];

export type OtpStatus = "idle" | "success" | "error";
export type OtpSize = "sm" | "default" | "md" | "lg";

const sizeClasses: Record<OtpSize, { slot: string; text: string; caret: string }> = {
    sm: {
        slot: "size-8 text-xs",
        text: "text-xs",
        caret: "h-3.5",
    },
    default: {
        slot: "size-9 text-sm",
        text: "text-sm",
        caret: "h-4",
    },
    md: {
        slot: "size-10 text-base",
        text: "text-base",
        caret: "h-5",
    },
    lg: {
        slot: "size-12 text-lg",
        text: "text-lg",
        caret: "h-6",
    },
};

const AnimateContext = React.createContext<{
    transition?: Transition;
    status?: OtpStatus;
    mask?: boolean;
    size?: OtpSize;
}>({});

export type InputOTPProps = Omit<React.ComponentProps<typeof OTPInput>, "size"> & {
    containerClassName?: string;
    transition?: Transition;
    status?: OtpStatus;
    mask?: boolean;
    size?: OtpSize;
};

function InputOTP({
    className,
    containerClassName,
    transition,
    status = "idle",
    mask = false,
    size = "default",
    defaultValue,
    ...props
}: InputOTPProps) {
    const shouldReduceMotion = useReducedMotion();

    const content = (
        <OTPInput
            data-slot="input-otp"
            data-status={status}
            containerClassName={cn("cn-input-otp flex items-center has-disabled:opacity-50", containerClassName)}
            spellCheck={false}
            className={cn("disabled:cursor-not-allowed outline-none", className)}
            {...(defaultValue !== undefined ? { defaultValue } : {})}
            {...(props as any)}
        />
    );

    return (
        <AnimateContext.Provider
            value={{
                transition,
                status,
                mask,
                size,
            }}>
            <motion.div
                animate={{
                    x: status === "error" && !shouldReduceMotion ? SHAKE_KEYFRAMES : 0,
                }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="inline-flex items-center">
                {content}
            </motion.div>
        </AnimateContext.Provider>
    );
}

export interface InputOTPGroupProps extends React.ComponentProps<"div"> {}

function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
    return (
        <div
            data-slot="input-otp-group"
            className={cn("has-aria-invalid:border-destructive flex items-center rounded-md", className)}
            {...props}
        />
    );
}

export interface InputOTPSlotProps extends React.ComponentProps<"div"> {
    index: number;
    transition?: Transition;
    mask?: boolean;
    status?: OtpStatus;
    size?: OtpSize;
}

function InputOTPSlot({
    index,
    className,
    transition: transitionProp,
    mask: maskProp,
    status: statusProp,
    size: sizeProp,
    ...props
}: InputOTPSlotProps) {
    const inputOTPContext = React.useContext(OTPInputContext);
    const context = React.useContext(AnimateContext);
    const transition = transitionProp ?? context.transition ?? ROLL_SPRING;
    const mask = maskProp ?? context.mask ?? false;
    const status = statusProp ?? context.status ?? "idle";
    const currentSize = sizeProp ?? context.size ?? "default";
    const scale = sizeClasses[currentSize] ?? sizeClasses.default;
    const shouldReduceMotion = useReducedMotion();

    const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

    const prevCharRef = React.useRef(char);
    const isCleared = !char && Boolean(prevCharRef.current);

    React.useEffect(() => {
        prevCharRef.current = char;
    }, [char]);

    return (
        <div
            data-slot="input-otp-slot"
            data-active={isActive}
            data-status={status}
            className={cn(
                "border-input aria-invalid:border-destructive data-[active=true]:border-ring data-[active=true]:aria-invalid:border-destructive dark:bg-input/30 relative flex items-center justify-center overflow-hidden border -ml-px first:ml-0 transition-colors outline-none first:rounded-l-md last:rounded-r-md data-[active=true]:z-10",
                scale.slot,
                status === "error" && "border-destructive text-destructive bg-destructive/5 dark:bg-destructive/10",
                status === "success" && "border-emerald-500/80 text-emerald-600 dark:border-emerald-400/80 dark:text-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10 z-10",
                className,
            )}
            {...(props as any)}>
            <span className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden">
                <AnimatePresence initial={false} custom={isCleared}>
                    {char ? (
                        <motion.span
                            key={char}
                            custom={isCleared}
                            initial={shouldReduceMotion ? false : { y: "110%" }}
                            animate={
                                status === "success" && !shouldReduceMotion
                                    ? { y: [0, -3, 0], scale: [1, 1.15, 1] }
                                    : { y: 0, scale: 1 }
                            }
                            exit={shouldReduceMotion ? { opacity: 0 } : isCleared ? { y: "110%" } : { y: "-110%" }}
                            transition={
                                status === "success" && !shouldReduceMotion
                                    ? { duration: 0.35, ease: "easeOut", delay: index * 0.045 }
                                    : shouldReduceMotion
                                      ? { duration: 0 }
                                      : transition
                            }
                            data-slot="input-otp-char"
                            className={cn(
                                "font-medium select-none transition-colors",
                                status === "idle" && "text-foreground",
                                scale.text,
                            )}>
                            {mask ? "•" : char}
                        </motion.span>
                    ) : null}
                </AnimatePresence>
            </span>

            {hasFakeCaret && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className={cn("animate-caret-blink bg-foreground w-px duration-1000", scale.caret)} />
                </div>
            )}
        </div>
    );
}

export interface InputOTPSeparatorProps extends React.ComponentProps<"div"> {}

function InputOTPSeparator({ className, ...props }: InputOTPSeparatorProps) {
    return (
        <div
            data-slot="input-otp-separator"
            className={cn("flex items-center [&_svg:not([class*='size-'])]:size-4", className)}
            role="separator"
            {...props}>
            <MinusIcon />
        </div>
    );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
