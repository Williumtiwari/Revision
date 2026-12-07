"use client";

import { useState } from "react";
import { TOPICS } from "@/lib/data";
import { setState, useStore } from "@/lib/store";
import { Bar } from "@/components/ui";

const ROLE_FILTERS = [["", "All roles"], ["BE", "Backend"], ["FS", "Full-Stack"], ["AI", "AI"], ["GTM", "GTM"], ["FDE", "FDE"]] as const;

export default function Topics() {
  const s = useStore();
  const [p, setP] = useState<number | null>(null);
  const [role, setRole] = useState("");
  const total = TOPICS.reduce((a, t) => a + t.items.length, 0);
  const done = Object.values(s.topics).filter(Boolean).length;
  const toggle = (id: string, v: boolean) => setState((x) => ({ ...x, topics: { ...x.topics, [id]: v } }));

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>Topic checklist</h1><p className="mut" style={{ margin: "6px 0 0" }}>Tick a topic only when you can explain it out loud and answer an Advanced question on it.</p></div>
        <div style={{ minWidth: 200 }}><div className="num" style={{ fontSize: 26, fontWeight: 600 }}>{done} / {total}</div><Bar value={done / total} /></div>
      </div>
      <div className="row">
        <div className="chips">
          {[null, 0, 1, 2].map((v) => <button key={String(v)} className="chip" aria-pressed={p === v} onClick={() => setP(v)}>{v === null ? "All priorities" : v === 0 ? "P0 · asked in most interviews" : `P${v}`}</button>)}
        </div>
        <div className="chips">
          {ROLE_FILTERS.map(([k, l]) => <button key={k} className="chip" aria-pressed={role === k} onClick={() => setRole(k)}>{l}</button>)}
        </div>
      </div>
      <div style={{ columns: "2 420px", columnGap: 18 }}>
        {TOPICS.map((a, ai) => {
          const items = a.items.map((t, ti) => ({ ...t, id: `${ai}-${ti}` })).filter((t) => (p === null || t.p === p) && (!role || t.roles === "All" || t.roles.split(", ").includes(role)));
          if (!items.length) return null;
          const k = a.items.filter((_, ti) => s.topics[`${ai}-${ti}`]).length;
          return (
            <section key={a.area} className="card" style={{ breakInside: "avoid", marginBottom: 18 }}>
              <div className="row between"><h3 style={{ margin: 0 }}>{a.area}</h3><span className="mut small">{k}/{a.items.length}</span></div>
              <Bar value={k / a.items.length} ok={k === a.items.length} />
              <div style={{ marginTop: 6 }}>
                {items.map((t) => (
                  <label key={t.id} className={`check ${s.topics[t.id] ? "ok" : ""}`}>
                    <input type="checkbox" checked={!!s.topics[t.id]} onChange={(e) => toggle(t.id, e.target.checked)} />
                    <span className={`tag p${t.p}`}>P{t.p}</span>
                    <span className="t" style={{ flex: 1 }}>{t.t}</span>
                    <span className="mut small" style={{ whiteSpace: "nowrap" }}>{t.roles}</span>
                  </label>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
