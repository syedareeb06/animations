import { useEffect, useState } from "react";

import NumberFlow from "@number-flow/react";
import { BanknoteIcon, LandmarkIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

export type PaymentStatusType = "success" | "failure" | "pending";

export interface PaymentStatusProps {
    status?: PaymentStatusType;
    defaultStatus?: PaymentStatusType;
    onStatusChange?: (status: PaymentStatusType) => void;
    successLabel?: string;
    failureLabel?: string;
    pendingLabel?: string;
    processingTitle?: string;
    processingDescription?: string;
    processingDuration?: number;
    approvalCountdownSeconds?: number;
    successTitle?: string;
    successDescription?: string;
    failureTitle?: string;
    failureDescription?: string;
    pendingTitle?: string;
    pendingDescription?: string;
    defaultOpen?: boolean;
    onTrigger?: (status: PaymentStatusType) => void;
    onApprovalResolve?: (status: "success" | "failure") => void;
    className?: string;
}

interface SparkleClusterConfig {
    angleDeg: number;
    dots: readonly [
        { radialOffset: number; tangentOffset: number; size: number },
        { radialOffset: number; tangentOffset: number; size: number },
        { radialOffset: number; tangentOffset: number; size: number },
    ];
}

const SPARKLE_RADIUS = 56;

const SPARKLE_CLUSTERS: readonly SparkleClusterConfig[] = [
    {
        angleDeg: 0,
        dots: [
            { radialOffset: 2, tangentOffset: -4, size: 5 },
            { radialOffset: 8, tangentOffset: 2, size: 3 },
            { radialOffset: -2, tangentOffset: 6, size: 2 },
        ],
    },
    {
        angleDeg: 45,
        dots: [
            { radialOffset: 3, tangentOffset: 3, size: 5.5 },
            { radialOffset: 1, tangentOffset: -5, size: 3 },
            { radialOffset: -5, tangentOffset: 3, size: 2 },
        ],
    },
    {
        angleDeg: 90,
        dots: [
            { radialOffset: 2, tangentOffset: 3, size: 5.5 },
            { radialOffset: -2, tangentOffset: -4, size: 3.5 },
            { radialOffset: -6, tangentOffset: 4, size: 2 },
        ],
    },
    {
        angleDeg: 135,
        dots: [
            { radialOffset: 2, tangentOffset: 3, size: 5.5 },
            { radialOffset: 0, tangentOffset: -5, size: 3 },
            { radialOffset: -6, tangentOffset: -1, size: 2 },
        ],
    },
    {
        angleDeg: 180,
        dots: [
            { radialOffset: 3, tangentOffset: -2, size: 5 },
            { radialOffset: 0, tangentOffset: 5, size: 3.5 },
            { radialOffset: -5, tangentOffset: -5, size: 2 },
        ],
    },
    {
        angleDeg: 225,
        dots: [
            { radialOffset: 2, tangentOffset: 4, size: 5.5 },
            { radialOffset: 0, tangentOffset: -4, size: 3 },
            { radialOffset: -6, tangentOffset: 3, size: 2 },
        ],
    },
    {
        angleDeg: 270,
        dots: [
            { radialOffset: 2, tangentOffset: -3, size: 5.5 },
            { radialOffset: -2, tangentOffset: 4, size: 3 },
            { radialOffset: -6, tangentOffset: -4, size: 2 },
        ],
    },
    {
        angleDeg: 315,
        dots: [
            { radialOffset: 1, tangentOffset: -4, size: 5 },
            { radialOffset: -4, tangentOffset: -1, size: 3.5 },
            { radialOffset: 5, tangentOffset: 4, size: 2 },
        ],
    },
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const MOTION_TIMING = {
    iconDrawDelay: 0.2,
    iconDrawDuration: 0.24,
    failureSecondStrokeDelay: 0.28,
    pendingHandDelay: 0.3,
    failureShakeDelay: 0.1,
    sparkleDelay: 0.46,
    sparkleDuration: 0.54,
    sparkleRotateDuration: 0.7,
    sparkleStagger: 0.015,
    titleDelay: 0.66,
    descriptionDelay: 0.75,
    textDuration: 0.36,
} as const;

const DEFAULT_PROCESSING_DURATION = 1750;

const TRANSFER_DURATION_MS = 1150;

const DEFAULT_APPROVAL_COUNTDOWN_SECONDS = 10;

const COUNTDOWN_FLOW_TIMING = {
    duration: 450,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

const PROCESSING_RADIAL_WASH_CLASS = "bg-[radial-gradient(circle_at_50%_36%,rgba(148,163,184,0.08),transparent_62%)]";

const STATUS_STYLES: Record<
    PaymentStatusType,
    {
        badgeClass: string;
        pulseClass: string;
        sparkleClass: string;
        radialWashClass: string;
        initialRotate: number;
        targetRotate: number;
    }
> = {
    success: {
        badgeClass: "bg-[#06B856]",
        pulseClass: "bg-[#06B856]/25",
        sparkleClass: "bg-[#10D266]",
        radialWashClass: "bg-[radial-gradient(circle_at_50%_36%,rgba(6,184,86,0.08),transparent_62%)]",
        initialRotate: -28,
        targetRotate: 8,
    },
    failure: {
        badgeClass: "bg-[#EF4444]",
        pulseClass: "bg-[#EF4444]/25",
        sparkleClass: "bg-[#F87171]",
        radialWashClass: "bg-[radial-gradient(circle_at_50%_36%,rgba(239,68,68,0.08),transparent_62%)]",
        initialRotate: 18,
        targetRotate: -6,
    },
    pending: {
        badgeClass: "bg-[#F59E0B]",
        pulseClass: "bg-[#F59E0B]/25",
        sparkleClass: "bg-[#FBBF24]",
        radialWashClass: "bg-[radial-gradient(circle_at_50%_36%,rgba(245,158,11,0.08),transparent_62%)]",
        initialRotate: -18,
        targetRotate: 10,
    },
};

interface StatusStrokeProps {
    d: string;
    delay: number;
    duration: number;
    strokeWidth?: number;
}

const StatusStroke = ({ d, delay, duration, strokeWidth = 3 }: StatusStrokeProps) => (
    <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
            pathLength: {
                delay,
                duration,
                ease: EASE_OUT_EXPO,
            },
            opacity: {
                delay,
                duration: 0.08,
            },
        }}
    />
);

const StatusIcon = ({ status }: { status: PaymentStatusType }) => {
    if (status === "success") {
        return (
            <StatusStroke
                d="M5.5 12.5L10 17L18.5 7.5"
                delay={MOTION_TIMING.iconDrawDelay}
                duration={MOTION_TIMING.iconDrawDuration}
            />
        );
    }

    if (status === "pending") {
        return (
            <>
                <StatusStroke
                    d="M12 3.5a8.5 8.5 0 1 1 0 17a8.5 8.5 0 0 1 0-17"
                    delay={MOTION_TIMING.iconDrawDelay}
                    duration={0.24}
                    strokeWidth={2.5}
                />
                <StatusStroke
                    d="M12 7.5V12L15 14"
                    delay={MOTION_TIMING.pendingHandDelay}
                    duration={0.18}
                    strokeWidth={2.5}
                />
            </>
        );
    }

    return (
        <>
            <StatusStroke d="M7.5 7.5L16.5 16.5" delay={MOTION_TIMING.iconDrawDelay} duration={0.18} />
            <StatusStroke d="M16.5 7.5L7.5 16.5" delay={MOTION_TIMING.failureSecondStrokeDelay} duration={0.18} />
        </>
    );
};

export const PaymentStatus = ({
    status: controlledStatus,
    defaultStatus = "success",
    onStatusChange,
    successLabel = "Success",
    failureLabel = "Failure",
    pendingLabel = "Waiting for approval",
    processingTitle = "Processing Payment",
    processingDescription = "Please wait while we verify and process your transaction.",
    processingDuration = DEFAULT_PROCESSING_DURATION,
    approvalCountdownSeconds = DEFAULT_APPROVAL_COUNTDOWN_SECONDS,
    successTitle = "Send Successful",
    successDescription = "Your payment has been sent successfully and the transaction is now complete.",
    failureTitle = "Payment Failed",
    failureDescription = "We could not process your payment. Please check your details and try again.",
    pendingTitle = "Waiting for Approval",
    pendingDescription = "Your payment is awaiting approval. We will notify you once the verification is complete.",
    defaultOpen = true,
    onTrigger,
    onApprovalResolve,
    className,
}: PaymentStatusProps) => {
    const [uncontrolledStatus, setUncontrolledStatus] = useState<PaymentStatusType>(defaultStatus);
    const [isCardVisible, setIsCardVisible] = useState(defaultOpen);
    const [playCount, setPlayCount] = useState(0);
    const [transferRunId, setTransferRunId] = useState(0);
    const [stageState, setStageState] = useState<{
        runKey: string;
        phase: "transfer" | "bank-status" | "centered";
    } | null>(null);
    const [resolvedOutcomeState, setResolvedOutcomeState] = useState<{
        runId: number;
        status: "success" | "failure";
    } | null>(null);
    const [countdownState, setCountdownState] = useState<{ runKey: string; secondsLeft: number } | null>(null);

    const activeStatus = controlledStatus ?? uncontrolledStatus;
    const pendingOutcome =
        activeStatus === "pending" && resolvedOutcomeState?.runId === transferRunId
            ? resolvedOutcomeState.status
            : null;
    const displayStatus: PaymentStatusType = pendingOutcome ?? activeStatus;
    const currentRunKey = `${displayStatus}-${playCount}`;
    const isConvertedFromPending = pendingOutcome !== null;
    const phase: "transfer" | "bank-status" | "centered" = !isCardVisible
        ? "centered"
        : isConvertedFromPending
          ? stageState?.runKey === currentRunKey
              ? stageState.phase
              : "bank-status"
          : processingDuration <= 0
            ? displayStatus === "pending"
                ? "bank-status"
                : "centered"
            : stageState?.runKey === currentRunKey
              ? stageState.phase
              : "transfer";
    const isProcessing = phase !== "centered";
    const isRightBankResolved = phase === "bank-status" || phase === "centered";
    const isPendingWaiting = phase === "bank-status" && displayStatus === "pending";
    const isShowingPendingText = isPendingWaiting || (isConvertedFromPending && isProcessing);
    const secondsLeft =
        countdownState?.runKey === currentRunKey ? countdownState.secondsLeft : approvalCountdownSeconds;
    const isFailure = displayStatus === "failure";
    const statusStyle = STATUS_STYLES[displayStatus];

    useEffect(() => {
        if (!isCardVisible) {
            return;
        }

        if (isConvertedFromPending) {
            const centerTimer = window.setTimeout(() => {
                setStageState({ runKey: currentRunKey, phase: "centered" });
            }, 460);

            return () => window.clearTimeout(centerTimer);
        }

        if (processingDuration <= 0) {
            return;
        }

        const transferMs = Math.min(TRANSFER_DURATION_MS, Math.round(processingDuration * 0.66));
        const centerMs = Math.max(transferMs + 450, processingDuration);

        const bankTimer = window.setTimeout(() => {
            setStageState({ runKey: currentRunKey, phase: "bank-status" });
        }, transferMs);

        if (displayStatus === "pending") {
            return () => window.clearTimeout(bankTimer);
        }

        const centerTimer = window.setTimeout(() => {
            setStageState({ runKey: currentRunKey, phase: "centered" });
        }, centerMs);

        return () => {
            window.clearTimeout(bankTimer);
            window.clearTimeout(centerTimer);
        };
    }, [currentRunKey, displayStatus, isCardVisible, isConvertedFromPending, processingDuration]);

    useEffect(() => {
        if (!isCardVisible || !isPendingWaiting || approvalCountdownSeconds <= 0) {
            return;
        }

        const interval = window.setInterval(() => {
            setCountdownState((prev) => {
                const currentSeconds = prev?.runKey === currentRunKey ? prev.secondsLeft : approvalCountdownSeconds;
                const nextSeconds = Math.max(0, currentSeconds - 1);

                if (nextSeconds === 0) {
                    window.clearInterval(interval);
                }

                return { runKey: currentRunKey, secondsLeft: nextSeconds };
            });
        }, 1000);

        return () => window.clearInterval(interval);
    }, [approvalCountdownSeconds, currentRunKey, isCardVisible, isPendingWaiting]);

    useEffect(() => {
        if (!isCardVisible || !isPendingWaiting || secondsLeft > 0) {
            return;
        }

        const timeout = window.setTimeout(() => {
            const nextOutcome: "success" | "failure" = Math.random() < 0.5 ? "success" : "failure";
            const nextPlayCount = playCount + 1;
            const nextRunKey = `${nextOutcome}-${nextPlayCount}`;

            setResolvedOutcomeState({ runId: transferRunId, status: nextOutcome });
            setStageState({ runKey: nextRunKey, phase: "bank-status" });
            setPlayCount(nextPlayCount);
            onApprovalResolve?.(nextOutcome);
        }, 150);

        return () => window.clearTimeout(timeout);
    }, [isCardVisible, isPendingWaiting, onApprovalResolve, playCount, secondsLeft, transferRunId]);

    const statusCopy: Record<PaymentStatusType, { title: string; description: string }> = {
        success: { title: successTitle, description: successDescription },
        failure: { title: failureTitle, description: failureDescription },
        pending: { title: pendingTitle, description: pendingDescription },
    };

    const { title, description } = statusCopy[displayStatus];

    const textStage = isShowingPendingText ? "pending" : isProcessing ? "processing" : displayStatus;
    const displayTitle = textStage === "processing" ? processingTitle : textStage === "pending" ? pendingTitle : title;
    const displayDescription =
        textStage === "processing" ? processingDescription : textStage === "pending" ? pendingDescription : description;
    const textKey = `${transferRunId}-${textStage}`;

    const triggerOptions: readonly { value: PaymentStatusType; label: string }[] = [
        { value: "success", label: successLabel },
        { value: "failure", label: failureLabel },
        { value: "pending", label: pendingLabel },
    ];

    const handleTrigger = (nextStatus: PaymentStatusType) => {
        if (controlledStatus === undefined) {
            setUncontrolledStatus(nextStatus);
        }
        if (nextStatus !== activeStatus) {
            onStatusChange?.(nextStatus);
        }
        setIsCardVisible(true);
        setTransferRunId((prev) => prev + 1);
        setPlayCount((prev) => prev + 1);
        onTrigger?.(nextStatus);
    };

    return (
        <div className={cn("w-full space-y-4", className)}>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
                {triggerOptions.map((option) => {
                    const isActive = isCardVisible && activeStatus === option.value;

                    return (
                        <Button
                            key={option.value}
                            type="button"
                            variant={isActive ? "default" : "outline"}
                            size="sm"
                            aria-pressed={isActive}
                            onClick={() => handleTrigger(option.value)}
                            className="rounded-full px-4 shadow-none">
                            {option.label}
                        </Button>
                    );
                })}
            </div>

            <AnimatePresence>
                {isCardVisible && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                        aria-live="polite"
                        className="bg-card text-card-foreground relative overflow-hidden rounded-2xl border px-6 py-6 text-center sm:px-8 sm:py-7">
                        <div
                            aria-hidden="true"
                            className={cn(
                                "pointer-events-none absolute inset-0 transition-colors duration-300",
                                isPendingWaiting || !isProcessing
                                    ? statusStyle.radialWashClass
                                    : PROCESSING_RADIAL_WASH_CLASS,
                            )}
                        />

                        <div key={transferRunId} className="relative flex flex-col items-center">
                            <div
                                className={cn(
                                    "relative flex w-full items-center justify-center transition-[height,margin] duration-300",
                                    phase === "centered" ? "mb-8 h-36" : isPendingWaiting ? "mb-3 h-20" : "mb-6 h-20",
                                )}>
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                    <AnimatePresence>
                                        {phase !== "centered" && (
                                            <motion.div
                                                key="transfer-track"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{
                                                    opacity: 0,
                                                    x: -12,
                                                    transition: { duration: 0.24, ease: EASE_OUT_EXPO },
                                                }}
                                                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                                                className="relative flex w-56 items-center">
                                                <div className="bg-muted text-muted-foreground relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border">
                                                    <LandmarkIcon className="size-5" aria-hidden="true" />
                                                </div>

                                                <div className="relative flex h-12 w-32 items-center">
                                                    <div className="border-border w-full border-t border-dashed" />
                                                    <motion.div
                                                        aria-hidden="true"
                                                        initial={{ x: -16, opacity: 0 }}
                                                        animate={{
                                                            x: [-16, 112],
                                                            opacity: [0, 1, 1, 0],
                                                        }}
                                                        transition={{
                                                            x: {
                                                                duration: 0.95,
                                                                delay: 0.15,
                                                                ease: "linear",
                                                            },
                                                            opacity: {
                                                                duration: 0.95,
                                                                delay: 0.15,
                                                                times: [0, 0.12, 0.88, 1],
                                                                ease: "linear",
                                                            },
                                                        }}
                                                        className="bg-muted text-foreground absolute top-2 left-0 z-[5] flex size-8 items-center justify-center rounded-full border will-change-transform">
                                                        <BanknoteIcon className="size-4" />
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {phase === "centered" && (
                                    <div
                                        key={`aura-${currentRunKey}`}
                                        className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                        <motion.span
                                            aria-hidden="true"
                                            initial={{ scale: 0.65, opacity: 0 }}
                                            animate={{ scale: 1.4, opacity: [0.45, 0] }}
                                            transition={{
                                                delay: MOTION_TIMING.sparkleDelay,
                                                duration: 0.6,
                                                ease: EASE_OUT_EXPO,
                                            }}
                                            className={cn("absolute size-16 rounded-full", statusStyle.pulseClass)}
                                        />

                                        <motion.div
                                            aria-hidden="true"
                                            initial={{ rotate: statusStyle.initialRotate, opacity: 0 }}
                                            animate={{ rotate: statusStyle.targetRotate, opacity: 1 }}
                                            transition={{
                                                rotate: {
                                                    delay: MOTION_TIMING.sparkleDelay,
                                                    duration: MOTION_TIMING.sparkleRotateDuration,
                                                    ease: EASE_OUT_EXPO,
                                                },
                                                opacity: {
                                                    delay: MOTION_TIMING.sparkleDelay,
                                                    duration: 0.14,
                                                },
                                            }}
                                            className="size-36">
                                            {SPARKLE_CLUSTERS.map((cluster, index) => {
                                                const angleRad = ((cluster.angleDeg - 90) * Math.PI) / 180;
                                                const ux = Math.cos(angleRad);
                                                const uy = Math.sin(angleRad);
                                                const tx = -uy;
                                                const ty = ux;
                                                const targetX = ux * SPARKLE_RADIUS;
                                                const targetY = uy * SPARKLE_RADIUS;

                                                return (
                                                    <motion.div
                                                        key={cluster.angleDeg}
                                                        initial={{ x: 0, y: 0, scale: 0 }}
                                                        animate={{ x: targetX, y: targetY, scale: 1 }}
                                                        transition={{
                                                            delay:
                                                                MOTION_TIMING.sparkleDelay +
                                                                index * MOTION_TIMING.sparkleStagger,
                                                            duration: MOTION_TIMING.sparkleDuration,
                                                            ease: EASE_OUT_EXPO,
                                                        }}
                                                        className="absolute top-1/2 left-1/2">
                                                        {cluster.dots.map((dot, dotIndex) => {
                                                            const dotX = ux * dot.radialOffset + tx * dot.tangentOffset;
                                                            const dotY = uy * dot.radialOffset + ty * dot.tangentOffset;

                                                            return (
                                                                <span
                                                                    key={dotIndex}
                                                                    className={cn(
                                                                        "absolute rounded-full",
                                                                        statusStyle.sparkleClass,
                                                                    )}
                                                                    style={{
                                                                        width: dot.size,
                                                                        height: dot.size,
                                                                        left: dotX - dot.size / 2,
                                                                        top: dotY - dot.size / 2,
                                                                    }}
                                                                />
                                                            );
                                                        })}
                                                    </motion.div>
                                                );
                                            })}
                                        </motion.div>
                                    </div>
                                )}

                                <motion.div
                                    initial={{ scale: 0.75, opacity: 0, x: 88 }}
                                    animate={
                                        phase === "transfer"
                                            ? { scale: 0.75, opacity: 1, x: 88 }
                                            : phase === "bank-status"
                                              ? isFailure
                                                  ? {
                                                        scale: 0.75,
                                                        opacity: 1,
                                                        x: [88, 82, 93, 85, 90, 88],
                                                    }
                                                  : { scale: [0.75, 0.85, 0.75], opacity: 1, x: 88 }
                                              : { scale: 1, opacity: 1, x: 0 }
                                    }
                                    transition={
                                        phase === "transfer"
                                            ? { duration: 0.2, ease: EASE_OUT_EXPO }
                                            : phase === "bank-status"
                                              ? {
                                                    scale: { duration: 0.34, times: [0, 0.45, 1], ease: EASE_OUT_EXPO },
                                                    x: {
                                                        delay: MOTION_TIMING.failureShakeDelay,
                                                        duration: 0.34,
                                                        ease: "easeOut",
                                                    },
                                                }
                                              : {
                                                    x: { duration: 0.44, ease: EASE_OUT_EXPO },
                                                    scale: { duration: 0.44, ease: EASE_OUT_EXPO },
                                                }
                                    }
                                    className={cn(
                                        "relative z-10 flex size-16 items-center justify-center rounded-full transition-colors duration-300 will-change-transform",
                                        isRightBankResolved
                                            ? cn("text-white", statusStyle.badgeClass)
                                            : "bg-muted text-muted-foreground border",
                                    )}>
                                    {phase === "centered" || isPendingWaiting ? (
                                        <svg
                                            key={`${phase}-${displayStatus}`}
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden="true"
                                            className="size-7">
                                            <StatusIcon status={displayStatus} />
                                        </svg>
                                    ) : (
                                        <LandmarkIcon className="size-[26px]" aria-hidden="true" />
                                    )}
                                </motion.div>
                            </div>

                            <AnimatePresence>
                                {isPendingWaiting && (
                                    <motion.div
                                        key="pending-countdown"
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4, transition: { duration: 0.16 } }}
                                        transition={{
                                            delay: 0.2,
                                            duration: MOTION_TIMING.textDuration,
                                            ease: EASE_OUT_EXPO,
                                        }}
                                        className="mb-5 font-mono text-3xl font-semibold tracking-tight text-[#F59E0B] tabular-nums sm:text-4xl">
                                        <NumberFlow
                                            value={secondsLeft}
                                            suffix="s"
                                            trend={-1}
                                            transformTiming={COUNTDOWN_FLOW_TIMING}
                                            spinTiming={COUNTDOWN_FLOW_TIMING}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex min-h-[84px] w-full flex-col items-center">
                                <h3 className="text-foreground relative flex w-full justify-center overflow-hidden text-xl font-semibold tracking-tight sm:text-2xl">
                                    <AnimatePresence initial={false} mode="popLayout">
                                        <motion.span
                                            key={`title-${textKey}`}
                                            initial={{ y: "100%", opacity: 0 }}
                                            animate={{ y: "0%", opacity: 1 }}
                                            exit={{ y: "-100%", opacity: 0 }}
                                            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                                            className="inline-block">
                                            {displayTitle}
                                        </motion.span>
                                    </AnimatePresence>
                                </h3>

                                <p className="text-muted-foreground relative mt-2 flex w-full max-w-[30ch] justify-center overflow-hidden text-sm leading-relaxed">
                                    <AnimatePresence initial={false} mode="popLayout">
                                        <motion.span
                                            key={`desc-${textKey}`}
                                            initial={{ y: "60%", opacity: 0 }}
                                            animate={{ y: "0%", opacity: 1 }}
                                            exit={{ y: "-60%", opacity: 0 }}
                                            transition={{ duration: 0.34, delay: 0.04, ease: EASE_OUT_EXPO }}
                                            className="inline-block">
                                            {displayDescription}
                                        </motion.span>
                                    </AnimatePresence>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
