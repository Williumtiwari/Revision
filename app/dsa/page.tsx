"use client";

import { PROBLEMS } from "@/lib/data";
import { dayIndexFor, setState, useStore, type ProblemStatus } from "@/lib/store";
import { Bar } from "@/components/ui";

const NEXT: Record<ProblemStatus, ProblemStatus> = { todo: "solved", solved: "help", help: "todo" };
const LABEL: Record<ProblemStatus, string> = { todo: "To do", solved: "Solved", help: "Needed help" };

export default function Dsa() {
  const s = useStore();
  const ti = dayIndexFor(s.startDate) + 1;
  const groups: { day: number; pattern: string; items: typeof PROBLEMS }[] = [];
  PROBLEMS.forEach((p) => {
    const g = groups.find((x) => x.day === p.day);
    if (g) g.items.push(p);
    else groups.push({ day: p.day, pattern: p.pattern, items: [p] });
  });
  const st = (slug: string) => s.problems[slug] ?? "todo";
  const solved = PROBLEMS.filter((p) => st(p.slug) === "solved").length;
  const help = PROBLEMS.filter((p) => st(p.slug) === "help");
  const set = (slug: string, v: ProblemStatus) => setState((x) => ({ ...x, problems: { ...x.problems, [slug]: v } }));

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>DSA by pattern</h1><p className="mut" style={{ margin: "6px 0 0" }}>{PROBLEMS.length} LeetCode problems mapped to roadmap days. 25 minutes each: restate, brute force, pattern, code, edge case, complexity.</p></div>
      </div>
      <div className="stats">
        <div className="stat"><small>Solved</small><div className="num">{solved} / {PROBLEMS.length}</div><Bar value={solved / PROBLEMS.length} /></div>
        <div className="stat"><small>Needed help (redo in 2 days)</small><div className="num">{help.length}</div></div>
        <div className="stat"><small>Due by today, not solved</small><div className="num">{PROBLEMS.filter((p) => p.day <= ti && st(p.slug) !== "solved").length}</div></div>
      </div>
      {help.length > 0 && (
        <div className="card zone"><h3>Redo list</h3><div className="chips">{help.map((p) => <a key={p.slug} className="chip" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noreferrer">{p.name}</a>)}</div></div>
      )}
      <div className="g2" style={{ alignItems: "start" }}>
        {[0, 1].map((col) => (
          <div className="stack" key={col}>
            {groups.filter((_, gi) => gi % 2 === col).map((g) => (
              <section className="card" key={g.day} style={g.day === ti ? { outline: "2px solid var(--warn)" } : undefined}>
                <div className="row between"><h3 style={{ margin: 0 }}>{g.pattern}</h3><span className="mut small">Day {g.day}</span></div>
                {g.items.map((p) => (
                  <div className={`check ${st(p.slug) === "solved" ? "ok" : ""}`} key={p.slug} style={{ alignItems: "center", cursor: "default" }}>
                    <span className={`tag ${p.diff === "E" ? "lvB" : p.diff === "M" ? "lvI" : "lvA"}`}>{p.diff}</span>
                    <a className="t" style={{ flex: 1 }} href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noreferrer">{p.name}</a>
                    <button className={`btn sm ${st(p.slug) === "solved" ? "easy" : st(p.slug) === "help" ? "again" : ""}`} onClick={() => set(p.slug, NEXT[st(p.slug)])} title="Click to change status">{LABEL[st(p.slug)]}</button>
                  </div>
                ))}
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
