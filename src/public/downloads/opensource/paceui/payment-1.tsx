import { useEffect, useId, useMemo, useRef, useState } from "react";

import NumberFlow from "@number-flow/react";
import { format } from "date-fns";
import {
    ArrowUpRightIcon,
    CalendarClockIcon,
    CalendarDaysIcon,
    CheckIcon,
    ChevronDownIcon,
    ChevronRightIcon,
    ChevronsUpDownIcon,
    CircleStopIcon,
    CoinsIcon,
    RepeatIcon,
    RotateCcwIcon,
    ShieldCheckIcon,
    WalletIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";

interface CryptoToken {
    id: string;
    symbol: string;
    name: string;
    priceUsd: number;
    decimals: number;
}

interface WalletRecipient {
    id: string;
    name: string;
    firstName: string;
    initials: string;
    avatar: string;
    network: string;
    address: string;
}

interface SourceWallet {
    id: string;
    name: string;
    balance: number;
    address: string;
    icon: "wallet" | "shield" | "coins";
}

type RepeatCadence = "once" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly";
type EndCondition = "never" | "3" | "6" | "12";

const COLLAPSE_TRANSITION = {
    type: "spring" as const,
    stiffness: 320,
    damping: 32,
    mass: 0.8,
};

const VIEW_TRANSITION = {
    duration: 0.18,
    ease: "easeOut" as const,
};

const MICRO_SPRING = {
    type: "spring" as const,
    stiffness: 450,
    damping: 22,
};

const TOKENS: CryptoToken[] = [
    {
        id: "usdc",
        symbol: "USDC",
        name: "USD Coin",
        priceUsd: 1,
        decimals: 2,
    },
    {
        id: "usdt",
        symbol: "USDT",
        name: "Tether",
        priceUsd: 1,
        decimals: 2,
    },
    {
        id: "eth",
        symbol: "ETH",
        name: "Ethereum",
        priceUsd: 2500,
        decimals: 4,
    },
    {
        id: "sol",
        symbol: "SOL",
        name: "Solana",
        priceUsd: 175,
        decimals: 3,
    },
];

const RECIPIENTS: WalletRecipient[] = [
    {
        id: "kaito",
        name: "Kaito Takahashi",
        firstName: "Kaito",
        initials: "KT",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=face",
        network: "Base",
        address: "0x71C...9A4e",
    },
    {
        id: "claire",
        name: "Claire Moreau",
        firstName: "Claire",
        initials: "CM",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128&h=128&fit=crop&crop=face",
        network: "Solana",
        address: "9xQe...4vKp",
    },
    {
        id: "devon",
        name: "Devon Brooks",
        firstName: "Devon",
        initials: "DB",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=128&h=128&fit=crop&crop=face",
        network: "Arbitrum",
        address: "0x3bF...2d10",
    },
];

const SOURCE_WALLETS: SourceWallet[] = [
    {
        id: "main-wallet",
        name: "Main Wallet",
        balance: 8450.25,
        address: "0x48a...19F2",
        icon: "wallet",
    },
    {
        id: "dao-treasury",
        name: "DAO Treasury",
        balance: 24900.0,
        address: "0x92c...7E04",
        icon: "shield",
    },
    {
        id: "yield-vault",
        name: "Yield Vault",
        balance: 15320.75,
        address: "0x15d...8B31",
        icon: "coins",
    },
];

const REPEAT_OPTIONS: { value: RepeatCadence; label: string; summary: string }[] = [
    { value: "once", label: "Just once", summary: "" },
    { value: "weekly", label: "Every week", summary: "every week" },
    { value: "biweekly", label: "Every 2 weeks", summary: "every 2 weeks" },
    { value: "monthly", label: "Every month", summary: "every month" },
    { value: "quarterly", label: "Every 3 months", summary: "every 3 months" },
    { value: "yearly", label: "Every year", summary: "every year" },
];

const END_OPTIONS: { value: EndCondition; label: string; summary: string }[] = [
    { value: "never", label: "Keep going", summary: "" },
    { value: "3", label: "3 sends", summary: "for 3 sends" },
    { value: "6", label: "6 sends", summary: "for 6 sends" },
    { value: "12", label: "12 sends", summary: "for 12 sends" },
];

const DEFAULT_AMOUNT = "850";
const SUBMIT_DURATION_MS = 2000;

const getDefaultStartDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    date.setHours(0, 0, 0, 0);
    return date;
};

const formatTokenAmount = (value: number, token: CryptoToken) =>
    `${new Intl.NumberFormat("en-US", {
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
        maximumFractionDigits: token.decimals,
    }).format(value)} ${token.symbol}`;

const toEditableTokenAmount = (value: number, decimals: number) => {
    if (!Number.isFinite(value) || value <= 0) return "";
    return Number(value.toFixed(decimals)).toString();
};

const formatAmountInput = (value: string) => {
    if (!value) return "";
    const [integerPart, decimalPart] = value.split(".");
    const formattedInteger = integerPart ? integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0";
    return decimalPart !== undefined ? `${formattedInteger}.${decimalPart}` : formattedInteger;
};

const WalletSourceIcon = ({ icon, className }: { icon: SourceWallet["icon"]; className?: string }) => {
    if (icon === "shield") return <ShieldCheckIcon className={className} />;
    if (icon === "coins") return <CoinsIcon className={className} />;
    return <WalletIcon className={className} />;
};

export const TransferPayment = () => {
    const scheduleSwitchId = useId();
    const [tokenId, setTokenId] = useState<string>(TOKENS[0].id);
    const [recipientId, setRecipientId] = useState<string>(RECIPIENTS[0].id);
    const [walletId, setWalletId] = useState<string>(SOURCE_WALLETS[0].id);
    const [rawAmount, setRawAmount] = useState<string>(DEFAULT_AMOUNT);
    const amountInputRef = useRef<HTMLInputElement>(null);
    const [isScheduled, setIsScheduled] = useState(true);
    const [startDate, setStartDate] = useState<Date>(getDefaultStartDate);
    const [isDateOpen, setIsDateOpen] = useState(false);
    const [repeat, setRepeat] = useState<RepeatCadence>("monthly");
    const [ends, setEnds] = useState<EndCondition>("never");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (submitTimerRef.current) {
                clearTimeout(submitTimerRef.current);
            }
        };
    }, []);

    const selectedToken = useMemo(() => TOKENS.find((item) => item.id === tokenId) ?? TOKENS[0], [tokenId]);

    const selectedRecipient = useMemo(
        () => RECIPIENTS.find((item) => item.id === recipientId) ?? RECIPIENTS[0],
        [recipientId],
    );

    const selectedWallet = useMemo(
        () => SOURCE_WALLETS.find((item) => item.id === walletId) ?? SOURCE_WALLETS[0],
        [walletId],
    );

    const selectedRepeat = useMemo(
        () => REPEAT_OPTIONS.find((item) => item.value === repeat) ?? REPEAT_OPTIONS[3],
        [repeat],
    );

    const selectedEnd = useMemo(() => END_OPTIONS.find((item) => item.value === ends) ?? END_OPTIONS[0], [ends]);

    const numericAmount = useMemo(() => {
        const parsed = Number.parseFloat(rawAmount);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }, [rawAmount]);

    const selectedWalletBalance = selectedWallet.balance / selectedToken.priceUsd;
    const balanceAfter = selectedWalletBalance - numericAmount;
    const isInsufficient = numericAmount > selectedWalletBalance;
    const isValidAmount = numericAmount > 0 && !isInsufficient;

    const displayAmount = useMemo(() => formatAmountInput(rawAmount), [rawAmount]);

    const minDate = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    }, []);

    const clearSubmitState = () => {
        if (submitTimerRef.current) {
            clearTimeout(submitTimerRef.current);
            submitTimerRef.current = null;
        }
        setIsSubmitting(false);
        setIsSubmitted(false);
    };

    const handleSelectToken = (nextTokenId: string) => {
        const nextToken = TOKENS.find((item) => item.id === nextTokenId);
        if (!nextToken || nextToken.id === selectedToken.id) return;
        const converted = (numericAmount * selectedToken.priceUsd) / nextToken.priceUsd;
        setTokenId(nextToken.id);
        setRawAmount(toEditableTokenAmount(converted, nextToken.decimals));
        clearSubmitState();
    };

    const handleSelectRecipient = (id: string) => {
        setRecipientId(id);
        clearSubmitState();
    };

    const handleSelectWallet = (id: string) => {
        setWalletId(id);
        clearSubmitState();
    };

    const handleScheduleToggle = (checked: boolean) => {
        setIsScheduled(checked);
        clearSubmitState();
    };

    const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const input = event.target;
        const selectionStart = input.selectionStart ?? input.value.length;
        const charsBeforeCursor = input.value.slice(0, selectionStart).replace(/[^0-9.]/g, "").length;
        const cleaned = input.value.replace(/[^0-9.]/g, "");
        const parts = cleaned.split(".");
        const normalized = parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned;
        if (parts[1] && parts[1].length > selectedToken.decimals) return;
        setRawAmount(normalized);
        clearSubmitState();

        const nextFormatted = formatAmountInput(normalized);
        requestAnimationFrame(() => {
            const node = amountInputRef.current;
            if (!node) return;
            let count = 0;
            let nextCursor = nextFormatted.length;
            for (let i = 0; i < nextFormatted.length; i++) {
                if (nextFormatted[i] !== ",") {
                    count++;
                }
                if (count === charsBeforeCursor) {
                    nextCursor = i + 1;
                    break;
                }
            }
            if (charsBeforeCursor === 0) nextCursor = 0;
            node.setSelectionRange(nextCursor, nextCursor);
        });
    };

    const handleReset = () => {
        setTokenId(TOKENS[0].id);
        setRecipientId(RECIPIENTS[0].id);
        setWalletId(SOURCE_WALLETS[0].id);
        setRawAmount(DEFAULT_AMOUNT);
        setIsScheduled(true);
        setStartDate(getDefaultStartDate());
        setRepeat("monthly");
        setEnds("never");
        clearSubmitState();
    };

    const handleSubmit = () => {
        if (!isValidAmount || isSubmitting) return;
        setIsSubmitting(true);
        submitTimerRef.current = setTimeout(() => {
            submitTimerRef.current = null;
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, SUBMIT_DURATION_MS);
    };

    return (
        <Card className="gap-0 py-0 shadow-none">
            <CardContent className="grid gap-4 p-5">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <div className="bg-muted flex size-7 items-center justify-center rounded-md border">
                            <ArrowUpRightIcon className="size-3.5" />
                        </div>
                        <span className="text-sm font-medium">Send {selectedToken.symbol}</span>
                    </div>

                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button variant="secondary" className="shrink-0 gap-1.5 px-3 shadow-none">
                                    <WalletSourceIcon icon={selectedWallet.icon} className="size-3.5" />
                                    <span>{selectedWallet.name}</span>
                                    <ChevronDownIcon className="text-muted-foreground size-3.5" />
                                </Button>
                            }
                        />
                        <DropdownMenuContent align="end" className="w-60 shadow-none">
                            <DropdownMenuLabel>Your wallet</DropdownMenuLabel>
                            <DropdownMenuGroup>
                                {SOURCE_WALLETS.map((wallet) => (
                                    <DropdownMenuItem
                                        key={wallet.id}
                                        className="cursor-pointer justify-between gap-3"
                                        onClick={() => handleSelectWallet(wallet.id)}>
                                        <div className="flex items-center gap-2.5">
                                            <WalletSourceIcon
                                                icon={wallet.icon}
                                                className="text-muted-foreground size-3.5"
                                            />
                                            <div>
                                                <p className="text-xs font-medium">{wallet.name}</p>
                                                <p className="text-muted-foreground font-mono text-xs tabular-nums">
                                                    {formatTokenAmount(
                                                        wallet.balance / selectedToken.priceUsd,
                                                        selectedToken,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        {wallet.id === walletId && <CheckIcon className="size-3.5" />}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="bg-card rounded-md border">
                    <div className="relative flex items-start justify-between gap-3 px-4 pt-3.5 pb-1.5">
                        <div className="min-w-0 flex-1">
                            <label
                                htmlFor="transfer-amount-input"
                                className="text-muted-foreground block text-xs font-medium">
                                You&apos;re sending
                            </label>
                            <Input
                                ref={amountInputRef}
                                id="transfer-amount-input"
                                type="text"
                                inputMode="decimal"
                                value={displayAmount}
                                onChange={handleAmountChange}
                                placeholder="0"
                                aria-label={`Transfer amount in ${selectedToken.symbol}`}
                                className="mt-0.5 h-auto w-full min-w-0 rounded-none border-0 bg-transparent p-0 font-mono text-2xl leading-tight font-semibold tracking-tight tabular-nums shadow-none focus-visible:ring-0 sm:text-3xl md:text-3xl dark:bg-transparent"
                            />
                        </div>

                        <div className="w-22 shrink-0" aria-hidden="true" />

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <Button
                                            variant="secondary"
                                            className="shrink-0 gap-1.5 border px-3 font-mono text-xs font-medium shadow-none">
                                            <CoinsIcon className="size-3.5" />
                                            <span>{selectedToken.symbol}</span>
                                        </Button>
                                    }
                                />
                                <DropdownMenuContent align="center" className="w-52 shadow-none">
                                    <DropdownMenuLabel>Pick a token</DropdownMenuLabel>
                                    <DropdownMenuGroup>
                                        {TOKENS.map((token) => (
                                            <DropdownMenuItem
                                                key={token.id}
                                                className="cursor-pointer justify-between gap-3"
                                                onClick={() => handleSelectToken(token.id)}>
                                                <div className="flex items-center gap-2">
                                                    <CoinsIcon className="text-muted-foreground size-3.5" />
                                                    <div>
                                                        <p className="font-mono text-xs font-medium">{token.symbol}</p>
                                                        <p className="text-muted-foreground text-xs">{token.name}</p>
                                                    </div>
                                                </div>
                                                {token.id === tokenId && <CheckIcon className="size-3.5" />}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        <div className="min-w-0 flex-1 text-right">
                            <p className="text-muted-foreground text-xs font-medium">In wallet</p>
                            <NumberFlow
                                value={balanceAfter}
                                format={{
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: selectedToken.decimals,
                                }}
                                className={cn(
                                    "mt-0.5 font-mono text-xl leading-tight font-medium tracking-tight tabular-nums sm:text-2xl",
                                    isInsufficient ? "text-destructive" : "",
                                )}
                            />
                        </div>
                    </div>

                    <AnimatePresence initial={false}>
                        {isInsufficient && (
                            <motion.div
                                key="insufficient-error"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={COLLAPSE_TRANSITION}
                                className="overflow-hidden">
                                <p className="text-destructive px-4 pb-2.5 text-xs">
                                    Not enough in this wallet — you have{" "}
                                    {formatTokenAmount(selectedWalletBalance, selectedToken)}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="grid gap-1.5">
                    <span className="text-muted-foreground text-xs font-medium">Send to</span>
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    className="bg-card border-border hover:bg-muted/40 h-auto w-full justify-between px-3.5 py-2.5 text-left shadow-none">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar size="default">
                                            <AvatarImage src={selectedRecipient.avatar} alt={selectedRecipient.name} />
                                            <AvatarFallback>{selectedRecipient.initials}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium">{selectedRecipient.name}</p>
                                            <p className="text-muted-foreground truncate font-mono text-xs">
                                                {selectedRecipient.network} · {selectedRecipient.address}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronsUpDownIcon className="text-muted-foreground size-4 shrink-0" />
                                </Button>
                            }
                        />
                        <DropdownMenuContent align="start" className="w-72 shadow-none">
                            <DropdownMenuLabel>Choose a wallet</DropdownMenuLabel>
                            <DropdownMenuGroup>
                                {RECIPIENTS.map((item) => (
                                    <DropdownMenuItem
                                        key={item.id}
                                        className="cursor-pointer justify-between gap-3"
                                        onClick={() => handleSelectRecipient(item.id)}>
                                        <div className="flex min-w-0 items-center gap-2.5">
                                            <Avatar size="sm">
                                                <AvatarImage src={item.avatar} alt={item.name} />
                                                <AvatarFallback>{item.initials}</AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-medium">{item.name}</p>
                                                <p className="text-muted-foreground truncate font-mono text-xs">
                                                    {item.network} · {item.address}
                                                </p>
                                            </div>
                                        </div>
                                        {item.id === recipientId && <CheckIcon className="size-3.5 shrink-0" />}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Card size="sm" className="gap-0 py-0 shadow-none">
                    <label
                        htmlFor={scheduleSwitchId}
                        className="hover:bg-muted/40 flex cursor-pointer items-center justify-between gap-3 px-3.5 py-3 transition-colors select-none">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="bg-muted flex size-9 shrink-0 items-center justify-center rounded-md border">
                                <CalendarClockIcon className="size-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-medium">Send automatically</p>
                                <p className="text-muted-foreground truncate text-xs">
                                    Pick a day or repeat it on your schedule
                                </p>
                            </div>
                        </div>
                        <Switch
                            id={scheduleSwitchId}
                            checked={isScheduled}
                            onCheckedChange={handleScheduleToggle}
                            aria-label="Send automatically"
                        />
                    </label>

                    <AnimatePresence initial={false}>
                        {isScheduled && (
                            <motion.div
                                key="schedule-options"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={COLLAPSE_TRANSITION}
                                className="overflow-hidden">
                                <Separator />
                                <div className="flex items-center justify-between gap-3 px-3.5 py-2">
                                    <div className="flex items-center gap-2.5">
                                        <RepeatIcon className="text-muted-foreground size-4" />
                                        <span className="text-sm">How often</span>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger
                                            render={
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 gap-1 px-2 shadow-none">
                                                    <span>{selectedRepeat.label}</span>
                                                    <ChevronRightIcon className="text-muted-foreground size-3.5" />
                                                </Button>
                                            }
                                        />
                                        <DropdownMenuContent align="end" className="w-44 shadow-none">
                                            <DropdownMenuGroup>
                                                {REPEAT_OPTIONS.map((option) => (
                                                    <DropdownMenuItem
                                                        key={option.value}
                                                        className="cursor-pointer justify-between"
                                                        onClick={() => {
                                                            setRepeat(option.value);
                                                            clearSubmitState();
                                                        }}>
                                                        <span>{option.label}</span>
                                                        {option.value === repeat && <CheckIcon className="size-3.5" />}
                                                    </DropdownMenuItem>
                                                ))}
                                            </DropdownMenuGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                <Separator />
                                <div className="flex items-center justify-between gap-3 px-3.5 py-2">
                                    <div className="flex items-center gap-2.5">
                                        <CalendarDaysIcon className="text-muted-foreground size-4" />
                                        <span className="text-sm">{repeat === "once" ? "Send on" : "Starts on"}</span>
                                    </div>
                                    <Popover open={isDateOpen} onOpenChange={setIsDateOpen}>
                                        <PopoverTrigger
                                            render={
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 gap-1 px-2 shadow-none">
                                                    <span>{format(startDate, "EEE d MMM")}</span>
                                                    <ChevronRightIcon className="text-muted-foreground size-3.5" />
                                                </Button>
                                            }
                                        />
                                        <PopoverContent align="end" className="w-auto p-0 shadow-none">
                                            <Calendar
                                                mode="single"
                                                selected={startDate}
                                                onSelect={(date) => {
                                                    if (date) {
                                                        setStartDate(date);
                                                        setIsDateOpen(false);
                                                        clearSubmitState();
                                                    }
                                                }}
                                                disabled={{ before: minDate }}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>

                                <AnimatePresence initial={false}>
                                    {repeat !== "once" && (
                                        <motion.div
                                            key="ends-row"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={COLLAPSE_TRANSITION}
                                            className="overflow-hidden">
                                            <Separator />
                                            <div className="flex items-center justify-between gap-3 px-3.5 py-2">
                                                <div className="flex items-center gap-2.5">
                                                    <CircleStopIcon className="text-muted-foreground size-4" />
                                                    <span className="text-sm">Stop after</span>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger
                                                        render={
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 gap-1 px-2 shadow-none">
                                                                <span>{selectedEnd.label}</span>
                                                                <ChevronRightIcon className="text-muted-foreground size-3.5" />
                                                            </Button>
                                                        }
                                                    />
                                                    <DropdownMenuContent align="end" className="w-44 shadow-none">
                                                        <DropdownMenuGroup>
                                                            {END_OPTIONS.map((option) => (
                                                                <DropdownMenuItem
                                                                    key={option.value}
                                                                    className="cursor-pointer justify-between"
                                                                    onClick={() => {
                                                                        setEnds(option.value);
                                                                        clearSubmitState();
                                                                    }}>
                                                                    <span>{option.label}</span>
                                                                    {option.value === ends && (
                                                                        <CheckIcon className="size-3.5" />
                                                                    )}
                                                                </DropdownMenuItem>
                                                            ))}
                                                        </DropdownMenuGroup>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <Separator />
                                <div className="bg-muted/35 px-3.5 py-2.5">
                                    <p className="text-muted-foreground text-xs leading-relaxed">
                                        We&apos;ll send{" "}
                                        <span className="text-foreground font-mono font-medium tabular-nums">
                                            {formatTokenAmount(numericAmount, selectedToken)}
                                        </span>{" "}
                                        to{" "}
                                        <span className="text-foreground font-medium">
                                            {selectedRecipient.firstName}
                                        </span>{" "}
                                        on{" "}
                                        <span className="text-foreground font-medium">
                                            {format(startDate, "EEE d MMM")}
                                        </span>
                                        {repeat !== "once" && (
                                            <>
                                                , then {selectedRepeat.summary}
                                                {ends !== "never" ? ` ${selectedEnd.summary}` : ""}
                                            </>
                                        )}
                                        .
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>

                <AnimatePresence mode="wait" initial={false}>
                    {isSubmitted ? (
                        <motion.div
                            key="body-done"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={VIEW_TRANSITION}
                            className="flex w-full flex-wrap items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={MICRO_SPRING}
                                    className="bg-background flex size-7 shrink-0 items-center justify-center rounded-md border">
                                    <CheckIcon className="size-3.5" />
                                </motion.div>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium">{isScheduled ? "All set" : "Sent!"}</p>
                                    <p className="text-muted-foreground truncate text-xs">
                                        <span className="text-foreground font-mono font-medium tabular-nums">
                                            {formatTokenAmount(numericAmount, selectedToken)}
                                        </span>{" "}
                                        {isScheduled ? "scheduled for" : "on its way to"}{" "}
                                        <span className="text-foreground font-medium">{selectedRecipient.name}</span>
                                    </p>
                                </div>
                            </div>
                            <Button variant="outline" className="shadow-none" onClick={handleReset}>
                                <RotateCcwIcon className="size-3.5" />
                                <span>Send again</span>
                            </Button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="body-actions"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={VIEW_TRANSITION}
                            className="flex w-full flex-wrap items-center justify-between gap-3">
                            <p className="text-muted-foreground text-xs">
                                Using <span className="text-foreground font-medium">{selectedWallet.name}</span>
                            </p>
                            <div className="flex items-center gap-1.5">
                                <Button
                                    variant="ghost"
                                    className="shadow-none"
                                    disabled={isSubmitting}
                                    onClick={handleReset}>
                                    Start over
                                </Button>
                                <Button
                                    className="px-3.5 shadow-none"
                                    disabled={!isValidAmount || isSubmitting}
                                    onClick={handleSubmit}>
                                    {isSubmitting ? (
                                        <>
                                            <Spinner className="size-3.5" />
                                            <span>{isScheduled ? "Setting it up..." : "Sending..."}</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>
                                                {isScheduled ? "Schedule send" : `Send ${selectedToken.symbol}`}
                                            </span>
                                            <ChevronRightIcon className="size-3.5" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </CardContent>
        </Card>
    );
};
