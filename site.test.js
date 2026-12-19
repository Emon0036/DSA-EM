import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { JSDOM } from "jsdom";
import { programs } from "./examples.js";
import { binary, values } from "./course.js";
const lessons = programs(readFileSync("lessons.txt", "utf8"));
test("binary search handles matches and misses", () => {
  for (let x = -1; x <= 75; x++)
    assert.equal(binary(x).at(-1).mid, values.indexOf(x));
});
test("production UI", async () => {
  const dom = new JSDOM('<div id="root"></div>', {
    url: "https://example.org/DSA-EM/",
  });
  const w = dom.window;
  for (let k of [
    "window",
    "document",
    "location",
    "localStorage",
    "MutationObserver",
    "HTMLElement",
    "Node",
  ])
    globalThis[k] = w[k];
  w.scrollTo = () => {};
  await import(
    "./dist/assets/" + readdirSync("dist/assets").find((x) => x.endsWith(".js"))
  );
  let $ = (x) => document.querySelector(x),
    tick = () => new Promise((r) => setTimeout(r, 9)),
    click = async (x) => {
      assert.ok($(x), x);
      $(x).click();
      await tick();
    };
  await tick();
  assert.equal($("h1").textContent, "Binary Search");
  assert.match($(".challenge").textContent, /First and last occurrence/);
  await click(".timer button");
  assert.match($(".timer").textContent, /Pause/);
  await click('[aria-label="Reset timer"]');
  const draft = $(".challenge textarea");
  Object.getOwnPropertyDescriptor(
    w.HTMLTextAreaElement.prototype,
    "value",
  ).set.call(draft, "two boundaries");
  draft.dispatchEvent(new w.Event("input", { bubbles: true }));
  await tick();
  await click(".below button");
  await click(".quick button:last-child");
  assert.match($(".dialog").textContent, /Binary Search/);
  await click('[title="Close"]');
  await click(".reading button");
  assert.equal(location.hash, "#clrs-2");
  assert.ok($(".chapter section"));
  location.hash = "binary-search";
  await tick();
  assert.equal($(".challenge textarea").value, "two boundaries");
  await click(".mode button:nth-child(2)");
  await click('[title="Next step"]');
  assert.match($(".message").textContent, /42.*6/);
  await click('[title="Reset"]');
  await click('[title="Save lesson"]');
  await click(".title .outline");
  assert.equal(JSON.parse(localStorage.done).length, 1);
  await click('[aria-label="Bookmarks"]');
  assert.match($(".dialog").textContent, /Binary Search/);
  await click('[title="Close"]');
  assert.equal(lessons.length, 50);
  for (const l of lessons) {
    location.hash = l.slug;
    await tick();
    assert.equal($("h1").textContent, l.name);
    assert.ok($(".message").textContent);
    await click("nav button:nth-child(2)");
    assert.equal($("code").textContent, l.cpp);
    await click("nav button:nth-child(3)");
    for (let x of document.querySelectorAll(".choice"))
      if (x.textContent === l.right) x.click();
    await tick();
    assert.ok($(".yes"), l.name);
  }
  await click(".mode button:first-child");
  for (const l of lessons) {
    location.hash = l.slug;
    await tick();
    assert.ok($(".challenge p").textContent.length > 10);
    assert.ok($(".practice code").textContent.includes("int main"));
    assert.ok($(".reading p").textContent.length > 10);
  }
  let total = 0;
  for (let id of [
    ...Array.from({ length: 35 }, (_, i) => i + 1),
    "a",
    "b",
    "c",
    "d",
  ]) {
    location.hash = "clrs-" + id;
    await tick();
    assert.ok($(".chapter section"));
    for (let p of document.querySelectorAll(".chapter section p")) {
      assert.ok(p.textContent.length > 35);
      total++;
    }
  }
  assert.equal(total, 149);
  dom.window.close();
});
