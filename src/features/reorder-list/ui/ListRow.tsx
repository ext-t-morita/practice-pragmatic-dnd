// features/reorder-list/ui/ListRow.tsx
"use client";

import { DraggableItem } from "@/components/dnd/draggable/DraggableItem";
import type { DragPayload } from "@/components/dnd/types";
import type { Item } from "../model/types";

type Props = {
  listId: string;
  item: Item;
  index: number;
  isPinned: boolean;
};

export function ListRow({ listId, item, index, isPinned }: Props) {
  // payload は “業務データを特定する最小情報”
  const payload: DragPayload = {
    kind: "LIST_ITEM",
    listId,
    itemId: item.id,
    index, // 発生源 index
    isPinned,
  };

  return (
    <DraggableItem payload={payload}>
      {/* 見た目は children 側で自由に。payload に見た目は入れない */}
      <div className="select-none">{item.title}</div>
    </DraggableItem>
  );
}
