// Trace a binary mask into simplified polygons with holes.
// Filled pixels lie to the right of every edge in y-down image space, so outer loops have positive area and holes negative.
export function traceShapes(mask, width, height, { tolerance = 1, minArea = 4 } = {}) {
  const filled = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[y * width + x] > 0;
  const edges = new Map();
  const add = (ax, ay, bx, by) => {
    const key = `${ax},${ay}`;
    if (!edges.has(key)) edges.set(key, []);
    edges.get(key).push([bx, by]);
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!filled(x, y)) continue;
      if (!filled(x, y - 1)) add(x, y, x + 1, y);
      if (!filled(x + 1, y)) add(x + 1, y, x + 1, y + 1);
      if (!filled(x, y + 1)) add(x + 1, y + 1, x, y + 1);
      if (!filled(x - 1, y)) add(x, y + 1, x, y);
    }
  }

  const loops = [];
  for (const [startKey, starts] of edges) {
    while (starts.length) {
      const [sx, sy] = startKey.split(',').map(Number);
      const loop = [[sx, sy]];
      let [x, y] = [sx, sy];
      let [nx, ny] = starts.pop();
      while (nx !== sx || ny !== sy) {
        const dx = nx - x;
        const dy = ny - y;
        loop.push([nx, ny]);
        const next = edges.get(`${nx},${ny}`);
        // At diagonal saddles, turn toward the filled side so touching corners stay separate loops.
        const index = Math.max(0, next.findIndex(([px, py]) => px - nx === -dy && py - ny === dx));
        [x, y] = [nx, ny];
        [nx, ny] = next.splice(index, 1)[0];
      }
      const simple = simplifyLoop(loop, tolerance);
      const area = signedArea(simple);
      if (Math.abs(area) >= minArea) loops.push({ points: simple, area });
    }
  }

  const shapes = loops.filter((loop) => loop.area > 0).sort((a, b) => a.area - b.area)
    .map((loop) => ({ outer: loop.points, holes: [], area: loop.area }));
  for (const hole of loops.filter((loop) => loop.area < 0)) {
    // shortcut: tests one hole vertex, enough for pixel-traced holes; use a midpoint test if holes touch outers.
    const owner = shapes.find((shape) => contains(shape.outer, hole.points[0]));
    owner?.holes.push(hole.points);
  }
  return shapes.map(({ outer, holes }) => ({ outer, holes }));
}

export function signedArea(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    sum += ax * by - bx * ay;
  }
  return sum / 2;
}

function contains(points, [x, y]) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

function simplifyLoop(points, tolerance) {
  let far = 0;
  let best = -1;
  for (let i = 1; i < points.length; i++) {
    const distance = (points[i][0] - points[0][0]) ** 2 + (points[i][1] - points[0][1]) ** 2;
    if (distance > best) [best, far] = [distance, i];
  }
  const first = simplifyPath(points.slice(0, far + 1), tolerance);
  const second = simplifyPath([...points.slice(far), points[0]], tolerance);
  return [...first.slice(0, -1), ...second.slice(0, -1)];
}

function simplifyPath(points, tolerance) {
  if (points.length < 3) return points;
  const [ax, ay] = points[0];
  const [bx, by] = points.at(-1);
  const length = Math.hypot(bx - ax, by - ay) || 1;
  let index = 0;
  let max = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = Math.abs((by - ay) * points[i][0] - (bx - ax) * points[i][1] + bx * ay - by * ax) / length;
    if (distance > max) [max, index] = [distance, i];
  }
  if (max <= tolerance) return [points[0], points.at(-1)];
  return [...simplifyPath(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplifyPath(points.slice(index), tolerance)];
}
