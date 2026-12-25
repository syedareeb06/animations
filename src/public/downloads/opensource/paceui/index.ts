import { useRef, useState } from "react";

import { useNativeAiCore } from "./core";
import { filteredMessagesFn, parseTaskResultsFromContent, parseTasksBatch } from "./helpers";
import type { Message, Task, TaskResult, UseNativeAIProps } from "./types";

export const useNativeAI = (props: UseNativeAIProps) => {
    const {
        initialSystemPrompt = "You are a helpful, concise AI assistant.",
        eagerLoaded = true,
        autoCancelOnNextPrompt = true,
    } = props;
    const [taskResults, setTaskResults] = useState<TaskResult[]>([]);
    const [messages, setMessages] = useState<Message[]>([{ role: "system", content: initialSystemPrompt }]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingTasks, setLoadingTasks] = useState<Record<string, boolean>>({});

    const abortControllerRef = useRef<AbortController | null>(null);
    const taskAbortControllerRef = useRef<AbortController | null>(null);

    const { getAdapter, syncContextInfo, contextInfo, isInitializing, isReady, status, loadingPercentage } =
        useNativeAiCore({ initialSystemPrompt, eagerLoaded });

    const onCompleted = (message: Message, id: TaskResult["id"]) => {
        const parsedAnswers = parseTaskResultsFromContent(message.content, id);
        if (parsedAnswers) setTaskResults((prev) => [...prev, parsedAnswers]);
    };

    const stopTasks = () => {
        if (taskAbortControllerRef.current) {
            taskAbortControllerRef.current.abort();
            taskAbortControllerRef.current = null;
        }
        setLoadingTasks({});
    };

    const stop = async () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
        stopTasks();
        const adapter = await getAdapter();
        adapter?.stopStream?.();
        setIsLoading(false);
    };

    const isTaskLoading = (taskId?: string): boolean => {
        if (taskId) {
            return Boolean(loadingTasks[taskId]);
        }
        return Object.values(loadingTasks).some(Boolean);
    };

    const getTaskResult = (taskId: string): TaskResult | undefined => {
        return taskResults.find((res) => res.id === taskId);
    };

    const clearTaskResults = (taskId?: string) => {
        if (taskId) {
            setTaskResults((prev) => prev.filter((res) => res.id !== taskId));
        } else {
            setTaskResults([]);
        }
    };

    const sendMessage = async ({ message, tasks }: { message: Message; tasks?: Task[] }) => {
        const { content } = message;
        if (!content.trim()) return;

        const isAnyTaskActive = Object.values(loadingTasks).some(Boolean);
        if (isLoading || isAnyTaskActive) {
            if (autoCancelOnNextPrompt) {
                await stop();
            } else {
                return;
            }
        }

        const newMessages = [
            ...messages,
            { ...message },
            { role: "assistant" as const, content: "", custom: message.custom },
        ];
        setMessages(newMessages);

        const historyToSend = newMessages.slice(0, -1);
        setIsLoading(true);

        const controller = new AbortController();
        abortControllerRef.current = controller;

        let finalResponse = "";

        try {
            const adapter = await getAdapter();
            if (!adapter) {
                setMessages((prev) => {
                    const updated = [...prev];
                    const lastIndex = updated.length - 1;
                    if (lastIndex >= 0 && updated[lastIndex].role === "assistant") {
                        updated[lastIndex] = {
                            ...updated[lastIndex],
                            content: "Failed to initialize local AI engine. It is unavailable.",
                        };
                    }
                    return updated;
                });
                return;
            }

            const cleanHistory = historyToSend.map(({ role, content }) => ({ role, content }));

            await adapter.streamMessage(
                cleanHistory,
                (_delta, fullResponse) => {
                    finalResponse = fullResponse;

                    setMessages((prev) => {
                        const updated = [...prev];
                        const lastIndex = updated.length - 1;

                        if (lastIndex >= 0 && updated[lastIndex].role === "assistant") {
                            updated[lastIndex] = {
                                ...updated[lastIndex],
                                content: fullResponse,
                            };
                        }
                        return updated;
                    });
                },
                controller.signal,
            );

            syncContextInfo();
        } catch (err: any) {
            if (err?.name === "AbortError" || controller.signal.aborted) {
                return;
            }
            console.error("AI Generation Error:", err);
            setMessages((prev) => {
                const updated = [...prev];
                const lastIndex = updated.length - 1;
                if (lastIndex >= 0 && updated[lastIndex].role === "assistant" && !updated[lastIndex].content) {
                    updated[lastIndex] = {
                        ...updated[lastIndex],
                        content: `Error: ${err instanceof Error ? err.message : String(err)}`,
                    };
                }
                return updated;
            });
        } finally {
            setIsLoading(false);
            abortControllerRef.current = null;
        }

        if (tasks && tasks.length > 0 && !controller.signal.aborted) {
            const taskController = new AbortController();
            taskAbortControllerRef.current = taskController;

            const initialTaskState: Record<string, boolean> = {};
            tasks.forEach((t) => {
                initialTaskState[t.id] = true;
            });
            setLoadingTasks(initialTaskState);

            // Clear old results for these tasks
            setTaskResults((prev) => prev.filter((res) => !tasks.some((t) => t.id === res.id)));

            try {
                const adapter = await getAdapter();
                if (adapter && !taskController.signal.aborted) {
                    const cleanHistory = historyToSend.map(({ role, content }) => ({ role, content }));
                    const combinedPrompt = parseTasksBatch(tasks);
                    const promptMessages = [
                        ...cleanHistory,
                        { role: "assistant", content: finalResponse },
                        { role: "user", content: combinedPrompt },
                    ];

                    const combinedString = await adapter.isolatedPromptMessage(promptMessages);

                    if (combinedString && !taskController.signal.aborted) {
                        for (const t of tasks) {
                            onCompleted({ content: combinedString, role: "assistant" }, t.id);
                        }
                    }
                }
            } catch (err) {
                console.error("Side Task Execution Error:", err);
            } finally {
                setLoadingTasks({});
                taskAbortControllerRef.current = null;
            }
        }
    };

    const promptMessage = async (messagesToSend: Message[]) => {
        const adapter = await getAdapter();
        if (!adapter) return null;
        return adapter.promptMessage(messagesToSend);
    };

    const isolatedPromptMessage = async (messagesToSend: Message[]) => {
        const adapter = await getAdapter();
        if (!adapter) return null;
        return adapter.isolatedPromptMessage(messagesToSend);
    };

    const resetChat = async () => {
        await stop();
        setMessages([{ role: "system", content: initialSystemPrompt }]);
        setTaskResults([]);
        const adapter = await getAdapter();
        if (adapter?.reset) {
            await adapter.reset(initialSystemPrompt);
        }
        await syncContextInfo();
    };

    return {
        sendMessage,
        stop,
        stopStream: stop,
        resetChat,
        reset: resetChat,
        promptMessage,
        isolatedPromptMessage,
        messages,
        isLoading,
        isTaskLoading,
        loadingTasks,
        getTaskResult,
        clearTaskResults,
        isInitializing,
        isReady,
        status,
        loadingPercentage,
        filteredMessages: filteredMessagesFn(messages),
        taskResults,
        setTaskResults,
        contextInfo,
    };
};
