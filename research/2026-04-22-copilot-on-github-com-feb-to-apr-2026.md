# Research Report: GitHub Copilot on github.com — What Shipped Feb 1 → Apr 22, 2026

**Date:** 2026-04-22
**Researcher:** Copilot Web Researcher Agent
**Topic slug:** copilot-on-github-com-feb-to-apr-2026
**Sources consulted:** 46 web pages (39 github.blog changelog entries in the Feb 1 → Apr 22, 2026 window + 4 GitHub Docs pages + 3 pre-window/historical references for Copilot Spaces / context), 0 GitHub repositories (topic is product/UI-focused, not code-library-focused)

**Scope reminder.** This report is tightly bounded to Copilot features surfaced on the **github.com web product** (and its companion GitHub Mobile app where tied to the same cloud surface) announced between **February 1, 2026 and April 22, 2026 inclusive**. It explicitly excludes GitHub Spark, Copilot CLI (another researcher), Copilot in VS Code / Visual Studio / JetBrains (another researcher), and the internals of the cloud coding agent (another researcher). Entries outside the window are cited only where strictly needed for context and are labeled as such.

---

## Executive Summary

The 12-week window Feb 1 → Apr 22, 2026 was dominated by three storylines on github.com. First, the **cloud coding agent surface on github.com "grew up"**: the feature was renamed from *Copilot coding agent* to **Copilot cloud agent** on Apr 1, with major UI changes (research / plan-first / branch-without-PR workflows, a new "Fix with Copilot" button on merge-conflict pages, a `@copilot` mention that can now modify *any* pull request, a model picker for `@copilot` in PR comments, signed commits on Apr 3, and an "Agent-Logs-Url" commit trailer so any agent commit links back to its session). Second, **Copilot code review went agentic and GA for all paid plans on Mar 5** — it now calls tools on a GitHub Actions-powered runner to gather broader repo context and uses larger or self-hosted runners; a cascade of telemetry fields (active/passive CCR users, merged-and-reviewed counts, time-to-merge for reviewed PRs) landed in the Copilot usage metrics API throughout April. Third, **enterprise governance matured**: the Enterprise AI Controls / Agent Control Plane reached GA on Feb 26, Copilot usage metrics reached GA on Feb 27, Copilot cloud agent can now be enabled per-organization via custom properties (Apr 15), org admins gained a global firewall and runner control plane (Apr 3), and GitHub Copilot organization custom instructions (`.github/copilot-instructions.md` and its org-level equivalent) reached GA on Apr 2 — applied uniformly across chat on github.com, code review, and cloud agent.

Around these headlines, a steady drumbeat of github.com UI polish landed: Copilot Chat on the web gained **tool-call transparency, JSON/Markdown export, and improved repo attachments** (Feb 4); **model-native web search** in chat (Feb 25); a repo **file-tree explorer inside chat** (Mar 11); and Copilot **generating PR titles from commit messages** (Feb 25). Claude and Codex coding agents entered **public preview on github.com** for Pro+ and Enterprise on Feb 4 and broadened to **Business and Pro** on Feb 26, with a shared Agents tab in every enabled repo and a new agents dropdown in the global github.com header. A Slack-side entry point — `@GitHub` for **creating issues (including sub-issues) from Slack with Copilot** — shipped Mar 30. GitHub Mobile picked up a **native Copilot tab, session logs, live Activity notifications, and a model picker**. **Copilot Spaces had no changelog activity in the window** and is only referenced as pre-window context.

If you have one hour to present this material to engineers, the story arcs are: *(a)* how the PR surface became the primary place you talk to Copilot on the web, *(b)* how code review went from static linting-style comments to an Actions-backed agent, and *(c)* how enterprise admins gained an honest control plane (policies, custom instructions, firewall, runners, custom properties, metrics) on top of all of it.

---

## Table of Contents

1. [Overview & Timeline](#1-overview--timeline)
2. [Copilot Code Review on github.com](#2-copilot-code-review-on-githubcom)
3. [Copilot in Pull Requests & Issues](#3-copilot-in-pull-requests--issues)
4. [Copilot Chat on github.com](#4-copilot-chat-on-githubcom)
5. [Cloud Agent Entry Points on the github.com Surface](#5-cloud-agent-entry-points-on-the-githubcom-surface)
6. [Copilot in GitHub Mobile (cloud-surface tie-in)](#6-copilot-in-github-mobile-cloud-surface-tie-in)
7. [Admin & Governance Controls Specific to github.com](#7-admin--governance-controls-specific-to-githubcom)
8. [Configuration Snippets & Reference Paths](#8-configuration-snippets--reference-paths)
9. [What Else Shipped (Appendix)](#9-what-else-shipped-appendix)
10. [Research Limitations](#10-research-limitations)
11. [Complete Reference List](#11-complete-reference-list)

---

## 1. Overview & Timeline

### In-scope timeline (Feb 1 – Apr 22, 2026)

| Date | Category | What shipped on github.com / Mobile |
|------|----------|-------------------------------------|
| 2026-02-03 | Models | Simplified per-user model enablement for individual Copilot users |
| 2026-02-04 | Chat (web) | Tool-call visualization, chat export (JSON/Markdown), repo attachment search |
| 2026-02-04 | Agents | Claude + Codex coding agents in public preview on github.com (Pro+, Enterprise) |
| 2026-02-11 | Mobile | Model picker for Copilot coding agent (iOS/Android) |
| 2026-02-19 | Agents | Model picker opens to Copilot Business and Enterprise |
| 2026-02-20 | Governance | Org-level Copilot usage metrics dashboard (public preview) |
| 2026-02-25 | Chat (web) | Model-native web search in Copilot Chat on github.com |
| 2026-02-25 | PR | Generate PR titles with Copilot on the web |
| 2026-02-26 | Governance | Enterprise AI Controls + Agent Control Plane **GA** |
| 2026-02-26 | Governance | Copilot Content Exclusion REST API in public preview |
| 2026-02-26 | Agents | Claude + Codex available to Business and Pro |
| 2026-02-26 | Mobile | Live Activity notifications for agent sessions |
| 2026-02-27 | Governance | **Copilot usage metrics GA** |
| 2026-03-05 | Code review | **Copilot code review on agentic architecture — GA for all paid plans** |
| 2026-03-05 | Agents | Session filters (status / repository / user) on Agents page |
| 2026-03-05 | Agents | Add images to agent sessions |
| 2026-03-05 | PR | Pick a model for `@copilot` in pull-request comments |
| 2026-03-11 | Chat (web) | Explore a repository (file tree) in Copilot Chat on the web (preview) |
| 2026-03-11 | Code review | Request Copilot code review from GitHub CLI (surfaces `@copilot` as a reviewer; tied to github.com PR surface) |
| 2026-03-19 | Agents | Richer visibility into coding-agent session logs |
| 2026-03-20 | Agents | `Agent-Logs-Url` trailer links every agent commit to its session |
| 2026-03-24 | PR | `@copilot` can now make changes to **any** pull request (not just agent-opened ones) |
| 2026-03-26 | PR | `@copilot` can resolve merge conflicts |
| 2026-03-30 | Issues | Create issues (and sub-issues) from Slack via `@GitHub` with Copilot |
| 2026-04-01 | Agents | **Rename to "Copilot cloud agent"** + research / plan / branch-without-PR workflows |
| 2026-04-01 | Mobile | Refreshed Copilot tab, native session logs, full session controls |
| 2026-04-01 | Mobile | Faster, more flexible agent assignment from issues |
| 2026-04-02 | Governance | **Copilot organization custom instructions GA** |
| 2026-04-03 | Agents / Governance | Copilot cloud agent signs its commits (works under "Require signed commits") |
| 2026-04-03 | Governance | Organization firewall settings for cloud agent |
| 2026-04-03 | Governance | Organization runner controls for cloud agent |
| 2026-04-06 | Metrics / CCR | Usage metrics identify **active vs passive** CCR users |
| 2026-04-08 | Metrics / CCR | `total_merged_reviewed_by_copilot` & `median_minutes_to_merge_copilot_reviewed` in API |
| 2026-04-08 | Mobile | Research / plan / code with cloud agent on mobile |
| 2026-04-13 | Governance | Copilot data residency (US+EU) and FedRAMP Moderate GA |
| 2026-04-13 | PR | "Fix with Copilot" three-click merge-conflict resolution button |
| 2026-04-14 | Agents | Model selection for Claude & Codex agents on github.com |
| 2026-04-15 | Governance | Enable Copilot cloud agent per-org via custom properties |
| 2026-04-22 | Metrics / CCR | Aggregate active/passive CCR user counts in usage metrics API |

**Explicitly excluded from this window/scope** (flagged so the reviewer can verify): anything before Feb 1, 2026, Copilot CLI entries (2026-02-25 CLI GA, 2026-04-07, 2026-04-10, 2026-04-17, 2026-04-22 C++), Copilot-in-VS-Code / Visual Studio / JetBrains / Xcode / Eclipse / Zed / Raycast release notes, cloud-agent internal performance/network changes (2026-03-02, 2026-03-17, 2026-03-18, 2026-03-19 50%-faster start, 2026-04-10 validation tools), Copilot SDK (2026-04-02), Copilot for Jira, GitHub Spark, model-only announcements (GPT-5.x / Claude 4.x / Gemini 3.x releases, deprecations, plan changes).

### Product surface map (what on github.com actually changed)

```
                      ┌───────────────────────────────────────────────────────────┐
                      │                github.com global header                   │
                      │  [Agents ▾]  ← new agents dropdown, any repo/global task │
                      └───────────────────────────────────────────────────────────┘
                           │
    ┌──────────────────────┼──────────────────────┐
    ▼                      ▼                      ▼
Repository tab          Issue page              Pull request page
  "Agents"                Assignees ▾              ├─ @copilot {any change}  (Mar 24)
  session list            └─ @copilot             ├─ @copilot Merge in main (Mar 26)
  + image upload            @claude               ├─ "Fix with Copilot" button (Apr 13)
  (Mar 5)                   @codex                ├─ model picker for @copilot (Mar 5)
                                                  ├─ Copilot code review (agentic, Mar 5)
                                                  └─ Generate PR title ✨ (Feb 25)

    ┌───────────────────────────────────────────┐
    │     Copilot Chat (side panel / immersive) │
    │  ─ tool calls rendered inline    (Feb 4)  │
    │  ─ export chat → JSON / Markdown (Feb 4)  │
    │  ─ repo file-tree explorer       (Mar 11) │
    │  ─ model-native web search       (Feb 25) │
    └───────────────────────────────────────────┘

    ┌───────────────────────────────────────────┐
    │   Enterprise settings → AI Controls        │
    │  ─ Agent control plane (GA Feb 26)        │
    │  ─ Custom-property-based CCA enable (Apr15)│
    │  ─ Firewall + Runner org defaults (Apr 3) │
    │  ─ Data residency + FedRAMP      (Apr 13) │
    └───────────────────────────────────────────┘
```

---

## 2. Copilot Code Review on github.com

### 2.1 Agentic architecture — GA on March 5, 2026

The single biggest code-review change in the window was the switch to an agentic tool-calling architecture, shipped simultaneously with GA for **Copilot Pro, Pro+, Business, and Enterprise**.

> "Copilot code review now runs on an agentic tool-calling architecture and is generally available for all users with Copilot Pro, Copilot Pro+, Copilot Business, and Copilot Enterprise."
> — Source: [Copilot code review now runs on an agentic architecture (2026-03-05)](https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture) | Provenance: verbatim

> "Copilot code review now uses agentic tool calling to gather broader repository context as needed (e.g., relevant code, directory structure, and references) so feedback reflects how your changes fit into the larger architecture."
> — Source: [Copilot code review now runs on an agentic architecture (2026-03-05)](https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture) | Provenance: verbatim

Claimed outcomes per the changelog:

- Higher-quality findings prioritizing correctness and architectural integrity.
- Lower noise — review comments surface meaningful signal rather than volume.
- More actionable guidance.

**Where it runs.** Agentic code review executes as GitHub Actions workflows on either GitHub-hosted or self-hosted runners. This has three important operational consequences that the presenter should not gloss over:

> "Agentic Copilot code review runs on GitHub Actions. If you have opted out of GitHub-hosted runners, you'll need to complete a one-time self-hosted runners setup to receive agentic Copilot code reviews on pull requests. Otherwise, there is no setup required. If you prefer, Copilot code review can also run on GitHub-hosted larger runners."
> — Source: [Copilot code review now runs on an agentic architecture (2026-03-05)](https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture) | Provenance: verbatim

- Consumes free Actions minutes (GitHub-hosted); larger runners are billed per-minute.
- GitHub Actions does **not** need to be enabled organization-wide.
- If Actions is unavailable, reviews fall back to a more limited non-agentic review.

> "Copilot code review uses free minutes for GitHub Actions to run the agentic capabilities, including full project context gathering and any capabilities in public preview. By default, Copilot code review uses GitHub-hosted runners. You can also upgrade to larger GitHub-hosted runners for better performance."
> — Source: [About GitHub Copilot code review — GitHub Docs](https://docs.github.com/en/copilot/concepts/code-review/code-review) | Provenance: verbatim

### 2.2 Supported languages and surfaces

Copilot code review is **language-agnostic** (it's a model-driven review, not a static analyzer with a fixed language matrix) and is surfaced on every primary Copilot client.

> "Copilot code review reviews code written in any language, and provides feedback."
> — Source: [About GitHub Copilot code review — GitHub Docs](https://docs.github.com/en/copilot/concepts/code-review/code-review) | Provenance: verbatim

> "Copilot code review is supported in: GitHub.com, GitHub CLI, GitHub Mobile, VS Code, Visual Studio, Xcode, JetBrains IDEs."
> — Source: [About GitHub Copilot code review — GitHub Docs](https://docs.github.com/en/copilot/concepts/code-review/code-review) | Provenance: verbatim (reformatted from bullet list)

**Files excluded** from review (per current docs): dependency-management files (e.g., `package.json`, `Gemfile.lock`), log files, and SVG files.

### 2.3 Requesting a review — the CLI hook (Mar 11)

Before the window you could request Copilot review only by assigning `@copilot` in the web UI. On Mar 11 that now works from the CLI — but this is important for the **github.com flow** because it drives the same github.com PR-reviewer dropdown:

- Non-interactive: `gh pr edit --add-reviewer @copilot`
- Interactive: Copilot now appears alongside teammates in `gh pr edit` / `gh pr create` reviewer prompts.

> "You can now request a review from GitHub Copilot directly from your terminal using the GitHub CLI… Copilot is available as a reviewer option in gh pr edit and gh pr create."
> — Source: [Request Copilot code review from GitHub CLI (2026-03-11)](https://github.blog/changelog/2026-03-11-request-copilot-code-review-from-github-cli) | Provenance: verbatim

Requires GitHub CLI `v2.88.0+`.

### 2.4 Passing suggestions → cloud agent (still public preview)

An important agentic capability that remained in public preview *as of Apr 22, 2026* (not yet GA in this window):

> "The ability to pass suggestions to Copilot cloud agent. This automates creating a new pull request against your branch with the suggested fixes applied. Passing suggestions to Copilot cloud agent is in public preview and subject to change."
> — Source: [About GitHub Copilot code review — GitHub Docs](https://docs.github.com/en/copilot/concepts/code-review/code-review) | Provenance: verbatim

### 2.5 Code-review telemetry (cascade of API fields, April 2026)

Three in-window changelog entries evolved how CCR usage is measured in the [Copilot usage metrics API](https://docs.github.com/en/rest/copilot):

**2026-04-06 — Active vs passive users (per-user fields).**

| Field | Meaning |
|-------|---------|
| `used_copilot_code_review_active` | User (a) assigned Copilot as a reviewer, (b) re-requested a review, or (c) applied a CCR suggestion. |
| `used_copilot_code_review_passive` | Copilot review ran automatically via repo-level policy, **and** the user did not interact. |

> "If a user has both active and passive CCR events on the same day, the active signal takes precedence."
> — Source: [Copilot usage metrics now identify active and passive Copilot code review users (2026-04-06)](https://github.blog/changelog/2026-04-06-copilot-usage-metrics-now-identify-active-and-passive-copilot-code-review-users) | Provenance: verbatim

**2026-04-08 — Merge-impact metrics.**

| Field | Meaning |
|-------|---------|
| `pull_requests.total_merged_reviewed_by_copilot` | Count of PRs both reviewed by CCR **and** merged in the period. |
| `pull_requests.median_minutes_to_merge_copilot_reviewed` | Median PR-creation-to-merge time, computed only over CCR-reviewed PRs. |

Both are exposed in 1-day and 28-day rolling-window reports, at enterprise and organization levels. They pair with the existing `total_merged_created_by_copilot` / `median_minutes_to_merge_copilot_authored` (which cover PRs *authored* by the coding/cloud agent) to give you an end-to-end view of Copilot participation in the PR lifecycle.

**2026-04-22 — Aggregated CCR user counts.**

Six new fields, at enterprise and organization levels, in both 1-day and 28-day reports:

| Field | Window |
|-------|--------|
| `daily_active_copilot_code_review_users` | 1 day |
| `daily_passive_copilot_code_review_users` | 1 day |
| `weekly_active_copilot_code_review_users` | trailing 7 days |
| `weekly_passive_copilot_code_review_users` | trailing 7 days |
| `monthly_active_copilot_code_review_users` | trailing 28 days |
| `monthly_passive_copilot_code_review_users` | trailing 28 days |

> "When a user has both active and passive signals, they are counted as active only—active always trumps passive."
> — Source: [Copilot code review user counts now aggregate in usage metrics API (2026-04-22)](https://github.blog/changelog/2026-04-22-copilot-code-review-user-counts-now-aggregate-in-usage-metrics-api) | Provenance: verbatim

### 2.6 Configuration for auto-review and suppression

Within this window, no new repository-level code-review config *file* shipped — the existing **`.github/copilot-instructions.md`** (repository-wide custom instructions file, canonical path per [Adding repository custom instructions for GitHub Copilot — GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)) and organization custom instructions (see §7.4) are the knobs that shape the review style. The repo-level "automatic review" policy (which distinguishes active from passive users) continues to be toggled in **Settings → Rules → Rulesets** or in repo-level branch protection, and the file-type exclusion list (dep files, SVGs, logs) is fixed by GitHub.

---

## 3. Copilot in Pull Requests & Issues

The PR page on github.com gained the most concentrated set of new UI affordances in the window.

### 3.1 `@copilot` can now modify any pull request (Mar 24)

Before Mar 24, `@copilot` mentions in PR comments could only effectively address PRs Copilot had opened — otherwise it would create a new branching PR on top. As of Mar 24:

> "You can now mention @copilot in pull requests to ask Copilot to make changes. You can ask @copilot to: Fix failing GitHub Actions workflows: @copilot Fix the failing tests; Address code review comments: @copilot Address this comment; Make any other changes: @copilot Add a unit test covering the case when the model argument is missing."
> — Source: [Ask @copilot to make changes to a pull request (2026-03-24)](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) | Provenance: verbatim (reformatted from bullet list)

Mechanics:

- Runs on the cloud agent's own dev environment (Actions-backed).
- Executes builds and tests, then pushes commits to the existing PR branch.
- Pull requests **from forks are not supported**.
- To get the old "new PR on top of this one" behavior, tell it in natural language: `@copilot open a PR to fix the failing tests`.

### 3.2 `@copilot` can resolve merge conflicts (Mar 26)

A specialization of §3.1 with a canonical command phrasing:

> "If you have a pull request with merge conflicts, you can now ask Copilot to resolve them for you. Add a comment on the pull request, tagging @copilot, asking it to merge in the base branch and resolve the conflicts. For example: `@copilot Merge in main and resolve the conflicts.`"
> — Source: [Ask @copilot to resolve merge conflicts on pull requests (2026-03-26)](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests) | Provenance: verbatim

### 3.3 "Fix with Copilot" three-click button (Apr 13)

A first-class UI button on the github.com merge-conflict page.

> "You can now fix merge conflicts in three clicks with the new Fix with Copilot button on github.com, powered by Copilot cloud agent. Click the button, and a comment is prepopulated in the comment box asking Copilot to resolve conflicts. When you submit the comment, Copilot fixes the conflicts, checks that the build and tests still pass, and pushes."
> — Source: [Fix merge conflicts in three clicks with Copilot cloud agent (2026-04-13)](https://github.blog/changelog/2026-04-13-fix-merge-conflicts-in-three-clicks-with-copilot-cloud-agent) | Provenance: verbatim

### 3.4 Per-comment model picker for `@copilot` (Mar 5)

After mentioning `@copilot` in a PR comment, a model picker appears in the bottom-left of the comment box.

> "This functionality is limited to github.com and only works for pull request comments, not pull request review comments. We'll be bringing this to GitHub Mobile and other kinds of comments soon."
> — Source: [Pick a model for @copilot in pull request comments (2026-03-05)](https://github.blog/changelog/2026-03-05-pick-a-model-for-copilot-in-pull-request-comments) | Provenance: verbatim

As of Apr 22, 2026: still github.com-only, still PR comments only (not review comments).

### 3.5 Generate PR titles with Copilot (Feb 25) — GA on the web

A small but high-visibility change: the **New pull request** and **Edit title** fields on github.com now carry a Copilot button.

> "You can now use GitHub Copilot to generate titles for your pull requests (PRs) on github.com… When you open a new PR or edit an existing PR title, you'll see a GitHub Copilot button in the PR title field. Select this button to have GitHub Copilot suggest a concise, descriptive title based on the commit messages in your PR."
> — Source: [Generate pull request titles with Copilot on the web (2026-02-25)](https://github.blog/changelog/2026-02-25-generate-pull-request-titles-with-copilot-on-the-web) | Provenance: verbatim

This is explicitly **GA on github.com** for PRs containing at least one commit. Title quality is a direct function of commit-message quality — this matters for the "what it *does* well" slide in a presentation.

### 3.6 Copilot in Issues (github.com issue pages)

The github.com **Issues** surface is where Copilot most visibly became a multi-agent tool during the window. There were no standalone "Copilot issue-triage/labeling" changelog entries (no automatic labelers, no automatic duplicate detection), but the **issue page itself became the primary entry point for delegating work to a coding agent** — human, Copilot, Claude, or Codex — and that is the presentation-relevant story.

**3.6.1 — Assigning an issue to one or more agents (first-class flow).** From the Feb 4 public-preview announcement onward, any issue on github.com in a repo where Claude and/or Codex have been enabled lets you pick the agent from the same **Assignees** dropdown you already use for humans, and you can assign to more than one to compare approaches:

> "Assign an issue to Claude, Codex, Copilot, or multiple agents to compare approaches."
> — Source: [Claude and Codex now available for Copilot Business & Pro users (2026-02-26)](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users) | Provenance: verbatim

> "On GitHub.com, go to the Agents tab in any repository where agents are enabled, or initiate a task using the agents dropdown in the main header."
> — Source: [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | Provenance: verbatim

The practical shape on an issue page in this window:

- **Assignees dropdown** on the issue page now includes `@copilot`, `@claude`, and `@codex` alongside humans (when the corresponding agent is enabled for the repo; see §7 for the org/enterprise policy switches).
- **Assign an agent** (mobile equivalent) in the issue overflow menu — see §6.4.
- **Each assignment spawns a session** visible in the repo's **Agents tab** and in the global **agents dropdown** in the header.
- **Multi-agent assignment is supported** to compare outputs (e.g., have Claude and Codex both attempt the same issue and diff the resulting PRs).

**3.6.2 — Agent mentions in issue and PR review comments.** Beyond assignment, the Feb 4 announcement also made `@claude` / `@codex` mentions usable in comment threads:

> "Leave review comments or request changes by using @copilot, @claude, or @codex."
> — Source: [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | Provenance: verbatim

**3.6.3 — Creating issues from Slack with Copilot (Mar 30).** A Slack-to-github.com flow that ends up creating real issues on github.com with structured fields and parent/child hierarchy:

> "Natural language issue creation: Describe work in plain language and @GitHub creates structured issues with titles, bodies, assignees, labels, and milestones. Sub-issue support: Break down work into parent and child issues from a single message. Conversation mode: Iterate on issues in a Slack thread with @GitHub to refine details before creation. Issue flex pane: You can view the issues you've created directly from Slack by clicking on the title. Channel-level instructions: By running the command @GitHub settings, you can now set default working repositories for the issues and pull requests the GitHub app creates in your channel."
> — Source: [Create issues from Slack with Copilot (2026-03-30)](https://github.blog/changelog/2026-03-30-create-issues-from-slack-with-copilot) | Provenance: verbatim (list reformatted)

The trigger is a `@GitHub` mention in Slack; `@GitHub settings` pins a default repo per channel.

**3.6.4 — Issue-side mobile polish (Apr 1).** GitHub Mobile gained a dedicated **Assign an Agent** entry from the issue overflow menu, with support for custom instructions and cross-repo target selection — covered in detail in §6.4.

**What did *not* ship for Issues in this window** (so presenters can head off questions): no automatic labeling/triage agent, no dedicated issue summarization button, no "ask Copilot about this issue" side panel distinct from the existing Copilot Chat.

---

## 4. Copilot Chat on github.com

Three distinct chat updates in the window.

### 4.1 Feb 4 — Tool calls, export, and attachments

> "We've added enhancements to make your GitHub Copilot Chat experience on github.com feel smoother and faster."
> — Source: [Showing tool calls and other improvements to Copilot chat on the web (2026-02-04)](https://github.blog/changelog/2026-02-04-showing-tool-calls-and-other-improvements-to-copilot-chat-on-the-web) | Provenance: verbatim

Three capabilities:

1. **Inline tool-call rendering.** You now see which tools Copilot is calling (with references produced by each call) in real time.
2. **Chat export.** From the chat's "Manage chat" overflow menu, pick **Export** and choose **JSON** or **Markdown**.
3. **Smarter repo attachment search.** Better recommendations when attaching a repository as context.

### 4.2 Feb 25 — Model-native web search

Previously Copilot Chat on the web used Bing for web search. On Feb 25:

> "We've enabled model native web search in certain models in Copilot chat on github.com. This enhancement lets Copilot use the model's built‑in web search to answer current events and other time-sensitive questions with more speed and accuracy… Other models will continue to use Bing search."
> — Source: [Improved web search in Copilot on github.com (2026-02-25)](https://github.blog/changelog/2026-02-25-improved-web-search-in-copilot-on-github-com) | Provenance: verbatim

Models with native web search at launch: **GPT-5.1, GPT-5.1-Codex, GPT-5.1-Codex-Mini** (preview), **GPT-5.1-Codex-Max, GPT-5.2-Codex**. Enabled via **Copilot in github.com** → **Opt in to preview features** at org/enterprise level; individual users can toggle off **Copilot can search the web using model native search** in their Copilot settings.

### 4.3 Mar 11 — Repository file-tree explorer in chat (public preview)

This is the closest thing in the window to a "Copilot Spaces"-style context-bundling improvement on github.com.

> "Developers can now ask Copilot to show a file, then browse the file tree alongside file contents. With a deeper view into how files relate to the broader codebase, it's never been easier to jump between files and ask Copilot the right questions in context."
> — Source: [Explore a repository using Copilot on the web (2026-03-11)](https://github.blog/changelog/2026-03-11-explore-a-repository-using-copilot-on-the-web) | Provenance: verbatim

> "As you navigate the file explorer, files you select get automatically added to your current chat as temporary references. You can choose to add these as permanent references by clicking the reference token or double clicking the file preview tab."
> — Source: [Explore a repository using Copilot on the web (2026-03-11)](https://github.blog/changelog/2026-03-11-explore-a-repository-using-copilot-on-the-web) | Provenance: verbatim

Status: **public preview** as of Mar 11; no GA promotion in the window.

### 4.4 Copilot Spaces — no in-window changes

There are **no Copilot Spaces changelog entries in Feb 1 → Apr 22, 2026**. For context only — and explicitly out-of-window — Spaces was introduced in May 2025 as a preview and went generally available in September 2025 (the pre-window reference URLs are listed in §11 under "Pre-window context"). If a conference audience asks, "Did Spaces change in this window?" the honest answer is **no changelog activity; the repo file-tree explorer in chat (Mar 11) is the adjacent feature**.

---

## 5. Cloud Agent Entry Points on the github.com Surface

This section intentionally covers only the github.com UI/flow — the cloud agent's *internals* (sandboxing, networking, model pipelines) are another researcher's scope.

### 5.1 Rename: "Copilot coding agent" → "Copilot cloud agent" (Apr 1)

This matters for vocabulary consistency across your slides:

> "Copilot cloud agent (formerly known as Copilot coding agent) is no longer limited to pull-request workflows, unlocking a broader range of ways to put Copilot to work."
> — Source: [Research, plan, and code with Copilot cloud agent (2026-04-01)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | Provenance: verbatim

### 5.2 New workflow modes on github.com (Apr 1)

Three new modes shipped together — all sourced from the same Apr 1 changelog:

> "Branch without a pull request: Copilot generates code on a branch without opening a pull request. Review the full diff before deciding if you are ready for a pull request, by clicking the Diff button. Iterate with Copilot until you are ready for a review. When you are, click Create pull request."
> — Source: [Research, plan, and code with Copilot cloud agent (2026-04-01)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | Provenance: verbatim (label prefix added)

> "Plan mode: Ask for a plan in your prompt and Copilot will generate one before taking any action. Review Copilot's proposed approach and approve or provide feedback before any code is written."
> — Source: [Research, plan, and code with Copilot cloud agent (2026-04-01)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | Provenance: verbatim (label prefix added)

> "Deep research mode: Ask broad questions about your codebase and get answers grounded in your repository context. You can also kick off a deep research session from a Copilot chat conversation by asking Copilot a question."
> — Source: [Research, plan, and code with Copilot cloud agent (2026-04-01)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) | Provenance: verbatim (label prefix added)

Entry points: the **Agents tab** in an enabled repository, the **agents dropdown** in the global github.com header, and **Copilot Chat** (a deep-research session can be started from chat).

### 5.3 The Agents tab (github.com) and the agents dropdown

From the Feb 4 Claude/Codex public-preview announcement, which describes how the Agents tab works on the github.com surface:

> "On GitHub.com, go to the Agents tab in any repository where agents are enabled, or initiate a task using the agents dropdown in the main header."
> — Source: [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | Provenance: verbatim

> "Whichever entry point you use, type your request, select the agent you want to work with by clicking the Copilot icon in the input field, and submit. The agent will begin work shortly. You can follow progress in real time or review completed sessions from the session list on both web and mobile."
> — Source: [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | Provenance: verbatim

### 5.4 Model picker on github.com (Feb 19 / Apr 14)

- **Feb 19 — Copilot coding agent (now "cloud agent")**: model picker generally available to Copilot Business and Copilot Enterprise. Options: Auto, Claude Opus 4.5, Claude Opus 4.6, Claude Sonnet 4.5, Claude Sonnet 4.6, GPT-5.1-Codex-Max, GPT-5.2-Codex, GPT-5.3-Codex. If no admin-enabled models, picker is hidden and **Claude Sonnet 4.6** is used. — [Copilot coding agent model picker for Copilot Business and Enterprise (2026-02-19)](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users)
- **Apr 14 — Claude & Codex third-party agents on github.com**: model selection shipped here too. Claude agent options: Sonnet 4.6, Opus 4.6, Sonnet 4.5, Opus 4.5. Codex agent options: GPT-5.2-Codex, GPT-5.3-Codex, GPT-5.4. — [Model selection for Claude and Codex agents on github.com (2026-04-14)](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)

### 5.5 Session experience improvements on github.com

- **Mar 5 — Session filters.** Agents page now supports filtering by **Status** (queued, in progress, completed, failed, idle waiting for user, timed out, cancelled), **Repository**, and **User**. — [Discover and manage agent activity with new session filters (2026-03-05)](https://github.blog/changelog/2026-03-05-discover-and-manage-agent-activity-with-new-session-filters)
- **Mar 5 — Images in sessions.** Paste, drag, or click the image icon inside the agent-session input on github.com (including the Agents tab). — [Add images to agent sessions (2026-03-05)](https://github.blog/changelog/2026-03-05-add-images-to-agent-sessions)
- **Mar 19 — Richer session logs.** Built-in setup steps (clone, firewall) are visible; custom `copilot-setup-steps.yml` output is visible; subagent activity is collapsed with a heads-up display. — [More visibility into Copilot coding agent sessions (2026-03-19)](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions)
- **Mar 20 — `Agent-Logs-Url` commit trailer.** Every agent commit now contains a trailer in the message linking back to that session's logs, giving you a permanent audit trail from commit → session. — [Trace any Copilot coding agent commit to its session logs (2026-03-20)](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs)
- **Apr 3 — Signed commits.** Cloud-agent commits are now verified. Critically: "Copilot cloud agent now works in repositories with the 'Require signed commits' branch protection rule or ruleset enabled. Previously, this was one of the rules that the agent couldn't comply with, which blocked it entirely from being used in those repositories." — [Copilot cloud agent signs its commits (2026-04-03)](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits)

### 5.6 `@copilot`, `@claude`, `@codex` mentions in PR review threads

In addition to the PR-comment flow covered in §3.1 and the issue-assignment flow covered in §3.6, agents can be addressed directly inside PR review threads:

> "Leave review comments or request changes by using @copilot, @claude, or @codex."
> — Source: [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | Provenance: verbatim

(The multi-agent issue-assignment pattern — `Assign an issue to Claude, Codex, Copilot, or multiple agents to compare approaches` — is covered at §3.6.1.)

---

## 6. Copilot in GitHub Mobile (cloud-surface tie-in)

All in-window mobile changes are tied to the same cloud agent surface served by github.com.

### 6.1 Feb 11 — Model picker on mobile

For Pro and Pro+ subscribers when kicking off a new cloud-agent session on iOS/Android. Options at launch: Auto, Claude Opus 4.5, Claude Opus 4.6, Claude Sonnet 4.5, GPT-5.1-Codex-Max, GPT-5.2-Codex. Business/Enterprise parity arrived on github.com Feb 19 ([changelog](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users)); mobile parity is "coming soon." — [GitHub Mobile: Model picker for Copilot coding agent (2026-02-11)](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent)

### 6.2 Feb 26 — Live Activity notifications

> "Agent sessions started from GitHub.com, GitHub Mobile, or the CLI can surface real-time updates directly on your phone… Using Live Activities, you'll see key session details such as the related pull request title and current status."
> — Source: [GitHub Mobile: Track coding agent progress in real time with Live Notifications (2026-02-26)](https://github.blog/changelog/2026-02-26-github-mobile-track-coding-agent-progress-in-real-time-with-live-notifications) | Provenance: verbatim

Supported states: **In progress / Completed / Failed / Cancelled.** Requires iOS 17.2+ for Live Activities or Android 16+ for Live Update Notifications (older Android receives plain progress notifications). Cloud-run sessions only. — [GitHub Mobile: Track coding agent progress in real time with Live Notifications (2026-02-26)](https://github.blog/changelog/2026-02-26-github-mobile-track-coding-agent-progress-in-real-time-with-live-notifications)

### 6.3 Apr 1 — Refreshed Copilot tab and native session logs

> "On Android, Copilot has moved to the navigation bar as the Copilot tab, making it faster to jump into your sessions and chat history. Inside the Copilot tab, a new Home experience gives you a clearer overview of your agent sessions and chat history so you can quickly find what you need."
> — Source: [GitHub Mobile: Stay in flow with a refreshed Copilot tab and native session logs (2026-04-01)](https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs) | Provenance: verbatim

New in-app controls: view full session logs natively; create a PR from a completed session; review the PR in depth; stop a running session. — [GitHub Mobile: Stay in flow with a refreshed Copilot tab and native session logs (2026-04-01)](https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs)

### 6.4 Apr 1 — Agent assignment from issues

New **Assign an Agent** option in the issue overflow menu, with support for **custom instructions** and **choosing a different repository** for the delegated work. Same options when creating a new issue from mobile. — [GitHub Mobile: Faster, more flexible agent assignment from issues (2026-04-01)](https://github.blog/changelog/2026-04-01-github-mobile-faster-more-flexible-agent-assignment-from-issues)

### 6.5 Apr 8 — Research / plan / branch-without-PR on mobile

Feature parity with the github.com Apr 1 release: ask the cloud agent to research, generate an implementation plan, make branch-only changes, review the diff, and create a PR when ready — all from iOS/Android. — [GitHub Mobile: Research and code with Copilot cloud agent anywhere (2026-04-08)](https://github.blog/changelog/2026-04-08-github-mobile-research-and-code-with-copilot-cloud-agent-anywhere)

---

## 7. Admin & Governance Controls Specific to github.com

This is the densest and arguably most presentation-relevant section for a technical-engineering audience.

### 7.1 Enterprise AI Controls / Agent Control Plane — GA (Feb 26)

The consolidated enterprise-settings home for all AI policies. This announcement also closed the chapter on the legacy Copilot policies page:

> "On the UI side, the AI Controls tab in enterprise settings is now the permanent home for all AI-related policies and settings, with the previous Copilot policies page and its redirect fully removed."
> — Source: [Enterprise AI Controls & agent control plane now generally available (2026-02-26)](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) | Provenance: verbatim

What GA brought beyond the prior preview (all items below per the Feb 26 changelog, [Enterprise AI Controls & agent control plane now generally available](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available)):

- **Extended agent-session visibility.** "Cloud agent session activity now goes beyond the initial 1,000 record limit, making all sessions from the last 24 hours visible and easy to trace down to the session details."
- **Agents-page audit-log prefiltering** for Copilot and third-party agents.
- **Programmatic enterprise-wide custom-agent definitions** via API, sourced from a designated org and the canonical `.github-private/agents/*.md` repository path.
- **1-click push rule** to protect the static file path for custom agents across the enterprise (`.github/agents/*.md`).
- **New audit-log event**: `agent_session.task` (started / finished / failed-to-complete); each entry carries `actor_is_agent`, `user`, and `user_id` so you can trace the human on whose behalf the agent acted.

Still in public preview (not GA) at Feb 26: enterprise-wide MCP allowlists.

> "Managing enterprise-wide MCP allowlists will remain in preview at this time. We are designing allowlists that scale better across organizations without creating multiple registries. All other AI Controls features are generally available."
> — Source: [Enterprise AI Controls & agent control plane now generally available (2026-02-26)](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) | Provenance: verbatim

### 7.2 Mar 5 — Session filters in AI Controls

Per-session filtering by Status, Repository, User (see §5.5). Shipped simultaneously on the github.com agents UI *and* the enterprise AI Controls console.

### 7.3 Apr 15 — Per-org CCA enable via custom properties

Before this change, enterprise admins had three choices: enable everywhere / disable everywhere / let orgs decide. Now, selective enablement:

> "You can now selectively enable GitHub Copilot cloud agent (CCA) access on a per-organization basis. Previously, enterprise admins and AI managers could only enable the agent everywhere, disable it everywhere, or let each organization decide. With this release, you can selectively enable CCA for specific organizations, individually or by using organization custom properties."
> — Source: [Enable Copilot cloud agent via custom properties (2026-04-15)](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) | Provenance: verbatim

Important gotcha to call out on slides:

> "Please note that using custom properties to enable CCA is evaluated once at the time of configuration. Organizations will not be automatically enabled or disabled for CCA if the custom property is added, removed, or modified later."
> — Source: [Enable Copilot cloud agent via custom properties (2026-04-15)](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) | Provenance: verbatim

Three new REST endpoints (summarized from the [Apr 15 changelog](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties)):

| Verb | Purpose |
|------|---------|
| `PUT`  | Set policy state: decided-by-org / enabled-everywhere / disabled-everywhere / enabled-for-selected-organizations |
| `POST` | Add organizations to the CCA-enabled list |
| `DELETE` | Disable CCA for organizations |

UI path: **AI Controls → Agent → Copilot Cloud Agent → Enabled for selected organizations** ([Apr 15 changelog](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties)).

### 7.4 Apr 2 — Organization custom instructions GA

A piece every presenter should linger on — it unifies Copilot's behavior across web chat, code review, and the cloud agent.

> "Organization custom instructions for GitHub Copilot, first introduced in April 2025, are now generally available. With organization custom instructions, Copilot Business and Copilot Enterprise organization administrators can set default instructions that guide Copilot's behavior across all repositories in their organization."
> — Source: [Copilot organization custom instructions are generally available (2026-04-02)](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available) | Provenance: verbatim

> "Organization custom instructions are applied across: Copilot Chat on github.com; Copilot code review; Copilot cloud agent."
> — Source: [Copilot organization custom instructions are generally available (2026-04-02)](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available) | Provenance: verbatim (list reformatted)

Path: **Organization Settings → Copilot → Custom instructions**.

### 7.5 Apr 3 — Organization firewall & runner controls for cloud agent

These are a matched pair of governance primitives:

**Firewall (org-level defaults + allowlist).**

> "Organization admins can now manage the agent firewall across all repositories in their organization… Turn the firewall on or off across all repositories, or allow each repository to decide. Turn the recommended allowlist on or off across all repositories, or allow each repository to decide. Add entries to an organization-wide custom allowlist, covering all repositories (e.g., allowing access to an internal package registry). Control whether repository admins are allowed to add their own custom allowlist entries."
> — Source: [Organization firewall settings for Copilot cloud agent (2026-04-03)](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent) | Provenance: verbatim (list reformatted)

**Runners (org-level defaults + lock).**

> "Set a default runner to be used automatically across all repositories, without requiring each repository to be individually configured. Lock the runner setting so individual repositories can't override the organization default."
> — Source: [Organization runner controls for Copilot cloud agent (2026-04-03)](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent) | Provenance: verbatim (list reformatted)

Defaults preserve prior behavior ("allow each repository to decide" everywhere).

### 7.6 Apr 13 — Copilot data residency (US + EU) and FedRAMP Moderate

The biggest compliance landing in the window.

> "GitHub Copilot now supports data residency for US and EU regions, ensuring all inference processing and associated data stay within your designated geography. For US government customers, all model hosts and infrastructure also meet FedRAMP Moderate authorization standards."
> — Source: [Copilot data residency in US + EU and FedRAMP compliance now available (2026-04-13)](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available) | Provenance: verbatim

Covered features: "agent mode, inline suggestions, chat, Copilot cloud agent, code review, pull request summaries, and Copilot CLI." Model availability at launch: "GPT-5.4, Claude Sonnet 4.6, Claude Opus 4.6, and more." **Gemini models are not yet supported** in data-resident regions. Pricing penalty:

> "Data-resident and FedRAMP requests carry a 10% increase in the model multiplier, reflecting provider costs for regional and compliance-certified endpoints. For example, a model that normally costs 1 premium request will cost 1.1 premium requests under data residency."
> — Source: [Copilot data residency in US + EU and FedRAMP compliance now available (2026-04-13)](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available) | Provenance: verbatim

Enablement: **Copilot settings → data residency / FedRAMP policies** (off by default).

### 7.7 Copilot usage metrics — GA (Feb 27) and org-level dashboard preview (Feb 20)

- **Feb 20 — Org-level usage metrics dashboard (public preview).** Same metrics that were in the org-level APIs now in the GitHub UI for org owners and users with the `View Organization Copilot Metrics` custom role. Available to enterprise-owned orgs, standalone Free, and Team orgs. — [Organization-level Copilot usage metrics dashboard available in public preview (2026-02-20)](https://github.blog/changelog/2026-02-20-organization-level-copilot-usage-metrics-dashboard-available-in-public-preview)
- **Feb 27 — Full GA.** Dashboards (usage + code-generation), APIs (enterprise, organization, user-level), support for GitHub Enterprise Cloud with data residency. — [Copilot metrics is now generally available (2026-02-27)](https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available)

> "For access, navigate to your enterprise account → AI Controls → Copilot → Metrics → Copilot usage metrics."
> — Source: [Copilot metrics is now generally available (2026-02-27)](https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available) | Provenance: verbatim

Important caveat admins will ask about:

> "If your organization belongs to an enterprise, organization-level totals won't match enterprise totals. Users can belong to multiple organizations, so their usage can appear in more than one organization report, while enterprise reporting deduplicates users."
> — Source: [Organization-level Copilot usage metrics dashboard available in public preview (2026-02-20)](https://github.blog/changelog/2026-02-20-organization-level-copilot-usage-metrics-dashboard-available-in-public-preview) | Provenance: verbatim

### 7.8 Feb 26 — Content Exclusion REST API (public preview)

> "Organization and enterprise administrators can now programmatically manage Copilot content exclusion rules using the new Content Exclusion REST API. This JSON API is available in public preview and supports GET and SET operations at both the organization and enterprise levels, enabling easier automation and governance at scale."
> — Source: [Copilot Content Exclusion REST API in public preview (2026-02-26)](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview) | Provenance: verbatim

### 7.9 Feb 3 — Simplified model enablement for individuals

> "If you're a Copilot Pro+, Pro, or Free user, newly released models are now available directly within Copilot—no need to manage policies or visit your settings pages to access them."
> — Source: [Simplified Copilot model enablement experience for individual users (2026-02-03)](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users) | Provenance: verbatim

Org- and enterprise-level policies still govern model availability for managed users. — [Simplified Copilot model enablement experience for individual users (2026-02-03)](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users)

---

## 8. Configuration Snippets & Reference Paths

All of these are artifacts that live in a repo or an enterprise / org setting — the file paths and UI paths you'll actually show in a demo.

### 8.1 Repository-level custom instructions

The canonical repo-level control is a Markdown file at `.github/copilot-instructions.md`. Per GitHub Docs:

> "Repository-wide custom instructions apply to all requests made in the context of a repository. These are specified in a `copilot-instructions.md` file in the `.github` directory of the repository."
> — Source: [About customizing GitHub Copilot responses — GitHub Docs](https://docs.github.com/en/copilot/concepts/response-customization) | Provenance: verbatim

Step-by-step creation and the same path are repeated on the how-to page — see [Adding repository custom instructions for GitHub Copilot — GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions). The same docs tree, combined with the Apr 2 changelog, establishes that instructions at this level feed into Copilot Chat on github.com, Copilot code review, and Copilot cloud agent (the same three surfaces the organization-level equivalent targets — see §7.4).

```markdown
<!-- Path: .github/copilot-instructions.md -->
<!-- Applies to: Copilot Chat on github.com, Copilot code review, Copilot cloud agent in this repo -->
# Source (filename): https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions

# Project conventions for Copilot

- This is a Python 3.12 monorepo using Poetry. Use type hints on every public function.
- Our test framework is pytest. When you add a feature, add a test under `tests/` that mirrors the module path.
- Never introduce a new top-level dependency without justification in the PR description.
- Use snake_case for Python, camelCase for TypeScript under `web/`.
- For database migrations use Alembic; do not hand-edit the generated revision ID.
```
> — Source: Canonical filename and directory from [Adding repository custom instructions for GitHub Copilot — GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions); applicability across chat / code review / cloud agent confirmed in [Copilot organization custom instructions are generally available (2026-04-02)](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available) | Provenance: verbatim path; example contents illustrative

### 8.2 Organization-level custom instructions (GA on Apr 2)

Not a file-in-repo but a text box at **Organization Settings → Copilot → Custom instructions**. It's applied as a *default* that merges with repository-level `.github/copilot-instructions.md` across Copilot Chat on github.com, Copilot code review, and Copilot cloud agent.

### 8.3 Custom agents — canonical paths

```
.github/agents/<agent-name>.md                # per-repo custom agents (protectable via 1-click push rule)
.github-private/agents/<agent-name>.md        # canonical enterprise-wide custom agents (applied via API)
```
> — Source: [Enterprise AI Controls & agent control plane now generally available (2026-02-26)](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) | Provenance: verbatim paths, adapted into a code block

### 8.4 Cloud-agent environment setup

```yaml
# Path: .github/copilot-setup-steps.yml
# What it does: runs before the cloud agent starts work so its dev env is ready.
# Visibility: since 2026-03-19, output is rendered inline in the github.com session logs.

steps:
  - name: Install dependencies
    run: |
      python -m pip install --upgrade pip
      pip install -r requirements-dev.txt
  - name: Warm test DB
    run: ./scripts/bootstrap-test-db.sh
```
> — Source: Referenced in [More visibility into Copilot coding agent sessions (2026-03-19)](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions) and [Organization runner controls for Copilot cloud agent (2026-04-03)](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent) | Provenance: synthesized (file path is verbatim from changelog; steps illustrative)

### 8.5 Agent commit trailer (Mar 20)

Every cloud-agent commit now includes:

```
Agent-Logs-Url: https://github.com/<owner>/<repo>/…/agent-sessions/<session-id>
Co-authored-by: <human-who-gave-the-task> <email>
```
> — Source: [Trace any Copilot coding agent commit to its session logs (2026-03-20)](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs) | Provenance: synthesized (trailer name is verbatim; URL shape is illustrative)

### 8.6 `@copilot` command patterns on github.com PRs

```text
# Make changes (Mar 24 — works in any PR, Copilot-opened or human-opened)
@copilot Fix the failing tests
@copilot Address this comment
@copilot Add a unit test covering the case when the model argument is missing

# Resolve merge conflicts (Mar 26 — same PR thread)
@copilot Merge in main and resolve the conflicts

# Opt into the legacy "new PR on top of this one" behavior
@copilot open a PR to fix the failing tests
```
> — Source: [Ask @copilot to make changes to a pull request (2026-03-24)](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) and [Ask @copilot to resolve merge conflicts on pull requests (2026-03-26)](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests) | Provenance: verbatim examples

### 8.7 GitHub CLI — request Copilot review (Mar 11)

```bash
# Prereq: gh >= 2.88.0
gh --version

# Non-interactive: assign Copilot as a reviewer on an existing PR
gh pr edit 1234 --add-reviewer @copilot

# Interactive flow (Copilot appears in the reviewer picker alongside teammates)
gh pr create
```
> — Source: [Request Copilot code review from GitHub CLI (2026-03-11)](https://github.blog/changelog/2026-03-11-request-copilot-code-review-from-github-cli) | Provenance: verbatim commands

### 8.8 Policy toggles that matter for the github.com surface

| UI Path | Controls |
|--------|----------|
| Enterprise Settings → **AI Controls → Agent → Copilot Cloud Agent** | Enable/disable CCA per-org (custom properties, Apr 15) |
| Enterprise Settings → **AI Controls → Agents → Partner Agents** | Enable Claude and/or Codex |
| Organization Settings → **Copilot → Coding agent (now Cloud agent) → Partner Agents** | Per-org Claude/Codex toggle |
| Organization Settings → **Copilot → Custom instructions** | Org-level Copilot instructions (GA Apr 2) |
| Organization Settings → **Copilot → Firewall** | Org-level allowlist + per-repo override control (Apr 3) |
| Organization Settings → **Copilot → Runners** | Default + lock for cloud-agent Actions runner (Apr 3) |
| Copilot Settings (Org/Enterprise) → **Data residency / FedRAMP** | Restrict to region/compliance endpoints (Apr 13) |
| Repo branch protection / rulesets → **Require signed commits** | Now compatible with cloud agent (Apr 3) |

---

## 9. What Else Shipped (Appendix)

These items are in-scope-adjacent — they either touch the github.com surface peripherally or they're items a presenter may get asked about. They are **in-window** unless otherwise noted.

### 9.1 Agents (public preview → broader preview)

- **2026-02-04 — Claude & Codex third-party agents, public preview** for Copilot Pro+ and Copilot Enterprise. Assignable from issues; mentionable as `@claude` / `@codex` in PRs; one shared Agents tab; each session consumes one premium request.
- **2026-02-26 — Claude & Codex broaden to Copilot Business & Pro.** Explicit "one shared platform" positioning with shared memory and repository context.

### 9.2 Ambient UI polish on github.com (Feb 4 / Feb 25 / Mar 11)

Combined in §4 above; listed again as a cluster for the "chat got a lot better" slide.

### 9.3 Items explicitly out of scope but likely to come up

Flag these on a single "not covered here" slide so the audience knows you're not ignoring them:

- **Copilot CLI GA (2026-02-25)** and related CLI changelogs — covered by CLI researcher.
- **VS Code / Visual Studio / JetBrains / Xcode / Eclipse / Zed / Raycast** client release notes — covered by IDE researcher.
- **Cloud agent internals** (2026-03-02 network changes, 2026-03-17 semantic code search, 2026-03-18 validation-tool config, 2026-03-19 "50% faster start", 2026-04-10 validation tools 20% faster) — covered by cloud-agent internals researcher.
- **Copilot SDK public preview (2026-04-02)** — programmatic Copilot embedding, separate scope.
- **Copilot for Jira** (2026-03-25, 2026-04-22) — not a github.com surface.
- **Copilot plan changes** (2026-04-10 Pausing Pro trials, 2026-04-20 individual plan changes) — commercial, not UI.
- **Model-only announcements** (Claude Opus 4.6 on Feb 5, Claude Sonnet 4.6 on Feb 17, Claude Opus 4.7 on Apr 16, GPT-5.3-Codex GA on Feb 9, GPT-5.4 on Mar 5, GPT-5.4-mini on Mar 17, Gemini 3.1 Pro on Feb 19, plus multiple deprecations) — listed only in the timeline where they impact model pickers on the github.com surface.

### 9.4 Pre-window context (one-line each, explicitly out of window)

- **Copilot Spaces — introduced May 29, 2025 (public preview), GA September 24, 2025.** No changelog activity in the Feb 1 → Apr 22, 2026 window. The closest in-window feature is the Mar 11 repository file-tree explorer in chat.
- **Copilot cloud agent name.** The agent was called "Copilot coding agent" until Apr 1, 2026.
- **Organization custom instructions.** Introduced as a preview in April 2025; GA in this window on Apr 2, 2026.
- **Enterprise AI Controls / Agent Control Plane.** Public preview at Universe 2025; GA in this window on Feb 26, 2026.
- **Copilot usage metrics.** Public preview at Universe 2025; GA in this window on Feb 27, 2026.

---

## 10. Research Limitations

- **Single-source bias.** Because this scope intentionally hugs the official product surface, 39 of 41 citations are GitHub's own changelog or docs. Secondary tech-publication corroboration was sparse for the very-recent (Apr 1 – Apr 22) items; where publications exist they largely restate the changelog. The reviewer should treat changelog entries as primary and authoritative here; this is a case where GitHub's own communication *is* the canonical record.
- **No screenshots-by-URL.** GitHub's changelog posts embed screenshots as CDN-hosted images inside the post rather than as deep-linkable URLs with stable slugs (e.g., `user-images.githubusercontent.com/...`). Rather than guess URLs that may rot, this report intentionally names the *UI locations* (path in the product, button labels) from verbatim quotes so the presenter can navigate live during the talk.
- **Copilot Spaces ambiguity.** The request mentioned "Copilot Spaces (or equivalent context-bundling feature on github.com) as announced in the window." Direct search confirmed **no Spaces-specific changelog in the window**. The Mar 11 "Explore a repository using Copilot on the web" preview is the nearest analog and is covered in §4.3. If the user wants a Spaces-specific slide, the honest answer is "no changes — here's the adjacent feature and the pre-window history."
- **"Agentic architecture" internal details.** The March 5 CCR announcement links to a blog post with more technical detail; that blog post's URL was referenced but not independently retrieved in this pass. A future round can fetch it if the reviewer wants deeper color on the tool-calling pipeline (note that by-scope the *cloud agent* internals are another researcher's domain, but CCR is tied to this surface).
- **Metrics API: field shapes.** Field names are verbatim from changelogs; the precise nesting inside the metrics API JSON envelope was not independently verified against the REST API docs in this pass. Anyone adapting these into real dashboards should confirm the exact object path in the [Copilot usage metrics API documentation](https://docs.github.com/en/rest/copilot).
- **Rollout timing.** Several changelog entries (e.g., Feb 3) explicitly note a "rolling out over the next day" cadence. The "as of Apr 22, 2026" statements in this report assume those rollouts completed; if an org hasn't seen a feature, that may be rollout lag rather than a documentation error.

---

## 11. Complete Reference List

### Documentation & Articles (GitHub Docs)

- [About GitHub Copilot code review — GitHub Docs](https://docs.github.com/en/copilot/concepts/code-review/code-review) — Canonical description of CCR surfaces, agentic capabilities, excluded files, runners, and monthly quota.
- [Adding repository custom instructions for GitHub Copilot — GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) — Primary-source anchor for the `.github/copilot-instructions.md` file path and creation flow (cited from §2.6 and §8.1).
- [About customizing GitHub Copilot responses — GitHub Docs](https://docs.github.com/en/copilot/concepts/response-customization) — Concept overview for repository-wide, path-specific, personal, and organization instructions; cites the same `.github/copilot-instructions.md` path (cited from §8.1).
- [GitHub Copilot usage metrics API — GitHub Docs](https://docs.github.com/en/rest/copilot) — REST reference for the usage-metrics endpoints whose new fields are catalogued in §2.5 and §7.7.

### Changelog Entries — In-Window (Feb 1 → Apr 22, 2026), in-scope for this report

Code review:
- [Copilot code review now runs on an agentic architecture (2026-03-05)](https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture) — GA + agentic tool-calling + GitHub Actions runtime.
- [Request Copilot code review from GitHub CLI (2026-03-11)](https://github.blog/changelog/2026-03-11-request-copilot-code-review-from-github-cli) — `gh pr edit --add-reviewer @copilot`.
- [Copilot usage metrics now identify active and passive Copilot code review users (2026-04-06)](https://github.blog/changelog/2026-04-06-copilot-usage-metrics-now-identify-active-and-passive-copilot-code-review-users) — per-user active/passive CCR fields.
- [Copilot-reviewed pull request merge metrics now in the usage metrics API (2026-04-08)](https://github.blog/changelog/2026-04-08-copilot-reviewed-pull-request-merge-metrics-now-in-the-usage-metrics-api) — merged-and-reviewed counts and time-to-merge.
- [Copilot code review user counts now aggregate in usage metrics API (2026-04-22)](https://github.blog/changelog/2026-04-22-copilot-code-review-user-counts-now-aggregate-in-usage-metrics-api) — six new aggregated user-count fields.

Pull requests & issues:
- [Generate pull request titles with Copilot on the web (2026-02-25)](https://github.blog/changelog/2026-02-25-generate-pull-request-titles-with-copilot-on-the-web) — GA PR-title generation on github.com.
- [Pick a model for @copilot in pull request comments (2026-03-05)](https://github.blog/changelog/2026-03-05-pick-a-model-for-copilot-in-pull-request-comments) — per-comment model picker.
- [Ask @copilot to make changes to a pull request (2026-03-24)](https://github.blog/changelog/2026-03-24-ask-copilot-to-make-changes-to-any-pull-request) — `@copilot` in any PR.
- [Ask @copilot to resolve merge conflicts on pull requests (2026-03-26)](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests) — conflict resolution via mention.
- [Create issues from Slack with Copilot (2026-03-30)](https://github.blog/changelog/2026-03-30-create-issues-from-slack-with-copilot) — natural-language issue creation + sub-issues from Slack.
- [Fix merge conflicts in three clicks with Copilot cloud agent (2026-04-13)](https://github.blog/changelog/2026-04-13-fix-merge-conflicts-in-three-clicks-with-copilot-cloud-agent) — "Fix with Copilot" button.

Chat on github.com:
- [Showing tool calls and other improvements to Copilot chat on the web (2026-02-04)](https://github.blog/changelog/2026-02-04-showing-tool-calls-and-other-improvements-to-copilot-chat-on-the-web) — tool-call UI, JSON/Markdown export, repo attachment search.
- [Improved web search in Copilot on github.com (2026-02-25)](https://github.blog/changelog/2026-02-25-improved-web-search-in-copilot-on-github-com) — model-native web search.
- [Explore a repository using Copilot on the web (2026-03-11)](https://github.blog/changelog/2026-03-11-explore-a-repository-using-copilot-on-the-web) — file-tree explorer in chat (public preview).

Cloud agent entry points on github.com:
- [Claude and Codex are now available in public preview on GitHub (2026-02-04)](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) — Agents tab, agents dropdown, issue/PR assignment flow.
- [Copilot coding agent model picker for Copilot Business and Enterprise (2026-02-19)](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users) — model picker broadens to Business/Enterprise.
- [Claude and Codex now available for Copilot Business & Pro users (2026-02-26)](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users) — broader third-party-agent availability.
- [Discover and manage agent activity with new session filters (2026-03-05)](https://github.blog/changelog/2026-03-05-discover-and-manage-agent-activity-with-new-session-filters) — status/repo/user filters.
- [Add images to agent sessions (2026-03-05)](https://github.blog/changelog/2026-03-05-add-images-to-agent-sessions) — paste/drag/upload images.
- [More visibility into Copilot coding agent sessions (2026-03-19)](https://github.blog/changelog/2026-03-19-more-visibility-into-copilot-coding-agent-sessions) — log visibility for built-in + custom setup steps and subagents.
- [Trace any Copilot coding agent commit to its session logs (2026-03-20)](https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs) — `Agent-Logs-Url` commit trailer.
- [Research, plan, and code with Copilot cloud agent (2026-04-01)](https://github.blog/changelog/2026-04-01-research-plan-and-code-with-copilot-cloud-agent) — rename + branch-without-PR, plan-first, research workflows.
- [Copilot cloud agent signs its commits (2026-04-03)](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits) — signed commits / Require-signed-commits compatibility.
- [Model selection for Claude and Codex agents on github.com (2026-04-14)](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com) — third-party agent model picker.

GitHub Mobile (cloud-surface tie-in):
- [GitHub Mobile: Model picker for Copilot coding agent (2026-02-11)](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent) — Pro/Pro+ mobile model picker.
- [GitHub Mobile: Track coding agent progress in real time with Live Notifications (2026-02-26)](https://github.blog/changelog/2026-02-26-github-mobile-track-coding-agent-progress-in-real-time-with-live-notifications) — Live Activities + progress notifications.
- [GitHub Mobile: Stay in flow with a refreshed Copilot tab and native session logs (2026-04-01)](https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs) — native Copilot tab on Android, in-app session controls.
- [GitHub Mobile: Faster, more flexible agent assignment from issues (2026-04-01)](https://github.blog/changelog/2026-04-01-github-mobile-faster-more-flexible-agent-assignment-from-issues) — Assign an Agent with custom instructions and cross-repo target.
- [GitHub Mobile: Research and code with Copilot cloud agent anywhere (2026-04-08)](https://github.blog/changelog/2026-04-08-github-mobile-research-and-code-with-copilot-cloud-agent-anywhere) — mobile parity for research / plan / branch-without-PR.

Admin & governance on github.com:
- [Simplified Copilot model enablement experience for individual users (2026-02-03)](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users) — individual-user model enablement.
- [Organization-level Copilot usage metrics dashboard available in public preview (2026-02-20)](https://github.blog/changelog/2026-02-20-organization-level-copilot-usage-metrics-dashboard-available-in-public-preview) — org-scoped usage dashboard.
- [Copilot Content Exclusion REST API in public preview (2026-02-26)](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview) — content-exclusion REST API.
- [Enterprise AI Controls & agent control plane now generally available (2026-02-26)](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) — AI Controls GA, audit-log fields, custom-agent enforcement.
- [Copilot metrics is now generally available (2026-02-27)](https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available) — metrics GA.
- [Copilot organization custom instructions are generally available (2026-04-02)](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available) — org instructions GA.
- [Organization firewall settings for Copilot cloud agent (2026-04-03)](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent) — org-wide firewall + allowlist controls.
- [Organization runner controls for Copilot cloud agent (2026-04-03)](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent) — org default + locked runner.
- [Copilot data residency in US + EU and FedRAMP compliance now available (2026-04-13)](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available) — data residency + FedRAMP.
- [Enable Copilot cloud agent via custom properties (2026-04-15)](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) — per-org enablement via custom properties.

### Pre-window context (explicitly out of window, cited once for honest grounding)

- [Introducing Copilot Spaces — a new way to work with code and context (2025-05-29)](https://github.blog/changelog/2025-05-29-introducing-copilot-spaces-a-new-way-to-work-with-code-and-context/) — Spaces introduced as public preview (out of window).
- [Copilot Spaces is now generally available (2025-09-24)](https://github.blog/changelog/2025-09-24-copilot-spaces-is-now-generally-available/) — Spaces GA (out of window).
- [GitHub Copilot Spaces: bring the right context to every suggestion (github.blog feature article, 2025)](https://github.blog/ai-and-ml/github-copilot/github-copilot-spaces-bring-the-right-context-to-every-suggestion/) — Spaces feature overview (out of window).

### GitHub Repositories

*None consulted.* This topic is a product / UI surface report; relevant GitHub-hosted material is GitHub Docs and the github.blog changelog, both linked above. No open-source library or code sample was in scope.

### Code Samples

*None.* This is not a hands-on code-library topic — the relevant artifacts are configuration files and UI flows, covered in §8.
