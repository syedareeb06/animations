import { useCallback, useEffect, useState } from "react";

export type BrowserType = "chrome" | "firefox" | "edge" | "safari";

export const SUPPORTED_NATIVE_BROWSERS: BrowserType[] = ["chrome"];

export type AIEngine = "chrome-native" | "polyfill-webllm";

export function detectMobile(): boolean {
    if (typeof window === "undefined" || !navigator?.userAgent) {
        return false;
    }

    const ua = navigator.userAgent;
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua);
    const isCoarsePointer = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;

    return isMobileUA || (isCoarsePointer && "ontouchstart" in window);
}

export function detectBrowser(): BrowserType {
    if (typeof window === "undefined" || !navigator?.userAgent) {
        return "chrome";
    }

    const ua = navigator.userAgent;
    if (ua.includes("Edg/")) return "edge";
    if (ua.includes("Firefox") || ua.includes("FxIOS")) return "firefox";
    if (ua.includes("Safari") && !ua.includes("Chrome") && !ua.includes("Chromium")) return "safari";
    if (ua.includes("Chrome") || ua.includes("Chromium")) return "chrome";

    return "chrome";
}

export const useBrowserSupport = () => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isSupported, setIsSupported] = useState<boolean>(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [engine, setEngine] = useState<AIEngine | null>(null);
    const [errorReason, setErrorReason] = useState<string | undefined>(undefined);
    const [detectedBrowser, setDetectedBrowser] = useState<BrowserType>("chrome");
    const [canEnable, setCanEnable] = useState<boolean>(false);

    const checkSupport = useCallback(async () => {
        setIsLoading(true);
        const mobile = detectMobile();
        setIsMobile(mobile);

        const browser = detectBrowser();
        setDetectedBrowser(browser);

        if (mobile) {
            setIsSupported(false);
            setCanEnable(false);
            setEngine(null);
            setErrorReason(
                "Mobile devices are not supported yet. Native AI requires desktop browsers with hardware acceleration.",
            );
            setIsLoading(false);
            return;
        }

        const canBeEnabled = SUPPORTED_NATIVE_BROWSERS.includes(browser);
        setCanEnable(canBeEnabled);

        const globalLangModel =
            typeof window !== "undefined" ? (window as any).LanguageModel || (window as any).ai?.languageModel : null;
        const hasChromeAI = !!(globalLangModel && !globalLangModel.__isPolyfill);

        if (hasChromeAI) {
            setIsSupported(true);
            setEngine("chrome-native");
            setErrorReason(undefined);
        } else {
            setIsSupported(false);
            setEngine(null);
            setErrorReason(
                browser === "chrome"
                    ? "Chrome Built-in AI is not enabled or missing model flags in your browser."
                    : `${browser.charAt(0).toUpperCase() + browser.slice(1)} does not currently support Chrome's native AI APIs. Use Chrome with AI flags.`,
            );
        }

        setIsLoading(false);
    }, []);

    useEffect(() => {
        checkSupport();
    }, [checkSupport]);

    return {
        isLoading,
        isSupported,
        isMobile,
        engine,
        errorReason,
        detectedBrowser,
        canEnable,
        recheck: checkSupport,
    };
};
