"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { dayIndexFor, useStore } from "@/lib/store";

export default function Today() {
  const s = useStore();
  const router = useRouter();
  useEffect(() => {
    const i = Math.max(0, Math.min(29, dayIndexFor(s.startDate)));
    router.replace(`/day/${i + 1}`);
  }, [s.startDate, router]);
  return <div className="loading">Opening today…</div>;
}
