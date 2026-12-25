import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";

import {
    AlertCircleIcon,
    CheckIcon,
    CreditCardIcon,
    LandmarkIcon,
    PiggyBankIcon,
    ReceiptTextIcon,
    ZapIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export type PaymentBillStatus = "due" | "paid" | "attention";

export interface PaymentMethodDetailRow {
    label: string;
    value: string;
    emphasize?: boolean;
}

export interface PaymentMethodOption {
    id: string;
    name: string;
    feeSummary: string;
    arrivalSummary: string;
    instantIcon?: boolean;
    methodLabel: string;
    transactionFee: string;
    estimatedArrival: string;
    iconBgClass?: string;
    icon?: "paypal" | "card" | "bank" | "crypto" | ReactNode;
    details?: PaymentMethodDetailRow[];
}

export interface PaymentMethodGroup {
    id: string;
    label: string;
    methods: PaymentMethodOption[];
}

export interface PaymentMethodsProps {
    groups?: PaymentMethodGroup[];
    amount?: number;
    currency?: string;
    locale?: string;
    billTitle?: string;
    billReference?: string;
    defaultSelectedId?: string | null;
    defaultStatus?: PaymentBillStatus;
    value?: string | null;
    onValueChange?: (methodId: string | null) => void;
    onPay?: (method: PaymentMethodOption) => Promise<void> | void;
    onCancel?: (method: PaymentMethodOption) => void;
    payLabel?: string;
    cancelLabel?: string;
    processingLabel?: string;
    className?: string;
}

const COLLAPSE_TRANSITION = {
    type: "spring" as const,
    stiffness: 340,
    damping: 32,
    mass: 0.8,
};

const STATUS_TRANSITION = {
    duration: 0.18,
    ease: [0.22, 1, 0.36, 1] as const,
};

export const DEFAULT_PAYMENT_GROUPS: PaymentMethodGroup[] = [
    {
        id: "cash",
        label: "Cash Payment",
        methods: [
            {
                id: "paypal",
                name: "PayPal",
                feeSummary: "Variable fees",
                arrivalSummary: "Instant",
                methodLabel: "PayPal Transfer",
                transactionFee: "Free $0.00",
                estimatedArrival: "Instant",
                iconBgClass: "border border-border/70 bg-muted/70 dark:bg-zinc-900",
                icon: "paypal",
            },
            {
                id: "card",
                name: "Card",
                feeSummary: "Variable fees",
                arrivalSummary: "Takes minutes",
                methodLabel: "Debit / Credit Card",
                transactionFee: "$0.85",
                estimatedArrival: "~2-5 minutes",
                iconBgClass: "bg-zinc-950 text-white dark:bg-zinc-800",
                icon: "card",
            },
            {
                id: "bank-transfer",
                name: "Bank Transfer",
                feeSummary: "Variable fees",
                arrivalSummary: "Up to 2 days",
                methodLabel: "ACH Bank Transfer",
                transactionFee: "Free $0.00",
                estimatedArrival: "1-2 business days",
                iconBgClass: "bg-gradient-to-b from-[#5E54F8] to-[#4338CA] text-white",
                icon: "bank",
            },
        ],
    },
    {
        id: "crypto",
        label: "Crypto Payment",
        methods: [
            {
                id: "crypto-app",
                name: "To Crypto App",
                feeSummary: "No fees",
                arrivalSummary: "Instant",
                instantIcon: true,
                methodLabel: "Crypto Wallet Transfer",
                transactionFee: "Free $0.00",
                estimatedArrival: "Instant",
                iconBgClass: "bg-gradient-to-b from-[#FF2E63] to-[#E11D48] text-white",
                icon: "crypto",
            },
        ],
    },
];

const formatCurrency = (value: number, locale: string, currency: string) =>
    new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);

const PaymentMethodIcon = ({ icon }: { icon?: PaymentMethodOption["icon"] }) => {
    if (icon === "paypal") {
        return <img src="https://cdn.paceui.com/brand-logos/paypal.svg" alt="" className="size-4.5 object-contain" />;
    }
    if (icon === "card") return <CreditCardIcon className="size-4.5" />;
    if (icon === "bank") return <LandmarkIcon className="size-4.5" />;
    if (icon === "crypto") return <PiggyBankIcon className="size-4.5" />;
    return icon ?? <CreditCardIcon className="size-4.5" />;
};

export const PaymentMethods = ({
    groups = DEFAULT_PAYMENT_GROUPS,
    amount = 24.5,
    currency = "USD",
    locale = "en-US",
    billTitle = "Bill payment",
    billReference = "Invoice #INV-2048",
    defaultSelectedId = "paypal",
    defaultStatus = "due",
    value,
    onValueChange,
    onPay,
    onCancel,
    payLabel = "Pay",
    cancelLabel = "Cancel",
    processingLabel = "Processing...",
    className,
}: PaymentMethodsProps) => {
    const instanceId = useId();
    const isControlled = value !== undefined;
    const [internalSelectedId, setInternalSelectedId] = useState<string | null>(defaultSelectedId);
    const [billStatus, setBillStatus] = useState<PaymentBillStatus>(defaultStatus);
    const [paidMethod, setPaidMethod] = useState<PaymentMethodOption | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const payTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const selectedId = isControlled ? value : internalSelectedId;

    useEffect(() => {
        return () => {
            if (payTimerRef.current) {
                clearTimeout(payTimerRef.current);
            }
        };
    }, []);

    const applySelection = (nextId: string | null) => {
        if (!isControlled) {
            setInternalSelectedId(nextId);
        }
        onValueChange?.(nextId);
    };

    const updateSelection = (nextId: string | null) => {
        if (isProcessing) return;
        applySelection(nextId);
    };

    const completePayment = (method: PaymentMethodOption) => {
        setPaidMethod(method);
        setBillStatus("paid");
        applySelection(null);
    };

    const handleCancel = (method: PaymentMethodOption) => {
        if (isProcessing) return;
        setBillStatus("attention");
        setPaidMethod(null);
        applySelection(null);
        onCancel?.(method);
    };

    const handlePay = async (method: PaymentMethodOption) => {
        if (isProcessing) return;
        setIsProcessing(true);

        if (onPay) {
            try {
                await onPay(method);
                completePayment(method);
            } finally {
                setIsProcessing(false);
            }
            return;
        }

        if (payTimerRef.current) {
            clearTimeout(payTimerRef.current);
        }

        payTimerRef.current = setTimeout(() => {
            setIsProcessing(false);
            completePayment(method);
            payTimerRef.current = null;
        }, 650);
    };

    const formattedAmount = useMemo(() => formatCurrency(amount, locale, currency), [amount, currency, locale]);

    const statusMeta = useMemo(() => {
        if (billStatus === "paid") {
            return {
                statusLabel: "Paid",
                subtitle: paidMethod ? `${billReference} · Paid via ${paidMethod.name}` : `${billReference} · Paid`,
                iconBoxClass: "border-transparent bg-emerald-500 text-white",
                statusTextClass: "text-emerald-600 dark:text-emerald-400",
            };
        }

        if (billStatus === "attention") {
            return {
                statusLabel: "Needs payment",
                subtitle: `${billReference} · Select a method to pay`,
                iconBoxClass: "border-transparent bg-amber-500 text-white",
                statusTextClass: "text-amber-600 dark:text-amber-400",
            };
        }

        return {
            statusLabel: "Due",
            subtitle: `${billReference} · Due now`,
            iconBoxClass: "bg-muted",
            statusTextClass: "text-muted-foreground",
        };
    }, [billReference, billStatus, paidMethod]);

    return (
        <div className={cn("w-full space-y-5", className)}>
            <div
                aria-live="polite"
                className="bg-card text-card-foreground flex items-center justify-between gap-3 rounded-md border px-3.5 py-3">
                <div className="flex min-w-0 items-center gap-3">
                    <div
                        className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-md border transition-colors",
                            statusMeta.iconBoxClass,
                        )}>
                        <AnimatePresence mode="wait" initial={false}>
                            {billStatus === "paid" ? (
                                <motion.span
                                    key="paid-icon"
                                    initial={{ scale: 0.75, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.75, opacity: 0 }}
                                    transition={STATUS_TRANSITION}
                                    className="flex items-center justify-center">
                                    <CheckIcon className="size-4" />
                                </motion.span>
                            ) : billStatus === "attention" ? (
                                <motion.span
                                    key="attention-icon"
                                    initial={{ scale: 0.75, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.75, opacity: 0 }}
                                    transition={STATUS_TRANSITION}
                                    className="flex items-center justify-center">
                                    <AlertCircleIcon className="size-4" />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="due-icon"
                                    initial={{ scale: 0.75, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.75, opacity: 0 }}
                                    transition={STATUS_TRANSITION}
                                    className="flex items-center justify-center">
                                    <ReceiptTextIcon className="size-4" />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                            <p className="truncate text-sm font-semibold">{billTitle}</p>
                            <span aria-hidden="true" className="text-muted-foreground text-xs">
                                •
                            </span>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={billStatus}
                                    initial={{ opacity: 0, y: 2 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -2 }}
                                    transition={STATUS_TRANSITION}
                                    className={cn("shrink-0 text-xs font-medium", statusMeta.statusTextClass)}>
                                    {statusMeta.statusLabel}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.p
                                key={statusMeta.subtitle}
                                initial={{ opacity: 0, y: 2 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -2 }}
                                transition={STATUS_TRANSITION}
                                className="text-muted-foreground truncate text-xs">
                                {statusMeta.subtitle}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                </div>

                <span className="shrink-0 text-sm font-semibold tabular-nums">{formattedAmount}</span>
            </div>

            <div className="space-y-5">
                {groups.map((group) => (
                    <section key={group.id} aria-labelledby={`${instanceId}-group-${group.id}`}>
                        <h3
                            id={`${instanceId}-group-${group.id}`}
                            className="text-muted-foreground mb-2.5 px-0.5 text-xs font-medium">
                            {group.label}
                        </h3>

                        <div className="space-y-2.5">
                            {group.methods.map((method) => {
                                const isSelected = selectedId === method.id;
                                const rows: PaymentMethodDetailRow[] = method.details ?? [
                                    { label: "Amount:", value: formattedAmount, emphasize: true },
                                    { label: "Method:", value: method.methodLabel },
                                    { label: "Transaction fee", value: method.transactionFee },
                                    { label: "Estimated Arrival:", value: method.estimatedArrival },
                                ];

                                return (
                                    <div
                                        key={method.id}
                                        className={cn(
                                            "bg-card text-card-foreground overflow-hidden rounded-md border transition-colors",
                                            isSelected ? "border-border" : "hover:border-border/80 hover:bg-muted/20",
                                        )}>
                                        <button
                                            type="button"
                                            aria-expanded={isSelected}
                                            onClick={() => updateSelection(isSelected ? null : method.id)}
                                            className="flex w-full cursor-pointer items-center gap-3 p-3.5 text-left select-none">
                                            <div
                                                className={cn(
                                                    "flex size-10 shrink-0 items-center justify-center rounded-md",
                                                    method.iconBgClass ?? "bg-muted text-foreground",
                                                )}>
                                                <PaymentMethodIcon icon={method.icon} />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">{method.name}</p>
                                                <p className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-1.5 text-xs">
                                                    <span>{method.feeSummary}</span>
                                                    <span aria-hidden="true">•</span>
                                                    <span className="inline-flex items-center gap-0.5">
                                                        {method.instantIcon && (
                                                            <ZapIcon className="size-3 fill-indigo-500 text-indigo-500" />
                                                        )}
                                                        <span>{method.arrivalSummary}</span>
                                                    </span>
                                                </p>
                                            </div>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isSelected && (
                                                <motion.div
                                                    key={`${method.id}-details`}
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={COLLAPSE_TRANSITION}
                                                    className="overflow-hidden">
                                                    <div className="px-3.5 pt-0.5 pb-3.5">
                                                        <div className="bg-muted/55 border-border/50 space-y-2.5 rounded-md border px-3.5 py-3">
                                                            {rows.map((row) => (
                                                                <div
                                                                    key={row.label}
                                                                    className="flex items-center justify-between gap-4 text-xs">
                                                                    <span className="text-muted-foreground">
                                                                        {row.label}
                                                                    </span>
                                                                    <span
                                                                        className={cn(
                                                                            "text-foreground tabular-nums",
                                                                            row.emphasize
                                                                                ? "font-semibold"
                                                                                : "font-medium",
                                                                        )}>
                                                                        {row.value}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                                                            <Button
                                                                type="button"
                                                                variant="secondary"
                                                                disabled={isProcessing}
                                                                onClick={() => handleCancel(method)}
                                                                className="h-10 rounded-md text-sm font-medium shadow-none">
                                                                {cancelLabel}
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                disabled={isProcessing}
                                                                onClick={() => handlePay(method)}
                                                                className="bg-foreground text-background hover:bg-foreground/90 h-10 rounded-md text-sm font-medium shadow-none">
                                                                {isProcessing ? (
                                                                    <>
                                                                        <Spinner className="size-3.5" />
                                                                        <span>{processingLabel}</span>
                                                                    </>
                                                                ) : (
                                                                    <span>{payLabel}</span>
                                                                )}
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};
