import type { BufferGeometry } from "three";
import { PLYLoader as ThreePLYLoader } from "three/examples/jsm/loaders/PLYLoader.js";

const cache = new Map<string, Promise<BufferGeometry>>();

export function loadPLY(url: string) {
  const existing = cache.get(url);
  if (existing) return existing;

  const loader = new ThreePLYLoader();
  const promise = new Promise<BufferGeometry>((resolve, reject) => {
    loader.load(
      url,
      (geometry) => resolve(geometry),
      undefined,
      (error) => reject(error)
    );
  });

  cache.set(url, promise);
  return promise;
}

export function prefetchPLY(urls: string[]) {
  const run = () => {
    for (const url of urls) {
      void loadPLY(url).catch(() => {});
    }
  };

  if (typeof requestIdleCallback !== "undefined") {
    requestIdleCallback(run);
    return;
  }

  setTimeout(run, 250);
}

