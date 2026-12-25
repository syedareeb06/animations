import {
    type ChangeDetails,
    createChange,
    createFocusRecovery,
    createRovingFocus,
    createSelection,
    definePrimitive,
} from "@ui-sdk/core";

export type RovingToolbarOrientation = "horizontal" | "vertical";

export type RovingToolbarReason = "item-press" | "imperative";

export type RovingToolbarOptions = {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (
        value: string[],
        details: ChangeDetails<RovingToolbarReason>
    ) => void;
    multiple?: boolean;
    orientation?: RovingToolbarOrientation;
    loop?: boolean;
};

export type RovingToolbarState = {
    value: string[];
    focused: string | null;
    multiple: boolean;
    orientation: RovingToolbarOrientation;
    loop: boolean;
};

export type RovingToolbarItemSlotProps = {
    value: string;
    disabled?: boolean;
};

export const rovingToolbarPrimitive = definePrimitive({
    name: "roving-toolbar",
    options: {
        value: "list",
        defaultValue: "list",
        onValueChange: "callback",
        multiple: "boolean",
        orientation: "string",
        loop: "boolean",
    },
    controlled: ["value"],
    state: (options: RovingToolbarOptions): RovingToolbarState => ({
        value: options.value ?? options.defaultValue ?? [],
        focused: null,
        multiple: Boolean(options.multiple),
        orientation: options.orientation ?? "horizontal",
        loop: options.loop ?? true,
    }),
    sync: (options: RovingToolbarOptions) => ({
        ...(options.value !== undefined ? { value: options.value } : {}),
        ...(options.multiple !== undefined ? { multiple: options.multiple } : {}),
        ...(options.orientation !== undefined ? { orientation: options.orientation } : {}),
        ...(options.loop !== undefined ? { loop: options.loop } : {}),
    }),
    api: (context) => {
        const change = createChange(context);

        const roving = createRovingFocus<RovingToolbarState, RovingToolbarItemSlotProps>(
            context,
            {
                slot: "item",
                key: "focused",
                orientation: () => context.store.get().orientation,
                loop: () => context.store.get().loop,
                disabled: (item) => Boolean(item.props.disabled),
                preferred: (item) => context.store.get().value.includes(item.key),
                claims: (state, item) =>
                    state.value.length === 0 || state.value.includes(item.key),
            }
        );

        const selection = createSelection<
            RovingToolbarOptions,
            RovingToolbarState,
            "value",
            RovingToolbarReason
        >(context, {
            key: "value",
            set: (value, details) => change("value", value, details),
            order: () => roving.items().map((item) => item.key),
            multiple: () => context.store.get().multiple,
            selectable: (key) => {
                const item = roving.items().find((entry) => entry.key === key);
                return !item?.props.disabled;
            },
        });

        const recovery = createFocusRecovery<RovingToolbarItemSlotProps>({
            fallback: (lost) => {
                const items = roving.items();
                const at = items.findIndex((item) => item.key === lost.key);
                return (items[at + 1] ?? items[at - 1] ?? items.at(-1))?.el;
            },
        });

        return {
            roving,
            selection,
            recovery,
            select: (key: string, event?: Event) => {
                const item = roving.items().find((entry) => entry.key === key);
                if (item?.props.disabled) return;
                selection.choose(key, {
                    reason: event ? "item-press" : "imperative",
                    event,
                });
            },
            toggle: (key: string, event?: Event) => {
                const item = roving.items().find((entry) => entry.key === key);
                if (item?.props.disabled) return;
                selection.toggle(key, {
                    reason: event ? "item-press" : "imperative",
                    event,
                });
            },
            activate: (key: string, event?: Event) => {
                const item = roving.items().find((entry) => entry.key === key);
                if (item?.props.disabled) return;
                if (context.store.get().multiple) {
                    selection.toggle(key, {
                        reason: event ? "item-press" : "imperative",
                        event,
                    });
                    return;
                }
                selection.choose(key, {
                    reason: event ? "item-press" : "imperative",
                    event,
                });
            },
            focusItem: (key: string) => roving.focus(key),
        };
    },
    slots: (slot) => ({
        root: slot({
            attrs: (state) => ({
                role: "toolbar",
                "aria-orientation": state.orientation,
                "data-orientation": state.orientation,
            }),
        }),
        item: slot<RovingToolbarItemSlotProps>({
            role: "button",
            focus: "roving",
            props: {
                value: "string",
                disabled: "boolean",
            },
            attrs: (state, part) => {
                const isSelected = state.value.includes(part.key);
                const isDisabled = Boolean(part.props.disabled);
                return {
                    type: "button",
                    "aria-pressed": String(isSelected),
                    "aria-disabled": isDisabled ? "true" : undefined,
                    tabindex: part.api.roving.tabIndex(state, part),
                    "data-selected": isSelected ? "" : undefined,
                    "data-disabled": isDisabled ? "" : undefined,
                    "data-focused": state.focused === part.key ? "" : undefined,
                };
            },
            press: ({ api, key, props }, event) => {
                if (props.disabled) return;
                api.activate(key, event);
            },
            on: {
                keydown: (event, { el, api }) => {
                    if (el) api.roving.keydown(event, el);
                },
            },
            bind: (el, part) => {
                const cleanups = [
                    part.api.roving.bind(el, part),
                    part.api.recovery.bind(el, part),
                ];
                return () => cleanups.forEach((cleanup) => cleanup());
            },
        }),
    }),
    agent: {
        actions: ["select", "toggle", "focusItem"],
    },
});
