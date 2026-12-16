"use client";
import { useEffect, useRef, useState } from "react";
const key = "raytech:study-event:day";
const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
export function StudyEvent() {
  const ref = useRef<HTMLDialogElement>(null);
  const [inter, setInter] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    try {
      if (localStorage.getItem(key) === today()) return;
    } catch {}
    if (!location.hash) el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="rt-event rt-study"
      ref={ref}
      aria-labelledby="event-heading"
    >
      <button
        className="rt-close"
        aria-label="Close"
        onClick={() => ref.current?.close()}
      >
        ×
      </button>
      <small>Exam preparation</small>
      <h2 id="event-heading">
        {inter ? "Intermediate" : "What are you studying?"}
      </h2>
      {inter
        ? (
          <>
            {[["11th Class", "11th-class"], ["12th Class", "12th-class"], [
              "DIT · Semester 1",
              "dit-intermediate",
            ], ["DIT · Semester 2", "dit-semester-2"]].map(([title, path]) => (
              <a
                className="rt-choice"
                key={path}
                href={"/classes/" + path + "/"}
              >
                {title}
                <strong>→</strong>
              </a>
            ))}
            <button onClick={() => setInter(false)}>← All levels</button>
          </>
        )
        : (
          <>
            <a className="rt-choice" href="/university/#masters">
              <div>
                <h3>Masters</h3>
                <p>IUB · MS, MPhil, MSc and more</p>
              </div>
              <strong>→</strong>
            </a>
            <a className="rt-choice" href="/university/#undergraduate">
              <div>
                <h3>Undergraduate</h3>
                <p>IUB · BS and ADP pathways</p>
              </div>
              <strong>→</strong>
            </a>
            <button className="rt-choice" onClick={() => setInter(true)}>
              <span>
                Intermediate<br />
                <span className="font-normal text-sm">
                  11th Class, 12th Class and DIT
                </span>
              </span>
              <strong>→</strong>
            </button>
          </>
        )}
      <label>
        <input
          type="checkbox"
          onChange={(e) => {
            try {
              if (e.target.checked) localStorage.setItem(key, today());
              else localStorage.removeItem(key);
            } catch {}
          }}
        />{" "}
        Never show again today
      </label>
    </dialog>
  );
}
