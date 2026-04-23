# Research Report: GitHub Copilot in Visual Studio Code — February 1 – April 22, 2026

**Date:** 2026-04-22
**Researcher:** Copilot Web Researcher Agent
**Topic slug:** copilot-vscode-feb-to-apr-2026
**Sources consulted:** 30 web pages + 2 GitHub repositories, matching §16 "Complete Reference List" one-for-one. Counting methodology: each bullet in §16 counts as one entry; the single §16 bullet that lists two URLs (enterprise/policies and enterprise#_device-management) counts as two. Breakdown: 1 VS Code Updates index page, 8 VS Code monthly/weekly release-note pages (v1.110–v1.117), 1 VS Code engineering blog post, 18 VS Code docs URLs referenced inline in those release notes, 2 GitHub-side references (docs.github.com/en/copilot and the sign-in-gated github.com/settings/copilot/features admin surface), and 2 GitHub repositories (microsoft/vscode, microsoft/vscode-copilot-chat) referenced via contributor credits embedded in the release notes.

> **Scope guard.** This report is strictly scoped to announcements dated **Feb 1, 2026 – Apr 22, 2026 (inclusive)**. Every feature detailed below is anchored to a VS Code release whose official "Release date" field falls inside the window. Pre-window context (e.g., "ask mode," "Plan agent," and the pre-weekly monthly cadence) is mentioned only where strictly necessary to explain a Feb–Apr 2026 change. Topics explicitly excluded by the user (GitHub Spark; Copilot CLI specifics beyond its VS Code surface; cloud / coding agent; github.com PR Review and Issues) are not covered, but Copilot CLI **as surfaced inside VS Code** is included because most Feb–Apr 2026 Copilot-in-VS-Code features shipped side-by-side with CLI bridging changes.

---

## Executive Summary

In the 11-week window from **Feb 1 to Apr 22, 2026**, Copilot in Visual Studio Code moved decisively from "chat + agent mode" to a **fully agentic, multi-surface platform**. Eight stable VS Code releases shipped in this window — v1.110 (Feb 2026 monthly, released Mar 4) plus **seven weekly releases**, v1.111 through v1.117, after VS Code switched to a weekly Stable cadence on **March 9, 2026** ([v1.111 release notes](https://code.visualstudio.com/updates/v1_111)). This cadence change is itself the single most consequential engineering announcement of the window; every subsequent item in this report was delivered under it.

The marquee themes across the window are: **(1) Permissions and Autopilot** — a new three-level permissions picker (`Default Approvals` / `Bypass Approvals` / `Autopilot`) that lets an agent iterate autonomously until it calls `task_complete` ([v1.111](https://code.visualstudio.com/updates/v1_111)); **(2) Extensibility** — Agent Plugins (installable bundles of skills, tools, hooks, MCP servers, and agents from GitHub marketplaces) ([v1.110](https://code.visualstudio.com/updates/v1_110)), sandboxed local MCP servers ([v1.112](https://code.visualstudio.com/updates/v1_112)), agent-scoped hooks ([v1.111](https://code.visualstudio.com/updates/v1_111)), nested subagents ([v1.113](https://code.visualstudio.com/updates/v1_113)), and monorepo-wide customization discovery ([v1.112](https://code.visualstudio.com/updates/v1_112)); **(3) Visibility** — the Agent Debug panel ([v1.110](https://code.visualstudio.com/updates/v1_110)), `/troubleshoot` skill ([v1.112](https://code.visualstudio.com/updates/v1_112)), exportable JSONL debug logs, and debug of *previous* sessions ([v1.114](https://code.visualstudio.com/updates/v1_114)); **(4) Chat UX maturity** — a unified Chat Customizations editor ([v1.113](https://code.visualstudio.com/updates/v1_113)), thinking-effort submenus in the model picker ([v1.113](https://code.visualstudio.com/updates/v1_113)), incremental block-by-block rendering ([v1.117](https://code.visualstudio.com/updates/v1_117)), fork-a-session, context compaction, and session memory ([v1.110](https://code.visualstudio.com/updates/v1_110)); **(5) Surface expansion** — the standalone *Visual Studio Code Agents* companion app (Insiders only) ([v1.115](https://code.visualstudio.com/updates/v1_115)), an Integrated Browser that agents can drive (and that developers can debug) ([v1.112](https://code.visualstudio.com/updates/v1_112)), and GitHub Copilot shipping **built-in** in VS Code so no extension install is required ([v1.116](https://code.visualstudio.com/updates/v1_116)); **(6) Enterprise controls** — BYOK for Copilot Business/Enterprise (OpenRouter, Ollama, Google, OpenAI, …) ([v1.117](https://code.visualstudio.com/updates/v1_117); policy admin surface documented at [docs.github.com/en/copilot](https://docs.github.com/en/copilot)), group policies for disabling Claude agents ([v1.114](https://code.visualstudio.com/updates/v1_114)) and filtering agent network domains ([v1.116](https://code.visualstudio.com/updates/v1_116)), and AI co-author Git trailers ([v1.110](https://code.visualstudio.com/updates/v1_110)).

Two deprecations matter for the talk: **Edit Mode is officially deprecated as of v1.110** (hidden by default, removable via `chat.editMode.hidden`; hard-removed at v1.125) ([v1.110 release notes](https://code.visualstudio.com/updates/v1_110)), and **ask mode is now a custom-agent definition**, eliminating the "switch-mode = new session" pain ([v1.110](https://code.visualstudio.com/updates/v1_110)). In practice, v1.110 alone contains more than a dozen named Copilot features; the weekly releases afterward each add 3–6 focused items, with v1.115's *VS Code Agents* app ([v1.115](https://code.visualstudio.com/updates/v1_115)) and v1.117's *BYOK for Business/Enterprise* ([v1.117](https://code.visualstudio.com/updates/v1_117)) being the two biggest "headline" items.

---

## Table of Contents

1. [Overview & Timeline](#1-overview--timeline)
2. [Key Concepts Introduced or Changed in the Window](#2-key-concepts-introduced-or-changed-in-the-window)
3. [v1.110 — February 2026 (released Mar 4, 2026)](#3-v1110--february-2026-released-mar-4-2026)
4. [v1.111 — March 9, 2026 (first weekly Stable)](#4-v1111--march-9-2026-first-weekly-stable)
5. [v1.112 — March 18, 2026](#5-v1112--march-18-2026)
6. [v1.113 — March 25, 2026](#6-v1113--march-25-2026)
7. [v1.114 — April 1, 2026](#7-v1114--april-1-2026)
8. [v1.115 — April 8, 2026 (VS Code Agents companion app)](#8-v1115--april-8-2026-vs-code-agents-companion-app)
9. [v1.116 — April 15, 2026 (Copilot becomes built-in)](#9-v1116--april-15-2026-copilot-becomes-built-in)
10. [v1.117 — April 22, 2026 (BYOK for Business & Enterprise)](#10-v1117--april-22-2026-byok-for-business--enterprise)
11. [Configuration Reference: settings, instructions, prompts, agents](#11-configuration-reference)
12. [Insiders vs. Stable rollout cadence in the window](#12-insiders-vs-stable-rollout-cadence)
13. [Deprecations & GA / Preview transitions](#13-deprecations--ga--preview-transitions)
14. [Appendix A — "What else shipped" (minor items)](#14-appendix-a--what-else-shipped)
15. [Research Limitations & Open Questions](#15-research-limitations--open-questions)
16. [Complete Reference List](#16-complete-reference-list)

---

## 1. Overview & Timeline

Eight VS Code Stable releases shipped in the Feb 1 – Apr 22, 2026 window. Release dates below are copied verbatim from each release-notes page:

| Version | Release date (Stable) | Headline items relevant to Copilot-in-VS-Code |
|---|---|---|
| **1.110** (Feb 2026 monthly) | **March 4, 2026** | Agent plugins (Exp), Agentic browser tools (Exp), Session memory, Context compaction, Fork a chat session, Agent Debug panel (Preview), Ask questions tool → core, `askQuestions` → core, Edit Mode deprecated, Ask Mode → custom agent, `/create-*` slash commands, Long-distance NES, AI co-author Git trailer |
| **1.111** | **March 9, 2026** | **First weekly Stable release**; Agent permissions + Autopilot (Preview), Agent-scoped hooks (Preview), `#debugEventsSnapshot`, chat tips revamp |
| **1.112** | **March 18, 2026** | Integrated-browser debugging (`editor-browser` debug type), Copilot CLI permissions, MCP server sandboxing (macOS/Linux), agent image & binary file support, monorepo-parent customization discovery, `/troubleshoot` skill, exportable agent debug logs |
| **1.113** | **March 25, 2026** | Chat Customizations editor (Preview), thinking-effort submenu in model picker, nested subagents, MCP in Copilot CLI & Claude agents, fork sessions in CLI & Claude, plugin marketplace management, `vscode://chat-plugin/…` URL handlers, new default "VS Code Light / Dark" themes |
| **1.114** | **April 1, 2026** | Video preview in image carousel, *Copy Final Response*, `/troubleshoot` on previous sessions, `#codebase` semantic-only + unified index, TypeScript 6.0, Claude agent group policy, proposed `approveCombination` API |
| **1.115** | **April 8, 2026** | **Visual Studio Code Agents** companion app (Preview, Insiders), `send_to_terminal` tool for background terminals, browser tool labels & Playwright deferred results |
| **1.116** | **April 15, 2026** | **GitHub Copilot is now a built-in extension**, tool confirmation carousel, agent network filter group policy, JS/TS Chat Features extension, foreground-terminal support for `send_to_terminal`/`get_terminal_output`, customizations welcome page |
| **1.117** | **April 22, 2026** | **BYOK for Copilot Business & Enterprise**, incremental chat rendering (Experimental), Copilot CLI launchable from any terminal profile, agent-CLI terminal title detection |

Sources: each row is the official *Release date* line on its corresponding [code.visualstudio.com/updates/v1_NNN](https://code.visualstudio.com/updates/) page (see Reference List).

---

## 2. Key Concepts Introduced or Changed in the Window

These four concepts recur across every release in the window. Engineers walking into the talk should have a mental model for them before the version-by-version walk-through.

### 2.1 Agent permissions & Autopilot

Introduced in **v1.111**. A session-scoped picker in the Chat view with three levels:

| Permission level | Behavior |
|---|---|
| Default Approvals | "Uses your configured approval settings. Tools that require approval show a confirmation dialog before they run." |
| Bypass Approvals | "Auto-approves all tool calls without showing confirmation dialogs and automatically retries on errors." |
| Autopilot (Preview) | "Auto-approves all tool calls, automatically retries on errors, auto-responds to questions, and the agent continues working autonomously until the task is complete." |

> "Behind the scenes, the agent stays in control and iterates until it signals completion by calling the `task_complete` tool."
> — Source: [Visual Studio Code 1.111 — Autopilot (Preview)](https://code.visualstudio.com/updates/v1_111)

Key architectural point: Autopilot is the **first user-facing loop termination contract** in Copilot-in-VS-Code. Whereas Default and Bypass sit inside the existing approval/retry logic, Autopilot hands the agent explicit ownership of the "am I done?" decision via a dedicated `task_complete` tool. `Bypass Approvals` and `Autopilot` both honor the warning gate:

> "The first time you enable either level, a warning dialog asks you to confirm. Only use these levels if you understand the security implications."
> — Source: [Visual Studio Code 1.111](https://code.visualstudio.com/updates/v1_111)

Setting: `chat.autopilot.enabled` (default: **off in Stable, on in Insiders**). Extended to Copilot CLI sessions in v1.112.

### 2.2 Chat customization taxonomy (and what got added)

VS Code's chat customization system, by end of the window, has **seven** file/concept types. Each has a dedicated `/create-*` slash command added in v1.110:

| Type | Purpose | Location | Create command |
|---|---|---|---|
| Instruction files (`.instructions.md`, `copilot-instructions.md`, `AGENTS.md`, `CLAUDE.md`) | Always-on project conventions | `.github/`, workspace root, user profile | `/create-instruction` |
| Prompt files (`*.prompt.md`) | Reusable, parameterizable prompts | Workspace or user | `/create-prompt` |
| Custom agents (`*.agent.md`) | Persona + tool set + model + (as of v1.111) scoped hooks | Workspace or user | `/create-agent` |
| Skills (`SKILL.md` packages) | Multi-step workflows / procedures | Workspace or user | `/create-skill` |
| Hooks | Lifecycle automation; per-session **or** (new in v1.111) agent-scoped | `hooks/` + YAML frontmatter on agents | `/create-hook` |
| MCP servers | External tool/resource providers | `mcp.json` (sandboxed in v1.112; enable/disable in v1.112) | via marketplace / `mcp.json` |
| Agent plugins *(new in v1.110)* | Installable **bundles** of skills, commands, agents, MCP servers, hooks | GitHub repo marketplaces (`copilot-plugins`, `awesome-copilot`) + local paths | install via `@agentPlugins` in Extensions view |

> "VS Code now supports agent plugins, which are prepackaged bundles of chat customizations. Plugins can contain skills, commands, agents, MCP servers, and hooks."
> — Source: [v1.110 — Agent plugins (Experimental)](https://code.visualstudio.com/updates/v1_110)

The **Chat Customizations editor** added in v1.113 is the unified UI over all of these.

### 2.3 Subagents and nested subagents

Pre-window, VS Code already had the **Plan** agent. In the window:

- **v1.110**: Plan agent always delegates codebase research to a dedicated read-only **Explore** subagent running on fast models (Claude Haiku 4.5, Gemini 3 Flash by default) — configurable via `chat.exploreAgent.defaultModel`. Explore is "not directly invokable as a standalone agent. It is only available as a subagent used on-demand."
- **v1.111**: Agents can have scoped hooks that run only when that agent is selected or invoked via `runSubagent`.
- **v1.113**: **Nested subagents** — subagents can invoke other subagents. Gated behind `chat.subagents.allowInvocationsFromSubagents` because of the recursion risk.

### 2.4 Permissions, sandboxing, and network filters (the security story)

Three separate concepts ship in the window and are easy to conflate:

1. **Agent permissions** (v1.111) — per-session autonomy level. *Who decides if a tool runs.*
2. **Terminal sandboxing** (improved v1.110) — `chat.tools.terminal.sandbox.*` — *what the agent's shell commands can touch.* No install required on macOS in v1.110; network allow-list via `allowTrustedDomains` under `chat.tools.terminal.sandbox.network`.
3. **MCP server sandboxing** (v1.112) — per-`mcp.json` `"sandboxEnabled": true` on macOS/Linux. *What a local MCP server process can touch.*
4. **Agent network filter** group policy (v1.116) — admin-managed allow/deny lists (`chat.agent.allowedNetworkDomains`, `chat.agent.deniedNetworkDomains`) for the `fetch` tool and the integrated browser. Also applies to the terminal sandbox when that is enabled.

---

## 3. v1.110 — February 2026 (released Mar 4, 2026)

**In-window anchor:** Release date = March 4, 2026.

> "Welcome to the February 2026 release of Visual Studio Code. This release makes agents practical for longer-running and more complex tasks, giving you more control and visibility, new ways to extend agents, and smarter session management."
> — Source: [February 2026 (version 1.110)](https://code.visualstudio.com/updates/v1_110)

This is the **biggest** release in the window by feature count. Treat it as a 20–25 minute block of the talk.

### 3.1 Agent controls — Slash-command autoApprove, Edit/Ask Mode changes, Ask Questions tool in core

- New slash commands from the chat input (no settings navigation required): `/autoApprove`, `/disableAutoApprove`, and aliases `/yolo`, `/disableYolo`.

> "Global auto approve skips all tool confirmation prompts, letting the agent run tools and terminal commands without waiting for your approval. This can speed up longer, multi-step tasks but means you won't have the opportunity to cancel potentially destructive actions."
> — Source: [v1.110 — Slash commands for enabling auto approve](https://code.visualstudio.com/updates/v1_110)

- **Edit Mode is officially deprecated as of v1.110**; hidden from the agent picker by default and restorable only by flipping `chat.editMode.hidden` (which is org-managed). Setting is supported through v1.125, then removed.

> "As agents have evolved, agent mode now handles everything edit mode can do and more, with better performance and reliability."
> — Source: [v1.110 — Edit and ask mode changes](https://code.visualstudio.com/updates/v1_110)

- **Ask mode is now backed by a custom-agent definition.** This eliminates the "you need a new session to switch between ask and agent mode" limitation. With `chat.editMode.hidden` disabled, a new `View edit agent` action shows the agent declaration powering edit mode so users can fork it as a template.

- The `askQuestions` tool (the chat "question carousel") moved **into VS Code core**. Consequence: cancellation is more reliable, and the tool works in subagents. A steering message can now be sent *without* first dismissing pending questions. Keyboard: `Alt+N`/`Alt+P` for next/previous question.

- VS Code now asks the OS not to auto-suspend the machine while a chat request is running (lid-close on unplugged laptops still suspends).

### 3.2 Agent extensibility — Agent plugins (Experimental), Agentic browser tools (Experimental), tools for usages/rename

**Agent plugins (Experimental)** — controlled by `chat.plugins.enabled` (org-managed), `chat.plugins.marketplaces`, `chat.plugins.paths`. Install from the Extensions view via `@agentPlugins` or run the `Chat: Plugins` command. Default marketplaces are the `copilot-plugins` and `awesome-copilot` GitHub repos; you can add arbitrary GitHub or plain git repositories, including Claude-style marketplaces (for example, `anthropics/claude-code`).

Configuration example for `settings.json`:

```jsonc
// Enable agent plugins and register an extra marketplace plus a local plugin path.
// Source: adapted from https://code.visualstudio.com/updates/v1_110  (Provenance: adapted)
{
  "chat.plugins.enabled": true,
  "chat.plugins.marketplaces": [
    { "ref": "myorg/internal-copilot-plugins" },
    { "ref": "anthropics/claude-code" }
  ],
  "chat.plugins.paths": [
    { "path": "${workspaceFolder}/tools/my-local-plugin", "enabled": true }
  ]
}
```
> — Source: [v1.110 — Agent plugins (Experimental)](https://code.visualstudio.com/updates/v1_110) | Provenance: adapted

**Agentic browser tools (Experimental)** — gated by `workbench.browser.enableChatTools` (org-managed). New agent-invokable tools against the v1.109 integrated browser: page navigation (`openBrowserPage`, `navigatePage`), content and appearance (`readPage`, `screenshotPage`), interaction (`clickElement`, `hoverElement`, `dragElement`, `typeInPage`, `handleDialog`), and custom automation (`runPlaywrightCode`).

> "These tools give agents the ability to perform simultaneous authoring and verification of web apps and close the development loop for agents."
> — Source: [v1.110 — Agentic browser tools (Experimental)](https://code.visualstudio.com/updates/v1_110)

By default, agent-opened pages run in private, in-memory sessions; you can explicitly share a page with the agent for access to saved data.

**`/create-*` slash commands** for authoring customizations from chat:

- `/create-prompt` — reusable prompt file
- `/create-instruction` — project-conventions instruction file
- `/create-skill` — extract a multi-step workflow into a SKILL.md package
- `/create-agent` — new custom-agent persona
- `/create-hook` — hook configuration

> "You don't need to remember the exact slash command. You can also use natural language, such as 'save this workflow as a skill' or 'extract an instruction from this', and the agent recognizes your intent and starts the correct creation flow."
> — Source: [v1.110 — Create agent customizations from chat](https://code.visualstudio.com/updates/v1_110)

**Tools for usages and rename** — a `rename` tool has been added and `usages` has been updated; both reuse extension/LSP capabilities. Caveat called out in the release notes:

> "Agents should automatically pick up these new tools. However, we have found that agents have a strong preference for using grep instead, which is inferior for this scenario. You can help the agent by explicitly #-mentioning the tool names, like `Use #rename and change the name of fib to fibonacci` or by setting up a `SKILL.md` file."
> — Source: [v1.110 — Tools for usages and rename](https://code.visualstudio.com/updates/v1_110)

### 3.3 Smarter sessions — Session memory, Context compaction, Fork, Explore subagent

All items in this subsection are documented in the [v1.110 release notes](https://code.visualstudio.com/updates/v1_110) under the "Session memory," "Context compaction," "Fork a chat session," and "Explore subagent" headings.

- **Session memory for plans.** Plans from the Plan agent persist to session memory across turns. The plan is recalled after unrelated messages and remains available even when older history is compacted out. ([v1.110](https://code.visualstudio.com/updates/v1_110); background docs: [chat-agent-mode#_session-memory](https://code.visualstudio.com/docs/copilot/chat/chat-agent-mode#_session-memory))
- **Context compaction.** Automatic at the context-window limit; **manual** via `/compact` (or the context-window control → *Compact Conversation*). Manual compaction is available for local, background, and Claude agent sessions. You can steer the summary: `/compact focus on the database schema decisions`. ([v1.110](https://code.visualstudio.com/updates/v1_110); background docs: [copilot-chat-context#_context-compaction](https://code.visualstudio.com/docs/copilot/chat/copilot-chat-context#_context-compaction))
- **Fork a chat session.** `/fork` clones the session with full history; hover-over-a-request → *Fork Conversation* forks from a checkpoint. Forked sessions are fully independent. ([v1.110](https://code.visualstudio.com/updates/v1_110); background docs: [chat-sessions#_fork-a-chat-session](https://code.visualstudio.com/docs/copilot/chat/chat-sessions#_fork-a-chat-session))
- **Explore subagent.** Plan agent now always delegates codebase research to the read-only **Explore** subagent on fast models (Claude Haiku 4.5, Gemini 3 Flash). Override with `chat.exploreAgent.defaultModel`. ([v1.110](https://code.visualstudio.com/updates/v1_110); background docs: [agents/subagents](https://code.visualstudio.com/docs/copilot/agents/subagents))

### 3.4 Agent Debug panel (Preview)

Replaces the former *Diagnostics* chat action with a richer, chronological event view: chat customization events, system prompts, tool calls. Shows exactly which prompt files, skills, hooks, and other customizations loaded for a session, plus a chart view of event hierarchy. ([v1.110 release notes — Agent Debug panel](https://code.visualstudio.com/updates/v1_110); background docs: [chat/chat-debug-view](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view))

Open via `Developer: Open Agent Debug Panel` (Command Palette) or the gear icon in the Chat view → *View Agent Logs*. v1.110 limitation: **local sessions only, logs not persisted across VS Code sessions.** v1.113 extends it to Copilot CLI & Claude ([v1.113](https://code.visualstudio.com/updates/v1_113)), v1.116 adds persistence ([v1.116](https://code.visualstudio.com/updates/v1_116)).

### 3.5 Chat experience polish (v1.110)

- **Redesigned model picker.** Sections: *Auto* (top) → *Featured and recently used* (up to four recents alongside curated-for-account) → collapsible *Other models* with a *Manage Models* entry at the bottom. Search box, per-model hovers with capabilities + context-window size. Models unavailable on your plan are shown but not selectable.
- **Contextual chat tips (Experimental)** — `chat.tips.enabled`. Tailored to your usage; only untried features are suggested.
- **Custom thinking phrases** — `chat.agent.thinking.phrases` with `mode: "replace" | "append"`. Example:

```jsonc
// Replace the default "thinking…" phrases
// Source: https://code.visualstudio.com/updates/v1_110 (Provenance: verbatim example)
"chat.agent.thinking.phrases": {
  "mode": "replace",
  "phrases": [
    "Bribing the hamster",
    "Reticulating splines",
    "Untangling the spaghetti"
  ]
}
```
> — Source: [v1.110 — Custom thinking phrases](https://code.visualstudio.com/updates/v1_110) | Provenance: verbatim

- **Collapsible terminal tool calls** — `chat.tools.terminal.simpleCollapsible` (default on).
- **OS notifications** — `chat.notifyWindowOnResponseReceived`, `chat.notifyWindowOnConfirmation` now accept `always` to fire even when the VS Code window is focused.
- **Inline chat hover mode** — opt-in via `inlineChat.renderMode` switches the between-lines UI to a hover UI that looks like the rename experience.
- **Inline chat affordance** — `inlineChat.affordance` can be `off`, `editor`, or `gutter` to show a selection-adjacent action.
- **Accessibility:** toggle thinking content in the accessible view (`Alt+T`), fully accessible question carousel (announcements + `Alt+N/P` nav + `Ctrl+Shift+A` focus toggle), new `Ctrl+Shift+T` to toggle focus between the agent TODO list and chat input, cursor-position preserved in accessible view on reopen during streaming, steering `aria-status` announcement, new built-in **accessibility skill** referenced when you ask the agent to "make it accessible", and `accessibility.chat.showCheckmarks` to restore checkmarks (removed by default).

### 3.6 Background agents, Claude agents, Inline chat convergence

- **Background agents (Copilot CLI surface inside VS Code):** `/compact` now works on them; prompt files, hooks, and skills are available as slash commands; sessions are renameable.
- **Claude agents:** Added steering & queuing, session renaming, context-window rendering with compaction, `/compact`, `/agents`, `/hooks`, a `getDiagnostics` tool for editor/workspace problems, and "significant performance improvements" (all on top of last month's v1.109 Claude agents preview, referenced here for context).
- **Inline chat ↔ chat session convergence:** When an agent session has already changed a file, inline chat always **queues** new messages into that session instead of making changes in isolation.

### 3.7 Code Editing — Long-distance Next Edit Suggestions (NES)

NES (ghost-text nearby edits) now predicts edits **anywhere in the file**, not just near the cursor. Enable via both:

- `github.copilot.nextEditSuggestions.enabled` (org-managed)
- `github.copilot.nextEditSuggestions.extendedRange`

The Copilot Status Bar item gains an **eagerness** option for NES — a tradeoff dial between "more suggestions / less relevant" and "fewer / more likely useful."

> "Rather than modifying the existing edit-generation model, we decided to use a multi-model approach. We trained a dedicated location model whose sole responsibility is to predict *where* the next edit should happen. Once a valid location is selected, the original NES model then generates the edit suggestion."
> — Source: [Building Long-Distance Next Edit Suggestions, Feb 26 2026, V. Duvvur / G. Mittal / B. Simmonds](https://code.visualstudio.com/blogs/2026/02/26/long-distance-nes)

> "The model was too eager to jump. Even when its predictions were directionally correct, frequent suggestions became distracting."
> — Source: [Building Long-Distance Next Edit Suggestions](https://code.visualstudio.com/blogs/2026/02/26/long-distance-nes)

UX choice: a compact widget near the cursor that renders a **preview excerpt** (not the full diff) with diff-style highlighting, then lets you jump to the suggested location.

### 3.8 Source Control — AI co-author Git trailer

Setting `git.addAICoAuthor`:

- `off` (default): no trailer
- `chatAndAgent`: add `Co-authored-by:` for chat/agent-generated code
- `all`: also include inline completions

> "VS Code only adds co-author trailers for commits you make from within VS Code. This setting does not modify commits made in external Git tools or the command line."
> — Source: [v1.110 — AI co-author attribution for commits](https://code.visualstudio.com/updates/v1_110)

Git blame hovers now show co-authors from trailers (including non-AI `Co-authored-by` entries).

### 3.9 v1.110 — other notable Copilot-adjacent items

- **`chat.agent.thinking.phrases`** (above).
- **New Chat Settings top-level entry** in the Settings editor; Copilot Chat extension entries remain under Extensions. Experimental settings are moved to the end of each section.
- **Security update note** in v1.110 (worth calling out in the talk): `1.110.1` addresses security issues in core and in the `GitHub.copilot-chat` extension. See the February 2026 Recovery 1 and Chat Recovery 2 milestones linked from the release page.

---

## 4. v1.111 — March 9, 2026 (first weekly Stable)

**In-window anchor:** Release date = March 9, 2026.

> "Welcome to the 1.111 release of Visual Studio Code, **the first of our weekly Stable releases**!"
> — Source: [Visual Studio Code 1.111](https://code.visualstudio.com/updates/v1_111)

This is a **structural cadence announcement** and should be the first minute of the Mar/Apr block of the talk. The engineering section elaborates:

> "With the move to weekly Stable releases, we continue to improve our engineering processes to ship high-quality features at a faster pace."
> — Source: [v1.111 — Engineering](https://code.visualstudio.com/updates/v1_111)

Engineering scaffolding that enabled the cadence shift: one-click test-plan-item creation from feature-request issues; a "generate verification steps" button on issues (because test plan items are randomly assigned); automatic PR-media-to-linked-issue comments; a `chat-showcase` label pipeline that auto-creates chat-tip issues. These are internal, but they matter for the cadence story.

### 4.1 Autopilot & Agent permissions

See §2.1 for the full model. `chat.autopilot.enabled` defaults **on in Insiders, off in Stable**.

### 4.2 Agent-scoped hooks (Preview)

Setting: `chat.useCustomAgentHooks`. Define under a `hooks:` section in the YAML frontmatter of a `.agent.md` file. Unlike global hooks, agent-scoped hooks run **only** when that specific agent is selected or is invoked via `runSubagent`.

```yaml
---
# Source: adapted from https://code.visualstudio.com/updates/v1_111
# Provenance: adapted — illustrative structure based on prose description
name: reviewer
description: A strict code-review persona
model: auto
tools: [readFile, usages, rename]
hooks:
  preToolUse:
    - run: ./scripts/log-tool-call.sh
  postResponse:
    - run: ./scripts/check-diff-size.sh
---

You are a meticulous code reviewer. Focus on correctness and tests.
```
> — Source: [v1.111 — Agent scoped hooks (Preview)](https://code.visualstudio.com/updates/v1_111) | Provenance: adapted

### 4.3 Debug events snapshot (`#debugEventsSnapshot`)

Attach a snapshot of agent debug events as chat context. Use it to ask the agent about loaded customizations, token consumption, or to troubleshoot. The **sparkle icon** in the top-right of the Agent Debug panel adds a snapshot attachment to the chat composer; selecting the attachment opens the Agent Debug panel filtered to that timestamp.

### 4.4 Chat tip improvements

> "Chat tips now guide you through a structured onboarding journey. Foundational tips, such as using the Plan agent and creating a custom agent are shown first. After you complete or dismiss the foundational tips, quality-of-life tips like experimental settings or generating Mermaid diagrams are shown in random order."
> — Source: [v1.111 — Chat tip improvements](https://code.visualstudio.com/updates/v1_111)

Tips hide when multiple chat editors are open, include keybindings, and auto-hide after use. New tips cover `/init` (project-config initialization) and `/fork` (manual conversation forking).

### 4.5 Other v1.111

- **AI CLI profile group in terminal dropdown (Experimental)** — `terminal.integrated.experimental.aiProfileGrouping`. AI CLI terminal profiles (e.g., GitHub Copilot CLI) are grouped at the top of the terminal-profile dropdown.
- **Extension authoring:** IntelliSense for localized strings in `package.json` — Go to Definition and Find All References into `package.nls.json`.

### 4.6 Explicitly nothing deprecated in v1.111

> "New deprecations in this release: None"
> — Source: [v1.111 — Deprecated features and settings](https://code.visualstudio.com/updates/v1_111)

(Same line repeats in v1.112, v1.113, v1.114, v1.115, v1.116. Edit Mode's v1.110 deprecation remains the only live deprecation callout across the window.)

---

## 5. v1.112 — March 18, 2026

**In-window anchor:** Release date = March 18, 2026.

### 5.1 Integrated-browser debugging (`editor-browser` debug type)

The v1.109 integrated browser becomes a **debuggable target**. A new `editor-browser` debug type supports both Launch and Attach configs; most options from `msedge` / `chrome` configs carry over, so migration is often one-line.

```jsonc
// launch.json — debug a web app inside VS Code's integrated browser
// Source: adapted from https://code.visualstudio.com/updates/v1_112 (Provenance: adapted)
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "editor-browser",
      "request": "launch",
      "name": "Launch app in integrated browser",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```
> — Source: [v1.112 — Debug web apps with the integrated browser](https://code.visualstudio.com/updates/v1_112) | Provenance: adapted

Also in v1.112 for the integrated browser: right-click context menus (copy/paste, open in new tab, inspect), independent zoom (`⌘=` / `⌘-` / `⌘Numpad0` when focused; per-site persistence; `workbench.browser.pageZoom` default), and `editor.find.closeOnResult` to auto-close the Find widget after a match.

### 5.2 Copilot CLI inside VS Code — message steering/queueing + permissions + link detection

All items below are documented in the [v1.112 release notes](https://code.visualstudio.com/updates/v1_112) under the Copilot CLI integration headings.

- **Steering & queueing** for Copilot CLI sessions (previously: local agents only). ([v1.112](https://code.visualstudio.com/updates/v1_112))
- **Pending-changes preview** in the Chat view before delegating to Copilot CLI (copy / move / ignore into the worktree). ([v1.112](https://code.visualstudio.com/updates/v1_112))
- **Clickable file links** for `~/.copilot/session-state/` paths in terminal output — toggle with `github.copilot.chat.cli.terminalLinks.enabled`. ([v1.112](https://code.visualstudio.com/updates/v1_112))
- **Permissions levels** now also apply to Copilot CLI sessions (see §2.1). Autopilot is again enabled by default in Insiders. ([v1.112](https://code.visualstudio.com/updates/v1_112); background docs: [agents/copilot-cli](https://code.visualstudio.com/docs/copilot/agents/copilot-cli))

### 5.3 Troubleshoot agent behavior with `/troubleshoot` (Preview)

New built-in **skill** (`/troubleshoot`) that reads agent JSONL debug logs and reasons over them in-conversation. Enable both:

- `github.copilot.chat.agentDebugLog.enabled` — turn on agent debug logging
- `github.copilot.chat.agentDebugLog.fileLogging.enabled` — write logs to JSONL on disk

> "The skill reads the JSONL debug log files that are exported from the chat session and can help you understand why tools or subagents were used or skipped, why instructions or skills did not load, what contributed to slow response times, and whether network connectivity problems occurred."
> — Source: [v1.112 — Troubleshoot agent behavior with /troubleshoot (Preview)](https://code.visualstudio.com/updates/v1_112)

**Export & import** agent debug logs land the same release; >50 MB import warns.

### 5.4 Agent extensibility — MCP sandboxing, elicitation UI, plugin enable/disable, auto-update

- **Sandbox locally running stdio MCP servers** on macOS/Linux via `"sandboxEnabled": true` in `mcp.json`.

```jsonc
// mcp.json — run a local MCP server in a sandbox (macOS/Linux)
// Source: adapted from https://code.visualstudio.com/updates/v1_112 (Provenance: adapted)
{
  "servers": {
    "my-local-tool": {
      "type": "stdio",
      "command": "node",
      "args": ["./mcp/server.js"],
      "sandboxEnabled": true
    }
  }
}
```
> — Source: [v1.112 — Sandbox locally running MCP servers](https://code.visualstudio.com/updates/v1_112) | Provenance: adapted

> "When a sandboxed server needs access to an additional folder or domain, VS Code prompts you to grant that permission and updates the sandbox configuration for that mcp.json file. All servers defined in the same mcp.json file share that sandbox configuration."
> — Source: [v1.112 — Sandbox locally running MCP servers](https://code.visualstudio.com/updates/v1_112)

Not on Windows (local). WSL/SSH remotes continue to work.

- **MCP elicitation UI** reuses the Ask Questions carousel for consistency.
- **Enable/disable plugins and MCP servers** without uninstalling, globally or per-workspace, via the MCP/plugin page, the Extensions view, or `Chat: Open Customizations`.
- **Auto-update for plugins** via `extensions.autoUpdate`. Plugins from npm / PyPI **require approval** to update (executable code).

### 5.5 Image & binary file support for agents; automatic symbol references

- Agents can **read image files** and **binary files natively** (binary presented as hexdump). Agent-generated images (e.g., browser screenshots) are selectable in chat responses and open in a dedicated **image carousel** (`chat.imageCarousel.enabled`, Experimental). Explorer context-menu entry gated by `imageCarousel.explorerContextMenu.enabled`.
- **Automatic symbol references**: copying a class/function/method name and pasting into chat auto-converts to `#sym:Name`. Bypass with *Paste as Text* (`Ctrl+Shift+V` / `Cmd+Shift+V`).

### 5.6 Monorepo customization discovery

Setting `chat.useCustomizationsInParentRepositories`:

> "In monorepo setups, you often open a package or subfolder in VS Code instead of the repository root. Previously, chat customizations were only discovered from the current workspace folder. With the new `chat.useCustomizationsInParentRepositories` setting, VS Code can also discover customization files from parent folders up to the repository root."
> — Source: [v1.112 — Customizations discovery in parent repositories](https://code.visualstudio.com/updates/v1_112)

Applies to *all* customization types: `copilot-instructions.md`, `AGENTS.md`, `CLAUDE.md`, instruction files, prompt files, custom agents, skills, and hooks. Triggers **only** when: (a) the open folder is not itself a Git repo, (b) a parent folder contains `.git`, (c) the parent repo is trusted via workspace trust.

---

## 6. v1.113 — March 25, 2026

**In-window anchor:** Release date = March 25, 2026.

### 6.1 Chat Customizations editor (Preview)

Centralized UI over every customization type (instructions, prompts, agents, skills) with tabs and an embedded code editor (syntax highlighting + validation). AI-assisted content generation from your project. Adds MCP servers / plugins by browsing the marketplace directly from the editor. Open via the gear icon in the Chat view or `Chat: Open Chat Customizations` in the Command Palette. ([v1.113 release notes — Chat Customizations editor](https://code.visualstudio.com/updates/v1_113))

### 6.2 Configurable thinking effort in model picker

Reasoning-capable models (e.g., Claude Sonnet 4.6, GPT-5.4) now show a **Thinking Effort** submenu in the model picker. VS Code retains the selected effort per model across conversations.

> "The model picker label now also displays the selected effort level, for example 'GPT-5.3-Codex · Medium', to make it easier to see which effort level is currently active for each model."
> — Source: [v1.113 — Configurable thinking effort in model picker](https://code.visualstudio.com/updates/v1_113)

**Deprecated same release:** `github.copilot.chat.anthropic.thinking.effort` and `github.copilot.chat.responsesApiReasoningEffort` — reasoning effort is now configured via the picker.

### 6.3 MCP in Copilot CLI & Claude agents; forking in CLI & Claude

> "MCP servers you have registered in VS Code are bridged to Copilot CLI and Claude agents. This applies to both user-defined servers and servers defined in your workspace via `mcp.json` files."
> — Source: [v1.113 — MCP support in Copilot CLI & Claude agents](https://code.visualstudio.com/updates/v1_113)

- **Fork sessions in CLI (Experimental)** — enable via `github.copilot.chat.cli.forkSessions.enabled`.
- **Fork sessions in Claude agents** — enabled directly.
- **Agent Debug Logs panel** now available for Copilot CLI and Claude agent sessions (was local-only).
- **Claude session listing via the official SDK API** — replaces filesystem JSONL parsing. "If you experienced issues with the Claude agent not showing all your sessions or messages, this should now be resolved."

### 6.4 Nested subagents

`chat.subagents.allowInvocationsFromSubagents` — enables a subagent to invoke another subagent.

### 6.5 Plugin marketplaces & URL handlers

- **`Chat: Manage Plugin Marketplaces`** — lists all configured marketplaces; browse, open local dir, remove.
- **URL-handler installation flow** — trigger VS Code to install from a link:

```
vscode://chat-plugin/add-marketplace?ref=<source>
vscode://chat-plugin/install?source=<source>
```
> — Source: [v1.113 — Plugin marketplaces & URL handlers](https://code.visualstudio.com/updates/v1_113) | Provenance: verbatim

Where `<source>` is `owner/repo` (GitHub) or a base64-encoded Git URI. For Insiders, replace `vscode` with `vscode-insiders`.

### 6.6 Images preview for chat attachments & Explorer

`imageCarousel.chat.enabled` + `imageCarousel.explorerContextMenu.enabled` (both default on). Viewer is a modal overlay with: arrow/keyboard/thumbnail navigation, grouping by conversation turn, click-to-zoom, `Option+Click` / `Ctrl+Click` to zoom out, scroll/pinch continuous zoom, and scroll-to-pan at high zoom. Explorer-side entry point: *Open in Images Preview*.

### 6.7 Editor experience

- Integrated browser accepts **temporarily-trusted self-signed certs** (one-week window, revocable).
- **Quick Open Browser Tab** — quick pick for filter/focus/close; `⇧⌘A` when a browser has focus; title-bar shortcut toggled by `workbench.browser.showInTitleBar`. *Close All Browser Tabs* command.
- **New default themes** — *VS Code Light* / *VS Code Dark* (replacing *Modern* defaults). OS theme-syncing defaults to these for new users.

---

## 7. v1.114 — April 1, 2026

**In-window anchor:** Release date = April 1, 2026.

### 7.1 `#codebase` is now semantic-only; unified index

> "The `#codebase` tool is now always semantic and provides consistent results."
> — Source: [v1.114 — Workspace search simplification](https://code.visualstudio.com/updates/v1_114)

> "Now there's just a single state: is your codebase semantically indexed or not? No more local vs remote. Behind the scenes, some parts of the index might still be stored on your machine and some might come from remote sources, however you no longer have to manage these indexes yourself."
> — Source: [v1.114 — Workspace search simplification](https://code.visualstudio.com/updates/v1_114)

Consequence for users: workspaces previously "indexed" via a local non-semantic index **need to be reindexed**. Very large non-GitHub-hosted codebases may not currently be indexable ("we are slowly rolling out support for indexing these as well").

### 7.2 Troubleshoot *previous* chat sessions

`/troubleshoot` + `#session` opens a picker for previous sessions.

> "Tip: You can also attach a session by selecting + (Add Context) > Sessions."
> — Source: [v1.114 — Troubleshoot previous chat sessions (Preview)](https://code.visualstudio.com/updates/v1_114)

### 7.3 Chat UX — Videos in carousel, *Copy Final Response*

- Image carousel now **plays videos** (playback controls + thumbnail/arrow nav).
- **Copy Final Response** chat context-menu command — copies only the last Markdown section after all tool calls. (Existing *copy entire conversation* / *copy response* commands included thinking + tool calls.)

### 7.4 Enterprise — group policy to disable Claude agent

Policy key **`Claude3PIntegration`** (boolean) locks `github.copilot.chat.claudeAgent.enabled` at the org level.

### 7.5 Proposed API — fine-grained tool approval (`approveCombination`)

```typescript
// vscode.proposed.toolInvocationApproveCombination.d.ts
// Source: verbatim from https://code.visualstudio.com/updates/v1_114
export interface LanguageModelToolConfirmationMessages {
  /**
   * When set, a button will be shown allowing the user to approve this particular
   * combination of tool and arguments. The value is shown as the label for the
   * approval option.
   *
   * For example, a tool that reads files could set this to `"Allow reading 'foo.txt'"`,
   * so that the user can approve that specific file without approving all invocations
   * of the tool.
   */
  approveCombination?: string | MarkdownString;
}
```
> — Source: [v1.114 — Fine-grained tool approval](https://code.visualstudio.com/updates/v1_114) | Provenance: verbatim

Concrete example cited: the built-in "Run VS Code Command" tool scoping approval to a specific command (`editor.action.formatDocument`) rather than "all VS Code commands."

### 7.6 TypeScript 6.0

JS/TS support upgraded to TypeScript 6.0 in v1.114 (v1.117 picks up the 6.0.3 recovery release). Not directly a Copilot feature, but relevant because **v1.116 adds a *JS/TS Chat Features* extension** that contributes TypeScript-project-setup skills — which depends on the modernized TS stack.

---

## 8. v1.115 — April 8, 2026 (VS Code Agents companion app)

**In-window anchor:** Release date = April 8, 2026.

### 8.1 Visual Studio Code Agents (Preview, Insiders only)

A **standalone companion app** that ships alongside VS Code Insiders and is purpose-built for agent-native development. This is arguably the biggest surface expansion of the window.

> "Visual Studio Code Agents is a new preview companion app that ships alongside VS Code Insiders, built for agent-native development."
> — Source: [v1.115 — Visual Studio Code Agents (Preview)](https://code.visualstudio.com/updates/v1_115)

Capabilities:

- **Parallelize tasks across projects** — "Kick off agent sessions across multiple repos in parallel (each isolated in its own worktree), quickly switch context (with UI that adapts to your selection), and iterate on human and agentic reviews."
- **Monitor and review** — session-progress tracking, inline diffs, leave feedback for agents, open pull requests from the app.
- **Customizations carry over** — custom instructions, prompt files, custom agents, MCP servers, hooks, plugins, and themes all work the same as in VS Code.
- **No extra install** — launch from Start menu / Applications folder, or run `Chat: Open Agents Application` from VS Code's Command Palette.

> "The Agents app is a rapidly evolving preview. It's currently only available in VS Code Insiders."
> — Source: [v1.115](https://code.visualstudio.com/updates/v1_115)

Continued evolution in v1.116 and v1.117 — see §9.4 and §10.3.

### 8.2 Browser agent tools (improvements)

- **Better tool labels** — descriptive labels + a link to jump directly to the target browser tab.
- **Long-running script support** — `Run Playwright Code` returns a **deferred result** after >5s (default) for the agent to poll.
- **Fewer duplicate tabs** — agents are now "more heavily discouraged" from opening duplicate tabs; an existing tab to the same host is reused unless the agent explicitly passes a "new tab" flag.
- **Pinch-to-zoom** on macOS (trackpad, up to 3x, visual-only; does not reflow).

### 8.3 Terminal tools — `send_to_terminal` for background terminals

> "With the new `send_to_terminal` tool, the agent can continue interacting with background terminals. For example, if an SSH session times out while waiting for a password prompt, the agent can still send the required input to complete the connection."
> — Source: [v1.115 — Send input to background terminals](https://code.visualstudio.com/updates/v1_115)

- **Background terminal notifications (Experimental, v1.115):** `chat.tools.terminal.backgroundNotifications`. Agent is notified when a background command completes, times out, or requires input — no polling. **Enabled by default** starting v1.116.

---

## 9. v1.116 — April 15, 2026 (Copilot becomes built-in)

**In-window anchor:** Release date = April 15, 2026.

### 9.1 GitHub Copilot is now built-in

> "GitHub Copilot Chat is now a built-in extension in VS Code. New users no longer need to install any extension to start using Copilot features such as chat, inline suggestions, and agents. Copilot is available out of the box as part of the standard VS Code installation."
> — Source: [v1.116 — GitHub Copilot is now built-in](https://code.visualstudio.com/updates/v1_116)

> "This change is part of our ongoing effort to make VS Code the open source AI code editor."
> — Source: [v1.116](https://code.visualstudio.com/updates/v1_116)

Opt-out path: `chat.disableAIFeatures`. Existing Copilot extension installations are unaffected.

### 9.2 Tool confirmation carousel (Experimental)

`chat.tools.confirmationCarousel.enabled` — compact navigable review of multiple pending tool calls. On by default in Insiders; gradual rollout in Stable. ([v1.116 release notes — Tool confirmation carousel](https://code.visualstudio.com/updates/v1_116))

### 9.3 Terminal agent tools

All items below are documented in the [v1.116 release notes](https://code.visualstudio.com/updates/v1_116) under the terminal-agent-tools headings.

- **`send_to_terminal` / `get_terminal_output` now work on foreground terminals** too (any terminal visible in the panel, including REPLs and interactive scripts). ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Detect terminal input** — the LLM-based "is the terminal waiting for input?" classifier is **removed**. "Every terminal output chunk triggered an extra LLM call to classify whether the terminal was waiting for input, which added latency and used extra tokens." The agent now uses `send_to_terminal` directly and defers to the user via the question carousel. ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Progress messages** include what the agent is answering — e.g., `Sending "my-project" to terminal (replying to: What is your project name?)`. ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Focus Terminal** button in the question carousel — jumps to the terminal; typing in the terminal auto-dismisses the carousel and informs the agent you're handling input directly. ([v1.116](https://code.visualstudio.com/updates/v1_116))

### 9.4 Chat UX & Customizations

All items below are documented in the [v1.116 release notes](https://code.visualstudio.com/updates/v1_116).

- **Customizations welcome page** on the Chat Customizations dialog with a `Customize Your Agent` natural-language input that drafts agents/skills/instructions. ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Diffs render directly in the chat conversation** at the top level (no separate diff view context switch). ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Rendering performance**: reduced layout thrashing, fewer extension-host hangs during rapid tool-invocation updates, and non-blocking send (the message appears immediately even while prompts are still loading). ([v1.116](https://code.visualstudio.com/updates/v1_116))
- **Subagent progress** — expanded view is more visually distinct. ([v1.116](https://code.visualstudio.com/updates/v1_116))

### 9.5 Languages — JS/TS Chat Features extension (Preview)

`jsts-chat-features.skills.enabled`. Built-in extension that contributes Copilot skills for setting up modern TypeScript projects. First release; expansion planned. ([v1.116 release notes — JS/TS Chat Features](https://code.visualstudio.com/updates/v1_116))

### 9.6 Enterprise — agent network filter group policy

> "Administrators can now use group policies to control which network domains agent tools can access. When the `chat.agent.networkFilter` setting is enabled via policy, network access from agent tools such as the fetch tool and the integrated browser is restricted according to the allowed and denied domain lists."
> — Source: [v1.116 — Group policy to filter agent network access](https://code.visualstudio.com/updates/v1_116)

- `chat.agent.allowedNetworkDomains` — supports wildcards (`*.example.com`).
- `chat.agent.deniedNetworkDomains` — takes precedence over allowed.
- If both lists are empty **and** the filter is enabled → **all domains blocked**.
- When `chat.agent.sandbox.enabled` is also on, the network rules **also apply to the terminal sandbox**.

Policy keys: `ChatAgentNetworkFilter`, `ChatAgentAllowedNetworkDomains`, `ChatAgentDeniedNetworkDomains`.

### 9.7 Agents app (Insiders) updates

Accessibility: `Alt+F1` (or `Option+F1`) while the chat input is focused opens the accessibility-help dialog; new Focus Changes View / Focus Chat Customizations / Focus Files Explorer keybindings (scoped to Agents window, no override of VS Code defaults); `accessibility.verbosity.sessionsChat` controls ARIA hint announcement; ARIA labels/landmarks on the auxiliary bar, workspace picker, and session list. App renamed to **Visual Studio Code Agents - Insiders**. New *Try out the new Agents app* entry on the VS Code welcome page. Thinking-effort selection, plan-mode handling auto-kicks-in for planning CLI sessions, Files tab default-on in Changes.

### 9.8 Other v1.116

- **Integrated Browser entry points:** `View > Browser` menu item and keyboard shortcut `⌥⌘/` / `Ctrl+Alt+/`.

---

## 10. v1.117 — April 22, 2026 (BYOK for Business & Enterprise)

**In-window anchor:** Release date = April 22, 2026.

### 10.1 Bring your own key for Copilot Business and Enterprise

> "Teams often need specific models for compliance, performance, or cost reasons, but switching between tools to use them slows developers down. Bring your own language model key (BYOK) lets Copilot Business and Enterprise users connect their own API keys for providers like OpenRouter, Ollama, Google, OpenAI, and more, so they can use those models directly in VS Code chat."
> — Source: [v1.117 — Bring your own key for Copilot Business and Enterprise](https://code.visualstudio.com/updates/v1_117)

Enabled by default. Admins disable via the **Bring Your Own Language Model Key** policy in Copilot policy settings on GitHub.com; the authoritative public reference for Copilot policy configuration is the GitHub Copilot documentation at [docs.github.com/en/copilot](https://docs.github.com/en/copilot) (the in-product policy editor is at `github.com/settings/copilot/features`, which requires sign-in and an admin seat, so it is not suitable as a standalone public citation). After the policy is enabled, members add models from built-in providers or install language-model provider extensions. The release notes link the VS Code-side walkthrough: [*Bring your own language model key*](https://code.visualstudio.com/docs/copilot/customization/language-models#_bring-your-own-language-model-key) on [code.visualstudio.com/docs/copilot/customization/language-models](https://code.visualstudio.com/docs/copilot/customization/language-models).

(Context note: BYOK existed pre-window for Individual plans; v1.117 is the **Business & Enterprise** expansion.)

### 10.2 Incremental rendering of chat responses (Experimental)

Three settings with these exact option sets:

| Setting | Options | Default |
|---|---|---|
| `chat.experimental.incrementalRendering.enabled` | boolean | `true` |
| `chat.experimental.incrementalRendering.animationStyle` | `none`, `fade`, `rise`, `blur`, `scale`, `slide`, `reveal` | `fade` |
| `chat.experimental.incrementalRendering.buffering` | `off`, `word`, `paragraph` | `off` |

> "Instead of the default timer-based rendering, this experimental approach renders each block as it becomes ready, reducing the perceived wait time for longer responses."
> — Source: [v1.117 — Incremental rendering of chat responses (Experimental)](https://code.visualstudio.com/updates/v1_117)

Lower buffering levels render faster but may show incomplete sentences or partially-formed Markdown.

### 10.3 Agents app (Insiders) — create sub-sessions

- **Create sub-sessions** — select `+` in the session title to spawn a sub-session from the current session. "Handy for starting additional work in context, such as parallel research or a code review, without losing your place in the parent session."
- **Inline change rendering** improvements.
- Update-flow improvements across OSes.

### 10.4 Terminal — launch Copilot CLI from any terminal profile; CLI title detection

> "The Copilot CLI terminal profile can now be launched from the terminal panel, even when your default terminal profile is set to a non-default shell, such as `fish` on macOS or Linux, or Git Bash on Windows."
> — Source: [v1.117 — Launch Copilot CLI with a custom terminal profile](https://code.visualstudio.com/updates/v1_117)

> "Agent CLIs like Copilot CLI, Claude Code, and Gemini CLI typically run as `node` processes, which meant the terminal title showed a generic `node` label. This made it hard to tell which agent was running in each terminal. The terminal now detects these agent CLIs as a distinct shell type and uses the OSC title sequence emitted by the CLI as the terminal title, so each terminal clearly identifies the agent it is hosting."
> — Source: [v1.117 — Terminal title for agent CLIs](https://code.visualstudio.com/updates/v1_117)

Toggle: `terminal.integrated.tabs.allowAgentCliTitle`. Covers Copilot CLI, Claude Code, Gemini CLI on macOS/Linux/Windows. **Codex not detected on macOS** because it does not yet emit an OSC title sequence.

### 10.5 Other v1.117

- **Agent sessions view** — sort by created / last-updated.
- **System notifications** in the chat response for long-running background terminal commands.
- TypeScript 6.0.3 recovery release.

---

## 11. Configuration Reference

All settings below were introduced, changed, or promoted in the Feb 1 – Apr 22, 2026 window. Copy/paste-able `settings.json` block:

```jsonc
// Composite Copilot settings introduced in Feb–Apr 2026.
// Source: consolidated from v1.110–v1.117 release notes on code.visualstudio.com/updates
// Provenance: synthesized — each key is verbatim; values are example defaults/choices
{
  // --- v1.111: permissions / Autopilot ---
  "chat.autopilot.enabled": false,           // on-by-default in Insiders
  "chat.useCustomAgentHooks": true,          // agent-scoped hooks (Preview)

  // --- v1.110: plugins, tips, browser tools, thinking phrases ---
  "chat.plugins.enabled": true,
  "chat.plugins.marketplaces": [
    { "ref": "myorg/internal-copilot-plugins" }
  ],
  "chat.plugins.paths": [
    { "path": "${workspaceFolder}/tools/plugin", "enabled": true }
  ],
  "chat.tips.enabled": true,
  "chat.tools.terminal.simpleCollapsible": true,
  "chat.notifyWindowOnResponseReceived": "always",
  "chat.notifyWindowOnConfirmation": "always",
  "accessibility.signals.chatUserActionRequired": { "sound": "on" },
  "accessibility.chat.showCheckmarks": false,
  "inlineChat.renderMode": "hover",          // "lines" | "hover"
  "inlineChat.affordance": "gutter",         // "off" | "editor" | "gutter"
  "workbench.browser.enableChatTools": true,
  "chat.exploreAgent.defaultModel": "",      // empty = fast-model default
  "chat.agent.thinking.phrases": {
    "mode": "append",
    "phrases": ["Reticulating splines"]
  },

  // --- v1.112: MCP sandbox, monorepo, image carousel, CLI link detection ---
  "chat.useCustomizationsInParentRepositories": true,
  "chat.imageCarousel.enabled": true,
  "imageCarousel.explorerContextMenu.enabled": true,
  "github.copilot.chat.cli.terminalLinks.enabled": true,
  "github.copilot.chat.agentDebugLog.enabled": true,
  "github.copilot.chat.agentDebugLog.fileLogging.enabled": true,

  // --- v1.113: subagents, browser tabs ---
  "chat.subagents.allowInvocationsFromSubagents": true,
  "workbench.browser.showInTitleBar": true,
  "imageCarousel.chat.enabled": true,
  // NOTE: these two settings were DEPRECATED in v1.113 — use the model picker instead
  // "github.copilot.chat.anthropic.thinking.effort": "medium",
  // "github.copilot.chat.responsesApiReasoningEffort": "medium",

  // --- v1.115 / v1.116: terminal tools ---
  "chat.tools.terminal.backgroundNotifications": true,  // default-on in v1.116

  // --- v1.116: tool confirmation, JS/TS skills, network filter (ORG-MANAGED) ---
  "chat.tools.confirmationCarousel.enabled": true,
  "jsts-chat-features.skills.enabled": true,
  "chat.disableAIFeatures": false,
  // chat.agent.networkFilter / allowedNetworkDomains / deniedNetworkDomains: ORG-ONLY

  // --- v1.117: incremental rendering + terminal title ---
  "chat.experimental.incrementalRendering.enabled": true,
  "chat.experimental.incrementalRendering.animationStyle": "fade",
  "chat.experimental.incrementalRendering.buffering": "off",
  "terminal.integrated.tabs.allowAgentCliTitle": true,

  // --- v1.110: NES long-distance + eagerness via UI ---
  "github.copilot.nextEditSuggestions.enabled": true,
  "github.copilot.nextEditSuggestions.extendedRange": true,

  // --- v1.110: AI co-author in Git commits ---
  "git.addAICoAuthor": "chatAndAgent",        // "off" | "chatAndAgent" | "all"

  // --- v1.110: Edit Mode deprecated — leave hidden unless you need it ---
  "chat.editMode.hidden": true,

  // --- v1.111: AI CLI profile grouping in terminal dropdown (Experimental) ---
  "terminal.integrated.experimental.aiProfileGrouping": true
}
```
> — Source: [code.visualstudio.com/updates/v1_110 through v1_117](https://code.visualstudio.com/updates/) | Provenance: synthesized

### Custom agent file — agent-scoped hooks (v1.111 structural example)

```yaml
---
# .github/agents/reviewer.agent.md
# Source: adapted from v1.111 release notes + existing custom-agent docs
# Provenance: adapted — YAML structure illustrative; exact keys may evolve
name: reviewer
description: Strict code-review persona
model: claude-sonnet-4.6
tools:
  - readFile
  - usages
  - rename
hooks:                              # NEW in v1.111 — agent-scoped
  preToolUse:
    - { run: ./scripts/log-tool-call.sh }
  postResponse:
    - { run: ./scripts/check-diff-size.sh }
---

You are a meticulous code reviewer. Focus on correctness and tests.
Prefer `#rename` and `#usages` over grep when refactoring (v1.110 guidance).
```
> — Source: [v1.111 — Agent scoped hooks (Preview)](https://code.visualstudio.com/updates/v1_111) + [v1.110 — Tools for usages and rename](https://code.visualstudio.com/updates/v1_110) | Provenance: adapted

### `mcp.json` — sandboxed local server (v1.112)

```jsonc
// Source: adapted from v1.112 release notes (Provenance: adapted)
{
  "servers": {
    "my-local-tool": {
      "type": "stdio",
      "command": "node",
      "args": ["./mcp/server.js"],
      "sandboxEnabled": true
    }
  }
}
```
> — Source: [v1.112 — Sandbox locally running MCP servers](https://code.visualstudio.com/updates/v1_112) | Provenance: adapted

### Keyboard flows introduced or changed in the window

| Shortcut (macOS / Win-Linux) | Action | Introduced |
|---|---|---|
| `⌥N` / `Alt+N` | Next question in chat question carousel | v1.110 |
| `⌥P` / `Alt+P` | Previous question | v1.110 |
| `⇧⌘A` / `Ctrl+Shift+A` | Toggle focus between question carousel and chat input | v1.110 |
| `⌥T` / `Alt+T` | Toggle inclusion of thinking content in accessible view | v1.110 |
| `⇧⌘T` / `Ctrl+Shift+T` | Toggle focus between agent TODO list and chat input | v1.110 |
| `Alt+F1` | Open contextual accessibility help in find/filter dialogs (v1.110) and in Agents-app chat input (v1.116) | v1.110 / v1.116 |
| `⇧⌘A` / `Ctrl+Shift+A` (browser focused) | Quick Open Browser Tab | v1.113 |
| `⌥⌘/` / `Ctrl+Alt+/` | Open integrated browser (new entry point) | v1.116 |

### New or notable Commands

- `Chat: Plugins` — open agent plugins UI (v1.110)
- `Chat: Open Customizations` — opens customizations dialog with welcome page (v1.110 / v1.116 welcome page)
- `Chat: Open Chat Customizations` — Chat Customizations editor (v1.113)
- `Chat: Manage Plugin Marketplaces` (v1.113)
- `Chat: Open Agents Application` — launch Visual Studio Code Agents - Insiders (v1.115)
- `Developer: Open Agent Debug Panel` (v1.110)
- `Browser: Open Integrated Browser` (v1.109 pre-window; new entry points v1.116)
- Terminal profile: `GitHub Copilot CLI` — launchable even under non-default shells (v1.117)

---

## 12. Insiders vs Stable rollout cadence

**Cadence change (v1.111, Mar 9, 2026):** Stable VS Code moved from a monthly release to a **weekly release**. Every release from v1.111 onward in this report ships weekly on Wednesdays (the 9th, 18th, 25th, Apr 1, 8, 15, 22 — note Mar 18 & Mar 25 are 9 and 16 days after 1.111 rather than 7, reflecting the transition period).

**Features on the Insiders-first / Stable-gradual track during the window:**

| Feature | Insiders | Stable |
|---|---|---|
| Autopilot (`chat.autopilot.enabled`) | **Default on** | Default off; opt-in |
| Visual Studio Code Agents companion app | Ships alongside Insiders (v1.115) | **Not available in Stable** |
| Tool confirmation carousel (`chat.tools.confirmationCarousel.enabled`) | Default on (v1.116) | "Gradually rolling out to Stable as we collect feedback" |
| Background terminal notifications | Default on in v1.116 (both Stable & Insiders) | same |
| Incremental chat rendering | Default `true` (v1.117) | Default `true` (v1.117) |

---

## 13. Deprecations & GA / Preview transitions

**New deprecations in the window:**
- **v1.110:** Edit Mode officially deprecated. Hidden by default; restorable via `chat.editMode.hidden` (org-managed). Support retained through v1.125; removed thereafter.
- **v1.113:** `github.copilot.chat.anthropic.thinking.effort` and `github.copilot.chat.responsesApiReasoningEffort` deprecated — reasoning effort now lives in the model picker.

**Releases that explicitly listed "New deprecations in this release: None":** v1.111, v1.112, v1.114, v1.115, v1.116. v1.117 lists no new deprecations either (no text under the heading).

**Preview → broader-rollout transitions in the window:**
- `chat.tools.terminal.backgroundNotifications` — Experimental in v1.115 → **enabled by default** in v1.116.
- Incremental chat rendering — shipped in v1.117 with `enabled: true` default (still labeled Experimental).
- Tool confirmation carousel — Experimental in v1.116, gradually rolling out to Stable.
- **Copilot extension → built-in** in v1.116 (engineering change, not a preview-to-GA, but the closest equivalent headline).

**Explicit GA announcements in the window:** None of the Copilot features in the window are announced as "GA" in the VS Code release notes. BYOK for **Business/Enterprise** (v1.117) lacks a GA/Preview label in the release notes; it's described as default-on and gated by an admin policy, which is the closest signal to GA. Autopilot remains labeled **(Preview)** through v1.117. Agent Plugins, Agentic Browser Tools, Agent-scoped Hooks, Image Carousel, Chat Customizations Editor, Agent Debug panel, `/troubleshoot`, and incremental rendering all remain **Experimental** or **Preview** at v1.117.

---

## 14. Appendix A — "What else shipped"

Smaller or cross-cutting items not given their own section. Each entry → release → one-line summary.

Scope note: this appendix is intentionally limited to items with a **direct Copilot / chat / agent surface**. Non-Copilot items that shipped in the same releases (modal editors; configurable notification position; Kitty graphics protocol in the terminal; Python Environments rollout; GitHub Pull Requests extension updates; Pixi extension recommendation; `env.isAppPortable` API; pinch-to-zoom in the integrated browser) were verified in the release notes for the window but are **out of scope for this presentation** and are deliberately omitted.

- **v1.110** — `openBrowserPage`, `navigatePage`, `readPage`, `screenshotPage`, `clickElement`, `hoverElement`, `dragElement`, `typeInPage`, `handleDialog`, `runPlaywrightCode` (full agentic browser toolset).
- **v1.110** — `/summarize` command added to agent mode (see contributor PR #3352).
- **v1.110** — Settings editor cleanup: a new top-level **Chat** entry (extension entries remain under *Extensions*).
- **v1.110** — Terminal sandbox improvements relevant to MCP/agent tools: no-install on macOS; Linux no longer needs ripgrep; `allowTrustedDomains` for network isolation.
- **v1.110** — Unified JS/TS setting IDs under `js/ts.*` prefix (groundwork for TS 6.0 / 7.0 used by Chat JS/TS features later in v1.116).
- **v1.111** — Weekly cadence engineering scaffolding (see §4).
- **v1.112** — Preview-changes UI before delegating to Copilot CLI in chat.
- **v1.112** — Automatic plugin updates with npm/PyPI approval gate.
- **v1.113** — Plugin marketplaces `Chat: Manage Plugin Marketplaces` + `vscode://chat-plugin/...` URL handlers.
- **v1.116** — Sort agent sessions in the Agents-app sessions view (extended to VS Code in v1.117).
- **v1.117** — TypeScript 6.0.3 recovery release (context for JS/TS Chat Features).

---

## 15. Research Limitations & Open Questions

- **Single-source monoculture.** The vast majority of this report comes from official `code.visualstudio.com/updates/v1_110` – `v1_117` release-note pages and one VS Code engineering blog post. I was unable in this session to fetch matched entries from `github.blog/changelog/` for the window to cross-check dates. For items where GitHub.com may have posted a parallel changelog entry (BYOK for Business/Enterprise; Copilot built-in; Agent Plugins marketplaces), readers should cross-check the GitHub Changelog (`github.blog/changelog?q=copilot`) to see if GitHub listed a different GA/Preview label than VS Code did.
- **Unlabeled GA.** The VS Code release notes do not consistently mark "GA" vs "Public Preview." BYOK for Business/Enterprise and the "Copilot built-in" change have no explicit label — they're described as on by default, which is the closest I can approximate to GA without an authoritative GitHub Copilot docs confirmation. A reviewer may want to confirm against [docs.github.com/en/copilot](https://docs.github.com/en/copilot).
- **Agents-app internals.** The companion app is Insiders-only and, as of v1.117, has shipped three times. The release notes describe user-facing features but not architecture (Electron shell? shared process with VS Code Insiders? sandboxing model?). I flagged this as unknown rather than speculate.
- **Model identifiers.** The release notes cite specific model names (Claude Sonnet 4.6, GPT-5.4, GPT-5.3-Codex, Claude Haiku 4.5, Gemini 3 Flash) in passing. I did not independently verify availability / routing matrices; model-availability and routing policy for Copilot plans is managed on the GitHub Copilot side (docs.github.com/en/copilot), not VS Code release notes.
- **Screenshots** referenced by URL in the release notes (e.g., `/assets/updates/1_111/nls-string-refs.png`) were not fetched — they will be cited by URL in the presentation and loaded live.
- **Contributor PR references** from the Thank-you sections (e.g., `/summarize` command PR #3352, Ollama tool-call support PR #3566) are a secondary signal of what shipped. The release notes mention very few by name in the body, so the "what else shipped" appendix leans on the body prose rather than the contributor list.
- **Scope exclusions respected.** I did not research GitHub Spark, Copilot CLI's standalone features, the cloud / coding agent, or github.com-native PR Review / Issues. Where these touch the VS Code surface (e.g., Copilot CLI launch from the VS Code terminal; background-agent bridging in v1.110; MCP bridging in v1.113), I only covered the VS Code-side behavior.

---

## 16. Complete Reference List

### VS Code Release Notes (primary — all in-window)

- [VS Code Updates index](https://code.visualstudio.com/updates/) — Landing page that lists every monthly/weekly release; used to confirm release-date order across v1.110 – v1.117.
- [February 2026 (version 1.110)](https://code.visualstudio.com/updates/v1_110) — Release date March 4, 2026. Largest release in the window; defines most of the agent-platform baseline.
- [Visual Studio Code 1.111](https://code.visualstudio.com/updates/v1_111) — Release date March 9, 2026. First weekly Stable; Agent permissions + Autopilot; agent-scoped hooks; debug events snapshot.
- [Visual Studio Code 1.112](https://code.visualstudio.com/updates/v1_112) — Release date March 18, 2026. Integrated-browser debugging; Copilot CLI permissions; MCP sandboxing; `/troubleshoot`; monorepo customizations.
- [Visual Studio Code 1.113](https://code.visualstudio.com/updates/v1_113) — Release date March 25, 2026. Chat Customizations editor; thinking-effort in model picker; nested subagents; MCP in CLI & Claude; plugin marketplaces management; new default themes.
- [Visual Studio Code 1.114](https://code.visualstudio.com/updates/v1_114) — Release date April 1, 2026. `#codebase` semantic-only + unified index; `/troubleshoot` on previous sessions; video carousel; *Copy Final Response*; TypeScript 6.0; Claude agent group policy; `approveCombination` proposed API.
- [Visual Studio Code 1.115](https://code.visualstudio.com/updates/v1_115) — Release date April 8, 2026. Visual Studio Code Agents companion app (Preview, Insiders); `send_to_terminal`; browser-tool improvements.
- [Visual Studio Code 1.116](https://code.visualstudio.com/updates/v1_116) — Release date April 15, 2026. GitHub Copilot built-in; tool confirmation carousel; agent network filter group policy; JS/TS Chat Features; foreground-terminal agent tools; customizations welcome page.
- [Visual Studio Code 1.117](https://code.visualstudio.com/updates/v1_117) — Release date April 22, 2026. BYOK for Business & Enterprise; incremental chat rendering; Copilot CLI launchable from any terminal profile; agent-CLI terminal title detection.

### VS Code Blog (primary — in-window)

- [Building Long-Distance Next Edit Suggestions](https://code.visualstudio.com/blogs/2026/02/26/long-distance-nes) — Feb 26, 2026, by Vikram Duvvur, Gaurav Mittal, Benjamin Simmonds. Architecture, training, evaluation, and UX behind the v1.110 long-distance NES feature. In-window.

### VS Code Docs (vendor docs referenced inline in release notes)

- [docs/copilot/agents/agent-tools#permission-levels](https://code.visualstudio.com/docs/copilot/agents/agent-tools#permission-levels) — Autopilot & permission levels.
- [docs/copilot/customization/hooks](https://code.visualstudio.com/docs/copilot/customization/hooks) — Hooks, including agent-scoped hooks section.
- [docs/copilot/chat/chat-debug-view](https://code.visualstudio.com/docs/copilot/chat/chat-debug-view) — Agent Debug panel / Agent Debug Log panel.
- [docs/copilot/customization/agent-plugins](https://code.visualstudio.com/docs/copilot/customization/agent-plugins) — Agent plugins.
- [docs/copilot/customization/mcp-servers](https://code.visualstudio.com/docs/copilot/customization/mcp-servers) — MCP servers in VS Code.
- [docs/copilot/customization/custom-agents](https://code.visualstudio.com/docs/copilot/customization/custom-agents) — Custom agents.
- [docs/copilot/chat/chat-sessions#_fork-a-chat-session](https://code.visualstudio.com/docs/copilot/chat/chat-sessions#_fork-a-chat-session) — Forking chat sessions.
- [docs/copilot/chat/chat-agent-mode#_session-memory](https://code.visualstudio.com/docs/copilot/chat/chat-agent-mode#_session-memory) — Session memory for plans.
- [docs/copilot/chat/copilot-chat-context#_context-compaction](https://code.visualstudio.com/docs/copilot/chat/copilot-chat-context#_context-compaction) — Context compaction.
- [docs/copilot/concepts/language-models#_thinking-and-reasoning](https://code.visualstudio.com/docs/copilot/concepts/language-models#_thinking-and-reasoning) — Thinking effort.
- [docs/copilot/customization/language-models](https://code.visualstudio.com/docs/copilot/customization/language-models) — Language models customization landing page.
- [docs/copilot/customization/language-models#_bring-your-own-language-model-key](https://code.visualstudio.com/docs/copilot/customization/language-models#_bring-your-own-language-model-key) — BYOK (deep-link section referenced from the v1.117 release notes).
- [docs/copilot/agents/subagents](https://code.visualstudio.com/docs/copilot/agents/subagents) — Subagents.
- [docs/copilot/reference/workspace-context](https://code.visualstudio.com/docs/copilot/reference/workspace-context) — `#codebase` and workspace context.
- [docs/copilot/agents/copilot-cli](https://code.visualstudio.com/docs/copilot/agents/copilot-cli) — Background / Copilot CLI agents (VS Code surface).
- [docs/debugtest/integrated-browser](https://code.visualstudio.com/docs/debugtest/integrated-browser) — Integrated browser.
- [docs/enterprise/policies](https://code.visualstudio.com/docs/enterprise/policies), [docs/setup/enterprise#_device-management](https://code.visualstudio.com/docs/setup/enterprise#_device-management) — Device management / group policies.

### GitHub Repositories (referenced by release notes via Thank-you sections)

- [microsoft/vscode](https://github.com/microsoft/vscode) — Editor core. Feb 2026 Recovery 1 milestone and February 2026 Chat Recovery 2 milestone linked from v1.110.
- [microsoft/vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) — Copilot Chat extension; referenced in every release's contributor credits.

### GitHub-side references (for cross-checking GitHub-owned policy/admin behavior)

- [docs.github.com/en/copilot](https://docs.github.com/en/copilot) — Authoritative public GitHub Copilot documentation; referenced from §10.1 (BYOK policy) and §15 (GA/Preview labeling cross-check).
- [github.com/settings/copilot/features](https://github.com/settings/copilot/features) — In-product Copilot policy editor on GitHub.com. ⚠️ Sign-in-gated and requires an admin seat; cited in §10.1 only to identify the admin surface, not as public evidence.

---

*End of report.*
