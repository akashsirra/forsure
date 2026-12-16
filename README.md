# Forsure 🧑‍🏫

> **Learn it. Understand it. Know it.**

Forsure is an AI programming teacher designed to teach software development from absolute zero.

It does not treat learning like watching a course or copying answers. Forsure explains concepts with familiar real-world objects, stories, visualizations, examples, guided practice, and Socratic questions—then checks whether the learner actually understands.

## Vision

Build a personal teacher that can take someone from:

**"I don't know how to code."**

to:

**"I can build software myself."**

The first focus is **Python**, starting with complete beginners.

## Teaching philosophy

1. Start with something the learner already understands.
2. Turn abstract concepts into concrete objects, stories, and visual examples.
3. Connect the real-world idea to actual code.
4. Let the learner experiment.
5. Ask the learner to predict what will happen.
6. Check reasoning, not just whether the answer is correct.
7. Detect misconceptions.
8. Re-explain using a different approach when needed.
9. Re-test understanding later.
10. Increase difficulty only when the learner is ready.

### Example

Instead of:

> "A variable is a named reference to a value stored in memory."

Forsure might teach:

> "Imagine a box with a label on it. We can put something inside the box and use its label to find it again."

Then connect the idea to:

```python
apples = 3
```

The learner sees the concept, interacts with it, writes the code, and explains what the code does.

## MVP

### Phase 1 — Python Teacher

- Beginner onboarding
- AI teaching conversation
- Real-world analogies
- Interactive visual explanations
- Socratic questions
- Guided exercises
- Understanding checks
- Misconception detection
- Adaptive re-explanations
- Python code editor
- Safe code execution
- Error-aware tutoring
- Student learning memory
- Concept mastery tracking

### Phase 2 — Software Engineering

- JavaScript
- SQL
- Git/GitHub
- HTML/CSS
- React
- Node.js
- Data structures & algorithms
- Backend development
- APIs
- Databases
- Testing
- System design

## Product loop

```text
Explain → Show → Try → Observe → Detect → Re-teach → Practice → Master → Remember → Adapt
```

## Core principle

**Forsure should never confuse "the learner got the answer" with "the learner understands."**

## Status

🚧 Early development — architecture and MVP are being built.

## Develop locally

Use Node.js 22.18 or later. Run `npm ci`, then `npm run dev` and open <http://localhost:3000>. Use `npm run typecheck` and `npm run build` to verify changes.

Run `npm run test:python` after installation to check the playground wrapper against the same Pyodide version and its locally installed WebAssembly interpreter. The tests use only synthetic Python snippets and need no CDN once dependencies are installed. The test runtime is a development dependency and is not included in the deployed site.

The prototype needs no AI API key or hosting account. The browser loads Pyodide from its pinned CDN URL, so evaluating Python requires network access on the first load. The current lesson is a guided prototype, not a release of the full roadmap.

## License

License will be added when the project reaches its first public release.
