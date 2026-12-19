import entries from "./sections.json";
import notes from "./guide.txt?raw";
import exercises from "./drills.txt?raw";
import samples from "./advanced.cpp.txt?raw";
import { advanced } from "./course";
const titles =
  "Algorithm design|Correctness & cost|Growth rates|Recurrences|Randomization|Heapsort|Quicksort analysis|Linear sorting|Order statistics|Linear structures|Hashing|Search trees|Red-black trees|Dynamic programming|Greedy proofs|Amortized analysis|Augmented trees|B-trees|Disjoint sets|Graph traversal & SCC|Minimum spanning trees|Single-source paths|All-pairs paths|Network flow|Bipartite matching|Parallel algorithms|Online algorithms|Matrix methods|Linear programming|Polynomials & FFT|Number theory|String algorithms|Machine learning|NP-completeness|Approximation|Summations|Sets & graphs|Probability|Matrices".split(
    "|",
  );
const parts = [
  [1, "Analysis"],
  [6, "Sorting & selection"],
  [10, "Data structures"],
  [14, "Design techniques"],
  [17, "Advanced structures"],
  [20, "Graph theory"],
  [26, "Selected topics"],
  [36, "Math appendix"],
];
const content = Object.fromEntries(
  notes
    .trim()
    .split("\n")
    .map((line) => [line.split("|")[0], line.slice(line.indexOf("|") + 1)]),
);
export const chapters = titles.map((title, i) => {
  const id = i < 35 ? String(i + 1) : "ABCD"[i - 35];
  const sections = entries
    .filter(([n]) => n.startsWith(id + "."))
    .map(([num, page, label]) => ({ num, page, label, body: content[num] }));
  return {
    id,
    slug: "clrs-" + id.toLowerCase(),
    name: id + " · " + title,
    group: parts.filter(([j]) => j <= i + 1).at(-1)[1],
    sections,
    index: sections.flatMap((s) => [s.num, s.label, s.body]).join(" "),
  };
});
export function enrich(list) {
  const code = advanced(samples);
  return exercises
    .trim()
    .split("\n")
    .map((line, i) => {
      const [ref, title, prompt, hint, solution, edge] = line.split("|");
      const chapter = chapters.find((x) => x.id === ref.split(".")[0]);
      const section = chapter.sections.find((x) => x.num === ref);
      return {
        ...list[i],
        ref,
        title,
        prompt,
        hint,
        solution,
        edge,
        chapter,
        section,
        sample: code[i],
        index: line,
      };
    });
}
