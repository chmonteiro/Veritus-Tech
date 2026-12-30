import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRoute, trace, pointAt } from './fiber.js';

const lanes = { left: 10, right: 390 };
const port = (x, y, sides, scene, gap = 1000, extra = {}) => ({ x, y, in: sides[0], out: sides[1], scene, gap, ...extra });

test('o cabo só cruza a página no respiro entre as seções', () => {
  const route = buildRoute(
    [port(200, 100, [null, 'right'], 'a', 500), port(60, 900, ['left', null], 'b')],
    lanes
  );
  const crossings = route.filter((p, i) => i && Math.abs(route[i - 1].x - p.x) > 100 && !p.port);
  assert.deepEqual(crossings.map((p) => p.y), [100, 500]);
  route.forEach((p, i) => i && assert.ok(route[i - 1].x === p.x || route[i - 1].y === p.y, 'trecho diagonal'));
});

test('passa exatamente pelo centro de cada conector, na ordem', () => {
  const ports = [
    port(200, 100, [null, 'left'], 'a', 300),
    port(44, 600, ['left', 'left'], 'b', 900),
    port(346, 600, ['right', 'right'], 'b', 900),
    port(300, 1400, ['top', null], 'c', 2000, { drop: 60, lane: 'right' }),
  ];
  const path = trace(buildRoute(ports, lanes), 40, 14);
  assert.equal(path.stops.length, ports.length);
  path.stops.forEach((stop, i) => {
    const p = pointAt(path, stop.at);
    assert.ok(Math.hypot(p.x - ports[i].x, p.y - ports[i].y) < 0.01);
    if (i) assert.ok(stop.at > path.stops[i - 1].at);
  });
});

test('conectores de frente, na mesma linha, se ligam direto', () => {
  const route = buildRoute([port(180, 50, ['left', 'right'], 'a'), port(220, 50, ['left', 'right'], 'b')], lanes);
  assert.equal(route.length, 2);
});
