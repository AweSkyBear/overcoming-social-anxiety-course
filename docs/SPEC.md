# SPEC — Course site, platform & authoring guide

Parent spec: [../SPEC.md](../SPEC.md).

## 1. Platform

`docs/.vitepress/course.ts` is the **single source of truth** for modules and lessons. Sidebar, lesson header, "mark
complete", "up next" and the dashboard are generated from it. `DOCS_BASE` sets the base path; `COURSE_REPO` (optional)
adds a GitHub icon. All learner data lives in `localStorage` under the `osa-` prefix.

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Animated, narrated scene |
| `<VideoEmbed id title author />` | Click-to-load YouTube |
| `<Quiz :questions />` | Multiple choice with explanations; options are shuffled on screen |
| `<LabCard goal time where cost />` | Summary card at the top of a lab |
| `<Worksheet id title :fields />` | Private form. Field types: `text`, `area` (default), `scale` (0–10), `check` |
| `<FearLadder />`, `<PredictionLog />`, `<BreathPacer />` | Shared tools: the same data on every page |
| `<MissionPicker area />` | Random small mission. Areas: `everyday`, `help`, `friends`, `work`, `dating`, `self` |
| `<DataBackup />` | Download, restore, erase (toolbox page) |
| `<CourseProgress />` | Dashboard |

`LessonMeta` and `LessonFooter` are injected automatically. Don't add them in markdown.

## 2. Lesson template

Exemplar: `docs/modules/01-understanding/02-anxiety-loop.md`. Sections in this order:

````md
# Title (same as in course.ts)

> After this lesson you can ... (one sentence)

## Why it matters
## <2–5 concept sections, plain descriptive headings>
## ▶ Walkthrough
<SequencePlayer ... />
## 🎬 Watch            (optional)
## Common pitfalls     (3–4 `::: warning Short title` blocks)
## Quiz
## Key takeaways       (4–6 bullets)
````

Include exactly one `::: tip 🌍 In real life` callout per lesson: a small, concrete action for today or tomorrow.

### SequencePlayer data

```ts
actors: { id; label; icon? }[]  // 2–4 actors, label ≤ 14 chars
steps: { from?; to?; label?; say; kind?; over? }[]  // 7–12 steps
// kind: 'req' teal solid (default) · 'res' green dashed · 'event' purple · 'error' red · 'note' · 'self'
// from === to = something inside one person. No from/to = note; `over` lists the actors it spans.
// label ≤ 36 chars. say = 1–3 sentences of plain text, read aloud.
```

**Attribute quoting (breaks the build if wrong):** the attribute is wrapped in double quotes and the strings in single
quotes. Inside `:actors`, `:steps`, `:questions` and `:fields`, **never use a double quote**, and escape every apostrophe
as `\'` or avoid it. No blank lines inside a component tag. No `{{ }}` in prose. No raw `<` in prose.

### Quiz

`{ q, options, answer, explain }`: 4 questions, 3–4 options, `answer` = 0-based index. Options are shuffled on screen, so
never write "all of the above" or refer to an option by position. Make wrong options tempting and similar in length to
the right one. Questions describe situations, not definitions, where possible.

### Labs

`# Lab: ...` → one-line goal quote → `<LabCard>` → numbered `## 1. ...` steps → worksheets/tools → `## If it goes badly`
→ `## Stretch goals` → `## What you practised`. Worksheet ids are globally unique: `NN-name`. A lab must work for someone
with little money, and for someone very anxious (always give an easier version).

## 3. Writing style

* Second person, warm, direct, concrete. Short sentences, plain words, British-neutral spelling ("practise" verb,
  "behaviour"). No hype, no lecturing, no jargon without an explanation.
* Prefer exact words people can say over abstract advice. Scripts sound like real speech, not like a manual.
* 900–1,700 words of prose per lesson, excluding component data. Aim for the lower half.
* Never promise results. Never shame. Never say "just". Do not mock shy, awkward or lonely people.
* Emojis only in the section conventions above and in actor icons.
* Avoid dash-heavy prose, "it is not X, it is Y" constructions as a habit, and rhetorical questions in series.
* Inclusive by default: partner, date, friend; varied names; no assumption of gender roles, sexuality, faith, budget,
  able body or neurotype. Say when norms differ by country or culture. They/them for unnamed people.
* Internal links: `/modules/NN-slug/NN-lesson` without `.md`. Link only to pages in `course.ts`.

## 4. Evidence sheet

Use **only** these research claims, with this wording strength. Never invent a study, number or quote. Anything else is
presented as practical advice or common experience, not as research.

| Topic | What may be said |
| --- | --- |
| How common | NIMH: about 12% of US adults have social anxiety disorder at some point in life, about 7% in a given year (survey data from 2001–2003; other surveys are lower). It usually begins in childhood or the teens. |
| Treatment | NICE (UK, CG159) recommends individual CBT designed for social anxiety (Clark & Wells or Heimberg models) as the first choice for adults; supported CBT self-help and medication are other options. |
| The loop | Clark & Wells (1995): self-focused attention, safety behaviours, and replaying events afterwards maintain social anxiety. |
| Exposure | Craske and colleagues (inhibitory learning): exposure works by building new learning that competes with the fear; surprise (prediction vs outcome), variety and repetition help. Fear need not drop during the exercise. |
| Spotlight effect | Gilovich, Medvec & Savitsky (2000): people overestimate how much others notice them. In the T-shirt study, wearers guessed about half the room noticed; about a quarter did. |
| Illusion of transparency | Gilovich, Savitsky & Medvec (1998); Savitsky & Gilovich (2003): speakers think their nerves show more than they do, and learning this helped them. |
| Judging blunders | Savitsky, Epley & Gilovich (2001): people expect to be judged more harshly for blunders than they are. |
| Liking gap | Boothby, Cooney, Sandstrom & Clark (2018): after conversations people underestimate how much the other person liked them; the gap was bigger for shyer people. |
| Talking to strangers | Epley & Schroeder (2014): commuters asked to talk to a stranger had a better ride than those who sat alone, and predicted the opposite. Sandstrom & Dunn (2014): brief friendly contact with a barista improved mood and belonging. |
| Deep talk | Kardas, Kumar & Epley (2021): deeper conversations with strangers are less awkward and more connecting than people expect. |
| Follow-up questions | Huang, Yeomans, Brooks, Minson & Gino (2017): people who ask more questions, especially follow-ups, are liked more, including on speed dates. |
| Compliments | Boothby & Bohns (2021): givers underestimate how good a compliment makes people feel. |
| Reaching out | Liu, Rim, Min & Min (2022): people appreciate being contacted more than the sender expects. |
| Asking for help | Flynn & Lake (2008): people underestimated by as much as 50% how likely others were to say yes to a direct request. Zhao & Epley (2022): helpers feel better about helping than askers expect. |
| Friendship hours | Hall (2019): roughly 50 hours together to become casual friends, 90 to become friends, more than 200 for close friends. Averages, not a rule. Leisure time counts more than time spent working. |
| Closeness | Aron and colleagues (1997): two strangers taking turns answering gradually more personal questions felt closer than after small talk. |
| Relationships & health | Harvard Study of Adult Development (Waldinger): warm relationships are strongly linked with health and happiness later in life. |
| Reappraisal | Brooks (2014): saying "I am excited" before a stressful performance beat trying to calm down. |
| Breathing | Slow breathing with a long exhale lowers breathing rate and arousal. Balban et al. (2023): five minutes a day for a month improved mood; a small later replication did not find the mood effect. Present as "worth trying". |
| Self-compassion | Neff: treating yourself kindly after failure is linked with less anxiety and more motivation, not less. |
| If-then plans | Gollwitzer: "If X, then I will Y" plans make follow-through more likely. |
| Psychological safety | Edmondson (1999): teams learn more when people believe it is safe to speak up. Google's Project Aristotle found it the most important factor in its teams. |
| Quiet leaders | Grant, Gino & Hofmann (2011): introverted leaders got better results than extraverted ones when teams were proactive. |
| Weak ties | Granovetter (1973): job leads often come through acquaintances. |
| Alcohol | It lowers anxiety for a few hours and often raises it the next day. Alcohol problems are more common in people with social anxiety. |
| Caffeine | Can cause or worsen a racing heart, shakiness and anxiety, especially in sensitive people. |
| Myths | "93% of communication is non-verbal" misreads Mehrabian's narrow study. Hormone claims about power posing did not replicate. "21 days to a habit" is a myth: Lally et al. (2010) found about 66 days on average, with a wide range. |

## 5. Verified videos

Use the exact title and author. 0–1 per lesson, and no video twice in the course. `npm run verify:videos` re-checks them.

| id | title | author | fits |
| --- | --- | --- | --- |
| `RcGyVTAoXEU` | How to Make Stress Your Friend | TED | 02 |
| `qzR62JJCMBQ` | All it takes is 10 mindful minutes | TED | 03 |
| `F2hc2FLOdhI` | How to practice emotional first aid | TED | 03 |
| `IvtZBUSplr4` | The Space Between Self-Esteem and Self Compassion | TEDx Talks | 03 |
| `-vZXgApsPCQ` | What I Learned from 100 Days of Rejection | TED | 04 |
| `Lp7E973zozc` | How to stop screwing yourself over | TEDx Talks | 04 |
| `5MuIMqhT8DM` | Sleep Is Your Superpower | TED | 05 |
| `eIho2S0ZahI` | How to Speak So That People Want to Listen | TED | 06 |
| `R1vskiVDwl4` | 10 ways to have a better conversation | TED | 07 |
| `iCvmsMzlF7o` | The Power of Vulnerability | TED | 08 |
| `psN1DORYYV0` | Listening to shame | TED | 08 |
| `8KkKuTCFvzI` | What Makes a Good Life? Lessons from the Longest Study on Happiness | TED | 09 |
| `HAnw168huqA` | Think Fast, Talk Smart: Communication Techniques | Stanford Graduate School of Business | 11 |
| `ZQUxL4Jm1Lo` | What is imposter syndrome and how can you combat it? | TED-Ed | 11 |
| `MmFuWmzeiDs` | How to Answer: Tell Me About Yourself. | Big Interview | 11 |
| `c0KYU2j0TM4` | The power of introverts | TED | 01 |
| `LhoLuui9gX8` | Building a psychologically safe workplace | TEDx Talks | 12 |
| `lmyZMtPVodo` | Why good leaders make you feel safe | TED | 12 |
| `4q1dgn_C0AU` | The surprising science of happiness | TED | 14 |
| `D9Ihs241zeg` | The Danger of a Single Story | TED | 14 |

## 6. Acceptance

`npm run verify:lessons`, `npm run verify:videos` and `npm run docs:build` all succeed.
