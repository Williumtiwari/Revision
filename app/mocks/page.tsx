"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { DIMENSIONS, MOCKS } from "@/lib/data";
import { addDays, fmtDate, setState, useStore } from "@/lib/store";
import { Radar } from "@/components/charts";

const COLORS = ["#9aa3bd", "#1240e0", "#0b8a4f", "#b45309", "#a21caf"];

function SectionTimer({ sections }: { sections: readonly (readonly [string, number])[] }) {
  const [idx, setIdx] = useState(-1);
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (idx < 0 || idx >= sections.length) return;
    const end = Date.now() + sections[idx][1] * 60000;
    setLeft(sections[idx][1] * 60);
    const id = window.setInterval(() => {
      const r = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(r);
      if (r === 0) setIdx((i) => i + 1);
    }, 250);
    return () => window.clearInterval(id);
  }, [idx, sections]);

  if (idx < 0) return <button className="btn pri" onClick={() => setIdx(0)}>Start mock timer</button>;
  if (idx >= sections.length) return <div><b>Mock finished.</b> Score yourself below. <button className="btn sm" onClick={() => setIdx(-1)}>Reset</button></div>;
  return (
    <div className="timer" style={{ textAlign: "left" }}>
      <div className="f-label">Section {idx + 1} of {sections.length}: {sections[idx][0]}</div>
      <div className="clock" style={{ fontSize: 56 }}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</div>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="btn" onClick={() => setIdx(idx + 1)}>Next section →</button>
        <button className="btn ghost" onClick={() => setIdx(-1)}>Stop</button>
      </div>
      <div className="row small mut" style={{ marginTop: 10 }}>{sections.map(([n, m], i) => <span key={n} style={{ fontWeight: i === idx ? 700 : 400, color: i === idx ? "var(--ink)" : undefined }}>{n} {m}m{i < sections.length - 1 ? " ·" : ""}</span>)}</div>
    </div>
  );
}

function Mocks() {
  const s = useStore();
  const sp = useSearchParams();
  const [m, setM] = useState(() => Math.max(0, Math.min(4, parseInt(sp.get("m") ?? "0", 10) || 0)));
  const mock = MOCKS[m];
  const scores = s.mocks[m] ?? {};
  const setScore = (d: number, v: number) => setState((x) => ({ ...x, mocks: { ...x.mocks, [m]: { ...(x.mocks[m] ?? {}), [d]: (x.mocks[m] ?? {})[d] === v ? 0 : v } } }));
  const avg = (mi: number) => {
    const v = Object.values(s.mocks[mi] ?? {}).filter(Boolean);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>Mock interviews</h1><p className="mut" style={{ margin: "6px 0 0" }}>Run each with a friend or ask Claude in your project (&quot;run Mock {m + 1}&quot;), then score every dimension the round tested. 3 is a hire signal.</p></div>
      </div>
      <div className="chips">{MOCKS.map((x, i) => <button key={x.name} className="chip" aria-pressed={m === i} onClick={() => setM(i)}>{i + 1}. {x.name}{avg(i) !== null ? ` · ${avg(i)!.toFixed(1)}` : ""}</button>)}</div>

      <div className="g2">
        <section className="card">
          <div className="f-label">Day {mock.day} · {fmtDate(addDays(s.startDate, mock.day - 1))} · 60 minutes</div>
          <h2>Mock {m + 1}: {mock.name}</h2>
          <p className="mut">{mock.format}</p>
          <ol style={{ paddingLeft: 20 }}>{mock.qs.map((q) => <li key={q}>{q}</li>)}</ol>
          <SectionTimer key={m} sections={mock.sections} />
        </section>
        <section className="card">
          <h3>Score trend</h3>
          <Radar dims={DIMENSIONS.map((d) => d.name)} series={MOCKS.map((x, i) => ({ name: x.name, color: COLORS[i], values: DIMENSIONS.map((_, di) => (s.mocks[i] ?? {})[di] || null) }))} />
          <div className="legend" style={{ justifyContent: "center" }}>{MOCKS.map((x, i) => <span key={x.name}><i style={{ background: COLORS[i], borderColor: COLORS[i] }} />Mock {i + 1}</span>)}<span><i style={{ border: "1px dashed var(--mut)" }} />Hire line (3)</span></div>
        </section>
      </div>

      <section className="card">
        <h3>Score Mock {m + 1}</h3>
        <div className="scroll">
          <table>
            <thead><tr><th>Dimension</th>{[1, 2, 3, 4].map((n) => <th key={n}>{n}: {["Not yet", "Developing", "Hire", "Strong hire"][n - 1]}</th>)}</tr></thead>
            <tbody>
              {DIMENSIONS.map((d, di) => (
                <tr key={d.name}>
                  <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{d.name}</td>
                  {d.levels.map((txt, li) => {
                    const on = scores[di] === li + 1;
                    return (
                      <td key={li} style={{ padding: 4 }}>
                        <button onClick={() => setScore(di, li + 1)} aria-pressed={on} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%", boxSizing: "border-box", minHeight: 52, padding: "8px 10px", borderRadius: 8, fontSize: 13.5, lineHeight: 1.35, background: on ? "var(--co)" : "transparent", color: on ? "#fff" : "var(--ink)", border: `1px solid ${on ? "var(--co)" : "var(--line)"}` }}>{txt}</button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <label className="f" style={{ marginTop: 14 }}><span>Your 3 lowest moments (turn each into a weak spot)</span>
          <textarea value={s.mockNotes[m] ?? ""} onChange={(e) => setState((x) => ({ ...x, mockNotes: { ...x.mockNotes, [m]: e.target.value } }))} />
        </label>
      </section>
    </div>
  );
}

export default function MocksPage() {
  return (
    <Suspense fallback={<div className="loading">Loading…</div>}>
      <Mocks />
    </Suspense>
  );
}
