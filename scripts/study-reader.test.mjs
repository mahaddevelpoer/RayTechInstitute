import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { readFile } from "node:fs/promises";
const { outputFiles } = await build({
  stdin: {
    contents:
      "export {reader} from './src/data/chapterReader';export {INITIAL_CHAPTERS,INITIAL_MCQS} from './src/data/staticCatalog';export {buildMcqTopics} from './src/utils/mcq-topics'",
    resolveDir: process.cwd(),
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
});
const module = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(module, module.exports);
const { reader, INITIAL_CHAPTERS, INITIAL_MCQS, buildMcqTopics } =
  module.exports;
test("Every topic has reading material and a unique URL in the right book", () => {
  const paths = new Set();
  const questions = new Set(
    buildMcqTopics(INITIAL_MCQS, INITIAL_CHAPTERS).map((q) => q.href),
  );
  assert.ok(reader.length);
  for (const c of reader) {
    assert.ok(!paths.has(c.href));
    paths.add(c.href);
    assert.ok(c.links.length || c.topics.length);
    for (const t of c.topics) {
      const path = c.href + t.slug + "/";
      assert.ok(!paths.has(path), path);
      paths.add(path);
      assert.ok(t.body.trim().length, path);
      if (!t.source) {
        assert.ok(t.questions?.length, path);
        assert.ok(t.questions.every(q=>q.question.trim() && q.options[q.correctIndex]),path);
        assert.ok(t.quiz,path);
        assert.ok(!t.body.includes(t.questions[0].question),path);
      }
      if (t.quiz) assert.ok(questions.has(t.quiz), t.quiz);
      if (t.source) assert.ok(c.links.some((l) => l.href === t.source));
    }
  }
});
test("University route identities are distinct and the study levels are separate", async () => {
  const rows = JSON.parse(
    await readFile("src/app/university/iub.json", "utf8"),
  );
  const ids = new Set(rows.map((p) => [p.level, p.faculty, p.title].join("|")));
  assert.equal(ids.size, rows.length);
  for (
    const [level, title] of [
      ["masters", "MBA"],
      ["undergraduate", "BS Computer Science"],
      ["undergraduate", "ADP"],
      ["masters", "MA Education"],
    ]
  ) assert.ok(rows.some((p) => p.level === level && p.title === title));
});
