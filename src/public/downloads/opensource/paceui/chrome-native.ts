import type { AIContextInfo, AIEngineAdapter } from "../types";

declare global {
    interface Window {
        LanguageModel?: LanguageModelFactory;
        ai?: {
            languageModel?: LanguageModelFactory;
        };
    }
}

interface LanguageModelFactory {
    availability?: (options?: Record<string, any>) => Promise<"readily" | "after-download" | "no">;
    capabilities?: () => Promise<{ available: "readily" | "after-download" | "no" }>;
    create: (options?: {
        systemPrompt?: string;
        initialPrompts?: Array<{ role: "system" | "user" | "assistant"; content: string }>;
        monitor?: (m: EventTarget) => void;
        topK?: number;
        temperature?: number;
        signal?: AbortSignal;
        expectedInputs?: Array<{
            type: "text" | "image" | "audio";
            languages?: string[];
        }>;
        expectedOutputs?: Array<{
            type: "text";
            languages?: string[];
        }>;
    }) => Promise<ChromeAISession>;
}

interface ChromeAISession {
    contextUsage: number;
    contextWindow: number;
    promptStreaming: (
        prompt: string | Array<{ role: string; content: string }>,
    ) => AsyncIterable<string> | ReadableStream<string>;
    prompt: (prompt: string) => Promise<string>;
    destroy: () => void;
    clone: () => Promise<ChromeAISession>;
}

export class ChromeBuiltInAdapter implements AIEngineAdapter {
    type = "chrome-native";
    private session: ChromeAISession | null = null;
    private currentAbortController: AbortController | null = null;

    async isAvailable(): Promise<boolean> {
        const factory = this.getFactory();
        if (!factory) return false;

        try {
            if (typeof factory.availability === "function") {
                const status = await factory.availability();
                return status !== "no";
            }
            if (typeof factory.capabilities === "function") {
                const caps = await factory.capabilities();
                return caps.available !== "no";
            }
            return true;
        } catch {
            return false;
        }
    }

    async init(systemPrompt: string, onProgress?: (progress: string, percentage?: number) => void): Promise<void> {
        if (this.session) return;

        const factory = this.getFactory();
        if (!factory) {
            throw new Error("Chrome AI LanguageModel is not supported in this browser.");
        }

        onProgress?.("Initializing Chrome Native Gemini Nano...");

        this.session = await factory.create({
            systemPrompt,
            initialPrompts: [{ role: "system", content: systemPrompt }],
            temperature: 0,
            topK: 1,
            monitor(m: EventTarget) {
                m.addEventListener("downloadprogress", (e: any) => {
                    if (e && typeof e.loaded === "number" && typeof e.total === "number" && e.total > 0) {
                        const pct = Math.min(100, Math.max(0, Math.round((e.loaded / e.total) * 100)));
                        onProgress?.(`Downloading model (${pct}%)...`, pct);
                    } else if (e && typeof e.percentage === "number" && e.percentage > 0) {
                        const pct = Math.min(100, Math.max(0, Math.round(e.percentage)));
                        onProgress?.(`Downloading model (${pct}%)...`, pct);
                    }
                });
            },
        });

        onProgress?.("Model ready", 100);
    }

    async streamBaseMessage(
        session: ChromeAISession | null,
        userText: string,
        onChunk: (delta: string, fullResponse: string) => void,
        signal?: AbortSignal,
    ): Promise<void> {
        if (!session) throw new Error("Session not initialized");
        const stream = session.promptStreaming(userText);
        let fullResponse = "";

        try {
            if (Symbol.asyncIterator in stream) {
                for await (const chunk of stream as AsyncIterable<string>) {
                    if (signal?.aborted || this.currentAbortController?.signal.aborted) {
                        break;
                    }
                    this.processChunk(chunk, fullResponse, (delta, newFull) => {
                        fullResponse = newFull;
                        onChunk(delta, fullResponse);
                    });
                }
                // @ts-ignore
            } else if (stream instanceof ReadableStream) {
                const reader = (stream as ReadableStream<string>).getReader();
                while (true) {
                    if (signal?.aborted || this.currentAbortController?.signal.aborted) {
                        await reader.cancel();
                        break;
                    }
                    const { done, value } = await reader.read();
                    if (done) break;
                    if (value) {
                        this.processChunk(value, fullResponse, (delta, newFull) => {
                            fullResponse = newFull;
                            onChunk(delta, fullResponse);
                        });
                    }
                }
            }
        } catch (err: any) {
            if (err?.name === "AbortError" || signal?.aborted) {
                return;
            }
            throw err;
        }
    }

    async streamMessage(
        messages: any[],
        onChunk: (delta: string, fullResponse: string) => void,
        signal?: AbortSignal,
    ): Promise<void> {
        this.currentAbortController = new AbortController();
        const userText = messages[messages.length - 1]?.content || "";

        const handleAbort = () => {
            if (this.currentAbortController) {
                this.currentAbortController.abort();
            }
        };

        if (signal) {
            signal.addEventListener("abort", handleAbort);
        }

        try {
            await this.streamBaseMessage(this.session, userText, onChunk, signal);
        } finally {
            if (signal) {
                signal.removeEventListener("abort", handleAbort);
            }
            this.currentAbortController = null;
        }
    }

    stopStream(): void {
        if (this.currentAbortController) {
            this.currentAbortController.abort();
            this.currentAbortController = null;
        }
    }

    async promptMessage(messages: any[], sessionOverride?: ChromeAISession | null): Promise<string | null> {
        const session = sessionOverride ?? this.session;
        if (!session) return null;
        const userText = messages[messages.length - 1]?.content || "";
        return await session.prompt(userText);
    }

    async isolatedPromptMessage(messages: any[]): Promise<string | null> {
        const clonedSession = await this.session?.clone();
        if (!clonedSession) return null;

        try {
            return await this.promptMessage(messages, clonedSession);
        } finally {
            clonedSession.destroy();
        }
    }

    async destroy(): Promise<void> {
        if (this.session?.destroy) {
            this.session.destroy();
        }
        this.session = null;
    }

    async reset(systemPrompt?: string): Promise<void> {
        this.stopStream();
        if (this.session?.destroy) {
            try {
                this.session.destroy();
            } catch {}
        }
        this.session = null;
        if (systemPrompt) {
            await this.init(systemPrompt);
        }
    }

    private getFactory(): LanguageModelFactory | null {
        if (typeof window === "undefined") return null;
        return window.LanguageModel || window.ai?.languageModel || null;
    }

    private processChunk(
        chunk: string,
        currentFullResponse: string,
        update: (delta: string, newFullResponse: string) => void,
    ): void {
        let delta = "";
        let nextFullResponse = "";

        if (chunk.startsWith(currentFullResponse)) {
            delta = chunk.slice(currentFullResponse.length);
            nextFullResponse = chunk;
        } else {
            delta = chunk;
            nextFullResponse = currentFullResponse + chunk;
        }

        update(delta, nextFullResponse);
    }

    async getAIContextInfo(): Promise<AIContextInfo | null> {
        if (!this.session) return null;
        return {
            used: this.session.contextUsage,
            window: this.session.contextWindow,
        };
    }
}
