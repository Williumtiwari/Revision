"use client";

import { useState } from "react";
import { DEFAULT_STATE, addDays, fmtDate, replaceState, setState, useStore, type State } from "@/lib/store";

export default function Settings() {
  const s = useStore();
  const [msg, setMsg] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const json = JSON.stringify(s, null, 2);
  const flash = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(""), 2500); };

  const download = () => {
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `interview-prep-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importFile = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as State;
      if (typeof data !== "object" || !data.startDate) throw new Error("bad");
      replaceState(data);
      flash("Progress imported.");
    } catch {
      flash("That file isn't a progress export.");
    }
  };

  return (
    <div className="stack" style={{ maxWidth: 760 }}>
      <h1>Settings</h1>
      <section className="card">
        <h3>Plan dates</h3>
        <label className="f"><span>Day 1 of your plan</span>
          <input type="date" value={s.startDate} onChange={(e) => e.target.value && setState((x) => ({ ...x, startDate: e.target.value }))} />
        </label>
        <p className="mut small">Your 30 days run {fmtDate(s.startDate)} to {fmtDate(addDays(s.startDate, 29))}. Change this to restart the plan later.</p>
      </section>
      <section className="card">
        <h3>Backup and move devices</h3>
        <p className="mut small">Progress is saved in this browser. Export it to keep a backup or move it to another device, or paste it to Claude for coaching feedback.</p>
        <div className="row">
          <button className="btn pri" onClick={download}>Download JSON</button>
          <button className="btn" onClick={() => navigator.clipboard.writeText(json).then(() => flash("Copied."), () => flash("Copy failed."))}>Copy to clipboard</button>
          <label className="btn">Import JSON<input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} /></label>
        </div>
      </section>
      <section className="card">
        <h3>Reset</h3>
        {confirmReset ? (
          <div className="row"><span>This clears all progress in this browser.</span><button className="btn again" onClick={() => { replaceState({ ...DEFAULT_STATE, startDate: s.startDate }); setConfirmReset(false); flash("Progress cleared."); }}>Yes, clear it</button><button className="btn" onClick={() => setConfirmReset(false)}>Cancel</button></div>
        ) : <button className="btn" onClick={() => setConfirmReset(true)}>Clear all progress…</button>}
      </section>
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}
