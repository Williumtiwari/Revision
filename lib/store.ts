"use client";

import { useSyncExternalStore } from "react";

export type DayLog = { tasks: boolean[]; hours: number; conf: number; notes: string; focusMin: number };
export type Card = { box: number; due: string; reviews: number; lapses: number };
export type ProblemStatus = "todo" | "solved" | "help";
export type Weak = { id: string; text: string; due: string; done: boolean; created: string };
export type IntroRun = { id: string; secs: number; date: string };

export type State = {
  version: 1;
  startDate: string; // YYYY-MM-DD, local
  days: Record<number, DayLog>;
  topics: Record<string, boolean>;
  cards: Record<number, Card>;
  problems: Record<string, ProblemStatus>;
  mocks: Record<number, Record<number, number>>;
  mockNotes: Record<number, string>;
  weak: Weak[];
  intros: IntroRun[];
};

const KEY = "interview-prep-tracker:v1";

export const DEFAULT_STATE: State = {
  version: 1,
  startDate: "2026-12-08",
  days: {},
  topics: {},
  cards: {},
  problems: {},
  mocks: {},
  mockNotes: {},
  weak: [],
  intros: [],
};

let state: State = DEFAULT_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable: keep defaults */
  }
}

function persist() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore quota or privacy-mode errors */
  }
}

export function setState(fn: (s: State) => State) {
  load();
  state = fn(state);
  persist();
  listeners.forEach((l) => l());
}

export function replaceState(next: State) {
  setState(() => ({ ...DEFAULT_STATE, ...next }));
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStore(): State {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => DEFAULT_STATE,
  );
}

export const emptyDay = (): DayLog => ({ tasks: [false, false, false, false], hours: 0, conf: 0, notes: "", focusMin: 0 });

export function updateDay(i: number, patch: Partial<DayLog> | ((d: DayLog) => Partial<DayLog>)) {
  setState((s) => {
    const cur = s.days[i] ?? emptyDay();
    const p = typeof patch === "function" ? patch(cur) : patch;
    return { ...s, days: { ...s.days, [i]: { ...cur, ...p } } };
  });
}

/* ---------- dates ---------- */

export function parseLocal(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
export function toISO(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function todayISO() {
  return toISO(new Date());
}
export function addDays(iso: string, n: number) {
  const d = parseLocal(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
}
export function dayIndexFor(start: string, iso = todayISO()) {
  return Math.round((parseLocal(iso).getTime() - parseLocal(start).getTime()) / 864e5);
}
export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) {
  return parseLocal(iso).toLocaleDateString("en-GB", opts);
}
export function isWeekend(iso: string) {
  const g = parseLocal(iso).getDay();
  return g === 0 || g === 6;
}

/* ---------- derived ---------- */

export function dayStatus(d?: DayLog): "done" | "part" | "" {
  if (!d) return "";
  const k = d.tasks.filter(Boolean).length;
  if (k === 4) return "done";
  return k || d.hours || d.notes || d.focusMin ? "part" : "";
}

export function streak(s: State) {
  const t = Math.min(dayIndexFor(s.startDate), 29);
  let n = 0;
  for (let i = t; i >= 0; i--) {
    if (dayStatus(s.days[i]) === "done") n++;
    else if (i !== t) break;
  }
  return n;
}

/* ---------- spaced repetition (Leitner boxes 1..5) ---------- */

const INTERVALS = [0, 1, 2, 4, 7, 14];

export function review(id: number, grade: "again" | "good" | "easy") {
  setState((s) => {
    const c = s.cards[id] ?? { box: 0, due: todayISO(), reviews: 0, lapses: 0 };
    let box = c.box;
    if (grade === "again") box = 1;
    else if (grade === "good") box = Math.min(5, box + 1);
    else box = Math.min(5, box + 2);
    const due = grade === "again" ? todayISO() : addDays(todayISO(), INTERVALS[box]);
    return {
      ...s,
      cards: { ...s.cards, [id]: { box, due, reviews: c.reviews + 1, lapses: c.lapses + (grade === "again" ? 1 : 0) } },
    };
  });
}

export const uid = () => Math.random().toString(36).slice(2, 10);
