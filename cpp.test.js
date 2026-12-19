import { advanced } from "./course.js";
import test from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { programs } from "./examples.js";
test("all C++ sample outputs", () => {
  let a = programs(readFileSync("lessons.txt", "utf8"));
  const extra = advanced(readFileSync("advanced.cpp.txt", "utf8"));
  assert.equal(extra.length, 50);
  a.push(...extra);
  let src =
    "#include <bits/stdc++.h>\n" +
    a
      .map(
        ({ cpp }, i) =>
          "namespace lesson" +
          i +
          " {\n" +
          cpp
            .replace("#include <bits/stdc++.h>", "")
            .replace("int main()", "int run()") +
          "\n}\n",
      )
      .join("") +
    "int main(){" +
    a
      .map(
        (_, i) =>
          "lesson" + i + "::run(); std::cout<<std::noboolalpha<<std::endl;",
      )
      .join("") +
    "}";
  let dir = mkdtempSync(tmpdir() + "/dsa-");
  try {
    execFileSync("g++", ["-std=c++17", "-x", "c++", "-", "-o", dir + "/run"], {
      input: src,
    });
    let lines = execFileSync(dir + "/run", { encoding: "utf8", timeout: 3000 })
      .trim()
      .split("\n");
    a.forEach((l, i) => assert.equal(lines[i].trim(), l.expected, l.name));
  } finally {
    rmSync(dir, { recursive: true });
  }
});
