// components/dnd/draggable/BasicDraggable.tsx
"use client";

import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef } from "react";
import { Button } from "@/components/base/button";

export function BasicDraggable() {
  const ref = useRef<HTMLButtonElement | null>(null);

  const handleClick = () => {
    console.log("button clicked");
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      el.classList.add("opacity-50", "cursor-grabbing");
    };
    const clear = () => {
      el.classList.remove("opacity-50", "cursor-grabbing");
    };

    return draggable({
      element: el,
      onDragStart() {
        console.log("drag start");
        apply();
      },
      onDrop() {
        console.log("drag end");
        clear();
      },
    });
  }, []);

  return (
    <Button ref={ref} onClick={handleClick}>
      Drag me
    </Button>
  );
}
