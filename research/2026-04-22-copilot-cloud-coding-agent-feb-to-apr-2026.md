# Research Report: GitHub Copilot Cloud Coding Agent — Announcements & Updates (Feb 1 – Apr 22, 2026)

**Date:** 2026-04-22
**Researcher:** Copilot Web Researcher Agent
**Topic slug:** copilot-cloud-coding-agent-feb-to-apr-2026
**Sources consulted:** 38 GitHub Changelog posts, 1 github.blog narrative article, 1 GitHub Docs page (primary sources only). No GitHub repositories.

> **Scope reminder.** This report covers only items announced on github.blog (changelog and long-form posts) and referenced official docs **between Feb 1, 2026 and Apr 22, 2026, inclusive**. Items dated before Feb 1 2026 or after Apr 22 2026 are excluded. Pre-window context (e.g., the December 2025 Pro/Pro+ model-picker launch) is mentioned only in passing where it is required to make a window announcement comprehensible. Topics explicitly out of scope per the research brief — GitHub Spark, Copilot CLI as a standalone product, Copilot-in-VS-Code chat/agent mode, general models/pricing, generic Copilot-on-github.com code review/issues help — are omitted, though a few items that explicitly *connect* third-party agents, CLI remote sessions, or Enterprise AI Controls **to the cloud coding agent** are included because they are entry points, policies, or surfaces for it.

---

## Executive Summary

Between February 1 and April 22, 2026, GitHub's asynchronous, cloud-hosted background coding agent underwent a major product evolution: it was formally **renamed from "Copilot coding agent" to "Copilot cloud agent" on April 1, 2026**, and on the same day it **stopped being a pull-request-only product** — it now supports research, implementation plans, and branch-only iteration, with PR creation deferred until the user asks. Around that pivot, GitHub shipped roughly 30 distinct changelog entries directly about the cloud agent, grouping into five themes: (1) **new delegation surfaces** (Visual Studio, Raycast, expanded GitHub Mobile, Jira public preview), (2) **enterprise & organization governance** (AI Controls GA, org-level runner defaults, org-level firewall, custom-property based rollout, REST API for repository access), (3) **trust & auditability** (signed commits unblocking "Require signed commits" rulesets, `Agent-Logs-Url` commit trailers, richer session logs, usage-metrics fields for active CCA users), (4) **performance & quality** (50% faster startup, semantic code search, validation tools parallelized for 20% speedup, self-reviewing PRs via Copilot code review), and (5) **PR-lifecycle features** (mention `@copilot` on any PR to iterate, three-click "Fix with Copilot" merge-conflict resolution, configurable validation tools, opt-in auto-approval of Actions workflows).

For an engineer already familiar with Copilot, the three most consequential shifts in this window are (a) the **decoupling from PR workflows** ("research, plan, code" on April 1) which repositions the product as a general autonomous agent, (b) the **enterprise control plane reaching GA** on February 26 (AI Controls, audit logs with `actor_is_agent`, enterprise MCP allowlist registry, `.github/agents/*.md` push-protected custom agents) plus the April 3/15 org-level runner/firewall/custom-property controls that make enterprise rollout actually tractable, and (c) the **shift from Linux-only to Linux-or-Windows environments** with configurable validation tools and increasing transparency in session logs (setup-step output, subagent activity, commit→session traceability).

Finally, two naming/branding caveats matter for anyone presenting this material. First, the **April 1, 2026** renaming means GitHub docs, URLs, UI, audit-log fields, and usage-metrics fields currently contain a mix of "coding agent" and "cloud agent" terminology; GitHub explicitly notes the data schema will be updated "in the coming weeks" from the April 10 post. Second, some audit-log/usage-metrics fields that read "coding_agent" are, as of the window close, still the canonical field names even though the product is called "cloud agent."

---

## Table of Contents

1. [Overview](#1-overview)
2. [Timeline of Window Announcements (Feb 1 – Apr 22, 2026)](#2-timeline-of-window-announcements-feb-1--apr-22-2026)
3. [Architecture & Execution Flow](#3-architecture--execution-flow)
4. [Delegation Entry Points](#4-delegation-entry-points)
5. [Environment Configuration (`copilot-setup-steps.yml`, runners, firewall)](#5-environment-configuration-copilot-setup-stepsyml-runners-firewall)
6. [Session Logs, Observability & Auditing](#6-session-logs-observability--auditing)
7. [Model Selection & Premium-Request Accounting](#7-model-selection--premium-request-accounting)
8. [Enterprise & Organization Governance](#8-enterprise--organization-governance)
9. [Security Model](#9-security-model)
10. [PR Lifecycle: `@copilot` Iteration, Merge Conflicts, Validation](#10-pr-lifecycle-copilot-iteration-merge-conflicts-validation)
11. [GA / Public Preview / Private Preview Transitions in the Window](#11-ga--public-preview--private-preview-transitions-in-the-window)
12. [Research Limitations](#12-research-limitations)
13. [Appendix A: "What Else Shipped" (minor items)](#13-appendix-a-what-else-shipped-minor-items)
14. [Complete Reference List](#14-complete-reference-list)

---

## 1. Overview

### What it is

Copilot cloud agent (called **Copilot coding agent** until April 1, 2026) is GitHub's asynchronous, cloud-hosted autonomous agent. A user delegates a task — by assigning an issue, using the Agents panel/tab, mentioning `@copilot` on a pull request, or kicking off a session from a partner surface (Visual Studio, GitHub Mobile, Raycast, Jira) — and the agent spins up its own cloud development environment powered by GitHub Actions, investigates the codebase, makes changes, runs validation tools, and (depending on mode) either pushes to a branch or opens a draft pull request for review.

> "Copilot coding agent is our asynchronous, autonomous background agent. Delegate a task to Copilot, and Copilot works in the background in its own development environment, powered by GitHub Actions. Once Copilot finishes work, it opens a pull request and requests your review."
> — Source: [Network configuration changes for Copilot coding agent (Feb 13, 2026)](https://github.blog/changelog/2026-02-13-network-configuration-changes-for-copilot-coding-agent) | verbatim

The April 1 rename was paired with a scope expansion:

> "Copilot cloud agent (formerly known as Copilot coding agent) is no longer limited to pull-request workflows, unlocking a broader range of ways to put Copilot to work."
> — Source: [Research, plan, and code with Copilot cloud agent (Apr 1, 2026)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | verbatim

### Why it matters

- Shifts Copilot from a real-time IDE assistant to an **async work-delegation platform**: assign → walk away → review.
- Produces **PRs that arrive pre-reviewed** (self-review via Copilot code review) and **pre-scanned** (CodeQL, GitHub Advisory Database, secret scanning included free, no GHAS license required for these runs).
- Provides **full audit traceability**: every commit signed and linked back to its session log via an `Agent-Logs-Url` trailer; every session emits an `agent_session.task` audit event with `actor_is_agent` identifiers.
- **Runs on GitHub Actions**, so organizations can reuse existing runner, networking, and policy investments (including self-hosted runners and larger runners with Azure private networking).

### Key features (as of Apr 22, 2026)

- Delegation from: github.com issue/PR UI, Agents tab/panel, GitHub Mobile, Visual Studio, Raycast (macOS/Windows), Jira Cloud (public preview).
- Execution modes: **deep research**, **implementation plan (approve before coding)**, **branch-only** (no PR until you click "Create pull request"), or **full PR workflow**.
- Model picker: Auto (default) + a list of Anthropic Claude and OpenAI GPT-5.x-Codex models (rolled out to Business/Enterprise on Feb 19).
- Environment customization via `.github/workflows/copilot-setup-steps.yml` (Linux default, Windows opt-in).
- Built-in agent firewall + recommended allowlist; org-level defaults since Apr 3.
- Signed commits with Copilot as author and the delegating user as co-author.
- Session logs show setup steps, subagent activity (collapsed by default), and tool calls.
- Validation tools (CodeQL, GHAD, secret scanning, Copilot code review) run in parallel; configurable per repo.
- Enterprise AI Controls GA with agent control plane, MCP registry URL (allowlist remains preview), `.github/agents/*.md` custom agent push-protection, audit-log actor identification.

---

## 2. Timeline of Window Announcements (Feb 1 – Apr 22, 2026)

Items in bold are the most consequential for a technical presentation.

| Date | Item |
|---|---|
| Feb 11 | GitHub Mobile: model picker for CCA (Pro/Pro+) |
| Feb 13 | **Network config change announcement** — subscription-based routing to `api.{business\|enterprise\|individual}.githubcopilot.com`, effective Feb 27 |
| Feb 17 | Assign issues from Raycast; **Delegate from Visual Studio 2026** (`Send to Copilot Coding Agent` button) |
| Feb 18 | Code referencing in session logs; **Windows dev environments** via `runs-on` override |
| Feb 19 | **Model picker extended to Copilot Business & Enterprise** |
| Feb 26 | **Enterprise AI Controls & agent control plane GA**; GitHub Mobile Live Activities for agent sessions; long-form blog post "What's new with GitHub Copilot coding agent" |
| Feb 27 | Network routing change takes effect (announced Feb 13) |
| Mar 2 | Confirmation that network changes are in effect |
| Mar 5 | Add images to agent sessions; session filters (status/repo/user); **Copilot coding agent for Jira — public preview** |
| Mar 13 | Opt-in: skip human approval for CCA-triggered Actions workflows |
| Mar 17 | **Semantic code search tool** added to the agent |
| Mar 18 | Configure which validation tools the agent runs |
| Mar 19 | **50% faster startup**; richer session logs (setup steps + subagents) |
| Mar 20 | Live log streaming in Raycast; **`Agent-Logs-Url` commit trailer** for traceability |
| Mar 24 | **Mention `@copilot` on any PR to request changes**; REST API (public preview) for CCA repo access |
| Mar 25 | Usage metrics: per-user `used_copilot_coding_agent` flag |
| Mar 26 | Ask `@copilot` to resolve merge conflicts |
| **Apr 1** | **Rename to "Copilot cloud agent"**; **research / implementation-plan / branch-only modes**; GitHub Mobile refreshed Copilot tab + native session logs; Mobile faster issue→agent assignment |
| Apr 3 | **Signed commits** (unblocks "Require signed commits" rulesets); **org-level firewall settings**; **org-level runner defaults & lockdown** |
| Apr 8 | GitHub Mobile: research/plan/branch-only modes available on mobile |
| Apr 10 | Usage metrics aggregate active CCA users (daily/weekly/monthly); **validation tools 20% faster via parallel execution** |
| Apr 13 | **Three-click "Fix with Copilot" merge-conflict button**; Copilot CLI `--remote` web/mobile control (adjacent to cloud agent) |
| Apr 14 | Model selection for third-party Claude and Codex agents on github.com |
| Apr 15 | **Enable CCA per-organization via custom properties**; three new REST API endpoints for enterprise CCA policy |

---

## 3. Architecture & Execution Flow

The agent is, at runtime, a specialized GitHub Actions workflow. Copilot's agent runtime clones your repo on a runner and streams logs and inference traffic to GitHub Copilot backends. The diagram below is synthesized from the Feb 13 network-configuration post, the Feb 26 Enterprise AI Controls GA post, the Mar 19 session-logging update, the Mar 20 `Agent-Logs-Url` trailer post, and the "Customize the agent environment" docs page.

```
┌──────────────────────────────────────────────────────────────────────┐
│  Delegation surface                                                   │
│  github.com (Issue/PR/Agents tab) · Visual Studio · Raycast ·        │
│  GitHub Mobile · Jira (Rovo) · REST API                              │
└───────────────┬──────────────────────────────────────────────────────┘
                │  (1) task + prompt + model choice + entry context
                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  Copilot control plane (github.com backend)                          │
│  - Policy check (enterprise AI Controls, org policy, repo access)    │
│  - Model routing (Auto or user-chosen)                               │
│  - Emits audit event: agent_session.task (actor_is_agent=true)       │
└───────────────┬──────────────────────────────────────────────────────┘
                │  (2) launches Actions run of job `copilot-setup-steps`
                ▼
┌──────────────────────────────────────────────────────────────────────┐
│  GitHub Actions runner (Linux default, Windows optional,             │
│  self-hosted, or larger runner w/ Azure private networking)          │
│                                                                      │
│   ┌──────────────────────────────────────────────────────────────┐   │
│   │ Built-in setup: clone repo, start agent firewall (if on)     │   │
│   ├──────────────────────────────────────────────────────────────┤   │
│   │ Custom setup: .github/workflows/copilot-setup-steps.yml      │   │
│   │  (node/python/tooling install, caches, etc.)                 │   │
│   ├──────────────────────────────────────────────────────────────┤   │
│   │ Agent loop:                                                  │   │
│   │   plan → tool calls (grep, semantic search, tests, build,    │   │
│   │          subagent delegation) → edits → validation           │   │
│   │   Inference traffic → api.{plan}.githubcopilot.com           │   │
│   ├──────────────────────────────────────────────────────────────┤   │
│   │ Validation (parallel): CodeQL, GHAD, secret scanning,        │   │
│   │                        Copilot code review + repo tests      │   │
│   ├──────────────────────────────────────────────────────────────┤   │
│   │ Commit (signed, co-author=delegator) with trailer:           │   │
│   │   Agent-Logs-Url: <link to agent session logs>               │   │
│   └──────────────────────────────────────────────────────────────┘   │
└───────────────┬──────────────────────────────────────────────────────┘
                │  (3) push; optionally open draft PR & request review
                ▼
   PR / branch / research answer / implementation plan
```

### Startup cost reduced ~50% on March 19, 2026

> "We've optimized Copilot coding agent so it now starts work 50% faster."
> — Source: [Copilot coding agent now starts work 50% faster (Mar 19, 2026)](https://github.blog/changelog/2026-03-19-copilot-coding-agent-now-starts-work-50-faster) | verbatim

### Validation parallelized April 10, 2026

> "These validation tools now run in parallel rather than sequentially, reducing validation time by 20%."
> — Source: [Copilot cloud agent's validation tools are now 20% faster (Apr 10, 2026)](https://github.blog/changelog/2026-04-10-copilot-cloud-agents-validation-tools-are-now-20-faster) | verbatim

### Subagents

March 19's logging update first publicly documented that the cloud agent internally delegates to subagents:

> "Copilot can delegate tasks to subagents. For example, it will often spin up a subagent to research and understand the current state of your code before making changes. When Copilot delegates work to a subagent, the subagent's activity is now collapsed by default, with a heads-up display showing what it's working on right now."
> — Source: [More visibility into Copilot coding agent sessions (Mar 19, 2026)](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions) | verbatim

---

## 4. Delegation Entry Points

### Summary table (window-accurate as of Apr 22, 2026)

| Entry point | Status at window close | Introduced/updated in window |
|---|---|---|
| github.com: assign issue to Copilot | GA | — (pre-window) |
| github.com: Agents tab / Agents panel | GA | Images support (Mar 5), filters (Mar 5), plan/research modes (Apr 1) |
| github.com: `@copilot` on PR comment | GA | Generalized to any PR (Mar 24); resolve merge conflicts (Mar 26); "Fix with Copilot" button (Apr 13) |
| **Visual Studio 2026** (≥ 18.1.0, Dec Update) | Preview setting | Added Feb 17 — `Send to Copilot Coding Agent` next to Send in Copilot Chat |
| **Raycast** (macOS/Windows) | GA | `Assign Issue to Copilot`, `Create Task`, `View Tasks` (Feb 17); live logs (Mar 20) |
| **GitHub Mobile** (iOS/Android) | GA | Model picker (Feb 11), live notifications (Feb 26), refreshed Copilot tab + native session logs + in-app stop/create-PR (Apr 1), flexible issue-assign with custom instructions & repo choice (Apr 1), plan/research on mobile (Apr 8) |
| **Jira Cloud (via Rovo)** | Public preview | Added Mar 5; public-preview enhancements Mar 25 |
| **REST API — org CCA repo access** | Public preview | Added Mar 24 |
| **REST API — enterprise CCA policy** (3 new endpoints) | Released | Added Apr 15 |

### Visual Studio

> "To start a background task, enter your prompt in Copilot Chat then click the new Send to Copilot Coding Agent button next to the Send button. Copilot will ask you to confirm, and then will open a pull request and start working in the background… To start tasks from Visual Studio, you'll need to update to the latest version of Visual Studio 2026 (at least December Update 18.1.0), and you'll need to turn on the Enable Copilot Coding agent (preview) setting."
> — Source: [Delegate tasks to Copilot coding agent from Visual Studio (Feb 17, 2026)](https://github.blog/changelog/2026-02-17-delegate-tasks-to-copilot-coding-agent-from-visual-studio) | verbatim

### GitHub Mobile (three separate April 1 shipments)

1. **Refreshed Copilot tab & native session logs**:

> "On Android, Copilot has moved to the navigation bar as the Copilot tab … A new session list view includes filters to sort tasks by state, with real-time updates as new sessions are kicked off. You can also do more with agent sessions directly in the app: View full session logs natively · Create a pull request from a completed session · Review the pull request in depth · Stop a running session."
> — Source: [GitHub Mobile: Stay in flow with a refreshed Copilot tab and native session logs (Apr 1, 2026)](https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs) | verbatim

2. **Flexible agent assignment from issues** (overflow menu, custom instructions, repo choice) — see [GitHub Mobile: Faster, more flexible agent assignment from issues (Apr 1, 2026)](https://github.blog/changelog/2026-04-01-github-mobile-faster-more-flexible-agent-assignment-from-issues).
3. **Research/plan/branch-only on mobile** (Apr 8) — see [GitHub Mobile: Research and code with Copilot cloud agent anywhere (Apr 8, 2026)](https://github.blog/changelog/2026-04-08-github-mobile-research-and-code-with-copilot-cloud-agent-anywhere).

### Jira (public preview, Mar 5)

> "When you assign a Jira issue to Copilot, it will: Analyze the Jira issue's description and comments to gather relevant context. Work independently to implement changes and open a draft pull request. Post updates in Jira via the agent panel. Ask clarifying questions in Jira when more information is needed."
> — Source: [GitHub Copilot coding agent for Jira is now in public preview (Mar 5, 2026)](https://github.blog/changelog/2026-03-05-github-copilot-coding-agent-for-jira-is-now-in-public-preview) | verbatim

Requirements: Jira Cloud with Rovo enabled, CCA enabled on GitHub side, install `GitHub Copilot for Jira` app from Atlassian Marketplace, install companion GitHub App, connect GitHub org, choose repos.

---

## 5. Environment Configuration (`copilot-setup-steps.yml`, runners, firewall)

### The `copilot-setup-steps.yml` file

The agent's environment is configured by a workflow-style YAML file committed to the repo at `.github/workflows/copilot-setup-steps.yml`. The job **must** be named `copilot-setup-steps`.

```yaml
# Source: docs.github.com — "Customize the agent environment" (Copilot docs page)
name: "Copilot Setup Steps"

# Automatically run the setup steps when they are changed, to allow for easy validation,
# and allow manual testing through the repository's "Actions" tab.
on:
  workflow_dispatch:
  push:
    paths:
      - .github/workflows/copilot-setup-steps.yml
  pull_request:
    paths:
      - .github/workflows/copilot-setup-steps.yml

jobs:
  # The job MUST be called `copilot-setup-steps` or it will not be picked up by Copilot.
  copilot-setup-steps:
    runs-on: ubuntu-latest

    # Set the permissions to the lowest permissions possible needed for your steps.
    # Copilot will be given its own token for its operations.
    permissions:
      # If you want to clone the repository as part of your setup steps, for example to
      # install dependencies, you'll need the `contents: read` permission.
      # If you don't clone the repository in your setup steps, Copilot will do this for
      # you automatically after the steps complete.
      contents: read

    # You can define any steps you want, and they will run before the agent starts.
    # If you do not check out your code, Copilot will do this for you.
    steps:
      - name: Checkout code
        uses: actions/checkout@v6

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"

      - name: Install JavaScript dependencies
        run: npm ci
```
> — Source: [Customize the agent environment — GitHub Docs](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment) | Provenance: verbatim (example snippets assembled from the page's code blocks)

### Runner choices

- **Default:** standard GitHub-hosted Linux runner (`ubuntu-latest`).
- **Larger runners** (e.g., `ubuntu-4-core`) or **self-hosted runner** (`runs-on: arc-scale-set-name`) — both supported.
- **Windows** (new in window, Feb 18, 2026) — override `runs-on`.

> "If your project targets Windows, you can now configure Copilot coding agent to use a Windows environment, still powered by GitHub Actions. … Copilot coding agent's integrated firewall is not compatible with Windows, so we recommended that you only use Windows with self-hosted runners or larger runners with Azure private networking where you can implement your own network controls."
> — Source: [Use Copilot coding agent with Windows projects (Feb 18, 2026)](https://github.blog/changelog/2026-02-18-use-copilot-coding-agent-with-windows-projects) | verbatim

### Organization runner controls (Apr 3, 2026)

Before April 3, runners were configured only per-repo via the YAML. After April 3, organization admins can:

> "Set a default runner to be used automatically across all repositories, without requiring each repository to be individually configured. Lock the runner setting so individual repositories can't override the organization default."
> — Source: [Organization runner controls for Copilot cloud agent (Apr 3, 2026)](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent) | verbatim

### Subscription-based network routing (announced Feb 13, effective Feb 27, 2026)

Inference and log-stream traffic now targets a plan-specific host:

| Plan | Host |
|---|---|
| Copilot Business | `api.business.githubcopilot.com` |
| Copilot Enterprise | `api.enterprise.githubcopilot.com` |
| Copilot Pro / Pro+ | `api.individual.githubcopilot.com` |

Affects only self-hosted runners or larger runners with Azure private networking (standard GHA runners need no action). The legacy `api.githubcopilot.com` host can be removed from allowlists after Feb 27.

> "Today, Copilot coding agent connects to `api.githubcopilot.com` to access AI inference and stream logs to GitHub. From February 27, 2026 at 00:00 UTC, Copilot will apply subscription-based network routing, connecting to a different host depending on the Copilot plan of the user who initiated the agent task."
> — Source: [Network configuration changes for Copilot coding agent (Feb 13, 2026)](https://github.blog/changelog/2026-02-13-network-configuration-changes-for-copilot-coding-agent) | verbatim

### Agent firewall (now org-level as of Apr 3)

The agent has a built-in egress firewall with a recommended allowlist. Org admins can now:

> "Turn the firewall on or off across all repositories, or allow each repository to decide. Turn the recommended allowlist on or off across all repositories, or allow each repository to decide. Add entries to an organization-wide custom allowlist, covering all repositories (e.g., allowing access to an internal package registry). Control whether repository admins are allowed to add their own custom allowlist entries."
> — Source: [Organization firewall settings for Copilot cloud agent (Apr 3, 2026)](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent) | verbatim

Default: each repository decides (preserves pre-window behavior).

### Validation tools — configurable (Mar 18), parallelized (Apr 10)

> "Copilot coding agent automatically runs your project's tests and linter. It also runs GitHub's security and quality validation tools, including CodeQL, the GitHub Advisory Database, secret scanning, and Copilot code review. … These validation tools are free of charge, enabled by default, and don't require a GitHub Advanced Security license. However, in some cases, teams may want to disable specific checks (e.g., if CodeQL analysis takes a long time for a particular project). Repository admins can now configure which validation tools the coding agent runs from the Copilot -> Coding agent section in repository settings."
> — Source: [Configure Copilot coding agent's validation tools (Mar 18, 2026)](https://github.blog/changelog/2026-03-18-configure-copilot-coding-agents-validation-tools) | verbatim

After April 10 the same four validators run in parallel, cutting validation time by ~20%.

---

## 6. Session Logs, Observability & Auditing

### What session logs show (progressively enhanced across Mar 5 → Mar 19 → Mar 20)

- **Mar 5** — Filter sessions by status (queued, in progress, completed, failed, idle waiting for user, timed out, cancelled), repository, and user. ([source](https://github.blog/changelog/2026-03-05-discover-and-manage-agent-activity-with-new-session-filters))
- **Mar 5** — Paste/drag images directly into an agent session prompt. ([source](https://github.blog/changelog/2026-03-05-add-images-to-agent-sessions))
- **Mar 19** — Log output for **built-in setup steps** (clone repo, start firewall) and **your custom setup steps** is rendered inline. ([source](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions))
- **Mar 19** — **Subagent delegation** is visually nested: collapsed by default with a heads-up display of current activity; expandable. ([source](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions))
- **Mar 20** — **Every commit links back to its session logs** via an `Agent-Logs-Url` trailer. ([source](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs))
- **Mar 25** — User-level usage metric `used_copilot_coding_agent` identifies who has initiated CCA sessions. ([source](https://github.blog/changelog/2026-03-25-copilot-usage-metrics-now-identify-active-copilot-coding-agent-users))
- **Apr 10** — Organization/enterprise aggregate counts exposed via three new fields (see §7).

### Commit-to-session traceability

> "Now, the agent's commits link back to the agent session logs by including an `Agent-Logs-Url` trailer in the commit message. This gives you a permanent link from agent-authored commits back to the full session logs, so you can understand why Copilot made a change during code review or trace it later for auditing purposes."
> — Source: [Trace any Copilot coding agent commit to its session logs (Mar 20, 2026)](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs) | verbatim

Commits are authored by Copilot; the delegating human is recorded as **co-author**.

### Code referencing (Feb 18)

If the agent generates code that matches public GitHub code, the match is highlighted in the session log with a link to the source and license. The "Suggestions matching public code" policy's **Block** mode is **not enforced** for CCA — matches are surfaced in logs rather than blocked. ([source](https://github.blog/changelog/2026-02-18-copilot-coding-agent-supports-code-referencing))

### Audit log & enterprise visibility (Feb 26 GA)

- Every session emits an `agent_session.task` event (started / finished / failed).
- Events carry `actor_is_agent=true` plus `user`/`user_id` fields showing who the agent is acting for.
- Agents page audit log pre-filters Copilot and third-party agents.
- Cloud agent session activity from the last 24 hours is viewable enterprise-wide and "now goes beyond the initial 1,000 record limit."
- On Mar 5 these filters were joined by status/repo/user search.

---

## 7. Model Selection & Premium-Request Accounting

### Model picker rollout

| Audience | When | Where |
|---|---|---|
| Pro / Pro+ (desktop web) | Pre-window (December 2025) | github.com |
| Pro / Pro+ **on GitHub Mobile** | Feb 11, 2026 | Mobile |
| **Business & Enterprise** | **Feb 19, 2026** | All CCA entry points |

### Available models (as of Feb 19, 2026, Business/Enterprise rollout)

> "Auto · Claude Opus 4.5 · Claude Opus 4.6 · Claude Sonnet 4.5 · Claude Sonnet 4.6 · GPT-5.1-Codex-Max · GPT-5.2-Codex · GPT-5.3-Codex … If you leave the setting on Auto, Copilot optimizes speed and performance by automatically choosing a model based on availability. If your administrator has not enabled any of the models listed above, the model picker will not be shown, and Claude Sonnet 4.6 will be used automatically."
> — Source: [Copilot coding agent model picker for Copilot Business and Enterprise (Feb 19, 2026)](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users) | verbatim

Mobile (Feb 11) shows a slightly narrower list: Auto, Claude Opus 4.5/4.6, Claude Sonnet 4.5, GPT-5.1-Codex-Max, GPT-5.2-Codex.

### Third-party Claude / Codex agents (Apr 14) — adjacent context

> **Scope note.** The Apr 14 announcement covers model selection for the **separate** Claude and Codex third-party coding agents on github.com, not the Copilot cloud agent itself. It is included here only because the source post explicitly contrasts the new picker with Copilot cloud agent's existing picker, and because the same org/owner setting at `Settings > Copilot > Cloud agent` gates enablement for these third-party agents.

> "Model selection is now available for the Claude and Codex third-party coding agents on github.com. Just like Copilot cloud agent, you can now select a model when kicking off a task — Anthropic models for Claude, and OpenAI models for Codex. … When using the Claude coding agent: Claude Sonnet 4.6, Claude Opus 4.6, Claude Sonnet 4.5, Claude Opus 4.5. When using the Codex coding agent: GPT-5.2-Codex, GPT-5.3-Codex, GPT-5.4. … The user or organization that owns the repository must also enable the agent from Settings > Copilot > Cloud agent."
> — Source: [Model selection for Claude and Codex agents on github.com (Apr 14, 2026)](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com) | verbatim

### Premium-request accounting

The changelog entries in the window do **not** disclose specific premium-request or multiplier pricing numbers for CCA sessions; pricing/models is owned by a separate researcher per the brief. The usage-metrics updates (Mar 25, Apr 10) track **active users**, not premium-request consumption, at the enterprise/organization level:

- **User-level (Mar 25)**: `used_copilot_coding_agent` boolean on daily and 28-day reports.
- **Org/enterprise-level (Apr 10)**:

| Field | Window |
|---|---|
| `daily_active_copilot_cloud_agent_users` | day |
| `weekly_active_copilot_cloud_agent_users` | trailing 7 days |
| `monthly_active_copilot_cloud_agent_users` | trailing 28 days |

> "These fields are nullable — they return a count (including zero) when data is available, or null when no Copilot cloud agent data exists for that period."
> — Source: [Copilot usage metrics now aggregate Copilot cloud agent active user counts (Apr 10, 2026)](https://github.blog/changelog/2026-04-10-copilot-usage-metrics-now-aggregate-copilot-cloud-agent-active-user-counts) | verbatim

Naming caveat: despite the "cloud agent" rename, the user-level boolean is still `used_copilot_coding_agent`, and the org-level fields carry `copilot_cloud_agent` — the April 10 post explicitly acknowledges that the data schema will migrate "in the coming weeks":

> "Note: We've recently renamed Copilot coding agent to Copilot cloud agent. We will be updating our data schema for all existing coding agent fields to reflect this change in the coming weeks, and new fields from now forward will reflect the name change."
> — Source: [Copilot usage metrics now aggregate Copilot cloud agent active user counts (Apr 10, 2026)](https://github.blog/changelog/2026-04-10-copilot-usage-metrics-now-aggregate-copilot-cloud-agent-active-user-counts) | verbatim

---

## 8. Enterprise & Organization Governance

### Enterprise AI Controls + agent control plane — GA on Feb 26, 2026

From the GA changelog entry (verbatim bundle):

> "A role and a workspace for AI administrators … AI Controls in enterprise settings is the one consolidated view and top-level navigation for administrative tasks related to AI systems in GitHub. Decentralize this administration responsibility … through an enterprise custom role, using fine-grained permissions that allow you to view audit logs, agent session activity, and manage AI Controls."
>
> "Audit logs give you full visibility into what your agents are up to. Each log entry includes an `actor_is_agent` identifier, along with user and user_id fields so you can see who the agent is acting on behalf of. A new `agent_session.task` event also captures when sessions have started, finished, or failed to complete. In addition, you can view cloud agent session activity from the last 24 hours, and manage an enterprise-wide MCP allowlist through a centralized MCP registry URL."
>
> "Use the 1-click push rule to protect the static file path for custom agents (i.e., `.github/agents/*.md`) across your enterprise from edits and update that rule for how you choose to operate at scale."
>
> "API support is available to programmatically apply enterprise-wide custom agent definitions for greater control and compliance. You can set the source organization and list custom agents defined in the canonical `.github-private/agents/*.md` repository path."
>
> "MCP enterprise allow lists remain in public preview … All other AI Controls features are generally available."
> — Source: [Enterprise AI Controls & agent control plane now generally available (Feb 26, 2026)](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) | verbatim

### Rollout controls added after GA

- **Mar 5** — New session filters (status, repo, user) on the enterprise agent-session view.
- **Mar 24** — REST API (public preview) to manage CCA repository access per-org:

> "Decide whether Copilot coding agent is available for no repositories, all repositories, or selected repositories owned by your organization. Add or remove allowed repositories when your organization is set to allow Only selected repositories."
> — Source: [Manage Copilot coding agent repository access via the API (Mar 24, 2026)](https://github.blog/changelog/2026-03-24-manage-copilot-coding-agent-repository-access-via-the-api) | verbatim

- **Apr 3** — Org-level runner defaults (with lockdown) and org-level firewall settings (see §5).
- **Apr 15** — **Per-organization CCA enablement via custom properties** plus 3 new enterprise REST endpoints:

> "Previously, enterprise admins and AI managers could only enable the agent everywhere, disable it everywhere, or let each organization decide. With this release, you can selectively enable CCA for specific organizations, individually or by using organization custom properties. … using custom properties to enable CCA is evaluated once at the time of configuration. Organizations will not be automatically enabled or disabled for CCA if the custom property is added, removed, or modified later."
>
> "You can use three new API endpoints to manage CCA: PUT: Set the policy state: decided by organization, enabled everywhere, disabled everywhere, or enabled for selected organizations. POST: Add organizations to the CCA enabled list. DELETE: Disable CCA for organizations."
> — Source: [Enable Copilot cloud agent via custom properties (Apr 15, 2026)](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) | verbatim

### Effective rollout checklist for enterprises (synthesized from window announcements)

1. Enable CCA in enterprise **AI Controls** (policy state: enabled everywhere / selected orgs / decided by org).
2. Use **custom properties** to pilot a subset of orgs (Apr 15).
3. For each enabled org, configure **org-level runner default** (Apr 3), locked if you want to force self-hosted/Azure-private runners.
4. Configure **org-level firewall** (Apr 3): recommended allowlist on/off, custom allowlist entries, whether repos can extend it.
5. Enable desired **models** in Copilot policy (governs what the model picker shows; Feb 19).
6. (Optional) Place **canonical custom agents** at `.github-private/agents/*.md` and push-protect `.github/agents/*.md` at scale (Feb 26).
7. Update allowlists for **subscription-based routing** hosts (Feb 27 effective date).
8. For security-strict repos, flip "Require signed commits" on — CCA now complies (Apr 3).
9. Monitor adoption via usage-metrics fields (Mar 25, Apr 10).

---

## 9. Security Model

The security story sharpened meaningfully in the window.

### What the agent can do

- Run your project build, tests, linter; run CodeQL, GitHub Advisory Database checks, secret scanning, Copilot code review (parallelized Apr 10).
- Push commits and (optionally) open draft PRs. Commits are now **signed** (Apr 3) and **co-authored** with the delegator.
- Call MCP tools permitted by the enterprise/org MCP registry (registry URL GA'd Feb 26; allowlist itself remains public preview).
- Run GitHub Actions workflows **only after human approval** — unless a repo admin opts into auto-approval (Mar 13).

### What the agent explicitly cannot do / is restricted from doing

- **Treat GHA workflows as trusted by default.**

> "When Copilot coding agent opens a pull request or pushes changes, Copilot is treated like an outside contributor in an open source project. GitHub Actions workflows do not run until approved by a human with the Approve and run workflows button. This helps protect you from security risks, given that GitHub Actions workflows may have access to tokens, secrets, or repository permissions."
> — Source: [Optionally skip approval for Copilot coding agent Actions workflows (Mar 13, 2026)](https://github.blog/changelog/2026-03-13-optionally-skip-approval-for-copilot-coding-agent-actions-workflows) | verbatim

- **Operate in Windows with the integrated firewall.** Windows environments cannot use the built-in agent firewall (Feb 18). Mitigation: run on self-hosted runners / larger runners with Azure private networking with your own network controls.
- **Operate in repos requiring signed commits — prior to Apr 3, 2026.** That gap closed:

> "Signed commits appear as Verified on GitHub, giving you confidence that the commit was genuinely made by the agent and hasn't been tampered with. This means that Copilot cloud agent now works in repositories with the 'Require signed commits' branch protection rule or ruleset enabled. Previously, this was one of the rules that the agent couldn't comply with, which blocked it entirely from being used in those repositories."
> — Source: [Copilot cloud agent signs its commits (Apr 3, 2026)](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits) | verbatim

- **Work on PRs from forks** when asked via `@copilot`:

> "Pull requests from forks are not currently supported."
> — Source: [Ask @copilot to make changes to a pull request (Mar 24, 2026)](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) | verbatim

- **Block matching public-code suggestions** — the policy's Block mode is not enforced; matches are surfaced in session logs instead (Feb 18).

### Sandboxing & secrets

- The agent runs on **GitHub Actions runners** and inherits the standard Actions execution model (job-scoped runners, secrets, and permissions).
- The `copilot-setup-steps` docs page explicitly recommends "the lowest permissions possible needed for your steps" in the setup job's `permissions:` block, and states: *"Copilot will be given its own token for its operations"* — i.e., the setup job's `GITHUB_TOKEN` is not the same token the agent itself uses. ([source](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment))
- Setup steps run as a prerequisite **before** the agent loop begins, per the same docs page ("they will run before the agent starts").
- Egress is controlled by the **integrated agent firewall** (org-configurable Apr 3) plus a recommended allowlist; any destination required by custom setup (e.g., internal package registries) must be added explicitly.
- **MCP tools** the agent may call are governed by the enterprise MCP registry URL (GA Feb 26). A centralized MCP **allowlist** across orgs remains in public preview.
- Subscription-based network routing (Feb 27) means self-hosted / privately-networked runners allowlist one or more of `api.business.githubcopilot.com`, `api.enterprise.githubcopilot.com`, `api.individual.githubcopilot.com` instead of the legacy host.

### Defense-in-depth signals unique to the agent

- `actor_is_agent=true` in audit events — lets SIEM tools separate agent from human activity.
- `agent_session.task` events for started/finished/failed outcomes.
- `Agent-Logs-Url` commit trailer — immutable link from code history to session log for forensic review.
- Self-review via Copilot code review **before** opening the PR (shipped pre-window, highlighted in the Feb 26 narrative post).

> "Copilot coding agent now runs code scanning, secret scanning, and dependency vulnerability checks directly inside its workflow. If a dependency has a known issue, or something looks like a committed API key, it gets flagged before the pull request opens. Code scanning is normally part of GitHub Advanced Security. With Copilot coding agent, you get it for free."
> — Source: [What's new with GitHub Copilot coding agent — github.blog (Feb 26, 2026)](https://github.blog/ai-and-ml/github-copilot/whats-new-with-github-copilot-coding-agent/) | verbatim

---

## 10. PR Lifecycle: `@copilot` Iteration, Merge Conflicts, Validation

### `@copilot` on any PR (Mar 24)

Before this change, mentioning `@copilot` on a PR caused the agent to **open a new PR stacked on top of yours**, using your PR's branch as base. After March 24, the behavior is to **modify your existing PR in place**:

> "You can now mention @copilot in pull requests to ask Copilot to make changes. You can ask @copilot to: Fix failing GitHub Actions workflows: `@copilot Fix the failing tests`. Address code review comments: `@copilot Address this comment`. Make any other changes: `@copilot Add a unit test covering the case when the model argument is missing`. … Previously, Copilot would open a new pull request on top of your existing pull request, using the existing pull request's branch as its base branch. If you still want this behavior, you can ask Copilot in natural language: `@copilot open a PR to fix the failing tests`."
> — Source: [Ask @copilot to make changes to a pull request (Mar 24, 2026)](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) | verbatim

### Merge-conflict resolution

- **Mar 26** — `@copilot Merge in main and resolve the conflicts` works from any PR comment. ([source](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests))
- **Apr 13** — UI shortcut: a **Fix with Copilot** button on github.com pre-populates the same comment in three clicks:

> "Click the button, and a comment is prepopulated in the comment box asking Copilot to resolve conflicts. When you submit the comment, Copilot fixes the conflicts, checks that the build and tests still pass, and pushes. And it does all this from its own cloud-based development environment."
> — Source: [Fix merge conflicts in three clicks with Copilot cloud agent (Apr 13, 2026)](https://github.blog/changelog/2026-04-13-fix-merge-conflicts-in-three-clicks-with-copilot-cloud-agent) | verbatim

### Configurable validation (Mar 18) + parallel validation (Apr 10)

Validators: **CodeQL · GitHub Advisory Database · secret scanning · Copilot code review · your tests & linter**. Repo admins disable specific checks in *Copilot → Coding agent* (now *Cloud agent*) settings. Running in parallel since Apr 10 cuts validation time ~20%.

### New non-PR modes (Apr 1)

Introduced with the rename, and ported to GitHub Mobile on Apr 8:

1. **Branch-only**: agent commits to a branch, you click `Diff`, keep iterating, then `Create pull request` when ready.
2. **Implementation plan**: ask for a plan first; approve/feedback; only then does the agent code.
3. **Deep research**: broad codebase questions answered without code changes; can be kicked off from a Copilot chat conversation.

> "Copilot cloud agent (formerly known as Copilot coding agent) is no longer limited to pull-request workflows, unlocking a broader range of ways to put Copilot to work. … Copilot generates code on a branch without opening a pull request. Review the full diff before deciding if you are ready for a pull request, by clicking the Diff button. … Know you want a pull request from the start? Just say so in your prompt and Copilot will create one when the session completes. … Kick off a research session to have Copilot answer questions requiring thorough investigation and comprehensive answers."
> — Source: [Research, plan, and code with Copilot cloud agent (Apr 1, 2026)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | verbatim

### MCP / tool access (synthesized)

- **Semantic code search** added to the agent's toolbelt Mar 17 (no config required; chosen automatically when grep-style search is insufficient):

> "Copilot coding agent now has access to a semantic code search tool, allowing it to find relevant code based on meaning rather than relying on exact text matches with tools like grep. … From testing, we've found that this new tool allows Copilot to complete tasks in 2% less time without any change in quality."
> — Source: [Copilot coding agent works faster with semantic code search (Mar 17, 2026)](https://github.blog/changelog/2026-03-17-copilot-coding-agent-works-faster-with-semantic-code-search) | verbatim

- **Enterprise MCP registry URL** (GA Feb 26) — a single URL governs which MCP servers/tools the cloud agent (and other Copilot surfaces) may call across the enterprise.
- **Enterprise MCP allowlist** — still **public preview** at window close (explicitly called out in the Feb 26 GA post as "remains in public preview").
- **Custom agents** (`.github/agents/*.md`) — the cloud agent can be run as a custom agent scoped to a team's process (e.g., "benchmark → change → re-benchmark"). Canonical enterprise source is `.github-private/agents/*.md` (Feb 26).

---

## 11. GA / Public Preview / Private Preview Transitions in the Window

| Item | From | To | Date |
|---|---|---|---|
| Enterprise AI Controls + agent control plane | Public preview | **GA** | Feb 26, 2026 |
| Copilot coding agent for Jira | — | **Public preview** | Mar 5, 2026 |
| Model picker for CCA — Business/Enterprise | Pro/Pro+ only (pre-window) | **Available to Business + Enterprise** | Feb 19, 2026 |
| REST API — org CCA repo access | — | **Public preview** | Mar 24, 2026 |
| REST API — enterprise CCA policy (3 endpoints) + custom-property enablement | — | Released (not explicitly labeled preview) | Apr 15, 2026 |
| Windows dev environment for CCA | Not supported | **Supported** (firewall not compatible) | Feb 18, 2026 |
| Signed commits by the agent | Not supported | **Supported** | Apr 3, 2026 |
| Enterprise MCP allowlist | Public preview | **Still public preview** at window close | (no change) |

### Adjacent transitions (out of scope for this report — listed for context only)

These items were announced in the same window but are about **separate** Copilot products, not the Copilot cloud agent itself. They are recorded here only so readers can see what was shipping nearby; no analytical claims in this report depend on them.

| Item | Transition | Date | Why it is adjacent, not cloud-agent |
|---|---|---|---|
| Model selection for third-party Claude / Codex agents on github.com | Not available → Available | Apr 14, 2026 | Separate third-party agents; enabled via the `Settings > Copilot > Cloud agent` surface but the agents themselves are not Copilot cloud agent. |
| Copilot SDK | — → Public preview | Apr 2, 2026 | Separate SDK product; the window's changelog does not state it is the programmatic interface to the cloud agent. |
| Copilot CLI `--remote` (web/mobile control of CLI sessions) | — → Public preview | Apr 13, 2026 | Feature of the Copilot CLI (explicitly out of scope per the research brief), not of the cloud agent. |

---

## 12. Research Limitations

- **Branding churn**: the Apr 1 rename is still rolling through docs, UI, API field names, and URLs. Several GitHub Docs links referenced in window announcements (e.g., "About Copilot cloud agent") returned HTTP 502 when fetched for this research; the canonical concept page could not be verified at the time of writing. The only docs page successfully fetched was "Customize the agent environment," which was used for the `copilot-setup-steps.yml` example in §5. Field names like `used_copilot_coding_agent` (user level) vs. `daily_active_copilot_cloud_agent_users` (org level) are inconsistent at window close; GitHub has signaled a schema migration.
- **No disclosed premium-request numbers for CCA sessions** in this window via the changelog. Pricing/premium-request specifics are explicitly out of scope for this report (separate researcher owns models & pricing), and should not be inferred from the sources reviewed here.
- **MCP tool list for the cloud agent** is not enumerated in the changelog entries beyond "semantic code search" and the generic "runs CodeQL/secret scanning/GHAD/Copilot code review." The full MCP tool surface and how the enterprise MCP registry URL interacts with it was not detailed in the window's primary sources.
- **No first-party latency benchmarks** beyond the headline percentages ("50% faster startup," "20% faster validation," "2% faster from semantic search"). The sample sizes, methodology, and absolute numbers were not disclosed.
- **No window-internal keynote event was identified** on github.blog long-form besides the Feb 26 narrative post ("What's new with GitHub Copilot coding agent"). If a larger keynote/universe-style event occurred in the window, it was not surfaced by the github.blog search endpoint for `coding agent`/`cloud agent` queries used here.
- **Security scope boundaries**: the sources describe controls (firewall, MCP registry, AI Controls, audit log) but do not publish the threat model document or penetration-test findings. The security analysis in §9 is synthesized from changelog claims and behavioral descriptions, not from a formal security whitepaper.
- **Secondary/community sources were not consulted** — the report is entirely grounded in first-party github.blog (changelog + narrative) and docs.github.com content, consistent with the brief's source-authority preference. No Reddit/Twitter/tech-press coverage was incorporated.
- **Excluded-by-scope topics** (Spark, Copilot CLI, Copilot in VS Code, general models/pricing, non-coding-agent github.com help) were intentionally not deep-read. Three window items that are frequently mentioned near the cloud agent — the Copilot SDK (Apr 2), Copilot CLI `--remote` (Apr 13), and third-party Claude/Codex model selection on github.com (Apr 14) — are **not** part of the main analytical arc of this report. They are surfaced only as labelled adjacent/out-of-scope entries (in §7, §11, and §13) so a reader scanning the window does not wonder whether they were missed. No conclusion about the cloud agent in this report depends on those items.

---

## 13. Appendix A: "What Else Shipped" (minor items)

These are window items that touch CCA but did not warrant a full section:

- **Feb 11** — GitHub Mobile model picker (Pro/Pro+). Models: Auto / Opus 4.5 / Opus 4.6 / Sonnet 4.5 / GPT-5.1-Codex-Max / GPT-5.2-Codex. ([source](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent))
- **Feb 17** — Raycast: `Assign Issue to Copilot` / `Create Task` / `View Tasks` commands. ([source](https://github.blog/changelog/2026-02-17-assign-issues-to-copilot-coding-agent-from-raycast))
- **Feb 26** — GitHub Mobile **Live Activities** (iOS 17.2+) / Live Update Notifications (Android 16+) for in-progress / completed / failed / cancelled states; only cloud-run sessions supported. ([source](https://github.blog/changelog/2026-02-26-github-mobile-track-coding-agent-progress-in-real-time-with-live-notifications))
- **Mar 2** — Subscription-based routing went into effect; legacy `api.githubcopilot.com` droppable. ([source](https://github.blog/changelog/2026-03-02-network-configuration-changes-for-copilot-coding-agent-now-in-effect))
- **Mar 5** — Images (paste/drag/click) attachable to agent prompts in the Agents tab. ([source](https://github.blog/changelog/2026-03-05-add-images-to-agent-sessions))
- **Mar 20** — Raycast extension now streams CCA logs live via `View Tasks`. ([source](https://github.blog/changelog/2026-03-20-monitor-copilot-coding-agent-logs-live-in-raycast))
- **Mar 25** — Jira public-preview enhancements (details per app listing). ([source](https://github.blog/changelog/2026-03-25-github-copilot-for-jira-public-preview-enhancements))
- **Apr 2** *(adjacent / out of scope — listed for context only)* — Copilot SDK in public preview. This is a separate SDK product; the changelog post does not state that it is the programmatic interface to the cloud agent. ([source](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview))
- **Apr 13** *(adjacent / out of scope — listed for context only)* — Copilot CLI `--remote`: start a CLI session and steer it from web/mobile. This is a Copilot CLI feature (CLI is explicitly out of scope per the research brief), not a cloud-agent feature. ([source](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview))

---

## 14. Complete Reference List

### Changelog entries — Copilot cloud / coding agent (window-scoped)

**February 2026**
- [GitHub Mobile: Model picker for Copilot coding agent](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent) — Pro/Pro+ model picker on Mobile.
- [Network configuration changes for Copilot coding agent](https://github.blog/changelog/2026-02-13-network-configuration-changes-for-copilot-coding-agent) — subscription-based routing announcement, effective Feb 27.
- [Assign issues to Copilot coding agent from Raycast](https://github.blog/changelog/2026-02-17-assign-issues-to-copilot-coding-agent-from-raycast) — Raycast entry point.
- [Delegate tasks to Copilot coding agent from Visual Studio](https://github.blog/changelog/2026-02-17-delegate-tasks-to-copilot-coding-agent-from-visual-studio) — VS 2026 18.1.0+ preview setting.
- [Copilot coding agent supports code referencing](https://github.blog/changelog/2026-02-18-copilot-coding-agent-supports-code-referencing) — public-code matches in session logs.
- [Use Copilot coding agent with Windows projects](https://github.blog/changelog/2026-02-18-use-copilot-coding-agent-with-windows-projects) — Windows runs-on override; firewall incompatible.
- [Copilot coding agent model picker for Copilot Business and Enterprise](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users) — model picker extended; default = Sonnet 4.6.
- [Enterprise AI Controls & agent control plane now generally available](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) — GA; MCP registry URL; custom agents push-protection.
- [GitHub Mobile: Track coding agent progress in real time with Live Notifications](https://github.blog/changelog/2026-02-26-github-mobile-track-coding-agent-progress-in-real-time-with-live-notifications) — iOS Live Activities / Android Live Updates.

**March 2026**
- [Network configuration changes for Copilot coding agent now in effect](https://github.blog/changelog/2026-03-02-network-configuration-changes-for-copilot-coding-agent-now-in-effect) — confirms Feb 27 effective date.
- [Add images to agent sessions](https://github.blog/changelog/2026-03-05-add-images-to-agent-sessions) — multimodal prompts in Agents tab.
- [Discover and manage agent activity with new session filters](https://github.blog/changelog/2026-03-05-discover-and-manage-agent-activity-with-new-session-filters) — status/repo/user filters in AI Controls.
- [GitHub Copilot coding agent for Jira is now in public preview](https://github.blog/changelog/2026-03-05-github-copilot-coding-agent-for-jira-is-now-in-public-preview) — Jira Cloud + Rovo entry point.
- [Optionally skip approval for Copilot coding agent Actions workflows](https://github.blog/changelog/2026-03-13-optionally-skip-approval-for-copilot-coding-agent-actions-workflows) — opt-in repo setting.
- [Copilot coding agent works faster with semantic code search](https://github.blog/changelog/2026-03-17-copilot-coding-agent-works-faster-with-semantic-code-search) — new tool; 2% faster.
- [Configure Copilot coding agent's validation tools](https://github.blog/changelog/2026-03-18-configure-copilot-coding-agents-validation-tools) — per-repo validator toggles.
- [Copilot coding agent now starts work 50% faster](https://github.blog/changelog/2026-03-19-copilot-coding-agent-now-starts-work-50-faster) — startup optimization.
- [More visibility into Copilot coding agent sessions](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions) — setup-step logs; subagents; collapsed UI.
- [Monitor Copilot coding agent logs live in Raycast](https://github.blog/changelog/2026-03-20-monitor-copilot-coding-agent-logs-live-in-raycast) — live log streaming in Raycast.
- [Trace any Copilot coding agent commit to its session logs](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs) — `Agent-Logs-Url` commit trailer.
- [Ask @copilot to make changes to a pull request](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) — PR-in-place iteration.
- [Manage Copilot coding agent repository access via the API](https://github.blog/changelog/2026-03-24-manage-copilot-coding-agent-repository-access-via-the-api) — org-level REST (public preview).
- [Copilot usage metrics now identify active Copilot coding agent users](https://github.blog/changelog/2026-03-25-copilot-usage-metrics-now-identify-active-copilot-coding-agent-users) — `used_copilot_coding_agent`.
- [GitHub Copilot for Jira public preview enhancements](https://github.blog/changelog/2026-03-25-github-copilot-for-jira-public-preview-enhancements) — Jira app refinements.
- [Ask @copilot to resolve merge conflicts on pull requests](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests) — conflict resolution via mention.

**April 2026 (through Apr 22)**
- [Research, plan, and code with Copilot cloud agent](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) — **rename + research/plan/branch-only modes**.
- [GitHub Mobile: Stay in flow with a refreshed Copilot tab and native session logs](https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs) — Android Copilot nav tab; native session logs.
- [GitHub Mobile: Faster, more flexible agent assignment from issues](https://github.blog/changelog/2026-04-01-github-mobile-faster-more-flexible-agent-assignment-from-issues) — overflow menu + custom instructions + repo choice.
- [Copilot cloud agent signs its commits](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits) — unblocks signed-commits rulesets.
- [Organization firewall settings for Copilot cloud agent](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent) — org-level egress controls.
- [Organization runner controls for Copilot cloud agent](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent) — org default + lockdown.
- [GitHub Mobile: Research and code with Copilot cloud agent anywhere](https://github.blog/changelog/2026-04-08-github-mobile-research-and-code-with-copilot-cloud-agent-anywhere) — plan/research/branch-only on mobile.
- [Copilot usage metrics now aggregate Copilot cloud agent active user counts](https://github.blog/changelog/2026-04-10-copilot-usage-metrics-now-aggregate-copilot-cloud-agent-active-user-counts) — daily/weekly/monthly aggregate fields.
- [Copilot cloud agent's validation tools are now 20% faster](https://github.blog/changelog/2026-04-10-copilot-cloud-agents-validation-tools-are-now-20-faster) — parallel validation.
- [Fix merge conflicts in three clicks with Copilot cloud agent](https://github.blog/changelog/2026-04-13-fix-merge-conflicts-in-three-clicks-with-copilot-cloud-agent) — UI button shortcut.
- [Remote control CLI sessions on web and mobile in public preview](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview) — adjacent; CLI `--remote`.
- [Model selection for Claude and Codex agents on github.com](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com) — third-party agent model pickers.
- [Enable Copilot cloud agent via custom properties](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) — per-org enablement; 3 new enterprise REST endpoints.

### Long-form blog post

- [What's new with GitHub Copilot coding agent — github.blog (Feb 26, 2026)](https://github.blog/ai-and-ml/github-copilot/whats-new-with-github-copilot-coding-agent/) — Andrea Griffiths narrative covering model picker, self-review via Copilot code review, security scanning, custom agents under `.github/agents/`, and CLI ↔ cloud handoff.

### GitHub Docs

- [Customize the agent environment — GitHub Docs (Copilot cloud agent)](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment) — canonical `copilot-setup-steps.yml` structure and `runs-on` options (Linux default, larger-runner, self-hosted ARC, Windows).

### GitHub Repositories

- None consulted for this report. The cloud agent is a hosted GitHub service, not an open-source project with a canonical repo; there were no first-party GitHub repositories linked from the window's primary sources that would add material beyond the changelog and docs content already cited above.
