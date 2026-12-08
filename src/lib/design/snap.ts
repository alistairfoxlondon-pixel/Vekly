/**
 * Snapping maths.
 *
 * Pure functions so the behaviour can be tested without a canvas: given the box
 * being dragged, the boxes of everything else and the page, return the small
 * offset that lines the selection up with the nearest edge or centre, plus the
 * guide positions to draw while the pointer is down.
 */

export interface SnapBox { left: number; top: number; width: number; height: number }
export interface SnapResult { dx: number; dy: number; guideX: number | null; guideY: number | null }

const edges = (box: SnapBox) => ({
  xs: [box.left, box.left + box.width / 2, box.left + box.width],
  ys: [box.top, box.top + box.height / 2, box.top + box.height],
});

/**
 * Closest snap within `threshold`, measuring from any of the moving box's three
 * x positions to any of the target's three. Ties prefer the smallest distance
 * and, at equal distance, the earliest candidate, which keeps dragging stable.
 * When a grid is given, its lines join the candidate pool at the same weight.
 */
export function computeSnap(moving: SnapBox, others: SnapBox[], page: { w: number; h: number }, threshold: number, grid = 0): SnapResult {
  const pageBox: SnapBox = { left: 0, top: 0, width: page.w, height: page.h };
  const targets = [pageBox, ...others];
  const movingEdges = edges(moving);
  let bestX: { delta: number; guide: number } | null = null;
  let bestY: { delta: number; guide: number } | null = null;

  for (const target of targets) {
    const targetEdges = edges(target);
    for (const from of movingEdges.xs) {
      for (const to of targetEdges.xs) {
        const delta = to - from;
        if (Math.abs(delta) > threshold) continue;
        if (!bestX || Math.abs(delta) < Math.abs(bestX.delta)) bestX = { delta, guide: to };
      }
    }
    for (const from of movingEdges.ys) {
      for (const to of targetEdges.ys) {
        const delta = to - from;
        if (Math.abs(delta) > threshold) continue;
        if (!bestY || Math.abs(delta) < Math.abs(bestY.delta)) bestY = { delta, guide: to };
      }
    }
  }

  if (grid > 0) {
    for (const from of movingEdges.xs) {
      const to = Math.round(from / grid) * grid;
      const delta = to - from;
      if (Math.abs(delta) > threshold) continue;
      if (!bestX || Math.abs(delta) < Math.abs(bestX.delta)) bestX = { delta, guide: to };
    }
    for (const from of movingEdges.ys) {
      const to = Math.round(from / grid) * grid;
      const delta = to - from;
      if (Math.abs(delta) > threshold) continue;
      if (!bestY || Math.abs(delta) < Math.abs(bestY.delta)) bestY = { delta, guide: to };
    }
  }

  return {
    dx: bestX ? bestX.delta : 0,
    dy: bestY ? bestY.delta : 0,
    guideX: bestX ? bestX.guide : null,
    guideY: bestY ? bestY.guide : null,
  };
}
