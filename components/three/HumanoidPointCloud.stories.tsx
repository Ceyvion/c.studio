import type { Meta, StoryObj } from '@storybook/react';
import { Canvas } from '@react-three/fiber';

import HumanoidPointCloud from './HumanoidPointCloud';

// Canvas wrapper for Three.js components in Storybook
function ThreeCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0f0f0f' }}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 48, near: 0.1, far: 100, position: [0, 0.8, 3] }}
        gl={{ antialias: true, alpha: true }}
      >
        {children}
      </Canvas>
    </div>
  );
}

const meta: Meta<typeof HumanoidPointCloud> = {
  title: 'Three/HumanoidPointCloud',
  component: HumanoidPointCloud,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'dark' },
  },
  decorators: [
    (Story) => (
      <ThreeCanvas>
        <Story />
      </ThreeCanvas>
    ),
  ],
  argTypes: {
    pointCount: {
      control: { type: 'range', min: 500, max: 5000, step: 100 },
      description: 'Number of points in the humanoid mesh',
    },
    animate: {
      control: 'boolean',
      description: 'Enable breathing animation',
    },
    position: {
      control: 'object',
      description: 'Position of the humanoid in 3D space',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HumanoidPointCloud>;

export const Default: Story = {
  args: {
    pointCount: 2500,
    position: [0, -0.85, 0],
    animate: true,
  },
};

export const Static: Story = {
  args: {
    pointCount: 2500,
    position: [0, -0.85, 0],
    animate: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Static humanoid without breathing animation.',
      },
    },
  },
};

export const HighDetail: Story = {
  args: {
    pointCount: 4500,
    position: [0, -0.85, 0],
    animate: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Higher point density for more detailed visualization.',
      },
    },
  },
};

export const LowDetail: Story = {
  args: {
    pointCount: 1000,
    position: [0, -0.85, 0],
    animate: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Lower point density for performance or stylistic choice.',
      },
    },
  },
};

export const OffsetPosition: Story = {
  args: {
    pointCount: 2500,
    position: [1.5, -0.85, 0],
    animate: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Humanoid positioned to the right side (typical layout position).',
      },
    },
  },
};
