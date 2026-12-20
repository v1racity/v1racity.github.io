import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Glass, TabBar, Menu } from "glisse";

/*
 * LIQUIDMUSIC · слой жидкого стекла на glisse.
 *
 * Glass рисует себя шейдером поверх помеченного data-glisse-backdrop canvas/картинки и читает свои
 * настройки (--lg-glass-bend, --lg-glass-depth, --lg-glass-dispersion, --lg-glass-zoom, --lg-blur,
 * --lg-rim-shine) при подгонке и при каждом рендере React. Поэтому любое изменение настроек
 * просто перерисовывает слой через root.render.
 *
 * Ширина края задаётся в пикселях (edge): --lg-glass-depth у glisse это доля от половины меньшей
 * стороны, и одно и то же число на иконке 90 px и на плеере 500 px давало совершенно разный край.
 */

export const DEFAULTS = {
  variant: "clear", // clear: прозрачное, regular: матовое
  bend: 1.7, // сила преломления
  edge: 24, // ширина преломляющего края, px
  dispersion: 0.4, // цветная кайма на краю
  zoom: 1, // увеличение того, что внутри линзы
  blur: 0, // размытие, px
  saturate: 1, // насыщенность фона под стеклом
  fill: 0.03, // белая заливка, 0..1
  rim: 0.8, // блик на ободе
  tint: "", // любой CSS-цвет
};

const num = (v, d) => (Number.isFinite(+v) ? +v : d);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

function Layer({ o, host }) {
  const s = { ...DEFAULTS, ...o };
  const [box, setBox] = useState(() => Math.min(host.offsetWidth, host.offsetHeight) || 200);
  useEffect(() => {
    const ro = new ResizeObserver(() => setBox(Math.min(host.offsetWidth, host.offsetHeight) || 200));
    ro.observe(host);
    return () => ro.disconnect();
  }, [host]);
  const share = s.depth != null ? num(s.depth, 0.3) : clamp(num(s.edge, DEFAULTS.edge) / Math.max(1, box / 2), 0, 1);
  const fill = `rgb(255 255 255 / ${num(s.fill, DEFAULTS.fill)})`;
  return (
    <Glass
      variant={s.variant}
      tint={s.tint || undefined}
      aria-hidden="true"
      className="lm-glass"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        borderRadius: "inherit",
        pointerEvents: "none",
        "--lg-glass-depth": share,
        "--lg-glass-bend": num(s.bend, DEFAULTS.bend),
        "--lg-glass-dispersion": num(s.dispersion, DEFAULTS.dispersion),
        "--lg-glass-zoom": num(s.zoom, DEFAULTS.zoom),
        "--lg-blur": `${num(s.blur, DEFAULTS.blur)}px`,
        "--lg-filter": `saturate(${num(s.saturate, DEFAULTS.saturate)})`,
        "--lg-glass": fill,
        "--lg-glass-clear": fill,
        "--lg-rim-shine": num(s.rim, DEFAULTS.rim),
      }}
    />
  );
}

const glyph = (d, w = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

function mountReact(host, render) {
  const root = createRoot(host);
  render(root);
  return root;
}

window.LG = {
  DEFAULTS,

  /** Слой стекла внутри host. Возвращает { update(opts), destroy() }. */
  mount(host, opts = {}) {
    const layer = document.createElement("div");
    layer.className = "lgl";
    host.prepend(layer);
    const root = createRoot(layer);
    let current = { ...opts };
    const draw = () => root.render(<Layer o={current} host={host} />);
    draw();
    return {
      update(next) {
        current = { ...current, ...next };
        draw();
      },
      destroy() {
        try {
          root.unmount();
        } catch {}
        layer.remove();
      },
    };
  },

  /** Нижняя панель на glisse TabBar. items: [{ value, label, d }]. */
  mountTabBar(host, { items, value, onChange, label = "Разделы" }) {
    const list = items.map((i) => ({ value: i.value, label: i.label, icon: glyph(i.d) }));
    let current = value;
    const root = createRoot(host);
    const draw = () => root.render(<TabBar aria-label={label} items={list} value={current} onValueChange={(v) => { current = v; draw(); onChange && onChange(v); }} />);
    draw();
    return {
      set(v) {
        current = v;
        draw();
      },
      redraw: draw,
      destroy() {
        root.unmount();
      },
    };
  },

  /** Кнопка меню на glisse Menu. items: [{ label, d, onSelect, destructive } | "separator"]. */
  mountMenu(host, { items, label = "Ещё", align = "end", d }) {
    const root = createRoot(host);
    let list = items;
    const draw = () =>
      root.render(
        <Menu
          aria-label={label}
          align={align}
          icon={d ? glyph(d, 1.8) : undefined}
          items={list.map((i) => (i === "separator" ? i : { label: i.label, icon: i.d ? glyph(i.d, 1.8) : undefined, onSelect: i.onSelect, destructive: i.destructive }))}
        />
      );
    draw();
    return {
      setItems(n) {
        list = n;
        draw();
      },
      redraw: draw,
      destroy() {
        root.unmount();
      },
    };
  },
};
