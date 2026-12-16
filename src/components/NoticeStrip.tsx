"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
export type Notice = {
  id: string;
  message: string;
  breaking: boolean;
  published: boolean;
  updated_at: string;
};
export function NoticeStrip() {
  const path = usePathname();
  const [rows, set] = useState<Pick<Notice, "id" | "message" | "breaking">[]>([]);
  const [index, change] = useState(0);
  const [paused, pause] = useState(false);
  const admin = path.startsWith("/admin");
  useEffect(() => {
    if (admin) return;
    let active = true;
    async function refresh() {
      try {
        const base = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://btxrkhwyugzliswznkpx.supabase.co';
        const response = await fetch(new URL('/functions/v1/public-notices', base), {
          credentials: 'omit', signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) return;
        const data = await response.json();
        if (active && Array.isArray(data)) set(data);
      } catch {}
    }
    void refresh();
    const timer = setInterval(refresh, 90000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [admin]);
  useEffect(() => {
    if (
      rows.length < 2 || paused ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    const timer = setInterval(
      () => change((i) => (i + 1) % rows.length),
      12000,
    );
    return () => clearInterval(timer);
  }, [rows, paused]);
  const item = rows[index % rows.length];
  if (admin || !item) return null;
  return (
    <aside className="rt-strip" lang="ur" dir="rtl" aria-label="اہم اعلانات">
      <b>{item.breaking ? "تازہ خبر" : "اہم اعلان"}</b>
      <span>{item.message}</span>
      {rows.length > 1 && (
        <>
          <button
            onClick={() =>
              change((i) => (i + 1) % rows.length)}
          >
            اگلا
          </button>
          <button
            onClick={() =>
              pause((p) =>
                !p
              )}
          >
            {paused ? "چلائیں" : "روکیں"}
          </button>
        </>
      )}
    </aside>
  );
}
