import { useEffect, useMemo, useRef, useState } from "react";

import NumberFlow from "@number-flow/react";
import { PlusIcon, RefreshCwIcon, WalletIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export interface PaymentProvider {
    id: string;
    name: string;
    logo?: string;
    logoClass?: string;
    surfaceClass?: string;
    innerBorderClass?: string;
    mutedTextClass?: string;
    dotClass?: string;
    statBoxClass?: string;
    refreshButtonClass?: string;
    balance: number;
    income: number;
    expense: number;
    rewards: number;
}

export interface PaymentWalletProps {
    providers?: PaymentProvider[];
    addableProvider?: PaymentProvider | null;
    addCardLabel?: string;
    connectingLabel?: string;
    totalLabel?: string;
    currency?: string;
    locale?: string;
    rewardsSuffix?: string;
    className?: string;
    onAddCard?: (provider: PaymentProvider) => void;
    onRefresh?: (cardId: string) => Promise<number | void> | number | void;
}

interface WalletCardItem extends Required<
    Pick<
        PaymentProvider,
        | "id"
        | "name"
        | "surfaceClass"
        | "innerBorderClass"
        | "mutedTextClass"
        | "dotClass"
        | "statBoxClass"
        | "refreshButtonClass"
        | "balance"
        | "income"
        | "expense"
        | "rewards"
    >
> {
    label: string;
    logo?: string;
    logoClass?: string;
}

interface PickingState {
    id: string;
    slotIndex: number;
}

const PULL_DURATION_MS = 600;
const PICK_HOLD_MS = 300;
const ADD_CONNECT_DURATION_MS = 2000;
const REFRESH_DURATION_MS = 2000;
const CARD_STEP_Y = 30;
const INSET_STEP_X = 8;
const CARD_HEIGHT = 212;

const PULL_TRANSITION = {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1] as const,
};

const PLACE_TRANSITION = {
    duration: 1.05,
    ease: [0.22, 1, 0.36, 1] as const,
};

const BALANCE_TRANSITION = {
    duration: 1.05,
    ease: [0.22, 1, 0.36, 1] as const,
};

const NUMBER_FLOW_TIMING = {
    duration: 1050,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

export const DEFAULT_PAYMENT_PROVIDERS: PaymentProvider[] = [
    {
        id: "creem",
        name: "Creem",
        logo: "https://cdn.paceui.com/brand-logos/creem.svg",
        surfaceClass: "bg-[#FFC79E] text-[#151617] border border-[#E5AE84]",
        innerBorderClass: "border-[#151617]/20",
        mutedTextClass: "text-[#151617]/70",
        dotClass: "bg-[#151617]/50",
        statBoxClass: "bg-[#151617]/6 border-[#151617]/15",
        refreshButtonClass: "text-[#151617]/75 hover:bg-[#151617]/10 hover:text-[#151617]",
        balance: 14250,
        income: 3840,
        expense: 1620,
        rewards: 740,
    },
    {
        id: "apple-pay",
        name: "Apple Pay",
        logo: "https://cdn.paceui.com/brand-logos/apple-icon.svg",
        logoClass: "invert",
        surfaceClass: "bg-[#111113] text-white border border-[#2C2C30]",
        innerBorderClass: "border-white/20",
        mutedTextClass: "text-white/70",
        dotClass: "bg-white/70",
        statBoxClass: "bg-white/8 border-white/15",
        refreshButtonClass: "text-white/75 hover:bg-white/15 hover:text-white",
        balance: 9800,
        income: 2360,
        expense: 1190,
        rewards: 530,
    },
    {
        id: "polar",
        name: "Polar",
        logo: "https://cdn.paceui.com/brand-logos/polar.svg",
        logoClass: "brightness-0 invert",
        surfaceClass: "bg-[#0062FF] text-white border border-[#0052D6]",
        innerBorderClass: "border-white/25",
        mutedTextClass: "text-white/75",
        dotClass: "bg-white/75",
        statBoxClass: "bg-white/12 border-white/20",
        refreshButtonClass: "text-white/80 hover:bg-white/15 hover:text-white",
        balance: 12800.8,
        income: 3420,
        expense: 1890,
        rewards: 680,
    },
];

export const GOOGLE_PAY_PROVIDER: PaymentProvider = {
    id: "google-pay",
    name: "Google Pay",
    logo: "https://cdn.paceui.com/brand-logos/google-icon.svg",
    surfaceClass: "bg-[#F8FAFD] text-[#1F1F1F] border border-[#DADCE0]",
    innerBorderClass: "border-[#1F1F1F]/15",
    mutedTextClass: "text-[#5F6368]",
    dotClass: "bg-[#1A73E8]",
    statBoxClass: "bg-[#E8F0FE]/65 border-[#D2E3FC]",
    refreshButtonClass: "text-[#5F6368] hover:bg-[#1F1F1F]/8 hover:text-[#1F1F1F]",
    balance: 11400,
    income: 2860,
    expense: 1540,
    rewards: 610,
};

const formatCurrency = (value: number, locale: string, currency: string) =>
    new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    }).format(value);

const getRandomBalanceDelta = () => {
    const magnitude = Math.round((Math.random() * 420 + 35) * 100) / 100;
    return Math.random() >= 0.5 ? magnitude : -magnitude;
};

const getSlotPosition = (slotIndex: number, totalCards: number) => {
    const backCount = Math.max(0, totalCards - 1);
    const isFront = slotIndex >= backCount;
    if (isFront) {
        return {
            top: backCount * CARD_STEP_Y,
            left: 0,
            right: 0,
            height: CARD_HEIGHT,
        };
    }
    const inset = (backCount - slotIndex) * INSET_STEP_X;
    return {
        top: slotIndex * CARD_STEP_Y,
        left: inset,
        right: inset,
        height: CARD_HEIGHT,
    };
};

export const PaymentWallet = ({
    providers = DEFAULT_PAYMENT_PROVIDERS,
    addableProvider = GOOGLE_PAY_PROVIDER,
    addCardLabel = "Add Google wallet",
    connectingLabel = "Connecting to Google...",
    totalLabel = "Total balance",
    currency = "USD",
    locale = "en-US",
    rewardsSuffix = " pts",
    className,
    onAddCard,
    onRefresh,
}: PaymentWalletProps) => {
    const [addedProviders, setAddedProviders] = useState<PaymentProvider[]>([]);
    const allProviders = useMemo(() => {
        const existingIds = new Set(providers.map((item) => item.id));
        return [...providers, ...addedProviders.filter((item) => !existingIds.has(item.id))];
    }, [addedProviders, providers]);

    const showAddCard = Boolean(addableProvider && !allProviders.some((item) => item.id === addableProvider.id));

    const [orderedIds, setOrderedIds] = useState<string[]>(() => [...allProviders.map((item) => item.id), "total"]);
    const [providerBalances, setProviderBalances] = useState<Record<string, number>>(() =>
        Object.fromEntries(allProviders.map((item) => [item.id, item.balance])),
    );
    const [picking, setPicking] = useState<PickingState | null>(null);
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [isAddingCard, setIsAddingCard] = useState(false);
    const [refreshingCards, setRefreshingCards] = useState<Record<string, boolean>>({});
    const pickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const addTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const refreshTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    useEffect(() => {
        const validIds = new Set([...allProviders.map((item) => item.id), "total"]);
        setOrderedIds((prev) => {
            const kept = prev.filter((id) => validIds.has(id));
            const added = allProviders.map((item) => item.id).filter((id) => !kept.includes(id));
            return [...added, ...kept];
        });
        setProviderBalances((prev) => {
            const next: Record<string, number> = {};
            for (const item of allProviders) {
                next[item.id] = prev[item.id] ?? item.balance;
            }
            return next;
        });
    }, [allProviders]);

    useEffect(() => {
        const refreshTimers = refreshTimersRef.current;
        return () => {
            if (pickTimerRef.current) {
                clearTimeout(pickTimerRef.current);
            }
            if (addTimerRef.current) {
                clearTimeout(addTimerRef.current);
            }
            Object.values(refreshTimers).forEach((timer) => clearTimeout(timer));
        };
    }, []);

    const cards = useMemo<WalletCardItem[]>(() => {
        const providerCards: WalletCardItem[] = allProviders.map((provider) => ({
            id: provider.id,
            name: provider.name,
            label: `${provider.name} balance`,
            logo: provider.logo,
            logoClass: provider.logoClass,
            surfaceClass: provider.surfaceClass ?? "bg-card text-card-foreground border",
            innerBorderClass: provider.innerBorderClass ?? "",
            mutedTextClass: provider.mutedTextClass ?? "text-muted-foreground",
            dotClass: provider.dotClass ?? "bg-primary",
            statBoxClass: provider.statBoxClass ?? "bg-muted/50",
            refreshButtonClass: provider.refreshButtonClass ?? "text-muted-foreground",
            balance: providerBalances[provider.id] ?? provider.balance,
            income: provider.income,
            expense: provider.expense,
            rewards: provider.rewards,
        }));

        const totals = providerCards.reduce(
            (acc, item) => ({
                balance: acc.balance + item.balance,
                income: acc.income + item.income,
                expense: acc.expense + item.expense,
                rewards: acc.rewards + item.rewards,
            }),
            { balance: 0, income: 0, expense: 0, rewards: 0 },
        );

        const totalCard: WalletCardItem = {
            id: "total",
            name: "Total",
            label: totalLabel,
            surfaceClass: "bg-card text-card-foreground border",
            innerBorderClass: "",
            mutedTextClass: "text-muted-foreground",
            dotClass: "bg-primary",
            statBoxClass: "bg-muted/50",
            refreshButtonClass: "text-muted-foreground",
            ...totals,
        };

        return [...providerCards, totalCard];
    }, [allProviders, providerBalances, totalLabel]);

    const stackHeight = Math.max(0, cards.length - 1) * CARD_STEP_Y + CARD_HEIGHT;

    const handleAddCard = () => {
        if (!addableProvider || !showAddCard || isAddingCard) return;

        setIsAddingCard(true);

        if (addTimerRef.current) {
            clearTimeout(addTimerRef.current);
        }

        addTimerRef.current = setTimeout(() => {
            setIsAddingCard(false);
            setHoveredId(null);
            setHasInteracted(true);
            setAddedProviders((prev) => [...prev, addableProvider]);
            setOrderedIds((prev) => [...prev.filter((id) => id !== addableProvider.id), addableProvider.id]);
            onAddCard?.(addableProvider);
            addTimerRef.current = null;
        }, ADD_CONNECT_DURATION_MS);
    };

    const bringToFront = (cardId: string) => {
        if (picking?.id === cardId) return;
        const currentIndex = orderedIds.indexOf(cardId);
        if (currentIndex === -1 || currentIndex === orderedIds.length - 1) return;

        if (pickTimerRef.current) {
            clearTimeout(pickTimerRef.current);
        }

        setHoveredId(null);
        setHasInteracted(true);
        setPicking({ id: cardId, slotIndex: currentIndex });

        pickTimerRef.current = setTimeout(() => {
            setOrderedIds((prev) => [...prev.filter((id) => id !== cardId), cardId]);
            setPicking(null);
            pickTimerRef.current = null;
        }, PULL_DURATION_MS + PICK_HOLD_MS);
    };

    const handleRefresh = async (cardId: string) => {
        if (refreshingCards[cardId]) return;

        setRefreshingCards((prev) => ({ ...prev, [cardId]: true }));

        if (onRefresh) {
            try {
                const updatedBalance = await onRefresh(cardId);
                if (typeof updatedBalance === "number" && cardId !== "total") {
                    setProviderBalances((prev) => ({ ...prev, [cardId]: updatedBalance }));
                }
            } finally {
                setRefreshingCards((prev) => ({ ...prev, [cardId]: false }));
            }
            return;
        }

        if (refreshTimersRef.current[cardId]) {
            clearTimeout(refreshTimersRef.current[cardId]);
        }

        refreshTimersRef.current[cardId] = setTimeout(() => {
            setProviderBalances((prev) => {
                if (cardId === "total") {
                    const next = { ...prev };
                    for (const provider of allProviders) {
                        const current = next[provider.id] ?? provider.balance;
                        next[provider.id] = Math.max(150, Math.round((current + getRandomBalanceDelta()) * 100) / 100);
                    }
                    return next;
                }
                const current = prev[cardId] ?? 0;
                return {
                    ...prev,
                    [cardId]: Math.max(150, Math.round((current + getRandomBalanceDelta()) * 100) / 100),
                };
            });
            setRefreshingCards((prev) => ({ ...prev, [cardId]: false }));
            delete refreshTimersRef.current[cardId];
        }, REFRESH_DURATION_MS);
    };

    return (
        <motion.div
            initial={false}
            animate={{ paddingTop: showAddCard ? 16 : 96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn("w-full", className)}>
            <AnimatePresence initial={false}>
                {showAddCard && addableProvider && (
                    <motion.div
                        key="add-card-outside"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 80 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-0 overflow-hidden">
                        <div className="mx-auto max-w-56 pb-10">
                            <Button
                                type="button"
                                variant="ghost"
                                aria-busy={isAddingCard}
                                onClick={handleAddCard}
                                className={cn(
                                    "bg-muted/30 text-muted-foreground hover:bg-muted/60 h-10 w-full justify-between rounded-xl border border-dashed px-3.5 shadow-none",
                                    isAddingCard ? "cursor-wait" : "",
                                )}>
                                <span className="flex items-center gap-2">
                                    {isAddingCard ? (
                                        <Spinner className="size-3.5 shrink-0" />
                                    ) : (
                                        <PlusIcon className="size-3.5 shrink-0" />
                                    )}
                                    <span className="text-xs font-medium">
                                        {isAddingCard ? connectingLabel : addCardLabel}
                                    </span>
                                </span>
                                {addableProvider.logo && (
                                    <img
                                        src={addableProvider.logo}
                                        alt=""
                                        className={cn("size-3.5 shrink-0 object-contain", addableProvider.logoClass)}
                                    />
                                )}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                className="relative z-10 w-full"
                initial={false}
                animate={{ height: stackHeight }}
                transition={PLACE_TRANSITION}>
                {cards.map((card) => {
                    const slotIndex = orderedIds.indexOf(card.id);
                    const resolvedSlotIndex = slotIndex === -1 ? cards.length - 1 : slotIndex;
                    const slot = getSlotPosition(resolvedSlotIndex, cards.length);
                    const isFront = resolvedSlotIndex === cards.length - 1;
                    const isPulling = picking?.id === card.id;
                    const isExpanded = isFront || isPulling;
                    const isHovered = !isExpanded && !picking && hoveredId === card.id;
                    const isRefreshing = Boolean(refreshingCards[card.id]);
                    const isNewlyAdded = hasInteracted && card.id === addableProvider?.id;

                    const targetTop = isPulling ? slot.top - 90 : slot.top;
                    const targetLeft = isFront ? 0 : slot.left;
                    const targetRight = isFront ? 0 : slot.right;
                    const targetHeight = slot.height;
                    const targetZIndex = isFront ? cards.length + 5 : resolvedSlotIndex + 1;

                    return (
                        <motion.div
                            key={card.id}
                            initial={
                                isNewlyAdded
                                    ? { opacity: 0.75, top: -80, left: 56, right: 56, height: 40 }
                                    : hasInteracted
                                      ? { opacity: 0, y: 10 }
                                      : false
                            }
                            animate={{
                                opacity: 1,
                                top: targetTop,
                                left: targetLeft,
                                right: targetRight,
                                height: targetHeight,
                                y: isHovered ? -8 : 0,
                            }}
                            onPointerEnter={() => {
                                if (!isExpanded && !picking) setHoveredId(card.id);
                            }}
                            onPointerLeave={() => {
                                setHoveredId((prev) => (prev === card.id ? null : prev));
                            }}
                            transition={{
                                ...(isPulling ? PULL_TRANSITION : PLACE_TRANSITION),
                                y: { duration: 0.3, ease: "easeOut" },
                            }}
                            style={{ zIndex: targetZIndex }}
                            className={cn(
                                "absolute overflow-hidden rounded-2xl",
                                card.surfaceClass,
                                isExpanded ? "p-1.5" : "",
                            )}>
                            {isExpanded ? (
                                <motion.div
                                    key={`front-${card.id}`}
                                    initial={hasInteracted ? { opacity: 0.7 } : false}
                                    animate={{ opacity: 1 }}
                                    transition={PLACE_TRANSITION}
                                    className={cn(
                                        "flex h-full flex-col justify-between overflow-hidden rounded-xl border border-dashed px-4 pt-3.5 pb-3",
                                        card.innerBorderClass,
                                    )}>
                                    <div className="relative flex flex-col items-center gap-1 text-center">
                                        <motion.div
                                            initial={hasInteracted ? { opacity: 0.65, x: -72, y: -4 } : false}
                                            animate={{ opacity: 1, x: 0, y: 0 }}
                                            transition={BALANCE_TRANSITION}
                                            className="flex items-center gap-1.5">
                                            {card.logo ? (
                                                <img
                                                    src={card.logo}
                                                    alt=""
                                                    className={cn("size-3.5 shrink-0 object-contain", card.logoClass)}
                                                />
                                            ) : (
                                                <WalletIcon className={cn("size-3.5 shrink-0", card.mutedTextClass)} />
                                            )}
                                            <span className={cn("text-xs font-medium", card.mutedTextClass)}>
                                                {card.label}
                                            </span>
                                            <Button
                                                type="button"
                                                size="icon-xs"
                                                variant="ghost"
                                                disabled={isRefreshing}
                                                aria-label={`Refresh ${card.name} balance`}
                                                title={`Refresh ${card.name} balance`}
                                                onClick={() => handleRefresh(card.id)}
                                                className={cn(
                                                    "size-5 rounded-full shadow-none",
                                                    card.refreshButtonClass,
                                                )}>
                                                <RefreshCwIcon
                                                    className={cn("size-3", isRefreshing ? "animate-spin" : "")}
                                                />
                                            </Button>
                                        </motion.div>
                                        <motion.div
                                            initial={hasInteracted ? { opacity: 0, x: 48, y: -24, scale: 0.65 } : false}
                                            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                                            transition={BALANCE_TRANSITION}>
                                            <motion.div
                                                animate={{
                                                    filter: isRefreshing ? "blur(7px)" : "blur(0px)",
                                                    opacity: isRefreshing ? 0.55 : 1,
                                                }}
                                                transition={{ duration: 0.35, ease: "easeOut" }}>
                                                <NumberFlow
                                                    value={card.balance}
                                                    locales={locale}
                                                    transformTiming={NUMBER_FLOW_TIMING}
                                                    spinTiming={NUMBER_FLOW_TIMING}
                                                    format={{
                                                        style: "currency",
                                                        currency,
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    }}
                                                    className="font-mono text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"
                                                />
                                            </motion.div>
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        initial={hasInteracted ? { opacity: 0, y: 8 } : false}
                                        animate={{ opacity: isFront ? 1 : 0, y: isFront ? 0 : 8 }}
                                        transition={BALANCE_TRANSITION}
                                        className="grid grid-cols-3 gap-2">
                                        <div
                                            className={cn(
                                                "flex flex-col gap-0.5 rounded-lg border px-3 py-2",
                                                card.statBoxClass,
                                            )}>
                                            <span className={cn("text-xs", card.mutedTextClass)}>Income</span>
                                            <span className="font-mono text-sm font-medium tabular-nums">
                                                {formatCurrency(card.income, locale, currency)}
                                            </span>
                                        </div>
                                        <div
                                            className={cn(
                                                "flex flex-col gap-0.5 rounded-lg border px-3 py-2",
                                                card.statBoxClass,
                                            )}>
                                            <span className={cn("text-xs", card.mutedTextClass)}>Expense</span>
                                            <span className="font-mono text-sm font-medium tabular-nums">
                                                {formatCurrency(card.expense, locale, currency)}
                                            </span>
                                        </div>
                                        <div
                                            className={cn(
                                                "flex flex-col gap-0.5 rounded-lg border px-3 py-2",
                                                card.statBoxClass,
                                            )}>
                                            <span className={cn("text-xs", card.mutedTextClass)}>Rewards</span>
                                            <span className="font-mono text-sm font-medium tabular-nums">
                                                {card.rewards.toLocaleString(locale)}
                                                {rewardsSuffix}
                                            </span>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ) : (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => bringToFront(card.id)}
                                    className="flex h-full w-full items-start justify-between rounded-2xl px-3.5 pt-2 pb-4 shadow-none hover:bg-transparent hover:text-inherit">
                                    <span className="flex items-center gap-2">
                                        {card.logo ? (
                                            <img
                                                src={card.logo}
                                                alt=""
                                                className={cn("size-3.5 shrink-0 object-contain", card.logoClass)}
                                            />
                                        ) : (
                                            <WalletIcon className={cn("size-3.5 shrink-0", card.mutedTextClass)} />
                                        )}
                                        <span className="text-xs font-medium">{card.name}</span>
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <span className={cn("size-1.5 rounded-full", card.dotClass)} />
                                        <span className="font-mono text-xs font-medium tabular-nums">
                                            {formatCurrency(card.balance, locale, currency)}
                                        </span>
                                    </span>
                                </Button>
                            )}
                        </motion.div>
                    );
                })}
            </motion.div>
        </motion.div>
    );
};
