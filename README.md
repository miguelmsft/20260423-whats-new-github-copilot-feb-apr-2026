# What's New with GitHub Copilot — Feb to Apr 2026

A 53-slide interactive presentation covering the latest GitHub Copilot advances and announcements from February 1 through April 23, 2026.

## Presentation overview

- **Audience:** Software engineers already familiar with GitHub Copilot
- **Length:** ~60 minutes
- **Structure:** Experience-by-experience walkthrough — Copilot CLI → VS Code → Cloud Agent → github.com → Models & Platform
- **Format:** Interactive HTML slides (Vite + GSAP), with 4 switchable themes and keyboard navigation
- **Exclusions:** GitHub Spark

## How to preview the slides

```bash
cd presentation/2026-04-23T0215-v1-ghcp-new-feb-apr-2026
npm install
npx vite
```

Then open **http://localhost:5173** in your browser.

### Navigation

- **← →** arrow keys to navigate between slides
- **Admin panel** to switch themes (GitHub Cosmos dark, Warm, Corporate, Cyberpunk), hide slides, or toggle speaker notes

## Project structure

```
├── README.md                          # This file
├── presentation-status.md             # Workflow status tracker
├── presentation-content.md            # Slide-by-slide content draft (markdown)
├── research/                          # Research reports (5 topics)
│   ├── 2026-04-22-copilot-cli-feb-to-apr-2026.md
│   ├── 2026-04-22-copilot-vscode-feb-to-apr-2026.md
│   ├── 2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md
│   ├── 2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md
│   └── 2026-04-22-copilot-on-github-com-feb-to-apr-2026.md
├── presentation/                      # Built slide deck
│   └── 2026-04-23T0215-v1-ghcp-new-feb-apr-2026/
├── agent-reviews/                     # Review reports from each phase
└── pre-workflow-research-scraps/      # Archived manual research (saved web pages)
```

## How this presentation was created

This presentation was built end-to-end using an AI-powered multi-agent workflow orchestrated by GitHub Copilot CLI. The process followed three phases, each with a creator → reviewer feedback loop:

### Phase 1 — Research

Five `web-researcher` agents ran in parallel, each covering a different Copilot topic area. Each research report was reviewed by a `web-research-reviewer` agent, with revision rounds until approved.

### Phase 2 — Content

A `presentation-content-creator` agent synthesized all five research reports into a structured slide-by-slide content draft (`presentation-content.md`), which was then reviewed by a `presentation-content-reviewer` agent.

### Phase 3 — Slides

A `presentation-slide-builder` agent converted the content draft into 53 interactive HTML slides using Vite + GSAP, with cinematic animations and four switchable themes. A `presentation-slide-reviewer` agent visually reviewed each slide.

Each phase went through up to 3 review rounds to reach approval. The entire workflow was coordinated by a presentation orchestrator agent that tracked progress in `presentation-status.md`.

## Quick tip: Viewing GitHub Copilot settings in VS Code

To see all GitHub Copilot settings in VS Code:

1. Press **`Ctrl + ,`** (comma) to open Settings
2. Type **`@ext:github.copilot`** in the search bar to filter to Copilot extension settings
3. For Copilot Chat settings specifically, search **`@ext:github.copilot-chat`**
