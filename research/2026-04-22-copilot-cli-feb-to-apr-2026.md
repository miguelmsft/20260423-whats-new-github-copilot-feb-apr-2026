# Research Report: GitHub Copilot CLI — What shipped Feb 1 – Apr 22, 2026

**Date:** 2026-04-22
**Researcher:** Copilot Web Researcher Agent
**Topic slug:** copilot-cli-feb-to-apr-2026
**Sources consulted:** 28 web pages and 1 GitHub release API endpoint (github/copilot-cli), totaling 29 URLs enumerated in §14. Breakdown: 12 GitHub Blog changelog entries in-window, 2 GitHub Blog longform posts in-window, 5 GitHub Docs pages, 1 pre-window changelog cited for continuity, 8 secondary/tangential changelog entries, and 1 release API endpoint.

> **Scope reminder.** This report covers GitHub Copilot **CLI** (the terminal-native coding agent) and only announcements dated **Feb 1, 2026 – Apr 22, 2026 inclusive**. Items outside this window (e.g., the Jan 21 2026 `plan` / steering release, the Jan 28 2026 ACP public preview, the September 2025 public preview) are referenced only where they are needed as context to make an in-window announcement comprehensible. GitHub Spark, VS Code Copilot features, and the Copilot cloud (coding) agent are out of scope and covered only where a CLI feature directly touches them (e.g., `&`-prefix background delegation, `--remote`).

---

## Executive Summary

The Feb–Apr 2026 window is dominated by one marquee announcement and a steady cadence of follow-on capability drops. On **February 25, 2026**, GitHub declared **Copilot CLI generally available** for all paid Copilot plans, promoting the terminal agent out of the public preview it had been in since September 2025 and shipping a polished, agentic terminal experience (plan/autopilot modes, specialized sub-agents, MCP, plugins, skills, hooks, infinite-session auto‑compaction, and first‑class Windows support). Over the next eight weeks, GitHub aggressively extended the product along four axes: **openness** (BYOK / local / offline models on Apr 7), **remote operability** (`copilot --remote` and mobile steering on Apr 13), **model routing** (Copilot `auto` model selection GA in the CLI on Apr 17 with a 10% premium-request discount), and **language intelligence** (Microsoft C++ Language Server public preview on Apr 22).

In parallel, GitHub closed the observability gap for admins: CLI activity entered the Copilot usage-metrics API at **enterprise** (Feb 27), **user** (Mar 5), **organization** (Mar 17), and finally **per-user-in-org** (Apr 2) granularity, and then — on **April 10** — CLI activity was folded into the **top-level totals and `totals_by_feature` / `totals_by_language_feature` / `totals_by_model_feature` breakdowns**, meaning dashboards that previously measured only IDE usage now report combined IDE+CLI activity. Two research-flavored blog posts (`/fleet` parallel sub-agents on Apr 1 and Rubber Duck cross-family second-opinion review on Apr 6) document experimental capabilities that are interesting to an engineering audience even though they ship under `/experimental`.

The one piece of contextual bad news in the window lands Apr 20: **Copilot Pro / Pro+ / Student signups were paused**, Opus models were removed from Pro, and tighter per-plan rate limits took effect — surfaced to users as **warning notifications inside the Copilot CLI** (and VS Code). For a presentation to engineers already familiar with Copilot, the narrative arc is: *"CLI went GA in February, and by late April it runs with any model, anywhere, remotely steerable, with admin-visible metrics — but individual plan economics tightened sharply in the last week of the window."*

---

## Table of Contents

1. [Overview & timeline](#1-overview--timeline)
2. [Key concepts (brief pre-window context)](#2-key-concepts-brief-pre-window-context)
3. [Feb 25, 2026 — Copilot CLI GA (marquee release)](#3-feb-25-2026--copilot-cli-ga-marquee-release)
4. [Apr 7, 2026 — BYOK, local models, and offline mode](#4-apr-7-2026--byok-local-models-and-offline-mode)
5. [Apr 13, 2026 — Remote control CLI sessions (`--remote`)](#5-apr-13-2026--remote-control-cli-sessions---remote)
6. [Apr 17, 2026 — Copilot `auto` model selection in CLI](#6-apr-17-2026--copilot-auto-model-selection-in-cli)
7. [Apr 22, 2026 — C++ Language Server public preview](#7-apr-22-2026--c-language-server-public-preview)
8. [Enterprise observability: CLI in Copilot usage metrics (Feb 27 → Apr 10)](#8-enterprise-observability-cli-in-copilot-usage-metrics-feb-27--apr-10)
9. [Plan & pricing changes that surface inside the CLI (Apr 20)](#9-plan--pricing-changes-that-surface-inside-the-cli-apr-20)
10. [Research / experimental capabilities in the window](#10-research--experimental-capabilities-in-the-window)
11. [Installation, auth, and command surface (as of Apr 22, 2026)](#11-installation-auth-and-command-surface-as-of-apr-22-2026)
12. [What else shipped — short appendix](#12-what-else-shipped--short-appendix)
13. [Research limitations / open questions](#13-research-limitations--open-questions)
14. [Complete reference list](#14-complete-reference-list)

---

## 1. Overview & timeline

Chronological view of every Copilot-CLI-relevant item published on github.blog in the window (inclusive). Bold = headline releases.

| Date (2026) | Item | Type |
|---|---|---|
| **Feb 25** | **GitHub Copilot CLI is now generally available** | GA |
| Feb 27 | Copilot usage metrics now includes **enterprise-level** CLI activity | Metrics |
| Mar 02 | Copilot metrics now includes plan mode (IDE; context for `totals_by_feature` family) | Metrics |
| Mar 05 | Copilot usage metrics now includes **user-level** CLI activity | Metrics |
| Mar 17 | Copilot usage metrics now includes **organization-level** CLI activity | Metrics |
| **Apr 01** | Blog: *Run multiple agents at once with `/fleet` in Copilot CLI* | Blog (feature doc) |
| Apr 02 | Per-user CLI activity in organization reports | Metrics |
| **Apr 06** | Blog: *Copilot CLI combines model families for a second opinion* (Rubber Duck) | Blog (experimental) |
| **Apr 07** | **Copilot CLI now supports BYOK and local models** | Release |
| Apr 10 | CLI activity folded into **top-level totals + feature breakdowns** | Metrics (breaking) |
| **Apr 13** | **Remote control CLI sessions on web and mobile — public preview** (`copilot --remote`) | Preview |
| **Apr 17** | **Copilot CLI supports Copilot `auto` model selection** (GA in CLI) | GA |
| Apr 20 | Changes to Copilot plans for individuals (CLI shows limit warnings) | Plan/pricing |
| **Apr 22** | **C++ code intelligence for Copilot CLI — public preview** | Preview |

Pre-window context only (NOT announcements in the window, referenced for continuity):

- **Sep 2025** — Copilot CLI enters public preview ("Since launching in public preview in September 2025 , we've shipped hundreds of improvements…" — Feb 25 GA changelog).
- **Jan 21 2026** — `/plan` steering mode and `gh copilot cli install` via GitHub CLI.
- **Jan 28 2026** — Agent Client Protocol (ACP) support entered public preview (`copilot --acp`). The GA announcement's "Extensible with MCP, plugins, and skills" section builds on this.

---

## 2. Key concepts (brief pre-window context)

A 30-second refresher so the in-window announcements are legible:

- **Copilot CLI** is a terminal-native agent distributed as an npm package (`@github/copilot`) and via Homebrew / WinGet / install script. It is *not* the `gh` GitHub CLI, though `gh copilot cli install` (Jan 21, 2026, pre-window) bootstraps it.
- **Agentic loop.** Copilot CLI operates in **interactive**, **plan**, or **autopilot** mode. It owns a toolbelt (shell, file edit, grep/glob, web_fetch, task sub-agents, MCP servers, skills) and a permission system (`--allow-tool`, `--deny-tool`, `--yolo`).
- **Sub-agents.** A `task` tool spawns specialized sub-agents (Explore, Task, Code Review, Plan) that share the filesystem but get their own context window. Concurrency and depth are bounded by `COPILOT_SUBAGENT_MAX_CONCURRENT` (default 32) and `COPILOT_SUBAGENT_MAX_DEPTH` (default 6).
- **Extensibility.** MCP servers, plugins (`/plugin install owner/repo`), agent skills (markdown files), custom agents (`.agent.md`), and hooks (`preToolUse` / `postToolUse`).
- **Session persistence.** Infinite sessions via auto-compaction at ~95% context, repository memory, and `/resume` to switch to background Copilot cloud agent (the `&` prefix delegates a prompt to the cloud agent).

---

## 3. Feb 25, 2026 — Copilot CLI GA (marquee release)

**Source:** [GitHub Copilot CLI is now generally available](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available) (Feb 25, 2026; editor's note updated Feb 27, 2026).

### 3.1 What GA means

GA does not introduce a single feature — it promotes the whole preview surface and bundles "hundreds of improvements" shipped since Sept 2025 public preview into a supported product.

> "GitHub Copilot CLI—the terminal-native coding agent that brings the power of GitHub Copilot directly to your command line—is now generally available for all Copilot subscribers."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

> "Since launching in public preview in September 2025 , we've shipped hundreds of improvements shaped by your feedback. Copilot CLI has grown from a terminal assistant into a full agentic development environment—one that plans, builds, reviews, and remembers across sessions, all without leaving the terminal."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

### 3.2 Agentic modes and built-in sub-agents

The GA post catalogs three interaction modes plus built-in specialized agents.

- **Plan mode** — `Shift + Tab` to enter; the agent drafts a structured implementation plan before touching code.
- **Autopilot mode** — autonomous multi-step execution without per-step approval.
- **Built-in specialized agents** — Explore (codebase analysis), Task (builds/tests), Code Review (high-signal review), Plan (implementation planning). Multiple run in parallel.
- **Background delegation** — prefix a prompt with `&` to delegate to the **Copilot coding agent in the cloud**; use `/resume` to switch between local and remote sessions.

> "Background delegation: Prefix any prompt with & to delegate work to the Copilot coding agent in the cloud, freeing your terminal for other tasks. Use /resume to switch between local and remote coding agent sessions seamlessly."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

### 3.3 Model choice at GA

The GA post enumerates the supported model families:

> "Choose from the latest models from Anthropic, OpenAI, and Google, including Claude Opus 4.6, Claude Sonnet 4.6, GPT-5.3-Codex, and Gemini 3 Pro. Faster models like Claude Haiku 4.5 are available for quick tasks. Switch models in the middle of a session with /model , configure reasoning effort for extended thinking models, and toggle reasoning visibility with Ctrl + T . GPT-5 mini and GPT-4.1 are included with your Copilot subscription at no additional premium request cost."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

Note this model list is a Feb‑25 snapshot — by Apr 17 the `auto` router is also selecting **GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, and Haiku 4.5** (§6), and later-window deprecations removed Gemini 3 Pro (Mar 26) and Sonnet 4 (Mar 31 notice) and added Opus 4.7 (Apr 16).

### 3.4 Extensibility surface

- **MCP servers** — GitHub's MCP server ships built-in.
- **Plugins** — installed via `/plugin install owner/repo`; a plugin can bundle MCP servers, agents, skills, and hooks.
- **Agent skills** — markdown files that load automatically when relevant; shared across Copilot coding agent, Copilot CLI, and VS Code.
- **Custom agents** — `.agent.md` files declaring model, tools, MCP servers, and instructions; interactive wizard provided.
- **Hooks** — `preToolUse` (deny/modify tool calls) and `postToolUse` (post-processing).

Source for all bullets in §3.4: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available).

### 3.5 Review / diff / undo

- `/diff` — syntax-highlighted inline diffs with line-specific comments.
- `/review` — agentic review of staged/unstaged changes before commit.
- **Rewind** — `Esc – Esc` rewinds file changes to any session snapshot.

Source for all bullets in §3.5: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available).

### 3.6 Infinite sessions and repo memory

> "Auto-compaction: When your conversation approaches 95% of the context window, Copilot automatically compresses history in the background. Sessions can run as long as you need."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

Repository memory persists learned conventions across sessions; cross-session memory answers questions about past files/PRs. Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available).

### 3.7 Install everywhere (platforms)

> "Copilot CLI runs on macOS, Linux, and Windows, and is available through npm, Homebrew, WinGet, a shell install script, and standalone executables. Homebrew, WinGet, and install script installations automatically update. Copilot CLI is also included in the default GitHub Codespaces image and available as a Dev Container Feature."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

### 3.8 Polished terminal experience

- **Alt-screen mode** — full-screen TUI with mouse text selection, Page Up/Down scrolling, status footer; shipped as an `/experimental` feature at GA.
- **Theme picker** — `/theme` (GitHub Dark, Light, colorblind variants).
- **Shell integration** — respects `$SHELL`; `!` prefix runs a command directly in the shell.
- **Keybindings** — UNIX style (`Ctrl+A/E/W/U/K`, `Alt+arrows`), `Ctrl+Z` suspend, `?` help overlay.
- **Editor hand-off** — `Ctrl+X, Ctrl+E` opens `$EDITOR` / `$VISUAL` / `COPILOT_EDITOR` for long prompts.
- **Accessibility** — screen-reader mode, configurable reasoning visibility, responsive narrow-terminal layout.

Source for all bullets in §3.8: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available).

### 3.9 Enterprise readiness at GA

- **Organization policies** — admins control model availability via Copilot policy settings.
- **Network access management** — per-subscription API endpoints.
- **Proxy support** — HTTPS proxy.
- **Authentication** — OAuth device flow, GitHub CLI token reuse, and `GITHUB_ASKPASS` for CI/CD.
- **Policy hooks** — `preToolUse` hooks enforce file access, argument sanitization, or custom approvals.

Source for all bullets in §3.9: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available); enterprise policy details cross-referenced in [Administer Copilot CLI for your enterprise](https://docs.github.com/en/copilot/how-tos/copilot-cli/administer-copilot-cli-for-your-enterprise).

### 3.10 Availability and plan gating

> "Copilot CLI is available with Copilot Pro, Pro+, Business, and Enterprise plans. For Copilot Business and Enterprise subscribers, an administrator must enable Copilot CLI from the Policies page."
> — Source: [Copilot CLI GA changelog](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)

(The Feb‑27 editor's-note clarification explicitly extended wording to "all Copilot subscribers" — i.e. the plan list is the gating fact, not the editor's note.)

---

## 4. Apr 7, 2026 — BYOK, local models, and offline mode

**Source:** [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models); docs: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models).

### 4.1 What changed

Before Apr 7, Copilot CLI only talked to GitHub-hosted model routing. After Apr 7, it can talk to **any OpenAI-compatible endpoint, Azure OpenAI, Anthropic, or a local runtime** (Ollama, vLLM, Foundry Local). Crucially, **GitHub authentication becomes optional** when using BYOK.

> "GitHub Copilot CLI now lets you connect your own model provider or run fully local models instead of using GitHub-hosted model routing. This means you can use the models and providers you're already paying for, operate in air-gapped environments, and maintain direct control over your LLM spend, all while keeping the same agentic terminal experience."
> — Source: [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models)

### 4.2 Configuration surface

All configuration is env-var driven (so it slots cleanly into `direnv`, shell profiles, or container images). From the official docs:

| Variable | Required | Description |
|---|---|---|
| `COPILOT_PROVIDER_BASE_URL` | yes | Base URL of the provider endpoint |
| `COPILOT_PROVIDER_TYPE` | no | `openai` (default), `azure`, or `anthropic` |
| `COPILOT_PROVIDER_API_KEY` | no | API key; omit for unauthenticated local providers like Ollama |
| `COPILOT_MODEL` | yes | Model id (also settable via `--model`) |
| `COPILOT_OFFLINE` | no | `true` → disable all telemetry, never contact GitHub servers |

Source: [Using your own LLM models in GitHub Copilot CLI (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models).

### 4.3 Terminal examples (verbatim from docs)

**Local Ollama:**

```bash
# Source: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models
export COPILOT_PROVIDER_BASE_URL=http://localhost:11434
export COPILOT_MODEL=YOUR-MODEL-NAME     # e.g. llama3.2
copilot
```
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) | Provenance: verbatim

**Remote OpenAI:**

```bash
# Source: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models
export COPILOT_PROVIDER_BASE_URL=https://api.openai.com/v1
export COPILOT_PROVIDER_API_KEY=YOUR-OPENAI-API-KEY
export COPILOT_MODEL=YOUR-MODEL-NAME     # e.g. gpt-4o
copilot
```
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) | Provenance: verbatim

**Azure OpenAI:**

```bash
# Source: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models
export COPILOT_PROVIDER_BASE_URL=https://YOUR-RESOURCE-NAME.openai.azure.com/openai/deployments/YOUR-DEPLOYMENT-NAME
export COPILOT_PROVIDER_TYPE=azure
export COPILOT_PROVIDER_API_KEY=YOUR-AZURE-API-KEY
export COPILOT_MODEL=YOUR-DEPLOYMENT-NAME
copilot
```
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) | Provenance: verbatim

**Anthropic direct:**

```bash
# Source: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models
export COPILOT_PROVIDER_TYPE=anthropic
export COPILOT_PROVIDER_BASE_URL=https://api.anthropic.com
export COPILOT_PROVIDER_API_KEY=YOUR-ANTHROPIC-API-KEY
export COPILOT_MODEL=YOUR-MODEL-NAME     # e.g. claude-opus-4-5
copilot
```
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) | Provenance: verbatim

**Fully air-gapped (offline + local):**

```bash
# Source: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models
export COPILOT_PROVIDER_BASE_URL=http://localhost:11434
export COPILOT_MODEL=llama3.2
export COPILOT_OFFLINE=true
copilot
```
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) | Provenance: adapted

### 4.4 Offline-mode semantics (important, easy to misread)

> "Offline mode only guarantees full network isolation if your provider is also local or within the same isolated environment. If COPILOT_PROVIDER_BASE_URL points to a remote endpoint, your prompts and code context are still sent over the network to that provider."
> — Source: [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models)

The changelog adds:

> "Set COPILOT_OFFLINE=true to prevent Copilot CLI from contacting GitHub's servers. In offline mode, all telemetry is disabled and the CLI only communicates with your configured provider."
> — Source: [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models)

### 4.5 Unauthenticated-GitHub behavior

> "When using your own model provider, GitHub authentication is not required. You can start using Copilot CLI immediately with just your provider credentials. If you also sign in to GitHub, you get the best of both worlds: your preferred model for AI responses, plus access to features like /delegate , GitHub Code Search, and the GitHub MCP server."
> — Source: [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models)

### 4.6 Model requirements and failure mode

> "Your model must support tool calling and streaming . For best results, use a model with at least a 128k token context window. Built-in sub-agents (explore, task, code-review) automatically inherit your provider configuration. If your provider configuration is invalid, Copilot CLI shows actionable error messages—it never silently falls back to GitHub-hosted models. Run copilot help providers for quick setup instructions directly in the terminal."
> — Source: [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models)

The **no silent fallback** guarantee is the single most important detail for enterprise threat models: a misconfigured BYOK setup fails closed rather than leaking context to GitHub-hosted infrastructure.

---

## 5. Apr 13, 2026 — Remote control CLI sessions (`--remote`)

**Source:** [Remote control CLI sessions on web and mobile in public preview](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview); docs: [Steer a session remotely](https://docs.github.com/en/copilot/how-tos/copilot-cli/steer-remotely).

### 5.1 Concept

A running CLI session becomes a first-class thing on github.com and in the GitHub Mobile app. The CLI prints a link + QR code; opening it shows a live, two-way session — you can send follow-up messages, switch modes, approve/deny permissions, and answer `ask_user` prompts from a phone or another browser.

> "The Copilot CLI is no longer a purely local experience. Today we're launching copilot --remote : With remote capabilities, you can now monitor and steer a running CLI session directly from GitHub on the web or in the GitHub Mobile apps."
> — Source: [Remote control CLI sessions on web and mobile in public preview](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview)

### 5.2 Feature list (from the announcement)

> "Send mid-session steering messages, and new messages to keep the agent going once the current turn completes
> Review and modify plans before beginning implementation
> Switch between plan, interactive, and autopilot mode, or stop your session entirely
> Approve or deny permissions requests based on your existing CLI settings
> Respond to questions from copilot prompted via the ask_user tool"
> — Source: [Remote control CLI sessions on web and mobile in public preview](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview)

### 5.3 Commands and configuration

```bash
# Start a new remote-enabled session
copilot --remote

# Or enable remote on an already-running session
# (inside the interactive session)
/remote

# Disable remote for a single invocation even if it's on in config
copilot --no-remote

# Resume a session with remote enabled
copilot --resume=SESSION_ID --remote
copilot --continue --remote

# Keep the host machine awake while you're steering from a phone
/keep-alive on        # always on while session active
/keep-alive busy      # only while the agent is working
/keep-alive 8h        # for 8 hours
```
> — Source: [Steer a session remotely (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-cli/steer-remotely) | Provenance: adapted

### 5.4 Always-on via config

`~/.copilot/config.json`:

```json
{
  "remoteSessions": true
}
```
> — Source: [Steer a session remotely (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-cli/steer-remotely) | Provenance: verbatim

`--remote` / `--no-remote` CLI flags always take precedence over this setting.

### 5.5 Constraints

- **Repository requirement.** "Make sure your working directory is a GitHub repository." — Apr 13 changelog. Session URLs take the form `https://github.com/OWNER/REPO/tasks/TASK_ID`.
- **User-scoped.** "Each remote session is private and visible only to the user who started it." — Apr 13 changelog. "Sessions are user-specific: you can only access your own Copilot CLI sessions. Other GitHub users cannot access your sessions." — docs.
- **Mobile distribution.** Mobile support ships as "beta release on Google Play or iOS TestFlight" per the changelog.
- **Admin gating.** "If you're a Copilot Business or Copilot Enterprise user, an administrator will have to enable remote control and CLI policies before you can use it." — Apr 13 changelog.
- **Update requirement.** "Run /update to use the latest version of Copilot CLI." — Apr 13 changelog.

### 5.6 QR-code shortcut

> "Press Ctrl + E to toggle on/off display of a QR code. … It only works if the input field is currently empty."
> — Source: [Steer a session remotely](https://docs.github.com/en/copilot/how-tos/copilot-cli/steer-remotely)

---

## 6. Apr 17, 2026 — Copilot `auto` model selection in CLI

**Source:** [GitHub Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection).

### 6.1 What

Auto-routing (already GA on JetBrains on Mar 12) comes to CLI **generally available, for all Copilot plans**.

> "Copilot auto model selection is now generally available in GitHub Copilot CLI for all Copilot plans. With auto, Copilot chooses the most efficient model on your behalf."
> — Source: [Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)

### 6.2 How it routes

> "Auto is dynamic, giving you reliable access to your favorite models while mitigating rate limits. It routes to models like GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, and Haiku 4.5 based on your plan and policies. The models auto will route to will change over time."
> — Source: [Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)

### 6.3 Premium-request accounting

> "Premium request use for auto is billed based on the model it selects, which is currently limited to models with 0x to 1x multipliers like those listed above. All paid subscribers get a 10% discount on the model multiplier when using auto. For example, when auto uses a model that has a 1x multiplier, you'll draw down 0.9 premium requests instead of 1."
> — Source: [Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)

This is the first time a CLI-surfaced model choice gets a usage-billing discount.

### 6.4 Using it

```bash
# Launch CLI with auto routing
copilot --model auto

# Or mid-session (verify current model name appears in the UI)
# /model auto
```
> — Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) and [Auto changelog](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection) | Provenance: adapted

The reference confirms: `--model=MODEL … Pass auto to let Copilot pick the best available model automatically.` — [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### 6.5 Transparency + policy

> "Transparency : See which model was used directly in the Copilot CLI.
> Stay in control : Switch between auto and any specific model at any time.
> Respects your policies : Auto honors all administrator model settings."
> — Source: [Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)

---

## 7. Apr 22, 2026 — C++ Language Server public preview

**Source:** [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview).

### 7.1 What

Copilot CLI now ships with the **Microsoft C++ Language Server** — the IntelliSense engine used in Visual Studio and VS Code — as an LSP-backed tool for the agent. Copilot can issue workspace symbol search, go-to-definition, references, call hierarchies, and type info instead of only running grep/ripgrep.

> "The Microsoft C++ Language Server is now available in public preview for the Copilot CLI. Powered by the same IntelliSense engine used in Visual Studio and VS Code, it extends precise, semantic C++ code intelligence beyond the IDE to the command line."
> — Source: [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview)

### 7.2 Why it matters (verbatim rationale)

> "C++ is uniquely difficult for tools to reason about. Complex include hierarchies, macros, templates, and build-system-dependent configurations mean text search alone gives incomplete results. The C++ Language Server provides Copilot with precise semantic data (i.e., symbol definitions, references, call hierarchies, and type information) to complement grep-style search. For example, with the language server, Copilot uses workspace symbol search and go-to-definition to find and understand relevant code directly. Without it, Copilot falls back to iterative grep searches, which can return irrelevant results across the codebase."
> — Source: [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview)

### 7.3 Setup requirements

From the changelog — all three must be satisfied:

1. Authenticate with the Copilot CLI.
2. Produce a `compile_commands.json` for the project.
3. Configure the project for use with the CLI.

> "Our issue-only GitHub repository contains a skill that automatically handles the second and third requirement for CMake projects , as well as instructions to walk through the process yourself . For MSBuild users, we've created a sample application to help extract compile_commands.json from C++ MSBuild projects. Integrated MSBuild support is planned for a future release."
> — Source: [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview)

### 7.4 Prompting tip

> "For best results, append 'Use the C++ LSP' to your queries or create a custom instructions file to prefer the C++ LSP."
> — Source: [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview)

### 7.5 Distribution

The language server ships as an **npm package**; the companion project is an issue-only repo (`microsoft/cpp-language-server`) linked from the changelog. An active GitHub Copilot subscription is required.

---

## 8. Enterprise observability: CLI in Copilot usage metrics (Feb 27 → Apr 10)

This is the most consequential *admin-facing* storyline of the window, because the Apr 10 change is **dashboard-breaking** for anyone who already pulls the metrics API.

### 8.1 Rollout chronology

| Date | What got added | Source |
|---|---|---|
| Feb 27 | Enterprise-level `totals_by_cli` with daily active CLI users, session counts, request counts, token usage (incl. avg tokens/request) | [changelog](https://github.blog/changelog/2026-02-27-copilot-usage-metrics-now-includes-enterprise-level-github-copilot-cli-activity) |
| Mar 05 | User-level CLI activity (per-user endpoint) | [changelog](https://github.blog/changelog/2026-03-05-copilot-usage-metrics-now-includes-user-level-github-copilot-cli-activity) |
| Mar 17 | Organization-level CLI activity (1-day and 28-day org reports) | [changelog](https://github.blog/changelog/2026-03-17-copilot-usage-metrics-now-includes-organization-level-github-copilot-cli-activity) |
| Apr 02 | Per-user CLI activity inside organization reports: `used_cli`, per-user CLI session + request counts, token usage, **"Last known CLI version per user, to help plan upgrade rollouts"** | [changelog](https://github.blog/changelog/2026-04-02-copilot-usage-metrics-now-includes-per-user-github-copilot-cli-activity-in-organization-reports) |
| **Apr 10** | **CLI folded into top-level totals and feature breakdowns (breaking for existing dashboards)** | [changelog](https://github.blog/changelog/2026-04-10-copilot-cli-activity-now-included-in-usage-metrics-totals-and-feature-breakdowns) |

### 8.2 The Apr 10 breaking change in detail

> "Previous CLI metrics releases added a standalone totals_by_cli section to the Copilot usage metrics API with session counts, request counts, and token usage. That section reported CLI activity separately from the rest of the report—top-level totals and dimensional breakdowns reflected IDE activity only. With this update, CLI activity is now integrated into the metrics you already use."
> — Source: [Copilot CLI activity now included in usage metrics totals and feature breakdowns](https://github.blog/changelog/2026-04-10-copilot-cli-activity-now-included-in-usage-metrics-totals-and-feature-breakdowns)

Concretely, starting Apr 10 these top-level fields now represent **IDE + CLI combined**:

- `code_generation_activity_count`
- `code_acceptance_activity_count`
- `user_initiated_interaction_count`
- `loc_added_sum` / `loc_deleted_sum`

CLI appears in dimensional breakdowns as `feature=copilot_cli` in:

- `totals_by_feature`
- `totals_by_model_feature`
- `totals_by_language_feature`
- `totals_by_language_model`

But is **excluded from `totals_by_ide`**.

> "Top-level totals have changed meaning. If your dashboards or reporting assumed these fields represented IDE-only activity, the numbers will increase to reflect the addition of CLI contributions. Review any thresholds or comparisons that depend on these values."
> — Source: [Copilot CLI activity now included in usage metrics totals and feature breakdowns](https://github.blog/changelog/2026-04-10-copilot-cli-activity-now-included-in-usage-metrics-totals-and-feature-breakdowns)

The standalone `totals_by_cli` section and per-user CLI fields are preserved unchanged. Impact surfaces in both 1-day and 28-day enterprise, organization, and per-user reports.

### 8.3 Practical note for presenters

For an engineering audience, this sequence is a concrete example of the "instrument new feature → segregate metrics → unify metrics" pattern: GitHub kept CLI out of aggregate counters for about six weeks before flipping them on. If you are pulling `totals_by_feature`, a new dimension value `copilot_cli` appeared on/after Apr 10.

---

## 9. Plan & pricing changes that surface inside the CLI (Apr 20)

**Source:** [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals).

This announcement is primarily about the commercial layer, but it has **three CLI-visible consequences** worth calling out in a technical talk:

1. **Signups paused.** "To prioritize service quality for existing paying customers, we will be pausing new signups for our Student, Pro, and Pro+ plans. Copilot Free remains open for new signups, and existing users can still upgrade between plans."
2. **Tighter per-plan limits surface in the CLI UI.** "Pro+ plans offer more than 5X the limits of Pro. Users on the Pro plan who need higher limits can upgrade to Pro+. **Users will see warning notifications in VS Code and Copilot CLI as they approach their limit, and usage progress tracking is coming soon.**" (emphasis added)
3. **Opus model availability narrowed.** "Opus models are no longer available on Copilot Pro. Opus 4.7 remains available on Pro+."

All quotes from the Apr 20 changelog.

There is also a refund window ("This option will be available until May 20.") and an editor's-note dated Apr 21 clarifying the refund process.

---

## 10. Research / experimental capabilities in the window

Two GitHub Blog engineering posts describe in-window CLI experiments that run under `/experimental` — they are not GA features but they are the most interesting material for a technical audience.

### 10.1 `/fleet` — parallel sub-agents (Apr 1, updated Apr 14)

**Source:** [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/) (Matt Nigh & Brian LaFlamme, published 2026-04-01, updated 2026-04-14).

> "/fleet is a slash command in Copilot CLI that enables Copilot to simultaneously work with multiple subagents in parallel. Instead of working through tasks sequentially, Copilot now has a behind the scenes orchestrator that plans and breaks your objective into independent work items and dispatches multiple agents to execute them simultaneously."
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)

**Orchestrator loop (verbatim):**

> "Decomposes your task into discrete work items with dependencies.
> Identifies which items can run in parallel versus which must wait.
> Dispatches independent items as background sub-agents simultaneously.
> Polls for completion, then dispatches the next wave.
> Verifies outputs and synthesizes any final artifacts."
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)

**Critical architectural constraint:**

> "Each sub-agent gets its own context window but shares the same filesystem. They can't talk to each other directly; only the orchestrator coordinates."
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)

**Filesystem hazard (no locking):**

> "Sub-agents share a filesystem with no file locking. If two agents write to the same file, the last one to finish wins—silently. No error, no merge, just an overwrite."
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)

**Interactive usage:**

```text
/fleet Refactor the auth module, update tests, and fix the related docs in the folder docs/auth/
```
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/) | Provenance: verbatim

**Non-interactive usage:**

```bash
copilot -p "/fleet <YOUR TASK>" --no-ask-user
```
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/) | Provenance: verbatim

**Custom agent example used inside `/fleet`** (`.github/agents/technical-writer.md`):

```markdown
---
name: technical-writer
description: Documentation specialist
model: claude-sonnet-4
tools: ["bash", "create", "edit", "view"]
---
You write clear, concise technical documentation. Follow the project style guide in /docs/styleguide.md.
```
> — Source: [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/) | Provenance: verbatim

Concurrency/depth are governed by `COPILOT_SUBAGENT_MAX_CONCURRENT` (default 32) and `COPILOT_SUBAGENT_MAX_DEPTH` (default 6) — see [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### 10.2 Rubber Duck — cross-family second opinion (Apr 6)

**Source:** [GitHub Copilot CLI combines model families for a second opinion](https://github.blog/ai-and-ml/github-copilot/github-copilot-cli-combines-model-families-for-a-second-opinion/) (Nick McKenna & Bartek Perz, 2026-04-06).

> "Today, in GitHub Copilot CLI , we're introducing Rubber Duck in experimental mode . Rubber Duck leverages a second model from a different AI family to act as an independent reviewer, assessing the agent's plans and work at the moments where feedback matters most."
> — Source: [GitHub Copilot CLI combines model families for a second opinion](https://github.blog/ai-and-ml/github-copilot/github-copilot-cli-combines-model-families-for-a-second-opinion/)

**Reported evaluation signal:**

> "Claude Sonnet 4.6 paired with Rubber Duck running GPT-5.4 achieved a resolution rate approaching Claude Opus 4.6 running alone, closing 74.7% of the performance gap between Sonnet and Opus."
> — Source: [GitHub Copilot CLI combines model families for a second opinion](https://github.blog/ai-and-ml/github-copilot/github-copilot-cli-combines-model-families-for-a-second-opinion/)

**Automatic trigger points:** after drafting a plan, after complex implementation, after writing tests (before executing), and reactively when the agent gets stuck.

**Architectural note:**

> "Rubber Duck is invoked through Copilot's existing task tool—the same infrastructure used for other subagents."
> — Source: [GitHub Copilot CLI combines model families for a second opinion](https://github.blog/ai-and-ml/github-copilot/github-copilot-cli-combines-model-families-for-a-second-opinion/)

**Activation:** `/experimental` in Copilot CLI; available when the orchestrator is a Claude model (Opus/Sonnet/Haiku) with GPT-5.4 access enabled.

---

## 11. Installation, auth, and command surface (as of Apr 22, 2026)

This section consolidates the docs that matter if you are demoing the Apr 22 state of the product during a talk. All content is from [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) and [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### 11.1 Install

```bash
# npm (all platforms)
npm install -g @github/copilot
# or prerelease track:
npm install -g @github/copilot@prerelease

# Homebrew (macOS, Linux)
brew install copilot-cli
brew install copilot-cli@prerelease

# Install script (macOS, Linux)
curl -fsSL https://gh.io/copilot-install | bash
# or pin a version + custom prefix:
curl -fsSL https://gh.io/copilot-install | VERSION="v0.0.369" PREFIX="$HOME/custom" bash
```
> — Source: [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | Provenance: verbatim

```powershell
# Windows (WinGet)
winget install GitHub.Copilot
winget install GitHub.Copilot.Prerelease
```
> — Source: [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | Provenance: verbatim

Auto-update applies to Homebrew, WinGet, and install-script installs (GA announcement). Copilot CLI is also bundled into the default Codespaces image and is available as a Dev Container Feature.

### 11.2 Auth

> "On first launch, if you're not currently logged in to GitHub, you'll be prompted to use the /login slash command."
> — Source: [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

Alternative: fine-grained PAT with "Copilot Requests" permission, exposed via `COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, or `GITHUB_TOKEN` (in that precedence order).

### 11.3 Selected reference-worthy flags/tools (verbatim from CLI command reference)

Relevant to the Feb–Apr window. Every bullet is sourced from [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference); the dated-feature attributions link to the in-window changelog that introduced the flag.

- `--model=MODEL` — "Set the AI model you want to use. Pass auto to let Copilot pick the best available model automatically." Introduced as an option value by the [Apr 17 auto-model changelog](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection).
- `--remote` / `--no-remote` — remote session control. "The `--remote`, `--no-remote`, and `--connect` options require the remote sessions feature to be available on your account." Introduced by the [Apr 13 remote-sessions changelog](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview).
- `--mode=MODE` — `interactive`, `plan`, or `autopilot`. Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- `--no-ask-user` — disables interactive prompting (required for `copilot -p "/fleet ..."` per the [/fleet blog](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)). Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- `--yolo` / `COPILOT_ALLOW_ALL=true` — equivalent to `--allow-all`. Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- `--allow-tool` / `--deny-tool` — permission patterns in the form `Kind(argument)`; kinds are `shell`, `write`, `read`, `<SERVER-NAME>` (MCP server), `url`, `memory`. "Deny rules always take precedence over allow rules, even when `--allow-all` is set." Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- `--secret-env-vars=VAR ...` — redacts env-var values from shell and MCP output. `GITHUB_TOKEN` / `COPILOT_GITHUB_TOKEN` are redacted by default. Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- Sub-agent limits — `COPILOT_SUBAGENT_MAX_DEPTH` (default 6, range 1-256) and `COPILOT_SUBAGENT_MAX_CONCURRENT` (default 32, range 1-256). Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
- `--share=PATH` / `--share-gist` — export a programmatic session to markdown or a secret gist. Source: [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### 11.4 Release cadence (npm/GitHub)

Sample of **public releases tagged in the GitHub `github/copilot-cli` releases feed** on Apr 20–22, 2026: `v1.0.32` (Apr 17), `v1.0.33` / `v1.0.33-0` (Apr 20), `v1.0.34` / `v1.0.34-0` (Apr 20), `v1.0.35-0` through `v1.0.35-4` (Apr 21–22). This confirms the daily-to-multi-daily release cadence typical of the CLI team and lines up with the `-N` prerelease suffix served by `npm … @prerelease`. Source: [github/copilot-cli Releases API](https://api.github.com/repos/github/copilot-cli/releases?per_page=10).

---

## 12. What else shipped — short appendix

Minor items in the window that touch the CLI story, one line each.

- **Mar 02, 2026** — *Copilot metrics now includes plan mode* — Plan-mode telemetry broken out under `chat_panel_plan_mode` in `totals_by_feature` / `totals_by_language_feature` / `totals_by_model_feature`; relevant because the same API schema also gained `copilot_cli`. [changelog](https://github.blog/changelog/2026-03-02-copilot-metrics-now-includes-plan-mode)
- **Mar 17, 2026** — *GPT-5.4 mini GA for GitHub Copilot* — affects the pool `auto` can route into in CLI. [changelog](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)
- **Mar 26, 2026** — *Gemini 3 Pro deprecated* — removes a model the GA post (§3.3) had listed for CLI. [changelog](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated)
- **Mar 31, 2026** — *Upcoming deprecation of Claude Sonnet 4 in GitHub Copilot*. [changelog](https://github.blog/changelog/2026-03-31-upcoming-deprecation-of-claude-sonnet-4-in-github-copilot)
- **Apr 02, 2026** — *Copilot SDK in public preview* — includes a "bundled CLI" setup path, linking the SDK product area to the CLI binary. [changelog](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview)
- **Apr 03, 2026** — *GPT-5.1, GPT-5.1 Codex, GPT-5.1-Codex-Max, GPT-5.1-Codex-Mini deprecated*. [changelog](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated)
- **Apr 10, 2026** — *Enforcing new limits and retiring Opus 4.6 Fast from Copilot Pro+* — plan-level rate-limit enforcement that feeds the Apr 20 CLI warning notifications. [changelog](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro)
- **Apr 16, 2026** — *Claude Opus 4.7 GA* — added to the Pro+ CLI model pool (and later referenced in the Apr 20 plan changes). [changelog](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)
- **Apr 16, 2026** — *Manage agent skills with GitHub CLI* — `gh` (not Copilot CLI) gains skill management, but the managed skills are consumed by Copilot CLI / coding agent / VS Code. [changelog](https://github.blog/changelog/2026-04-16-manage-agent-skills-with-github-cli)
- **Apr 10, 2026** — *Pausing new GitHub Copilot Pro trials* — an earlier, narrower pause that pre-figures the broader Apr 20 signup pause covered in §9. [changelog](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials)

---

## 13. Research limitations / open questions

- **No separate marquee blog post for GA.** GitHub appears not to have published a standalone github.blog product post for the Feb 25 GA — the changelog entry is the primary source. I attempted the obvious URL (`/news-insights/product-news/github-copilot-cli-generally-available/`) and received a 404 from github.blog, so the canonical source used here is the changelog.
- **Editor's note on GA wording.** The GA changelog was edited Feb 27 to clarify plan eligibility ("all Copilot subscribers"). I treated the **Feb 25 publication date** as the in-window announcement date and the Feb 27 clarification as a correction.
- **`/fleet` GA status is ambiguous.** The Apr 1 blog post describes `/fleet` as a working slash command with a docs page (`/en/copilot/concepts/agents/copilot-cli/fleet` exists in the sidebar I inspected), but never uses the words "GA", "general availability", or "preview". I categorize it conservatively as *documented but not explicitly labeled GA in the window*. A reviewer should double-check against the fleet docs page.
- **Rubber Duck is experimental.** The Apr 6 blog explicitly places it behind `/experimental`. Do not present it as GA.
- **C++ LSP repo visibility.** The Apr 22 changelog describes `microsoft/cpp-language-server` as an "issue-only GitHub repository" — i.e., the server binary ships via npm, not as open source. I did not fetch that repo.
- **Exact premium-request multipliers by model** are not enumerated in the Apr 17 changelog beyond the "0x to 1x multipliers … All paid subscribers get a 10% discount" language. The per-model table lives on other Copilot billing pages not re-scoped for this report.
- **Auto's model pool changes over time.** The Apr 17 announcement explicitly says so; the concrete pool listed (GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, Haiku 4.5) was already perturbed by Opus 4.7 GA (Apr 16) and the Apr 20 plan changes — do not treat the list as canonical past April 22.
- **Windows-specific install behavior beyond WinGet** (e.g., PowerShell integration specifics, standalone `.exe` download location) is documented but not re-quoted here; see the install doc.
- **Mobile** was described as a beta release on Google Play and iOS TestFlight on Apr 13 — I did not deep-read store listings.
- **Dated cutoff enforced.** I deliberately excluded the Jan 21 2026 (`/plan`, `gh copilot cli install`) and Jan 28 2026 (ACP support) changelog items from the body, per the user's Feb 1 – Apr 22 window, and referenced them only as pre-window context in §1 and §2. The Apr 23+ items are not visible as of the research date (Apr 22).

---

## 14. Complete reference list

### Primary — GitHub Blog changelog (in window)

- [GitHub Copilot CLI is now generally available](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available) — GA announcement, Feb 25, 2026.
- [Copilot usage metrics now includes enterprise-level GitHub Copilot CLI activity](https://github.blog/changelog/2026-02-27-copilot-usage-metrics-now-includes-enterprise-level-github-copilot-cli-activity) — Feb 27.
- [Copilot metrics now includes plan mode](https://github.blog/changelog/2026-03-02-copilot-metrics-now-includes-plan-mode) — Mar 2 (context).
- [Copilot usage metrics now includes user-level GitHub Copilot CLI activity](https://github.blog/changelog/2026-03-05-copilot-usage-metrics-now-includes-user-level-github-copilot-cli-activity) — Mar 5.
- [Copilot usage metrics now includes organization-level GitHub Copilot CLI activity](https://github.blog/changelog/2026-03-17-copilot-usage-metrics-now-includes-organization-level-github-copilot-cli-activity) — Mar 17.
- [Copilot usage metrics now includes per-user GitHub Copilot CLI activity in organization reports](https://github.blog/changelog/2026-04-02-copilot-usage-metrics-now-includes-per-user-github-copilot-cli-activity-in-organization-reports) — Apr 2.
- [Copilot CLI now supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models) — Apr 7.
- [Copilot CLI activity now included in usage metrics totals and feature breakdowns](https://github.blog/changelog/2026-04-10-copilot-cli-activity-now-included-in-usage-metrics-totals-and-feature-breakdowns) — Apr 10 (breaking).
- [Remote control CLI sessions on web and mobile in public preview](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview) — Apr 13.
- [GitHub Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection) — Apr 17.
- [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals) — Apr 20.
- [C++ code intelligence for GitHub Copilot CLI in public preview](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview) — Apr 22.

### Primary — GitHub Blog longform (in window)

- [Run multiple agents at once with /fleet in Copilot CLI](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/) — 2026-04-01 (updated 2026-04-14).
- [GitHub Copilot CLI combines model families for a second opinion](https://github.blog/ai-and-ml/github-copilot/github-copilot-cli-combines-model-families-for-a-second-opinion/) — 2026-04-06.

### Primary — GitHub Docs (current as of Apr 22, 2026)

- [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) — platform installers, auth tokens.
- [Using your own LLM models in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) — BYOK / offline mode config reference.
- [Steer a session remotely](https://docs.github.com/en/copilot/how-tos/copilot-cli/steer-remotely) — `--remote`, `/remote`, `remoteSessions` config.
- [CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) — flags, tools, env-vars, permission pattern grammar.
- [Administer Copilot CLI for your enterprise](https://docs.github.com/en/copilot/how-tos/copilot-cli/administer-copilot-cli-for-your-enterprise) — enterprise policy doc cross-referenced in §3.9.

### Primary — in-window pre-window context (cited only for continuity in §1/§2)

- [ACP support in Copilot CLI is now in public preview](https://github.blog/changelog/2026-01-28-acp-support-in-copilot-cli-is-now-in-public-preview) — 2026-01-28, pre-window.

### GitHub repositories / release feeds

- [github/copilot-cli releases (API)](https://api.github.com/repos/github/copilot-cli/releases?per_page=10) — release cadence; observed v1.0.32 → v1.0.35-4 between Apr 17 and Apr 22 2026.

### Secondary / tangential

- [Enforcing new limits and retiring Opus 4.6 Fast from Copilot Pro+](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro) — plan-limit enforcement feeding CLI warning notifications.
- [Pausing new GitHub Copilot Pro trials](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials) — Apr 10 trial-signup pause pre-figuring the Apr 20 broader pause.
- [Claude Opus 4.7 is generally available](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available) — new model available in CLI on Pro+.
- [Manage agent skills with GitHub CLI](https://github.blog/changelog/2026-04-16-manage-agent-skills-with-github-cli) — `gh` extension managing skills consumed by Copilot CLI.
- [Copilot SDK in public preview](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview) — SDK packaging includes a "bundled CLI" path.
- [Gemini 3 Pro deprecated](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated); [Upcoming deprecation of Claude Sonnet 4](https://github.blog/changelog/2026-03-31-upcoming-deprecation-of-claude-sonnet-4-in-github-copilot); [GPT-5.1 family deprecated](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated) — CLI-visible model roster churn.
