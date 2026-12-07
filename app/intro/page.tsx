"use client";

import { useEffect, useRef, useState } from "react";
import { INTROS, ROLE_ANGLES } from "@/lib/data";
import { fmtDate, setState, todayISO, uid, useStore } from "@/lib/store";

export default function IntroPractice() {
  const s = useStore();
  const [which, setWhich] = useState(INTROS[0].id);
  const [role, setRole] = useState("AI Engineer");
  const [hide, setHide] = useState(false);
  const [big, setBig] = useState(false);
  const [running, setRunning] = useState(false);
  const [secs, setSecs] = useState(0);
  const startAt = useRef(0);
  const intro = INTROS.find((x) => x.id === which)!;
  const words = intro.text.split(/\s+/).length;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSecs(Math.floor((Date.now() - startAt.current) / 1000)), 200);
    return () => window.clearInterval(id);
  }, [running]);

  const start = () => { startAt.current = Date.now(); setSecs(0); setRunning(true); };
  const stop = () => {
    setRunning(false);
    const t = Math.floor((Date.now() - startAt.current) / 1000);
    if (t >= 5) setState((x) => ({ ...x, intros: [...x.intros, { id: `${which}-${uid()}`, secs: t, date: todayISO() }] }));
  };

  const target = intro.target;
  const diff = secs - target;
  const color = !secs ? "var(--ink)" : Math.abs(diff) <= target * 0.15 ? "var(--ok)" : diff > 0 ? "var(--bad)" : "var(--warn)";
  const runs = s.intros.filter((r) => r.id.startsWith(`${which}-`)).slice(-8).reverse();

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>Intro practice</h1><p className="mut" style={{ margin: "6px 0 0" }}>Read it, then hide the text and say it from memory. Aim to land within 15% of the target time.</p></div>
      </div>
      <div className="row">
        <div className="seg" style={{ minWidth: 320 }}>{INTROS.map((x) => <button key={x.id} aria-pressed={which === x.id} onClick={() => { setWhich(x.id); setSecs(0); setRunning(false); }}>{x.label}</button>)}</div>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: "auto" }} aria-label="Role angle">{Object.keys(ROLE_ANGLES).map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      <div className="g2">
        <section className="card">
          <div className="row between" style={{ marginBottom: 10 }}>
            <span className="mut small">{words} words · about {Math.round(words / 2.5)} seconds at a calm pace</span>
            <div className="row">
              <button className="btn sm" onClick={() => setBig(!big)}>{big ? "Smaller text" : "Bigger text"}</button>
              <button className="btn sm" onClick={() => setHide(!hide)}>{hide ? "Show text" : "Hide text"}</button>
            </div>
          </div>
          {hide ? (
            <div className="prompter mut" style={{ display: "grid", placeItems: "center", minHeight: 200 }}>Say it from memory. Key beats: who you are → Verint (Process Discovery, Bravo Award) → Zorcha (1M+ messages a day) → AI projects → why this role.</div>
          ) : (
            <div className={`prompter${big ? " big" : ""}`}>{intro.text}</div>
          )}
          <div className="card zone" style={{ marginTop: 14 }}>
            <div className="f-label">Closing line for {role}</div>
            “{ROLE_ANGLES[role]}”
          </div>
        </section>
        <section className="card timer">
          <div className="f-label">Target {target < 60 ? `${target} seconds` : `${target / 60} minute${target > 60 ? "s" : ""}`}</div>
          <div className="clock" style={{ color }}>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}</div>
          <p className="mut small" style={{ minHeight: 22 }}>{secs ? (Math.abs(diff) <= target * 0.15 ? "On target" : diff > 0 ? `${diff}s over: cut a detail` : `${-diff}s under: add one result`) : "Press start, then speak"}</p>
          <div className="row" style={{ justifyContent: "center" }}>
            {running ? <button className="btn pri" onClick={stop}>Stop and save</button> : <button className="btn pri" onClick={start}>Start</button>}
          </div>
          <h3 style={{ marginTop: 22, textAlign: "left" }}>Recent runs</h3>
          {runs.length ? (
            <table><tbody>{runs.map((r) => <tr key={r.id}><td>{fmtDate(r.date)}</td><td className="n" style={{ color: Math.abs(r.secs - target) <= target * 0.15 ? "var(--ok)" : "var(--warn)" }}>{Math.floor(r.secs / 60)}:{String(r.secs % 60).padStart(2, "0")}</td></tr>)}</tbody></table>
          ) : <p className="empty" style={{ textAlign: "left" }}>No runs yet.</p>}
        </section>
      </div>
    </div>
  );
}
