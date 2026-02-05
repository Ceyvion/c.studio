import type { DeviceTier } from "@/lib/perf/device-tier";

export type ThemeName = "dark" | "light";

export type ThemePreset = {
  pointCount: number;
  lights: {
    ambient: number;
    key: { color: string; intensity: number; position: [number, number, number] };
    fill: { color: string; intensity: number; position: [number, number, number] };
    rim: { color: string; intensity: number; position: [number, number, number] };
  };
  bloom: {
    intensity: number;
    luminanceThreshold: number;
    luminanceSmoothing: number;
    radius: number;
  };
  humanoid: {
    coreBaseSize: number;
    coreOpacity: number;
    coreBloomBoost: number;
    glowBaseSize: number;
    glowOpacity: number;
    glowBloomBoost: number;
  };
  starfield: {
    count: number;
    radius: number;
    opacity: number;
    color: string;
    drift: number;
  };
};

const DARK_PRESET: ThemePreset = {
  pointCount: 3900,
  lights: {
    ambient: 0.21,
    key: { color: "#9dbdff", intensity: 0.94, position: [4.8, 6.2, 5.6] },
    fill: { color: "#b6c6dd", intensity: 0.44, position: [-4.6, 3.1, -2.2] },
    rim: { color: "#5b9cff", intensity: 0.62, position: [0.6, 2.6, -4.2] }
  },
  bloom: {
    intensity: 1.08,
    luminanceThreshold: 0.12,
    luminanceSmoothing: 0.28,
    radius: 0.5
  },
  humanoid: {
    coreBaseSize: 0.09,
    coreOpacity: 0.92,
    coreBloomBoost: 1.55,
    glowBaseSize: 0.14,
    glowOpacity: 0.38,
    glowBloomBoost: 2.35
  },
  starfield: {
    count: 1200,
    radius: 14,
    opacity: 0.68,
    color: "#eaf2ff",
    drift: 1
  }
};

const LIGHT_PRESET: ThemePreset = {
  pointCount: 3600,
  lights: {
    ambient: 0.2,
    key: { color: "#c7d8ff", intensity: 0.74, position: [4.4, 6, 5] },
    fill: { color: "#ffe6c7", intensity: 0.54, position: [-4.2, 3.4, -1.8] },
    rim: { color: "#86a6d9", intensity: 0.3, position: [0.4, 2.2, -4] }
  },
  bloom: {
    intensity: 0.54,
    luminanceThreshold: 0.26,
    luminanceSmoothing: 0.38,
    radius: 0.35
  },
  humanoid: {
    coreBaseSize: 0.08,
    coreOpacity: 0.58,
    coreBloomBoost: 1.1,
    glowBaseSize: 0.12,
    glowOpacity: 0.14,
    glowBloomBoost: 1.2
  },
  starfield: {
    count: 420,
    radius: 12,
    opacity: 0.22,
    color: "#1c2b49",
    drift: 0.7
  }
};

function scaleForTier(preset: ThemePreset, tier: DeviceTier): ThemePreset {
  if (tier === "high") return preset;

  if (tier === "balanced") {
    return {
      ...preset,
      pointCount: Math.round(preset.pointCount * 0.86),
      bloom: {
        ...preset.bloom,
        intensity: preset.bloom.intensity * 0.82
      },
      starfield: {
        ...preset.starfield,
        count: Math.round(preset.starfield.count * 0.72)
      }
    };
  }

  return {
    ...preset,
    pointCount: Math.round(preset.pointCount * 0.62),
    bloom: {
      ...preset.bloom,
      intensity: preset.bloom.intensity * 0.58
    },
    starfield: {
      ...preset.starfield,
      count: Math.round(preset.starfield.count * 0.5),
      opacity: preset.starfield.opacity * 0.8
    }
  };
}

export function getThemePreset(
  theme: ThemeName,
  tier: DeviceTier,
  reducedMotion: boolean
): ThemePreset {
  const base = theme === "dark" ? DARK_PRESET : LIGHT_PRESET;
  const scaled = scaleForTier(base, tier);

  if (!reducedMotion) return scaled;

  return {
    ...scaled,
    pointCount: Math.round(scaled.pointCount * 0.78),
    bloom: {
      ...scaled.bloom,
      intensity: scaled.bloom.intensity * 0.64
    },
    starfield: {
      ...scaled.starfield,
      drift: 0
    }
  };
}
