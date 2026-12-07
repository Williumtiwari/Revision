"use client";

import Link from "next/link";
import { DAYS, MOCKS, PROBLEMS, TOPICS } from "@/lib/data";
import questions from "@/lib/questions.json";
import { addDays, dayIndexFor, dayStatus, fmtDate, isWeekend, streak, todayISO, useStore } from "@/lib/store";
import { Bar, Ring } from "@/components/ui";
import { HoursChart } from "@/components/charts";

export default function Dashboard() {
  const s = useStore();
  const ti = dayIndexFor(s.startDate);
  const cur = Math.max(0, Math.min(29, ti));
  const day = DAYS[cur];
  const dates = DAYS.map((_, i) => addDays(s.startDate, i));

  const done = DAYS.filter((_, i) => dayStatus(s.days[i]) === "done").length;
  const logged = DAYS.map((_, i) => s.days[i]?.hours ?? 0);
  const planned = dates.map((d) => (isWeekend(d) ? 4.5 : 2));
  const hours = logged.reduce((a, b) => a + b, 0);
  const totalTopics = TOPICS.reduce((a, t) => a + t.items.length, 0);
  const topicsDone = Object.values(s.topics).filter(Boolean).length;
  const solved = PROBLEMS.filter((p) => s.problems[p.slug] === "solved").length;
  const today = todayISO();
  const due = questions.filter((q) => s.cards[q.id] && s.cards[q.id].due <= today).length;
  const mastered = Object.values(s.cards).filter((c) => c.box >= 4).length;
  const openWeak = s.weak.filter((w) => !w.done);
  const lateWeak = openWeak.filter((w) => w.due < today).length;
  const nextMock = MOCKS.map((m, i) => ({ ...m, i })).find((m) => m.day - 1 >= cur && !Object.keys(s.mocks[m.i] ?? {}).length);
  const todayLog = s.days[cur];
  const tasksDone = todayLog?.tasks.filter(Boolean).length ?? 0;

  const stats: [string, string, number | null][] = [
    ["Days complete", `${done} / 30`, done / 30],
    ["Hours logged", `${hours.toFixed(1)} / 80`, hours / 80],
    ["Current streak", `${streak(s)} ${streak(s) === 1 ? "day" : "days"}`, null],
    ["Topics mastered", `${topicsDone} / ${totalTopics}`, topicsDone / totalTopics],
    ["DSA solved", `${solved} / ${PROBLEMS.length}`, solved / PROBLEMS.length],
    ["Cards mastered", `${mastered} / ${questions.length}`, mastered / questions.length],
  ];

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow">
          <h1>{ti < 0 ? `Your plan starts ${fmtDate(s.startDate)}` : ti > 29 ? "30 days complete" : `Day ${cur + 1} of 30`}</h1>
          <p className="mut" style={{ margin: "6px 0 0" }}>Backend · Full-Stack · AI · GTM · Forward Deployed — {fmtDate(dates[0])} to {fmtDate(dates[29])}</p>
        </div>
        <Link className="btn pri" href={`/day/${cur + 1}`}>Open today&apos;s plan →</Link>
      </div>

      <div className="g2">
        <div className="card">
          <div className="row between" style={{ alignItems: "flex-start" }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div className="f-label">Today · {fmtDate(dates[cur])} · {isWeekend(dates[cur]) ? "4 to 5 hours" : "2 hours"}</div>
              <h2 style={{ marginBottom: 8 }}>{day.focus}</h2>
              <p className="mut small" style={{ marginBottom: 4 }}>Coding: {day.coding}</p>
              <p className="mut small">Output: {day.output}</p>
              <div className="row" style={{ marginTop: 10 }}>
                <Link className="btn sm" href="/quiz?today=1">Quiz today&apos;s topic</Link>
                <Link className="btn sm" href="/intro">Practice intro</Link>
                {day.mock !== undefined && <Link className="btn sm pri" href={`/mocks?m=${day.mock}`}>Run Mock {day.mock + 1}</Link>}
              </div>
            </div>
            <div style={{ textAlign: "center", width: 130 }}>
              <div style={{ position: "relative" }}>
                <Ring value={tasksDone / 4} label={`${tasksDone} of 4 tasks done`} />
                <div className="num" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 26, fontWeight: 600 }}>{tasksDone}/4</div>
              </div>
              <span className="mut small">tasks done</span>
            </div>
          </div>
        </div>
        <div className="card zone">
          <h3>Needs attention</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6 }}>
            <li><Link href="/quiz">{due} flashcard{due === 1 ? "" : "s"} due for review</Link></li>
            <li><Link href="/weak">{openWeak.length} open weak spot{openWeak.length === 1 ? "" : "s"}{lateWeak ? `, ${lateWeak} overdue` : ""}</Link></li>
            {nextMock && <li><Link href={`/mocks?m=${nextMock.i}`}>Next mock: {nextMock.name} on Day {nextMock.day} ({fmtDate(dates[nextMock.day - 1])})</Link></li>}
            <li><Link href="/dsa">{PROBLEMS.filter((p) => p.day <= cur + 1 && s.problems[p.slug] !== "solved").length} DSA problems due by today not yet solved</Link></li>
          </ul>
        </div>
      </div>

      <section className="stats" aria-label="Progress summary">
        {stats.map(([k, v, p]) => (
          <div className="stat" key={k}>
            <small>{k}</small>
            <div className="num">{v}</div>
            {p !== null && <Bar value={p} />}
          </div>
        ))}
      </section>

      <section>
        <h2>30 days</h2>
        <div className="days">
          {DAYS.map((d, i) => (
            <Link key={i} href={`/day/${i + 1}`} className={`cell ${isWeekend(dates[i]) ? "we" : ""} ${dayStatus(s.days[i])} ${i === ti ? "today" : ""}`} aria-label={`Day ${i + 1}, ${fmtDate(dates[i])}`}>
              {d.mock !== undefined && <i className="dot" title="Mock interview day" />}
              <b>{i + 1}</b>
              <span>{d.focus.split(":")[0]}</span>
            </Link>
          ))}
        </div>
        <div className="legend">
          <span><i style={{ background: "var(--co)", borderColor: "var(--co)" }} />Complete</span>
          <span><i style={{ boxShadow: "inset 0 -4px 0 var(--co2)" }} />Started</span>
          <span><i style={{ background: "var(--zone)" }} />Weekend</span>
          <span><i style={{ outline: "2px solid var(--warn)" }} />Today</span>
          <span><i style={{ background: "var(--warn)", borderRadius: "50%" }} />Mock day</span>
        </div>
      </section>

      <div className="g2">
        <section className="card">
          <h3>Hours per day</h3>
          <p className="mut small">Pale bars are the plan; blue met it, orange fell short.</p>
          <HoursChart logged={logged} planned={planned} today={ti} />
        </section>
        <section className="card">
          <h3>Topics by area</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {TOPICS.map((a, ai) => {
              const k = a.items.filter((_, ti2) => s.topics[`${ai}-${ti2}`]).length;
              return (
                <div key={a.area}>
                  <div className="row between small"><span>{a.area}</span><span className="mut">{k}/{a.items.length}</span></div>
                  <Bar value={k / a.items.length} ok={k === a.items.length} />
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
