---
topic: GitHub Copilot — What Shipped Feb 1 – Apr 22, 2026
topic_slug: ghcp-feb-to-apr-2026
audience: intermediate
target_duration: 60-90 min
emphasis:
  - Feb 1 – Apr 22, 2026 announcements
  - marquee features per experience
  - Copilot CLI GA + BYOK + remote
  - VS Code weekly cadence, Autopilot, plugins, BYOK Business/Enterprise
  - Cloud coding agent rename + research/plan/branch-only modes + governance
  - github.com agentic code review GA + @copilot on any PR + Fix with Copilot
  - Model refresh, LTS, Auto discount, plan changes
de_emphasis:
  - GitHub Spark (excluded entirely)
  - enterprise/admin controls (light touch)
structural_preferences:
  - Opening "what's new at a glance" overview
  - Section order: CLI → VS Code → Cloud coding agent → github.com → Models & platform
  - Closing "try it this week" slide
  - No Q&A slide
  - Demo suggestions in speaker notes only (no demo slides)
source_files:
  - research/2026-04-22-copilot-cli-feb-to-apr-2026.md
  - research/2026-04-22-copilot-vscode-feb-to-apr-2026.md
  - research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md
  - research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md
  - research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md
version: 2
created: 2026-04-23
revised: 2026-04-22
---

# Presentation Outline

**Audience:** Software engineers already familiar with GitHub Copilot.
**Duration target:** ~60 minutes, ~50 slides (~1–1.5 min each).
**Arc:** A dense 12-week window that moved Copilot from "chat + agent mode" to a multi-experience, agentic platform. We walk it experience-by-experience, ending on the model and pricing shifts that touch every experience.

1. **Opening (3)** — Title, agenda, what's new at a glance
2. **Section 1 — Copilot CLI (10)** — Feb 25 GA, BYOK/local/offline, `--remote`, `auto`, metrics, C++, plan changes
3. **Section 2 — Copilot in VS Code (12)** — Weekly cadence, Autopilot, plugins, subagents, sandboxing, Chat Customizations, VS Code Agents app, built-in Copilot, BYOK Business/Enterprise
4. **Section 3 — Copilot cloud coding agent (10)** — Rename + research/plan/branch-only, new delegation entry points, session logs + Agent-Logs-Url, signed commits, `@copilot` on any PR, "Fix with Copilot", merge conflicts, validation & startup, governance
5. **Section 4 — Copilot on github.com (7)** — Agentic code review GA, PR experience evolution, chat polish, Claude/Codex agents, code review telemetry, PR title gen, Slack `@GitHub`
6. **Section 5 — Models & platform (7)** — Frontier refresh, Auto GA + discount, LTS + base-model cutover, data residency + FedRAMP, BYOK everywhere, deprecations, plan pause for individuals
7. **Closing (3)** — Cross-experience recap, try-it-this-week, resources

---

<!-- Slide 1 | Section: Opening | Type: title-slide -->

# GitHub Copilot: What Shipped Feb 1 – Apr 22, 2026

A 12-week tour of the releases that reshaped every Copilot experience.

**Speaker Notes:**
Set the tone: this is a dense window. Tell the audience we'll move experience-by-experience (CLI → VS Code → cloud agent → github.com → models) and land on concrete things they can try this week. Mention the audience assumption: everyone here already uses Copilot, so we skip the 101 and go straight to what's new. No live Q&A slide — invite interruptions throughout.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 2 | Section: Opening | Type: list -->

# Agenda

1. **Copilot CLI** — GA, BYOK, `--remote`, `auto`
2. **Copilot in VS Code** — weekly cadence, Autopilot, plugins, BYOK
3. **Copilot cloud coding agent** — rename + research/plan/branch-only
4. **Copilot on github.com** — agentic code review GA, PR experience, chat
5. **Models & platform** — frontier refresh, LTS, plan changes, governance
6. **Try it this week**

**Speaker Notes:**
Five experiences, one closing. Flag the deliberate order: CLI first (shortest, most change per square inch), then VS Code (most features), then cloud agent (biggest product pivot), then github.com (where most humans see Copilot), and finally models/platform (the cross-cutting layer). No separate admin section — we'll touch governance inline and keep it light.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md (section plan synthesized from all five)

---

<!-- Slide 3 | Section: Opening | Type: boxes -->

# What's new at a glance (Feb 1 – Apr 22, 2026)

- **CLI went GA** (Feb 25) and added BYOK/local, `--remote`, and `auto`.
- **VS Code moved to weekly Stable** (Mar 9) and shipped Autopilot, Agent Plugins, and built-in Copilot.
- **Cloud coding agent → cloud agent** (Apr 1); stopped being PR-only.
- **Code review went agentic and GA** for all paid plans (Mar 5).
- **Frontier models refreshed**: Opus 4.6/4.7, Sonnet 4.6, GPT-5.3-Codex, 5.4, 5.4-mini, Gemini 3.1 Pro.
- **Plan pause & tighter limits** for individuals (Apr 10/20).

**Speaker Notes:**
One slide, one elevator pitch. Stress that GitHub Spark is intentionally out of scope today. Note the two *directional* themes behind the bullets: (1) every experience grew agentic autonomy + observability, and (2) enterprise governance caught up. The last bullet is the one uncomfortable note — individual plan economics tightened in the final week of the window.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 4 | Section: Copilot CLI | Type: title-slide -->

# Section 1 — Copilot CLI

The terminal agent grew up.

**Speaker Notes:**
Frame the CLI arc in one sentence: "CLI went GA in February, and by late April it runs with any model, anywhere, remotely steerable, with admin-visible metrics." Everything in this section is one more axis along which that statement got more true.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 5 | Section: Copilot CLI | Type: single-point -->

# Feb 25 — Copilot CLI is generally available

The terminal-native agent leaves public preview for all paid Copilot plans, bundling hundreds of improvements shipped since September 2025.

**Speaker Notes:**
GA does not introduce a single feature — it promotes the whole preview experience. Plan gating: Pro, Pro+, Business, Enterprise. For Business/Enterprise, an admin has to enable CLI from the Policies page.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 6 | Section: Copilot CLI | Type: boxes -->

# What you get at GA

- **Three modes** — interactive, `/plan` (Shift+Tab), autopilot.
- **Built-in sub-agents** — Explore, Task, Code Review, Plan; runnable in parallel.
- **Review & undo** — `/diff`, `/review`, `Esc–Esc` rewind to any session snapshot.
- **Infinite sessions** — auto-compaction at ~95% context; repo memory across sessions.

**Speaker Notes:**
This is the "catalog" slide, trimmed to the four capabilities that matter most for this audience. Extensibility (MCP servers, `/plugin install owner/repo`, agent skills, `.agent.md` custom agents, `preToolUse`/`postToolUse` hooks) and installation options (npm / Homebrew / WinGet / install script / Codespaces / Dev Containers on macOS, Linux, Windows) are in these notes — pull them up if asked. Call out the two least obvious capabilities: (1) the `&` prefix on a prompt delegates that prompt to the cloud coding agent (preview of section 3), and (2) infinite sessions via auto-compaction means you don't have to restart mid-task. Demo suggestion: run `copilot` in a repo and delegate a multi-step task — show plan mode → autopilot → `/review` before commit.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 7 | Section: Copilot CLI | Type: single-point -->

# Apr 7 — Bring-your-own-key (BYOK), local models, and offline mode

Point the CLI at any OpenAI-compatible endpoint, Azure OpenAI, Anthropic, or a local runtime (Ollama, vLLM, Foundry Local) — and GitHub authentication becomes optional.

**Speaker Notes:**
This is a bigger deal than it sounds. Before Apr 7 the CLI only talked to GitHub-hosted routing. Now you can air-gap it. Important guarantee from the changelog: **no silent fallback** — if your provider config is invalid, the CLI errors out rather than leaking context to GitHub-hosted infra.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 8 | Section: Copilot CLI | Type: code-example -->

# BYOK: environment-variable driven

```bash
# Local Ollama
export COPILOT_PROVIDER_BASE_URL=http://localhost:11434
export COPILOT_MODEL=llama3.2
copilot

# Fully air-gapped (offline + local)
export COPILOT_PROVIDER_BASE_URL=http://localhost:11434
export COPILOT_MODEL=llama3.2
export COPILOT_OFFLINE=true
copilot
```

`COPILOT_PROVIDER_TYPE`: `openai` (default) | `azure` | `anthropic`. `COPILOT_OFFLINE=true` disables telemetry and blocks GitHub servers — but only guarantees isolation if your provider is also local.

**Speaker Notes:**
Call out that this slots cleanly into direnv, shell profiles, container images. Models need tool-calling, streaming, and ideally a 128k+ context window. Built-in sub-agents inherit the provider config. If the audience asks about cost: BYOK usage is billed by your chosen provider (the CLI research doesn't state anything about Copilot request-quota treatment for CLI BYOK, so don't claim that on stage).

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 9 | Section: Copilot CLI | Type: single-point -->

# Apr 13 — `copilot --remote`: steer a session from a phone

The CLI prints a link and a QR code; a running session becomes a first-class thing on github.com and in the GitHub Mobile apps.

**Speaker Notes:**
Mid-session you can send new messages, review/modify plans, switch between plan/interactive/autopilot, approve or deny permission prompts, and answer `ask_user` questions from a browser or phone. Public preview. This closes the loop with the cloud agent story — a local session now has a remote control interface without becoming a cloud session.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 10 | Section: Copilot CLI | Type: single-point -->

# Apr 17 — `auto` model selection GA in the CLI

Copilot picks the model per request and gives you a **10% premium-request discount** on paid plans.

**Speaker Notes:**
`auto` was already GA in JetBrains (Mar 12); it lands in the CLI on Apr 17. The router currently picks among GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, and Haiku 4.5. You can still pin a model with `/model` or `--model`. Demo suggestion: switch models mid-session in the CLI with `/model` and show the same in VS Code's model picker.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 11 | Section: Copilot CLI | Type: list -->

# Admin observability: CLI enters the metrics API

- **Feb 27** — enterprise-level CLI activity
- **Mar 5** — user-level CLI activity
- **Mar 17** — organization-level CLI activity
- **Apr 2** — per-user CLI activity in organization reports
- **Apr 10** — CLI folded into **top-level totals** and `totals_by_feature` / `totals_by_language_feature` / `totals_by_model_feature`

**Speaker Notes:**
Keep this tight — two minutes max. The important point: from Apr 10 onward, any dashboard you had that measured "IDE usage" now reports combined IDE+CLI. If your chargeback reports suddenly spiked on Apr 10, that's why. Light touch on enterprise/admin per audience preference.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 12 | Section: Copilot CLI | Type: list -->

# Also in the window

- **Apr 1** — `/fleet` runs multiple sub-agents in parallel (experimental blog post).
- **Apr 6** — Rubber Duck: cross-family second-opinion review (experimental).
- **Apr 22** — Microsoft **C++ Language Server** public preview for symbol-accurate intelligence.
- **Apr 20** — Pro/Pro+/Student changes surface as warning notifications inside the CLI.

**Speaker Notes:**
Tight roundup — this is the "what else shipped" slide the audience wants in their notes. `/fleet` and Rubber Duck are `/experimental`, interesting to engineers but not to bet production on. C++ LSP is the first native language-server integration for the CLI. The Apr 20 notification is the CLI's way of surfacing the plan-pause story we'll return to in section 5.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 13 | Section: Copilot CLI | Type: recap -->

# CLI recap

GA in February; by late April the CLI runs with **any model**, **anywhere**, is **remotely steerable**, and is **visible to admins** — with a 10% discount when you let it pick.

**Speaker Notes:**
One-line summary you want the audience to walk out with. Transition: "the same 'agentic + observable + extensible' story plays out in VS Code, only with twice the slide count."

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 14 | Section: Copilot in VS Code | Type: title-slide -->

# Section 2 — Copilot in VS Code

From "chat + agent mode" to a fully agentic, multi-experience platform.

**Speaker Notes:**
Eight stable releases shipped in this window: v1.110 (Feb monthly, released Mar 4) plus seven weekly releases v1.111–v1.117. Frame this as the most change-per-week of any experience.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 15 | Section: Copilot in VS Code | Type: single-point -->

# Mar 9 — VS Code Stable goes weekly

v1.111 is the first weekly Stable release. Every Copilot-in-VS-Code feature after this ships under a weekly cadence.

**Speaker Notes:**
This is the structural announcement that makes everything else make sense. The monthly cadence shipped v1.110 (the big "February" release dated Mar 4). After v1.111, each weekly release adds 3–6 focused items. Engineering scaffolding changes (test-plan pipelines, media-to-issue automation) enabled the shift.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 16 | Section: Copilot in VS Code | Type: table -->

# The three-level permissions picker (v1.111)

| Level | Behavior |
|---|---|
| **Default Approvals** | Uses your configured approvals; tools that require approval prompt. |
| **Bypass Approvals** | Auto-approves all tool calls, auto-retries on errors. |
| **Autopilot** (Preview) | Auto-approves, auto-retries, **auto-answers questions**, iterates until the agent calls `task_complete`. |

Setting: `chat.autopilot.enabled` (off in Stable, on in Insiders). Bypass/Autopilot gate behind a first-run warning.

**Speaker Notes:**
Autopilot is the first user-facing **loop-termination contract** in Copilot-in-VS-Code. The agent owns the "am I done?" decision via the dedicated `task_complete` tool. Demo suggestion: VS Code agent mode edit across 3 files in Autopilot and watch it call `task_complete`. Extended to Copilot CLI sessions in v1.112.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 17 | Section: Copilot in VS Code | Type: boxes -->

# Agent plugins (v1.110, Experimental)

- Prepackaged bundles of **skills, commands, agents, Model Context Protocol (MCP) servers, hooks**.
- Installed from **GitHub repo marketplaces** (`copilot-plugins`, `awesome-copilot`) — and you can add your own, including Claude-style (`anthropics/claude-code`).
- Enable via `chat.plugins.enabled`; browse via `@agentPlugins` in the Extensions view.
- v1.113 adds a plugin marketplace management UI + `vscode://chat-plugin/…` URL handlers.

**Speaker Notes:**
This is the extensibility headline of v1.110. The point for an engineering audience: plugins are *just git repos*. Your team can publish an internal marketplace as a private repo and control rollout via `chat.plugins.marketplaces`. Org-managed setting.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 18 | Section: Copilot in VS Code | Type: comparison -->

# Edit Mode deprecated; Ask Mode becomes a custom agent (v1.110)

**Edit Mode** — deprecated, hidden by default (`chat.editMode.hidden`), removed at v1.125. "Agent mode now handles everything edit mode can do and more."

**Ask Mode** — backed by a **custom-agent definition**. Consequence: you no longer need a new session to switch between ask and agent mode. `View edit agent` surfaces the declaration so you can fork it as a template.

**Speaker Notes:**
Practical: stop teaching new joiners about Edit Mode. The mode-switch friction is the real UX win here — ask mode now lives inside the same session as your agent work, not beside it.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 19 | Section: Copilot in VS Code | Type: list -->

# Smarter sessions (v1.110)

- **Session memory** — Plan-agent plans persist across turns and survive compaction.
- **Context compaction** — auto at the window limit; manual with `/compact`, including steering: `/compact focus on the database schema decisions`.
- **Fork a chat session** — `/fork`, or hover-a-request → *Fork Conversation* to branch from a checkpoint.
- **Explore subagent** — Plan agent delegates codebase research to a read-only Explore subagent on fast models (Haiku 4.5, Gemini 3 Flash).

**Speaker Notes:**
Call these the "session quality of life" group. The steerable `/compact` is the sleeper feature — it lets you trim history without losing the decisions you care about.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 20 | Section: Copilot in VS Code | Type: list -->

# The security story (easy to conflate)

1. **Agent permissions** (v1.111) — *who decides if a tool runs*.
2. **Terminal sandboxing** (improved v1.110) — `chat.tools.terminal.sandbox.*` with `allowTrustedDomains`.
3. **MCP server sandboxing** (v1.112) — per-`mcp.json` `"sandboxEnabled": true` on macOS/Linux.
4. **Agent network filter** (v1.116, group policy) — `chat.agent.allowedNetworkDomains` / `deniedNetworkDomains` for `fetch` and the integrated browser.

**Speaker Notes:**
Call out that these are four orthogonal concepts shipping in the same window. Easy to confuse on code-review. Light touch on (4) per audience preferences — mention it as a group policy that enterprise admins will want to know exists.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 21 | Section: Copilot in VS Code | Type: list -->

# Visibility & debugging

- **Agent Debug panel** (v1.110, Preview) — chronological view of chat customization events, system prompts, tool calls; shows which prompt files, skills, hooks loaded.
- **`/troubleshoot` skill** (v1.112) — diagnose a stuck agent from inside chat.
- **Exportable JSONL logs** (v1.112) — share a session for bug reports.
- **Debug previous sessions** (v1.114) + **persistent logs across restarts** (v1.116).

**Speaker Notes:**
Answer to the most common question engineers had in preview: "why did the agent just do that?" Open via Command Palette → `Developer: Open Agent Debug Panel`, or the gear in Chat view → *View Agent Logs*.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 22 | Section: Copilot in VS Code | Type: table -->

# Extensibility, release by release

| Release | Shipped |
|---|---|
| **v1.111** | Agent-scoped hooks (YAML frontmatter on `.agent.md`). |
| **v1.112** | Sandboxed local Model Context Protocol (MCP) servers; monorepo-parent customization discovery; agent image & binary file support. |
| **v1.113** | **Chat Customizations editor** — unified UI over instructions / prompts / agents / skills / hooks / MCP / plugins; nested subagents; thinking-effort submenus in the model picker; MCP in Copilot CLI & Claude agents. |

**Speaker Notes:**
A visual timeline of the "fill in the gaps" releases that made v1.110's extensibility layer actually usable. The Chat Customizations editor (v1.113) is the one to highlight: before it, managing seven kinds of customization meant navigating seven settings/doc pages. MCP = Model Context Protocol, the open standard Copilot uses to talk to tool servers.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 23 | Section: Copilot in VS Code | Type: single-point -->

# Apr 8 — Visual Studio Code Agents, the companion app (v1.115)

A standalone desktop app (Insiders-only, Preview) that lets you monitor and steer VS Code agent sessions without the editor in the foreground.

**Speaker Notes:**
Think of it as the VS Code analogue to `copilot --remote`. Pair with the `send_to_terminal` tool (same release) that feeds commands into background terminals — you can keep long-running tasks going while you're away from the editor. Insiders-only for now.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 24 | Section: Copilot in VS Code | Type: single-point -->

# Apr 15 — GitHub Copilot is now built into VS Code (v1.116)

No more extension install. Copilot ships as a built-in. The JS/TS Chat Features extension handles language-specific behaviors.

**Speaker Notes:**
Practical consequence: new machines get Copilot the moment they open VS Code (subject to sign-in + plan). Same release adds tool confirmation **carousel** (batch multiple pending approvals), agent network filter group policy, and foreground-terminal support for `send_to_terminal`.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 25 | Section: Copilot in VS Code | Type: single-point -->

# Apr 22 — BYOK for Copilot Business & Enterprise (v1.117)

Teams reuse API keys for Anthropic, Gemini, OpenAI, OpenRouter, Azure, Ollama, Foundry Local. Usage is billed by your provider and **doesn't count against Copilot quotas**. Policy enabled by default.

**Speaker Notes:**
This mirrors the CLI BYOK story (Apr 7), six weeks later, in VS Code and gated for Business/Enterprise plans. Same day: incremental block-by-block chat rendering (Experimental) and Copilot CLI launchable from any terminal profile. The BYOK policy is org-managed — the default of "on" is the headline for admins.

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 26 | Section: Copilot in VS Code | Type: recap -->

# VS Code recap

Weekly cadence → Autopilot → plugins + subagents + sandboxing → built-in Copilot → BYOK. The platform no longer distinguishes "chat" from "agent".

**Speaker Notes:**
Transition: "Two of the VS Code releases this window — v1.110's `&` background delegation and v1.115's companion app — exist because of what happens *in the cloud*. That's section 3."

Sources: research/2026-04-22-copilot-vscode-feb-to-apr-2026.md

---

<!-- Slide 27 | Section: Copilot cloud coding agent | Type: title-slide -->

# Section 3 — Copilot cloud coding agent

The async, in-cloud agent that opens PRs while you're asleep.

**Speaker Notes:**
Remind the audience of the shape: assign an issue (or mention `@copilot`, or delegate from VS / Raycast / Mobile / Jira) → agent spins up its own Actions-backed dev environment → investigates, edits, validates → opens (or doesn't open) a PR. This section covers the biggest product pivot of the window.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 28 | Section: Copilot cloud coding agent | Type: single-point -->

# Apr 1 — Rename + research / plan / branch-only modes

"Copilot coding agent" → **Copilot cloud agent**. No longer PR-only: **research** (answer a question), **implementation plan** (approve before coding), **branch-only** (push without opening a PR), or the full PR workflow.

**Speaker Notes:**
This is the single biggest conceptual shift in the window. Before Apr 1, the deliverable was always "a draft PR." After Apr 1, the deliverable is whatever you asked for. Naming caveat: audit-log and usage-metrics fields still read `coding_agent` at window close — GitHub says the schema will be updated "in the coming weeks." Demo suggestion: delegate an Issue to the cloud agent and show the PR.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 29 | Section: Copilot cloud coding agent | Type: diagram -->

# Execution flow

```
delegation entry point  (issue / PR / Agents tab / VS / Raycast / Mobile / Jira / REST)
        │
        ▼
Copilot control plane (policy check + model routing + audit event)
        │
        ▼
GitHub Actions runner  (Linux default | Windows opt-in | self-hosted | larger)
  ├─ built-in: clone, start agent firewall
  ├─ .github/workflows/copilot-setup-steps.yml  (your setup)
  ├─ agent loop: plan → tools → edits → subagents
  ├─ validation (parallel): CodeQL, GHAD, secret scanning, Copilot code review
  └─ commit (signed, co-author = delegator)
       with trailer  Agent-Logs-Url: <session log link>
        │
        ▼
push → optionally open draft PR
```

**Speaker Notes:**
Walk top-to-bottom. The single most important box for the audience is `copilot-setup-steps.yml` — **that** is where you teach the agent to build your project. The job must be named `copilot-setup-steps` or the agent ignores the file.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 30 | Section: Copilot cloud coding agent | Type: list -->

# New delegation entry points & intake channels in the window

- **Feb 17** — Visual Studio 2026 (18.1.0+): *Send to Copilot Coding Agent* button.
- **Feb 17** — Raycast (macOS/Windows): *Assign Issue to Copilot*, *Create Task*, *View Tasks*; Mar 20 adds live log streaming.
- **Mar 5** — **Jira Cloud** via Rovo — public preview; Jira issues assigned to Copilot.
- **Feb 11 → Apr 8** — GitHub Mobile: model picker, Live Activities, refreshed Copilot tab with native session logs, research/plan/branch-only on mobile.
- **Mar 24 / Apr 15** — REST API: org repo access (preview) + enterprise policy endpoints.
- **Mar 30** — **Slack** `@GitHub`: create issues (and sub-issues) from Slack with Copilot — an adjacent intake channel that feeds the same agent workflow.

**Speaker Notes:**
The agent stopped being a github.com-only feature this window. For an engineering team: the Visual Studio button and Raycast integration are the two likely to show up on your desktop first. The Slack entry isn't a delegation entry point per se — it's an *intake* channel that creates the issues you then assign to Copilot — but it lives in the same workflow and belongs in the same mental model.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 31 | Section: Copilot cloud coding agent | Type: list -->

# `@copilot` on pull requests — three upgrades

- **Mar 24** — `@copilot` can make changes to **any** PR, not just agent-opened ones. Runs on the cloud agent; pushes commits to the existing branch. (Forks not supported.)
- **Mar 26** — `@copilot Merge in main and resolve the conflicts` — canonical phrasing.
- **Apr 13** — **"Fix with Copilot"** button on the merge-conflict page: three clicks, prepopulated comment, agent fixes, verifies build/tests, pushes.

**Speaker Notes:**
This is the PR-lifecycle trilogy. Practical: teach your team `@copilot Fix the failing tests` and `@copilot Address this comment` as default shortcuts. Demo suggestion: add the "Fix with Copilot" demo here *and* the "request Copilot code review on a PR" demo at the end of section 4 — keep them separate to show different parts of the PR flow.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 32 | Section: Copilot cloud coding agent | Type: list -->

# Trust & auditability

- **Apr 3** — **Signed commits**, unblocking the "Require signed commits" ruleset. Copilot is author, delegator is co-author.
- **Mar 20** — **`Agent-Logs-Url` commit trailer**: every agent commit links back to its session log.
- **Mar 19** — Richer session logs: setup-step output, subagent activity (collapsed by default).
- **Mar 25** — Per-user `used_copilot_coding_agent` flag in usage metrics; Apr 10 adds DAU/WAU/MAU aggregates.

**Speaker Notes:**
This is the "can I actually let it commit in production?" slide. The answer in this window is "yes, with a paper trail." Walk through: blame points to a signed commit → commit trailer points to a session log → session log exposes subagent activity → audit event `agent_session.task` records `actor_is_agent`.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 33 | Section: Copilot cloud coding agent | Type: list -->

# Performance & quality

- **Mar 17** — **Semantic code search tool** added to the agent.
- **Mar 18** — Configurable **validation tools** (CodeQL, GitHub Advisory Database (GHAD), secret scanning, Copilot code review) per repo.
- **Mar 19** — Startup **50% faster**.
- **Mar 13** — Opt-in: skip human approval for agent-triggered Actions workflows.
- **Apr 10** — Validation tools run in **parallel** → 20% faster.

**Speaker Notes:**
A run-of-the-mill "ops" slide. The self-reviewing-PR story (Copilot code review baked into validation) means PRs arrive already commented on — which saves reviewer time but adds noise if your team isn't used to it. The Mar 13 opt-in is the one to flag for security-conscious teams: it lets CCA-triggered workflows run without a human approval gate.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 34 | Section: Copilot cloud coding agent | Type: table -->

# Governance catches up — what admins gained, by layer

| Layer | Before this window | After this window |
|---|---|---|
| **Runner OS** | Linux-only | Linux + Windows (Feb 18, via `runs-on` override) |
| **Enterprise policy plane** | Fragmented settings | **Enterprise AI Controls / Agent Control Plane GA** (Feb 26) — AI policies, audit, MCP registry, `.github/agents/*.md` push protection |
| **Org defaults** | Enterprise-level only | **Org-level runner defaults + lockdown** and **org-level firewall** (Apr 3) |
| **Turn-on granularity** | All-or-nothing per enterprise | **Per-org via custom properties** + three new REST endpoints (Apr 15) |

**Speaker Notes:**
Light touch per audience preferences. Summary in one sentence: "Before this window, turning the agent on was all-or-nothing at the enterprise; after this window, admins can gate it by custom property, default the runner, and lock the firewall at the org level." The Feb 26 Agent Control Plane is the centerpiece — the rest are refinements on top of it.

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 35 | Section: Copilot cloud coding agent | Type: recap -->

# Cloud agent recap

The cloud agent stopped being a PR-only product, grew five new delegation entry points, signs its commits, traces every commit to a session log, and is now governable per-org.

**Speaker Notes:**
Transition: "Everything we just described has a github.com UI. That's where the rest of your team sees Copilot."

Sources: research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md

---

<!-- Slide 36 | Section: Copilot on github.com | Type: title-slide -->

# Section 4 — Copilot on github.com

Where most humans meet Copilot: PR pages, code review, chat.

**Speaker Notes:**
Three storylines: (a) the PR page became the primary place you *talk to* Copilot, (b) code review went agentic, (c) Claude and Codex joined as first-class agents alongside Copilot.

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 37 | Section: Copilot on github.com | Type: single-point -->

# Mar 5 — Copilot code review is agentic and GA

Runs on an **agentic tool-calling architecture** backed by GitHub Actions; gathers broader repo context (code, directory structure, references) so feedback reflects how your changes fit the larger architecture. **GA for Pro, Pro+, Business, and Enterprise.**

**Speaker Notes:**
Two operational facts the audience needs: (1) it consumes free Actions minutes on GitHub-hosted runners; larger runners are billed per-minute. (2) If Actions is unavailable, reviews fall back to a more limited non-agentic review. Language-agnostic; excludes lockfiles, log files, SVGs. Demo suggestion: request Copilot code review on a PR on github.com — show the tool-call trace in the review.

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 38 | Section: Copilot on github.com | Type: table -->

# Code review telemetry (the April cascade)

| Date | New metric |
|---|---|
| **Apr 6** | `used_copilot_code_review_active` vs `_passive` per user |
| **Apr 8** | `total_merged_reviewed_by_copilot` + `median_minutes_to_merge_copilot_reviewed` |
| **Apr 22** | Daily/weekly/monthly **active** + **passive** CCR user aggregates |

Active (assigned Copilot, re-requested, or applied a suggestion) always trumps passive on the same day.

**Speaker Notes:**
The punchline: you can now separate "my team is *using* code review" from "code review ran because of a repo policy and no one engaged." Useful for rollout measurement. Light touch.

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 39 | Section: Copilot on github.com | Type: list -->

# The PR page, piece by piece

- **Feb 25** — **Generate PR titles** from commit messages (GA on the web).
- **Mar 5** — Per-comment **model picker** for `@copilot` in PR comments.
- **Mar 24** — `@copilot` can change **any** PR.
- **Mar 26** — `@copilot` resolves merge conflicts.
- **Apr 13** — **"Fix with Copilot"** three-click button on conflict pages.
- Plus: Copilot code review runs as an agentic reviewer.

**Speaker Notes:**
This is the consolidated "PR page walkthrough" slide — useful for somebody who wants one screenshot's worth of "what changed." Note: model picker is still github.com-only and PR comments only (not PR review comments) as of Apr 22.

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 40 | Section: Copilot on github.com | Type: list -->

# Copilot Chat on github.com

- **Feb 4** — Tool-call visualization + chat export (JSON/Markdown) + repo-attachment search.
- **Feb 25** — Model-native **web search** inside chat.
- **Mar 11** — **Repo file-tree explorer** inside chat (preview).

**Speaker Notes:**
Chat on github.com quietly became a competitive experience to the IDE chat — particularly for cross-repo questions, where the file-tree explorer and web search make it the better starting point. (The Mar 30 Slack `@GitHub` integration is an adjacent intake channel, not a github.com chat feature — we covered it on Slide 30.)

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 41 | Section: Copilot on github.com | Type: single-point -->

# Feb 4 / Feb 26 — Claude and Codex as first-class agents

Claude (Anthropic) and Codex (OpenAI) join Copilot as agents assignable from the **Assignees** dropdown. Feb 4 → Pro+ and Enterprise; Feb 26 → Business and Pro. Apr 14 → per-session model picker for each agent.

**Speaker Notes:**
Two points: (1) No additional subscription; included with your Copilot plan. Each session consumes one premium request during preview. (2) You can assign an issue to multiple agents to compare approaches — that's a diff review UX that didn't exist before this window.

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 42 | Section: Copilot on github.com | Type: recap -->

# github.com recap

The PR page is where you talk to Copilot now. Code review went agentic + GA. Chat got web search and a file-tree explorer. Claude and Codex are first-class agents.

**Speaker Notes:**
Transition: "Every one of those UIs has a model behind it. The model lineup changed dramatically this window — and so did the pricing."

Sources: research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 43 | Section: Models & platform | Type: title-slide -->

# Section 5 — Models & platform

The cross-cutting layer: what's under the model picker, what it costs, and who can use it.

**Speaker Notes:**
Light touch on admin minutiae per audience preferences. Focus on the model refresh (what's new in the picker today) and the two pricing pivots (Auto discount, individual plan pause).

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 44 | Section: Models & platform | Type: table -->

# Frontier model refresh

| Date | Model | Multiplier |
|---|---|---|
| Feb 5 | **Claude Opus 4.6** (GA) | 3× |
| Feb 9 | **GPT-5.3-Codex** (GA) | 1× |
| Feb 17 | **Claude Sonnet 4.6** (GA) | 1× |
| Feb 19 | **Gemini 3.1 Pro** (public preview) | 1× |
| Mar 5 | **GPT-5.4** (GA) | 1× |
| Mar 17 | **GPT-5.4 mini** (GA) | 0.33× |
| Apr 16 | **Claude Opus 4.7** (GA) | 7.5× (promo through Apr 30) |

Deprecated in window: Claude 4.1, GPT-5, GPT-5.1-Codex family, Gemini 3 Pro; Sonnet 4 announced for May 1.

**Speaker Notes:**
Close to a full generation refresh in 10 weeks. For the audience: the practical picker-order is Opus 4.7 (hard agentic tasks), GPT-5.4 or Sonnet 4.6 (day-to-day), 5.4-mini or Haiku 4.5 (fast).

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 45 | Section: Models & platform | Type: single-point -->

# Auto model selection: GA in JetBrains (Mar 12) and CLI (Apr 17), with a 10% premium-request discount

GitHub's router picks the model per request; paid plans get 10% off premium requests. Usage metrics resolve Auto back to the actual models used (Mar 20).

**Speaker Notes:**
The discount is the quiet behavior lever: if you have no strong model preference, Auto is cheaper by default. The Mar 20 metrics change matters for chargeback — Auto no longer shows up as a black-box row.

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 46 | Section: Models & platform | Type: single-point -->

# Mar 18 — GPT-5.3-Codex designated as the first **long-term support (LTS) model**

Available for 12 months from launch (through Feb 4, 2027) for Business and Enterprise; becomes the **new base model** on **May 17, 2026**, replacing GPT-4.1.

**Speaker Notes:**
Two new ideas packed in: **LTS model** = a model GitHub commits to keeping available for 12 months. **Base model** = what Business/Enterprise gets when no other model is policy-enabled. GPT-4.1 remains force-enabled at 0× for now. If you manage a Copilot policy, this is the one slide you'll revisit.

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 47 | Section: Models & platform | Type: list -->

# BYOK is now everywhere that matters

- **Apr 7** — Copilot **CLI**: OpenAI-compatible, Azure OpenAI, Anthropic, local (Ollama / vLLM / Foundry Local); offline mode.
- **Apr 2** — Copilot **SDK** public preview with BYOK for OpenAI, Microsoft Foundry, Anthropic.
- **Apr 22** — **VS Code** BYOK GA for Business & Enterprise; billed by the provider, does not count against Copilot quotas.

**Speaker Notes:**
This is the "Copilot is a front-end, not a model provider" slide. Three announcements, one theme. Demo suggestion (already placed in section 1): switch models in the CLI and in VS Code.

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 48 | Section: Models & platform | Type: single-point -->

# Apr 13 — Data residency (US+EU) and FedRAMP Moderate GA

Data-resident routes requests entirely through US- or EU-regional (or FedRAMP-compliant) endpoints. Carries a **+10% multiplier** on top of the model's normal multiplier.

**Speaker Notes:**
Light touch. For regulated industries this is the unlock; for everyone else it's context. Pair with Feb 26's Enterprise AI Controls GA (agent control plane, audit-log `actor_is_agent`, MCP registry) — together they're the enterprise governance backbone now.

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 49 | Section: Models & platform | Type: list -->

# Apr 10 → Apr 20 — The plan-pause for individuals

- **Apr 10** — New **Pro trials paused**; Opus 4.6 Fast retired from Pro+.
- **Apr 20** — New sign-ups for **Pro / Pro+ / Student paused**; **tighter individual rate limits**; **Opus models removed from Pro**.
- Surfaced as warning notifications inside **Copilot CLI and VS Code**.

**Speaker Notes:**
The uncomfortable slide. GitHub's stated reason is infrastructure strain and trial abuse. Emphasis per audience: our audience is an internal team likely on Business or Enterprise, so the practical impact is small — but contractors and new joiners in free-tier-land will feel it. Apr 20 also removed Opus from the Pro tier; Opus 4.7 launched Apr 16 was Pro+/Business/Enterprise only.

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md, research/2026-04-22-copilot-cli-feb-to-apr-2026.md

---

<!-- Slide 50 | Section: Models & platform | Type: recap -->

# Models & platform recap

A full frontier refresh, LTS commitments, Auto discount, BYOK everywhere, data residency + FedRAMP — and a sharp pull-back on the consumer growth funnel.

**Speaker Notes:**
Transition into the closing: "Across every experience, three arcs: more autonomy, more observability, more governance. Here's what to do on Monday."

Sources: research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 51 | Section: Closing | Type: boxes -->

# Cross-experience recap

- **Autonomy** — Autopilot in VS Code; autopilot + `/fleet` in CLI; research/plan/branch-only in the cloud agent.
- **Observability** — Agent Debug panel; exportable JSONL logs; `Agent-Logs-Url` trailer; CLI in the metrics API.
- **Extensibility** — Agent plugins; MCP everywhere; custom agents; BYOK in CLI, SDK, VS Code.
- **Governance** — Enterprise AI Controls GA; signed commits; org firewall/runner; data residency + FedRAMP.

**Speaker Notes:**
One slide, four arcs. The audience should be able to place any announcement from the deck into one of these four boxes — that's the mental model to walk out with.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md

---

<!-- Slide 52 | Section: Closing | Type: list -->

# Try it this week

1. **Install the CLI**: `brew install copilot-cli` (or `npm install -g @github/copilot`, or WinGet) — run `copilot` in a real repo and try `/plan` + `&` background delegation.
2. **Switch on Autopilot in VS Code Insiders** for a throwaway branch; watch it call `task_complete`.
3. **Delegate an issue** to the cloud agent, then ask `@copilot` to fix a failing test on the resulting PR.
4. **Request Copilot code review** on your next PR (assign `@copilot` or `gh pr edit --add-reviewer @copilot`).
5. **Try Auto** (`/model auto` in the CLI, or the model picker in VS Code) for the 10% discount.
6. **Configure `.github/workflows/copilot-setup-steps.yml`** in one of your repos so the cloud agent builds it correctly.

**Speaker Notes:**
Keep this concrete and short. The order is deliberately "easiest first." Items 3 and 4 are the two PR-flow demos; item 6 is the "unblock the cloud agent in our codebase" action item. If anyone asks about BYOK, point them at Apr 22 VS Code BYOK (for Business/Enterprise) or Apr 7 CLI BYOK.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md

---

<!-- Slide 53 | Section: Closing | Type: list -->

# Resources

- **GitHub Changelog** — `github.blog/changelog` (primary source for every date in this deck).
- **VS Code release notes** — `code.visualstudio.com/updates/v1_110` through `v1_117`.
- **Docs: billing & requests** — `docs.github.com/en/copilot/concepts/billing/copilot-requests`.
- **Docs: customize the agent environment** — `docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment`.
- **Docs: CLI BYOK** — `docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models`.

**Speaker Notes:**
Final slide. Offer to share the deck and the research reports. Invite questions informally — we intentionally skipped a Q&A slide.

Sources: research/2026-04-22-copilot-cli-feb-to-apr-2026.md, research/2026-04-22-copilot-vscode-feb-to-apr-2026.md, research/2026-04-22-copilot-cloud-coding-agent-feb-to-apr-2026.md, research/2026-04-22-copilot-on-github-com-feb-to-apr-2026.md, research/2026-04-22-copilot-models-and-platform-feb-to-apr-2026.md
