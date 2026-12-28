export type PieSlice = { path: string; labelX: number; labelY: number; share: number };

// Rounded so the server and the browser always produce the same text.
const round = (value: number) => Number(value.toFixed(3));

function pointAt(share: number, radius: number) {
  const angle = share * 2 * Math.PI;
  return { x: round(radius * Math.sin(angle)), y: round(-radius * Math.cos(angle)) };
}

/** Works out slices around the centre (0, 0), clockwise from the top. Empty values give null. */
export function getPieSlices(values: number[], radius: number): (PieSlice | null)[] {
  const total = values.reduce((sum, value) => sum + value, 0);

  return values.map((value, index) => {
    if (value <= 0) return null;
    const before = values.slice(0, index).reduce((sum, item) => sum + item, 0);
    const share = value / total;

    // One arc cannot draw a full circle, so a 100% slice uses two halves.
    if (share === 1) {
      return {
        path: `M0,${-radius}A${radius},${radius} 0 1 1 0,${radius}A${radius},${radius} 0 1 1 0,${-radius}Z`,
        labelX: 0,
        labelY: 0,
        share,
      };
    }

    const start = pointAt(before / total, radius);
    const end = pointAt((before + value) / total, radius);
    const label = pointAt((before + value / 2) / total, radius * 0.62);
    return {
      path: `M0,0L${start.x},${start.y}A${radius},${radius} 0 ${share > 0.5 ? 1 : 0} 1 ${end.x},${end.y}Z`,
      labelX: label.x,
      labelY: label.y,
      share,
    };
  });
}
