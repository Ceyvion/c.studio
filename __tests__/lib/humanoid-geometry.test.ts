import { describe, it, expect } from 'vitest';
import { createHumanoidPointCloud, getHumanoidBounds, SEGMENTS } from '@/lib/three/humanoid-geometry';

describe('createHumanoidPointCloud', () => {
  it('generates geometry with approximately the requested point count', () => {
    const geometry = createHumanoidPointCloud(2500);
    const positions = geometry.getAttribute('position');

    // Allow some variance due to rounding in segment distribution
    expect(positions.count).toBeGreaterThan(2000);
    expect(positions.count).toBeLessThan(3000);

    geometry.dispose();
  });

  it('generates geometry with lower point counts', () => {
    const geometry = createHumanoidPointCloud(500);
    const positions = geometry.getAttribute('position');

    expect(positions.count).toBeGreaterThan(300);
    expect(positions.count).toBeLessThan(700);

    geometry.dispose();
  });

  it('generates geometry with higher point counts', () => {
    const geometry = createHumanoidPointCloud(5000);
    const positions = geometry.getAttribute('position');

    expect(positions.count).toBeGreaterThan(4000);
    expect(positions.count).toBeLessThan(6000);

    geometry.dispose();
  });

  it('generates points within reasonable humanoid bounding box', () => {
    const geometry = createHumanoidPointCloud(1000);
    const positions = geometry.getAttribute('position');

    // Check all points are within expected bounds
    // Humanoid should be roughly 2 units tall, 1 unit wide
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      // X bounds (width): arms extend roughly -0.5 to 0.5
      expect(x).toBeGreaterThan(-1);
      expect(x).toBeLessThan(1);

      // Y bounds (height): feet at ~0, head at ~1.8
      expect(y).toBeGreaterThan(-0.2);
      expect(y).toBeLessThan(2.0);

      // Z bounds (depth): relatively shallow
      expect(z).toBeGreaterThan(-0.3);
      expect(z).toBeLessThan(0.3);
    }

    geometry.dispose();
  });

  it('has valid bounding sphere', () => {
    const geometry = createHumanoidPointCloud(2500);

    expect(geometry.boundingSphere).not.toBeNull();
    expect(geometry.boundingSphere?.radius).toBeGreaterThan(0);
    expect(geometry.boundingSphere?.radius).toBeLessThan(3);

    geometry.dispose();
  });
});

describe('getHumanoidBounds', () => {
  it('returns valid bounds', () => {
    const bounds = getHumanoidBounds();

    expect(bounds.minY).toBeLessThan(bounds.maxY);
    expect(bounds.minX).toBeLessThan(bounds.maxX);

    // Height should be approximately 0 to 1.8 (standing humanoid)
    expect(bounds.minY).toBeLessThan(0.1);
    expect(bounds.maxY).toBeGreaterThan(1.5);

    // Width should be symmetric around 0
    expect(bounds.minX).toBeLessThan(0);
    expect(bounds.maxX).toBeGreaterThan(0);
  });
});

describe('SEGMENTS', () => {
  it('contains expected body parts', () => {
    const expectedParts = [
      'head', 'neck', 'upperChest', 'pelvis',
      'upperArmL', 'upperArmR', 'lowerArmL', 'lowerArmR',
      'upperLegL', 'upperLegR', 'lowerLegL', 'lowerLegR'
    ];

    for (const part of expectedParts) {
      expect(SEGMENTS).toHaveProperty(part);
    }
  });

  it('has symmetric left/right body parts', () => {
    // Check that left/right pairs have mirrored X positions
    const pairs = [
      ['shoulderL', 'shoulderR'],
      ['upperArmL', 'upperArmR'],
      ['hipL', 'hipR'],
      ['upperLegL', 'upperLegR'],
    ];

    for (const [left, right] of pairs) {
      const leftPos = SEGMENTS[left].position;
      const rightPos = SEGMENTS[right].position;

      // X positions should be mirrored (opposite signs)
      expect(leftPos[0]).toBeLessThan(0);
      expect(rightPos[0]).toBeGreaterThan(0);
      expect(Math.abs(leftPos[0])).toBeCloseTo(Math.abs(rightPos[0]), 2);

      // Y and Z positions should be the same
      expect(leftPos[1]).toBeCloseTo(rightPos[1], 2);
      expect(leftPos[2]).toBeCloseTo(rightPos[2], 2);
    }
  });

  it('all segments have valid configurations', () => {
    for (const [name, config] of Object.entries(SEGMENTS)) {
      // Valid type
      expect(['sphere', 'cylinder', 'box']).toContain(config.type);

      // Position is 3D vector
      expect(config.position).toHaveLength(3);

      // Scale is 3D vector with positive values
      expect(config.scale).toHaveLength(3);
      expect(config.scale[0]).toBeGreaterThan(0);
      expect(config.scale[1]).toBeGreaterThan(0);
      expect(config.scale[2]).toBeGreaterThan(0);

      // Point density is optional but should be positive if present
      if (config.pointDensity !== undefined) {
        expect(config.pointDensity).toBeGreaterThan(0);
      }
    }
  });
});
