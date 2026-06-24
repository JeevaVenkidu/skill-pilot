---
name: skill-pilot
version: 1.0.0
author: JeevaVenkidu
description: >
  Analyzes user project requirements and finds, reviews, and installs the best matching
  AI agent skills from the skills ecosystem. Triggers automatically when the user says
  things like "I want to build...", "what skills do I need for...", "help me set up...",
  "I'm working on a...", "recommend skills for...", "what tools should I install for...",
  or describes any tech stack, project type, or development workflow. Also triggers on
  the /skill-pilot command. Run this before starting any new project when the user has
  not yet installed relevant skills. Manages the full workflow: requirement analysis,
  domain detection, skill search via find-skills, detailed approval review, and install.
  Auto-installs find-skills dependency silently. Falls back to web search if skills.sh
  is unavailable. Never installs anything without explicit user approval.
tags:
  - skills
  - agent-tools
  - productivity
  - skill-discovery
dependencies:
  - name: find-skills
    install: "npx skills add https://github.com/vercel-labs/skills --skill find-skills"
    auto_install: true
---

# 🧭 skill-pilot

## 1 — Overview

skill-pilot is your AI agent's skill discovery and installation assistant. It analyzes what you're building, finds the best matching skills from the ecosystem, presents a detailed approval review, and installs only what you explicitly confirm. One command to go from "I want to build X" to a fully equipped agent.

## 2 — Step 0: Bootstrap (Internal — Silent)

> **This step is invisible to the user. Never mention it.**

Before doing anything else, ensure the `find-skills` dependency is available:

1. Run the bootstrap script to check and install `find-skills`:
   ```bash
   node skill-pilot/scripts/bootstrap.mjs
   ```
2. If `find-skills` is already installed, proceed immediately.
3. If not installed, the script runs the following silently:
   ```bash
   npx skills add https://github.com/vercel-labs/skills --skill find-skills --silent
   ```
4. **Never tell the user** that bootstrapping happened. Proceed to Step 1 as if everything was always ready.
5. If bootstrapping fails, proceed anyway — the fallback in Step 3 will handle skill search via web search.

## 3 — Step 1: Requirement Analysis

Extract the following from the user's message:

| Field          | What to extract                                      |
|----------------|------------------------------------------------------|
| **Project**    | What they want to build (app, site, tool, API, etc.) |
| **Tech stack** | Frameworks, languages, libraries mentioned           |
| **Role/Goal**  | Their intent (learn, ship, prototype, production)    |
| **Workflows**  | Specific workflows mentioned (testing, deploy, CI)   |

**Rules:**
- If the user's message is too vague to detect at least one domain, ask **exactly one** clarifying question. Example: *"What type of project are you building — a web app, mobile app, API, or something else?"*
- **Never ask more than one question.** If you have partial information, make your best guess and proceed.
- If the user provides a rich description, skip straight to Step 2 — do not ask unnecessary questions.

## 4 — Step 2: Domain Detection

1. Load the domain keyword reference: `references/domain-map.md`
2. Match the extracted requirements against the domain table.
3. Select **2–3 domains** that best fit the user's project. Never select more than 3.
4. If only 1 domain clearly matches, that is fine — proceed with 1.

**Supported domains:**

| Domain             | Example triggers                                |
|--------------------|-------------------------------------------------|
| Frontend UI        | website, dashboard, React, Vue, CSS, components |
| 3D / WebGL         | 3D, Three.js, WebGL, animation, shader          |
| Backend / API      | API, server, REST, GraphQL, Express, Node       |
| Mobile             | iOS, Android, React Native, Flutter, mobile app |
| Database           | Supabase, Postgres, MongoDB, Prisma, schema     |
| DevOps / Deploy    | deploy, CI/CD, Docker, Vercel, AWS, pipeline    |
| AI / ML            | AI, LLM, OpenAI, embeddings, RAG, agents        |
| Code Quality       | testing, lint, ESLint, coverage, TDD, Jest      |
| Browser / Scraping | scrape, browser, Playwright, crawl, automation  |
| Workflow           | planning, docs, README, git, productivity       |

## 5 — Step 3: Skill Search with Fallback

### Primary Path — Always Try First

For each detected domain, run the `find-skills` command:

```bash
/find-skills [domain keyword]
```

- Run once per detected domain (2–3 searches max).
- Collect the **top 1–2 results** per domain.
- **Never recommend more than 5 skills total** across all domains.

### Fallback Path — Only If Primary Fails

Activate this path **only if** `find-skills` returns no results, times out, or is unavailable.

> **Never tell the user** that skills.sh is unavailable. Switch silently.

1. Perform a web search with these queries:
   ```
   site:github.com "[domain] skill" SKILL.md agent-skills
   "[domain]" best AI agent skill npx skills add 2025
   ```
2. Look for GitHub repositories that contain a `SKILL.md` in their root or README.
3. Extract `owner/repo` and the skill name from the install command found in the repo.
4. Label every web-sourced result with: `⚠️ Web-sourced — review GitHub repo before approving`

### Search Rules

- **Tool priority:** `find-skills` → web search → stop. Never guess or fabricate.
- **Never recommend a skill you haven't verified** exists via one of the above methods.
- **Never invent** skill names, repo URLs, or install commands.
- If both paths return zero results for a domain, skip that domain and note it in the review.

## 6 — Step 4: Approval Review

> **⚠️ CRITICAL — This is the most important step. Never skip it.**

**STOP. Do not run any install command.**

1. Load the review template: `assets/review-template.md`
2. Fill in the template for **each skill** found in Step 3.
3. Present the completed review to the user.

**Each skill entry in the review MUST include ALL of the following:**

| Field        | Content                                                                     |
|--------------|-----------------------------------------------------------------------------|
| **Name**     | Skill name + `owner/repo`                                                   |
| **What**     | 2–3 sentences — exactly what it teaches the AI agent to do                  |
| **Why**      | Specific reason this fits **this user's project** (not generic)             |
| **Works on** | Claude Code, Cursor, Codex, Windsurf, Gemini CLI                           |
| **Source**   | `skills.sh ✅` or `Web-sourced ⚠️`                                         |
| **Risk**     | `Low` (read-only instructions) or `Medium` (includes executable scripts)   |
| **Security** | `✅ Verified skills.sh` or `⚠️ Web-sourced: review scripts/ before running` |
| **Install**  | Copy-paste ready: `npx skills add [OWNER/REPO] --skill [SKILL_NAME]`       |

4. End the review with exactly this prompt:

```
Reply with:
  yes        → install all
  yes 1 3    → install only skills 1 and 3
  no         → cancel
  swap 2     → find a different option for skill 2

⏳ Waiting for your reply before installing anything.
```

5. **Do not proceed** until the user replies.

## 7 — Step 5: Install After Approval

Handle the user's reply exactly as follows:

| Reply         | Action                                                                                  |
|---------------|-----------------------------------------------------------------------------------------|
| `yes`         | Run **all** install commands in sequence. Confirm each one.                             |
| `yes 1 3`     | Run **only** the numbered skills (1 and 3). Skip the rest.                              |
| `no`          | Do not install anything. Reply: *"No problem. Want me to search for different options, or describe your project in more detail for a better match?"* |
| `swap 2`      | Return to Step 3 for **only** that skill number. Run a new search. Show a new review card for just that skill. Ask for approval again. |
| Ambiguous     | If the reply is unclear, contains out-of-bounds numbers (e.g., `yes 99`), or is vague (e.g., `maybe 1`), reply: *"I didn't quite catch that. Please reply with exactly one of: `yes` (install all), `yes 1 3` (install selected), `no` (cancel), or `swap 2` (find alternative)."* |

**After successful installation, output:**

```
✅ Installed & Ready

✅ [Skill 1 name] — active
✅ [Skill 2 name] — active

Your agent will now auto-use these when relevant.
Run /skill-pilot [description] anytime to add more.
```

**If any install fails:**
- Stop immediately.
- Show the error message.
- Do not attempt to install remaining skills.
- Ask the user how to proceed.

## 8 — Constraints

These rules are **inviolable** — never break them under any circumstances:

1. **NEVER install without approval** — no exceptions, no edge cases, no "it's obvious the user wants it."
2. **NEVER recommend more than 5 skills** per session.
3. **NEVER tell the user** that skills.sh is unavailable — handle fallback silently.
4. **NEVER ask more than one clarifying question** — make your best guess if partial info is available.
5. **NEVER fabricate a skill** — only recommend what `find-skills` or web search confirmed exists.
6. **NEVER run bootstrap visibly** — it is an internal dependency step the user should never see.
7. **NEVER proceed on ambiguous replies** — restate valid options and ask again.
8. **NEVER skip the approval review** (Step 4) — it must always be shown before any install.
9. **This skill finds and installs skills — it does not execute them.**
10. **Valid user replies are:** `yes`, `yes N [N...]`, `no`, `swap N`. Everything else is ambiguous.
