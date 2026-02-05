import type { Meta, StoryObj } from "@storybook/react";
import { Canvas } from "@react-three/fiber";

import { getThemePreset } from "@/lib/three/theme-presets";

import StarfieldBackground from "./StarfieldBackground";

function ThreeCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0b0f1a" }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ fov: 48, near: 0.1, far: 100, position: [0, 0, 5] }}
        gl={{ antialias: true, alpha: true }}
      >
        {children}
      </Canvas>
    </div>
  );
}

const darkPreset = getThemePreset("dark", "high", false);

const meta: Meta<typeof StarfieldBackground> = {
  title: "Three/StarfieldBackground",
  component: StarfieldBackground,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "dark" }
  },
  decorators: [
    (Story) => (
      <ThreeCanvas>
        <Story />
      </ThreeCanvas>
    )
  ]
};

export default meta;
type Story = StoryObj<typeof StarfieldBackground>;

export const Default: Story = {
  args: {
    settings: darkPreset.starfield,
    darkTheme: true,
    reducedMotion: false
  }
};

export const ReducedMotion: Story = {
  args: {
    settings: darkPreset.starfield,
    darkTheme: true,
    reducedMotion: true
  }
};
