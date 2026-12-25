import type { UseNativeAICoreProps } from "./core/types";

export type UseNativeAIProps = UseNativeAICoreProps & {
    /**
     * If true, automatically cancels any active main message stream or side tasks when a new user message is submitted.
     * @default true
     */
    autoCancelOnNextPrompt?: boolean;
};

export type Message = {
    role: "system" | "user" | "assistant";
    content: string;
    custom?: boolean;
};

export type Task = {
    id: string;
    type: "single" | "multiple";
    prompt: string;
};

export type TaskResult = {
    id: string;
    value: string[] | string;
};
