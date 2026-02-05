export type DeviceTier = "low" | "balanced" | "high";

export function getDeviceTier(): DeviceTier {
  if (typeof navigator === "undefined") return "balanced";
  const nav = navigator as Navigator & { deviceMemory?: number };

  const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
  const cores = typeof navigator.hardwareConcurrency === "number"
    ? navigator.hardwareConcurrency
    : 8;

  if (memory <= 4 || cores <= 4) return "low";
  if (memory <= 8 || cores <= 6) return "balanced";
  return "high";
}
