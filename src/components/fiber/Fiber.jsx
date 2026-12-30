import { useEffect, useRef } from 'react';
import { buildRoute, trace, pointAt } from '../../lib/fiber.js';
import './Fiber.css';

const SPEED = 460; // px por segundo
const PACKET_EVERY = 820; // distância entre pacotes de luz
const BIT_EVERY = 210; // partículas pequenas entre eles
const PAD = 260; // folga do canvas acima e abaixo da tela

/**
 * Cabo de fibra que percorre a página inteira.
 * - O cabo é um SVG estático: as camadas dividem o mesmo `d`.
 * - A luz é um <canvas> do tamanho da tela, preso ao documento, que só
 *   desenha os pulsos visíveis e só apaga o que desenhou no quadro anterior.
 * O caminho nasce dos <Port> medidos no DOM e é refeito quando o layout muda.
 */
export default function Fiber() {
  const svgRef = useRef(null);
  const canvasRef = useRef(null);
  const lanesRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const canvas = canvasRef.current;
    const root = svg.parentElement;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cooling = new Map();
    let cables = [];
    let scale = 1;
    let frame = 0;
    let layoutFrame = 0;
    let last = 0;
    let top = -1;
    let height = 0;
    let dirty = [];
    let glow = null;

    // Subpixel de propósito: offsetLeft arredonda e o cabo ficava 1 a 2 px fora
    const locate = (el) => {
      const box = el.getBoundingClientRect();
      const origin = root.getBoundingClientRect();
      return { x: box.left - origin.left, y: box.top - origin.top, bottom: box.bottom - origin.top };
    };

    const layout = () => {
      const lane = lanesRef.current;
      const lanes = { left: lane.offsetLeft, right: lane.offsetLeft + lane.offsetWidth };
      const main = [];
      const branches = [];

      root.querySelectorAll('[data-port]').forEach((el) => {
        if (!el.offsetParent) return; // conector desligado neste layout
        const css = getComputedStyle(el);
        const read = (name) => css.getPropertyValue(name).trim();
        const block = el.closest('[data-fiber-block]');
        const port = {
          ...locate(el),
          el,
          in: read('--fiber-in'),
          out: read('--fiber-out'),
          reach: parseFloat(read('--fiber-reach')) || 0,
          drop: parseFloat(read('--fiber-drop')) || 0,
          lane: read('--fiber-lane') || 'left',
          scene: el.closest('[data-fiber-scene]'),
          gap: locate(block).bottom,
        };
        if (el.dataset.port === 'branch') branches.push({ port, from: main[main.length - 1] });
        else main.push(port);
      });

      const css = getComputedStyle(root);
      scale = parseFloat(css.getPropertyValue('--fiber-scale')) || 1;
      const radius = parseFloat(css.getPropertyValue('--fiber-radius')) || 40;
      const routes = [buildRoute(main, lanes)].concat(
        branches.map(({ port, from }) => [
          { x: from.x, y: from.y },
          { x: from.x, y: port.y },
          { x: port.x, y: port.y, port },
        ])
      );

      cables = routes.map((route, i) => {
        const path = trace(route, i ? radius * 0.7 : radius, 16 * scale);
        const old = cables[i];
        if (old) return { ...old, path };
        const spread = (every, jitter) =>
          Array.from(
            { length: Math.max(1, Math.round(path.length / every)) },
            (_, n) => ((n + Math.random() * jitter) * every) / path.length
          );
        return { path, packets: spread(PACKET_EVERY, 0.25), bits: spread(BIT_EVERY, 0.9) };
      });

      const d = cables.map((cable) => cable.path.d).join('');
      svg.querySelectorAll('path').forEach((el) => el.setAttribute('d', d));
      root.dataset.fiberReady = '';

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      height = window.innerHeight + PAD * 2;
      // atribuir o tamanho apaga o canvas, mesmo quando ele não muda
      const size = [Math.round(root.clientWidth * dpr), Math.round(height * dpr)];
      if (canvas.width !== size[0] || canvas.height !== size[1]) [canvas.width, canvas.height] = size;
      canvas.style.height = `${height}px`;
      top = -1;
      glow = makeGlow(26 * scale, dpr);
    };

    const place = () => {
      const seen = window.scrollY - root.offsetTop;
      if (top >= 0 && seen > top + 40 && seen + window.innerHeight < top + height - 40) return;
      top = Math.max(0, Math.min(seen - PAD, root.offsetHeight - height));
      canvas.style.transform = `translateY(${top}px)`;
      const ratio = canvas.height / height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(ratio, 0, 0, ratio, 0, -top * ratio);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      dirty = [];
    };

    const light = (el) => {
      const scene = el.closest('[data-fiber-scene]');
      const targets = scene ? [el, scene] : [el];
      targets.forEach((target) => {
        target.classList.add('is-hot');
        clearTimeout(cooling.get(target));
        cooling.set(target, setTimeout(() => target.classList.remove('is-hot'), 280));
      });
    };

    const visible = (y, margin) => y > top - margin && y < top + height + margin;

    const drawPacket = (path, head) => {
      const tip = pointAt(path, head);
      if (!visible(tip.y, 160)) return;
      const box = { l: tip.x, r: tip.x, t: tip.y, b: tip.y };
      let a = tip;
      for (let i = 1; i <= 11; i += 1) {
        const s = head - i * 13 * scale;
        if (s < 0) break;
        const b = pointAt(path, s);
        const fade = (1 - i / 12) ** 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(47,216,255,${0.55 * fade})`;
        ctx.lineWidth = 7 * scale;
        ctx.stroke();
        ctx.strokeStyle = `rgba(225,250,255,${fade})`;
        ctx.lineWidth = 3 * scale;
        ctx.stroke();
        box.l = Math.min(box.l, b.x);
        box.r = Math.max(box.r, b.x);
        box.t = Math.min(box.t, b.y);
        box.b = Math.max(box.b, b.y);
        a = b;
      }
      const size = 26 * scale;
      ctx.drawImage(glow, tip.x - size, tip.y - size, size * 2, size * 2);
      dirty.push([box.l - size - 2, box.t - size - 2, box.r - box.l + size * 2 + 4, box.b - box.t + size * 2 + 4]);
    };

    const drawBit = (path, s) => {
      const p = pointAt(path, s);
      if (!visible(p.y, 8)) return;
      const r = 1.7 * scale;
      ctx.fillStyle = 'rgba(190,243,255,.85)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      dirty.push([p.x - r - 2, p.y - r - 2, r * 2 + 4, r * 2 + 4]);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      place();
      dirty.forEach((box) => ctx.clearRect(...box));
      dirty = [];

      cables.forEach((cable) => {
        const { path } = cable;
        if (!path.length) return;
        const step = (SPEED * dt) / path.length;
        cable.bits.forEach((bit, i) => {
          cable.bits[i] = (bit + step * 0.82) % 1;
          drawBit(path, cable.bits[i] * path.length);
        });
        cable.packets.forEach((packet, i) => {
          const next = packet + step;
          const before = packet * path.length;
          const after = next * path.length;
          path.stops.forEach((stop) => {
            // o segundo caso é o pulso que chegou ao fim e renasce na origem
            const reached = (stop.at > before && stop.at <= after) || stop.at + path.length <= after;
            if (reached && visible(stop.port.y, 0)) light(stop.port.el);
          });
          cable.packets[i] = next % 1;
          drawPacket(path, cable.packets[i] * path.length);
        });
      });
    };

    const start = () => {
      cancelAnimationFrame(frame);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      top = -1;
      if (reduced.matches) return; // o cabo continua aceso, sem pulsos
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // Várias mudanças no mesmo quadro viram um recálculo só
    const relayout = () => {
      cancelAnimationFrame(layoutFrame);
      layoutFrame = requestAnimationFrame(layout);
    };

    layout();
    start();
    // Direto, sem esperar o próximo quadro: o observer roda antes da pintura,
    // então o cabo nunca aparece descolado do conector.
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    document.fonts?.ready.then(relayout);
    window.addEventListener('resize', relayout);
    reduced.addEventListener('change', start);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(layoutFrame);
      window.removeEventListener('resize', relayout);
      reduced.removeEventListener('change', start);
      cooling.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <svg className="fiber" ref={svgRef} aria-hidden="true">
        {/* halo em degraus finos: um filtro de blur nesta altura de página é caro */}
        {[76, 62, 49, 37, 27].map((width) => (
          <path className="fiber__halo" key={width} style={{ '--w': width }} />
        ))}
        <path className="fiber__rim" />
        <path className="fiber__glass" />
        <path className="fiber__bloom" />
        <path className="fiber__core" />
        <path className="fiber__glint" />
      </svg>
      <canvas className="fiber-light" ref={canvasRef} aria-hidden="true" />
      <div className="fiber-lanes" ref={lanesRef} aria-hidden="true" />
    </>
  );
}

/* Brilho da cabeça do pulso, desenhado uma vez e reaproveitado. */
function makeGlow(radius, dpr) {
  const size = Math.ceil(radius * dpr);
  const sprite = document.createElement('canvas');
  sprite.width = size * 2;
  sprite.height = size * 2;
  const g = sprite.getContext('2d');
  const fill = g.createRadialGradient(size, size, 0, size, size, size);
  fill.addColorStop(0, 'rgba(255,255,255,1)');
  fill.addColorStop(0.12, 'rgba(190,243,255,.85)');
  fill.addColorStop(0.35, 'rgba(47,216,255,.28)');
  fill.addColorStop(1, 'rgba(47,216,255,0)');
  g.fillStyle = fill;
  g.fillRect(0, 0, size * 2, size * 2);
  return sprite;
}
