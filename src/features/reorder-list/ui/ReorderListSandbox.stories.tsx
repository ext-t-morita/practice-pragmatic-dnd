import preview from "#.storybook/preview";
import { ReorderListSandbox } from "../ui/ReorderListSandbox";

const meta = preview.meta({
  component: ReorderListSandbox,
  parameters: {
    // type-safe!
    layout: "centered",
  },
  args: {
    listId: "list-a",
    title: "Reorder List Sandbox",
    initialItems: [
      { id: "task-1", title: "Task 1" },
      { id: "task-2", title: "Task 2" },
      { id: "task-3", title: "Task 3" },
    ],
  },
});

export default meta;

export const Primary = meta.story({});
