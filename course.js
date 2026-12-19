export function parse(raw) {
  let group,
    lessons = [];
  for (let line of raw.trim().split(/\r?\n/)) {
    if (line.startsWith("#")) {
      group = line.slice(1);
      continue;
    }
    const [
      name,
      time,
      space,
      intro,
      idea,
      steps,
      warning,
      question,
      right,
      wrong,
      cpp,
    ] = line.split("|");
    let slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "");
    let frames =
      steps === "dynamic"
        ? null
        : steps.split(";").map((step, i) => {
            let [data, msg] = step.split(":");
            let cells = data.split(" ");
            return {
              cells,
              msg,
              mid: ["Linear Search", "What is DSA?"].includes(name) ? i : -1,
            };
          });
    lessons.push({
      name,
      group,
      slug,
      time,
      space,
      intro,
      idea,
      frames,
      warning,
      question,
      right,
      wrong,
      cpp: cpp.replaceAll("@", "\n"),
    });
  }
  return lessons;
}
export const values = [3, 7, 12, 18, 24, 31, 42, 56, 68];
export function binary(target) {
  let low = 0,
    high = values.length - 1,
    frames = [];
  while (low <= high) {
    let mid = Math.floor((low + high) / 2),
      x = values[mid];
    let msg =
      x === target
        ? "মিলে গেছে! " + target + " পাওয়া গেল index " + mid + "-এ।"
        : x < target
          ? x + " < " + target + "  —  ডান অর্ধেকে খুঁজবো। পরের low = " + (mid + 1)
          : x +
            " > " +
            target +
            "  —  বাম অর্ধেকে খুঁজবো। পরের high = " +
            (mid - 1);
    frames.push({
      low,
      mid,
      high,
      msg: "mid = " + mid + "   •   " + msg,
      cells: values,
    });
    if (x === target) return frames;
    if (x < target) low = mid + 1;
    else high = mid - 1;
  }
  return [
    ...frames,
    {
      mid: -1,
      low,
      high,
      msg: "low > high, তাই " + target + " array-তে নেই। Return −1।",
      cells: values,
    },
  ];
}
export function advanced(raw) {
  return Array.from(raw.matchAll(/([^#]+)\n#([^\n]+)/g), (m) => ({
    cpp:
      "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n" +
      m[1].trim().replace(/^/gm, "  ") +
      "\n  return 0;\n}",
    expected: m[2].trim(),
  }));
}
