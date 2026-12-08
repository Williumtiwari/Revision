"use client";

import { searchUrl, videoUrl } from "@/lib/explanations";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { DAYS, STORIES } from "@/lib/data";
import questions from "@/lib/questions.json";
import { addDays, dayIndexFor, review, setState, todayISO, uid, useStore } from "@/lib/store";
import { LevelTag, Md } from "@/components/ui";

type Q = (typeof questions)[number];
const AREAS = Array.from(new Set(questions.map((q) => q.area)));

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function Quiz() {
  const s = useStore();
  const sp = useSearchParams();
  const dayParam = sp.get("day") ? parseInt(sp.get("day")!, 10) - 1 : sp.get("today") ? Math.max(0, Math.min(29, dayIndexFor(s.startDate))) : null;

  const [areas, setAreas] = useState<string[]>(() => (dayParam !== null && DAYS[dayParam] ? DAYS[dayParam].areas : []));
  const [levels, setLevels] = useState<string[]>([]);
  const [starOnly, setStarOnly] = useState(false);
  const [mode, setMode] = useState<"smart" | "due" | "all">("smart");
  const [deck, setDeck] = useState<Q[] | null>(null);
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const [tally, setTally] = useState({ again: 0, good: 0, easy: 0 });
  const today = todayISO();

  const pool = useMemo(() => {
    return questions.filter((q) => {
      if (areas.length && !areas.includes(q.area)) return false;
      if (levels.length && !levels.includes(q.level)) return false;
      if (starOnly && !q.star) return false;
      const c = s.cards[q.id];
      if (mode === "due") return !!c && c.due <= today;
      if (mode === "smart") return !c || c.due <= today;
      return true;
    });
  }, [areas, levels, starOnly, mode, s.cards, today]);

  const start = () => {
    // due cards first, then unseen; ★ first among unseen
    const due = shuffle(pool.filter((q) => s.cards[q.id]));
    const fresh = shuffle(pool.filter((q) => !s.cards[q.id])).sort((a, b) => Number(b.star) - Number(a.star));
    setDeck([...due, ...fresh].slice(0, 20));
    setPos(0);
    setShown(false);
    setTally({ again: 0, good: 0, easy: 0 });
  };

  const cur = deck?.[pos];
  const grade = useCallback(
    (g: "again" | "good" | "easy") => {
      if (!cur || !shown) return;
      review(cur.id, g);
      setTally((t) => ({ ...t, [g]: t[g] + 1 }));
      setShown(false);
      setPos((p) => p + 1);
    },
    [cur, shown],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!deck || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); setShown(true); }
      else if (e.key === "1") grade("again");
      else if (e.key === "2") grade("good");
      else if (e.key === "3") grade("easy");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [deck, grade]);

  const boxes = [0, 1, 2, 3, 4, 5].map((b) => (b === 0 ? questions.filter((q) => !s.cards[q.id]).length : Object.values(s.cards).filter((c) => c.box === b).length));
  const toggle = (arr: string[], v: string, set: (x: string[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  if (deck && cur) {
    return (
      <div className="stack" style={{ maxWidth: 820, margin: "0 auto" }}>
        <div className="row between">
          <span className="mut small">Card {pos + 1} of {deck.length} · {cur.area}{cur.sub ? ` · ${cur.sub}` : ""}</span>
          <button className="btn sm ghost" onClick={() => setDeck(null)}>End session</button>
        </div>
        <div className="bar"><i style={{ width: `${(pos / deck.length) * 100}%` }} /></div>
        <article className="card flash">
          <div className="row"><LevelTag level={cur.level} />{cur.star && <span className="tag p0">★ Frequently asked</span>}</div>
          <div className="q"><Md text={cur.q} /></div>
          {shown ? (
            <div className="a">
              <div className="f-label">Check your answer against a source</div>
              <div className="row" style={{ flexWrap: "wrap" }}>
                <a className="btn sm" href={searchUrl(cur.q, cur.area)} target="_blank" rel="noopener noreferrer">Google this question ↗</a>
                <a className="btn sm ghost" href={videoUrl(cur.q)} target="_blank" rel="noopener noreferrer">Find a video ↗</a>
              </div>
            </div>
          ) : (
            <button className="btn pri" style={{ alignSelf: "flex-start" }} onClick={() => setShown(true)}>Show links <span className="kbd" style={{ color: "#dbe3ff" }}>Space</span></button>
          )}
        </article>
        {shown && (
          <div className="row" style={{ justifyContent: "center" }}>
            <button className="btn again" onClick={() => grade("again")}>Missed it <span className="kbd">1</span></button>
            <button className="btn good" onClick={() => grade("good")}>Got it <span className="kbd">2</span></button>
            <button className="btn easy" onClick={() => grade("easy")}>Easy <span className="kbd">3</span></button>
            <button className="btn ghost sm" onClick={() => setState((x) => ({ ...x, weak: [...x.weak, { id: uid(), text: cur.q.replace(/`/g, ""), due: addDays(today, 3), done: false, created: today }] }))}>+ Weak spot</button>
          </div>
        )}
        <p className="mut small" style={{ textAlign: "center" }}>Answer out loud first, then check it against the links. Missed cards come back today; good ones in 1 to 14 days.</p>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="page-head">
        <div className="grow"><h1>Flashcards</h1><p className="mut" style={{ margin: "6px 0 0" }}>Spaced repetition over all {questions.length} questions. Keyboard: Space to reveal, 1 / 2 / 3 to grade.</p></div>
      </div>

      {deck && !cur && (
        <div className="card zone">
          <h3>Session done</h3>
          <p>{tally.good + tally.easy} of {deck.length} recalled · {tally.again} to review again today.</p>
          <button className="btn pri" onClick={start}>Another round</button>
        </div>
      )}

      <section className="card">
        <div className="f-label">Areas {areas.length ? `(${areas.length})` : "(all)"}</div>
        <div className="chips" style={{ marginBottom: 14 }}>
          {AREAS.map((a) => <button key={a} className="chip" aria-pressed={areas.includes(a)} onClick={() => toggle(areas, a, setAreas)}>{a}</button>)}
        </div>
        <div className="g2" style={{ gap: 14 }}>
          <div>
            <div className="f-label">Level</div>
            <div className="chips">
              {["B", "I", "A"].map((l) => <button key={l} className="chip" aria-pressed={levels.includes(l)} onClick={() => toggle(levels, l, setLevels)}>{{ B: "Beginner", I: "Intermediate", A: "Advanced" }[l]}</button>)}
              <button className="chip" aria-pressed={starOnly} onClick={() => setStarOnly(!starOnly)}>★ Frequently asked only</button>
            </div>
          </div>
          <div>
            <div className="f-label">Which cards</div>
            <div className="seg">
              {([["smart", "Due + new"], ["due", "Due only"], ["all", "All"]] as const).map(([k, l]) => <button key={k} aria-pressed={mode === k} onClick={() => setMode(k)}>{l}</button>)}
            </div>
          </div>
        </div>
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn pri" onClick={start} disabled={!pool.length}>Start {Math.min(20, pool.length)} cards</button>
          <span className="mut small">{pool.length} match these filters</span>
        </div>
      </section>

      <section className="card">
        <h3>Your memory boxes</h3>
        <div className="boxes">
          {boxes.map((n, b) => (
            <div className="box" key={b}><div className="num">{n}</div><small>{b === 0 ? "Not seen" : b === 5 ? "Box 5 · mastered" : `Box ${b}`}</small></div>
          ))}
        </div>
        <p className="mut small" style={{ marginTop: 10 }}>Cards move right each time you recall them, and back to box 1 when you miss.</p>
      </section>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="loading">Loading…</div>}>
      <Quiz />
    </Suspense>
  );
}
