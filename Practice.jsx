import React, { useEffect, useState } from "react";
import {
  Clock3,
  RotateCcw,
  ChevronRight,
  BookOpen,
  Copy,
  Lightbulb,
  Code2,
  Check,
  ArrowRight,
  Shuffle,
  NotebookPen,
} from "lucide-react";

export function Mode({ mode, set }) {
  return (
    <div className="mode">
      {["Interview", "Walkthrough"].map((name, i) => (
        <button key={name} aria-pressed={mode === i} onClick={() => set(i)}>
          {i ? <BookOpen /> : <Code2 />}
          {name}
        </button>
      ))}
    </div>
  );
}
function Timer() {
  const [left, set] = useState(1500),
    [end, run] = useState(null);
  useEffect(() => {
    if (end === null) return;
    const tick = () => {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set(n);
      if (n === 0) run(null);
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [end]);
  return (
    <div className="row timer">
      <Clock3 />
      <b>
        {String(Math.floor(left / 60)).padStart(2, "0")}:
        {String(left % 60).padStart(2, "0")}
      </b>
      <button
        onClick={() => {
          if (!left) set(1500);
          run(end ? null : Date.now() + (left || 1500) * 1000);
        }}
      >
        {end ? "Pause" : left === 1500 ? "Start" : left ? "Resume" : "Restart"}
      </button>
      <button
        aria-label="Reset timer"
        onClick={() => {
          set(1500);
          run(null);
        }}
      >
        <RotateCcw />
      </button>
    </div>
  );
}
function Answer({ sample }) {
  const [copy, change] = useState("Copy");
  return (
    <>
      <div className="row">
        <b>GNU C++17</b>
        <div className="gap" />
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(sample.cpp);
              change("Copied");
            } catch {
              change("Select code manually");
            }
          }}
        >
          <Copy />
          {copy}
        </button>
      </div>
      <pre>
        <code>{sample.cpp}</code>
      </pre>
      <b>Sample output</b>
      <pre>{sample.expected}</pre>
    </>
  );
}
export function Practice({ l, i, visit, review, toggle, saved, next }) {
  const [draft, write] = saved("attempt:" + l.slug, "");
  const [checks, check] = useState([]);
  return (
    <div className="practice">
      <section className="challenge">
        <div className="row">
          <span className="eyebrow">
            Problem {String(i + 1).padStart(2, "0")} / 50
          </span>
          <div className="gap" />
          <Timer />
        </div>
        <h2>{l.title}</h2>
        <p lang="bn">{l.prompt}</p>
        <textarea
          aria-label="Interview answer"
          spellCheck={false}
          value={draft}
          onChange={(e) => write(e.target.value)}
          placeholder="Write your approach or C++ here…"
        />
        <div className="row below">
          <small>Local draft · Run code in your IDE</small>
          <div className="gap" />
          <button className={review ? "active" : ""} onClick={toggle}>
            <RotateCcw />
            {review ? "In review queue" : "Review later"}
          </button>
        </div>
      </section>
      <details>
        <summary>
          <Lightbulb />
          Hint
        </summary>
        <p>{l.hint}</p>
      </details>
      <details>
        <summary>
          <Check />
          Solution & correctness
        </summary>
        <p>{l.solution}</p>
        <div className="tip">
          <strong>Edge cases & follow-up</strong>
          <p>{l.edge}</p>
        </div>
      </details>
      <details>
        <summary>
          <Code2 />
          C++ solution
        </summary>
        <Answer sample={l.sample} />
      </details>
      <details>
        <summary>
          <NotebookPen />
          Self-assessment · {checks.length}/4
        </summary>
        {[
          "I can explain the constraints and baseline.",
          "I can justify each step or give a proof.",
          "I tested the boundary cases.",
          "I can defend the time and space bounds.",
        ].map((x, j) => (
          <label key={x}>
            <input
              type="checkbox"
              checked={checks.includes(j)}
              onChange={() =>
                check(
                  checks.includes(j)
                    ? checks.filter((k) => k !== j)
                    : [...checks, j],
                )
              }
            />
            {x}
          </label>
        ))}
      </details>
      <div className="reading">
        <span className="eyebrow">
          Related theory · CLRS {l.ref} · PDF {l.section.page}
        </span>
        <h3>{l.section.label}</h3>
        <p>{l.section.body}</p>
        <button onClick={() => visit(l.chapter)}>
          Read chapter {l.chapter.id}
          <ArrowRight />
        </button>
      </div>
      <button className="outline" onClick={next}>
        <Shuffle />
        Random problem
      </button>
    </div>
  );
}
export function Chapter({ l, visit, drills, saved }) {
  const [note, edit] = saved("note:" + l.slug, "");
  const related = drills.filter((x) => x.chapter === l);
  return (
    <div className="chapter">
      <p className="source">
        Introduction to Algorithms · 4th edition · Cormen, Leiserson, Rivest &
        Stein
      </p>
      <div className="links">
        {l.sections.map((s) => (
          <button
            key={s.num}
            onClick={() =>
              document
                .getElementById("sec" + s.num)
                .scrollIntoView({ block: "start" })
            }
          >
            {s.num} <ChevronRight />
          </button>
        ))}
      </div>
      {l.sections.map((s) => (
        <section key={s.num} id={"sec" + s.num}>
          <span className="eyebrow">
            § {s.num} · PDF {s.page}
          </span>
          <h2>{s.label}</h2>
          <p lang="bn">{s.body}</p>
        </section>
      ))}
      {related.length > 0 && (
        <>
          <h3>Practice related problems</h3>
          {related.map((x) => (
            <button className="linked" key={x.slug} onClick={() => visit(x)}>
              {x.title}
              <ArrowRight />
            </button>
          ))}
        </>
      )}
      <h3>My chapter notes</h3>
      <textarea
        aria-label="Chapter notes"
        value={note}
        onChange={(e) => edit(e.target.value)}
        placeholder="নিজের proof, counterexample বা প্রশ্ন লিখে রাখো…"
      />
      <small>Saved in this browser</small>
    </div>
  );
}
