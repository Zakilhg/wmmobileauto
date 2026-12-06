// Brand mark geometry: "Pin-Gauge" (a map pin whose head is a gauge).
// Source drawing: brand/concepts/a-pinclock-v2.svg (256 grid). Cropped viewBox below.
export const MARK_VIEWBOX = "40 12 176 230";

/** Pin outline with the gauge face knocked out (fill-rule evenodd). */
export const MARK_PIN =
  "M128 240 L60.14 152.83 A86 86 0 1 1 195.86 152.83 Z M128 48 A52 52 0 1 0 128 152 A52 52 0 1 0 128 48 Z";

/** Gauge needle pointing to ~2 o'clock. */
export const MARK_NEEDLE = "M135.07 107.07 L159.82 75.26 A5 5 0 0 0 152.75 68.18 L120.93 92.93 Z";

export const MARK_HUB = { cx: 128, cy: 100, r: 15 };

export const BRAND_RED = "#DC2626";
export const BRAND_SLATE = "#0F172A";
