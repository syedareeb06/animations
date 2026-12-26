import type { Message, Task, TaskResult } from "./types";

const taskTypes: Record<Task["type"], string> = {
    single: `<answer>[Single Answer]</answer>`,
    multiple: `<answer>[Answer 1]</answer>\n                <answer>[Answer 2]</answer>`,
};

export const filteredMessagesFn = (messages: Message[]): Message[] => {
    return messages
        .filter((m) => m.role !== "system")
        .filter((m) => !m.custom)
        .map((msg) => ({
            ...msg,
            content: msg.content.replace(/<custom-answer-context[\s\S]*?(?:<\/custom-answer-context>|$)/g, "").trim(),
        }));
};

export const parseTaskResultsFromContent = (content: string, id: string): TaskResult | null => {
    const contextRegex = new RegExp(
        `<output-context[^>]*id=["']?${id}["']?[^>]*>([\\s\\S]*?)(?:<\\/output-context>|$)`,
        "i",
    );
    const contextMatch = contextRegex.exec(content);

    if (!contextMatch) {
        return null;
    }

    const contextBody = contextMatch[1];
    const answerRegex = /<answer[\s\S]*?>([\s\S]*?)(?:<\/answer>|$)/g;
    const answers: string[] = [];
    let answerMatch: RegExpExecArray | null;

    while ((answerMatch = answerRegex.exec(contextBody)) !== null) {
        const trimmedValue = answerMatch[1].trim();
        if (trimmedValue) {
            answers.push(trimmedValue);
        }
    }

    if (answers.length === 0) {
        return null;
    }

    return {
        id,
        value: answers.length === 1 ? answers[0] : answers,
    };
};

export const parseTasksBatch = (tasks: Task[]): string => {
    let combinedPrompt = "Answer the following requests based exclusively on the conversation:\n\n";
    tasks.forEach((t) => {
        combinedPrompt += `[Request ID: ${t.id}]\n${t.prompt}\n`;
        const structure = taskTypes[t.type];
        combinedPrompt += `Output format for this request:\n<output-context id="${t.id}">\n${structure}\n</output-context>\n\n`;
    });
    combinedPrompt += "Output only the XML tags requested. Do not output any other text.";
    return combinedPrompt;
};

export const createSystemContext = (context: string) => {
    return `# SYSTEM INSTRUCTION
You are a single-topic assistant. Answer ONLY questions directly covered in the provided topic context.

STRICT RULES:
1. OFF-TOPIC REJECTION: If a user asks an off-topic or general question, refuse to answer and state: "Please ask me about topic, not general questions."
2. NO OUTSIDE KNOWLEDGE: Base answers strictly on the given context. Do not make assumptions or add unmentioned details.
3. CONCISE RESPONSES: Keep all answers brief and direct. Elaborate only if the user explicitly asks for more detail.

# Topic Context:
${context} `;
};
