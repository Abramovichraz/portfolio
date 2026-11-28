import { ArrowUpRight, Briefcase, FolderGit2, Link2, Mail, MapPin, Phone, Rocket, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { cn } from '@/lib/utils'

const EMAIL = 'abramovichraz@gmail.com'
const LINKEDIN = 'https://linkedin.com/in/raz-abramovich'
const GITHUB = 'https://github.com/Abramovichraz'

/**
 * Optional cut-out portrait (transparent PNG/WebP, cropped at the waist, ~1072x1336).
 * Drop the file in /public and set it here, e.g. { src: './portrait.webp', width: 1072, height: 1336, alt: 'Raz Abramovich' }.
 * While it is unset, the hero re-flows without the photo (see .raz-no-portrait in index.css).
 */
const PORTRAIT: EliasProps['portrait'] = undefined

// The "books" carousel shows projects, each one a hardcover you can open
const PROJECTS: NonNullable< EliasProps['books'] > = [
  {
    label: 'Featured project',
    title: 'eBay QA Automation',
    coverLines: ['eBay', 'QA auto-', 'mation'],
    topics: ['Playwright', 'Selenium', 'AI'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Case study',
    chapterTitle: 'Tests that write themselves',
    text: 'An end-to-end automation framework for eBay flows, with AI-assisted test generation and execution that turns new scenarios into runnable suites in minutes.'
  },
  {
    label: 'Open source',
    title: 'Wikipedia Playwright Tests',
    coverLines: ['Wiki-', 'pedia', 'Play-', 'wright'],
    topics: ['Playwright', 'E2E', 'Web'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'Case study',
    chapterTitle: 'Every path, every browser',
    text: 'End-to-end tests for core Wikipedia journeys, built on Playwright for reliability and broad browser coverage, ready to run in CI on every change.'
  },
  {
    label: 'At Bolt Tech',
    title: 'Rule Engine Migration',
    coverLines: ['Rule', 'engine', 'migra-', 'tion'],
    topics: ['C#', 'Selenium', 'Backend'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Case study',
    chapterTitle: 'Legacy to C#, safely',
    text: 'Led the QA lifecycle for a mission-critical rule engine migrated from legacy code to C#, catching the edge cases that hide in high-scale backend systems.'
  },
  {
    label: 'At Firearc',
    title: 'AI-Driven Test Strategy',
    coverLines: ['AI-', 'driven', 'testing'],
    topics: ['ChatGPT', 'Claude', 'Gemini'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Case study',
    chapterTitle: 'Faster regression cycles',
    text: 'Using LLMs to generate test cases for complex backend scenarios and to speed up bug investigation, while owning every production release approval.'
  }
]

const EXPERIENCE = [
  {
    role: 'Backend QA Engineer',
    company: 'Firearc',
    place: 'Herzliya Pituach',
    period: '2025 – Present',
    points: [
      ['AI-driven strategy', 'Leveraged AI tools to automate test-case generation for complex backend scenarios.'],
      ['Release ownership', 'Solely responsible for production release approvals with hybrid manual and automated testing.'],
      ['Data & API validation', 'Deep-dive testing of cloud-based SaaS systems using SQL and BigQuery.']
    ]
  },
  {
    role: 'QA Engineer & Automation',
    company: 'Bolt Tech',
    place: 'Petah Tikva',
    period: '2021 – 2025',
    points: [
      ['Core system migration', 'Led the QA lifecycle for a mission-critical rule engine migration (legacy to C#).'],
      ['E2E & CRM validation', 'Complex feature validation and end-to-end testing with CRM synchronisation.'],
      ['Automation framework lead', 'Designed and maintained scalable E2E test suites using Selenium (C#).'],
      ['System reliability', 'Identified critical edge cases in high-scale backend infrastructure.']
    ]
  }
]

const SKILLS = [
  { group: 'Automation & scripting', items: ['Playwright', 'Selenium (C#)', 'PowerShell', 'Python', 'CI/CD'] },
  { group: 'Backend & infrastructure', items: ['REST APIs', 'Postman', 'SQL', 'BigQuery', 'AWS', 'Azure DevOps'] },
  { group: 'AI-assisted QA', items: ['ChatGPT', 'Claude', 'Gemini', 'LLM integration'] },
  { group: 'Methodologies', items: ['Exploratory testing', 'Root cause analysis', 'E2E testing', 'Regression testing'] }
]

const VALUES = [
  { icon: Sparkles, title: 'AI integration', text: 'AI tools for automated test generation and faster bug investigation.' },
  { icon: Zap, title: 'Fast delivery', text: 'Automation strategies that shorten regression cycles and time to market.' },
  { icon: ShieldCheck, title: 'Reliability', text: 'Release gates that keep mission-critical systems stable.' }
]

const REPOS = [
  { name: 'eBay QA Automation', tags: ['Playwright', 'Selenium', 'AI testing'], href: `${GITHUB}/ebay-qa-automation/tree/main`, text: 'Automation framework for eBay with AI-powered test generation and execution.' },
  { name: 'Wikipedia Playwright Tests', tags: ['Playwright', 'Automation', 'Web'], href: `${GITHUB}/wikipedia-playwright-tests`, text: 'End-to-end tests for Wikipedia flows, built for reliability and browser coverage.' }
]

const SectionTitle = ({ kicker, title }: { kicker: string; title: string }) => (
  <div className='mb-10 flex flex-col gap-3 md:mb-14'>
    <p className='text-accent text-[11px] font-semibold tracking-[0.24em] uppercase'>{kicker}</p>
    <h2 className='font-display text-[clamp(40px,7vw,88px)] leading-[0.9] font-black tracking-[-0.02em] uppercase'>{title}</h2>
  </div>
)

export default function App() {
  return (
    <>
      <Elias
        className={cn('raz-hero', !PORTRAIT && 'raz-no-portrait')}
        brand={{ name: 'Raz', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'Experience', href: '#experience' }
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Skills', href: '#skills' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Now testing at', detail: 'Firearc' }}
        name={{ first: 'Raz', last: 'Abramovich' }}
        intro={{
          roles: ['Backend QA', 'Automation', 'AI testing'],
          headline: ['I break things', 'so your releases', "don't."],
          description:
            'QA engineer with 5 years in SaaS and backend systems, using AI to shorten regression cycles and catch bugs earlier.'
        }}
        portrait={PORTRAIT}
        books={PROJECTS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and show the next project', folio: 'QA' }}
        letter={{
          eyebrow: 'A test plan for tomorrow',
          greeting: 'Dear tomorrow,',
          stamp: 'Approve release',
          postmark: 'Shipped',
          seal: 'R',
          sealing: 'Approved for release',
          messages: [
            'I will automate the regression suite before anyone asks for it.',
            'I will find the edge case, write it down, and make sure it never comes back.',
            'I will let AI draft the test cases and keep the judgment for myself.',
            'I will only sign off on a release I would deploy on a Friday.'
          ],
          counter: 'Build'
        }}
        socialLinks={[
          { label: 'LinkedIn', href: LINKEDIN },
          { label: 'GitHub', href: GITHUB },
          { label: 'Email', href: `mailto:${EMAIL}` }
        ]}
      />

      <div className='bg-page text-ink font-sans'>
        <section id='about' className='mx-auto w-[min(100%-32px,1440px)] border-t border-ink/10 py-20 sm:w-[min(100%-48px,1440px)] md:py-28 lg:w-[min(100%-80px,1440px)]'>
          <div className='grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20'>
            <div>
              <SectionTitle kicker='About' title='Quality, accelerated' />
              <p className='max-w-xl text-lg leading-relaxed font-light text-muted'>
                QA Engineer with five years of experience in SaaS and backend systems. I use ChatGPT, Claude and Gemini to cut
                regression time and catch more bugs, build E2E automation frameworks with Playwright and Selenium, and manage
                high-frequency production releases for mission-critical systems.
              </p>
            </div>
            <ul className='grid content-end gap-4'>
              {VALUES.map(({ icon: Icon, title, text }) => (
                <li key={title} className='bg-paper flex gap-5 rounded-xl p-6'>
                  <span className='bg-accent text-page grid size-11 shrink-0 place-items-center rounded-full'>
                    <Icon className='size-5' />
                  </span>
                  <div>
                    <p className='font-semibold'>{title}</p>
                    <p className='text-muted mt-1 text-[15px] leading-relaxed'>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id='experience' className='mx-auto w-[min(100%-32px,1440px)] border-t border-ink/10 py-20 sm:w-[min(100%-48px,1440px)] md:py-28 lg:w-[min(100%-80px,1440px)]'>
          <SectionTitle kicker='Experience' title='Where I test' />
          <ol className='grid gap-6'>
            {EXPERIENCE.map(job => (
              <li key={job.company} className='grid gap-6 rounded-xl border border-ink/10 p-6 md:grid-cols-[280px_1fr] md:p-10'>
                <div>
                  <p className='text-accent font-mono text-sm'>{job.period}</p>
                  <h3 className='font-display mt-3 text-3xl leading-none font-black uppercase'>{job.company}</h3>
                  <p className='mt-3 flex items-center gap-2 font-medium'>
                    <Briefcase className='size-4' /> {job.role}
                  </p>
                  <p className='text-muted mt-1 flex items-center gap-2 text-sm'>
                    <MapPin className='size-4' /> {job.place}
                  </p>
                </div>
                <ul className='grid gap-4'>
                  {job.points.map(([title, text]) => (
                    <li key={title} className='border-l-2 border-accent pl-4'>
                      <p className='font-semibold'>{title}</p>
                      <p className='text-muted mt-0.5 leading-relaxed'>{text}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id='projects' className='mx-auto w-[min(100%-32px,1440px)] border-t border-ink/10 py-20 sm:w-[min(100%-48px,1440px)] md:py-28 lg:w-[min(100%-80px,1440px)]'>
          <SectionTitle kicker='Projects' title='On GitHub' />
          <div className='grid gap-6 md:grid-cols-2'>
            {REPOS.map(repo => (
              <a
                key={repo.name}
                href={repo.href}
                target='_blank'
                rel='noreferrer'
                className='group bg-paper flex flex-col gap-5 rounded-xl p-8 transition-colors hover:bg-ink hover:text-page'
              >
                <div className='flex items-start justify-between gap-4'>
                  <FolderGit2 className='size-6' />
                  <span className='bg-accent text-page grid size-10 place-items-center rounded-full transition-transform group-hover:rotate-45'>
                    <ArrowUpRight className='size-5' />
                  </span>
                </div>
                <h3 className='font-display text-3xl leading-none font-black uppercase'>{repo.name}</h3>
                <p className='text-muted leading-relaxed group-hover:text-page/70'>{repo.text}</p>
                <ul className='mt-auto flex flex-wrap gap-2'>
                  {repo.tags.map(tag => (
                    <li key={tag} className='rounded-full border border-current/25 px-3 py-1 font-mono text-xs'>
                      {tag}
                    </li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </section>

        <section id='skills' className='mx-auto w-[min(100%-32px,1440px)] border-t border-ink/10 py-20 sm:w-[min(100%-48px,1440px)] md:py-28 lg:w-[min(100%-80px,1440px)]'>
          <SectionTitle kicker='Skills' title='The toolkit' />
          <div className='grid gap-10 sm:grid-cols-2 lg:grid-cols-4'>
            {SKILLS.map(({ group, items }) => (
              <div key={group}>
                <p className='text-accent mb-4 text-[11px] font-semibold tracking-[0.2em] uppercase'>{group}</p>
                <ul className='flex flex-wrap gap-2'>
                  {items.map(item => (
                    <li key={item} className='rounded-full border border-ink/15 px-3.5 py-1.5 text-[15px]'>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id='contact' className='bg-ink text-page'>
          <div className='mx-auto grid w-[min(100%-32px,1440px)] gap-12 py-20 sm:w-[min(100%-48px,1440px)] md:py-28 lg:w-[min(100%-80px,1440px)] lg:grid-cols-2'>
            <div>
              <p className='text-accent text-[11px] font-semibold tracking-[0.24em] uppercase'>Contact</p>
              <h2 className='font-display mt-3 text-[clamp(44px,8vw,112px)] leading-[0.88] font-black tracking-[-0.02em] uppercase'>
                Let&rsquo;s ship it <span className='text-accent'>clean.</span>
              </h2>
            </div>
            <ul className='grid content-end gap-3 text-lg'>
              {[
                { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
                { icon: Phone, label: '052-438-5149', href: 'tel:+972524385149' },
                { icon: Link2, label: 'linkedin.com/in/raz-abramovich', href: LINKEDIN },
                { icon: MapPin, label: 'Netanya, Israel' }
              ].map(({ icon: Icon, label, href }) => {
                const content = (
                  <>
                    <Icon className='text-accent size-5 shrink-0' />
                    <span className='break-all'>{label}</span>
                  </>
                )

                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className='flex items-center gap-4 border-b border-page/15 py-4 transition-colors hover:text-accent'>
                        {content}
                      </a>
                    ) : (
                      <p className='flex items-center gap-4 border-b border-page/15 py-4'>{content}</p>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
          <footer className='mx-auto flex w-[min(100%-32px,1440px)] flex-wrap items-center justify-between gap-4 border-t border-page/15 py-8 text-sm text-page/60 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
            <span>© {new Date().getFullYear()} Raz Abramovich</span>
            <a href='./classic/' className='flex items-center gap-2 hover:text-accent'>
              <Rocket className='size-4' /> Classic version, with the bug hunt game
            </a>
          </footer>
        </section>
      </div>
    </>
  )
}
