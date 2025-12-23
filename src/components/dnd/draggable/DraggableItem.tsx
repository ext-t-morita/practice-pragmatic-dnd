// components/dnd/core/DraggableItem.tsx
"use client";

import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef } from "react";
import { Button } from "@/components/base/button";
import type { DragPayload } from "../types";

type Props = {
  payload: DragPayload;
  children: React.ReactNode;
};

/**
 * DraggableItem の責務：
 * - DOM 要素を draggable に登録する（副作用）
 * - payload を “ドラッグ開始時に返す” だけ
 *
 * 重要：
 * - payload が変わっても draggable を再登録しない（多重登録・不安定化を防ぐ）
 * - そのため payload は ref に保持して getInitialData で参照する
 */
export function DraggableItem({ payload, children }: Props) {
  const elRef = useRef<HTMLButtonElement | null>(null);

  // 最新 payload を保持する（再レンダリングで更新される）
  const payloadRef = useRef<DragPayload>(payload);
  // ✅ 最新 payload の反映は “副作用” として effect でやる
  useEffect(() => {
    payloadRef.current = payload;
  }, [payload]);

  useEffect(() => {
    // effect 実行時点の DOM を確定させる（cleanup の整合性のため）
    const el = elRef.current;
    if (!el) return;

    // draggable() は DOM にイベントを直接登録する副作用
    // DOM にイベント登録する副作用なので useEffect 必須
    // 戻り値は “登録解除” の cleanup 関数
    return draggable({
      element: el,

      /**
       * getInitialData は「ドラッグ開始時に運ぶ payload」。
       * ここで返した payload が drop 側に届く。
       *
       * 重要：
       * - “今この瞬間の payload” を返して良いが、
       *   基本は「開始時点で固定」する発想の方が安全。
       *
       * ドラッグ開始時に payload を返す
       * payloadRef を参照することで “最新値” を返せる
       * かつ draggable の再登録は不要になる
       */
      // getInitialData は drag 開始時に payloadRef.current を読むので、最新 payload を返せる
      getInitialData: () => payloadRef.current,
      onDragStart() {
        console.log("drag start payload=", payloadRef.current);
      },
      onDrop() {
        console.log("drag end");
      },
    });
  }, []); // draggable の登録は [] で固定（多重登録しない）

  return (
    <Button className="cursor-grab·text-foreground" ref={elRef}>
      {children}
    </Button>
  );
}
