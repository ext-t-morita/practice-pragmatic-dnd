import preview from "#.storybook/preview";

import { BasicDraggable } from "./BasicDraggable";

const meta = preview.meta({
  component: BasicDraggable,
  title: "components/dnd/draggable/BasicDraggable",
  parameters: {
    // type-safe!
    layout: "centered",
  },
});

export default meta;

export const Primary = meta.story({});
