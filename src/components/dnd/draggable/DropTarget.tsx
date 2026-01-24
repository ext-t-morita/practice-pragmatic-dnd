// components/dnd/core/DropTarget.tsx
"use client";

import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { DragPayload, DropTargetData } from "../types";

type Props = {
  data: DropTargetData;
  accepts: DragPayload["kind"][];
  children: React.ReactNode;

  /**
   * Drop 不可のときも “反応” したい場合に true
   * - true: hover はするが destructive 表示
   * - false: canDrop false のとき enter 扱いにならず hover しない（ライブラリ仕様に依存）
   */
  showRejectState?: boolean;
};

/**
 * 1) library境界のunknownを安全に扱うための型ガード
 * 2) 必要最小限のチェックだけ行う（kind が一致し、必須キーがある）
 */
const isObject = (value: unknown): value is object => {
  return typeof value === "object" && value !== null;
};

// あくまで Candidate の一時的な型
type DragPayloadCandidate = {
  kind?: DragPayload["kind"];
  itemId?: unknown;
  listId?: unknown;
  index?: unknown;
  rowId?: unknown;
  seatId?: unknown;
  row?: unknown;
  col?: unknown;
  nodeType?: unknown;
};

// 型ガード関数
function isDragPayload(value: unknown): value is DragPayload {
  if (!isObject(value)) return false;
  const v = value as DragPayloadCandidate;
  if (typeof v.kind !== "string") return false;

  switch (v.kind) {
    case "LIST_ITEM":
      return (
        typeof v.itemId === "string" && typeof v.listId === "string" && typeof v.index === "number"
      );
    case "TABLE_ROW":
      return typeof v.rowId === "string" && typeof v.index === "number";
    case "SEAT":
      return typeof v.seatId === "string" && typeof v.row === "number" && typeof v.col === "number";
    case "NODE":
      return typeof v.nodeType === "string";
    default:
      return false;
  }
}

/**
 * Drop可能なコンポーネントの設定
 */
export function DropTarget({ data, accepts, children, showRejectState = true }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  // UI 用の短命 state（業務 state に混ぜない）そのため、Zustand などにも混ぜない
  const [isOver, setIsOver] = useState(false);
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null); // null=未判定

  // 最新の data / accepts を ref に入れて、登録は 1 回にする
  const dataRef = useRef<DropTargetData>(data);
  const acceptsRef = useRef<Props["accepts"]>(accepts);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useEffect(() => {
    acceptsRef.current = accepts;
  }, [accepts]);

  useEffect(() => {
    if (!ref.current) return;

    const getDropState = (raw: unknown) => {
      if (!isDragPayload(raw)) {
        return { known: false, allowed: false };
      }
      const allowed = acceptsRef.current.includes(raw.kind);
      return { known: true, allowed };
    };

    return dropTargetForElements({
      element: ref.current,

      // Drop target 側の自己紹介（最新値を返す）
      getData: () => dataRef.current,

      // 置けるかどうか（unknown を検証してから判定）
      canDrop: ({ source }) => {
        const state = getDropState(source.data);
        if (!state.known) return false;
        return state.allowed || showRejectState;
      },

      // UI制御
      onDragEnter: ({ source }) => {
        const { known, allowed } = getDropState(source.data);
        if (!known) return;

        // showRejectState=false の場合は、拒否時は hover 表示を抑制
        if (!allowed && !showRejectState) {
          setIsOver(false);
          setIsAllowed(false);
          return;
        }

        setIsOver(true);
        setIsAllowed(allowed);
      },

      onDragLeave: () => {
        setIsOver(false);
        setIsAllowed(null);
      },

      onDrop: () => {
        // この章では “dropされた” こと自体は扱わない（次章monitorへ）
        setIsOver(false);
        setIsAllowed(null);
      },
    });
  }, [showRejectState]);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border p-2 transition",
        "border-border bg-background",

        // allowed hover
        isOver && isAllowed === true && "bg-accent ring-2 ring-ring",

        // rejected hover（Exerciseで使う）
        isOver && isAllowed === false && "bg-destructive/20 ring-2 ring-destructive",
      )}
    >
      {children}
    </div>
  );
}
