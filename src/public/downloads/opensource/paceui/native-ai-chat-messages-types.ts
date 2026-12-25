export type AIContextInfo = {
    used: number;
    window: number;
};

export type UseNativeAICoreProps = {
    initialSystemPrompt: string;
    eagerLoaded?: boolean;
};

export type AIEngineAdapter = {
    type: string;
    isAvailable: () => Promise<boolean>;
    init: (systemPrompt: string, onProgress?: (progress: string, percentage?: number) => void) => Promise<void>;
    streamMessage: (
        messages: any[],
        onChunk: (delta: string, fullResponse: string) => void,
        signal?: AbortSignal,
    ) => Promise<void>;
    stopStream?: () => void;
    getAIContextInfo: () => Promise<AIContextInfo | null>;
    promptMessage: (messages: any[]) => Promise<string | null>;
    isolatedPromptMessage: (messages: any[]) => Promise<string | null>;
    reset?: (systemPrompt?: string) => Promise<void>;
    destroy?: () => void | Promise<void>;
};
