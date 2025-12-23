"use client";

import { useMemo } from "react";
import { createListStore } from "../model/store";
import { ListStoreProvider, useListStore } from "../model/store-context";
import type { Item } from "../model/types";
import { ListRow } from "./ListRow";

type Props = {
  title?: string;
  listId: string;
  initialItems: Item[];
};

/**
 * ✅ Storybook 用 “ミニアプリ”
 * - args で初期状態を与えるだけ
 * - DnD は実操作で確認
 * - ロジック検証は console / 画面の state 表示でやる
 */
export function ReorderListSandbox({ title = "DnD Sandbox", listId, initialItems }: Props) {
  // ✅ story ごとに store を独立させる
  // args が変わったら新しい store を作り直す（状態汚染を避ける）
  const store = useMemo(
    () =>
      createListStore({
        itemsByListId: { [listId]: initialItems },
      }),
    [listId, initialItems],
  );

  return (
    <ListStoreProvider store={store}>
      <SandboxInner title={title} listId={listId} />
    </ListStoreProvider>
  );
}

function SandboxInner(props: { title: string; listId: string }) {
  const items = useListStore((s) => s.itemsByListId[props.listId] ?? []);
  const dnd = useListStore((s) => s.dnd);

  return (
    <div className="space-y-3 p-4">
      <div className="font-medium text-sm">{props.title}</div>

      {/* 状態を“目視”できるように出す（デバッグ目的） */}
      <pre className="overflow-auto rounded-md border bg-background p-2 text-xs">
        {JSON.stringify({ dnd, items: items.map((x) => x.id) }, null, 2)}
      </pre>

      <div className="space-y-2">
        {items.map((item, index) => (
          <ListRow key={item.id} listId={props.listId} item={item} index={index} isPinned={false} />
        ))}
      </div>

      <div className="text-muted-foreground text-xs">
        DnD の動作確認は play ではなく、実際にマウス操作で行う。
      </div>
    </div>
  );
}
