import { fn } from "storybook/test";
import preview from "#.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  component: Button,
  parameters: {
    // type-safe!
    layout: "centered",
  },
  args: {
    children: "保存",
    size: "default",
    onClick: fn(),
  },
});

export default meta;

export const Primary = meta.story({});
