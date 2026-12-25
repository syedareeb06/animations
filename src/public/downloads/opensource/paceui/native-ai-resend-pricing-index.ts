import { useEffect, useRef, useState } from "react";

import { ChromeBuiltInAdapter } from "./adapters/chrome-native";
import type { AIContextInfo, AIEngineAdapter, UseNativeAICoreProps } from "./types";

export const useNativeAiCore = ({ initialSystemPrompt, eagerLoaded }: UseNativeAICoreProps) => {
    const activeAdapterRef = useRef<AIEngineAdapter | null>(null);
    const adapterPromiseRef = useRef<Promise<AIEngineAdapter | null> | null>(null);
    const [engineType, setEngineType] = useState<string>("detecting");
    const [initProgress, setInitProgress] = useState<string>("");
    const [loadingPercentage, setLoadingPercentage] = useState<number | null>(null);
    const [contextInfo, setContextInfo] = useState<AIContextInfo | null>(null);
    const [isInitializing, setIsInitializing] = useState(false);
    const [isReady, setIsReady] = useState(false);

    const getAdapter = async (): Promise<AIEngineAdapter | null> => {
        if (activeAdapterRef.current) return activeAdapterRef.current;
        if (adapterPromiseRef.current) return adapterPromiseRef.current;

        setIsInitializing(true);
        let currentPromise: Promise<AIEngineAdapter | null> = null!;
        currentPromise = (async () => {
            try {
                const chromeAdapter = new ChromeBuiltInAdapter();
                if (await chromeAdapter.isAvailable()) {
                    await chromeAdapter.init(initialSystemPrompt, (progress, pct) => {
                        if (adapterPromiseRef.current === currentPromise) {
                            setInitProgress(progress);
                            if (typeof pct === "number") setLoadingPercentage(pct);
                        }
                    });
                    if (adapterPromiseRef.current !== currentPromise) {
                        chromeAdapter.destroy?.();
                        return null;
                    }
                    activeAdapterRef.current = chromeAdapter;
                    setEngineType(chromeAdapter.type);
                    setIsReady(true);
                    const info = await chromeAdapter.getAIContextInfo();
                    setContextInfo(info);
                    return chromeAdapter;
                }

                if (adapterPromiseRef.current === currentPromise) {
                    adapterPromiseRef.current = null;
                }
                return null;
            } catch (err) {
                console.error("AI Adapter initialization error:", err);
                if (adapterPromiseRef.current === currentPromise) {
                    adapterPromiseRef.current = null;
                }
                throw err;
            } finally {
                if (adapterPromiseRef.current === currentPromise) {
                    setIsInitializing(false);
                }
            }
        })();
        adapterPromiseRef.current = currentPromise;

        return adapterPromiseRef.current;
    };

    useEffect(() => {
        if (eagerLoaded && !activeAdapterRef.current && !adapterPromiseRef.current) {
            getAdapter();
        }

        return () => {
            if (activeAdapterRef.current?.destroy) {
                activeAdapterRef.current.destroy();
                activeAdapterRef.current = null;
            }
            adapterPromiseRef.current = null;
        };
    }, [eagerLoaded]);

    const syncContextInfo = async () => {
        const adapter = activeAdapterRef.current;
        if (!adapter) {
            setContextInfo(null);
            return;
        }
        try {
            const info = await adapter.getAIContextInfo();
            setContextInfo(info);
        } catch {
            setContextInfo(null);
        }
    };

    const status: "loading" | "ready" | "lazy" = isInitializing ? "loading" : isReady ? "ready" : "lazy";

    return {
        getAdapter,
        engineType,
        initProgress,
        loadingPercentage,
        contextInfo,
        syncContextInfo,
        isInitializing,
        isReady,
        status,
    };
};

export const useNativeAi = useNativeAiCore;
