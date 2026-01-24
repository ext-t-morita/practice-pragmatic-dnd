// components/dnd/types.ts

/**
 * DragPayload = 「ドラッグで運ぶ意図」
 * - kind: 必須（分岐のキー）
 * - id: 業務データを特定する
 * - index: 発生源の index（“開始時点”）
 *
 * 禁止：
 * - className / 色 / サイズなど “見た目” を入れる（UI都合が業務更新に侵入して壊れる）
 */
export type DragPayload =
  | {
      kind: "LIST_ITEM";
      itemId: string;
      listId: string;
      index: number;
    }
  | {
      kind: "TABLE_ROW";
      rowId: string;
      index: number;
    }
  | {
      kind: "SEAT";
      seatId: string;
      row: number;
      col: number;
    }
  | {
      kind: "NODE";
      nodeType: string;
    };

export type DropTargetData =
  | {
      kind: "LIST";
      listId: string;
    }
  | {
      kind: "LIST_ITEM";
      listId: string;
      index: number;
    };

/**
 * DnD の UI 状態は “業務 state” と分離。
 * drag 中に見た目を変えるためだけに使う。
 */
export type DndUiState = {
  activeId: string | null;
  activeKind: DragPayload["kind"] | null;
};

export const isListItem = (p: DragPayload): p is Extract<DragPayload, { kind: "LIST_ITEM" }> => {
  return p.kind === "LIST_ITEM";
};
