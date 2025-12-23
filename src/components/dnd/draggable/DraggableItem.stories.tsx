import preview from "#.storybook/preview";

import { DraggableItem } from "./DraggableItem";

const meta = preview.meta({
  component: DraggableItem,
  parameters: {
    // type-safe!
    layout: "centered",
  },
});

export default meta;

export const ListItem = meta.story({
  args: {
    payload: {
      kind: "LIST_ITEM",
      itemId: "task-1",
      listId: "list-a",
      index: 0,
    },
    children: "Drag me (LIST_ITEM payload)",
  },
});
export const TableRow = meta.story({
  args: {
    payload: {
      kind: "TABLE_ROW",
      rowId: "row-1",
      index: 3,
    },
    children: "Drag me (TABLE_ROW payload)",
  },
});
