/* Geometria da fibra óptica, sem DOM: recebe os conectores medidos na página
   e devolve o caminho. Fica separada do componente para poder ser testada.

   Um conector: { x, y, in, out, scene, gap, reach, drop, lane }
   - in / out: lado por onde o cabo chega e sai (left | right | top | bottom)
   - scene: conectores da mesma cena se ligam direto, por trás do objeto
   - gap: altura do respiro no fim da seção, único lugar onde o cabo cruza a página
   - reach: desce a essa distância do conector em vez de ir até a margem
   - drop / lane: chega por cima, descendo pela margem `lane` até `drop` acima */

const same = (a, b) => Math.abs(a - b) < 1;
const sideways = (side) => side === 'left' || side === 'right';

export function buildRoute(ports, lanes) {
  const points = [];
  const add = (x, y, port) => {
    const last = points[points.length - 1];
    if (last && same(last.x, x) && same(last.y, y)) {
      if (port) last.port = port;
      return;
    }
    points.push({ x, y, port });
  };
  const column = (port, side) =>
    port.reach ? port.x + (side === 'left' ? -port.reach : port.reach) : lanes[side];

  ports.forEach((to, i) => {
    const from = ports[i - 1];

    if (from && from.scene === to.scene) {
      if (!same(from.x, to.x) && !same(from.y, to.y)) {
        if (sideways(from.in)) add(to.x, from.y);
        else add(from.x, to.y);
      }
    } else if (from) {
      const facing = from.out === 'right' && to.in === 'left' && same(from.y, to.y) && from.x < to.x;

      if (!facing) {
        const exitX = sideways(from.out) ? column(from, from.out) : from.x;
        const row = to.in === 'top' && to.drop ? to.y - to.drop : to.y;
        const enterX = sideways(to.in) ? column(to, to.in) : to.drop ? lanes[to.lane] : to.x;

        add(exitX, from.y);
        if (!same(exitX, enterX)) {
          add(exitX, from.gap);
          add(enterX, from.gap);
        }
        add(enterX, row);
        if (!sideways(to.in)) add(to.x, row);
      }
    }
    add(to.x, to.y, to);
  });

  return points;
}

/* Arredonda os cantos e já devolve o caminho amostrado com o comprimento
   acumulado: os pulsos andam por essas amostras, sem getPointAtLength. */
export function trace(points, radius, clearance = 0) {
  const xs = [];
  const ys = [];
  const at = [];
  const stops = [];
  let d = '';

  const push = (x, y) => {
    const n = xs.length;
    at.push(n ? at[n - 1] + Math.hypot(x - xs[n - 1], y - ys[n - 1]) : 0);
    xs.push(x);
    ys.push(y);
  };
  const f = (n) => Math.round(n * 10) / 10;

  points.forEach((p, i) => {
    const a = points[i - 1];
    const b = points[i + 1];
    const la = a && Math.hypot(a.x - p.x, a.y - p.y);
    const lb = b && Math.hypot(b.x - p.x, b.y - p.y);
    const straight = !a || !b || (same(a.x, p.x) && same(p.x, b.x)) || (same(a.y, p.y) && same(p.y, b.y));

    if (straight || p.port) {
      d += `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`;
      push(p.x, p.y);
      if (p.port) stops.push({ port: p.port, at: at[at.length - 1] });
      return;
    }

    // perto de um conector a curva termina antes dele; entre duas curvas, dividem o trecho
    const room = (length, neighbour) => (neighbour.port ? length - clearance : length / 2);
    const r = Math.max(0, Math.min(radius, room(la, a), room(lb, b)));
    const x1 = p.x + ((a.x - p.x) / la) * r;
    const y1 = p.y + ((a.y - p.y) / la) * r;
    const x2 = p.x + ((b.x - p.x) / lb) * r;
    const y2 = p.y + ((b.y - p.y) / lb) * r;
    const k = 0.448; // aproxima um quarto de círculo
    const c1x = p.x + (x1 - p.x) * k;
    const c1y = p.y + (y1 - p.y) * k;
    const c2x = p.x + (x2 - p.x) * k;
    const c2y = p.y + (y2 - p.y) * k;

    d += `L${f(x1)} ${f(y1)}C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(x2)} ${f(y2)}`;
    for (let s = 0; s <= 10; s += 1) {
      const t = s / 10;
      const u = 1 - t;
      push(
        u * u * u * x1 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x2,
        u * u * u * y1 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y2
      );
    }
  });

  return { d, xs, ys, at, stops, length: at[at.length - 1] || 0 };
}

/* Ponto do caminho a `s` px do início (busca binária nas amostras). */
export function pointAt(path, s) {
  const { xs, ys, at } = path;
  let lo = 0;
  let hi = at.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (at[mid] <= s) lo = mid;
    else hi = mid;
  }
  const t = Math.min(1, Math.max(0, (s - at[lo]) / (at[hi] - at[lo] || 1)));
  return { x: xs[lo] + (xs[hi] - xs[lo]) * t, y: ys[lo] + (ys[hi] - ys[lo]) * t };
}
