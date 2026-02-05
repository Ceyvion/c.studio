import type { Meta, StoryObj } from '@storybook/react';
import { Canvas } from '@react-three/fiber';

import { ScrollContext, type ScrollState } from '@/components/scroll/ScrollContext';

import StarfieldBackground from './StarfieldBackground';

// Mock scroll state for Storybook
const mockScrollState: ScrollState = {
  scrollY: 0,
  scrollProgress: 0,
  velocity: 0,
  currentSection: null,
  sectionProgress: {},
  sectionRanges: {},
  sections: [],
  scrollTo: () => {},
};

// Canvas wrapper for Three.js components in Storybook
function ThreeCanvas({ children, scrollProgress = 0 }: { children: React.ReactNode; scrollProgress?: number }) {
  const state = { ...mockScrollState, scrollProgress };
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0f0f0f' }}>
      <ScrollContext.Provider value={state}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ fov: 48, near: 0.1, far: 100, position: [0, 0, 5] }}
          gl={{ antialias: true, alpha: true }}
        >
          {children}
        </Canvas>
      </ScrollContext.Provider>
    </div>
  );
}

const meta: Meta<typeof StarfieldBackground> = {
  title: 'Three/StarfieldBackground',
  component: StarfieldBackground,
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
    starCount: {
      control: { type: 'range', min: 200, max: 3000, step: 100 },
      description: 'Number of stars in the field',
    },
    radius: {
      control: { type: 'range', min: 5, max: 25, step: 1 },
      description: 'Radius of the star distribution sphere',
    },
  },
};

export default meta;
type Story = StoryObj<typeof StarfieldBackground>;

export const Default: Story = {
  args: {
    starCount: 1100,
    radius: 12,
  },
};

export const Sparse: Story = {
  args: {
    starCount: 400,
    radius: 15,
  },
  parameters: {
    docs: {
      description: {
        story: 'A sparse starfield with fewer stars spread across a larger area.',
      },
    },
  },
};

export const Dense: Story = {
  args: {
    starCount: 2500,
    radius: 10,
  },
  parameters: {
    docs: {
      description: {
        story: 'A dense starfield with many stars in a compact area.',
      },
    },
  },
};

export const DistantGalaxy: Story = {
  args: {
    starCount: 1800,
    radius: 20,
  },
  parameters: {
    docs: {
      description: {
        story: 'Stars distributed across a very large radius for a distant galaxy effect.',
      },
    },
  },
};
