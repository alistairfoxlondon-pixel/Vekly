/**
 * Arrangement maths for multi-selection.
 *
 * Kept free of Fabric so the behaviour is testable in Node: given the bounding
 * boxes of the selected objects, return the offset each object needs. Alignment
 * follows the selection's own bounding box, which is what every design tool
 * does and what people expect when they select three things and press centre.
 */

export interface Box { left: number; top: number; width: number; height: number }

export type AlignMode = 'left' | 'centerX' | 'right' | 'top' | 'middleY' | 'bottom';
export type DistributeAxis = 'x' | 'y';

export interface Delta { dx: number; dy: number }

const span = (boxes: Box[]) => {
  const left = Math.min(...boxes.map((b) => b.left));
  const top = Math.min(...boxes.map((b) => b.top));
  const right = Math.max(...boxes.map((b) => b.left + b.width));
  const bottom = Math.max(...boxes.map((b) => b.top + b.height));
  return { left, top, right, bottom, width: right - left, height: bottom - top };
};

export function alignDeltas(boxes: Box[], mode: AlignMode): Delta[] {
  if (boxes.length < 2) return boxes.map(() => ({ dx: 0, dy: 0 }));
  const outer = span(boxes);
  return boxes.map((box) => {
    switch (mode) {
      case 'left': return { dx: outer.left - box.left, dy: 0 };
      case 'centerX': return { dx: outer.left + outer.width / 2 - (box.left + box.width / 2), dy: 0 };
      case 'right': return { dx: outer.right - (box.left + box.width), dy: 0 };
      case 'top': return { dx: 0, dy: outer.top - box.top };
      case 'middleY': return { dx: 0, dy: outer.top + outer.height / 2 - (box.top + box.height / 2) };
      case 'bottom': return { dx: 0, dy: outer.bottom - (box.top + box.height) };
      default: return { dx: 0, dy: 0 };
    }
  });
}

/**
 * Equal gaps between object edges, keeping the two outermost objects fixed.
 * Two objects simply keep their positions, as there is nothing to distribute.
 */
export function distributeDeltas(boxes: Box[], axis: DistributeAxis): Delta[] {
  const n = boxes.length;
  if (n < 3) return boxes.map(() => ({ dx: 0, dy: 0 }));
  const size = (b: Box) => (axis === 'x' ? b.width : b.height);
  const start = (b: Box) => (axis === 'x' ? b.left : b.top);
  const order = boxes
    .map((box, index) => ({ box, index }))
    .sort((a, b) => start(a.box) - start(b.box));
  const first = order[0].box;
  const last = order[order.length - 1].box;
  const total = start(last) + size(last) - start(first);
  const used = order.reduce((sum, item) => sum + size(item.box), 0);
  const gap = (total - used) / (n - 1);
  const deltas: Delta[] = boxes.map(() => ({ dx: 0, dy: 0 }));
  let cursor = start(first);
  order.forEach((item) => {
    const target = cursor;
    const shift = target - start(item.box);
    if (axis === 'x') deltas[item.index].dx = shift;
    else deltas[item.index].dy = shift;
    cursor += size(item.box) + gap;
  });
  return deltas;
}
