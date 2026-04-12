/** Deterministic hash for small jitter (stable across renders). */
export function hashString(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 33) ^ s.charCodeAt(i);
  }
  return Math.abs(h);
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

/**
 * Category pills sit near the outer corners; idea nodes fill each quadrant
 * in a loose grid so nothing overlaps the center (Kimi) or the category labels.
 */
/** Corner labels — pushed toward top/bottom so the map uses vertical space. */
export const IDEA_ATLAS_CATEGORY_POS = {
  projects: { x: 11, y: 9 },
  skills: { x: 89, y: 9 },
  interests: { x: 11, y: 91 },
  experiences: { x: 89, y: 91 },
};

/** Wider bands pushed toward viewport corners so each quadrant has more room to spread. */
const QUADRANT_BOX = {
  projects: { xMin: 2, xMax: 44.5, yMin: 2, yMax: 46 },
  skills: { xMin: 55.5, xMax: 98, yMin: 2, yMax: 46 },
  interests: { xMin: 2, xMax: 44.5, yMin: 54, yMax: 98 },
  experiences: { xMin: 55.5, xMax: 98, yMin: 54, yMax: 98 },
};

function boxBounds(box, pad = 0.4) {
  return {
    xLo: box.xMin + pad,
    xHi: box.xMax - pad,
    yLo: box.yMin + pad,
    yHi: box.yMax - pad,
  };
}

function repelOverlaps(positions, ids, minDist, iterations, box) {
  const { xLo, xHi, yLo, yHi } = boxBounds(box);
  for (let iter = 0; iter < iterations; iter += 1) {
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const a = ids[i];
        const b = ids[j];
        const pa = positions[a];
        const pb = positions[b];
        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        if (dist < minDist) {
          const push = (minDist - dist) / 2;
          const ux = dx / dist;
          const uy = dy / dist;
          positions[a].x = clamp(pa.x - ux * push, xLo, xHi);
          positions[a].y = clamp(pa.y - uy * push, yLo, yHi);
          positions[b].x = clamp(pb.x + ux * push, xLo, xHi);
          positions[b].y = clamp(pb.y + uy * push, yLo, yHi);
        }
      }
    }
  }
}

/** Keep idea nodes out of the corner where the category pill sits (avoids overlap). */
function repelFromPoint(positions, ids, px, py, clearRadius, box, iterations) {
  const { xLo, xHi, yLo, yHi } = boxBounds(box, 0.35);
  for (let iter = 0; iter < iterations; iter += 1) {
    for (const id of ids) {
      const p = positions[id];
      let dx = p.x - px;
      let dy = p.y - py;
      let dist = Math.hypot(dx, dy);
      if (dist < 0.08) {
        dx = 1;
        dy = 0.3;
        dist = 1;
      }
      if (dist < clearRadius) {
        const push = clearRadius - dist + 0.2;
        const ux = dx / dist;
        const uy = dy / dist;
        p.x = clamp(p.x + ux * push, xLo, xHi);
        p.y = clamp(p.y + uy * push, yLo, yHi);
      }
    }
  }
}

/** Clearance from map center so labels do not sit under the Kimi node. */
function repelFromCenter(positions, ids, brainNodes, clearRadius) {
  const cx = 50;
  const cy = 50;
  for (let iter = 0; iter < 16; iter += 1) {
    for (const id of ids) {
      const node = brainNodes[id];
      if (!node?.group) continue;
      const box = QUADRANT_BOX[node.group];
      if (!box) continue;
      const { xLo, xHi, yLo, yHi } = boxBounds(box, 0.35);
      const p = positions[id];
      let dx = p.x - cx;
      let dy = p.y - cy;
      let dist = Math.hypot(dx, dy);
      if (dist < 0.08) {
        dx = 1;
        dy = 0;
        dist = 1;
      }
      if (dist < clearRadius) {
        const push = clearRadius - dist + 0.15;
        const ux = dx / dist;
        const uy = dy / dist;
        p.x = clamp(p.x + ux * push, xLo, xHi);
        p.y = clamp(p.y + uy * push, yLo, yHi);
      }
    }
  }
}

/**
 * Grid + jitter per quadrant, then light repulsion so labels stay readable.
 * @param {Set<string>|string[]} visibleIds - only these node ids are laid out (others hidden).
 * @param {{ graphZoom?: number }} [options] - Visual scale of the graph (CSS `transform: scale`).
 *   When `graphZoom` is **smaller**, minimum node distance **increases** so the layout stays
 *   readable after the whole graph shrinks (inverse relationship).
 */
export function computeIdeaNodePositions(brainNodes, visibleIds, options = {}) {
  const graphZoom =
    typeof options.graphZoom === 'number' && options.graphZoom > 0.1
      ? options.graphZoom
      : 1;
  const spreadFactor = 1 / graphZoom;
  /* Base spacing accounts for pill labels on a large stage; scales up when zoomed out. */
  const minDist = 16.5 * spreadFactor;
  const repelIterations = Math.min(
    46,
    Math.round(20 + 12 * Math.max(0, spreadFactor - 1))
  );
  const anchorClear = 20 * spreadFactor;
  const centerClear = 29 * spreadFactor;
  const visible =
    visibleIds instanceof Set ? visibleIds : new Set(visibleIds);
  const byGroup = {
    projects: [],
    skills: [],
    interests: [],
    experiences: [],
  };
  for (const id of Object.keys(brainNodes).sort()) {
    if (!visible.has(id)) continue;
    const g = brainNodes[id].group;
    if (byGroup[g]) byGroup[g].push(id);
  }

  const positions = {};

  for (const [group, box] of Object.entries(QUADRANT_BOX)) {
    const ids = byGroup[group];
    const n = ids.length;
    if (n === 0) continue;

    /* Slightly fewer columns → larger grid cells so initial seed has more air. */
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * 0.78)));
    const rows = Math.ceil(n / cols);
    const cellW = (box.xMax - box.xMin) / (cols + 1);
    const cellH = (box.yMax - box.yMin) / (rows + 1);

    ids.forEach((id, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const jx = ((hashString(id) % 5) - 2) * 0.28;
      const jy = ((hashString(`${id}|y`) % 5) - 2) * 0.28;
      let x = box.xMin + cellW * (col + 1) + jx;
      let y = box.yMin + cellH * (row + 1) + jy;
      x = clamp(x, box.xMin + 1.5, box.xMax - 1.5);
      y = clamp(y, box.yMin + 1.5, box.yMax - 1.5);
      positions[id] = { x, y };
    });

    repelOverlaps(positions, ids, minDist, repelIterations, box);

    const anchor = IDEA_ATLAS_CATEGORY_POS[group];
    if (anchor) {
      repelFromPoint(positions, ids, anchor.x, anchor.y, anchorClear, box, 16);
    }

    ids.forEach((id) => {
      positions[id].x = clamp(positions[id].x, box.xMin + 1, box.xMax - 1);
      positions[id].y = clamp(positions[id].y, box.yMin + 1, box.yMax - 1);
    });
  }

  const allIds = Object.keys(positions);
  repelFromCenter(positions, allIds, brainNodes, centerClear);

  for (const [group, box] of Object.entries(QUADRANT_BOX)) {
    const ids = byGroup[group];
    if (!ids.length) continue;
    repelOverlaps(positions, ids, minDist, Math.ceil(repelIterations * 0.55), box);
    const anchor = IDEA_ATLAS_CATEGORY_POS[group];
    if (anchor) {
      repelFromPoint(positions, ids, anchor.x, anchor.y, anchorClear * 0.95, box, 10);
    }
    ids.forEach((id) => {
      positions[id].x = clamp(positions[id].x, box.xMin + 1, box.xMax - 1);
      positions[id].y = clamp(positions[id].y, box.yMin + 1, box.yMax - 1);
    });
  }

  return positions;
}

/** Undirected unique edges from brainNodes connection lists. */
export function computeGraphEdges(brainNodes) {
  const seen = new Set();
  const edges = [];
  for (const [from, node] of Object.entries(brainNodes)) {
    for (const to of node.connections || []) {
      if (!brainNodes[to]) continue;
      const key = [from, to].sort().join('\0');
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ from, to });
    }
  }
  return edges;
}

/** Keep only edges where both ends are currently visible (less visual noise). */
export function filterEdgesToVisible(edges, visibleIds) {
  const vis = visibleIds instanceof Set ? visibleIds : new Set(visibleIds);
  return edges.filter((e) => vis.has(e.from) && vis.has(e.to));
}
