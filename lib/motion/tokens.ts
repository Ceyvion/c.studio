export const MOTION_TOKENS = {
  durations: {
    xxs: 0.09,
    xs: 0.14,
    sm: 0.22,
    md: 0.32,
    lg: 0.52
  },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
    emphasized: "cubic-bezier(0.2, 0.8, 0.2, 1)"
  }
} as const;

export type TransitionVariant = "default" | "gentle";
