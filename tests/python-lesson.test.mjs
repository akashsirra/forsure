import assert from "node:assert/strict";
import { test } from "node:test";
import { loadPyodide } from "pyodide";
import { runLessonSource } from "../src/lib/python-lesson.ts";

// The pinned npm package supplies the interpreter and the standard library
// locally. These synthetic snippets need no CDN, wheels or credentials.
const py = await loadPyodide();

test("runs multiline Python and preserves quotes, backslashes and Unicode", async () => {
  const code = [
    'items = ["tea", "rice"]',
    'for item in items:',
    '    print(item)',
    'print("café ☕")',
    String.raw`print("C:\\notes\\")`,
  ].join("\n");
  assert.equal(await runLessonSource(py, code), "tea\nrice\ncafé ☕\nC:\\notes\\\n");
});

test("captures stderr and handles a successful run without output", async () => {
  assert.equal(await runLessonSource(py, 'import sys\nprint("note", file=sys.stderr)'), "note\n");
  assert.equal(await runLessonSource(py, "answer = 42"), "Program finished successfully.");
});

test("surfaces Python errors without breaking the next run", async () => {
  await assert.rejects(runLessonSource(py, 'raise ValueError("synthetic")'), /ValueError: synthetic/);
  assert.equal(await runLessonSource(py, 'print(7 * 6)'), "42\n");
});
