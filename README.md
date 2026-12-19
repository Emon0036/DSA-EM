# DSA Notes

50 interview drills, 50 guided Bangla-English lessons, and 149 concise section notes for all 35 chapters and four appendices of Introduction to Algorithms (4th edition, Cormen, Leiserson, Rivest and Stein). PDF page numbers refer to the supplied digital edition. The book itself is not distributed.

Start a 25-minute interview, draft a solution, then reveal hints, reasoning and a C++17 reference answer. Compile in your own IDE. Review later saves a problem for another attempt.

Choose Walkthrough for the guided lessons. Each includes a step-through example, complexity, a runnable GNU C++17 program, expected output, and a self-check. Search with Ctrl+K. Bookmarks, notes, theme and progress stay in the current browser.

[Open the course](https://emon0036.github.io/DSA-EM/) · [Start with foundations](https://emon0036.github.io/DSA-EM/#what-is-dsa)

## Development

Use Node 24 and g++ with C++17 support.

```sh
npm ci
npm run dev
npm run build
npm test
```

Tests use the compiled bundle from dist, exercise all lessons in jsdom and check the sample programs with g++. Edit lessons.txt and the corresponding examples.js entry together. The pipe-separated fields are title, time, space, introduction, explanation, frames, warning, question, answer, distractor and code. Use @ for a code newline.

Keep drills.txt and advanced.cpp.txt in the same order as lessons.txt. Each drill links to a related topic, not necessarily the source of the exercise. The section titles and PDF locations in sections.json index original explanations in guide.txt by section number.

## Publishing

GitHub Pages can serve the compiled gh-pages branch at / (root). To refresh that branch after a build, publish the contents of dist including .nojekyll. Select gh-pages and / (root) in Settings → Pages if publishing is disabled.

