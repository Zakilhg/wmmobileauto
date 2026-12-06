"use client";

import { useMemo, useState } from "react";
import { DC_COORDS, LABEL_SIDE, lookupCity } from "@/lib/geo";
import type { ServiceArea } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

/*
 * Coverage plot: every service city at its real position on a lat/long grid.
 * No basemap and no radius, so it shows exactly the cities in the CMS and
 * implies nothing more. Hovering a city in the list highlights its dot.
 */

const W = 640;
const H = 520;
const PAD = 56;
const COS_LAT = Math.cos((38.85 * Math.PI) / 180);

type Plotted = { id: string; city: string; x: number; y: number; anchor: "start" | "end" };

export function CoverageMap({ areas, className }: { areas: ServiceArea[]; className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  const { plotted, unplotted, dc, grid } = useMemo(() => {
    const known = areas
      .map((a) => ({ a, c: lookupCity(a.city) }))
      .filter((x): x is { a: ServiceArea; c: [number, number] } => !!x.c);
    const lats = known.map((k) => k.c[0]).concat(DC_COORDS[0]);
    const lons = known.map((k) => k.c[1]).concat(DC_COORDS[1]);
    const minLat = Math.min(...lats, 38.6);
    const maxLat = Math.max(...lats, 39.0);
    const minLon = Math.min(...lons);
    const maxLon = Math.max(...lons);
    const sx = (W - PAD * 2) / ((maxLon - minLon) * COS_LAT);
    const sy = (H - PAD * 2) / (maxLat - minLat);
    const s = Math.min(sx, sy);
    const offX = (W - (maxLon - minLon) * COS_LAT * s) / 2;
    const offY = (H - (maxLat - minLat) * s) / 2;
    const project = ([lat, lon]: [number, number]) => ({
      x: offX + (lon - minLon) * COS_LAT * s,
      y: offY + (maxLat - lat) * s,
    });
    const midX = W / 2;
    const plotted: Plotted[] = known.map(({ a, c }) => {
      const p = project(c);
      const side = LABEL_SIDE[a.city.trim().toLowerCase()];
      const anchor = side ? (side === "left" ? "end" : "start") : p.x > midX + 120 ? "end" : "start";
      return { id: a._id, city: a.city, ...p, anchor };
    });
    const unplotted = areas.filter((a) => !lookupCity(a.city));

    // Graticule every 0.1°
    const grid: { lat: number[]; lon: number[]; project: typeof project } = { lat: [], lon: [], project };
    for (let v = Math.ceil(minLat * 10) / 10; v <= maxLat; v += 0.1) grid.lat.push(Number(v.toFixed(1)));
    for (let v = Math.ceil(minLon * 10) / 10; v <= maxLon; v += 0.1) grid.lon.push(Number(v.toFixed(1)));
    return { plotted, unplotted, dc: project(DC_COORDS), grid };
  }, [areas]);

  return (
    <div className={cn("grid gap-8 lg:grid-cols-[1fr_15rem] lg:items-start", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`Map of the ${areas.length} cities we serve in Northern Virginia`}
      >
        {/* Graticule */}
        {grid.lat.map((lat) => {
          const { y } = grid.project([lat, -77]);
          return (
            <g key={`lat${lat}`}>
              <line x1={0} x2={W} y1={y} y2={y} stroke="var(--ink-line)" strokeDasharray="2 6" />
              <text x={4} y={y - 6} fill="var(--ink-muted)" opacity="0.6" style={{ font: "500 10px var(--font-mono)" }}>
                {lat.toFixed(1)}°N
              </text>
            </g>
          );
        })}
        {grid.lon.map((lon) => {
          const { x } = grid.project([38.8, lon]);
          return (
            <g key={`lon${lon}`}>
              <line x1={x} x2={x} y1={0} y2={H} stroke="var(--ink-line)" strokeDasharray="2 6" />
              <text x={x + 4} y={H - 6} fill="var(--ink-muted)" opacity="0.6" style={{ font: "500 10px var(--font-mono)" }}>
                {Math.abs(lon).toFixed(1)}°W
              </text>
            </g>
          );
        })}

        {/* DC reference */}
        <g opacity="0.7">
          <rect x={dc.x - 5} y={dc.y - 5} width="10" height="10" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" transform={`rotate(45 ${dc.x} ${dc.y})`} />
          <text x={dc.x + 12} y={dc.y + 4} fill="var(--ink-muted)" style={{ font: "500 10px var(--font-mono)", letterSpacing: "0.1em" }}>
            WASHINGTON, DC
          </text>
        </g>

        {/* Cities */}
        {plotted.map((p) => {
          const on = active === p.id;
          return (
            <g
              key={p.id}
              onMouseEnter={() => setActive(p.id)}
              onMouseLeave={() => setActive(null)}
              className="cursor-default"
            >
              <circle cx={p.x} cy={p.y} r={on ? 14 : 0} fill="#DC2626" opacity="0.2" style={{ transition: "r 200ms" }} />
              <circle cx={p.x} cy={p.y} r={on ? 7 : 5.5} fill={on ? "#fff" : "#DC2626"} stroke="#DC2626" strokeWidth="2" />
              <text
                x={p.x + (p.anchor === "start" ? 10 : -10)}
                y={p.y + 4}
                textAnchor={p.anchor}
                className="max-md:hidden"
                fill={on ? "var(--ink-foreground)" : "var(--ink-muted)"}
                style={{
                  font: `${on ? 700 : 500} 12px var(--font-sans)`,
                  paintOrder: "stroke",
                  stroke: "var(--ink)",
                  strokeWidth: 4,
                  strokeLinejoin: "round",
                  transition: "fill 150ms",
                }}
              >
                {p.city}
              </text>
            </g>
          );
        })}
      </svg>

      {/* City index */}
      <div>
        <p className="label-mono text-ink-muted">
          {String(areas.length).padStart(2, "0")} cities on the route
        </p>
        <ol className="mt-4 grid grid-cols-2 gap-x-4 border-t border-ink-line sm:grid-cols-3 lg:grid-cols-1">
          {[...plotted.map((p) => ({ id: p.id, city: p.city })), ...unplotted.map((a) => ({ id: a._id, city: a.city }))]
            .sort((a, b) => a.city.localeCompare(b.city))
            .map((c, i) => (
              <li
                key={c.id}
                onMouseEnter={() => setActive(c.id)}
                onMouseLeave={() => setActive(null)}
                className={cn(
                  "flex items-baseline gap-3 border-b border-ink-line py-2 text-sm transition-colors duration-150",
                  active === c.id ? "text-ink-foreground" : "text-ink-muted",
                )}
              >
                <span className={cn("label-mono", active === c.id ? "text-red-400" : "opacity-60")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c.city}
              </li>
            ))}
        </ol>
      </div>
    </div>
  );
}
