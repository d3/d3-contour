function between(a, b, c) {
  return a < b && b < c || c < b && b < a;
}

export default function(ring) {
  // Smoothing can place consecutive vertices at the same grid point.
  const points = ring.filter((p, i) => i + 1 < ring.length
      && (p[0] !== ring[i + 1][0] || p[1] !== ring[i + 1][1]));
  const n = points.length;
  const corners = points.filter((b, i) => {
    const a = points[(i + n - 1) % n], c = points[(i + 1) % n];
    if (a[0] === b[0] && b[0] === c[0]) return !between(a[1], b[1], c[1]);
    if (a[1] === b[1] && b[1] === c[1]) return !between(a[0], b[0], c[0]);
    return true;
  });
  if (corners.length < 3) return ring;
  corners.push(corners[0]);
  return corners;
}
