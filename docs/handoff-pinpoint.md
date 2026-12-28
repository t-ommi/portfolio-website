# Handoff: Pinpoint project write-up

Use this file to continue the portfolio content work in a new thread. Start by asking the user the questions in "Questions for the user". Don't write Pinpoint content until they answer.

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

- Name: Pinpoint
- Type: `FULL-STACK WEB PROJECT`
- Description: "A full-stack website where users can give feedback on a website’s interface and user experience."
- Nothing else has been confirmed yet.

## Questions for the user

1. **What it does:** How does someone leave feedback on a website's interface? For example, do they click part of the page and leave a pinned comment, or fill in a form?
2. **Who uses it:** Who leaves the feedback, and who reads it, such as designers, developers, or clients?
3. **Context and team:** Was it a personal project, coursework, a hackathon, or a team project? Who was on the team, what did each person do, and which parts did Tommy build? Ask for the year and teammates' GitHub links.
4. **Tech stack:** What did you use for the frontend, backend, database, authentication, and hosting?
5. **Key decisions:** Which technical choices were Tommy's, and why?
6. **Outcome:** What was finished, how was it used, and what feedback or results did it get? What would he improve with more time?
7. **Links and media:** Is there a live demo URL and a repository? Can he share screenshots or a short recording?

## Other open work

- **MABLE:** still a "coming soon" placeholder with no information.
- **Experience section:** NatWest Group (Engineering Intern, Jun–Aug 2026, Edinburgh) and Endeavour Rockets Society (Developer & Scrum Master) haven't been reviewed with Tommy yet.
- **Endeavour Rockets, Scene & Image Recognition, and the portfolio project** still use content from the CV and haven't been confirmed.
- **Technical skills list** comes from the CV and hasn't been confirmed.
