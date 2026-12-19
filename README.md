# DSA Notes

50 interactive Bangla-English lessons in React. Each includes a step-through example, complexity, a runnable GNU C++17 program, expected output, and a self-check. Search with Ctrl+K. Bookmarks, notes, theme and progress stay in the current browser.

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

## Publishing

GitHub Pages can serve the compiled gh-pages branch at / (root). To refresh that branch after a build, publish the contents of dist including .nojekyll. Select gh-pages and / (root) in Settings → Pages if publishing is disabled.

