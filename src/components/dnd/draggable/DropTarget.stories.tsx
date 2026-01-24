// components/dnd/core/DropTarget.stories.tsx
import preview from "#.storybook/preview";

import { DraggableItem } from "./DraggableItem";
import { DropTarget } from "./DropTarget";

const meta = preview.meta({
  component: DropTarget,
  parameters: {
    // type-safe!
    layout: "centered",
  },
});

export default meta;

export const Basic = meta.story({
  render: () => (
    <div className="flex gap-6 p-6">
      <div className="flex flex-col gap-3">
        <DraggableItem
          payload={{
            kind: "LIST_ITEM",
            itemId: "task-1",
            listId: "list-a",
            index: 0,
          }}
        >
          Task 1（LIST_ITEM）
        </DraggableItem>

        <DraggableItem
          payload={{
            kind: "TABLE_ROW",
            rowId: "row-1",
            index: 3,
          }}
        >
          Row 1（TABLE_ROW）
        </DraggableItem>
      </div>

      <div className="flex flex-col gap-3">
        <DropTarget
          data={{ kind: "LIST", listId: "list-a" }}
          accepts={["LIST_ITEM"]}
          showRejectState={true}
        >
          LIST は LIST_ITEM だけ受け入れる
        </DropTarget>

        <DropTarget
          data={{ kind: "LIST", listId: "list-b" }}
          accepts={["TABLE_ROW"]}
          showRejectState={false}
        >
          LIST は TABLE_ROW だけ受け入れる（LIST_ITEM は拒否）
        </DropTarget>
      </div>
    </div>
  ),
});
