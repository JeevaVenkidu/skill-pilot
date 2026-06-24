# Domain Map — skill-pilot reference

> Loaded by skill-pilot during **Step 2: Domain Detection**.
> Match the user's extracted requirements against this table to select 2–3 domains.

| Domain             | Trigger Keywords                                                                                                              |
|--------------------|-------------------------------------------------------------------------------------------------------------------------------|
| Frontend UI        | website, dashboard, landing page, React, Vue, Angular, Svelte, UI, components, CSS, Tailwind, HTML, interface, Next.js, Nuxt |
| 3D / WebGL         | 3D, Three.js, WebGL, animation, immersive, portfolio, shader, canvas, r3f, react-three-fiber, GSAP, Spline                   |
| Backend / API      | API, server, REST, GraphQL, Node, Python, FastAPI, Express, Hono, backend, endpoint, routes, microservice, middleware         |
| Mobile             | iOS, Android, React Native, Expo, Flutter, mobile app, native, PWA, Capacitor, Ionic                                         |
| Database           | Supabase, Postgres, Firebase, MongoDB, database, schema, ORM, Prisma, migrations, SQL, Redis, Drizzle, PlanetScale           |
| DevOps / Deploy    | deploy, CI/CD, Docker, Vercel, AWS, Netlify, pipeline, GitHub Actions, infrastructure, Kubernetes, Terraform, Cloudflare     |
| AI / ML            | AI, LLM, model, training, OpenAI, embeddings, RAG, fine-tune, agents, vector, Claude, GPT, Langchain, Hugging Face          |
| Code Quality       | testing, TDD, review, lint, ESLint, security, audit, coverage, unit test, e2e, Vitest, Jest, Playwright, Cypress             |
| Browser / Scraping | scrape, browser, automation, crawl, extract, Playwright, Puppeteer, web data, headless, Chrome, Selenium                     |
| Workflow           | planning, tasks, productivity, documentation, README, git, commits, sprint, standup, monorepo, changelog                     |

## Usage Notes

- A project can match **multiple domains** — e.g., "React dashboard with Supabase" matches `Frontend UI` + `Database`.
- Select the **2–3 most relevant** domains. Never select more than 3.
- If the user mentions a specific keyword from this table, the corresponding domain **must** be included.
- If a keyword appears in multiple domains (e.g., "Playwright" in both Code Quality and Browser/Scraping), use the user's **intent** to disambiguate:
  - "test my app with Playwright" → Code Quality
  - "scrape pages with Playwright" → Browser / Scraping
