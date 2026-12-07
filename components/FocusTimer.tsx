"use client";

import { useEffect, useRef, useState } from "react";
import { Ring } from "./ui";

const PRESETS = [25, 50, 90];

/** Pomodoro-style focus timer. When a session ends, onComplete gets the minutes focused. */
export default function FocusTimer({ onComplete }: { onComplete: (minutes: number) => void }) {
  const [len, setLen] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const endAt = useRef<number | null>(null);
  const cb = useRef(onComplete);
  cb.current = onComplete;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const rem = Math.max(0, Math.round(((endAt.current ?? Date.now()) - Date.now()) / 1000));
      setLeft(rem);
      if (rem === 0) {
        setRunning(false);
        endAt.current = null;
        cb.current(len);
        chime();
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [running, len]);

  useEffect(() => {
    if (running) document.title = `${fmt(left)} · Focus`;
    else document.title = "30-Day Interview Prep";
  }, [left, running]);

  const start = () => { endAt.current = Date.now() + left * 1000; setRunning(true); };
  const pause = () => { setRunning(false); endAt.current = null; };
  const reset = (m = len) => { pause(); setLen(m); setLeft(m * 60); };
  const logPartial = () => {
    const mins = Math.round((len * 60 - left) / 60);
    if (mins > 0) cb.current(mins);
    reset();
  };

  return (
    <div className="timer">
      <div style={{ position: "relative", width: 180, margin: "0 auto" }}>
        <Ring value={1 - left / (len * 60)} size={180} stroke={12} label="Focus session progress" />
        <div className="clock" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 40 }}>{fmt(left)}</div>
      </div>
      <div className="seg" style={{ maxWidth: 260, margin: "6px auto 12px" }}>
        {PRESETS.map((m) => (
          <button key={m} aria-pressed={len === m} onClick={() => reset(m)} disabled={running}>{m}m</button>
        ))}
      </div>
      <div className="row" style={{ justifyContent: "center" }}>
        {running ? <button className="btn" onClick={pause}>Pause</button> : <button className="btn pri" onClick={start}>{left === len * 60 ? "Start focus" : "Resume"}</button>}
        <button className="btn" onClick={logPartial} disabled={left === len * 60}>Stop and log</button>
      </div>
      <p className="mut small" style={{ marginTop: 10 }}>Finished sessions add to today&apos;s hours automatically.</p>
    </div>
  );
}

function chime() {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 1.2);
  } catch {
    /* audio not available */
  }
}

function fmt(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
