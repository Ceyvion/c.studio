export type SectionModelId =
  | "intro"
  | "custom-software"
  | "consulting"
  | "case-studies"
  | "contact";

export const SECTION_MODELS: Record<
  SectionModelId,
  {
    label: string;
    points: number;
    camera: { position: [number, number, number]; lookAt: [number, number, number] };
  }
> = {
  intro: {
    label: "Intro",
    points: 1000,
    camera: { position: [0.0, 0.2, 3.4], lookAt: [0, 0, 0] }
  },
  "custom-software": {
    label: "Custom software",
    points: 900,
    camera: { position: [1.2, 0.5, 3.2], lookAt: [0, 0, 0] }
  },
  consulting: {
    label: "Consulting",
    points: 800,
    camera: { position: [-1.1, 0.7, 3.25], lookAt: [0, 0, 0] }
  },
  "case-studies": {
    label: "Case studies",
    points: 700,
    camera: { position: [0.9, -0.2, 3.0], lookAt: [0, 0, 0] }
  },
  contact: {
    label: "Contact",
    points: 650,
    camera: { position: [-0.5, -0.35, 3.15], lookAt: [0, 0, 0] }
  }
};

