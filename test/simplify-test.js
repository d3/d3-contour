import assert from "node:assert";
import {it} from "vitest";
import {contours} from "d3-contour";
import simplifyRing from "../src/simplify.js";

it("contours.simplify removes only intermediate horizontal and vertical vertices", () => {
  const c = contours().size([4, 3]).thresholds([0.5]);
  const data = Array(12).fill(1);
  const original = c(data);
  assert.strictEqual(c.simplify(), false);
  assert.strictEqual(c.simplify(true), c);
  assert.deepStrictEqual(c(data)[0].coordinates[0][0], [
    [4, 2.5], [4, 0.5], [3.5, 0], [0.5, 0], [0, 0.5],
    [0, 2.5], [0.5, 3], [3.5, 3], [4, 2.5]
  ]);
  assert.deepStrictEqual(c.simplify(false)(data), original);
});

it("contours.simplify preserves the hole in a frame", () => {
  const c = contours().size([7, 7]).smooth(false).simplify(true);
  const data = Array.from({length: 49}, (_, i) => {
    const x = i % 7, y = Math.floor(i / 7);
    return x < 2 || x > 4 || y < 2 || y > 4 ? 1 : 0;
  });
  const [outer, hole] = c.contour(data, 0.5).coordinates[0];
  assert.strictEqual(outer.length, 9);
  assert.deepStrictEqual(hole, [
    [4.5, 5], [2.5, 5], [2, 4.5], [2, 2.5], [2.5, 2],
    [4.5, 2], [5, 2.5], [5, 4.5], [4.5, 5]
  ]);
});

it("ring simplification preserves reversals, diagonal samples and repeated corners", () => {
  const ring = [[1, 0], [2, 0], [2, 0], [2, 2], [3, 2], [2, 2], [1, 1], [0, 0], [1, 0]];
  assert.deepStrictEqual(simplifyRing(ring), [[2, 0], [2, 2], [3, 2], [2, 2], [1, 1], [0, 0], [2, 0]]);
});
