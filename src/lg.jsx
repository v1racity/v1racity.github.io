import React from "react";
import { createRoot } from "react-dom/client";
import { Glass } from "glisse";

/*
 * LIQUIDMUSIC · слой жидкого стекла.
 *
 * Glass читает --lg-glass-bend / --lg-glass-dispersion / --lg-rim-shine и остальные при подгонке
 * и при КАЖДОМ рендере React. Поэтому настройки передаются в style самого Glass (как в примере с
 * линзой), а на любое изменение слой просто перерисовывается: update(opts) → root.render(...).
 */

export const DEFAULTS = {
  variant: "clear", // clear — прозрачное, regular — матовое
  bend: 1.7, // сила преломления
  depth: 0.55, // ширина изогнутого края (доля от половины короткой стороны)
  dispersion: 0, // цветная кайма — именно она давала «радугу»
  zoom: 1, // увеличение того, что под стеклом
  blur: 0, // размытие, px
  saturate: 1, // насыщенность фона под стеклом
  fill: 0.03, // белая заливка, 0..1
  rim: 0.8, // блик на ободе
  tint: "", // любой CSS-цвет
};

const num = (v, d) => (Number.isFinite(+v) ? +v : d);

function Layer({ o }) {
  const s = { ...DEFAULTS, ...o };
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
        "--lg-glass-depth": num(s.depth, DEFAULTS.depth),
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

window.LG = {
  DEFAULTS,
  /** Кладёт слой стекла внутрь host. Возвращает { update(opts), destroy() }. */
  mount(host, opts = {}) {
    const layer = document.createElement("div");
    layer.className = "lgl";
    host.prepend(layer);
    const root = createRoot(layer);
    let current = { ...opts };
    const draw = () => root.render(<Layer o={current} />);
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
};
