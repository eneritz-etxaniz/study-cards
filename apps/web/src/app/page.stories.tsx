import preview from "../../.storybook/preview";
import HomePage from "./page";

const meta = preview.meta({
  title: "Pages/Home",
  component: HomePage,
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story({});
