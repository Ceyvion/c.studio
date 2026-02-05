import {
  BufferGeometry,
  BoxGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  Matrix4,
  Mesh,
  SphereGeometry,
  Vector3
} from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

interface SegmentConfig {
  type: "sphere" | "cylinder" | "box";
  position: [number, number, number];
  rotation?: [number, number, number];
  scale: [number, number, number];
  pointDensity?: number; // Relative density multiplier
}

// Anatomically-inspired skeletal segments
// All coordinates relative to center, Y-up, standing pose
const HUMANOID_SEGMENTS: Record<string, SegmentConfig> = {
  // Head & Neck
  head: {
    type: "sphere",
    position: [0, 1.68, 0],
    scale: [0.11, 0.14, 0.11],
    pointDensity: 1.2
  },
  neck: {
    type: "cylinder",
    position: [0, 1.52, 0],
    scale: [0.04, 0.08, 0.04],
    pointDensity: 0.8
  },

  // Torso
  upperChest: {
    type: "box",
    position: [0, 1.38, 0],
    scale: [0.26, 0.12, 0.1],
    pointDensity: 1.1
  },
  lowerChest: {
    type: "box",
    position: [0, 1.22, 0],
    scale: [0.24, 0.14, 0.09],
    pointDensity: 1.0
  },
  abdomen: {
    type: "box",
    position: [0, 1.05, 0],
    scale: [0.2, 0.12, 0.08],
    pointDensity: 0.9
  },
  pelvis: {
    type: "box",
    position: [0, 0.88, 0],
    scale: [0.22, 0.1, 0.1],
    pointDensity: 1.0
  },

  // Left Arm
  shoulderL: {
    type: "sphere",
    position: [-0.2, 1.42, 0],
    scale: [0.055, 0.055, 0.055],
    pointDensity: 0.7
  },
  upperArmL: {
    type: "cylinder",
    position: [-0.26, 1.26, 0],
    rotation: [0, 0, 0.15],
    scale: [0.04, 0.16, 0.04],
    pointDensity: 0.9
  },
  elbowL: {
    type: "sphere",
    position: [-0.3, 1.08, 0],
    scale: [0.035, 0.035, 0.035],
    pointDensity: 0.5
  },
  lowerArmL: {
    type: "cylinder",
    position: [-0.32, 0.92, 0],
    rotation: [0, 0, 0.08],
    scale: [0.032, 0.14, 0.032],
    pointDensity: 0.9
  },
  wristL: {
    type: "sphere",
    position: [-0.34, 0.76, 0],
    scale: [0.028, 0.028, 0.028],
    pointDensity: 0.4
  },
  handL: {
    type: "box",
    position: [-0.35, 0.68, 0],
    scale: [0.05, 0.08, 0.02],
    pointDensity: 0.8
  },

  // Right Arm (mirrored)
  shoulderR: {
    type: "sphere",
    position: [0.2, 1.42, 0],
    scale: [0.055, 0.055, 0.055],
    pointDensity: 0.7
  },
  upperArmR: {
    type: "cylinder",
    position: [0.26, 1.26, 0],
    rotation: [0, 0, -0.15],
    scale: [0.04, 0.16, 0.04],
    pointDensity: 0.9
  },
  elbowR: {
    type: "sphere",
    position: [0.3, 1.08, 0],
    scale: [0.035, 0.035, 0.035],
    pointDensity: 0.5
  },
  lowerArmR: {
    type: "cylinder",
    position: [0.32, 0.92, 0],
    rotation: [0, 0, -0.08],
    scale: [0.032, 0.14, 0.032],
    pointDensity: 0.9
  },
  wristR: {
    type: "sphere",
    position: [0.34, 0.76, 0],
    scale: [0.028, 0.028, 0.028],
    pointDensity: 0.4
  },
  handR: {
    type: "box",
    position: [0.35, 0.68, 0],
    scale: [0.05, 0.08, 0.02],
    pointDensity: 0.8
  },

  // Left Leg
  hipL: {
    type: "sphere",
    position: [-0.1, 0.82, 0],
    scale: [0.06, 0.06, 0.06],
    pointDensity: 0.7
  },
  upperLegL: {
    type: "cylinder",
    position: [-0.1, 0.6, 0],
    scale: [0.055, 0.2, 0.055],
    pointDensity: 1.0
  },
  kneeL: {
    type: "sphere",
    position: [-0.1, 0.38, 0],
    scale: [0.045, 0.045, 0.045],
    pointDensity: 0.6
  },
  lowerLegL: {
    type: "cylinder",
    position: [-0.1, 0.2, 0],
    scale: [0.042, 0.18, 0.042],
    pointDensity: 1.0
  },
  ankleL: {
    type: "sphere",
    position: [-0.1, 0.04, 0],
    scale: [0.032, 0.032, 0.032],
    pointDensity: 0.4
  },
  footL: {
    type: "box",
    position: [-0.1, 0.02, 0.04],
    scale: [0.05, 0.03, 0.1],
    pointDensity: 0.7
  },

  // Right Leg (mirrored)
  hipR: {
    type: "sphere",
    position: [0.1, 0.82, 0],
    scale: [0.06, 0.06, 0.06],
    pointDensity: 0.7
  },
  upperLegR: {
    type: "cylinder",
    position: [0.1, 0.6, 0],
    scale: [0.055, 0.2, 0.055],
    pointDensity: 1.0
  },
  kneeR: {
    type: "sphere",
    position: [0.1, 0.38, 0],
    scale: [0.045, 0.045, 0.045],
    pointDensity: 0.6
  },
  lowerLegR: {
    type: "cylinder",
    position: [0.1, 0.2, 0],
    scale: [0.042, 0.18, 0.042],
    pointDensity: 1.0
  },
  ankleR: {
    type: "sphere",
    position: [0.1, 0.04, 0],
    scale: [0.032, 0.032, 0.032],
    pointDensity: 0.4
  },
  footR: {
    type: "box",
    position: [0.1, 0.02, 0.04],
    scale: [0.05, 0.03, 0.1],
    pointDensity: 0.7
  },

  // Spine detail (for better silhouette)
  spine1: {
    type: "cylinder",
    position: [0, 1.3, -0.02],
    scale: [0.025, 0.06, 0.025],
    pointDensity: 0.5
  },
  spine2: {
    type: "cylinder",
    position: [0, 1.16, -0.02],
    scale: [0.025, 0.06, 0.025],
    pointDensity: 0.5
  },
  spine3: {
    type: "cylinder",
    position: [0, 1.02, -0.02],
    scale: [0.025, 0.06, 0.025],
    pointDensity: 0.5
  }
};


// Synchronous version for Three.js use
function createSegmentGeometrySync(config: SegmentConfig): BufferGeometry {
  let geometry: BufferGeometry;

  switch (config.type) {
    case "sphere":
      geometry = new SphereGeometry(1, 16, 12);
      break;
    case "cylinder":
      geometry = new CylinderGeometry(1, 1, 1, 12, 4);
      break;
    case "box":
      geometry = new BoxGeometry(1, 1, 1, 4, 4, 4);
      break;
    default:
      geometry = new SphereGeometry(1, 8, 6);
  }

  // Apply scale
  const scaleMatrix = new Matrix4();
  scaleMatrix.makeScale(config.scale[0], config.scale[1], config.scale[2]);
  geometry.applyMatrix4(scaleMatrix);

  // Apply rotation if specified
  if (config.rotation) {
    const rotX = new Matrix4().makeRotationX(config.rotation[0]);
    const rotY = new Matrix4().makeRotationY(config.rotation[1]);
    const rotZ = new Matrix4().makeRotationZ(config.rotation[2]);
    geometry.applyMatrix4(rotX);
    geometry.applyMatrix4(rotY);
    geometry.applyMatrix4(rotZ);
  }

  // Apply translation
  const translateMatrix = new Matrix4();
  translateMatrix.makeTranslation(
    config.position[0],
    config.position[1],
    config.position[2]
  );
  geometry.applyMatrix4(translateMatrix);

  return geometry;
}

function samplePointsFromGeometry(
  geometry: BufferGeometry,
  count: number,
  jitter: number = 0.004
): {
  positions: Float32Array;
  normals: Float32Array;
  sizes: Float32Array;
  phases: Float32Array;
} {
  const mesh = new Mesh(geometry);
  const sampler = new MeshSurfaceSampler(mesh).build();
  const sampledPositions = new Float32Array(count * 3);
  const sampledNormals = new Float32Array(count * 3);
  const sampledSizes = new Float32Array(count);
  const sampledPhases = new Float32Array(count);
  const point = new Vector3();
  const normal = new Vector3();

  for (let i = 0; i < count; i++) {
    sampler.sample(point, normal);
    normal.normalize();

    // Tiny normal-aligned jitter keeps a clean silhouette but breaks rigid edges.
    point.addScaledVector(normal, jitter * (Math.random() - 0.5));

    sampledPositions[i * 3 + 0] = point.x;
    sampledPositions[i * 3 + 1] = point.y;
    sampledPositions[i * 3 + 2] = point.z;

    sampledNormals[i * 3 + 0] = normal.x;
    sampledNormals[i * 3 + 1] = normal.y;
    sampledNormals[i * 3 + 2] = normal.z;

    const torsoBias = 1 - Math.min(1, Math.abs(point.y - 1.0) / 1.2);
    sampledSizes[i] = 0.72 + Math.random() * 0.8 + torsoBias * 0.2;
    sampledPhases[i] = Math.random() * Math.PI * 2;
  }

  return {
    positions: sampledPositions,
    normals: sampledNormals,
    sizes: sampledSizes,
    phases: sampledPhases
  };
}

export function createHumanoidPointCloud(
  totalPoints: number = 2500
): BufferGeometry {
  const segments = Object.entries(HUMANOID_SEGMENTS);
  const totalDensity = segments.reduce(
    (sum, [, config]) => sum + (config.pointDensity ?? 1),
    0
  );
  const weightedAllocations = segments.map(([name, config]) => {
    const density = config.pointDensity ?? 1;
    const weightedCount = (density / totalDensity) * totalPoints;
    const baseCount = Math.floor(weightedCount);
    return {
      name,
      config,
      count: baseCount,
      fraction: weightedCount - baseCount
    };
  });

  let assignedCount = weightedAllocations.reduce(
    (sum, segment) => sum + segment.count,
    0
  );
  if (assignedCount < totalPoints) {
    weightedAllocations
      .slice()
      .sort((a, b) => b.fraction - a.fraction)
      .slice(0, totalPoints - assignedCount)
      .forEach((segment) => {
        segment.count += 1;
        assignedCount += 1;
      });
  }

  const allPositions: number[] = [];
  const allNormals: number[] = [];
  const allSizes: number[] = [];
  const allPhases: number[] = [];

  for (const { config, count: segmentPoints } of weightedAllocations) {
    if (segmentPoints < 1) continue;

    const segmentGeo = createSegmentGeometrySync(config);
    const sampled = samplePointsFromGeometry(segmentGeo, segmentPoints);

    for (let i = 0; i < sampled.positions.length; i++) {
      allPositions.push(sampled.positions[i]);
      allNormals.push(sampled.normals[i]);
    }
    for (let i = 0; i < sampled.sizes.length; i++) {
      allSizes.push(sampled.sizes[i]);
      allPhases.push(sampled.phases[i]);
    }

    segmentGeo.dispose();
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(new Float32Array(allPositions), 3)
  );
  geometry.setAttribute(
    "normal",
    new Float32BufferAttribute(new Float32Array(allNormals), 3)
  );
  geometry.setAttribute(
    "aSize",
    new Float32BufferAttribute(new Float32Array(allSizes), 1)
  );
  geometry.setAttribute(
    "aPhase",
    new Float32BufferAttribute(new Float32Array(allPhases), 1)
  );
  geometry.computeBoundingSphere();

  return geometry;
}

// Export segment data for testing
export const SEGMENTS = HUMANOID_SEGMENTS;

// Get bounding box info for testing
export function getHumanoidBounds(): {
  minY: number;
  maxY: number;
  minX: number;
  maxX: number;
} {
  let minY = Infinity,
    maxY = -Infinity;
  let minX = Infinity,
    maxX = -Infinity;

  for (const config of Object.values(HUMANOID_SEGMENTS)) {
    const y = config.position[1];
    const x = config.position[0];
    const scaleY = config.scale[1];
    const scaleX = config.scale[0];

    minY = Math.min(minY, y - scaleY);
    maxY = Math.max(maxY, y + scaleY);
    minX = Math.min(minX, x - scaleX);
    maxX = Math.max(maxX, x + scaleX);
  }

  return { minY, maxY, minX, maxX };
}
