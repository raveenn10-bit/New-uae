/** Build an SVG path for a spur gear (teeth + centre hole, even-odd fill). */
function gearPath(cx: number, cy: number, teeth: number, rOuter: number, rRoot: number, rHole: number) {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    // root -> flank up -> tip -> flank down (tip narrower than root for a real tooth profile)
    const seq: [number, number][] = [
      [rRoot, a],
      [rOuter, a + step * 0.16],
      [rOuter, a + step * 0.42],
      [rRoot, a + step * 0.58],
    ];
    for (const [r, t] of seq) pts.push(`${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`);
  }
  const hole = `M ${cx + rHole} ${cy} A ${rHole} ${rHole} 0 1 0 ${cx - rHole} ${cy} A ${rHole} ${rHole} 0 1 0 ${cx + rHole} ${cy} Z`;
  return `M ${pts.join(' L ')} Z ${hole}`;
}

// Same tooth size on both gears so they mesh: module ≈ 13 units.
const BIG = { cx: 250, cy: 150, teeth: 14, rOuter: 100, rRoot: 82, rHole: 46 };
const SMALL_ANGLE = (140 * Math.PI) / 180;
const CENTRE_DIST = 91 + 65; // pitch radii (big + small)
const SMALL = {
  cx: BIG.cx + CENTRE_DIST * Math.cos(SMALL_ANGLE),
  cy: BIG.cy + CENTRE_DIST * Math.sin(SMALL_ANGLE),
  teeth: 10,
  rOuter: 74,
  rRoot: 56,
  rHole: 30,
};

const bigD = gearPath(BIG.cx, BIG.cy, BIG.teeth, BIG.rOuter, BIG.rRoot, BIG.rHole);
const smallD = gearPath(SMALL.cx, SMALL.cy, SMALL.teeth, SMALL.rOuter, SMALL.rRoot, SMALL.rHole);

/** Two interlocking gears turning in opposite directions (speeds follow the tooth ratio). */
export function Gears({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className}>
      <path d={bigD} fillRule="evenodd" className="gear-spin fill-white/[0.09]" style={{ animationDuration: '28s' }} />
      <path
        d={smallD}
        fillRule="evenodd"
        className="gear-spin gear-reverse fill-petro-steel-blue/30"
        style={{ animationDuration: `${(28 * SMALL.teeth) / BIG.teeth}s`, transform: `rotate(${180 / SMALL.teeth}deg)` }}
      />
    </svg>
  );
}
