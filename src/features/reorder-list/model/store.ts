// features/reorder-list/model/store.ts

import { createStore } from "zustand/vanilla";
import type { DndUiState, DragPayload } from "@/components/dnd/types";
import type { Item } from "./types";

export type ListState = {
  // 業務 state（本物のデータ）
  itemsByListId: Record<string, Item[]>;

  // DnD UI state（後章で monitor で更新する想定）
  // DnD UI state（見た目用の一時状態）
  dnd: DndUiState;

  // 更新窓口（ルールをここに閉じる）
  setDndActive: (p: { activeId: string | null; activeKind: DragPayload["kind"] | null }) => void;
  /**
   * drop で確定する並べ替え（例）
   * この章では drop target をまだ作らないが、更新窓口だけ先に用意する
   */
  reorderListItem: (a: { listId: string; fromIndex: number; toIndex: number }) => void;
};

export type ListStore = ReturnType<typeof createListStore>;

function reorder<T>(arr: readonly T[], from: number, to: number): T[] {
  const length = arr.length;

  // 不正な index は「何もしない」で返す（例外にしない方がDnDでは安全）
  if (length === 0) return [];
  if (from < 0 || from >= length) return arr.slice();

  // to は 0..length-1 に丸める（DnD の計算ミス耐性）
  const clampedTo = Math.max(0, Math.min(to, length - 1));

  if (from === clampedTo) return arr.slice();

  const next = arr.slice();

  // splice の結果は T[] だが、要素アクセスは T | undefined になり得る
  const removed = next.splice(from, 1);
  const moved = removed[0];
  if (moved === undefined) {
    // ここに来るのは基本「想定外」だが、型的に安全にする
    return arr.slice();
  }

  next.splice(clampedTo, 0, moved);
  return next;
}

/**
 * ✅ 重要：Storybook のために “ストアを生成する関数” にする
 * - module global の store を作らない
 * - story ごとに store を作って隔離する
 */
export function createListStore(initial: Pick<ListState, "itemsByListId">) {
  return createStore<ListState>((set) => ({
    itemsByListId: initial.itemsByListId,
    dnd: { activeId: null, activeKind: null },

    setDndActive: ({ activeId, activeKind }) =>
      set((s) => ({ dnd: { ...s.dnd, activeId, activeKind } })),

    reorderListItem: ({ listId, fromIndex, toIndex }) =>
      set((s) => {
        const items = s.itemsByListId[listId] ?? [];
        return {
          itemsByListId: {
            ...s.itemsByListId,
            [listId]: reorder(items, fromIndex, toIndex),
          },
        };
      }),
  }));
}
