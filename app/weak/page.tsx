"use client";

import { useState } from "react";
import { addDays, fmtDate, setState, todayISO, uid, useStore } from "@/lib/store";

export default function WeakSpots() {
  const s = useStore();
  const today = todayISO();
  const [text, setText] = useState("");
  const [due, setDue] = useState(addDays(today, 3));
  const [showDone, setShowDone] = useState(false);
  const list = [...s.weak].filter((w) => showDone || !w.done).sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due));
  const patch = (id: string, p: Partial<(typeof s.weak)[number]>) => setState((x) => ({ ...x, weak: x.weak.map((w) => (w.id === id ? { ...w, ...p } : w)) }));

  return (
    <div className="stack" style={{ maxWidth: 860 }}>
      <div className="page-head">
        <div className="grow"><h1>Weak spots</h1><p className="mut" style={{ margin: "6px 0 0" }}>Everything you missed, with a redo date. Redo within 3 days, then tick it off.</p></div>
        <label className="row small"><input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} /> Show resolved</label>
      </div>
      <form className="card" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 170px auto", gap: 8 }} onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setState((x) => ({ ...x, weak: [...x.weak, { id: uid(), text: text.trim(), due, done: false, created: today }] })); setText(""); }}>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Couldn't explain isolation levels" aria-label="Weak spot" />
        <input type="date" value={due} onChange={(e) => setDue(e.target.value)} aria-label="Redo by" />
        <button className="btn pri" type="submit">Add</button>
      </form>
      <div className="card" style={{ padding: "4px 18px" }}>
        {list.map((w) => {
          const late = !w.done && w.due < today;
          return (
            <div key={w.id} className={`check ${w.done ? "ok" : ""}`} style={{ alignItems: "center", cursor: "default" }}>
              <input type="checkbox" checked={w.done} onChange={(e) => patch(w.id, { done: e.target.checked })} aria-label="Resolved" />
              <span className="t" style={{ flex: 1 }}>{w.text}</span>
              <span className="small" style={{ whiteSpace: "nowrap", color: late ? "var(--warn)" : "var(--mut)", fontWeight: late ? 600 : 400 }}>{late ? "Overdue · " : "Redo by "}{fmtDate(w.due)}</span>
              <button className="btn sm ghost" onClick={() => patch(w.id, { due: addDays(today, 3) })} title="Push 3 days">+3d</button>
              <button className="btn sm ghost" onClick={() => setState((x) => ({ ...x, weak: x.weak.filter((y) => y.id !== w.id) }))} aria-label="Delete">✕</button>
            </div>
          );
        })}
        {!list.length && <p className="empty">Nothing here. Add misses from flashcards, mocks or the day page.</p>}
      </div>
    </div>
  );
}
