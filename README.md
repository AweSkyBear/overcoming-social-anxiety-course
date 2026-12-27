# Open Door: Overcoming Social Anxiety

A free, practical course on becoming more open to people and the world: understanding fear, looking after yourself,
starting conversations, asking for help, friendship, work, leadership, dating, rest, and a view of life with room for others.

**16 modules, 14 practice labs, a 30-day capstone.** Every lesson combines plain text, an animated narrated walkthrough,
a small real-life action and a quiz. Some add a curated video. It has the same structure as the *Backend Patterns* course.

> Education, not treatment. If you're in crisis, see `docs/reference/resources.md` or call your local emergency number.

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here | — |
| 01 | Understanding Social Anxiety | Map your own loop |
| 02 | Calming the Body | Your two-minute reset |
| 03 | Working With Your Mind | A week of predictions |
| 04 | Courage by Design | Your first two weeks |
| 05 | Self-Care, Energy & Rest | A recovery week |
| 06 | Appearance & Presence | A presence refresh |
| 07 | Starting Conversations | Ten small conversations |
| 08 | Asking for Help | Seven asks in seven days |
| 09 | Friendship & Belonging | One friendship, on purpose |
| 10 | Digital Life | A phone reset |
| 11 | Work | Four weeks of visibility |
| 12 | Leadership | Lead one thing |
| 13 | Dating & Intimacy | Dating, one step at a time |
| 14 | An Open Life | Write your compass |
| 15 | Capstone: 30 Days of Open Doors | — |

## Run it

Needs Node 24.

```bash
npm install
npm run docs:dev        # http://localhost:5174
```

| Script | What it does |
| --- | --- |
| `npm run docs:build` | Builds the static site to `docs/.vitepress/dist` |
| `npm run docs:preview` | Serves the built site |
| `npm run verify:lessons` | Checks structure, component data, links and quizzes. Add module ids to check some: `-- 05 06` |
| `npm run verify:videos` | Checks that every embedded YouTube video still exists |

## Privacy

Worksheets, the fear ladder, the prediction log and progress live in the browser's `localStorage`. Nothing is sent anywhere.
The toolbox page can back up, restore and erase it. Videos load from YouTube only when the learner presses play, but their
thumbnails load from YouTube's image server when a lesson with a video is opened.

## Publish it (optional)

Push to a GitHub repository on branch `main`, then set **Settings → Pages → Source: GitHub Actions**. The workflow in
`.github/workflows/deploy-docs.yml` does the rest. `netlify.toml` is included for Netlify.

## Change it

`docs/.vitepress/course.ts` is the single source of truth for modules and lessons. Read [SPEC.md](SPEC.md) and the authoring
guide in [docs/SPEC.md](docs/SPEC.md), which also holds the evidence sheet: every research claim in the course must be listed there.
