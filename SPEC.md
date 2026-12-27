# SPEC — Open Door: Overcoming Social Anxiety

> Master specification for the whole course. Every part has its own `SPEC.md` (see [Spec index](#spec-index)).
> When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Take an adult who holds back around people and make them **more open and more willing**: able to start conversations,
ask for help, make friends, date, be heard at work, lead, look after their body and appearance, and rest. The target is
not "never anxious". It is **"anxious sometimes, and doing it anyway"**, until fear stops making the decisions.

## 2. Audience & assumptions

| They already know | They may not know (yet) |
| --- | --- |
| That they avoid things, and what it costs | That avoidance and "safety behaviours" are what keep the fear alive |
| Advice like "just be confident" | A graded, repeatable method that does not need confidence first |
| How a conversation should look | Exact words to open, continue, ask, decline and leave |
| That rest and self-care matter | How to rest without guilt, and what is worth doing for looks |

Adults (18+) in modern Western settings: flexible gender roles, remote work, dating apps, explicit consent norms, diverse
workplaces, long hours on phones. Examples include all genders, orientations, body types, budgets and neurotypes.

## 3. Learning format (per lesson)

1. **Why it matters** — a scene the learner recognises.
2. **Concept** — clear prose, tables, exact scripts.
3. **▶ Animated walkthrough** — a narrated scene in `<SequencePlayer>`, the course's built-in "video".
4. **🎬 Watch** — optional verified third-party video.
5. **🌍 In real life** — a small thing to do within a day.
6. **Common pitfalls**, **Quiz**, **Key takeaways**.

Each module ends with a **practice lab**: real-world steps plus private worksheets.

## 4. Curriculum (progression)

**understand → body → mind → courage → self-care → presence → conversation → asking → friendship → digital → work →
leadership → dating → open life → capstone.** Inner skills come first because every later module reuses them.

| # | Module | Lab | Depends on |
| --- | --- | --- | --- |
| 00 | Start Here | — | — |
| 01 | Understanding Social Anxiety | Map your own loop | 00 |
| 02 | Calming the Body | Your two-minute reset | 01 |
| 03 | Working With Your Mind | A week of predictions | 01 |
| 04 | Courage by Design | Your first two weeks | 02, 03 |
| 05 | Self-Care, Energy & Rest | A recovery week | 01 |
| 06 | Appearance & Presence | A presence refresh | 03, 05 |
| 07 | Starting Conversations | Ten small conversations | 04 |
| 08 | Asking for Help | Seven asks in seven days | 04, 07 |
| 09 | Friendship & Belonging | One friendship, on purpose | 07, 08 |
| 10 | Digital Life | A phone reset | 05, 07 |
| 11 | Work | Four weeks of visibility | 07, 08 |
| 12 | Leadership | Lead one thing | 09, 11 |
| 13 | Dating & Intimacy | Dating, one step at a time | 06, 07, 09 |
| 14 | An Open Life | Write your compass | all above |
| 15 | Capstone: 30 Days of Open Doors | — | all |

Estimated effort: about 15 hours of reading, plus real-world practice spread over three to four months.

## 5. Safety principles

* Education, not treatment. No diagnosis, no medication advice beyond "talk to a doctor".
* Exposure is chosen, gradual and safe. Never push through genuine danger, abuse, harassment or discrimination.
* Crisis and professional routes are one click away from every page (sidebar → *Need help now?*).
* No manipulation: no pick-up tactics, no scripts for pressuring people. Every ask is easy to decline.
* Appearance advice is about care and choice. No weight-loss advice, no ideal body, no attractiveness ranking.

## 6. Tech choices

| Concern | Choice | Reason |
| --- | --- | --- |
| Site | VitePress 1.6 | Same platform as the *Backend Patterns* course; static, fast, free to host |
| Practice tools | Vue components + `localStorage` | Private by default: no account, no server, no analytics |
| Backup | JSON download / restore on `/toolbox` | Browser data can be lost |

## 7. Repository layout

```
SPEC.md                    ← this file
README.md                  ← quick start
docs/
  SPEC.md                  ← platform spec, authoring guide, evidence sheet
  .vitepress/              ← config, course manifest, theme & components
  index.md, progress.md, toolbox.md
  start/                   ← module 00
  modules/NN-slug/         ← SPEC.md, index.md, lessons, lab.md
  reference/               ← decision guides, scripts, glossary, resources
scripts/                   ← verify-lessons, verify-videos
```

## 8. Definition of done

- [ ] Every lesson in `docs/.vitepress/course.ts` exists and follows the template.
- [ ] `npm run verify:lessons` and `npm run verify:videos` pass.
- [ ] `npm run docs:build` succeeds with no dead links.
- [ ] Every research claim appears in the evidence sheet in [docs/SPEC.md](docs/SPEC.md).

## Spec index

| Part | Spec |
| --- | --- |
| Site / authoring / evidence | [docs/SPEC.md](docs/SPEC.md) |
| 00 Start Here | [docs/start/SPEC.md](docs/start/SPEC.md) |
| 01–15 Modules | `docs/modules/NN-slug/SPEC.md` |
| Reference | [docs/reference/SPEC.md](docs/reference/SPEC.md) |
