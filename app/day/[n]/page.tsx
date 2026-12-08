"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { DAY_TASKS, DAYS, PROBLEMS } from "@/lib/data";
import questions from "@/lib/questions.json";
import { addDays, dayIndexFor, emptyDay, fmtDate, isWeekend, setState, uid, updateDay, useStore, type ProblemStatus } from "@/lib/store";
import { EXPLANATIONS, searchUrl } from "@/lib/explanations";
import FocusTimer from "@/components/FocusTimer";
import { LevelTag, Md } from "@/components/ui";

export default function DayPage() {
  const params = useParams<{ n: string }>();
  const s = useStore();
  const i = Math.max(0, Math.min(29, (parseInt(params.n, 10) || 1) - 1));
  const d = DAYS[i];
  const log = s.days[i] ?? emptyDay();
  const date = addDays(s.startDate, i);
  const ti = dayIndexFor(s.startDate);
  const problems = PROBLEMS.filter((p) => p.day === i + 1);
  const warmups = questions.filter((q) => d.areas.includes(q.area) && q.star).slice(0, 4);
  const [weak, setWeak] = useState("");

  const setProblem = (slug: string, st: ProblemStatus) => setState((x) => ({ ...x, problems: { ...x.problems, [slug]: st } }));

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow">
          <div className="f-label">{fmtDate(date, { weekday: "long", day: "numeric", month: "long" })} · {isWeekend(date) ? "Weekend, 4 to 5 hours" : "Weekday, 2 hours"}{i === ti ? " · Today" : ""}</div>
          <h1>Day {i + 1}</h1>
        </div>
        <div className="row">
          {i > 0 && <Link className="btn" href={`/day/${i}`}>← Day {i}</Link>}
          {i < 29 && <Link className="btn" href={`/day/${i + 2}`}>Day {i + 2} →</Link>}
        </div>
      </div>

      <div className="spec">
        <div><label>Focus topic</label>{d.focus}</div>
        <div><label>Coding practice</label>{d.coding}</div>
        <div><label>Output by end of day</label>{d.output}</div>
      </div>

      <div className="g2">
        <div className="stack">
          {EXPLANATIONS[i] && (
            <section className="card">
              <h3>Today&apos;s topics explained</h3>
              <p style={{ margin: "0 0 10px" }}>{EXPLANATIONS[i].summary}</p>
              <ul style={{ margin: "0 0 12px", paddingLeft: 20, display: "grid", gap: 6 }}>
                {EXPLANATIONS[i].points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <h3 style={{ fontSize: 14 }}>Resources</h3>
              <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
                {EXPLANATIONS[i].links.map((l) => (
                  <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.title} ↗</a> <span className="tag">{l.kind}</span></li>
                ))}
                <li><a href={searchUrl(d.focus.split(".")[0])} target="_blank" rel="noopener noreferrer">Google: today&apos;s focus ↗</a> <span className="tag">search</span></li>
              </ul>
            </section>
          )}

          <section className="card">
            <h3>Checklist</h3>
            {DAY_TASKS.map((t, k) => (
              <label key={t} className={`check ${log.tasks[k] ? "ok" : ""}`}>
                <input type="checkbox" checked={log.tasks[k]} onChange={(e) => updateDay(i, (cur) => ({ tasks: cur.tasks.map((v, j) => (j === k ? e.target.checked : v)) }))} />
                <span className="t">{t}</span>
              </label>
            ))}
            {log.tasks.every(Boolean) && <p style={{ color: "var(--ok)", fontWeight: 600, margin: "10px 0 0" }}>Day complete. Nice work.</p>}
          </section>

          {problems.length > 0 && (
            <section className="card">
              <h3>Today&apos;s DSA problems · {problems[0].pattern}</h3>
              {problems.map((p) => {
                const st = s.problems[p.slug] ?? "todo";
                return (
                  <div key={p.slug} className="check" style={{ cursor: "default", alignItems: "center" }}>
                    <span className={`tag ${p.diff === "E" ? "lvB" : p.diff === "M" ? "lvI" : "lvA"}`}>{p.diff === "E" ? "Easy" : p.diff === "M" ? "Medium" : "Hard"}</span>
                    <a className="t" style={{ flex: 1 }} href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noreferrer">{p.name}</a>
                    <select value={st} onChange={(e) => setProblem(p.slug, e.target.value as ProblemStatus)} style={{ width: "auto" }} aria-label={`Status of ${p.name}`}>
                      <option value="todo">To do</option>
                      <option value="solved">Solved</option>
                      <option value="help">Needed help</option>
                    </select>
                  </div>
                );
              })}
            </section>
          )}

          <section className="card">
            <div className="row between"><h3 style={{ margin: 0 }}>Warm-up questions</h3><Link className="btn sm" href={`/quiz?day=${i + 1}`}>Flashcards for this day →</Link></div>
            <p className="mut small" style={{ marginTop: 6 }}>Answer each out loud in under 2 minutes, then check with the resources above.</p>
            <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8 }}>
              {warmups.map((q) => (
                <li key={q.id}><LevelTag level={q.level} /> <Md text={q.q} /></li>
              ))}
            </ol>
          </section>
        </div>

        <div className="stack">
          <section className="card"><h3>Focus timer</h3><FocusTimer onComplete={(m) => updateDay(i, (cur) => ({ focusMin: cur.focusMin + m, hours: Math.round((cur.hours + m / 60) * 4) / 4 }))} /></section>
          <section className="card">
            <label className="f"><span>Hours studied</span>
              <input type="number" min={0} max={14} step={0.25} inputMode="decimal" value={log.hours || ""} placeholder="e.g. 2" onChange={(e) => updateDay(i, { hours: Math.max(0, parseFloat(e.target.value) || 0) })} />
            </label>
            {log.focusMin > 0 && <p className="mut small">{log.focusMin} focused minutes from the timer.</p>}
            <div className="f"><span className="f-label">Confidence on today&apos;s topic</span>
              <div className="seg">{[1, 2, 3, 4, 5].map((n) => <button key={n} aria-pressed={log.conf === n} onClick={() => updateDay(i, { conf: log.conf === n ? 0 : n })}>{n}</button>)}</div>
            </div>
            <label className="f"><span>Notes, misses, questions for your coach</span>
              <textarea value={log.notes} onChange={(e) => updateDay(i, { notes: e.target.value })} placeholder="What clicked, what didn't, which question you got wrong" />
            </label>
            <form className="row" onSubmit={(e) => { e.preventDefault(); if (!weak.trim()) return; setState((x) => ({ ...x, weak: [...x.weak, { id: uid(), text: `Day ${i + 1}: ${weak.trim()}`, due: addDays(date, 3), done: false, created: date }] })); setWeak(""); }}>
              <input type="text" value={weak} onChange={(e) => setWeak(e.target.value)} placeholder="Add a weak spot to redo in 3 days" aria-label="Weak spot" style={{ flex: 1 }} />
              <button className="btn" type="submit">Add</button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
