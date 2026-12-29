# Handoff: Pinpoint project write-up

Use this file to continue the portfolio content work in a new thread. The Pinpoint write-up is in place. See "Still open" below for follow-up questions.

## About the user and the site

- Tommy Cheung is studying MEng Computer Science with AI at the University of Southampton. He lives in Glasgow, Scotland, outside term time.
- The portfolio targets **software engineering and ML engineering roles**. After browsing, visitors should **download the CV** or **get in touch**.
- The homepage highlights cloud tools such as AWS, social computing, and full-stack projects.
- The CV in `src/assets/tommy-cheung-cv.pdf` was only a starting point. Tommy's answers override it. Don't replace the PDF unless he asks.

## Working agreement

- Ask as many questions as needed, then ask follow-up questions. Don't invent facts, metrics, roles, or dates.
- Keep **team work** and **Tommy's own contribution** clearly separate, and credit teammates by name when he provides names.
- **NatWest and DYWIDAG:** don't publish specific details or repository links. Both stay high-level placeholders.
- Use plain, specific UK English. Avoid hype, and don't mention prizes or outcomes he didn't report.
- When the code contradicts what Tommy says, ask him which is right. This happened with ResearchRadar's OpenAlex topics: the code listed 7 and he said 25. The answer was that 25 were narrowed to 7.

## Where the content lives

All portfolio content is in `src/App.tsx`:

- `Project`: full project entries. Fields: `slug`, `name`, `type`, `theme` (`peach`, `green`, or `lilac`), `description`, `stack`, `challenge`, `approach`, `repositoryUrl`, `links` (for example, `Try the demo`), `details.focus`, `details.next`, and two optional fields:
  - `video`: `{ src, poster, title, caption }`. Renders a demo recording below the project page header.
  - `sections`: long-form project page sections, `{ heading, intro?, items?: { title?, text }[], links?, wide? }[]`. These replace the four default cards.
- `projectSlides`: carousel slides, keyed by slug. A slide can show illustrated `rows` or a screenshot through `image: { src, alt }`.
- `PlaceholderProject`: a coming-soon entry. **Pinpoint is currently a placeholder**, stored in the `pinpoint` constant.
- `selectedWork`: the three featured homepage projects, currently `[EV Charging Recommender System, pinpoint, researchRadar]`.
- `completedArchive` and `archivePlaceholders`: the project archive lists.
- `researchRadar`: the best example of a complete write-up to follow. It has a video, screenshots, sections, team links, key decisions, a "With more time" section, and the panel Q&A.

## Converting Pinpoint into a full project

1. Add `'pinpoint'` to the `Project['slug']` union.
2. Replace the `pinpoint` placeholder with a `Project` object, remove it from `archivePlaceholders`, and add it to `completedArchive`.
3. Keep it in `selectedWork`, which should reference the new object.
4. Add a `projectSlides.pinpoint` entry. Use screenshots if Tommy provides them, otherwise illustrated `rows`.
5. Store media in `src/assets/pinpoint/`. Convert screenshots to WebP at 1600px wide with `magick`. Compress video with `ffmpeg` using H.264, `-crf 27`, a maximum width of 1600px, and `+faststart`. Remove the audio track only if it's silent, and generate a WebP poster frame.
6. Check the result with `pnpm exec tsc --noEmit`, and run `pnpm build` for larger changes. Don't start a dev server; one is already running.

## Current Pinpoint entry

Pinpoint is now a full `Project` (theme `green`, type `PERSONAL PROJECT · 2026`) with illustrated slides, featured in `selectedWork` and listed in `completedArchive`.

Confirmed by Tommy: reviewers can pin comments to elements, lasso areas, draw arrows, and group selections. Clients and testers leave feedback, and designers and developers read it. It's a personal project he built entirely himself. Repo: https://github.com/t-ommi/Pinpoint. Demo: https://pinpoint.t-cheung.com/

Taken from the repo (README, `docs/deployment.md`, `docs/roadmap.md`, Prisma schema): the stack (Next.js 16, Auth.js, Prisma, Neon PostgreSQL, Vercel, esbuild widget), roles, categories and statuses, anchoring, testing, and the roadmap. The year (2026) comes from the commit dates.

Added from Tommy's second round of answers: key decisions (script tag before the extension; lasso replacing the paint brush), Samad Ali's feedback (which led to the area/lasso tool), plans for more UX testing, and a "Building with AI tools" section (Kiro specs, hooks, MCPs).

Third round: Pinpoint is still in progress (type `2026–PRESENT`). Tommy is fixing the feedback dashboard, which addresses Samad's second point, and will build the browser extension after that. He used the Neon, Vercel, and GitHub MCP servers with Kiro.

Fourth round: added "Why I built it" (to learn full-stack development, and because people asked him to review their portfolios; he didn't know of existing tools), the hardest part (designing how to collect feedback and click on someone else's site), and what he learnt. On AI: Tommy wrote the specs, Kiro implemented most tasks, and he reviewed and fixed them. Don't say he wrote all the code. MCP uses: Neon for production, dev, and test database branches plus preview branches; GitHub for PRs and commits; Vercel for deployment and CI checks.

Still open:
- **Media:** Tommy will send screenshots or a recording later. Use them for the slides and a `video`.
- **Dashboard fix:** Tommy skipped this question. Once the fix is finished, describe what changed in "User feedback".

## Other open work

- **MABLE:** still a "coming soon" placeholder with no information.
- **Experience section:** NatWest Group (Engineering Intern, Jun–Aug 2026, Edinburgh) and Endeavour Rockets Society (Developer & Scrum Master) haven't been reviewed with Tommy yet.
- **Endeavour Rockets, Scene & Image Recognition, and the portfolio project** still use content from the CV and haven't been confirmed.
- **Technical skills list** comes from the CV and hasn't been confirmed.
