import { useEffect, useRef, useState } from 'react'

const projects = [
  { name: 'Pulseboard', type: 'FULL-STACK WEB APP', theme: 'peach', description: 'A real-time analytics dashboard that turns noisy event streams into clear, actionable insights.', stack: ['React', 'TypeScript', 'PostgreSQL'], challenge: 'Make a high-volume event feed easy to understand without burying the most useful signals.', approach: 'A typed API separates event ingestion from the dashboard. Aggregated queries power the charts, while the interface keeps time ranges and metrics in sync.' },
  { name: 'Merge Queue', type: 'DEVELOPER TOOL', theme: 'green', description: 'A command-line tool for organizing pull requests and keeping busy release workflows predictable.', stack: ['Node.js', 'TypeScript', 'GitHub API'], challenge: 'Give developers a quick way to see which changes are ready without switching between multiple pull requests.', approach: 'The CLI groups pull requests by review and check status and presents the next action in a compact terminal view.' },
  { name: 'Daymark', type: 'PRODUCTIVITY APP', theme: 'lilac', description: 'A lightweight workspace for planning projects, tracking tasks, and making progress visible.', stack: ['Next.js', 'Tailwind CSS', 'Prisma'], challenge: 'Keep the simplicity of a personal to-do list while making the status of a whole project clear.', approach: 'A board groups tasks by stage. Shared components keep the experience consistent between the project overview and task details.' },
]

const skills = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Git', 'CI/CD']
const navigation = [['Work', 'work'], ['About', 'about'], ['Experience', 'experience'], ['Contact', 'contact']]
const email = 'alex.morgan@example.com'
const experience = {
  title: 'Software Engineer',
  company: 'Studio North',
  summary: 'Built internal tools and customer-facing features with React, TypeScript, and PostgreSQL.',
}
const resume = `Alex Morgan — Sample Résumé
Software Engineer | Brooklyn, NY
${email}

PROFILE
Full-stack engineer focused on accessible interfaces, reliable APIs, and developer tooling.

EXPERIENCE (EXAMPLE)
${experience.title} · ${experience.company}
${experience.summary}

SELECTED PROJECTS (EXAMPLES)
${projects.map((project) => `${project.name}: ${project.description}`).join('\n')}

SKILLS
${skills.join(', ')}
`
const resumeUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(resume)}`
const resumeFile = 'alex-morgan-sample-resume.txt'

function Icon({ name, size = 18 }: { name: 'arrow' | 'up' | 'download' | 'pin' | 'close' | 'mail'; size?: number }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    up: 'M6 18 18 6M8 6h10v10',
    download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
    pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    close: 'm6 6 12 12M18 6 6 18',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-ink bg-orange px-5 text-sm font-bold text-ink shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:shadow-[4px_5px_0_var(--color-ink)]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-line bg-paper px-5 text-sm font-bold transition hover:border-ink hover:bg-white'

function CodeWindow() {
  return <div className="relative mx-auto w-full max-w-[488px] lg:ml-auto lg:mr-1">
    <div aria-hidden="true" className="absolute -inset-x-3 -inset-y-9 hidden bg-[radial-gradient(#d9d2c6_1px,transparent_1px)] [mask-image:linear-gradient(to_right,transparent,black_20%,black_85%,transparent)] [background-size:15px_15px] sm:block" />
    <div className="relative overflow-hidden rounded-xl border border-[#35322f] bg-[#221f1e] font-mono text-[#f9eee4] shadow-[7px_8px_0_#e4d9ca]">
      <div className="flex h-11 items-center gap-2 border-b border-[#514843] bg-[#302a27] px-4 text-xs">
        {['#ff835f', '#ffd17c', '#a9c495'].map((color) => <span key={color} className="size-2.5 rounded-full" style={{ background: color }} />)}
        <span className="ml-auto text-[#ddd0c7]">alex.ts</span>
      </div>
      <div className="overflow-x-auto py-5 text-xs leading-[2] sm:text-sm sm:leading-[1.95]">
        {[
          <><span className="text-[#f5a182]">const</span> developer = {'{'}</>,
          <>  name: <span className="text-[#c4dbad]">'Alex Morgan'</span>,</>,
          <>  role: <span className="text-[#c4dbad]">'Software Engineer'</span>,</>,
          <>  location: <span className="text-[#c4dbad]">'Brooklyn, NY'</span>,</>,
          <>  interests: [</>,
          <>    <span className="text-[#c4dbad]">'full-stack development'</span>,</>,
          <>    <span className="text-[#c4dbad]">'developer tools'</span>,</>,
          <>    <span className="text-[#c4dbad]">'a good cup of coffee'</span></>,
          <>  ],</>,
          <>  available: <span className="text-[#f5a182]">true</span></>,
          <>{'}'};</>,
        ].map((line, i) => <div key={i} className="flex whitespace-pre px-3 sm:px-4"><span aria-hidden="true" className="mr-3 w-5 shrink-0 select-none text-right text-[#b6a69c] sm:mr-5">{i + 1}</span><code>{line}</code></div>)}
      </div>
      <div className="flex h-8 items-center justify-between border-t border-[#514843] bg-[#302a27] px-4 text-xs text-[#ddd0c7]"><span>⌘ &nbsp; portfolio / main</span><span>TypeScript</span></div>
    </div>
  </div>
}

function ProjectArt({ theme }: { theme: string }) {
  const colors = theme === 'peach' ? ['#f3d3c2', '#fff7f0', '#e97851'] : theme === 'green' ? ['#dce7d2', '#242924', '#a5cc9a'] : ['#e5dff5', '#fffcff', '#a48adb']
  return <svg viewBox="0 0 360 174" aria-hidden="true" className="block h-auto w-full" fill="none">
    <rect width="360" height="174" fill={colors[0]} />
    <svg x="48" y="22" width="264" height="164" viewBox="0 0 264 164">
      <rect x="4" y="5" width="259" height="157" rx="9" fill="#28211e" opacity=".13" />
      <rect x=".5" y=".5" width="258" height="155" rx="8" fill={colors[1]} stroke="#28211e" />
      <path d="M1 25h257" stroke={theme === 'green' ? '#515e50' : '#d7c9c2'} />
      {[13, 22, 31].map((x) => <circle key={x} cx={x} cy="13" r="2.5" fill={colors[2]} />)}
      {theme === 'green' ? <>
        <g fontFamily="monospace" fontSize="10" fill="#e7eedf">
          <text x="16" y="46" fill={colors[2]}>$ merge-queue status</text>
          <text x="16" y="67">Pull requests on main</text>
          <text x="16" y="89" fill={colors[2]}>✓ #142  Add search filters</text>
          <text x="16" y="108" fill="#f2d397">◐ #143  Update cache keys</text>
          <text x="16" y="127">○ #144  Refresh docs</text>
        </g>
      </> : theme === 'peach' ? <>
        <path d="M49 26v129" stroke="#e3d4cc" />
        {[43, 57, 71, 85].map((y) => <rect key={y} x="11" y={y} width="27" height="4" rx="2" fill="#dbcec6" />)}
        <text x="62" y="44" fontFamily="sans-serif" fontWeight="700" fontSize="10" fill="#342723">Overview</text>
        {[62, 125, 188].map((x, i) => <g key={x}><rect x={x} y="52" width="54" height="28" rx="4" fill="#fffdfb" stroke="#ead8ce" /><text x={x + 6} y="70" fontFamily="monospace" fontSize="10" fill="#673e30">{['24.8k', '98.2%', '142ms'][i]}</text></g>)}
        <path d="M64 96h177M64 114h177M64 132h177" stroke="#ecdcd4" />
        <path d="m65 132 23-9 18 3 18-15 20 4 19-13 18 5 25-19 19 7 17-12v57H65Z" fill="#f6c8b7" />
        <path d="m65 132 23-9 18 3 18-15 20 4 19-13 18 5 25-19 19 7 17-12" stroke={colors[2]} strokeWidth="2" />
      </> : <>
        <text x="13" y="45" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#352948">Project board</text>
        {['To do', 'In progress', 'Done'].map((label, i) => <g key={label} transform={`translate(${12 + i * 81} 55)`}>
          <rect width="73" height="91" rx="5" fill="#f0eaf8" />
          <text x="6" y="13" fontFamily="sans-serif" fontWeight="700" fontSize="8" fill="#413651">{label}</text>
          {[21, 54].slice(0, i === 2 ? 1 : 2).map((y) => <g key={y}><rect x="5" y={y} width="63" height="27" rx="4" fill="white" stroke="#ded3ed" /><rect x="11" y={y + 6} width="39" height="3" rx="1.5" fill="#a48abb" /><rect x="11" y={y + 14} width="22" height="5" rx="2.5" fill="#e3d8f4" /></g>)}
        </g>)}
      </>}
    </svg>
  </svg>
}

function OriginalPortfolio({ onProject }: { onProject: (index: number) => void }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 px-5 py-2.5 sm:px-10 lg:px-[60px]">
          <a href="#main" className="inline-flex min-h-12 items-center gap-3 font-semibold tracking-tight"><span className="grid size-8 place-items-center rounded-md bg-ink font-mono text-sm font-bold text-[#ffae91]">{'>_'}</span> Alex Morgan</a>
          <nav aria-label="Main navigation" className="order-3 flex w-full items-center justify-between gap-x-3 sm:order-none sm:w-auto sm:gap-7">
            {navigation.map(([label, target]) => <a key={target} href={`#${target}`} className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition hover:text-ink">{label}</a>)}
          </nav>
          <a href={resumeUrl} download={resumeFile} className={`${secondary} min-h-11 px-3.5`} aria-label="Download sample résumé">Résumé <Icon name="download" size={16} /></a>
        </div>
      </header>

      <main id="main">
        <section aria-labelledby="intro" className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 pt-12 pb-14 sm:px-10 sm:pt-16 sm:pb-[76px] lg:grid-cols-[1.14fr_1fr] lg:gap-12 lg:px-[60px] lg:pt-[82px] lg:pb-[88px]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9d8b9] bg-[#e8efdf] px-3 py-1.5 font-mono text-xs font-medium text-[#304a2b]"><span aria-hidden="true" className="size-2 rounded-full bg-[#4f7844]" /> Open to opportunities</div>
            <p className="mb-2 font-mono text-sm font-semibold tracking-[.14em] text-muted uppercase">Hi, I’m Alex Morgan</p>
            <h1 id="intro" className="text-[clamp(3rem,7vw,6.3rem)] leading-[.93] font-extrabold tracking-[-.085em]">Software<br /><span className="text-accent">Engineer<span className="text-ink">.</span></span></h1>
            <p className="mt-6 max-w-[450px] text-base leading-[1.65] text-muted sm:text-lg">I build thoughtful web apps, reliable backends, and tools that make developers’ lives easier.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#work" className={primary}>View my work <Icon name="arrow" /></a>
              <a href="#contact" className={secondary}>Get in touch <Icon name="up" size={16} /></a>
            </div>
            <p className="mt-6 flex items-center gap-2 font-mono text-sm text-muted"><Icon name="pin" size={16} /> Brooklyn, NY <span aria-hidden="true">·</span> Open to remote</p>
          </div>
          <CodeWindow />
        </section>

        <section id="work" aria-labelledby="work-title" className="border-y border-line bg-[#f4efe7]">
          <div className="mx-auto max-w-[1280px] px-5 pt-11 pb-14 sm:px-10 sm:pt-12 sm:pb-16 lg:px-[60px]">
            <p className="font-mono text-sm font-semibold tracking-[.12em] text-accent">01 / PORTFOLIO</p>
            <h2 id="work-title" className="mt-2 text-4xl font-extrabold tracking-[-.06em] sm:text-5xl">Selected Work<span className="text-accent">.</span></h2>
            <p className="mt-3 text-base text-muted">A few projects across full-stack development, tooling, and product design.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {projects.map((project, i) => <article key={project.name} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-paper transition hover:border-[#9d8b80]">
                <div className="overflow-hidden border-b border-line"><ProjectArt theme={project.theme} /></div>
                <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
                  <p className="font-mono text-xs font-semibold tracking-wider text-accent">{project.type}</p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-tight">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                  <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-4">{project.stack.map((item) => <li key={item} className="rounded border border-line bg-[#f4efe7] px-2 py-1 font-mono text-xs text-muted">{item}</li>)}</ul>
                  <button type="button" onClick={() => onProject(i)} className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 self-start font-semibold hover:text-accent" aria-label={`View project: ${project.name}`}>View project <Icon name="up" size={16} /></button>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:px-[60px]">
          <section id="about" aria-labelledby="about-title">
            <p className="font-mono text-sm font-semibold tracking-[.12em] text-accent">02 / ABOUT</p>
            <h2 id="about-title" className="mt-2 text-4xl font-extrabold tracking-[-.06em]">A little about me<span className="text-accent">.</span></h2>
            <p className="mt-4 max-w-[55ch] leading-relaxed text-muted">I’m a full-stack engineer who enjoys taking a messy problem and making it easier to solve. I work across the stack, from accessible interfaces to the APIs and databases that support them.</p>
            <ul aria-label="Technical skills" className="mt-5 flex flex-wrap gap-2">{skills.map((skill) => <li key={skill} className="rounded-md border border-line bg-white px-3 py-1.5 font-mono text-sm text-muted">{skill}</li>)}</ul>
          </section>
          <section id="experience" aria-labelledby="experience-title">
            <p className="font-mono text-sm font-semibold tracking-[.12em] text-accent">03 / EXPERIENCE</p>
            <h2 id="experience-title" className="mt-2 text-4xl font-extrabold tracking-[-.06em]">Where I’ve worked<span className="text-accent">.</span></h2>
            <div className="mt-5 rounded-xl border border-line bg-white p-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-accent">EXAMPLE ROLE</p>
              <h3 className="mt-2 text-xl font-bold">{experience.title} · {experience.company}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{experience.summary}</p>
            </div>
          </section>
        </div>

        <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-[#f5dfd2]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-6 px-5 py-12 sm:px-10 lg:px-[60px]">
            <div>
              <p className="font-mono text-sm font-semibold tracking-[.12em] text-accent">04 / CONTACT</p>
              <h2 id="contact-title" className="mt-2 text-4xl font-extrabold tracking-[-.06em] sm:text-5xl">Let’s talk<span className="text-accent">.</span></h2>
              <p className="mt-3 text-muted">I’m open to software engineering roles and would love to hear about your team.</p>
              <p className="mt-2 text-sm text-muted">Sample email: {email}</p>
            </div>
            <a href={`mailto:${email}`} className={primary}><Icon name="mail" /> Email me <Icon name="up" size={16} /></a>
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 px-5 py-4 text-sm text-muted sm:px-10 lg:px-[60px]"><span>© {new Date().getFullYear()} Alex Morgan · Sample portfolio</span><a href="#main" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent">Back to top <Icon name="up" size={16} /></a></div>
      </footer>
    </>
  )
}

const editorialLabel = 'font-mono text-sm tracking-[.12em] uppercase text-[#303e99]'
const editorialButton = 'inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#303e99] px-5 text-sm font-bold text-white transition hover:bg-[#232e78]'

function EditorialPortfolio({ onProject }: { onProject: (index: number) => void }) {
  return <div className="min-h-screen bg-[#f8f8f5] text-[#191c28]">
    <div className="mx-auto max-w-[1232px] px-5 sm:px-10 lg:px-14">
      <header className="flex flex-wrap items-center justify-between gap-x-5 border-b border-[#c7c8ce] py-3">
        <a href="#main" className="inline-flex min-h-11 items-center gap-3 text-sm font-extrabold"><span className="grid size-8 place-items-center bg-[#303e99] font-editorial text-lg text-white">A</span> Alex Morgan</a>
        <nav aria-label="Main navigation" className="order-3 flex w-full flex-wrap gap-x-5 sm:order-none sm:w-auto">
          {[navigation[2], navigation[0], navigation[3]].map(([label, target]) => <a key={target} className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-[#303e99]" href={`#${target}`}>{label}</a>)}
        </nav>
        <a href={resumeUrl} download={resumeFile} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#303e99] hover:underline" aria-label="Download sample résumé">Résumé <Icon name="download" size={16} /></a>
      </header>
      <main id="main">
        <section aria-labelledby="editorial-intro" className="grid gap-9 border-b border-[#c7c8ce] pt-12 pb-11 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.39fr)] md:items-end lg:pt-16 lg:pb-14">
          <div>
            <p className={editorialLabel}>Software engineer · Brooklyn, NY</p>
            <h1 id="editorial-intro" className="mt-6 font-editorial text-[clamp(4rem,11vw,9.25rem)] leading-[.82] font-medium tracking-[-.065em]">Alex Morgan<span className="text-[#303e99]">.</span></h1>
            <p className="mt-5 max-w-[45ch] text-lg leading-relaxed text-[#434655] sm:text-xl">I build web products from interface to database, with a focus on accessibility, reliable APIs, and developer tooling.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={resumeUrl} download={resumeFile} className={editorialButton} aria-label="Download sample résumé">Download résumé <Icon name="download" size={17} /></a>
              <a href="#experience" className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[#303e99] hover:underline">View experience <Icon name="arrow" size={16} /></a>
            </div>
          </div>
          <aside aria-label="Professional snapshot" className="border border-[#b3bcdf] bg-[#e9ecfb] p-5 md:p-6">
            <div className="flex items-center justify-between border-b border-[#b3bcdf] pb-3"><span className={editorialLabel}>At a glance</span><span className="text-[#303e99]"><Icon name="up" size={17} /></span></div>
            <dl className="mt-4 grid gap-4 text-sm">
              {[['Focus', 'Full-stack engineering'], ['Core stack', 'React · TypeScript · SQL'], ['Availability', 'Open to new roles']].map(([term, definition]) => <div key={term}><dt className="text-[#434655]">{term}</dt><dd className="mt-1 font-bold">{definition}</dd></div>)}
            </dl>
          </aside>
        </section>
        <section id="experience" aria-labelledby="editorial-experience" className="grid gap-6 border-b border-[#c7c8ce] py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
          <div><p className={editorialLabel}>01 / Career</p><h2 id="editorial-experience" className="mt-2 font-editorial text-5xl leading-none">Experience</h2></div>
          <ol className="ml-2 border-l border-[#b3bcdf] pl-6">
            <li className="relative before:absolute before:top-1.5 before:-left-[29px] before:size-2.5 before:rounded-full before:bg-[#303e99]">
              <p className={editorialLabel}>Example role</p>
              <h3 className="mt-1 text-xl font-extrabold">{experience.title} <span className="font-medium text-[#434655]">· {experience.company}</span></h3>
              <p className="mt-2 text-base leading-relaxed text-[#434655]">{experience.summary}</p>
              <ul aria-label="Technical skills" className="mt-4 flex flex-wrap gap-2">{skills.map((skill) => <li className="border border-[#c7c8ce] px-2.5 py-1 text-sm text-[#434655]" key={skill}>{skill}</li>)}</ul>
            </li>
          </ol>
        </section>
        <section id="work" aria-labelledby="editorial-work" className="py-10">
          <p className={editorialLabel}>02 / Portfolio</p>
          <h2 id="editorial-work" className="mt-2 font-editorial text-5xl leading-none">Selected projects</h2>
          <div className="mt-5 border-t border-[#c7c8ce]">
            {projects.map((project, index) => <article key={project.name} className="grid items-center gap-4 border-b border-[#c7c8ce] py-5 sm:grid-cols-[minmax(120px,168px)_1fr_auto] sm:gap-6">
              <div className="max-w-65 overflow-hidden border border-[#c7c8ce]"><ProjectArt theme={project.theme} /></div>
              <div><p className={editorialLabel}>{project.type}</p><h3 className="mt-1 font-editorial text-3xl">{project.name}</h3><p className="text-sm leading-relaxed text-[#434655]">{project.description}</p></div>
              <button onClick={() => onProject(index)} type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-2 justify-self-start text-sm font-bold text-[#303e99] hover:underline" aria-label={`Read project: ${project.name}`}>Read project <Icon name="up" size={16} /></button>
            </article>)}
          </div>
        </section>
        <section id="contact" aria-labelledby="editorial-contact" className="flex flex-wrap items-end justify-between gap-5 border-y border-[#c7c8ce] py-8">
          <div><p className={editorialLabel}>03 / Contact</p><h2 id="editorial-contact" className="mt-2 font-editorial text-5xl leading-none">Let’s connect.</h2><p className="mt-2 text-sm text-[#434655]">Sample email: {email}</p></div>
          <a href={`mailto:${email}`} className={editorialButton}>Email me <Icon name="up" size={16} /></a>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-x-5 py-4 text-sm text-[#434655]"><span>Alex Morgan · Sample portfolio</span><a href="#main" className="inline-flex min-h-11 items-center gap-2 font-bold text-[#303e99] hover:underline">Back to top <Icon name="up" size={16} /></a></footer>
    </div>
  </div>
}

const technicalNotes = [
  { flow: ['Event stream', 'Typed API', 'Dashboard'], tradeoff: 'Aggregating on the server keeps queries and chart logic consistent, but it reduces flexibility for exploring raw events in the browser.', lesson: 'Define time windows and bucket boundaries in one place so charts and headline totals tell the same story.', slug: 'pulseboard' },
  { flow: ['GitHub API', 'Status rules', 'CLI output'], tradeoff: 'Prioritizing a single summary view makes triage faster, but detailed check logs are still best read in GitHub.', lesson: 'Treat missing and pending checks as separate states so an incomplete response never looks like an approval.', slug: 'merge-queue' },
  { flow: ['Task form', 'Prisma model', 'Project board'], tradeoff: 'A small set of shared stages makes the board easier to scan, but offers less flexibility than customizable workflows.', lesson: 'Use the same stage values in the data model and the UI so moving a task cannot leave it outside the board.', slug: 'daymark' },
]
const techLabel = 'font-mono text-sm tracking-[.11em] uppercase text-[#96f0d0]'
const techButton = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-[#96f0d0] px-5 text-sm font-extrabold text-[#0c211c] transition hover:bg-[#c4fae7]'

function Blueprint() {
  return <div className="overflow-hidden rounded-xl border border-[#31463f] bg-[#101f1c]">
    <div className="flex items-center justify-between gap-2 border-b border-[#31463f] px-4 py-3 font-mono text-sm text-[#b8cbc4]"><span>system-map.svg</span><span className="text-[#96f0d0]">FIG. 01</span></div>
    <svg aria-hidden="true" viewBox="0 0 460 235" className="block w-full" fill="none">
      <defs><pattern id="blueprint-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" stroke="#293e37" /></pattern></defs>
      <path fill="url(#blueprint-grid)" d="M0 0h460v235H0z" />
      <g stroke="#72cbb1" strokeWidth="1.4">
        <path d="M230 72v24M230 140v25M89 165v-47h67m148 0h67v47" /><path d="m225 91 5 5 5-5m-10 69 5 5 5-5m-84-52 5 5-5 5m215 37 5 5 5-5m-292 0 5 5 5-5" />
      </g>
      <g stroke="#5f9d8c" fill="#142a24"><rect x="156" y="28" width="148" height="44" rx="5" /><rect x="156" y="96" width="148" height="44" rx="5" /><rect x="23" y="165" width="132" height="39" rx="5" /><rect x="168" y="165" width="124" height="39" rx="5" /><rect x="305" y="165" width="132" height="39" rx="5" /></g>
      <g fill="#bef3e0" textAnchor="middle" fontFamily="monospace" fontSize="13"><text x="230" y="55">Product problem</text><text x="230" y="123">System design</text><text x="89" y="190">Interfaces</text><text x="230" y="190">APIs</text><text x="371" y="190">Data models</text></g>
    </svg>
    <div className="border-t border-[#31463f] px-4 py-3 font-mono text-sm text-[#b8cbc4]">Problem → architecture → implementation</div>
  </div>
}

function EngineeringPortfolio() {
  return <div className="min-h-screen bg-[#101816] text-[#eaf5f0]">
    <div className="mx-auto max-w-[1232px] px-5 sm:px-10 lg:px-14">
      <header className="flex flex-wrap items-center justify-between gap-x-5 border-b border-[#31463f] py-3 font-mono">
        <a href="#main" className="inline-flex min-h-11 items-center gap-3 text-sm font-bold"><span className="grid size-8 place-items-center rounded border border-[#45785f] bg-[#172c24] text-[#96f0d0]">{'>_'}</span> alex.morgan</a>
        <nav aria-label="Main navigation" className="order-3 flex w-full flex-wrap gap-x-5 sm:order-none sm:w-auto">
          {[['Case studies', 'work'], ['Background', 'experience'], ['Contact', 'contact']].map(([label, target]) => <a key={target} href={`#${target}`} className="inline-flex min-h-11 items-center text-sm text-[#b8cbc4] hover:text-[#96f0d0]">{label}</a>)}
        </nav>
        <a href={resumeUrl} download={resumeFile} className="inline-flex min-h-11 items-center gap-2 text-sm text-[#96f0d0] hover:underline" aria-label="Download sample résumé">Résumé <Icon name="download" size={16} /></a>
      </header>
      <main id="main">
        <section aria-labelledby="engineering-intro" className="grid gap-8 border-b border-[#31463f] py-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center lg:gap-14 lg:py-16">
          <div>
            <p className={techLabel}>Alex Morgan / Software engineer</p>
            <h1 id="engineering-intro" className="mt-4 text-[clamp(2.65rem,6vw,5rem)] leading-[.99] font-extrabold tracking-[-.07em]">How I build <span className="block text-[#96f0d0]">software.</span></h1>
            <p className="mt-5 max-w-[43ch] text-base leading-relaxed text-[#b8cbc4] sm:text-lg">A technical look at three projects: the problems they solve, how they’re built, and what I’d carry into the next one.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4"><a href="#work" className={techButton}>Explore case studies <Icon name="arrow" /></a><span className="flex items-center gap-2 font-mono text-sm text-[#b8cbc4]"><span aria-hidden="true" className="size-2 rounded-full bg-[#96f0d0]" /> Open to work</span></div>
          </div>
          <Blueprint />
        </section>
        <section id="work" aria-labelledby="case-study-title" className="grid gap-8 border-b border-[#31463f] py-10 md:grid-cols-[185px_minmax(0,1fr)] lg:gap-12">
          <nav aria-labelledby="case-study-title" className="self-start md:sticky md:top-6">
            <h2 id="case-study-title" className={techLabel}>Case studies</h2>
            <ol className="mt-3 border-l border-[#31463f]">
              {projects.map((project, index) => <li key={project.name}><a href={`#${technicalNotes[index].slug}`} className="flex min-h-11 items-center gap-3 border-l border-transparent px-3 text-sm font-semibold text-[#b8cbc4] hover:border-[#96f0d0] hover:bg-[#182822] hover:text-[#96f0d0]"><span className="font-mono text-[#96f0d0]">0{index + 1}</span>{project.name}</a></li>)}
            </ol>
          </nav>
          <div className="space-y-5">
            {projects.map((project, index) => {
              const notes = technicalNotes[index]
              return <article key={notes.slug} id={notes.slug} className="scroll-mt-5 rounded-xl border border-[#31463f] bg-[#15211e] p-5 target:border-[#96f0d0] sm:p-7" aria-labelledby={`${notes.slug}-title`}>
                <p className={techLabel}>0{index + 1} / {project.type}</p>
                <h3 id={`${notes.slug}-title`} className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{project.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#b8cbc4]">{project.description}</p>
                <ol aria-label="Architecture flow" className="mt-5 grid gap-2 font-mono text-sm sm:grid-cols-3">{notes.flow.map((step, i) => <li key={step} className="flex items-center gap-2 rounded-md border border-[#3c5c51] bg-[#101816] px-3 py-2 text-[#96f0d0]"><span aria-hidden="true">{i === 0 ? '01' : '→'}</span>{step}</li>)}</ol>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[['Problem', project.challenge], ['Architecture', project.approach], ['Trade-off', notes.tradeoff], ['Lesson', notes.lesson]].map(([term, definition]) => <div key={term}><dt className="font-mono text-sm font-medium text-[#96f0d0]">{term}</dt><dd className="mt-1 text-sm leading-relaxed text-[#b8cbc4]">{definition}</dd></div>)}
                </dl>
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">{project.stack.map((item) => <li key={item} className="rounded border border-[#3c5c51] px-2 py-1 font-mono text-xs text-[#d8e9e2]">{item}</li>)}</ul>
              </article>
            })}
          </div>
        </section>
        <div className="grid gap-7 border-b border-[#31463f] py-10 md:grid-cols-2">
          <section id="experience" aria-labelledby="eng-experience"><p className={techLabel}>Background / Example role</p><h2 id="eng-experience" className="mt-2 text-2xl font-extrabold">{experience.title} · {experience.company}</h2><p className="mt-2 text-sm leading-relaxed text-[#b8cbc4]">{experience.summary}</p><p className="mt-3 font-mono text-sm leading-relaxed text-[#96f0d0]">{skills.join(' · ')}</p></section>
          <section id="contact" aria-labelledby="eng-contact"><p className={techLabel}>Contact</p><h2 id="eng-contact" className="mt-2 text-2xl font-extrabold">Let’s talk engineering.</h2><p className="mt-2 text-sm text-[#b8cbc4]">Sample email: {email}</p><a href={`mailto:${email}`} className={`${techButton} mt-4`}>Email me <Icon name="up" size={16} /></a></section>
        </div>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-x-5 py-4 font-mono text-sm text-[#b8cbc4]"><span>Alex Morgan · Sample portfolio</span><a href="#main" className="inline-flex min-h-11 items-center gap-2 text-[#96f0d0] hover:underline">Back to top <Icon name="up" size={16} /></a></footer>
    </div>
  </div>
}

const variants = [
  { id: 'original', label: 'Original' },
  { id: 'editorial', label: 'Editorial résumé' },
  { id: 'engineering', label: 'Engineering case studies' },
]

function App() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])
  const activeProject = selected === null ? null : projects[selected]
  const currentUrl = new URL(window.location.href)
  const variant = variants.find((option) => option.id === currentUrl.searchParams.get('view'))?.id ?? 'original'

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">Skip to content</a>
      <nav aria-label="Portfolio design options" className="border-b border-[#383e49] bg-[#1d222d] text-[#f3f5fa]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-4 px-4 py-1.5 sm:px-10 lg:px-[60px]">
          <span className="font-mono text-sm tracking-wide text-[#d3d9e3]">Design options</span>
          <div className="flex flex-wrap gap-1">
            {variants.map((option) => {
              const url = new URL(currentUrl)
              url.hash = ''
              if (option.id === 'original') url.searchParams.delete('view')
              else url.searchParams.set('view', option.id)
              return <a key={option.id} href={`${url.pathname}${url.search}`} aria-current={variant === option.id ? 'page' : undefined} className={`inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-bold transition sm:px-3.5 ${variant === option.id ? 'bg-[#eff2f8] text-[#1d222d]' : 'hover:bg-[#343d4d]'}`}>{option.label}</a>
            })}
          </div>
        </div>
      </nav>
      {variant === 'editorial' ? <EditorialPortfolio onProject={setSelected} /> : variant === 'engineering' ? <EngineeringPortfolio /> : <OriginalPortfolio onProject={setSelected} />}
      <dialog ref={dialog} onClose={() => setSelected(null)} aria-labelledby="project-dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-xl border border-line bg-paper text-ink shadow-xl backdrop:bg-ink/65">
        {activeProject && <>
          <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-7">
            <div><p className="font-mono text-xs font-semibold tracking-wider text-accent">{activeProject.type} / SAMPLE PROJECT</p><h2 id="project-dialog-title" className="mt-1 text-3xl font-extrabold tracking-tight">{activeProject.name}</h2></div>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close project details" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-line hover:bg-white"><Icon name="close" /></button>
          </div>
          <ProjectArt theme={activeProject.theme} />
          <div className="space-y-4 px-5 py-5 text-sm leading-relaxed text-muted sm:px-7">
            <p>{activeProject.description}</p>
            <div><h3 className="font-bold text-ink">The challenge</h3><p>{activeProject.challenge}</p></div>
            <div><h3 className="font-bold text-ink">The approach</h3><p>{activeProject.approach}</p></div>
            <p><strong className="text-ink">Stack:</strong> {activeProject.stack.join(' · ')}</p>
          </div>
        </>}
      </dialog>
    </>
  )
}

export default App
