import type { Meta, StoryObj } from "@storybook/react";
import { Canvas } from "@react-three/fiber";

import { getThemePreset } from "@/lib/three/theme-presets";

import HumanoidPointCloud from "./HumanoidPointCloud";

function ThreeCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0b0f1a" }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ fov: 48, near: 0.1, far: 100, position: [0, 0.8, 3] }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 6, 4]} intensity={0.8} />
        {children}
      </Canvas>
    </div>
  );
}

const darkPreset = getThemePreset("dark", "high", false);

const meta: Meta<typeof HumanoidPointCloud> = {
  title: "Three/HumanoidPointCloud",
  component: HumanoidPointCloud,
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
  ],
  argTypes: {
    pointCount: {
      control: { type: "range", min: 500, max: 5000, step: 100 },
      description: "Number of points in the humanoid mesh"
    },
    animate: {
      control: "boolean",
      description: "Enable breathing animation"
    },
    reducedMotion: {
      control: "boolean",
      description: "Disable animation and use static pose"
    },
    position: {
      control: "object",
      description: "Position of the humanoid in 3D space"
    }
  }
};

export default meta;
type Story = StoryObj<typeof HumanoidPointCloud>;

const baseArgs = {
  darkTheme: true,
  preset: darkPreset
};

export const Default: Story = {
  args: {
    ...baseArgs,
    pointCount: 2500,
    position: [0, -0.85, 0],
    animate: true,
    reducedMotion: false
  }
};

export const Static: Story = {
  args: {
    ...baseArgs,
    pointCount: 2500,
    position: [0, -0.85, 0],
    animate: false,
    reducedMotion: true
  }
};

export const HighDetail: Story = {
  args: {
    ...baseArgs,
    pointCount: 4500,
    position: [0, -0.85, 0],
    animate: true,
    reducedMotion: false
  }
};

export const LowDetail: Story = {
  args: {
    ...baseArgs,
    pointCount: 1000,
    position: [0, -0.85, 0],
    animate: true,
    reducedMotion: false
  }
};
