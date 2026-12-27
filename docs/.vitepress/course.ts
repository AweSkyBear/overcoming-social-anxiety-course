// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time (labs: active time)
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-understanding/'
  summary: string
  lab?: boolean // has a practice lab
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, staying safe, and the mental model behind every module.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 8 },
      { slug: 'setup', title: 'Set up your practice', minutes: 15 },
      { slug: 'mental-model', title: 'The open-door mental model', minutes: 14 },
    ],
  },
  {
    id: '01',
    title: 'Understanding Social Anxiety',
    base: '/modules/01-understanding/',
    summary: 'What it is, how it keeps itself going, and which of its claims are false.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-it-is', title: 'Shy, introverted or socially anxious?', minutes: 14 },
      { slug: '02-anxiety-loop', title: 'The loop that keeps fear alive', minutes: 16 },
      { slug: '03-mind-errors', title: 'Four predictions your mind gets wrong', minutes: 14 },
      { slug: '04-modern-life', title: 'Why modern life makes it harder', minutes: 12 },
      { slug: 'lab', title: 'Lab: map your own loop', minutes: 40 },
    ],
  },
  {
    id: '02',
    title: 'Calming the Body',
    base: '/modules/02-body/',
    summary: 'What the alarm does, and how to stay in the room while it rings.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-alarm-system', title: 'Your alarm system, explained', minutes: 14 },
      { slug: '02-breath-grounding', title: 'Breathing & grounding that work in public', minutes: 14 },
      { slug: '03-visible-symptoms', title: 'Blushing, shaking, sweating & going blank', minutes: 15 },
      { slug: '04-before-during-after', title: 'Before, during & after a hard moment', minutes: 13 },
      { slug: 'lab', title: 'Lab: your two-minute reset', minutes: 40 },
    ],
  },
  {
    id: '03',
    title: 'Working With Your Mind',
    base: '/modules/03-mind/',
    summary: 'Catch predictions, turn attention outward, stop the replay, and be on your own side.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-catching-predictions', title: 'Catching & testing predictions', minutes: 16 },
      { slug: '02-attention-outward', title: 'Turning your attention outward', minutes: 14 },
      { slug: '03-stop-the-replay', title: 'Stopping the replay', minutes: 14 },
      { slug: '04-self-compassion', title: 'Self-compassion & the inner critic', minutes: 15 },
      { slug: 'lab', title: 'Lab: a week of predictions', minutes: 45 },
    ],
  },
  {
    id: '04',
    title: 'Courage by Design',
    base: '/modules/04-courage/',
    summary: 'Planned, repeated, chosen exposure: the engine of the whole course.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-how-exposure-works', title: 'How facing fear works', minutes: 16 },
      { slug: '02-fear-ladder', title: 'Building your fear ladder', minutes: 16 },
      { slug: '03-safety-behaviours', title: 'Dropping the crutches', minutes: 14 },
      { slug: '04-rejection-setbacks', title: 'Rejection, awkwardness & setbacks', minutes: 15 },
      { slug: 'lab', title: 'Lab: your first two weeks', minutes: 60 },
    ],
  },
  {
    id: '05',
    title: 'Self-Care, Energy & Rest',
    base: '/modules/05-self-care/',
    summary: 'How you treat yourself when nobody is watching decides how much courage you have left.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-treating-yourself', title: 'Treating yourself like someone who matters', minutes: 14 },
      { slug: '02-body-basics', title: 'Sleep, movement, food, caffeine & alcohol', minutes: 16 },
      { slug: '03-real-rest', title: 'The ability to rest', minutes: 15 },
      { slug: '04-social-energy', title: 'Your social battery', minutes: 13 },
      { slug: 'lab', title: 'Lab: a recovery week', minutes: 45 },
    ],
  },
  {
    id: '06',
    title: 'Appearance & Presence',
    base: '/modules/06-presence/',
    summary: 'Looking after how you look, move and sound, without making it the price of belonging.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-grooming', title: 'Grooming: the quiet basics', minutes: 14 },
      { slug: '02-clothes-style', title: 'Clothes, fit & a style that is yours', minutes: 16 },
      { slug: '03-body-language', title: 'Posture, eyes & facial expression', minutes: 15 },
      { slug: '04-voice', title: 'Your voice', minutes: 13 },
      { slug: '05-body-image', title: 'When looks become the worry', minutes: 14 },
      { slug: 'lab', title: 'Lab: a presence refresh', minutes: 60 },
    ],
  },
  {
    id: '07',
    title: 'Starting Conversations',
    base: '/modules/07-conversations/',
    summary: 'Openings, small talk, listening, groups and graceful exits.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-openings', title: 'Openings: how to say the first thing', minutes: 16 },
      { slug: '02-small-talk', title: 'Small talk that goes somewhere', minutes: 15 },
      { slug: '03-listening', title: 'Listening & follow-up questions', minutes: 14 },
      { slug: '04-groups-events', title: 'Groups, parties & leaving well', minutes: 16 },
      { slug: 'lab', title: 'Lab: ten small conversations', minutes: 60 },
    ],
  },
  {
    id: '08',
    title: 'Asking for Help',
    base: '/modules/08-asking/',
    summary: 'Why it feels like weakness, why it is not, and exactly how to do it.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-why-its-hard', title: 'Why asking feels so hard', minutes: 13 },
      { slug: '02-how-to-ask', title: 'How to ask well', minutes: 16 },
      { slug: '03-everyday-asks', title: 'Everyday asks: calls, services, doctors & strangers', minutes: 15 },
      { slug: '04-no-and-giving', title: 'Hearing no, saying thanks & helping back', minutes: 13 },
      { slug: 'lab', title: 'Lab: seven asks in seven days', minutes: 50 },
    ],
  },
  {
    id: '09',
    title: 'Friendship & Belonging',
    base: '/modules/09-friendship/',
    summary: 'Making friends as an adult, going deeper, and holding boundaries.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-making-friends', title: 'Making friends as an adult', minutes: 16 },
      { slug: '02-going-deeper', title: 'Going deeper: honesty & vulnerability', minutes: 15 },
      { slug: '03-boundaries', title: 'Boundaries, saying no & conflict', minutes: 16 },
      { slug: '04-family-old-roles', title: 'Family, old friends & old roles', minutes: 13 },
      { slug: 'lab', title: 'Lab: one friendship, on purpose', minutes: 50 },
    ],
  },
  {
    id: '10',
    title: 'Digital Life',
    base: '/modules/10-digital/',
    summary: 'Making phones, chats, calls and feeds serve your real life.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-phone-feeds', title: 'Phones, feeds & comparison', minutes: 14 },
      { slug: '02-messages-calls', title: 'Messages, calls & video', minutes: 15 },
      { slug: '03-online-to-offline', title: 'From online to in person', minutes: 14 },
      { slug: 'lab', title: 'Lab: a phone reset', minutes: 45 },
    ],
  },
  {
    id: '11',
    title: 'Work',
    base: '/modules/11-work/',
    summary: 'Being heard, getting help, networking, interviews and presenting.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-being-heard', title: 'Being heard in meetings', minutes: 16 },
      { slug: '02-managers-feedback', title: 'Managers, feedback & asking at work', minutes: 15 },
      { slug: '03-networking-interviews', title: 'Networking & interviews without the act', minutes: 17 },
      { slug: '04-presenting', title: 'Presenting & speaking up', minutes: 16 },
      { slug: '05-new-remote-hybrid', title: 'New jobs, remote & hybrid work', minutes: 13 },
      { slug: 'lab', title: 'Lab: four weeks of visibility', minutes: 60 },
    ],
  },
  {
    id: '12',
    title: 'Leadership',
    base: '/modules/12-leadership/',
    summary: 'Leading with warmth and clarity, with or without a title.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-quiet-leadership', title: 'You do not have to be loud', minutes: 14 },
      { slug: '02-safe-teams', title: 'Making it safe for others to speak', minutes: 15 },
      { slug: '03-hard-conversations', title: 'Decisions, delegation & hard conversations', minutes: 17 },
      { slug: '04-leading-everywhere', title: 'Hosting, inviting & leading outside work', minutes: 13 },
      { slug: 'lab', title: 'Lab: lead one thing', minutes: 60 },
    ],
  },
  {
    id: '13',
    title: 'Dating & Intimacy',
    base: '/modules/13-dating/',
    summary: 'Meeting people, first dates, consent, rejection and closeness.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-ready-to-date', title: 'Dating without auditioning', minutes: 14 },
      { slug: '02-meeting-people', title: 'Apps, friends & real life', minutes: 17 },
      { slug: '03-first-dates', title: 'First dates', minutes: 15 },
      { slug: '04-flirting-consent', title: 'Flirting, consent & rejection', minutes: 17 },
      { slug: '05-closeness', title: 'From dating to closeness', minutes: 15 },
      { slug: 'lab', title: 'Lab: dating, one step at a time', minutes: 50 },
    ],
  },
  {
    id: '14',
    title: 'An Open Life',
    base: '/modules/14-open-life/',
    summary: 'Values, views of life, curiosity about the world, and staying open for good.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-values', title: 'Values before comfort', minutes: 14 },
      { slug: '02-views-of-life', title: 'Views of life that make room for people', minutes: 15 },
      { slug: '03-open-to-world', title: 'Openness: strangers, travel & difference', minutes: 15 },
      { slug: '04-staying-open', title: 'Setbacks, relapse & staying open', minutes: 14 },
      { slug: 'lab', title: 'Lab: write your compass', minutes: 45 },
    ],
  },
  {
    id: '15',
    title: 'Capstone: 30 Days of Open Doors',
    base: '/modules/15-capstone/',
    summary: 'A thirty-day project that ends with you bringing people together.',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 5 },
      { slug: '01-design', title: 'Design your thirty days', minutes: 25 },
      { slug: '02-run', title: 'Run it, week by week', minutes: 25 },
      { slug: '03-keep-going', title: 'Review it & keep going', minutes: 20 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Scripts & cheat sheets' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Help & further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
