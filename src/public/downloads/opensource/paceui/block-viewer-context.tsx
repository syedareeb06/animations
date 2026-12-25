import { type ReactNode, createContext, useContext, useState } from "react";

export type BlockViewerProps = {
    title: string;
    variants: ReactNode[];
};

const useHook = (props: BlockViewerProps) => {
    const { variants } = props;
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [variantReview, setVariantReview] = useState("");
    const [copied, setCopied] = useState(false);
    const [showPickedTooltip, setShowPickedTooltip] = useState(false);
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const previous = () => {
        setSelectedIndex((prevIndex) => (prevIndex - 1 + variants.length) % variants.length);
    };

    const next = () => {
        setSelectedIndex((prevIndex) => (prevIndex + 1) % variants.length);
    };

    const goTo = (index: number) => {
        setSelectedIndex(index);
    };

    const updateTheme = (theme: "light" | "dark") => {
        const html = document.documentElement;
        [...html.style].filter((p) => p.startsWith("--")).forEach((p) => html.style.removeProperty(p));
        if (theme === "light") {
            html.classList.remove("dark");
            html.setAttribute("data-theme", "light");
        } else {
            html.classList.add("dark");
            html.setAttribute("data-theme", "dark");
        }
        setTheme(theme);
    };

    const onPicked = () => {
        setShowPickedTooltip(true);
        navigator.clipboard.writeText(`Approve variant ${selectedIndex + 1}`);
        setTimeout(() => setShowPickedTooltip(false), 4000);
    };

    const onCopy = () => {
        const text = variantReview.trim();
        if (text.length == 0) return;

        navigator.clipboard.writeText(`${text}\nat: variant ${selectedIndex + 1}`);
        setCopied(true);
        setVariantReview("");
        setTimeout(() => setCopied(false), 2000);
    };

    return {
        previous,
        next,
        goTo,
        copied,
        onCopy,
        onPicked,
        theme,
        updateTheme,
        showPickedTooltip,
        selectedIndex,
        variantReview,
        setVariantReview,
        variants,
        title: props.title,
        selectedVariant: variants[selectedIndex],
    };
};

const BlockViewerContext = createContext({} as ReturnType<typeof useHook>);

export const BlockViewerProvider = ({ children, ...props }: { children: ReactNode } & BlockViewerProps) => {
    return <BlockViewerContext value={useHook(props)}>{children}</BlockViewerContext>;
};

export const useBlockViewer = () => {
    return useContext(BlockViewerContext);
};
