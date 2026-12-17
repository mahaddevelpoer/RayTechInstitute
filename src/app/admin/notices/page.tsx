"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Notice } from "@/components/NoticeStrip";
const blank = {
  message: "",
  published: false,
  breaking: false,
  id: "",
  updated_at: "",
};
export default function Notices() {
  const [rows, set] = useState<Notice[]>([]),
    [draft, edit] = useState(blank),
    [busy, lock] = useState(false),
    [status, say] = useState("");
  async function run(op: string, item = blank) {
    lock(true);
    say("");
    try {
      const { data, error } = await supabase.functions.invoke(
        "secure-dispatch",
        { body: { action: "site_notices", payload: { ...item, op } } },
      );
      if (error || !data?.success) throw Error();
      set(data.rows);
      if (op !== "list") {
        edit(blank);
        say("Saved. Published notices may take up to two minutes to refresh.");
      }
    } catch {
      say(
        "Could not load or save notices. Refresh the list and check your admin session.",
      );
    } finally {
      lock(false);
    }
  }
  useEffect(() => {
    void run("list");
  }, []);
  return (
    <div className="rt-study">
      <h1>Urdu notices</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run("save", draft);
        }}
      >
        <label>
          Notice text in Urdu<textarea
            dir="rtl"
            lang="ur"
            maxLength={220}
            required
            value={draft.message}
            onChange={(e) => edit({ ...draft, message: e.target.value })}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={draft.breaking}
            onChange={(e) => edit({ ...draft, breaking: e.target.checked })}
          />{" "}
          Breaking news
        </label>
        <label>
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(e) => edit({ ...draft, published: e.target.checked })}
          />{" "}
          Show in exam popup
        </label>
        <nav>
          <button
            type="submit"
            disabled={busy || !/[ء-ی]/.test(draft.message) ||
              /[a-zA-Z]/.test(draft.message)}
          >
            {draft.id ? "Save changes" : "Add notice"}
          </button>
          <button type="button" onClick={() => edit(blank)}>Clear</button>
          <button type="button" disabled={busy} onClick={() => run("list")}>
            Refresh
          </button>
        </nav>
      </form>
      <p role="status">{busy ? "Working…" : status}</p>
      {rows.map((row) => (
        <section key={row.id}>
          <strong>
            {row.published ? "Published" : "Hidden"} ·{" "}
            {row.breaking ? "Breaking news" : "Notice"}
          </strong>
          <p lang="ur" dir="rtl">{row.message}</p>
          <nav>
            <button
              disabled={busy}
              onClick={() => {
                edit(row);
                window.scrollTo(0, 0);
              }}
            >
              Edit
            </button>
            <button
              disabled={busy}
              onClick={() => run("save", { ...row, published: !row.published })}
            >
              {row.published ? "Hide" : "Publish"}
            </button>
            <button
              disabled={busy}
              onClick={() => {
                if (confirm("Delete this notice?")) void run("delete", row);
              }}
            >
              Delete
            </button>
          </nav>
        </section>
      ))}
    </div>
  );
}
