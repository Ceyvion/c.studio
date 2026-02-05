export type ScrollMotionSnapshot = {
  scrollY: number;
  progress: number;
  velocity: number;
};

const motionSnapshot: ScrollMotionSnapshot = {
  scrollY: 0,
  progress: 0,
  velocity: 0
};

export function setScrollMotion(next: ScrollMotionSnapshot) {
  motionSnapshot.scrollY = next.scrollY;
  motionSnapshot.progress = next.progress;
  motionSnapshot.velocity = next.velocity;
}

export function getScrollMotion(): ScrollMotionSnapshot {
  return motionSnapshot;
}
