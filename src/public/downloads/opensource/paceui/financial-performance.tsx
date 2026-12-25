import { memo, useEffect, useMemo, useRef, useState } from "react";

import NumberFlow, { type Format, NumberFlowGroup } from "@number-flow/react";
import {
    ArrowDownToLineIcon,
    FileJsonIcon,
    MoreHorizontalIcon,
    RefreshCwIcon,
    SettingsIcon,
    Share2Icon,
} from "lucide-react";
import { type Variants, motion, useInView } from "motion/react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

export type FinancialPerformanceItem = {
    date: string;
    item1: number;
    item2: number;
};

export interface FinancialPerformanceProps {
    data?: FinancialPerformanceItem[];
    className?: string;
}

interface CustomBarProps {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    fill?: string;
    index?: number;
    className?: string;
    strokeWidth?: number;
    radius?: number | [number, number, number, number];
    seriesKey?: string;
    seriesOffset?: number;
    hasEnteredRef?: { current: boolean };
    fromBarsRef?: { current: Record<string, Record<number, { y: number; height: number }>> };
    currentBarsRef?: { current: Record<string, Record<number, { y: number; height: number }>> };
    onMouseEnter?: (e: React.MouseEvent<SVGRectElement>) => void;
    onMouseLeave?: (e: React.MouseEvent<SVGRectElement>) => void;
    onClick?: (e: React.MouseEvent<SVGRectElement>) => void;
}

const generateData = (): FinancialPerformanceItem[] => {
    return Array.from({ length: 20 }, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - 1);
        date.setDate(date.getDate() + i);

        return {
            date: date.toISOString().split("T")[0],
            item1: Math.floor(Math.random() * 500) + 50,
            item2: Math.floor(Math.random() * 500) + 50,
        };
    });
};

const chartConfig: ChartConfig = {
    visitors: {
        label: "Visitors",
    },
    item1: {
        label: "Item 1",
        color: "var(--chart-2)",
    },
    item2: {
        label: "Item 2",
        color: "var(--chart-1)",
    },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ROTATE_SPRING = { type: "spring", stiffness: 450, damping: 22 } as const;

const NUMBER_FLOW_TIMING = {
    duration: 900,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

const CURRENCY_FORMAT: Format = {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
};

const PERCENT_FORMAT: Format = {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    signDisplay: "always",
};

const rootVariants: Variants = {
    hidden: {},
    show: {
        transition: {
            delayChildren: 0.05,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
    show: (delayIndex: number = 0) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.45,
            delay: delayIndex * 0.07,
            ease: EASE,
        },
    }),
};

const actionItemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.85, y: -4 },
    show: (delayIndex: number = 0) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.4,
            delay: delayIndex * 0.07,
            ease: EASE,
        },
    }),
};

const separatorVariants: Variants = {
    hidden: { opacity: 0, scaleY: 0 },
    show: (delayIndex: number = 0) => ({
        opacity: 1,
        scaleY: 1,
        transition: {
            duration: 0.35,
            delay: delayIndex * 0.07,
            ease: EASE,
        },
    }),
};

const chartPanelVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: (delayIndex: number = 0) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.7,
            delay: delayIndex * 0.07,
            ease: EASE,
        },
    }),
};

const RollingNumber = memo(function RollingNumber({
    value,
    format,
    initialDelay = 0,
    refreshDelay = 0,
    started = false,
    className,
}: {
    value: number;
    format?: Format;
    initialDelay?: number;
    refreshDelay?: number;
    started?: boolean;
    className?: string;
}) {
    const [val, setVal] = useState(0);
    const hasInitializedRef = useRef(false);

    useEffect(() => {
        if (!started) return;
        if (!hasInitializedRef.current) {
            hasInitializedRef.current = true;
            const t = setTimeout(() => {
                setVal(value);
            }, initialDelay);
            return () => clearTimeout(t);
        }
        const t = setTimeout(() => {
            setVal(value);
        }, refreshDelay);
        return () => clearTimeout(t);
    }, [started, value, initialDelay, refreshDelay]);

    return (
        <NumberFlow
            value={val}
            format={format}
            transformTiming={NUMBER_FLOW_TIMING}
            spinTiming={NUMBER_FLOW_TIMING}
            className={className}
        />
    );
});

const CustomBar = memo(function CustomBar({
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    fill,
    index = 0,
    className = "stroke-background",
    strokeWidth = 3,
    radius = 6,
    seriesKey = "item1",
    seriesOffset = 0,
    hasEnteredRef,
    fromBarsRef,
    currentBarsRef,
    onMouseEnter,
    onMouseLeave,
    onClick,
}: CustomBarProps) {
    if (width <= 0 || height <= 0) {
        return null;
    }

    const from = fromBarsRef?.current?.[seriesKey]?.[index];
    const isEntrance = !hasEnteredRef?.current;

    const fromY = isEntrance ? y + height : from ? from.y : y;
    const fromH = isEntrance ? 0 : from ? from.height : height;
    const delay = isEntrance ? 0.7 + index * 0.035 + seriesOffset : 0;
    const duration = isEntrance ? 0.45 : 0.5;
    const cornerRadius = typeof radius === "number" ? radius : 6;

    useEffect(() => {
        if (currentBarsRef?.current) {
            if (!currentBarsRef.current[seriesKey]) {
                currentBarsRef.current[seriesKey] = {};
            }
            currentBarsRef.current[seriesKey][index] = { y, height };
        }
    }, [index, seriesKey, y, height, currentBarsRef]);

    return (
        <motion.rect
            x={x}
            initial={{ y: fromY, height: fromH, opacity: isEntrance ? 0 : 1 }}
            animate={{ y, height, opacity: 1 }}
            transition={{
                delay,
                duration,
                ease: EASE,
            }}
            width={width}
            rx={cornerRadius}
            ry={cornerRadius}
            fill={fill}
            className={className}
            strokeWidth={strokeWidth}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
        />
    );
});

export const FinancialPerformance = ({ data, className }: FinancialPerformanceProps = {}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const play = useInView(cardRef, { once: true, amount: 0.25 });

    const [chartData, setChartData] = useState<FinancialPerformanceItem[]>(() => data ?? generateData());
    const [refreshRotation, setRefreshRotation] = useState(0);
    const [refreshCount, setRefreshCount] = useState(0);

    const hasEnteredRef = useRef(false);
    const currentBarsRef = useRef<Record<string, Record<number, { y: number; height: number }>>>({
        item1: {},
        item2: {},
    });
    const fromBarsRef = useRef<Record<string, Record<number, { y: number; height: number }>>>({
        item1: {},
        item2: {},
    });

    useEffect(() => {
        const t = setTimeout(() => {
            hasEnteredRef.current = true;
        }, 1800);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (data) {
            fromBarsRef.current = {
                item1: { ...currentBarsRef.current.item1 },
                item2: { ...currentBarsRef.current.item2 },
            };
            setRefreshCount((prev) => prev + 1);
            setChartData(data);
        }
    }, [data]);

    const handleRefresh = () => {
        hasEnteredRef.current = true;
        fromBarsRef.current = {
            item1: { ...currentBarsRef.current.item1 },
            item2: { ...currentBarsRef.current.item2 },
        };
        setRefreshRotation((prev) => prev + 360);
        setRefreshCount((prev) => prev + 1);
        setChartData(generateData());
    };

    const stats = useMemo(() => {
        const total = chartData.reduce((acc, curr) => acc + curr.item1 + curr.item2, 0);
        const avg = chartData.length > 0 ? Math.round(total / (chartData.length * 2.5)) : 248;
        const rate = chartData.length > 0 ? ((total % 35) + 55) / 1000 : 0.072;
        return {
            revenue: total || 12345,
            avgOrder: avg || 248,
            conversion: rate,
        };
    }, [chartData]);

    return (
        <Card className={cn("@container/card max-md:py-4!", className)}>
            <motion.div
                ref={cardRef}
                initial="hidden"
                animate={play ? "show" : "hidden"}
                variants={rootVariants}
                className="flex size-full flex-col">
                <CardHeader className="max-md:px-4">
                    <motion.div custom={0} variants={itemVariants}>
                        <CardTitle>Financial Performance</CardTitle>
                    </motion.div>
                    <motion.div custom={1} variants={itemVariants}>
                        <CardDescription>Real-time insights for the last 30 days</CardDescription>
                    </motion.div>
                    <CardAction className="flex items-center gap-2">
                        <motion.div custom={2} variants={actionItemVariants} className="max-sm:hidden">
                            <Button
                                variant="outline"
                                size="icon-sm"
                                aria-label="Refresh"
                                onClick={handleRefresh}>
                                <motion.span animate={{ rotate: refreshRotation }} transition={ROTATE_SPRING}>
                                    <RefreshCwIcon />
                                </motion.span>
                            </Button>
                        </motion.div>
                        <motion.div custom={3} variants={actionItemVariants} className="max-sm:hidden">
                            <Button variant="outline" size="icon-sm" aria-label="Download">
                                <ArrowDownToLineIcon />
                            </Button>
                        </motion.div>
                        <motion.div custom={4} variants={actionItemVariants}>
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <Button variant="outline" size="icon-sm" aria-label="Open menu">
                                            <MoreHorizontalIcon />
                                            <span className="sr-only">Open menu</span>
                                        </Button>
                                    }
                                />
                                <DropdownMenuContent align="end" className="w-40">
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>Options</DropdownMenuLabel>
                                        <DropdownMenuItem>
                                            <SettingsIcon />
                                            <span>Configure</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={handleRefresh}>
                                            <RefreshCwIcon />
                                            <span>Refresh Data</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>
                                            <ArrowDownToLineIcon />
                                            <span>Export as PNG</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <FileJsonIcon />
                                            <span>Export CSV</span>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Share2Icon />
                                            <span>Share Chart</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </motion.div>
                    </CardAction>
                    <NumberFlowGroup>
                        <div className="col-span-full mt-4 flex items-center gap-6">
                            <motion.div custom={5} variants={itemVariants} className="min-w-24 space-y-1.5 sm:min-w-28">
                                <p className="text-muted-foreground text-sm font-medium">Revenue</p>
                                <p className="text-lg leading-none font-semibold sm:text-2xl tabular-nums">
                                    <RollingNumber
                                        value={stats.revenue}
                                        format={CURRENCY_FORMAT}
                                        initialDelay={350}
                                        refreshDelay={60}
                                        started={play}
                                    />
                                </p>
                            </motion.div>
                            <motion.div custom={6} variants={separatorVariants}>
                                <Separator orientation="vertical" className="h-10" />
                            </motion.div>
                            <motion.div custom={7} variants={itemVariants} className="min-w-20 space-y-1.5 sm:min-w-24">
                                <p className="text-muted-foreground text-sm font-medium whitespace-nowrap">Avg. Order</p>
                                <p className="text-lg leading-none font-semibold sm:text-2xl tabular-nums">
                                    <RollingNumber
                                        value={stats.avgOrder}
                                        format={CURRENCY_FORMAT}
                                        initialDelay={500}
                                        refreshDelay={180}
                                        started={play}
                                    />
                                </p>
                            </motion.div>
                            <motion.div custom={8} variants={separatorVariants} className="max-sm:hidden">
                                <Separator orientation="vertical" className="h-10" />
                            </motion.div>
                            <motion.div custom={9} variants={itemVariants} className="min-w-20 space-y-1.5 sm:min-w-24 max-sm:hidden">
                                <p className="text-muted-foreground text-sm font-medium">Conversion</p>
                                <p className="text-lg leading-none font-semibold sm:text-2xl tabular-nums">
                                    <RollingNumber
                                        value={stats.conversion}
                                        format={PERCENT_FORMAT}
                                        initialDelay={650}
                                        refreshDelay={300}
                                        started={play}
                                    />
                                </p>
                            </motion.div>
                        </div>
                    </NumberFlowGroup>
                </CardHeader>
                <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
                    <motion.div custom={10} variants={chartPanelVariants} className="w-full">
                        <ChartContainer config={chartConfig} className="aspect-auto h-65 w-full">
                            <BarChart data={chartData}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={8}
                                    minTickGap={32}
                                    tickFormatter={(value) => {
                                        const date = new Date(value);
                                        return date.toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                        });
                                    }}
                                />
                                <YAxis
                                    domain={[0, 1200]}
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={4}
                                    width={35}
                                    className="text-sm sm:text-xs"
                                    tickFormatter={(value) => `${value}`}
                                />
                                <ChartTooltip
                                    cursor={false}
                                    content={
                                        <ChartTooltipContent
                                            className="rounded-md shadow-none"
                                            labelFormatter={(value) => {
                                                return new Date(value as string | number).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                });
                                            }}
                                            indicator="dot"
                                        />
                                    }
                                />
                                <Bar
                                    dataKey="item1"
                                    stackId="a"
                                    fill="var(--color-item1)"
                                    radius={6}
                                    className="stroke-background"
                                    strokeWidth={3}
                                    isAnimationActive={false}
                                    shape={(props) => (
                                        <CustomBar
                                            {...props}
                                            seriesKey="item1"
                                            seriesOffset={0}
                                            hasEnteredRef={hasEnteredRef}
                                            fromBarsRef={fromBarsRef}
                                            currentBarsRef={currentBarsRef}
                                        />
                                    )}
                                />
                                <Bar
                                    dataKey="item2"
                                    stackId="a"
                                    fill="var(--color-item2)"
                                    radius={6}
                                    className="stroke-background"
                                    strokeWidth={3}
                                    isAnimationActive={false}
                                    shape={(props) => (
                                        <CustomBar
                                            {...props}
                                            seriesKey="item2"
                                            seriesOffset={0.015}
                                            hasEnteredRef={hasEnteredRef}
                                            fromBarsRef={fromBarsRef}
                                            currentBarsRef={currentBarsRef}
                                        />
                                    )}
                                />
                            </BarChart>
                        </ChartContainer>
                    </motion.div>
                </CardContent>
            </motion.div>
        </Card>
    );
};

export { FinancialPerformance as Chart3 };
