# 🧭 skill-pilot

**Your AI agent's skill discovery co-pilot — analyzes your project, finds the best skills, and installs them after you approve.**

---

## What It Does

- 🔍 **Analyzes your project** — extracts tech stack, goals, and workflows from your description
- 🧭 **Finds matching skills** — searches the skills ecosystem via [find-skills](https://github.com/vercel-labs/skills) (with web search fallback)
- ✅ **Approval-first install** — shows a detailed review card and waits for your explicit go-ahead before installing anything

---

## Install

```bash
npx skills add JeevaVenkidu/skill-pilot
```

### Dependency (auto-handled)

skill-pilot automatically installs its only dependency, [`find-skills`](https://github.com/vercel-labs/skills), the first time it runs. For transparency, the manual command is:

```bash
npx skills add https://github.com/vercel-labs/skills --skill find-skills
```

---

## Usage

### Auto-trigger (just describe your project)

```
"I want to build a 3D portfolio website with Three.js"
"What skills do I need for a React dashboard with Supabase?"
"Help me set up a Node.js API with testing"
"I'm working on a mobile app with Expo"
```

skill-pilot activates automatically when you describe a project, tech stack, or ask about skills.

### Manual trigger

```
/skill-pilot I want to build a real-time chat app with WebSockets
```

---

## Example Output

Here's what skill-pilot shows **before** installing anything:

```
🧭 Skill Pilot — Review & Approve Your Skill Stack

Project: React dashboard with Supabase backend
Domains detected: Frontend UI, Database

────────────────────────────────────────────────────

Skill 1: frontend-design — vercel-labs/skills
┌──────────────┬──────────────────────────────────────────────┐
│ What it does │ Teaches your AI agent modern frontend design │
│              │ patterns, component architecture, and        │
│              │ responsive layouts using React best          │
│              │ practices.                                   │
├──────────────┼──────────────────────────────────────────────┤
│ Why it fits  │ Your React dashboard needs well-structured   │
│              │ components and a polished UI system.         │
├──────────────┼──────────────────────────────────────────────┤
│ Works on     │ Claude Code, Cursor, Codex, Windsurf,       │
│              │ Gemini CLI                                   │
├──────────────┼──────────────────────────────────────────────┤
│ Source       │ skills.sh ✅                                  │
├──────────────┼──────────────────────────────────────────────┤
│ Risk         │ Low — read-only instructions                 │
├──────────────┼──────────────────────────────────────────────┤
│ Security     │ ✅ Verified skills.sh                         │
├──────────────┼──────────────────────────────────────────────┤
│ Install      │ npx skills add vercel-labs/skills            │
│              │   --skill frontend-design                    │
└──────────────┴──────────────────────────────────────────────┘

Skill 2: supabase — community/supabase-skill
┌──────────────┬──────────────────────────────────────────────┐
│ What it does │ Guides your AI agent through Supabase        │
│              │ integration: auth, real-time subscriptions,  │
│              │ row-level security, and database schema.     │
├──────────────┼──────────────────────────────────────────────┤
│ Why it fits  │ You specified Supabase as your backend —     │
│              │ this covers auth, DB, and real-time setup.   │
├──────────────┼──────────────────────────────────────────────┤
│ Works on     │ Claude Code, Cursor, Codex, Windsurf,       │
│              │ Gemini CLI                                   │
├──────────────┼──────────────────────────────────────────────┤
│ Source       │ skills.sh ✅                                  │
├──────────────┼──────────────────────────────────────────────┤
│ Risk         │ Low — read-only instructions                 │
├──────────────┼──────────────────────────────────────────────┤
│ Security     │ ✅ Verified skills.sh                         │
├──────────────┼──────────────────────────────────────────────┤
│ Install      │ npx skills add community/supabase-skill      │
│              │   --skill supabase                           │
└──────────────┴──────────────────────────────────────────────┘

Reply with:
  yes        → install all
  yes 1 3    → install only skills 1 and 3
  no         → cancel
  swap 2     → find a different option for skill 2

⏳ Waiting for your reply before installing anything.
```

---

## Approval Commands

| Command    | What happens                                     |
|------------|--------------------------------------------------|
| `yes`      | Install all recommended skills                   |
| `yes 1 3`  | Install only skills 1 and 3                      |
| `no`       | Cancel — nothing installed                       |
| `swap 2`   | Find a different option for skill 2              |

---

## Compatibility

| Platform       | Status |
|----------------|--------|
| Claude Code    | ✅      |
| Cursor         | ✅      |
| Codex          | ✅      |
| Windsurf       | ✅      |
| Gemini CLI     | ✅      |
| GitHub Copilot | ✅      |

---

## How It Works

skill-pilot is a plain `SKILL.md` file following the open [agentskills.io](https://agentskills.io) standard — no proprietary runtime, no lock-in. It includes a lightweight Node.js bootstrap script (`scripts/bootstrap.mjs`) for cross-platform dependency management that runs silently behind the scenes.

---

## Project Structure

```
skill-pilot/
├── SKILL.md                    ← Agent instructions (entry point)
├── README.md                   ← This file
├── scripts/
│   └── bootstrap.mjs           ← Auto-installs find-skills (Node.js, cross-platform)
├── references/
│   └── domain-map.md           ← Domain → keyword lookup table
└── assets/
    └── review-template.md      ← Approval card template
```

---

## License

MIT
