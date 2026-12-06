/**
 * Approximate city-centre coordinates for Northern Virginia places, used to plot
 * the coverage map. Cities from the CMS that aren't listed here still appear in
 * the list beside the map; they just don't get a dot.
 */
export const CITY_COORDS: Record<string, [lat: number, lon: number]> = {
  fairfax: [38.8462, -77.3064],
  arlington: [38.8816, -77.091],
  alexandria: [38.8048, -77.0469],
  "falls church": [38.8823, -77.1711],
  vienna: [38.9012, -77.2653],
  tysons: [38.9187, -77.2311],
  mclean: [38.9339, -77.1773],
  reston: [38.9586, -77.357],
  herndon: [38.9696, -77.3861],
  sterling: [39.0062, -77.4286],
  chantilly: [38.8943, -77.4311],
  centreville: [38.8404, -77.4289],
  manassas: [38.7509, -77.4753],
  woodbridge: [38.6582, -77.2497],
  springfield: [38.7893, -77.1872],
  annandale: [38.8304, -77.1964],
  burke: [38.7934, -77.2717],
  lorton: [38.7043, -77.2278],
  leesburg: [39.1157, -77.5636],
  ashburn: [39.0438, -77.4874],
  "great falls": [38.9982, -77.2883],
  oakton: [38.881, -77.3008],
  "dale city": [38.6371, -77.3111],
  dumfries: [38.5676, -77.328],
  gainesville: [38.7957, -77.6139],
  bristow: [38.7229, -77.5383],
  "manassas park": [38.784, -77.4697],
  "fort belvoir": [38.7119, -77.1459],
  "south riding": [38.9209, -77.5039],
  "west springfield": [38.7843, -77.2214],
  "fairfax station": [38.8007, -77.3255],
  clifton: [38.7801, -77.3866],
  "mount vernon": [38.7193, -77.1067],
};

/** Label placement overrides where neighbouring cities would collide. */
export const LABEL_SIDE: Record<string, "left" | "right"> = {
  burke: "left",
  arlington: "right",
  "falls church": "left",
  springfield: "right",
  annandale: "left",
  vienna: "right",
  tysons: "right",
  mclean: "left",
};

/** Washington, DC: drawn as a reference point, not a service city. */
export const DC_COORDS: [number, number] = [38.9072, -77.0369];

export function lookupCity(city: string) {
  return CITY_COORDS[city.trim().toLowerCase()] ?? null;
}
