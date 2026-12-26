import {
    type ChangeDetails,
    type ReorderDraft,
    createChange,
    createFocusRecovery,
    createReorder,
    createRovingFocus,
    createSelection,
    definePrimitive,
} from "@ui-sdk/core";

export type SortableListOptions = {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[], details: ChangeDetails<"drag" | "move-key" | "imperative">) => void;
    selected?: string[];
    defaultSelected?: string[];
    onSelectedChange?: (selected: string[], details: ChangeDetails<"item-press">) => void;
};

export type SortableListState = {
    value: string[];
    moving: ReorderDraft | null;
    focused: string | null;
    selected: string[];
};

export const sortableListPrimitive = definePrimitive({
    name: "sortable-list",
    options: {
        value: "list",
        defaultValue: "list",
        onValueChange: "callback",
        selected: "list",
        defaultSelected: "list",
        onSelectedChange: "callback",
    },
    controlled: ["value", "selected"],
    state: (options: SortableListOptions): SortableListState => ({
        value: options.value ?? options.defaultValue ?? [],
        moving: null,
        focused: null,
        selected: options.selected ?? options.defaultSelected ?? [],
    }),
    sync: (options: SortableListOptions) => ({
        ...(options.value !== undefined ? { value: options.value } : {}),
        ...(options.selected !== undefined ? { selected: options.selected } : {}),
    }),
    api: (context) => {
        const change = createChange(context);
        const roving = createRovingFocus(context, {
            slot: "item",
            key: "focused",
            orientation: () => "vertical",
            loop: () => true,
        });

        const selection = createSelection(context, {
            key: "selected",
            set: (selected, details) => change("selected", selected, details),
            order: () => context.store.get().value,
            multiple: () => true,
        });

        const recovery = createFocusRecovery<{ value: string }>({
            fallback: (lost) => {
                const items = roving.items();
                const at = items.findIndex((i) => i.key === lost.key);
                return (items[at + 1] ?? items[at - 1] ?? items.at(-1))?.el;
            },
        });

        const reorder = createReorder(context, {
            slot: "item",
            key: "value",
            draft: "moving",
            set: (value, details) => change("value", value, details),
            group: (key) => {
                const { selected } = context.store.get();
                return selected.includes(key) ? selected : [key];
            },
        });

        return {
            roving,
            selection,
            recovery,
            reorder,
            move: (key: string, index: number) => reorder.move(key, index),
            grab: (key: string) => reorder.grab(key),
            drop: () => reorder.drop(),
            cancel: () => reorder.cancel(),
            toggleSelect: (key: string, event?: Event) =>
                selection.toggle(key, { reason: "item-press", event }),
        };
    },
    slots: (slot) => ({
        root: slot({
            attrs: () => ({
                role: "listbox",
                tabindex: "-1",
            }),
        }),
        item: slot<{ value: string }>({
            role: "option",
            focus: "roving",
            props: { value: "string" },
            attrs: (state, part) => {
                const isGrabbed = part.api.reorder.moving(state, part.key);
                const isDragging = part.api.reorder.dragging(state, part.key);
                const isSelected = state.selected.includes(part.key);
                return {
                    "aria-selected": String(isSelected),
                    tabindex: part.api.roving.tabIndex(state, part),
                    "data-grabbed": isGrabbed ? "" : undefined,
                    "data-dragging": isDragging ? "" : undefined,
                    "data-selected": isSelected ? "" : undefined,
                };
            },
            press: ({ api, key }, event) => {
                api.toggleSelect(key, event);
            },
            on: {
                keydown: (event, { el, api, key }) => {
                    if (api.reorder.keydown(event, key)) return;
                    if (el) api.roving.keydown(event, el);
                },
            },
            bind: (el, part) => {
                const cleanups = [
                    part.api.roving.bind(el, part),
                    part.api.recovery.bind(el, part),
                    part.api.reorder.bind(el, part),
                ];
                return () => cleanups.forEach((c) => c());
            },
        }),
    }),
    agent: {
        actions: ["move", "grab", "drop", "cancel", "toggleSelect"],
    },
});
