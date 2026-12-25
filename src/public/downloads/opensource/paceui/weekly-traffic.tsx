import { useLayoutEffect, useMemo, useRef, useState } from "react";

import NumberFlow from "@number-flow/react";
import { CalendarArrowUpIcon } from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";

import { cn } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const timeSlots = [
    { label: "00-03", name: "Night" },
    { label: "03-06", name: "Early" },
    { label: "06-09", name: "Morning" },
    { label: "09-12", name: "Late Morn" },
    { label: "12-15", name: "Afternoon" },
    { label: "15-18", name: "Late Aft" },
    { label: "18-21", name: "Evening" },
    { label: "21-24", name: "Late Night" },
];

const legendColors = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rootVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
};

const titleVariants: Variants = {
    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.5, ease: EASE },
    },
};

const legendGroupVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
};

const legendItemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    show: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.35, ease: EASE },
    },
};

const axisGroupVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.035 },
    },
};

const axisItemVariants: Variants = {
    hidden: { opacity: 0, y: 6 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: EASE },
    },
};

const gridVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.07, delayChildren: 0.15 },
    },
};

const rowVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.028 },
    },
};

const cellVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { duration: 0.3, ease: "easeOut" },
    },
};

const slideVariants: Variants = {
    enter: (d: { x: number; y: number }) => ({
        x: 10 * d.x,
        y: 10 * d.y,
        opacity: 0,
        filter: "blur(4px)",
    }),
    center: { x: 0, y: 0, opacity: 1, filter: "blur(0px)" },
    exit: (d: { x: number; y: number }) => ({
        x: -10 * d.x,
        y: -10 * d.y,
        opacity: 0,
        filter: "blur(4px)",
    }),
};

type ActiveCell = {
    id: string;
    day: string;
    slot: string;
    value: number;
};

export const WeeklyTraffic = () => {
    const gridRef = useRef<HTMLDivElement>(null);
    const tipRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<ActiveCell | null>(null);
    const [dir, setDir] = useState({ row: 0, col: 0 });
    const [trend, setTrend] = useState<1 | -1>(1);
    const prevIdxRef = useRef<{ row: number; col: number } | null>(null);
    const prevValRef = useRef(0);
    const [anchor, setAnchor] = useState<{
        x: number;
        y: number;
        w: number;
        arrowLeft: number;
        cx: number;
        cy: number;
    } | null>(null);

    const PADDING_X = 24;

    const buildAnchor = (cx: number, cy: number, tipW: number, tipH: number) => {
        const grid = gridRef.current?.getBoundingClientRect();
        if (!grid) return null;
        const GAP = 6;
        const unclampedX = cx - tipW / 2;
        const x = Math.min(Math.max(0, unclampedX), Math.max(0, grid.width - tipW));
        const arrowLeft = Math.min(Math.max(cx - x - 5, 8), Math.max(8, tipW - 18));
        return { x, y: cy - tipH - GAP, w: tipW, arrowLeft, cx, cy };
    };

    const anchorTip = (cell: HTMLElement) => {
        const grid = gridRef.current?.getBoundingClientRect();
        const rect = cell.getBoundingClientRect();
        if (!grid) return;
        const tipW = (contentRef.current?.offsetWidth ?? 156) + PADDING_X;
        const tipH = tipRef.current?.offsetHeight ?? 52;
        const next = buildAnchor(
            rect.left + rect.width / 2 - grid.left,
            rect.top - grid.top,
            tipW,
            tipH,
        );
        if (next) setAnchor(next);
    };

    useLayoutEffect(() => {
        if (!active || !anchor || !contentRef.current) return;
        const natural = contentRef.current.offsetWidth + PADDING_X;
        if (Math.abs(natural - anchor.w) < 0.5) return;
        const tipH = tipRef.current?.offsetHeight ?? 52;
        const corrected = buildAnchor(anchor.cx, anchor.cy, natural, tipH);
        if (corrected) setAnchor(corrected);
    }, [active?.id]);

    const data = useMemo(() => {
        return days.map((day) => {
            return {
                day,
                slots: timeSlots.map((_, i) => {
                    const isWorkHours = i >= 3 && i <= 5;
                    const base = isWorkHours ? Math.random() * 80 + 20 : Math.random() * 20;
                    return Math.floor(base);
                }),
            };
        });
    }, []);

    const getColorClass = (value: number) => {
        if (value < 20) return "bg-chart-1";
        if (value < 40) return "bg-chart-2";
        if (value < 60) return "bg-chart-3";
        if (value < 80) return "bg-chart-4";
        return "bg-chart-5";
    };

    return (
        <Card className="flex size-full flex-col gap-5 overflow-hidden py-4">
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={rootVariants}
                className="flex size-full flex-col gap-5">
                <CardHeader className="flex items-center justify-between gap-2 px-4">
                    <motion.div variants={titleVariants} className="flex items-center gap-2">
                        <CalendarArrowUpIcon className="size-4.5" />
                        <CardTitle>Weekly Traffic</CardTitle>
                    </motion.div>
                    <motion.div
                        variants={legendGroupVariants}
                        className="flex items-center justify-end gap-1">
                        <motion.span
                            variants={legendItemVariants}
                            className="text-muted-foreground mr-1 text-sm">
                            L<span className="max-sm:hidden">ow</span>
                        </motion.span>
                        {legendColors.map((color) => (
                            <motion.div
                                key={color}
                                variants={legendItemVariants}
                                className={cn(color, "size-2.5 rounded-xs")}
                            />
                        ))}
                        <motion.span
                            variants={legendItemVariants}
                            className="text-muted-foreground ml-1 text-sm">
                            H<span className="max-sm:hidden">igh</span>
                        </motion.span>
                    </motion.div>
                </CardHeader>

                <CardContent className="flex min-h-0 w-full grow flex-col gap-2 px-4">
                    <div className="flex gap-2">
                        <div className="w-8" />
                        <motion.div
                            variants={axisGroupVariants}
                            className="grid grow grid-cols-8 gap-1 text-center">
                            {timeSlots.map((slot) => (
                                <motion.span
                                    key={slot.label}
                                    variants={axisItemVariants}
                                    className="text-muted-foreground truncate px-0.5 text-[9px]">
                                    {slot.label}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>

                    <div className="flex min-h-0 grow gap-2">
                        <motion.div
                            variants={axisGroupVariants}
                            className="flex w-8 shrink-0 flex-col justify-between gap-1">
                            {days.map((day) => (
                                <motion.span
                                    key={day}
                                    variants={axisItemVariants}
                                    className="text-muted-foreground flex h-full items-center text-xs/none">
                                    {day}
                                </motion.span>
                            ))}
                        </motion.div>

                        <motion.div
                            ref={gridRef}
                            variants={gridVariants}
                            onMouseLeave={() => setActive(null)}
                            className="relative flex h-full w-full grow flex-col gap-1">
                            {data.map((row, rIdx) => (
                                <motion.div
                                    key={row.day}
                                    variants={rowVariants}
                                    className="grid grow grid-cols-8 gap-1">
                                    {row.slots.map((val, i) => (
                                        <motion.div
                                            key={`${row.day}-${i}`}
                                            variants={cellVariants}
                                            onMouseEnter={(e) => {
                                                anchorTip(e.currentTarget);
                                                const prev = prevIdxRef.current;
                                                setDir({
                                                    row: prev
                                                        ? Math.max(-1, Math.min(1, rIdx - prev.row))
                                                        : 0,
                                                    col: prev
                                                        ? Math.max(-1, Math.min(1, i - prev.col))
                                                        : 0,
                                                });
                                                prevIdxRef.current = { row: rIdx, col: i };
                                                setTrend(val >= prevValRef.current ? 1 : -1);
                                                prevValRef.current = val;
                                                setActive({
                                                    id: `${row.day}-${i}`,
                                                    day: row.day,
                                                    slot: timeSlots[i].name,
                                                    value: val,
                                                });
                                            }}
                                            className="h-full min-h-6 w-full">
                                            <div
                                                className={cn(
                                                    "h-full min-h-6 w-full cursor-pointer rounded-sm transition-[filter] hover:brightness-125",
                                                    getColorClass(val),
                                                )}
                                            />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            ))}

                            <AnimatePresence>
                                {active && anchor && (
                                    <motion.div
                                        ref={tipRef}
                                        initial={{ opacity: 0, x: anchor.x, y: anchor.y, width: anchor.w }}
                                        animate={{ opacity: 1, x: anchor.x, y: anchor.y, width: anchor.w }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.7, ease: EASE }}
                                        className="bg-foreground text-background pointer-events-none absolute top-0 left-0 z-20 rounded-md px-3 py-1.5 text-xs shadow-lg">
                                        <div className="overflow-hidden">
                                            <div ref={contentRef} className="w-max">
                                                <div className="flex items-center gap-1 font-semibold">
                                                    <span className="relative inline-flex overflow-hidden">
                                                        <AnimatePresence
                                                            mode="popLayout"
                                                            initial={false}
                                                            custom={{ x: 0, y: dir.row }}>
                                                            <motion.span
                                                                key={active.day}
                                                                custom={{ x: 0, y: dir.row }}
                                                                variants={slideVariants}
                                                                initial="enter"
                                                                animate="center"
                                                                exit="exit"
                                                                transition={{ duration: 0.18, ease: "easeOut" }}>
                                                                {active.day}
                                                            </motion.span>
                                                        </AnimatePresence>
                                                    </span>
                                                    <span>•</span>
                                                    <span className="relative inline-flex overflow-hidden">
                                                        <AnimatePresence
                                                            mode="popLayout"
                                                            initial={false}
                                                            custom={{ x: dir.col, y: 0 }}>
                                                            <motion.span
                                                                key={active.slot}
                                                                custom={{ x: dir.col, y: 0 }}
                                                                variants={slideVariants}
                                                                initial="enter"
                                                                animate="center"
                                                                exit="exit"
                                                                transition={{ duration: 0.18, ease: "easeOut" }}>
                                                                {active.slot}
                                                            </motion.span>
                                                        </AnimatePresence>
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <NumberFlow
                                                        value={active.value}
                                                        trend={trend}
                                                        transformTiming={{
                                                            duration: 800,
                                                            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                                                        }}
                                                        spinTiming={{
                                                            duration: 800,
                                                            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                                                        }}
                                                        className="font-medium tabular-nums"
                                                    />
                                                    <span>requests</span>
                                                </div>
                                            </div>
                                        </div>
                                        <motion.div
                                            initial={false}
                                            animate={{ left: anchor.arrowLeft }}
                                            transition={{ duration: 0.7, ease: EASE }}
                                            className="bg-foreground absolute -bottom-1 left-0 size-2.5 rotate-45 rounded-[2px]"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </CardContent>
            </motion.div>
        </Card>
    );
};

export { WeeklyTraffic as Chart2 };
