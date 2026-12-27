// Checks that every lesson in docs/.vitepress/course.ts exists, follows the template, and that the data
// inside its components is valid (quoting, actor ids, quiz answers, unique worksheet ids, internal links).
// Usage: node scripts/verify-lessons.mjs [module ids...]     e.g. node scripts/verify-lessons.mjs 05 06
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { modules, reference, lessonPath } from '../docs/.vitepress/course.ts'

const only = process.argv.slice(2)
const AREAS = ['everyday', 'help', 'friends', 'work', 'dating', 'self']
const KINDS = ['req', 'res', 'event', 'error', 'note', 'self']
const FIELD_TYPES = ['text', 'area', 'scale', 'check']
const allowedVideos = new Set([...readFileSync('docs/SPEC.md', 'utf8').matchAll(/^\| `([\w-]{11})` \|/gm)].map((m) => m[1]))
const pages = new Set(['/', '/progress', '/toolbox'])
modules.forEach((m) => m.lessons.forEach((l) => pages.add(lessonPath(m, l))))
reference.pages.forEach((p) => pages.add(p.slug === 'index' ? reference.base : reference.base + p.slug))

let problems = 0
const warn = (file, msg) => {
  problems++
  console.log(`✘ ${file}: ${msg}`)
}
const worksheetIds = new Map()
const videosUsed = new Map()

function components(file, text, name) {
  // attributes are double-quoted, so a tag ends at the first > outside quotes
  const re = new RegExp(`<${name}\\b((?:[^">]|"[^"]*")*)>`, 'g')
  const tags = [...text.matchAll(re)]
  const opened = (text.match(new RegExp(`<${name}\\b`, 'g')) ?? []).length
  if (opened !== tags.length) warn(file, `<${name}> tag is malformed`)
  return tags.map(([whole, attrs]) => {
    if (/\n\s*\n/.test(whole)) warn(file, `<${name}> contains a blank line`)
    const out = {}
    const rest = attrs.replace(/([:@]?)([\w-]+)="([^"]*)"/g, (_, bound, key, value) => {
      try {
        out[key] = bound ? new Function(`return (${value})`)() : value
      } catch (e) {
        warn(file, `<${name}> :${key} is not valid JS (${e.message})`)
      }
      return ''
    })
    if (rest.replace(/[\s/]/g, '')) warn(file, `<${name}> has stray text after its attributes: ${rest.trim().slice(0, 50)}`)
    return out
  })
}

function check(file, slug) {
  const t = readFileSync(file, 'utf8')
  const lines = t.split('\n')
  if (!/^# \S/.test(lines[0]) && !t.startsWith('---')) warn(file, 'does not start with a # title')

  for (const p of components(file, t, 'SequencePlayer')) {
    const ids = new Set((p.actors ?? []).map((a) => a.id))
    if (ids.size < 2) warn(file, 'walkthrough needs at least 2 actors')
    p.actors?.forEach((a) => a.label.length > 14 && warn(file, `actor label too long: ${a.label}`))
    if (!(p.steps?.length >= 6)) warn(file, 'walkthrough needs at least 6 steps')
    p.steps?.forEach((s, i) => {
      if (!s.say) warn(file, `step ${i + 1} has no say`)
      if (s.kind && !KINDS.includes(s.kind)) warn(file, `step ${i + 1} has unknown kind ${s.kind}`)
      for (const id of [s.from, s.to, ...[s.over ?? []].flat()]) if (id && !ids.has(id)) warn(file, `step ${i + 1} uses unknown actor ${id}`)
      if (!!s.from !== !!s.to) warn(file, `step ${i + 1} needs both from and to`)
      if ((s.label ?? '').length > 36) warn(file, `step ${i + 1} label too long (${s.label.length}): ${s.label}`)
    })
  }
  for (const q of components(file, t, 'Quiz').flatMap((p) => p.questions ?? [])) {
    if (!q.options?.[q.answer] || q.options.length < 3) warn(file, `quiz answer/options invalid: ${q.q}`)
    if (new Set(q.options).size !== q.options.length) warn(file, `quiz has duplicate options: ${q.q}`)
    if (!q.explain) warn(file, `quiz question without explanation: ${q.q}`)
    if (q.options?.some((o) => /\b(all|none|both) of (the|these)\b/i.test(o))) warn(file, `"all of the above" option: ${q.q}`)
  }
  for (const w of components(file, t, 'Worksheet')) {
    if (!w.id || worksheetIds.has(w.id)) warn(file, `worksheet id missing or reused: ${w.id}`)
    worksheetIds.set(w.id, file)
    const ids = (w.fields ?? []).map((f) => f.id)
    if (!ids.length || new Set(ids).size !== ids.length) warn(file, `worksheet ${w.id} has missing or duplicate field ids`)
    w.fields?.forEach((f) => (!f.label || (f.type && !FIELD_TYPES.includes(f.type))) && warn(file, `worksheet field invalid: ${f.id}`))
  }
  for (const v of components(file, t, 'VideoEmbed')) {
    if (!allowedVideos.has(v.id)) warn(file, `video ${v.id} is not in docs/SPEC.md`)
    if (videosUsed.has(v.id)) warn(file, `video ${v.id} is already used in ${videosUsed.get(v.id)}`)
    videosUsed.set(v.id, file)
  }
  for (const m of components(file, t, 'MissionPicker')) if (m.area && !AREAS.includes(m.area)) warn(file, `unknown mission area ${m.area}`)
  const labs = components(file, t, 'LabCard')
  labs.forEach((l) => ['goal', 'time', 'where'].forEach((k) => l[k] || warn(file, `<LabCard> needs ${k}`)))

  for (const [, href] of t.matchAll(/\]\((\/[^)\s#]*)(?:#[^)]*)?\)/g)) if (!pages.has(href)) warn(file, `dead link ${href}`)
  if ((t.match(/^:::+ ?\w/gm) ?? []).length !== (t.match(/^:::+\s*$/gm) ?? []).length) warn(file, 'unbalanced ::: blocks')

  if (/^\d\d-/.test(slug) && !file.includes('15-capstone')) {
    if (!t.includes('<SequencePlayer')) warn(file, 'no walkthrough')
    if (!t.includes('<Quiz')) warn(file, 'no quiz')
    for (const h of ['## Why it matters', '## ▶ Walkthrough', '## Common pitfalls', '## Quiz', '## Key takeaways'])
      if (!t.includes(`\n${h}\n`)) warn(file, `missing section "${h}"`)
    if ((t.match(/::: tip 🌍 In real life/g) ?? []).length !== 1) warn(file, 'needs exactly one "In real life" callout')
    const prose = t.replace(/<(SequencePlayer|Quiz)\b(?:[^">]|"[^"]*")*>/g, '').split(/\s+/).length
    if (prose < 750 || prose > 2100) warn(file, `${prose} words of prose`) // counts markup too, so looser than the spec
  }
  if (slug === 'lab') {
    if (labs.length !== 1) warn(file, 'needs one <LabCard>')
    if (!t.includes('<Worksheet')) warn(file, 'no worksheet')
    for (const h of ['## If it goes badly', '## What you practised']) if (!t.includes(`\n${h}\n`)) warn(file, `missing section "${h}"`)
  }
}

for (const m of modules) {
  if (only.length && !only.includes(m.id)) continue
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(dir, 'SPEC.md missing')
  for (const l of m.lessons) {
    const file = join(dir, `${l.slug}.md`)
    if (!existsSync(file)) warn(file, 'missing')
    else {
      check(file, l.slug)
      const h1 = readFileSync(file, 'utf8').match(/^# (.+)$/m)?.[1]
      if (l.slug !== 'index' && h1 !== l.title) warn(file, `title "${h1}" differs from course.ts "${l.title}"`)
    }
  }
  if (existsSync(dir))
    for (const f of readdirSync(dir))
      if (f.endsWith('.md') && f !== 'SPEC.md' && !m.lessons.some((l) => `${l.slug}.md` === f)) warn(join(dir, f), 'not listed in course.ts')
}
if (!only.length) {
  for (const p of reference.pages) {
    const file = join('docs', reference.base, `${p.slug}.md`)
    existsSync(file) ? check(file, p.slug) : warn(file, 'missing')
  }
  for (const f of ['index', 'progress', 'toolbox']) check(join('docs', `${f}.md`), f)
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${only.length ? `module(s) ${only.join(', ')}` : `${modules.length} modules and the reference`} look complete`)
process.exitCode = problems ? 1 : 0
