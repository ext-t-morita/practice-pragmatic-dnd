import preview from "#.storybook/preview";
import { ListRow } from "./ListRow";

const meta = preview.meta({
  component: ListRow,
  parameters: {
    // type-safe!
    layout: "centered",
  },
});

export default meta;

export const Default = meta.story({
  args: {
    listId: "list-a",
    index: 0,
    item: { id: "task-1", title: "Task 1" },
    isPinned: false,
  },
});
