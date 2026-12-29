import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, RefObject, SyntheticEvent } from 'react'
import natWestLogo from './assets/natwest-group.png'
import endeavourLogo from './assets/endeavour-rockets.png'
import cvUrl from './assets/tommy-cheung-cv.pdf'
import radarNetworkImage from './assets/research-radar/topic-network.webp'
import radarDeepLearningImage from './assets/research-radar/deep-learning-subtopics.webp'
import radarCryptoImage from './assets/research-radar/crypto-subtopics.webp'
import radarGuideImage from './assets/research-radar/guide.webp'
import radarDemoVideo from './assets/research-radar/demo.mp4'
import radarDemoPoster from './assets/research-radar/demo-poster.webp'

type Project = {
  placeholder?: false
  slug: 'ev-charging-recommender' | 'scene-recognition' | 'endeavour-rockets' | 'portfolio-website' | 'hacktheburgh' | 'pinpoint'
  name: string
  type: string
  theme: string
  description: string
  stack: string[]
  challenge: string
  approach: string
  repositoryUrl?: string
  exampleRepositoryUrl?: string
  links?: { label: string; url: string }[]
  details: { focus: string; next: string }
  video?: { src: string; poster: string; title: string; caption: string }
  // Optional long-form project page content; replaces the four default summary cards.
  sections?: { heading: string; intro?: string; items?: { title?: string; text: string }[]; links?: { label: string; url: string }[]; wide?: boolean }[]
}

const projects: Project[] = [
  {
    slug: 'ev-charging-recommender',
    name: 'EV Charging Recommender System',
    type: 'INDIVIDUAL PROJECT · 2025–2026',
    theme: 'peach',
    description: 'A route planner that finds feasible UK electric vehicle charging routes and learns which trade-offs each driver prefers from the routes they choose.',
    stack: ['Python', 'MongoDB', 'OSRM', 'OpenChargeMap', 'OpenStreetMap', 'NumPy', 'pandas'],
    challenge: 'Most EV route planners only offer generic options such as fastest or shortest. Drivers weigh cost, charging time, distance, and number of stops differently, and a new user has no history to learn from.',
    approach: 'Built a depth-first search that generates feasible charging routes under battery, connector, and amenity constraints, keeps the Pareto-efficient ones, and then learns the driver’s preferences from the routes they pick.',
    repositoryUrl: 'https://github.com/t-ommi/EV-Charging-Recommender-System',
    details: { focus: 'Each route is scored on total distance, charging cost, charging time, and number of stops. An ensemble of 1,000 candidate preference vectors is rewarded or penalised depending on how highly it ranked the route the driver chose.', next: 'Across 100 simulated runs, the preference model reached an RMSE of 0.1231, about 7.2% lower than the OEPE benchmark of 0.1327.' },
    sections: [
      {
        heading: 'The problem',
        intro: 'This was my individual MEng project, supervised by Prof. Enrico Gerding. Planners such as Zapmap, Electroverse, and ChargePoint filter by plug type and charging speed, but their routing choices are limited to options like fastest, shortest distance, or shortest charging time.',
        items: [
          { title: 'Different priorities', text: 'One driver will accept a longer detour to save money, while another will pay more for a shorter stop. A single “best” route doesn’t exist.' },
          { title: 'Cold start', text: 'A new driver has no history, and people often can’t state their own priorities precisely up front.' },
          { title: 'Two datasets', text: 'Charging stations come from OpenChargeMap and nearby amenities from OpenStreetMap, so the two sources had to be combined reliably.' },
        ],
      },
      {
        heading: 'How it works',
        wide: true,
        intro: 'The system is a pipeline from a reusable driver profile to a personalised route.',
        items: [
          { title: '01 · Driver profile', text: 'The driver records fixed constraints once: plug types, battery capacity, range, maximum charging speed, required facilities, state-of-charge limits, and the charge they want on arrival.' },
          { title: '02 · Route generation', text: 'A depth-first search builds routes from origin to destination, adding charging stops only where the battery would otherwise drop below its lower limit.' },
          { title: '03 · Pareto frontier', text: 'Each finished route is compared on distance, cost, charging time, and stops. Only routes that no other route beats on every measure are kept.' },
          { title: '04 · Learning preferences', text: 'The driver picks from a short list of these routes over several rounds, and the system updates its estimate of how much they care about each measure.' },
        ],
      },
      {
        heading: 'Generating feasible routes',
        wide: true,
        intro: 'Charging stations and amenities are stored in local MongoDB collections with geospatial indexes, so the search can query nearby stations without repeated API calls. OSRM calculates the driving distances.',
        items: [
          { title: 'Finding candidates', text: 'From the current position, the search works out how far the car can travel before reaching its lower charge limit, then looks for compatible stations within 10 km of that point on the direct route.' },
          { title: 'Pruning the search', text: 'Stations are skipped if they were already visited, don’t bring the car at least 10% closer to the destination, can’t be reached on the remaining charge, or would make the trip more than 1.4 times the direct route.' },
          { title: 'Charging model', text: 'Charging speed is the lower of the car’s and the station’s maximum. Time and cost come from the energy needed to reach the upper charge limit, with a 1.2× buffer on time and tariff estimates based on charger speed.' },
          { title: 'Amenities', text: 'Each station is tagged with whether a café, toilets, food, or shops are within 1 km, so drivers can require facilities at their stops.' },
        ],
      },
      {
        heading: 'Learning what a driver prefers',
        wide: true,
        intro: 'Preferences are modelled as weights over the four route measures, and a route’s score is the weighted sum of its normalised measures.',
        items: [
          { title: 'Estimators', text: 'The system keeps 1,000 candidate weight vectors sampled from a Dirichlet distribution, so each one is non-negative and sums to 1.' },
          { title: 'Choosing routes to show', text: 'Each round shows five routes: the one the current estimate rates highest, plus four random alternatives to gather more informative feedback.' },
          { title: 'Scoring estimators', text: 'Every estimator ranks the five routes. It is rewarded if it ranked the driver’s choice highly and penalised if it ranked it low, using a running average across rounds.' },
          { title: 'Combining them', text: 'The best-scoring estimators are averaged, weighted by their scores, to produce the system’s current estimate of the driver’s preferences.' },
        ],
      },
      {
        heading: 'Evaluation',
        wide: true,
        intro: 'I evaluated the method in simulation on a 660 km trip from Southampton to Bishopbriggs, which produced 76 Pareto-efficient routes. Each experiment used 10 simulated drivers with known preferences, each run with 10 random seeds over 25 rounds, and changed one setting at a time.',
        items: [
          { title: 'Number of estimators', text: 'More estimators reduced error, with the biggest gain from 100 to 500. Beyond that, improvements were small, so 500 is a good balance of accuracy and speed.' },
          { title: 'Reward scheme', text: 'The four reward schemes I tested performed similarly, so the method isn’t sensitive to how rewards are scaled.' },
          { title: 'Selection method', text: 'Keeping estimators within 5% of the best score gave the fastest, most stable learning. Keeping only the top 10 was the least stable.' },
          { title: 'Benchmark', text: 'Compared with OEPE, an existing method for EV charging preferences, my approach had lower error from the first round and a final RMSE of 0.1231 against 0.1327.' },
        ],
      },
      {
        heading: 'Key decisions',
        items: [
          { title: 'Building on OEPE rather than copying it', text: 'OEPE showed that route choices reveal driver preferences, but it can take many rounds to learn. I kept that idea and combined it with a driver profile so recommendations are feasible from the first round.' },
          { title: 'Treating near-identical routes as the same', text: 'Many routes differed by negligible amounts. A route only counts as better if it improves by at least 1 km, 3 minutes, or £1, which keeps the list of options small and meaningful.' },
        ],
      },
      {
        heading: 'What I’d do differently',
        intro: 'I originally planned a conversational recommender. Route generation turned out to be much harder than expected, because the depth-first search produced a huge number of branches until I added Pareto filtering and progress checks. I reduced the scope so the final system was complete and properly evaluated. Next time, I’d research the hardest component in more depth before committing to the full scope.',
      },
      {
        heading: 'Limitations and next steps',
        wide: true,
        intro: 'The system is a proof of concept tested in simulation. Next steps would be testing it with real drivers, modelling energy use and charging curves more realistically, and adding live charger availability and pricing instead of relying only on community-maintained data.',
      },
    ],
  },
  {
    slug: 'scene-recognition',
    name: 'Scene & Image Recognition',
    type: 'GROUP COURSEWORK · 2025',
    theme: 'green',
    description: 'A computer vision project comparing hand-crafted image features with transfer learning for classifying photos into 15 scene categories.',
    stack: ['Python', 'OpenCV', 'scikit-learn', 'PyTorch', 'MATLAB'],
    challenge: 'Classify photos of scenes such as coasts, kitchens, and city streets into 15 categories, starting from a simple baseline and finding out how much better image representations improve accuracy.',
    approach: 'We built three runs of increasing complexity: a tiny-image nearest-neighbour baseline, a bag-of-visual-words classifier, and a final run where we compared several stronger approaches, including a pretrained vision transformer.',
    repositoryUrl: 'https://github.com/t-ommi/COMP3204-Scene-and-Image-Recognition',
    details: { focus: 'The best hand-crafted approach used dense SIFT features with a spatial pyramid and a linear SVM, which reached 74.3% validation accuracy.', next: 'The final ViT-B/16 model achieved 90.0% validation accuracy, 25.3 percentage points above the Bag-of-Visual-Words baseline.' } ,
    sections: [
      {
        heading: 'The brief',
        intro: 'This was group coursework for COMP3204 Computer Vision at the University of Southampton, completed in a team of four.',
        items: [
          { title: 'Dataset', text: '1,500 labelled training images, 100 for each of 15 scene categories, and 2,985 unlabelled test images.' },
          { title: 'Categories', text: 'Indoor scenes such as bedroom, kitchen, office, and store, and outdoor scenes such as coast, forest, highway, and tall building.' },
          { title: 'Deliverable', text: 'Three separate runs, each submitting a predicted category for every test image.' },
        ],
      },
      {
        heading: 'Why it’s hard',
        intro: 'Several categories look alike. In our validation results, the most common mistakes were bedrooms classed as living rooms, offices classed as kitchens, and open countryside confused with coasts, forests, and mountains.',
      },
      {
        heading: 'Three runs',
        wide: true,
        intro: 'Each run used a richer image representation than the last.',
        items: [
          { title: 'Run 1 · Tiny images', text: 'Each image is centre-cropped to a square, shrunk to a tiny greyscale thumbnail, and normalised. A k-nearest-neighbour classifier compares thumbnails with cosine similarity, with k chosen by stratified five-fold cross-validation.' },
          { title: 'Run 2 · Bag of visual words', text: 'Small 8×8 patches are sampled every 4 pixels and normalised. K-means groups them into a vocabulary of 500 “visual words”, and each image becomes a histogram of those words for a linear SVM.' },
          { title: 'Run 3 · Stronger features', text: 'We tried several approaches, including dense SIFT with a spatial pyramid, HOG features in MATLAB, and a pretrained vision transformer, and submitted the most accurate.' },
        ],
      },
      {
        heading: 'Run 3 approaches',
        wide: true,
        intro: 'We compared three approaches for the final run:',
        items: [
          { title: 'Dense SIFT and spatial pyramid', text: 'SIFT descriptors on a dense grid were grouped into 500 visual words, with histograms for the whole image and each quarter. A chi-squared kernel approximation and a linear SVM, tuned by grid search, reached 74.3% validation accuracy.' },
          { title: 'HOG in MATLAB', text: 'Histogram of oriented gradients features from VLFeat, standardised and reduced with PCA to keep 99.8% of the variance, then classified with a polynomial-kernel SVM.' },
          { title: 'Vision transformer', text: 'A ViT-B/16 pretrained on ImageNet, with its backbone frozen and a new classification layer trained for 50 epochs. It reached 90.0% validation accuracy and was our final submission.' },
        ],
      },
      {
        heading: 'Key decisions',
        items: [
          { title: 'Cosine similarity for tiny images', text: 'Normalising each thumbnail to zero mean and unit length removes differences in overall brightness and contrast, so the classifier compares the layout of the scene rather than how bright the photo is.' },
          { title: 'Freezing the transformer', text: 'With only 100 images per category, we trained just the final classification layer and kept the pretrained features, which reduced the risk of overfitting and made training much faster.' },
        ],
      },
      {
        heading: 'What we learnt',
        intro: 'Moving from raw pixels to local features to pretrained deep features showed how much the image representation matters. The same simple classifiers performed far better once the features captured the structure of a scene.',
      },
    ],
  },
  { slug: 'endeavour-rockets', name: 'Endeavour Rockets Website', type: 'SOCIETY PROJECT · 2026–PRESENT', theme: 'lilac', description: 'A replacement full-stack website for Endeavour Rockets Society, currently in development.', stack: ['Next.js', 'Node.js', 'TypeScript', 'Sanity', 'Vercel'], challenge: 'Build a replacement site from scratch and incorporate feedback from society stakeholders before launch.', approach: 'Own backend and API development, Sanity content management integration, and production deployment preparation.', repositoryUrl: 'https://github.com/t-ommi/endeavour-rockets-website', details: { focus: 'Lead a three-person team as Scrum Master, setting sprint priorities, assigning technical ownership, and running stakeholder demos.', next: 'The site is in development. Stakeholder feedback from demos informs each sprint ahead of launch.' } },
]

const portfolioProject: Project = {
  slug: 'portfolio-website',
  name: 'Software Engineering Portfolio',
  type: 'PERSONAL WEBSITE',
  theme: 'peach',
  description: 'This website brings together my software projects, engineering experience, CV, and contact links.',
  stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  challenge: 'Help recruiters quickly find the most relevant work while giving them a way to explore individual projects in more detail.',
  approach: 'Pair a featured project grid with an archive, quick previews, and shareable project pages.',
  details: {
    focus: 'The site shares project data across views and reuses the same image carousel for featured cards, previews, and detail pages.',
    next: 'The portfolio is available to browse now and runs without a backend.',
  },
  links: [{ label: 'Visit portfolio', url: './' }],
  repositoryUrl: 'https://github.com/t-ommi/portfolio-website',
}

const researchRadar: Project = {
  slug: 'hacktheburgh',
  name: 'ResearchRadar',
  type: 'HACKTHEBURGH 2026 · 24-HOUR HACKATHON',
  theme: 'lilac',
  description: 'A map of quantitative finance research that shows which topics are growing, which are fading, and how they connect.',
  stack: ['Python', 'OpenAlex', 'SPECTER2', 'scikit-learn', 'Gemini', 'D3.js'],
  challenge: 'We took on two sponsor challenges: HRT’s Best Use of Data for Predictions and Decision Making, and G-Research’s Make the Invisible Visible. We wanted to show which areas of quantitative finance research are growing and how they connect.',
  approach: 'Haziq Mazuir, Samad Ali, and I built the models and backend. Jeannie Leung led the frontend and the presentation. I collected papers from OpenAlex, turned each title and abstract into a vector, grouped the vectors into topics, and generated keyword labels that the team used as a starting point for naming each topic.',
  repositoryUrl: 'https://github.com/haziqrm/ResearchRadar',
  links: [{ label: 'Try the demo', url: 'https://researchradar.t-cheung.com/' }],
  details: {
    focus: 'I reduced 768-dimensional SPECTER2 vectors to 50 dimensions with PCA, grouped them with a Gaussian mixture model, and used class-based TF-IDF to suggest keywords for each group.',
    next: 'All features were working by the end of the hackathon and were demonstrated to the judging panel. I answered most of the panel’s technical questions.',
  },
  video: {
    src: radarDemoVideo,
    poster: radarDemoPoster,
    title: 'ResearchRadar demo recording',
    caption: 'A short walkthrough of the live site: the topic network, the timeline, and the subtopics inside a topic.',
  },
  sections: [
    {
      heading: 'The challenge',
      intro: 'We built ResearchRadar in 24 hours at HackTheBurgh 2026 for two sponsor challenges:',
      items: [
        { title: 'HRT', text: 'Best Use of Data for Predictions and Decision Making.' },
        { title: 'G-Research', text: 'Make the Invisible Visible.' },
        { title: 'Why quant research', text: 'We wanted to show which areas of quantitative finance research are growing and how they connect. We thought this could help quantitative trading firms such as HRT and G-Research.' },
      ],
      links: [{ label: 'HackTheBurgh', url: 'https://hacktheburgh.com/' }],
    },
    {
      heading: 'The team',
      intro: 'I built ResearchRadar with Haziq Mazuir, Samad Ali, and Jeannie Leung.',
      items: [
        { title: 'Models and backend', text: 'Haziq Mazuir, Samad Ali, and I built the data pipeline, models, and backend.' },
        { title: 'Frontend and presentation', text: 'Jeannie Leung led the frontend, with help from the rest of us, and was our main presenter.' },
        { title: 'Status', text: 'All features were working by the end of the hackathon and were demonstrated to the judging panel.' },
      ],
      links: [
        { label: 'Haziq Mazuir on GitHub', url: 'https://github.com/haziqrm' },
        { label: 'Samad Ali on GitHub', url: 'https://github.com/samad-a' },
        { label: 'Jeannie Leung on GitHub', url: 'https://github.com/JeannieLeung' },
      ],
    },
    {
      heading: 'What we built',
      wide: true,
      intro: 'ResearchRadar uses two kinds of topics. We hand-picked 25 OpenAlex topics, then narrowed them down to 7 to decide which papers to collect. That gave us 10,232 papers published from 2000 to 2026. ResearchRadar then grouped those papers into 25 topics of its own. It also tracks recent papers from arXiv’s quantitative finance feed.',
      items: [
        { title: 'Topic map', text: 'Each circle is a research topic sized by its number of papers. Lines connect topics whose papers cite the same earlier work, and a timeline shows topics growing and shrinking by year or month.' },
        { title: 'Inside a topic', text: 'Selecting a topic opens its subtopics as clusters of papers, with citations between them and suggested reading.' },
        { title: 'Growth forecast', text: 'A ridge regression ranks topics by how much their share of papers is likely to grow over the next three years. In walk-forward tests from 2010 to 2022, its rank correlation with actual growth was 0.30. Because that was not a statistically significant improvement over past growth alone, the site presents the forecast as exploratory.' },
        { title: 'Fad check', text: 'A chart of each topic’s share of papers over time makes booms and fades easy to spot.' },
        { title: 'Live arXiv tagging', text: 'Gemini assigns new arXiv papers to existing topics. In a hand-checked sample, it tagged 46 of 50 papers correctly.' },
        { title: 'Research briefing', text: 'A short written and audio summary highlights which topics are changing.' },
      ],
    },
    {
      heading: 'My contribution',
      wide: true,
      intro: 'I built the part of the pipeline that turned papers into topics:',
      items: [
        { title: '01 · Collect', text: 'Fetched papers from our 7 selected OpenAlex topics, such as Stock Market Forecasting Methods and Financial Risk and Volatility Modeling, keeping English-language articles, preprints, and reviews that had abstracts.' },
        { title: '02 · Embed', text: 'Used SPECTER2, a model pre-trained on scientific papers, to turn each title and abstract into a 768-dimensional vector.' },
        { title: '03 · Group', text: 'Reduced the vectors to 50 dimensions with PCA, then used a Gaussian mixture model to group papers into 25 topics.' },
        { title: '04 · Label', text: 'Used class-based TF-IDF to pick the top four words that were common within each group but distinctive compared with the other groups. The team used these words as a starting point to name each topic by hand, such as “Deep learning and LLM forecasting”.' },
      ],
    },
    {
      heading: 'Key decisions',
      items: [
        { title: 'SPECTER2 for embeddings', text: 'I chose SPECTER2, an open-source model from the Allen Institute for AI, because it was trained specifically to produce embeddings for scientific papers.' },
        { title: 'GMM over k-means', text: 'A Gaussian mixture model performs soft clustering, giving each paper a probability of belonging to each topic. That suits research papers, which often span more than one area, better than k-means’ single hard assignment.' },
      ],
    },
    {
      heading: 'With more time',
      intro: 'I’d expand the set of OpenAlex topics we collected papers from. Within 24 hours, we decided that around 10,000 papers was enough for a minimum viable product, which let us focus on getting every feature working for the demo.',
    },
    {
      heading: 'Presenting to the panel',
      wide: true,
      intro: 'At the end of the hackathon, we presented ResearchRadar to a judging panel, explained the reasoning behind our approach, demonstrated the working site, and answered questions. I answered most of the technical questions.',
      items: [
        { title: 'Question', text: 'How did you group the papers, and how did you name each group?' },
        { title: 'My answer', text: 'Once each paper had a vector, we used PCA to reduce it from 768 to 50 dimensions and grouped the reduced vectors with a Gaussian mixture model. We then used class-based TF-IDF to pick the top four words that were common in each group but distinctive compared with the other groups, and used those words as a starting point for naming each topic.' },
      ],
    },
  ],
}

type PlaceholderProject = Pick<Project, 'name' | 'type' | 'description'> & { slug: string; placeholder: true; note?: string }
const privateProjectNote = 'Implementation details and source code aren’t available publicly.'
const pinpoint: Project = {
  slug: 'pinpoint',
  name: 'Pinpoint',
  type: 'PERSONAL PROJECT · 2026–PRESENT',
  theme: 'green',
  description: 'A full-stack website where users can give feedback on a website’s interface and user experience.',
  stack: ['Next.js', 'TypeScript', 'Auth.js', 'Prisma', 'PostgreSQL', 'Vercel'],
  challenge: 'People often asked me to review their portfolio websites. Feedback on a website’s interface is easiest to act on when it points to the exact part of the page it’s about. Pinpoint lets clients and testers leave feedback directly on a live site, so designers and developers can see what each comment refers to.',
  approach: 'I built Pinpoint on my own, writing the specs and using Kiro, an AI coding tool, to implement them. It has a Next.js app for the dashboard, API, and review workspace, plus a widget that site owners add with a single script tag. Both share an annotation package.',
  repositoryUrl: 'https://github.com/t-ommi/Pinpoint',
  links: [{ label: 'Try the demo', url: 'https://pinpoint.t-cheung.com/' }],
  details: {
    focus: 'Reviewers can pin a comment to an element, lasso an area of the page, draw arrows, and group several selections into one piece of feedback.',
    next: 'The first version is live, and I’m still working on it. I’m currently improving the feedback dashboard, and I’ll build a browser extension after that so reviewers can annotate sites that haven’t installed the widget.',
  },
  sections: [
    {
      heading: 'What it does',
      wide: true,
      intro: 'Reviewers turn on review mode on a live website, mark what they want to comment on, and write their feedback. Each comment stays attached to the part of the page it refers to.',
      items: [
        { title: 'Pin an element', text: 'Click any element on the page, such as a button or a heading, to leave a comment pinned to it.' },
        { title: 'Lasso an area', text: 'Draw a freehand outline around part of the page when the feedback covers more than one element.' },
        { title: 'Arrows and groups', text: 'Draw arrows to point at exactly what the comment is about, or combine several pins, areas, and arrows into one piece of feedback. Each one is numbered on the page.' },
        { title: 'Triage', text: 'Each piece of feedback has a category, such as Bug, Design, or Accessibility, and a status of Open, In progress, or Resolved. The team can reply in a thread.' },
      ],
    },
    {
      heading: 'Why I built it',
      wide: true,
      intro: 'I started Pinpoint to learn full-stack development. People often asked me to review their portfolio websites and frontends, so I wanted an intuitive way to leave that feedback directly on the page. I wasn’t aware of existing tools for this when I started.',
      items: [
        { title: 'Reviewers', text: 'Clients and testers leave feedback on the site.' },
        { title: 'Project teams', text: 'Designers and developers read and triage the feedback in the dashboard.' },
        { title: 'Roles', text: 'Each project has an Owner, Members, and Reviewers. The Owner invites people by sharing an invite link.' },
      ],
    },
    {
      heading: 'How it works',
      wide: true,
      intro: 'Pinpoint is a monorepo with four main parts:',
      items: [
        { title: '01 · Widget', text: 'Site owners paste one script tag into their pages. The widget only runs on origins the project allows, and the build fails if the bundle exceeds 150 KB gzipped.' },
        { title: '02 · Review workspace', text: 'The dashboard can show the site next to its feedback list, with desktop, tablet, and mobile sizes. If a site doesn’t allow itself to be embedded, the dashboard offers to open it in a new tab, where the widget still works.' },
        { title: '03 · Anchoring', text: 'Each comment records several clues about its element, including a CSS selector, stable attributes, and a text excerpt. When the page changes, Pinpoint only reattaches a comment if exactly one element matches. Otherwise, it marks the comment as unlocated instead of guessing.' },
        { title: '04 · Data and hosting', text: 'Auth.js handles sign-in, and Prisma stores data in PostgreSQL on Neon. The app is deployed on Vercel, and database migrations run before each new version is built.' },
      ],
    },
    {
      heading: 'Key decisions',
      intro: 'The hardest part was designing how reviewers would give feedback and how they would click on parts of someone else’s website.',
      items: [
        { title: 'Script tag before a browser extension', text: 'I started with a script tag that site owners install, because I wanted the annotation tool to work as intended, without bugs, and to feel good to use before extending it. A browser extension would allow reviews of third-party websites, and it can reuse the same annotation package.' },
        { title: 'Lasso over a paint brush', text: 'The area tool first had reviewers paint over a region with a round brush. I didn’t like having to fill an area in, so I replaced the brush with a lasso: reviewers draw a loop, and everything inside it is selected.' },
      ],
    },
    {
      heading: 'User feedback',
      intro: 'My friend Samad Ali tried Pinpoint and gave me two main pieces of feedback:',
      items: [
        { title: 'Selecting more than elements', text: 'Review mode only let reviewers select whole elements. Someone might want to comment on whitespace, which they can’t click on, or on a very specific part of an element. This feedback led to the area tool, which became the lasso.' },
        { title: 'Seeing what feedback refers to', text: 'A feedback item didn’t show which element it was about until he opened the site and found where the item was located. I’m addressing this as part of my current work on the feedback dashboard.' },
      ],
      links: [{ label: 'Samad Ali on GitHub', url: 'https://github.com/samad-a' }],
    },
    {
      heading: 'Building with AI tools',
      wide: true,
      intro: 'I used Kiro, an AI coding tool, for spec-driven development. I wrote the specs, Kiro implemented most of the tasks, and I reviewed and fixed the results.',
      items: [
        { title: 'Specs', text: 'I wrote requirements, design, and task documents for each feature, such as the MVP, the annotation tools, and the lasso.' },
        { title: 'Hooks', text: 'A hook commits the files changed by each spec task when it finishes, without pushing.' },
        { title: 'Neon MCP', text: 'Created and managed the databases: production, development, and test branches, plus a preview branch for each Git branch.' },
        { title: 'GitHub and Vercel MCPs', text: 'GitHub for pull requests and commits, and Vercel for deployments and CI checks.' },
      ],
    },
    {
      heading: 'What I learnt',
      intro: 'Spec-driven development, and how each part of a full-stack project fits together, from the database and API to the dashboard and the widget. I also learnt how to work with MCP servers and agent hooks.',
    },
    {
      heading: 'Testing',
      intro: 'The project has unit and property-based tests with Vitest and fast-check, database tests against a separate database, and a Playwright acceptance suite that includes accessibility checks with axe.',
    },
    {
      heading: 'Planned next',
      wide: true,
      intro: 'I’m currently improving the feedback dashboard, and I plan to run more UX testing with other users. After that, I’ll build a Chrome and Edge extension for sites without the widget. The roadmap also includes real-time updates to replace polling, email invites and password resets, and GitHub and Jira integrations.',
    },
  ],

}
const archivePlaceholders: PlaceholderProject[] = [
  { slug: 'natwest-compliance', name: 'NatWest Compliance Automation', type: 'ENGINEERING INTERNSHIP · 2026', description: 'Worked on automating part of a cloud compliance review process during my engineering internship at NatWest Group.', placeholder: true, note: privateProjectNote },
  { slug: 'dywidag', name: 'DYWIDAG', type: 'PRIVATE PROJECT', description: privateProjectNote, placeholder: true, note: privateProjectNote },
  { slug: 'mable', name: 'MABLE', type: 'COMING SOON', description: 'Project details coming soon.', placeholder: true },
]
const selectedWork = [projects[0], pinpoint, researchRadar]
const completedArchive = [...projects, pinpoint, researchRadar, portfolioProject]
const archiveProjects: (Project | PlaceholderProject)[] = [...completedArchive, ...archivePlaceholders]
const archiveCount = archiveProjects.length

const skills = ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS', 'React', 'Next.js', 'Node.js', 'Scikit-learn', 'NumPy', 'MongoDB', 'AWS', 'Git/GitHub', 'Docker', 'GNU/Linux', 'Jira', 'Vercel']
const name = 'Tommy Cheung'
const email = 'important+application@t-cheung.com'
const profile = 'I’m studying MEng Computer Science with AI at the University of Southampton. My work spans full-stack development, social computing, and cloud tools like AWS.'
const experience = [{
  projectSlug: 'natwest-compliance',
  logoInitials: 'NW',
  logo: natWestLogo,
  title: 'Engineering Intern',
  company: 'NatWest Group',
  period: 'Jun–Aug 2026',
  summary: 'Helped make cloud compliance reviews faster and easier to follow.',
  scope: 'During my engineering internship in Edinburgh, I worked on cloud compliance automation.',
  highlights: [
    'Reduced the amount of manual checking involved in a review.',
    'Made it easier for reviewers to see which findings needed attention first and share them for follow-up.',
  ],
}, {
  projectSlug: 'endeavour-rockets',
  logoInitials: 'ER',
  logo: endeavourLogo,
  title: 'Developer & Scrum Master',
  company: 'Endeavour Rockets Society',
  period: '2026–Present · Society role',
  summary: 'Lead a three-person team building the society’s replacement website.',
  scope: 'As Scrum Master, I lead sprint planning and keep the three-person team and society stakeholders aligned ahead of launch.',
  highlights: [
    'Facilitate Scrum meetings to agree sprint priorities and clarify who owns each piece of work.',
    'Lead demos for society stakeholders and bring their feedback into the next sprint.',
  ],
}]
const profileLinks = [
  { label: 'GitHub', url: 'https://github.com/t-ommi' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tommy-cheung-b95464243' },
] as const
const cvFile = 'tommy-cheung-cv.pdf'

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

function ProfileLogo({ brand }: { brand: (typeof profileLinks)[number]['label'] }) {
  return brand === 'GitHub' ? (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="shrink-0">
      <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"/>
    </svg>
  ) : (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm5.1 20V9H3.7v11h3.4ZM5.4 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM20.4 20v-6c0-3.3-.7-5.2-4.1-5.2-1.6 0-2.6.8-3.1 1.6h-.1V9H9.9v11h3.4v-5.4c0-1.4.3-2.8 2-2.8s1.7 1.6 1.7 2.9V20h3.4Z"/>
    </svg>
  )
}

function ProfileLinks() {
  return profileLinks.map(({ label, url }) => (
    <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={`${secondary} px-3`}>
      <ProfileLogo brand={label} /> {label} <Icon name="up" size={16} /><span className="sr-only"> profile (opens in a new tab)</span>
    </a>
  ))
}

function CodeWindow() {
  return <div className="relative mx-auto w-full max-w-[488px] lg:mr-3 lg:ml-auto lg:max-w-none">
    <div aria-hidden="true" className="absolute -inset-x-3 -inset-y-9 hidden bg-[radial-gradient(#d9d2c6_1px,transparent_1px)] [mask-image:linear-gradient(to_right,transparent,black_20%,black_85%,transparent)] [background-size:15px_15px] sm:block" />
    <div className="relative overflow-hidden rounded-xl border border-[#35322f] bg-[#221f1e] font-mono text-[#f9eee4] shadow-[7px_8px_0_#e4d9ca]">
      <div className="flex h-11 items-center gap-2 border-b border-[#514843] bg-[#302a27] px-4 text-xs">
        {['#ff835f', '#ffd17c', '#a9c495'].map((color) => <span key={color} className="size-2.5 rounded-full" style={{ background: color }} />)}
        <span className="ml-auto text-[#ddd0c7]">tommy.ts</span>
      </div>
      <div className="overflow-x-auto py-5 text-xs leading-[2] sm:text-sm sm:leading-[1.95] wide:py-7 wide:text-base">
        {[
          <><span className="text-[#f5a182]">const</span> developer = {'{'}</>,
          <>  name: <span className="text-[#c4dbad]">'{name}'</span>,</>,
          <>  degree: <span className="text-[#c4dbad]">'MEng Computer Science with AI'</span>,</>,
          <>  university: <span className="text-[#c4dbad]">'Southampton'</span>,</>,
          <>  interests: [</>,
          <>    <span className="text-[#c4dbad]">'Formula 1'</span>,</>,
          <>    <span className="text-[#c4dbad]">'table tennis'</span>,</>,
          <>    <span className="text-[#c4dbad]">'hiking and photography'</span></>,
          <>  ],</>,
          <>  available: <span className="text-[#f5a182]">true</span></>,
          <>{'}'};</>,
        ].map((line, i) => <div key={i} className="flex whitespace-pre px-3 sm:px-4"><span aria-hidden="true" className="mr-3 w-5 shrink-0 select-none text-right text-[#b6a69c] sm:mr-5">{i + 1}</span><code>{line}</code></div>)}
      </div>
      <div className="flex h-8 items-center justify-between border-t border-[#514843] bg-[#302a27] px-4 text-xs text-[#ddd0c7]"><span>⌘ &nbsp; portfolio / main</span><span>TypeScript</span></div>
    </div>
  </div>
}

type ProjectSlide = {
  title: string
  caption: string
  rows?: [string, string][]
  image?: { src: string; alt: string }
}

const projectSlides: Record<Project['slug'], ProjectSlide[]> = {
  'ev-charging-recommender': [
    { title: 'Find charging stops', caption: 'Identify critical battery states and search for candidate charging stations along a UK route.', rows: [['Routing', 'OSRM'], ['Search', 'Depth-first'], ['Candidates', 'Up to 50 per search']] },
    { title: 'Check route constraints', caption: 'Filter charging options by plug compatibility, speed, price, amenities, battery charge, and detour distance.', rows: [['Battery', 'State of charge'], ['Connector', 'Plug compatibility'], ['Detour', 'Route deviation']] },
    { title: 'Learn driver preferences', caption: 'Compare the preference model against the OEPE benchmark across 100 simulated runs.', rows: [['Simulated runs', '100'], ['Model RMSE', '0.1231'], ['OEPE RMSE', '0.1327']] },
  ],
  'scene-recognition': [
    { title: 'Prepare scene images', caption: 'Centre-crop and resize images, then normalise intensity and feature vectors for classification.', rows: [['Scene classes', '15'], ['Tiny image size', '16 × 16'], ['Vectors', 'L2-normalised']] },
    { title: 'Test the tiny-image baseline', caption: 'Evaluate the nearest-neighbour classifier with cosine similarity and five-fold cross-validation.', rows: [['Neighbours', '5'], ['Validation folds', '5'], ['Mean accuracy', '22.1%']] },
    { title: 'Compare models', caption: 'The final vision transformer outperformed the Bag-of-Visual-Words baseline.', rows: [['Bag of Visual Words', '64.67%'], ['ViT-B/16', '90.0%'], ['Difference', '25.3 pp']] },
  ],
  'endeavour-rockets': [
    { title: 'Build the replacement site', caption: 'Develop the society’s website from scratch with Next.js, Node.js, and TypeScript.', rows: [['Frontend', 'Next.js'], ['Backend', 'Node.js'], ['Language', 'TypeScript']] },
    { title: 'Connect content and deployment', caption: 'Integrate Sanity for content management and prepare the site for deployment on Vercel.', rows: [['Content management', 'Sanity'], ['Deployment', 'Vercel'], ['Status', 'In development']] },
    { title: 'Run the sprint cycle', caption: 'Set priorities for the three-person team and take feedback from stakeholder demos into the next sprint.', rows: [['Team', '3 developers'], ['Role', 'Scrum Master'], ['Feedback', 'Stakeholder demos']] },
  ],
  'portfolio-website': [
    { title: 'Browse selected work', caption: 'The homepage pairs featured project cards with experience and technical skills.', rows: [['Projects', 'Featured grid'], ['Experience', 'Role details'], ['Navigation', 'Sticky header']] },
    { title: 'Explore a project', caption: 'Open a quick preview or go to a dedicated page for more context and an illustrated walkthrough.', rows: [['Preview', 'Further information'], ['Full page', 'View project'], ['Walkthrough', 'Image carousel']] },
    { title: 'Find contact details', caption: 'Download the CV or get in touch through the links on the homepage.', rows: [['CV', 'Download'], ['Profiles', 'GitHub and LinkedIn'], ['Contact', 'Email']] },
  ],
  'pinpoint': [
    { title: 'Install the widget', caption: 'Site owners add one script tag to their pages and list the origins where the widget is allowed to run.', rows: [['Install', 'One script tag'], ['Access', 'Allowed origins'], ['Bundle limit', '150 KB gzipped']] },
    { title: 'Mark up the page', caption: 'Reviewers pin comments to elements, lasso areas, draw arrows, and group several selections into one piece of feedback.', rows: [['Element', 'Click to pin'], ['Area', 'Freehand lasso'], ['Markup', 'Arrows and groups']] },
    { title: 'Triage the feedback', caption: 'Designers and developers sort feedback by category and status in the dashboard and reply in threads.', rows: [['Status', 'Open → Resolved'], ['Categories', 'Bug, Design, and more'], ['Roles', 'Owner, Member, Reviewer']] },
  ],
  'hacktheburgh': [
    { title: 'Research topic network', caption: 'The eight largest topics. Colour shows how crowded each topic is compared with its usual share of papers, and dashed rings mark topics predicted to grow.', image: { src: radarNetworkImage, alt: 'ResearchRadar topic network showing eight research topics connected by shared citations, with Deep learning and LLM forecasting and Crypto, COVID and spillovers highlighted as crowded.' } },
    { title: 'Inside a topic', caption: 'Deep learning and LLM forecasting split into subtopics. Each dot is a paper, and similar papers sit together.', image: { src: radarDeepLearningImage, alt: 'Subtopic clusters for Deep learning and LLM forecasting, including LSTM stock forecasting and reinforcement-learning trading, with a ranked subtopic list.' } },
    { title: 'Citations between subtopics', caption: 'Arrows show which subtopics build on each other, and ringed papers are suggested reading.', image: { src: radarCryptoImage, alt: 'Subtopic clusters for Crypto, COVID and spillovers, with citation arrows between global shocks, political events, and policy uncertainty subtopics.' } },
    { title: 'Built-in guide', caption: 'The guide explains how to read the map and how each claim was tested against simple baselines.', image: { src: radarGuideImage, alt: 'ResearchRadar guide panel explaining circle size, shared-citation lines, crowding colours, predicted-growth rings, and hypothesis test results.' } },
  ],
}

function ProjectArt({ theme, slide }: { theme: string; slide?: ProjectSlide }) {
  if (slide?.image) return <img src={slide.image.src} alt={slide.image.alt} className="block aspect-[360/174] h-auto w-full bg-[#f2e6d3] object-cover object-left-top" />
  const colors = theme === 'peach' ? ['#f3d3c2', '#fff7f0', '#e97851'] : theme === 'green' ? ['#dce7d2', '#242924', '#a5cc9a'] : ['#e5dff5', '#fffcff', '#a48adb']
  const dark = theme === 'green'
  return <svg viewBox="0 0 360 174" aria-hidden="true" className="block h-auto w-full" fill="none">
    <rect width="360" height="174" fill={colors[0]} />
    <svg x="48" y="22" width="264" height="164" viewBox="0 0 264 164">
      <rect x="4" y="5" width="259" height="157" rx="9" fill="#28211e" opacity=".13" />
      <rect x=".5" y=".5" width="258" height="155" rx="8" fill={colors[1]} stroke="#28211e" />
      <path d="M1 25h257" stroke={theme === 'green' ? '#515e50' : '#d7c9c2'} />
      {[13, 22, 31].map((x) => <circle key={x} cx={x} cy="13" r="2.5" fill={colors[2]} />)}
      {slide?.rows ? <g fontFamily={dark ? 'monospace' : 'sans-serif'} fill={dark ? '#e7eedf' : '#28211e'}>
        <text x="16" y="47" fontSize="12" fontWeight="700">{slide.title}</text>
        {slide.rows.map(([label, value], index) => (
          <g key={label} transform={`translate(0 ${55 + index * 26})`}>
            <rect x="14" y="0" width="231" height="22" rx="4" fill={dark ? '#303830' : '#fffdfb'} stroke={dark ? '#515e50' : '#d7c9c2'} />
            <text x="21" y="14" fontSize="9">{label}</text>
            <text x="236" y="14" textAnchor="end" fontSize="9" fontWeight="700" fill={dark ? colors[2] : '#514238'}>{value}</text>
          </g>
        ))}
      </g> : theme === 'green' ? <>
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

function ProjectCarousel({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [position, setPosition] = useState(0)
  const [recentlyChanged, setRecentlyChanged] = useState(false)
  const dotsTimer = useRef<number | undefined>(undefined)
  const slides = projectSlides[project.slug]
  const slide = slides[position]
  useEffect(() => () => window.clearTimeout(dotsTimer.current), [])
  const selectSlide = (index: number) => {
    if (index === position) return
    setPosition(index)
    if (!compact) return
    setRecentlyChanged(true)
    window.clearTimeout(dotsTimer.current)
    dotsTimer.current = window.setTimeout(() => setRecentlyChanged(false), 2500)
  }
  const move = (direction: number) => selectSlide((position + direction + slides.length) % slides.length)
  const control = `grid size-11 shrink-0 cursor-pointer place-items-center text-ink ${compact ? 'pointer-events-auto relative rounded-full bg-paper/75 transition-opacity hover:bg-paper hover:opacity-100 focus-visible:opacity-100 after:absolute after:-inset-2 [@media(hover:hover)]:opacity-0' : 'rounded-md border border-line bg-paper hover:border-ink hover:bg-white'}`

  return (
    <figure aria-label={`${project.name} walkthrough`} className={`min-w-0 overflow-hidden border-line bg-[#f9f2e8] ${compact ? 'relative border-b' : 'rounded-xl border'}`}>
      <ProjectArt theme={project.theme} slide={slide} />
      <figcaption className={compact ? undefined : 'border-t border-line px-4 py-3'}>
        <div aria-live="polite" aria-atomic="true" className={compact ? 'sr-only' : 'min-h-24'}>
          <p className="font-mono text-xs font-medium tracking-wide text-accent">{slide.image ? 'SCREENSHOT' : 'ILLUSTRATED WALKTHROUGH'} · {position + 1} / {slides.length}</p>
          <p className="mt-1 text-base font-extrabold">{slide.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{slide.caption}</p>
        </div>
        <div className={`flex items-center justify-between ${compact ? 'pointer-events-none absolute inset-1' : 'gap-2'}`}>
          <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous screenshot"><span className="rotate-180"><Icon name="arrow" size={16} /></span></button>
          <div role="group" aria-label="Select screenshot" className={`flex items-center justify-center ${compact ? 'relative isolate self-end transition-opacity before:absolute before:inset-x-3 before:top-1/2 before:-z-10 before:h-5 before:-translate-y-1/2 before:rounded-full before:bg-paper/80' : 'gap-1'} ${compact && !recentlyChanged ? 'opacity-0 has-[:focus-visible]:opacity-100 [&:not(:has(:focus-visible))_button]:pointer-events-none' : ''}`}>
            {slides.map((item, index) => (
              <button key={item.title} type="button" onClick={() => selectSlide(index)} aria-label={`Screenshot ${index + 1}: ${item.title}`} aria-current={index === position ? 'step' : undefined} className="pointer-events-auto grid size-11 shrink-0 cursor-pointer place-items-center rounded-md">
                <span aria-hidden="true" className={`h-2 rounded-full transition-[width,background-color] ${index === position ? 'w-5 bg-accent' : 'w-2 bg-muted'}`} />
              </button>
            ))}
          </div>
          <button type="button" className={control} onClick={() => move(1)} aria-label="Next screenshot"><Icon name="arrow" size={16} /></button>
        </div>
      </figcaption>
    </figure>
  )
}

function TechTags({ stack, className = '' }: { stack: string[]; className?: string }) {
  return <ul aria-label="Technologies" className={`flex flex-wrap gap-1.5 ${className}`}>{stack.map((item) => <li key={item} className="rounded border border-line bg-[#f4efe7] px-2 py-1 font-mono text-xs text-muted">{item}</li>)}</ul>
}

function getRepositoryLink(project: Pick<Project, 'repositoryUrl' | 'exampleRepositoryUrl'>) {
  if (project.repositoryUrl) return { label: 'GitHub repo', url: project.repositoryUrl }
  if (project.exampleRepositoryUrl) return { label: 'Example GitHub repo', url: project.exampleRepositoryUrl }
  return null
}

function ProjectActions({ project, onView, className = '' }: { project: Project | PlaceholderProject; onView: () => void; className?: string }) {
  const repository = project.placeholder ? null : getRepositoryLink(project)
  return (
    <div className={`flex flex-wrap items-center gap-x-4 ${className}`}>
      <button type="button" onClick={onView} aria-haspopup="dialog" className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold hover:text-accent hover:underline" aria-label={`Further information: ${project.name}`}>
        Further information <Icon name="up" size={16} />
      </button>
      {repository && (
        <a href={repository.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">
          {repository.label} <Icon name="up" size={16} /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}

// Play the dialog's exit transition before closing it, so content stays mounted while it fades out.
function closeDialog(dialog: HTMLDialogElement | null) {
  if (!dialog?.open || dialog.dataset.closing) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  dialog.dataset.closing = ''
  window.setTimeout(() => {
    delete dialog.dataset.closing
    dialog.close()
  }, reduceMotion ? 0 : 220)
}

function cancelDialog(event: SyntheticEvent<HTMLDialogElement>) {
  event.preventDefault()
  closeDialog(event.currentTarget)
}

// Clicks on the ::backdrop target the dialog itself; close when the click lands outside its box.
function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closeDialog(event.currentTarget)
}

function openShowcasePreview(event: MouseEvent<HTMLElement>) {
  if (event.target instanceof Element && event.target.closest('button, a')) return
  if (window.getSelection()?.toString()) return
  const trigger = event.currentTarget.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')
  trigger?.focus({ preventScroll: true })
  trigger?.click()
}

function experienceAnchor(projectSlug: string) {
  return `experience-${projectSlug}`
}

function ExperienceLogo({ role }: { role: (typeof experience)[number] }) {
  const [failed, setFailed] = useState(false)

  return (
    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg border-2 border-muted bg-paper p-0.5 font-mono text-sm font-bold tracking-wider text-accent">
      {failed ? role.logoInitials : <img src={role.logo} alt="" width={48} height={48} className="size-full rounded-sm object-contain" onError={() => setFailed(true)} />}
    </span>
  )
}

function RelatedProjectLink({ projectSlug }: { projectSlug: string }) {
  const project = archiveProjects.find((item) => item.slug === projectSlug)
  if (!project) return null

  return (
    <a href={`?project=${encodeURIComponent(project.slug)}`} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent hover:underline">
      {project.name} <Icon name="arrow" size={16} />
    </a>
  )
}

function SiteHeader({ home, onExperience }: { home: boolean; onExperience: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 px-5 py-2.5 sm:px-10 lg:px-[60px]">
        <a href={home ? '#main' : '?'} className="inline-flex min-h-12 items-center gap-3 font-semibold tracking-tight"><span className="grid size-8 place-items-center rounded-md bg-ink font-mono text-sm font-bold text-[#ffae91]">{'>_'}</span> {name}</a>
        <nav aria-label="Main navigation" className="order-3 flex w-full items-center justify-between gap-x-3 sm:order-none sm:w-auto sm:gap-7">
          <a href="?view=projects" aria-current={home ? undefined : 'page'} className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition hover:text-ink aria-[current=page]:text-ink">Projects</a>
          <button type="button" aria-haspopup="dialog" onClick={onExperience} className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted transition hover:text-ink">Experience</button>
          <a href={home ? '#contact' : '?#contact'} className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition hover:text-ink">Contact</a>
        </nav>
        <a href={cvUrl} download={cvFile} className={`${secondary} min-h-11 px-3.5`} aria-label="Download CV">CV <Icon name="download" size={16} /></a>
      </div>
    </header>
  )
}

function ExperienceDialog({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog ref={dialogRef} onCancel={cancelDialog} onClick={closeOnBackdropClick} aria-labelledby="experience-dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-auto rounded-xl border border-line bg-paper text-ink shadow-xl backdrop:bg-ink/65">
      <div className="flex items-start justify-between gap-4 border-b border-line bg-[#f9f2e8] px-5 py-5 sm:px-8">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-accent">02 / CAREER · WORK AND SOCIETY EXPERIENCE</p>
          <h2 id="experience-dialog-title" className="mt-2 font-editorial text-4xl leading-none tracking-tight sm:text-5xl">Full experience<span className="text-accent">.</span></h2>
        </div>
        <button type="button" autoFocus onClick={() => closeDialog(dialogRef.current)} aria-label="Close full experience" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-line bg-paper hover:bg-white"><Icon name="close" /></button>
      </div>
      <div className="divide-y divide-line">
        {experience.map((role, roleIndex) => (
          <section key={role.company} aria-labelledby={`experience-role-${roleIndex}`} className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="p-5 pb-2 sm:p-8">
              <div className="flex items-start gap-3">
                <ExperienceLogo role={role} />
                <div className="min-w-0">
                  <p className="font-mono text-sm text-accent">{role.company} · {role.period}</p>
                  <h3 id={`experience-role-${roleIndex}`} className="mt-2 font-editorial text-3xl leading-none">{role.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{role.scope}</p>
              <RelatedProjectLink projectSlug={role.projectSlug} />
            </div>
            <div className="p-5 sm:border-l sm:border-line sm:p-8">
              <h4 className="text-sm font-extrabold">Key contributions</h4>
              <ol className="mt-3 divide-y divide-line">
                {role.highlights.map((highlight, index) => <li key={highlight} className="flex items-baseline gap-3 py-3 first:pt-0">
                  <span aria-hidden="true" className="font-mono text-xs font-medium text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <p className="text-sm leading-relaxed text-muted">{highlight}</p>
                </li>)}
              </ol>
            </div>
          </section>
        ))}
      </div>
    </dialog>
  )
}

function Portfolio({ onProject, onExperience }: { onProject: (index: number) => void; onExperience: () => void }) {
  return (
    <>

      <main id="main" className="scroll-mt-28 sm:scroll-mt-[69px]">
        <section aria-labelledby="intro" className="mx-auto grid max-w-site items-center gap-10 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,1fr)] lg:gap-12 lg:px-[60px] lg:py-[68px] wide:gap-20 wide:py-24">
          <div>
            <p className="mb-5 font-mono text-sm font-medium tracking-[.14em] text-accent uppercase">Computer Science & AI Student</p>
            <h1 id="intro" className="font-editorial text-[clamp(3.6rem,7.45vw,7.25rem)] wide:text-[clamp(7.25rem,6.2vw,10rem)] leading-[.86] font-medium tracking-[-.055em]">{name}<span className="text-accent">.</span></h1>
            <p className="mt-5 max-w-[490px] text-base leading-[1.65] text-muted sm:text-lg wide:max-w-[600px] wide:text-xl">{profile}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={cvUrl} download={cvFile} className={primary} aria-label="Download CV">Download CV <Icon name="download" /></a>
              <a href="#contact" className={secondary}><Icon name="mail" /> Get in touch</a>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c9d8b9] bg-[#e8efdf] px-3 py-1.5 font-mono text-xs font-medium text-[#304a2b]"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#4f7844]" /> Open to software and ML engineering roles</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={16} /> Southampton during term · Glasgow, Scotland outside term</span>
            </div>
          </div>
          <CodeWindow />
        </section>

        <div className="border-t border-line bg-[#f4efe7]">
          <div className="mx-auto max-w-site lg:grid lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] ultrawide:grid-cols-[minmax(0,3.2fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 lg:px-[60px] lg:py-12 xl:gap-10">
            <section id="work" aria-labelledby="work-title" className="flex min-w-0 scroll-mt-28 flex-col px-5 pt-11 pb-14 sm:scroll-mt-[85px] sm:px-10 sm:pt-12 sm:pb-16 lg:p-0">
            <p className="font-mono text-sm font-medium tracking-[.12em] text-accent">01 / PORTFOLIO</p>
            <h2 id="work-title" className="mt-2 font-editorial text-5xl leading-none tracking-tight sm:text-6xl">Selected work<span className="text-accent">.</span></h2>
            <p className="mt-3 text-base text-muted">EV route planning, a full-stack feedback tool, and a hackathon project.</p>
            <div className="mt-7 grid flex-1 gap-x-5 gap-y-5 [grid-auto-rows:auto_minmax(auto,1fr)] sm:grid-cols-2 wide:grid-cols-3">
              {selectedWork.map((project) => (
                <article key={project.slug} onClick={openShowcasePreview} className="group row-span-2 grid cursor-pointer grid-rows-subgrid gap-y-0 overflow-hidden rounded-xl border border-line bg-paper transition hover:border-[#9d8b80]">
                {project.placeholder ? <div className="border-b border-line"><PlaceholderArt /></div> : <ProjectCarousel project={project} compact />}
                <div className="flex flex-1 flex-col px-5 pt-4 pb-3">
                  <p className="font-mono text-xs font-semibold tracking-wider text-accent">{project.type}</p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-tight">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-auto pt-3">
                    {!project.placeholder && <TechTags stack={project.stack} />}
                    <ProjectActions project={project} onView={() => onProject(archiveProjects.indexOf(project))} className="mt-2" />
                  </div>
                </div>
                </article>
              ))}
              <a href="?view=projects" className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-xl border border-[#ccad9d] row-span-2 wide:col-span-3 wide:min-h-48 bg-[#f3ded2] p-6 transition hover:border-accent hover:bg-[#f0d5c7] sm:p-8 lg:p-6">
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#c9a394_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom_left,black,transparent_62%)]" />
                <span aria-hidden="true" className="absolute top-6 right-6 grid size-12 place-items-center rounded-full border border-[#ccad9d] bg-paper text-accent transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:top-8 sm:right-8 lg:top-6 lg:right-6"><Icon name="up" size={22} /></span>
                <span className="font-mono text-xs font-medium tracking-wider text-accent">PROJECT ARCHIVE · {archiveCount} PROJECTS</span>
                <span className="mt-2 font-editorial text-5xl leading-none tracking-tight lg:text-4xl xl:text-5xl">All projects<span className="text-accent">.</span></span>
                <span className="mt-3 max-w-[34ch] text-sm leading-relaxed text-muted">Browse the full list of projects and the technologies behind them.</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">Browse projects <Icon name="arrow" size={16} /></span>
              </a>
            </div>
            </section>

            <section id="experience" aria-labelledby="experience-title" className="grid min-w-0 scroll-mt-28 gap-6 border-t border-line bg-[#f9f2e8] px-5 py-9 sm:scroll-mt-[85px] sm:px-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-7 lg:grid-cols-1 lg:self-start lg:rounded-xl lg:border lg:px-6 lg:py-6">
            <div className="md:col-span-2 lg:col-span-1">
              <p className="font-mono text-sm font-medium tracking-[.12em] text-accent">02 / CAREER</p>
              <h2 id="experience-title" className="mt-2 font-editorial text-5xl leading-none tracking-tight">Experience<span className="text-accent">.</span></h2>
            </div>
            <ol className="ml-1.5 space-y-5 border-l border-[#c7a995] pl-5">
              {experience.map((role) => <li key={role.company} id={experienceAnchor(role.projectSlug)} tabIndex={-1} className="relative scroll-mt-32 rounded-md target:bg-[#f5dfd2] before:absolute before:top-1.5 before:-left-[25px] before:size-2.5 before:rounded-full before:bg-accent sm:scroll-mt-[85px]">
                <div className="flex items-start gap-3">
                  <ExperienceLogo role={role} />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-medium tracking-wider text-accent">{role.period}</p>
                    <h3 className="mt-1 text-lg font-extrabold">{role.title}</h3>
                    <p className="text-sm font-semibold text-muted">{role.company}</p>
                  </div>
                </div>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted">{role.summary}</p>
                <details className="group mt-1">
                  <summary aria-label={`Role details: ${role.title} at ${role.company}`} className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-bold text-accent hover:underline [&::-webkit-details-marker]:hidden">
                    Role details
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 4 4-4" /></svg>
                  </summary>
                  <ul aria-label="Role contributions" className="mb-1 max-w-[45ch] list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted marker:text-accent">
                    {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </details>
                <RelatedProjectLink projectSlug={role.projectSlug} />
              </li>)}
            </ol>
            <div className="md:max-lg:pl-6">
              <button type="button" aria-haspopup="dialog" onClick={onExperience} className={`${secondary} cursor-pointer px-3.5`}>View full experience <Icon name="up" size={16} /></button>
              <h3 className="mt-5 border-t border-line pt-5 text-sm font-extrabold">Technical skills</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{skills.map((skill) => <li key={skill} className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-sm text-muted">{skill}</li>)}</ul>
            </div>
            </section>
          </div>
        </div>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28 border-t border-line bg-[#f5dfd2] sm:scroll-mt-[85px]">
          <div className="mx-auto flex max-w-site flex-wrap items-end justify-between gap-6 px-5 py-12 sm:px-10 lg:px-[60px]">
            <div>
              <p className="font-mono text-sm font-semibold tracking-[.12em] text-accent">03 / CONTACT</p>
              <h2 id="contact-title" className="mt-2 font-editorial text-5xl leading-none tracking-tight sm:text-6xl">Let’s talk<span className="text-accent">.</span></h2>
              <p className="mt-3 text-muted">I’m open to software engineering and machine learning engineering roles. Get in touch if you think I might be a fit for your team.</p>
              <p className="mt-2 break-all text-sm text-muted">Email: {email}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${email}`} className={primary}><Icon name="mail" /> Email me <Icon name="up" size={16} /></a>
              <a href={cvUrl} download={cvFile} className={secondary}>Download CV <Icon name="download" /></a>
              <ProfileLinks />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 px-5 py-4 text-sm text-muted sm:px-10 lg:px-[60px]"><span>© {new Date().getFullYear()} {name}</span><a href="#main" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent">Back to top <Icon name="up" size={16} /></a></div>
      </footer>
    </>
  )
}

function PlaceholderArt() {
  return (
    <div aria-hidden="true" className="grid aspect-[360/174] w-full place-items-center rounded-md border border-dashed border-line bg-[#f9f2e8] text-accent">
      <span className="font-mono text-sm">{'{ … }'}</span>
    </div>
  )
}

function ProjectsList({ onProject }: { onProject: (index: number) => void }) {
  return (
    <main id="main" className="mx-auto min-h-screen max-w-page px-5 py-8 sm:px-10 sm:py-12">
      <a href="?#work" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent hover:underline"><span aria-hidden="true" className="rotate-180"><Icon name="arrow" size={16} /></span> Back to selected work</a>
      <header className="mt-6 border-b border-line pb-7">
        <p className="font-mono text-sm font-medium tracking-[.12em] text-accent">PROJECT ARCHIVE</p>
        <h1 className="mt-3 font-editorial text-6xl leading-none tracking-tight sm:text-7xl">All projects<span className="text-accent">.</span></h1>
        <p className="mt-3 text-base text-muted">{archiveCount} projects, including EV routing, computer vision, and full-stack web development.</p>
      </header>
      <ul aria-label="All projects" className="divide-y divide-line border-b border-line">
        {completedArchive.map((project, i) => (
          <li key={project.name} className="grid gap-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5">
            <div className="w-full max-w-60 overflow-hidden rounded-md border border-line"><ProjectArt theme={project.theme} slide={projectSlides[project.slug][0]} /></div>
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-accent">{project.type}</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight">{project.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
              <TechTags stack={project.stack} className="mt-3" />
            </div>
            <ProjectActions project={project} onView={() => onProject(i)} className="justify-self-start text-sm text-accent" />
          </li>
        ))}
        {archivePlaceholders.map((project, i) => (
          <li key={project.slug} className="grid gap-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5">
            <div className="w-full max-w-60"><PlaceholderArt /></div>
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-accent">{project.type}</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight">{project.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
            </div>
            <ProjectActions project={project} onView={() => onProject(completedArchive.length + i)} className="justify-self-start text-sm text-accent" />
          </li>
        ))}
      </ul>
    </main>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  const repository = getRepositoryLink(project)
  const links = [
    ...(project.links ?? []),
    ...(repository ? [repository] : []),
  ]
  return links.map(({ label, url }) => (
    <a key={url} href={url} className={secondary} target="_blank" rel="noopener noreferrer">
      {label} <Icon name="up" size={16} /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  ))
}

function RelatedExperienceLink({ role }: { role: (typeof experience)[number] }) {
  return (
    <a href={`?#${experienceAnchor(role.projectSlug)}`} className={`${secondary} text-ink`}>
      Experience at {role.company} <Icon name="arrow" size={16} />
    </a>
  )
}

function ProjectPage({ project }: { project?: Project | PlaceholderProject }) {
  const details = project && !project.placeholder ? project : null
  const role = experience.find((item) => item.projectSlug === project?.slug)
  return (
    <main id="main" className="mx-auto min-h-screen max-w-page px-5 py-8 sm:px-10 sm:py-12">
      <nav aria-label="Project navigation" className="flex flex-wrap items-center gap-x-6 border-b border-line pb-3 text-sm font-bold">
        <a href="?view=projects" className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline"><span aria-hidden="true" className="rotate-180"><Icon name="arrow" size={16} /></span> All projects</a>
        <a href="?#work" className="inline-flex min-h-11 items-center gap-2 text-muted hover:underline">Selected work</a>
      </nav>
      {project ? (
        <>
          <header className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10 md:py-11">
            <div>
              <p className="font-mono text-sm font-medium tracking-[.1em] text-accent">{project.type}</p>
              <h1 className="mt-3 font-editorial text-6xl leading-none tracking-tight sm:text-7xl">{project.name}<span className="text-accent">.</span></h1>
              <p className="mt-3 max-w-[45ch] text-base leading-relaxed text-muted">{project.description}</p>
              {details && <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">{details.stack.map((item) => <li key={item} className="rounded-md border border-line bg-[#f4efe7] px-2.5 py-1 font-mono text-sm text-muted">{item}</li>)}</ul>}
              {(role || (details && (getRepositoryLink(details) || !!details.links?.length))) && <div className="mt-5 flex flex-wrap gap-3">
                {role && <RelatedExperienceLink role={role} />}
                {details && <ProjectLinks project={details} />}
              </div>}
            </div>
            {details ? <ProjectCarousel key={details.slug} project={details} /> : <PlaceholderArt />}
          </header>
          {details?.video && (
            <figure className="mt-7 overflow-hidden rounded-xl border border-line bg-[#f9f2e8]">
              <video controls muted playsInline preload="metadata" poster={details.video.poster} aria-label={details.video.title} className="block aspect-[2488/1386] w-full bg-[#f2e6d3]">
                <source src={details.video.src} type="video/mp4" />
              </video>
              <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line px-4 py-3">
                <span className="font-mono text-xs font-medium tracking-wide text-accent">DEMO RECORDING</span>
                <span className="text-sm text-muted">{details.video.caption}</span>
              </figcaption>
            </figure>
          )}
          <div className="grid gap-4 py-7 sm:grid-cols-2 sm:gap-5">
            {details?.sections ? details.sections.map((section) => (
              <section key={section.heading} className={`rounded-xl border border-line bg-[#f9f2e8] p-5 sm:p-6 ${section.wide ? 'sm:col-span-2' : ''}`}>
                <h2 className="font-editorial text-3xl leading-none">{section.heading}</h2>
                {section.intro && <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-muted">{section.intro}</p>}
                {section.items && <dl className={`mt-4 grid gap-x-6 gap-y-4 ${section.wide && section.items.length === 3 ? 'md:grid-cols-3' : section.wide && section.items.length > 2 ? 'md:grid-cols-2' : ''}`}>
                  {section.items.map((item) => (
                    <div key={item.title ?? item.text} className="border-t border-line pt-3">
                      {item.title && <dt className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">{item.title}</dt>}
                      <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-muted">{item.text}</dd>
                    </div>
                  ))}
                </dl>}
                {section.links && <ul className="mt-3 flex flex-wrap gap-x-5">
                  {section.links.map((link) => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-accent hover:underline">{link.label} <Icon name="up" size={14} /><span className="sr-only"> (opens in a new tab)</span></a></li>)}
                </ul>}
              </section>
            )) : (details ? [
              ['The challenge', details.challenge],
              ['The approach', details.approach],
              ['Implementation detail', details.details.focus],
              ['Results & status', details.details.next],
            ] : project.placeholder && project.note
              ? project.note === project.description ? [] : [['What I can share', project.note]]
              : [['Project overview', 'More about the project and my contributions will be added here.']]).map(([heading, copy]) => (
              <section key={heading} className="rounded-xl border border-line bg-[#f9f2e8] p-5 sm:p-6">
                <h2 className="font-editorial text-3xl leading-none">{heading}</h2>
                <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-muted">{copy}</p>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="py-12">
          <h1 className="font-editorial text-5xl leading-none">Project not found.</h1>
          <p className="mt-3 text-muted">This project isn’t in the archive. You can use the links above to browse the available projects.</p>
        </div>
      )}
    </main>
  )
}

function App() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const experienceDialog = useRef<HTMLDialogElement>(null)
  const openExperience = () => experienceDialog.current?.showModal()
  const params = new URLSearchParams(window.location.search)
  const viewingProjects = params.get('view') === 'projects'
  const projectSlug = params.get('project')
  const projectPage = archiveProjects.find((project) => project.slug === projectSlug)
  useEffect(() => {
    // Arriving from another page (e.g. ?#contact): the browser looks for the anchor before React renders it, so scroll once it exists.
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])
  useEffect(() => {
    if (projectSlug !== null) document.title = `${projectPage?.name ?? 'Project not found'} — ${name}`
    else if (viewingProjects) document.title = `All projects — ${name}`
  }, [projectPage, projectSlug, viewingProjects])
  const activeProject = selected === null ? null : archiveProjects[selected]
  const activeDetails = activeProject && !activeProject.placeholder ? activeProject : null
  const activeRole = experience.find((item) => item.projectSlug === activeProject?.slug)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">Skip to content</a>
      <SiteHeader home={projectSlug === null && !viewingProjects} onExperience={openExperience} />
      {projectSlug !== null ? <ProjectPage project={projectPage} /> : viewingProjects ? <ProjectsList onProject={setSelected} /> : <Portfolio onProject={setSelected} onExperience={openExperience} />}
      <ExperienceDialog dialogRef={experienceDialog} />
      <dialog ref={dialog} onClose={() => setSelected(null)} onCancel={cancelDialog} onClick={closeOnBackdropClick} aria-labelledby="project-dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-xl border border-line bg-paper text-ink shadow-xl backdrop:bg-ink/65">
        {activeProject && <>
          <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-7">
            <div><p className="font-mono text-xs font-semibold tracking-wider text-accent">{activeProject.type}</p><h2 id="project-dialog-title" className="mt-1 text-3xl font-extrabold tracking-tight">{activeProject.name}</h2></div>
            <button type="button" autoFocus onClick={() => closeDialog(dialog.current)} aria-label="Close project details" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-line hover:bg-white"><Icon name="close" /></button>
          </div>
          <div className="px-5 sm:px-7">{activeDetails ? <ProjectCarousel key={activeDetails.slug} project={activeDetails} /> : <PlaceholderArt />}</div>
          <div className="space-y-4 px-5 py-5 text-sm leading-relaxed text-muted sm:px-7">
            <p>{activeProject.description}</p>
            {activeDetails && <>
              <div><h3 className="font-bold text-ink">The challenge</h3><p>{activeDetails.challenge}</p></div>
              <div><h3 className="font-bold text-ink">The approach</h3><p>{activeDetails.approach}</p></div>
              <div><h3 className="font-bold text-ink">Stack</h3><TechTags stack={activeDetails.stack} className="mt-2" /></div>
            </>}
            <div className="flex flex-wrap gap-3 border-t border-line pt-4 text-ink">
              <a href={`?project=${encodeURIComponent(activeProject.slug)}`} className={primary}>View project <Icon name="arrow" size={16} /></a>
              {activeRole && <RelatedExperienceLink role={activeRole} />}
              {activeDetails && <ProjectLinks project={activeDetails} />}
            </div>
          </div>
        </>}
      </dialog>
    </>
  )
}

export default App
