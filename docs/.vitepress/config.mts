import { defineConfig, type DefaultTheme } from 'vitepress'
import { modules, reference, lessonPath } from './course'

// For GitHub Pages project sites set DOCS_BASE=/<repo-name>/ (the deploy workflow does this automatically).
const base = process.env.DOCS_BASE || '/'
// Optional: shows a GitHub icon in the header. The deploy workflow sets it from the repository.
const courseRepo = process.env.COURSE_REPO

const sidebar: DefaultTheme.SidebarItem[] = [
  { text: '🧭 Your progress', link: '/progress' },
  { text: '🧰 Toolbox', link: '/toolbox' },
  { text: '🆘 Need help now?', link: '/reference/resources' },
  ...modules.map((m) => ({
    text: `${m.id} · ${m.title}`,
    collapsed: m.id !== '00',
    items: m.lessons.map((l) => ({
      text: l.slug === 'lab' ? `🧪 ${l.title}` : l.title,
      link: lessonPath(m, l),
    })),
  })),
  {
    text: `📚 ${reference.title}`,
    collapsed: true,
    items: reference.pages.map((p) => ({
      text: p.title,
      link: p.slug === 'index' ? reference.base : reference.base + p.slug,
    })),
  },
]

export default defineConfig({
  title: 'Open Door',
  description: 'Overcoming social anxiety: a free, practical course on being more open to people and the world.',
  base,
  cleanUrls: true,
  lang: 'en-US',
  srcExclude: ['**/SPEC.md', '**/README.md'],
  lastUpdated: false,
  head: [['link', { rel: 'icon', href: `${base}favicon.svg` }]],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: 'Start', link: '/start/' },
      { text: 'Modules', link: '/progress' },
      { text: 'Toolbox', link: '/toolbox' },
      { text: 'Capstone', link: '/modules/15-capstone/' },
      { text: 'Reference', link: '/reference/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    socialLinks: courseRepo ? [{ icon: 'github', link: courseRepo }] : [],
    footer: {
      message: 'Free & open course. Educational content, not medical advice or a replacement for therapy.',
    },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
})
