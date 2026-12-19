import { programs } from "./examples";
import React, { useState as state, useEffect as effect } from "react";
import { createRoot } from "react-dom/client";
import {
  Layers,
  Search,
  Bookmark,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  PanelLeft,
  Moon,
  Sun,
  Clock3,
  Database,
  MonitorPlay,
  Play,
  Pause,
  RotateCcw,
  StepBack,
  StepForward,
  ArrowUp,
  BookOpen,
  Code2,
  Brain,
  Lightbulb,
  Check,
  CircleCheck,
  Copy,
  X,
  GraduationCap,
  Blocks,
  ScanSearch,
  ArrowDownUp,
  Shapes,
  Network,
  Waypoints,
  Target,
  Table2,
  Braces,
  NotebookPen,
  Maximize2,
  Minimize2,
  GitBranch,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import raw from "./lessons.txt?raw";
import { parse, values, binary } from "./course";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import "./style.css";
import { chapters, enrich } from "./prep";
import { Chapter, Practice, Mode } from "./Practice";
const drills = enrich(programs(raw)),
  lessons = [...drills, ...chapters],
  groups = [...new Set(lessons.map((x) => x.group))];
const symbols = [
  GraduationCap,
  Blocks,
  ScanSearch,
  ArrowDownUp,
  Shapes,
  Network,
  Waypoints,
  Target,
  Table2,
  Braces,
];
function saved(key, initial) {
  const [v, set] = state(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  effect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  return [v, set];
}
function Icon({ icon: I, label, click, active, disabled }) {
  return (
    <button
      disabled={disabled}
      className={"icon " + (active ? "active" : "")}
      title={label}
      aria-label={label}
      onClick={click}
    >
      <I fill={active ? "currentColor" : "none"} />
    </button>
  );
}
function Visual({ lesson }) {
  let [target, pick] = state(42),
    [step, set] = state(0),
    [playing, play] = state(false),
    [speed, rate] = state(1),
    [big, zoom] = state(false);
  let frames = lesson.frames || binary(target),
    last = frames.length - 1;
  let { cells, msg, mid, low, high } = frames[step];
  function go(i) {
    play(false);
    set(i);
  }
  effect(() => {
    if (playing) {
      if (step === last) {
        play(false);
        return;
      }
      let id = setTimeout(() => set(step + 1), 2200 / speed);
      return () => clearTimeout(id);
    }
  }, [playing, step, speed, last]);
  effect(() => {
    function esc(e) {
      if (e.key === "Escape") zoom(false);
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <section className={"viz " + (big ? "big" : "")}>
      <div className="vhead row">
        <MonitorPlay />
        <strong>
          {lesson.frames ? "Worked example" : "Interactive visualizer"}
        </strong>
        <div className="gap" />
        {!lesson.frames && (
          <label className="target row">
            Target
            <select
              aria-label="Search target"
              value={target}
              onChange={(e) => {
                pick(+e.target.value);
                go(0);
              }}
            >
              {[...values, 50].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        <Icon
          icon={big ? Minimize2 : Maximize2}
          label={big ? "Minimize" : "Expand"}
          click={() => zoom(!big)}
        />
      </div>
      <div className="stage">
        <div
          className={"cells " + (lesson.frames ? "example" : "")}
          style={{ "--n": cells.length }}
        >
          {cells.map((x, i) => {
            let labels = lesson.frames
              ? []
              : ["low", "mid", "high"].filter(
                  (_, j) => [low, mid, high][j] === i && low <= high,
                );
            let color = mid === i ? "mid" : labels[0] || "";
            return (
              <div
                key={i}
                className={
                  "cell " + color + (low > i || high < i ? " faded" : "")
                }
              >
                {!lesson.frames && <small>{i}</small>}
                <b>{x}</b>
                {labels.length > 0 && (
                  <span>
                    <ArrowUp />
                    {labels.length === 3 ? "all" : labels.join("/")}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div className="message" aria-live="polite" lang="bn">
          {msg}
        </div>
      </div>
      <div className="controls row">
        <Icon icon={RotateCcw} label="Reset" click={() => go(0)} />
        <Icon
          icon={StepBack}
          label="Previous step"
          disabled={!step}
          click={() => go(step - 1)}
        />
        <button
          className="play"
          onClick={() => {
            if (step === last) set(0);
            play(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause" : "Play"}
        </button>
        <Icon
          icon={StepForward}
          label="Next step"
          disabled={step === last}
          click={() => go(step + 1)}
        />
        <input
          aria-label="Step"
          type="range"
          min="0"
          max={last}
          value={step}
          onChange={(e) => go(+e.target.value)}
        />
        <small>
          Step {step + 1} of {last + 1}
        </small>
        <select
          aria-label="Playback speed"
          value={speed}
          onChange={(e) => rate(+e.target.value)}
        >
          {[0.5, 1, 1.5, 2].map((x) => (
            <option key={x} value={x}>
              {x}×
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
function Notes({ l, i }) {
  let [tab, change] = state(0),
    [answer, choose] = state(""),
    [copied, copy] = state(false),
    [note, edit] = saved("note:" + l.slug, "");
  let choices = [l.right, l.wrong];
  if (i % 3 === 1 || i % 5 === 0) choices.reverse();
  return (
    <>
      <nav>
        {[BookOpen, Code2, Brain, NotebookPen].map((I, j) => (
          <button key={j} aria-pressed={tab === j} onClick={() => change(j)}>
            <I />
            {["Explanation", "C++ Code", "Quiz", "My notes"][j]}
          </button>
        ))}
      </nav>
      <article>
        {tab === 0 ? (
          <>
            <h2>
              <Lightbulb /> মূল ধারণা <span>·</span> Core concept
            </h2>
            <p lang="bn">{l.idea}</p>
            {!l.frames && (
              <>
                <h3>How it works</h3>
                <ol lang="bn">
                  <li>
                    low = 0 এবং high = n − 1 দিয়ে শুরু করো। দুই প্রান্তই search
                    range-এর অংশ।
                  </li>
                  <li>
                    mid = low + ⌊(high − low) / 2⌋। এই ঘরের মান target হলে index
                    ফেরাও।
                  </li>
                  <li>
                    মান ছোট হলে mid পর্যন্ত সব বাদ। বড় হলে mid থেকে ডানের সব বাদ।
                    কারণ array ছোট থেকে বড় সাজানো।
                  </li>
                  <li>low &gt; high হলে আর কোনো ঘর নেই। তাই উত্তর −1।</li>
                </ol>
                <p>
                  9টি ঘরে 42 খুঁজতে 24 → 42 দেখলেই হয়। 50 select করে দেখো, কোনো
                  মিল না থাকলেও কীভাবে search শেষ হয়। প্রতি ধাপে অর্ধেক বাদ যায়
                  বলে সর্বোচ্চ ⌊log₂ n⌋ + 1 বার মাঝের ঘর দেখতে হয় (n ≥ 1)।
                </p>
              </>
            )}
            <div className="tip">
              <strong>মনে রাখো</strong>
              <p>{l.warning}</p>
            </div>
          </>
        ) : tab === 1 ? (
          <>
            <div className="row">
              <h3>C++17 · Full example</h3>
              <div className="gap" />
              <button
                className="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(l.cpp);
                    copy("Copied");
                  } catch {
                    copy("Select code manually");
                  }
                }}
              >
                <Copy />
                {copied || "Copy"}
              </button>
            </div>
            <pre>
              <code>{l.cpp}</code>
            </pre>
            <h3>Expected output</h3>
            <pre>{l.expected}</pre>
            <p>
              GNU C++17 দিয়ে run করো। main() এর input বদলে আগে নিজে উত্তর অনুমান
              করো, তারপর output মিলিয়ে দেখো।
            </p>
            <p>{l.warning}</p>
          </>
        ) : tab === 2 ? (
          <>
            <h3>{l.question}</h3>
            {choices.map((x) => (
              <button
                key={x}
                onClick={() => choose(x)}
                className={
                  "choice " +
                  (answer === x ? (x === l.right ? "yes" : "no") : "")
                }
              >
                {x}
              </button>
            ))}
            <p role="status">
              {answer &&
                (answer === l.right ? "সঠিক উত্তর!" : "আবার চেষ্টা করো।")}
            </p>
            {answer && <p>{l.idea}</p>}
          </>
        ) : (
          <>
            <h3>My notes · {l.name}</h3>
            <textarea
              value={note}
              aria-label="My notes"
              onChange={(e) => edit(e.target.value)}
              placeholder="নিজের ভাষায় লিখে রাখো…"
            />
            <small>Stored in this browser only</small>
          </>
        )}
      </article>
    </>
  );
}
const current = () =>
  lessons.find((x) => x.slug === location.hash.slice(1)) ||
  drills.find((x) => !x.frames);
const toggle = (list, x) =>
  list.includes(x) ? list.filter((y) => y !== x) : [...list, x];
function App() {
  let [l, select] = state(current),
    [open, expand] = state([l.group]),
    [menu, show] = state(false),
    [mode, setMode] = saved("practice-mode", 0),
    [review, setReview] = saved("retry", []),
    [dark, theme] = saved("dark", false),
    [done, complete] = saved("done", []),
    [marks, mark] = saved("marks", []),
    [dialog, popup] = state(""),
    [query, search] = state("");
  let i = lessons.indexOf(l),
    book = marks.includes(l.slug),
    finished = done.includes(l.slug),
    level = groups.indexOf(l.group);
  const pct = Math.round((done.length * 100) / lessons.length);
  function modal(x) {
    popup(x);
    search("");
  }
  function load(x) {
    select(x);
    if (l.id && !x.id) setMode(0);
    expand((o) => (o.includes(x.group) ? o : [x.group]));
    show(false);
    modal("");
    window.scrollTo(0, 0);
  }
  function visit(x) {
    if (x === l) load(x);
    else location.hash = x.slug;
  }
  effect(() => {
    function hash() {
      load(current());
    }
    function key(e) {
      if (e.key === "Escape") {
        popup("");
        show(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        modal("Search topics");
      }
    }
    window.addEventListener("hashchange", hash);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", hash);
      window.removeEventListener("keydown", key);
    };
  }, [l]);
  effect(() => {
    document.title = l.name + " · DSA Notes";
    document.documentElement.classList.toggle("dark", dark);
  }, [dark, l]);
  let results = lessons.filter(
    (x) =>
      (dialog !== "Bookmarks" || marks.includes(x.slug)) &&
      (dialog !== "Review queue" || review.includes(x.slug)) &&
      (dialog !== "Book index" || x.id) &&
      [x.name, x.group, x.intro, x.idea, x.index]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <div className={menu ? "shell flip" : "shell"}>
      <div className="shade" onClick={() => show(false)} />
      <aside>
        <div className="brand row">
          <div className="logo">
            <Layers />
          </div>
          DSA <em>Notes</em>
          <div className="gap" />
          <button
            aria-label="Close menu"
            className="close"
            onClick={() => show(false)}
          >
            <X />
          </button>
        </div>
        <button className="search" onClick={() => modal("Search topics")}>
          <Search />
          Search topics
          <div className="gap" />
          <kbd>Ctrl K</kbd>
        </button>
        <div className="quick">
          <button onClick={() => modal("Book index")}>
            <BookOpen />
            Book index
          </button>
          <button onClick={() => modal("Review queue")}>
            <RotateCcw />
            Review ({review.length})
          </button>
        </div>
        <div className="tree">
          {groups.map((g, k) => {
            let I = symbols[k] || BookOpen,
              vis = open.includes(g);
            return (
              <div key={g}>
                {k === 0 || k === 10 ? (
                  <div className="cap">
                    {k === 0
                      ? "50 interview problems"
                      : "CLRS · 35 chapters + A–D"}
                  </div>
                ) : null}
                <button
                  className={"group " + (g === l.group ? "selected" : "")}
                  aria-expanded={vis}
                  onClick={() => expand(toggle(open, g))}
                >
                  <I />
                  {g}
                  <div className="gap" />
                  {vis ? <ChevronDown /> : <ChevronRight />}
                </button>
                {vis && (
                  <div className="children">
                    {lessons
                      .filter((x) => x.group === g)
                      .map((x) => (
                        <button
                          key={x.name}
                          onClick={() => visit(x)}
                          className={x === l ? "active" : ""}
                        >
                          {done.includes(x.slug) ? <CircleCheck /> : <i />}
                          {x.name}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="progress">
          <div className="row">
            <b>Your progress</b>
            <div className="gap" />
            <strong>{pct}%</strong>
          </div>
          <div className="track">
            <div style={{ width: pct + "%" }} />
          </div>
          <small>
            {done.length} of {lessons.length} topics completed
          </small>
        </div>
      </aside>
      <main>
        <header className="row">
          <Icon
            icon={PanelLeft}
            label="Toggle menu"
            click={() => show(!menu)}
          />
          <span className="crumb">
            Course <ChevronRight />
          </span>
          {l.group}
          <ChevronRight />
          <b>{l.name}</b>
          <div className="gap" />
          <button aria-label="Bookmarks" onClick={() => modal("Bookmarks")}>
            <Bookmark />
            <span className="crumb">Bookmarks</span>
          </button>
          <div className="divider" />
          <Icon
            icon={dark ? Sun : Moon}
            label="Toggle theme"
            click={() => theme(!dark)}
          />
        </header>
        <div className="page" key={l.slug}>
          <div className="title row">
            <h1>{l.name}</h1>
            <div className="gap" />
            <Icon
              icon={Bookmark}
              label={book ? "Remove bookmark" : "Save lesson"}
              active={book}
              click={() => mark(toggle(marks, l.slug))}
            />
            <button
              className={"outline " + (finished ? "active" : "")}
              onClick={() => complete(toggle(done, l.slug))}
            >
              <CircleCheck />
              {finished ? "Completed" : "Mark complete"}
            </button>
          </div>
          {l.id ? (
            <Chapter l={l} saved={saved} drills={drills} visit={visit} />
          ) : (
            <>
              <Mode mode={mode} set={setMode} />
              {mode === 0 ? (
                <Practice
                  l={l}
                  i={i}
                  visit={visit}
                  saved={saved}
                  review={review.includes(l.slug)}
                  toggle={() => setReview(toggle(review, l.slug))}
                  next={() =>
                    visit(
                      drills[
                        (i +
                          1 +
                          Math.floor(Math.random() * (drills.length - 1))) %
                          drills.length
                      ],
                    )
                  }
                />
              ) : (
                <>
                  <div className="meta row">
                    <span
                      className={
                        "level level" + (level < 3 ? 0 : level < 7 ? 1 : 2)
                      }
                    >
                      {level < 3
                        ? "Beginner"
                        : level < 7
                          ? "Intermediate"
                          : "Advanced"}
                    </span>
                    <Clock3 />
                    Time <b>O({l.time})</b>
                    <Database />
                    Space <b>O({l.space})</b>
                  </div>
                  <p className="intro" lang="bn">
                    {l.intro}
                  </p>
                  <Visual lesson={l} />
                  <Notes l={l} i={i} />
                </>
              )}
            </>
          )}
          <footer className="row">
            {i > 0 && (
              <button onClick={() => visit(lessons[i - 1])}>
                <ArrowLeft />
                {lessons[i - 1].name}
              </button>
            )}
            <div className="gap" />
            {i < lessons.length - 1 && (
              <button onClick={() => visit(lessons[i + 1])}>
                {lessons[i + 1].name}
                <ArrowRight />
              </button>
            )}
          </footer>
        </div>
      </main>
      {dialog && (
        <div className="overlay" onClick={() => popup("")}>
          <div
            className="dialog"
            role="dialog"
            aria-label={dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row">
              <h3>{dialog}</h3>
              <div className="gap" />
              <Icon icon={X} label="Close" click={() => popup("")} />
            </div>
            <input
              autoFocus
              placeholder="Search in English or বাংলা"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results.length) {
                  if (dialog === "Review queue") setMode(0);
                  visit(results[0]);
                }
              }}
            />
            {!results.length && (
              <p>
                {dialog === "Bookmarks" && !marks.length
                  ? "Use the bookmark beside a lesson title to save it here."
                  : dialog === "Review queue" && !review.length
                    ? "Select Review later on an interview problem to add it here."
                    : "No matching lessons"}
              </p>
            )}
            {results.map((x) => (
              <button
                key={x.slug}
                onClick={() => {
                  if (dialog === "Review queue") setMode(0);
                  visit(x);
                }}
              >
                <span>
                  {x.name}
                  {x.title && (
                    <small style={{ display: "block", marginTop: 4 }}>
                      {x.title}
                    </small>
                  )}
                </span>
                <div className="gap" />
                <small>{x.group}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
