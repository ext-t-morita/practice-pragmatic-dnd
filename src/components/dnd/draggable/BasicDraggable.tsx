// components/dnd/draggable/BasicDraggable.tsx
"use client";

import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef } from "react";
import { Button } from "@/components/base/button";

export function BasicDraggable() {
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    return draggable({
      element: ref.current,
      onDragStart() {
        console.log("drag start");
      },
      onDrop() {
        console.log("drag end");
      },
    });
  }, []);

  return <Button ref={ref}>Drag me</Button>;
}
