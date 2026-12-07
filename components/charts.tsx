"use client";

/** Hours logged per day against the planned hours (2 on weekdays, 4.5 on weekends). */
export function HoursChart({ logged, planned, today }: { logged: number[]; planned: number[]; today: number }) {
  const W = 720, H = 200, pl = 28, pb = 22, pt = 10;
  const max = Math.max(5, ...logged, ...planned);
  const bw = (W - pl) / logged.length;
  const y = (v: number) => pt + (H - pt - pb) * (1 - v / max);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Hours logged per day compared with the plan">
      {[0, 2, 4].filter((t) => t <= max).map((t) => (
        <g key={t}>
          <line x1={pl} x2={W} y1={y(t)} y2={y(t)} stroke="var(--line)" />
          <text x={pl - 6} y={y(t) + 4} fontSize="11" textAnchor="end" fill="var(--mut)">{t}h</text>
        </g>
      ))}
      {logged.map((v, i) => {
        const x = pl + i * bw;
        return (
          <g key={i}>
            <rect x={x + bw * 0.18} width={bw * 0.64} y={y(planned[i])} height={y(0) - y(planned[i])} fill="var(--zone)" rx="2" />
            {v > 0 && <rect x={x + bw * 0.18} width={bw * 0.64} y={y(v)} height={y(0) - y(v)} fill={v >= planned[i] ? "var(--co2)" : "var(--warn)"} rx="2"><title>{`Day ${i + 1}: ${v}h of ${planned[i]}h`}</title></rect>}
            {(i % 5 === 0 || i === today) && <text x={x + bw / 2} y={H - 6} fontSize="11" textAnchor="middle" fill={i === today ? "var(--warn)" : "var(--mut)"} fontWeight={i === today ? 700 : 400}>{i + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/** Radar of mock scores (1–4) across rubric dimensions; one polygon per mock. */
export function Radar({ dims, series }: { dims: string[]; series: { name: string; values: (number | null)[]; color: string }[] }) {
  const S = 340, c = S / 2, R = 112;
  const n = dims.length;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [c + Math.cos(a) * R * (v / 4), c + Math.sin(a) * R * (v / 4)];
  };
  return (
    <svg viewBox={`-80 -12 ${S + 160} ${S + 24}`} width="100%" style={{ maxWidth: 480, display: "block", margin: "0 auto" }} role="img" aria-label="Mock interview scores by dimension">
      {[1, 2, 3, 4].map((l) => (
        <polygon key={l} points={dims.map((_, i) => pt(i, l).join(",")).join(" ")} fill="none" stroke={l === 3 ? "var(--mut)" : "var(--line)"} strokeDasharray={l === 3 ? "4 3" : undefined} />
      ))}
      {dims.map((d, i) => {
        const [x, y] = pt(i, 4);
        const [lx, ly] = pt(i, 4.9);
        return (
          <g key={d}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="var(--line)" />
            <text x={lx} y={ly} fontSize="10.5" textAnchor={Math.abs(lx - c) < 8 ? "middle" : lx > c ? "start" : "end"} dominantBaseline="middle" fill="var(--mut)">{d}</text>
          </g>
        );
      })}
      {series.map((s) => {
        const pts = s.values.map((v, i) => pt(i, v ?? 0).join(",")).join(" ");
        if (!s.values.some((v) => v)) return null;
        return <polygon key={s.name} points={pts} fill={s.color} fillOpacity={0.12} stroke={s.color} strokeWidth={2} />;
      })}
    </svg>
  );
}
