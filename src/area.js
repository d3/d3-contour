export default function(ring) {
  // Use a local origin so tiny rings keep their winding far from (0, 0).
  const [x, y] = ring[0];
  let area = 0;
  for (let i = 2; i < ring.length; ++i) {
    const a = ring[i - 1], b = ring[i];
    area += (a[1] - y) * (b[0] - x) - (a[0] - x) * (b[1] - y);
  }
  return area;
}
