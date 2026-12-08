"use client";

import { searchUrl, videoUrl } from "@/lib/explanations";
import { useMemo, useState } from "react";
import questions from "@/lib/questions.json";
import { useStore } from "@/lib/store";
import { LevelTag, Md } from "@/components/ui";

const AREAS = Array.from(new Set(questions.map((q) => q.area)));

export default function QuestionBank() {
  const s = useStore();
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [level, setLevel] = useState("");
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [all, setAll] = useState(false);

  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return questions.filter((x) => (!area || x.area === area) && (!level || x.level === level) && (!t || x.q.toLowerCase().includes(t)));
  }, [q, area, level]);

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>Question bank</h1><p className="mut" style={{ margin: "6px 0 0" }}>{questions.length} questions across {AREAS.length} areas. Click a question to see what a strong answer covers.</p></div>
        <button className="btn" onClick={() => setAll(!all)}>{all ? "Hide all answers" : "Show all answers"}</button>
      </div>
      <div className="card" style={{ display: "grid", gridTemplateColumns: "minmax(0,2fr) minmax(0,1.4fr) minmax(0,1fr)", gap: 10 }}>
        <input type="search" placeholder="Search questions and answers" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        <select value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area"><option value="">All areas</option>{AREAS.map((a) => <option key={a}>{a}</option>)}</select>
        <select value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Level"><option value="">All levels</option><option value="B">Beginner</option><option value="I">Intermediate</option><option value="A">Advanced</option></select>
      </div>
      <p className="mut small" style={{ margin: 0 }}>{rows.length} shown</p>
      <div className="card" style={{ padding: "4px 18px" }}>
        {rows.map((x) => {
          const c = s.cards[x.id];
          const isOpen = all || open[x.id];
          return (
            <div key={x.id} style={{ borderBottom: "1px solid var(--line)", padding: "12px 0" }}>
              <button onClick={() => setOpen((o) => ({ ...o, [x.id]: !o[x.id] }))} style={{ all: "unset", cursor: "pointer", display: "flex", gap: 10, alignItems: "flex-start", width: "100%" }} aria-expanded={!!isOpen}>
                <LevelTag level={x.level} />
                <span style={{ flex: 1 }}>{x.star && <b style={{ color: "var(--co2)" }}>★ </b>}<Md text={x.q} /></span>
                <span className="mut small" style={{ whiteSpace: "nowrap" }}>{c ? `Box ${c.box}` : ""}</span>
              </button>
              {isOpen && <div className="small" style={{ margin: "8px 0 0 0", paddingLeft: 12, borderLeft: "3px solid var(--zone)" }}><span className="mut">{x.area}{x.sub ? ` · ${x.sub}` : ""} — </span><><a href={searchUrl(x.q, x.area)} target="_blank" rel="noopener noreferrer">Google this ↗</a> · <a href={videoUrl(x.q)} target="_blank" rel="noopener noreferrer">Video ↗</a></></div>}
            </div>
          );
        })}
        {!rows.length && <p className="empty">No questions match.</p>}
      </div>
    </div>
  );
}
