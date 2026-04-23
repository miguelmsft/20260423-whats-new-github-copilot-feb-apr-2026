# Research Report: GitHub Copilot — Models, Platform, Pricing & Enterprise Controls (Feb 1 – Apr 22, 2026)

**Date:** 2026-04-22
**Researcher:** Copilot Web Researcher Agent
**Topic slug:** copilot-models-and-platform-feb-to-apr-2026
**Sources consulted:** ~45 GitHub Changelog posts in the window + 2 GitHub Docs reference pages (`copilot-requests`, `plans`). GitHub Spark intentionally excluded per scope.

> **Scope note.** This report strictly covers announcements dated **Feb 1, 2026 through Apr 22, 2026 (inclusive)** on the official GitHub Changelog (`github.blog/changelog/...`). Pre-window items (e.g., Claude Opus 4.5, GPT-5.1-Codex family, Gemini 3 Pro, original premium-request system launch) appear only as brief context. Post-window items (e.g., the announced May 1 Sonnet 4 deprecation, May 17 LTS base-model cutover) are noted only because they were announced *within* the window.

---

## Executive Summary

The Feb 1 – Apr 22, 2026 window is the most consequential 12 weeks for GitHub Copilot's model platform since premium requests launched in mid-2025. GitHub shipped a near-complete refresh of its frontier model lineup — **Claude Opus 4.6** ([Feb 5](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot)) **→ 4.7** ([Apr 16](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)), **Claude Sonnet 4.6** ([Feb 17](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot)), **GPT-5.3-Codex** ([Feb 9](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot)), **GPT-5.4** ([Mar 5](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot)) **/ 5.4 mini** ([Mar 17](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)), **Gemini 3.1 Pro** ([Feb 19](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot)), and **Grok Code Fast 1** into Copilot Free's Auto pool ([Mar 4](https://github.blog/changelog/2026-03-04-grok-code-fast-1-is-now-available-in-copilot-free-auto-model-selection)) — while deprecating the prior Claude 4.1 / GPT-5 / GPT-5.1-Codex / Gemini 3 Pro generations ([Feb 19](https://github.blog/changelog/2026-02-19-selected-anthropic-and-openai-models-are-now-deprecated), [Mar 26](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated), [Apr 3](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated)). In parallel, Copilot CLI went **GA ([Feb 25](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available))**, gained **BYOK + local-model / offline support ([Apr 7](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models))** and **Auto model selection ([Apr 17](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection))**; VS Code BYOK went GA for Business/Enterprise ([Apr 22](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available)). The Enterprise AI Controls / Agent Control Plane went **GA ([Feb 26](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available))**, content-exclusion got a [REST API](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview), and **US/EU data residency + FedRAMP Moderate** shipped on **[Apr 13](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available)** (with a +10% multiplier surcharge).

Pricing and policy moved sharply late in the window. GitHub announced **LTS model commitments** for Business/Enterprise: GPT-5.3-Codex is the first LTS model, with a 12-month availability window through Feb 4, 2027, and it becomes the new **base model** on May 17, 2026 replacing GPT-4.1 ([Mar 18](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot)). Then on **Apr 10 → Apr 20**, citing infrastructure strain and trial abuse, GitHub **paused all new Pro trials** ([Apr 10](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials)), **paused new sign-ups for Pro / Pro+ / Student**, **tightened individual rate limits**, **removed Opus models from the Pro tier**, and **retired Opus 4.6 Fast** ([Apr 10](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro), [Apr 20](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals)). Auto model selection now carries a **10% premium-request discount** on paid plans ([Mar 12 GA post](https://github.blog/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides)). The overall direction: heavier routing/Auto, deeper enterprise governance, model concentration on fewer "best-in-class" options, and a pull-back on the consumer growth funnel.

> **Source-conflict note on the GPT-5.3-Codex launch date.** The Feb 9 GA changelog is dated February 9, 2026, but the Mar 18 LTS post states the model "launched on February 5, 2026." This report uses **Feb 9, 2026** as the public-GA anchor (the dated changelog announcing general availability); Feb 5 likely reflects an internal "launch" date referenced retroactively. See §11 Research Limitations.

---

## Table of Contents

1. [Overview & Scope](#1-overview--scope)
2. [Key Concepts & Vocabulary](#2-key-concepts--vocabulary)
3. [Timeline of Announcements (Feb 1 – Apr 22, 2026)](#3-timeline-of-announcements-feb-1--apr-22-2026)
4. [Models Added, Promoted, or Changed — In Detail](#4-models-added-promoted-or-changed--in-detail)
5. [Per-Surface × Per-Model Availability Matrix](#5-per-surface--per-model-availability-matrix)
6. [Premium-Request Multipliers, Auto Routing, and Rate Limits](#6-premium-request-multipliers-auto-routing-and-rate-limits)
7. [Pricing & Plan Changes](#7-pricing--plan-changes)
8. [Enterprise Controls, Data Residency, Privacy](#8-enterprise-controls-data-residency-privacy)
9. [Deprecations in the Window](#9-deprecations-in-the-window)
10. [GA / Public Preview Transitions Summary](#10-ga--public-preview-transitions-summary)
11. [Research Limitations](#11-research-limitations)
12. [Appendix A — "What Else Shipped" (adjacent items)](#12-appendix-a--what-else-shipped-adjacent-items)
13. [Complete Reference List](#13-complete-reference-list)

---

## 1. Overview & Scope

### What this report covers
- New models added to Copilot (Anthropic, OpenAI, Google, xAI) and their per-surface availability.
- Auto / automatic model selection behaviors and routing.
- Premium-request multipliers and policy changes.
- Plan-level (Free, Pro, Pro+, Business, Enterprise, Student) pricing and availability changes.
- Enterprise admin controls (model policies, data residency, content exclusion, audit).
- Rate-limit and quota changes.
- Model deprecations.
- GA / preview transitions for models and platform features.

### Explicitly excluded
- **GitHub Spark** (per user scope).
- Per-surface feature details (IDE-specific UX) unless they directly gate model/pricing availability.
- Pre-Feb-2026 history (brief context only).

---

## 2. Key Concepts & Vocabulary

| Term | Meaning (as used in this window) |
|---|---|
| **Premium request** | Unit of metered usage. "One premium request per user prompt, multiplied by the model's rate." Included models (GPT-5 mini, GPT-4.1, GPT-4o) are 0× on paid plans. |
| **Model multiplier** | Per-model factor applied to each premium request (e.g., Opus 4.7 = 7.5×, Haiku 4.5 = 0.33×, Sonnet 4.6 = 1×). |
| **Auto model selection** | GitHub-managed router that picks a model at request time "based on real-time model availability and performance." Carries a 10% multiplier discount on paid plans. |
| **LTS model** | New Feb-2026 commitment: a designated Long-Term-Support model remains available **for 12 months from launch** for Copilot Business/Enterprise. GPT-5.3-Codex is the first. |
| **Base model** | Model used for Business/Enterprise when no other model has been policy-enabled. GPT-4.1 is the legacy base; GPT-5.3-Codex becomes the new base model on **May 17, 2026**. |
| **Agent Control Plane** | GA enterprise governance surface (Enterprise AI Controls tab) consolidating AI policies, audit, agent session visibility, and custom-agent enforcement. |
| **CCA (Copilot Cloud Agent)** | The async, in-cloud coding agent (formerly "Copilot coding agent"). In this window documentation starts shifting from "coding agent" → "cloud agent" terminology. |
| **Included models** | Models that do not consume premium requests on paid plans: GPT-5 mini, GPT-4.1, GPT-4o. |
| **BYOK** | Bring-Your-Own-Key. In-window: GA in **Copilot CLI** (Apr 7) and **VS Code Business/Enterprise** (Apr 22). |
| **Data-resident request** | A Copilot request routed entirely through US- or EU-regional (or FedRAMP-compliant) model endpoints. Carries a **+10% multiplier** on top of the model's normal multiplier. |

### Source-authority notes
- All claims in §§3–9 cite **GitHub Changelog** (primary source) or **docs.github.com** (primary reference).
- Where model multipliers, plan allowances, or model availability are stated authoritatively, they come from `docs.github.com/en/copilot/concepts/billing/copilot-requests` and `docs.github.com/en/copilot/get-started/plans` (current live snapshot as of this report date; these docs update continuously, so later GitHub changes may supersede).
- No secondary-tech-press sources are cited in the body; every fact here traces to an official GitHub URL.

---

## 3. Timeline of Announcements (Feb 1 – Apr 22, 2026)

Sorted by publish date. Each row links to the primary changelog URL (verbatim from `github.blog/changelog/...`).

| Date | Type | Title (link) | Area |
|---|---|---|---|
| 2026-02-03 | Improvement | [Simplified Copilot model enablement experience for individual users](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users) | Platform / Policy |
| 2026-02-04 | Release | [Claude and Codex are now available in public preview on GitHub](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github) | 3P agents |
| 2026-02-05 | Release | [Claude Opus 4.6 is now generally available for GitHub Copilot](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot) | Model GA |
| 2026-02-07 | Preview | [Claude Opus 4.6 Fast is now in public preview for GitHub Copilot](https://github.blog/changelog/2026-02-07-claude-opus-4-6-fast-is-now-in-public-preview-for-github-copilot) | Model preview |
| 2026-02-09 | Release | [GPT-5.3-Codex is now generally available for GitHub Copilot](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot) | Model GA |
| 2026-02-11 | Improvement | [GitHub Mobile model picker for Copilot coding agent](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent) | Surface / routing |
| 2026-02-17 | Release | [Claude Sonnet 4.6 is now generally available in GitHub Copilot](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot) | Model GA |
| 2026-02-18 | Release | [Claude Opus 4.6 is now available in Visual Studio, JetBrains, Xcode, Eclipse](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse) | Surface expansion |
| 2026-02-19 | Preview | [Gemini 3.1 Pro is now in public preview in GitHub Copilot](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot) | Model preview |
| 2026-02-19 | Improvement | [Model picker for Copilot coding agent for Business and Enterprise](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users) | Surface / routing |
| 2026-02-19 | Retired | [Selected Anthropic and OpenAI models are now deprecated](https://github.blog/changelog/2026-02-19-selected-anthropic-and-openai-models-are-now-deprecated) | Deprecation |
| 2026-02-25 | Release | [GitHub Copilot CLI is now generally available](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available) | Platform GA |
| 2026-02-25 | Release | [GPT-5.3-Codex in github.com, GitHub Mobile, Visual Studio](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio) | Surface expansion |
| 2026-02-26 | Release | [Claude and Codex now available for Copilot Business/Pro users](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users) | 3P agents |
| 2026-02-26 | Preview | [Copilot Content Exclusion REST API in public preview](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview) | Enterprise controls |
| 2026-02-26 | Release | [Enterprise AI Controls / Agent Control Plane now GA](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available) | Enterprise GA |
| 2026-03-02 | Retired | [Upcoming deprecation of Gemini 3 Pro and GPT-5.1 models](https://github.blog/changelog/2026-03-02-upcoming-deprecation-of-gemini-3-pro-and-gpt-5-1-models) | Deprecation |
| 2026-03-04 | Release | [Grok Code Fast 1 available in Copilot Free Auto model selection](https://github.blog/changelog/2026-03-04-grok-code-fast-1-is-now-available-in-copilot-free-auto-model-selection) | Model (Free tier) |
| 2026-03-05 | Release | [GPT-5.4 is generally available in GitHub Copilot](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot) | Model GA |
| 2026-03-05 | Improvement | [Pick a model for Copilot in pull-request comments](https://github.blog/changelog/2026-03-05-pick-a-model-for-copilot-in-pull-request-comments) | Surface / routing |
| 2026-03-12 | Release | [Copilot auto model selection GA in JetBrains IDEs](https://github.blog/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides) | Auto GA |
| 2026-03-13 | Retired | [Updates to GitHub Copilot for Students (new Student plan)](https://github.blog/changelog/2026-03-13-updates-to-github-copilot-for-students) | Plan change |
| 2026-03-17 | Release | [GPT-5.4 mini is now generally available for GitHub Copilot](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot) | Model GA |
| 2026-03-18 | Release | [GPT-5.3-Codex long-term support in GitHub Copilot](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot) | LTS / base model |
| 2026-03-20 | Improvement | [Copilot usage metrics resolve auto model selection to actual models](https://github.blog/changelog/2026-03-20-copilot-usage-metrics-now-resolve-auto-model-selection-to-actual-models) | Metrics / Auto |
| 2026-03-23 | Release | [Gemini 3.1 Pro available in JetBrains, Xcode, Eclipse](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse) | Surface expansion |
| 2026-03-25 | Policy | [Updates to privacy statement and ToS — how we use your data](https://github.blog/changelog/2026-03-25-updates-to-our-privacy-statement-and-terms-of-service-how-we-use-your-data) | Privacy / training data |
| 2026-03-26 | Retired | [Gemini 3 Pro deprecated](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated) | Deprecation |
| 2026-03-31 | Retired | [Upcoming deprecation of Claude Sonnet 4 in GitHub Copilot](https://github.blog/changelog/2026-03-31-upcoming-deprecation-of-claude-sonnet-4-in-github-copilot) | Deprecation (5/1) |
| 2026-04-01 | Release | [GPT-5.4 mini available in Copilot Student auto model selection](https://github.blog/changelog/2026-04-01-gpt-5-4-mini-is-now-available-in-copilot-student-auto-model-selection) | Model (Student) |
| 2026-04-02 | Release | [Copilot organization custom instructions GA](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available) | Enterprise GA |
| 2026-04-02 | Preview | [Copilot SDK in public preview](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview) | Platform |
| 2026-04-03 | Retired | [GPT-5.1-Codex, 5.1-Codex-Max, 5.1-Codex-Mini deprecated](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated) | Deprecation |
| 2026-04-03 | Improvement | [Organization firewall settings for Copilot cloud agent](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent) | Enterprise control |
| 2026-04-07 | Release | [Copilot CLI supports BYOK and local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models) | Platform / BYOK |
| 2026-04-10 | Retired | [Enforcing new limits and retiring Opus 4.6 Fast from Pro+](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro) | Rate limits / deprecation |
| 2026-04-10 | Retired | [Pausing new GitHub Copilot Pro trials](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials) | Plan / trials |
| 2026-04-13 | Release | [Copilot data residency in US + EU and FedRAMP compliance GA](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available) | Enterprise GA |
| 2026-04-14 | Improvement | [Model selection for Claude and Codex agents on github.com](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com) | 3P agent routing |
| 2026-04-15 | Improvement | [Enable Copilot cloud agent via custom properties](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties) | Enterprise control |
| 2026-04-16 | Release | [Claude Opus 4.7 is generally available](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available) | Model GA |
| 2026-04-17 | Release | [GitHub Copilot CLI supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection) | Auto GA (CLI) |
| 2026-04-20 | Retired | [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals) | Plan / pricing |
| 2026-04-22 | Improvement | [Bring your own language model key in VS Code now available](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available) | BYOK GA (VS Code) |

---

## 4. Models Added, Promoted, or Changed — In Detail

### 4.1 Anthropic

#### Claude Opus 4.6 — GA Feb 5, 2026
Available to Pro, Pro+, Business, Enterprise.

> "Claude Opus 4.6, Anthropic's latest model, is now rolling out in GitHub Copilot. In early testing, Claude Opus 4.6 excels in agentic coding, with specialization on especially hard tasks requiring planning and tool calling."
> — Source: [Claude Opus 4.6 is now generally available for GitHub Copilot](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot)

Surfaces at GA: VS Code (chat/ask/edit/agent), Visual Studio (agent/ask), github.com, GitHub Mobile (iOS/Android), GitHub CLI, Copilot coding agent (Pro/Pro+ only at launch). Feb 18 expanded to **JetBrains, Xcode, Eclipse** via chat model picker. Business/Enterprise admins must enable the model policy.

Multiplier: **3×** (paid plans; source: `docs.github.com/en/copilot/concepts/billing/copilot-requests`).

#### Claude Opus 4.6 Fast — Preview Feb 7, then retired Apr 10
Pro+ and Enterprise only. VS Code (all modes) + Copilot CLI.

> "Editor's note (February 13, 2025 at 5:00 PM PST): This model's promotional period ends end of day Monday, Feb 16, 2025 (Pacific Time). Afterwards, a 30x premium request multiplier will apply. Fast mode for Claude Opus 4.6 is now rolling out in a research preview on GitHub Copilot. This high-speed option delivers output token speeds up to 2.5x faster, while maintaining the same intelligence as Opus 4.6."
> — Source: [Claude Opus 4.6 Fast is now in public preview](https://github.blog/changelog/2026-02-07-claude-opus-4-6-fast-is-now-in-public-preview-for-github-copilot) (dates in the editor's note are labeled "2025" but the article itself is published Feb 7, **2026**; this is a likely typo in the source — see §11 Research Limitations)

Retired from Pro+ on Apr 10, 2026:

> "To further improve service reliability, we are streamlining our model offerings and focusing resources on the models our users use the most. As a first step, we'll be retiring Opus 4.6 Fast for Copilot Pro+ users, beginning today. We recommend using Opus 4.6 as an alternative model with similar capabilities."
> — Source: [Enforcing new limits and retiring Opus 4.6 Fast from Copilot Pro+](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro)

Multiplier as of report date: **30×** (paid plans, preview).

#### Claude Sonnet 4.6 — GA Feb 17, 2026
Pro, Pro+, Business, Enterprise.

> "Note, while this model is launching with a 1x premium request multiplier, pricing is tentative and subject to change."
> — Source: [Claude Sonnet 4.6 is now generally available in GitHub Copilot](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot)

Surfaces: VS Code (all modes), Visual Studio (agent/ask), github.com, GitHub Mobile, Copilot CLI, Copilot coding agent. Multiplier **1×** (paid plans).

#### Claude Opus 4.7 — GA Apr 16, 2026
Pro+, Business, Enterprise. **Removed from Pro** per the Apr 20 plan change.

> "This model is launching with a 7.5× premium request multiplier as part of promotional pricing until April 30th."
> — Source: [Claude Opus 4.7 is generally available](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)

> "As part of our efforts to improve service reliability, we are streamlining our model offerings. Over the coming weeks, Opus 4.7 will replace Opus 4.5 and Opus 4.6 in the model picker for Copilot Pro+."
> — Source: same

Surfaces listed at GA: VS Code, Visual Studio, Copilot CLI, GitHub Copilot Cloud Agent, github.com, GitHub Mobile (iOS/Android), JetBrains, Xcode, Eclipse. Multiplier **7.5×** promotional through Apr 30, 2026 (per docs currently — see §11).

#### Claude Haiku 4.5 (context, not newly added)
Pre-window model. Referenced frequently in Auto routing. Multiplier **0.33×** paid, 1× Free. ([docs](https://docs.github.com/en/copilot/concepts/billing/copilot-requests))

### 4.2 OpenAI

#### GPT-5.3-Codex — GA Feb 9, 2026
Pro, Pro+, Business, Enterprise.

> "GPT-5.3-Codex, OpenAI's latest agentic coding model, is now rolling out in GitHub Copilot. In early testing, GPT-5.3-Codex reaches new high scores on benchmarks we use to evaluate coding, agentic, and real-world capabilities. It also has improved reasoning and execution in complex, tool-driven, long-running workflows which help it to deliver up to 25% faster performance than GPT-5.2-Codex on agentic coding tasks."
> — Source: [GPT-5.3-Codex is now generally available for GitHub Copilot](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot)

Surfaces at GA: VS Code (all modes), GitHub Mobile, GitHub CLI (listed as "Copilot CLI"), Copilot coding agent. Expanded Feb 25 to **github.com, GitHub Mobile, Visual Studio** chat model picker. Multiplier **1×**.

**Designated GitHub's first LTS model, Mar 18, 2026:**

> "Designated LTS models will be made available for a full 12 months from the model's launch date. GPT-5.3-Codex is our first LTS model, in partnership with OpenAI. The model launched on February 5, 2026, and will remain available through February 4, 2027 for Copilot Business and Copilot Enterprise users."
> — Source: [GPT-5.3-Codex long-term support in GitHub Copilot](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot)

> "GPT-5.3-Codex will also be available as the newest base model for Copilot, replacing GPT-4.1. The base model is used when your organization hasn't yet approved other models through its internal review process. We'll automatically enable GPT-5.3-Codex for all Copilot Business and Copilot Enterprise organizations within 60 days of this announcement. GPT-5.3-Codex carries a 1x premium request unit multiplier. GPT-4.1 will remain force-enabled at a 0x multiplier for the time being, though we encourage organizations to begin using the latest models."
> — Source: same

Key dates (announced in-window): **May 17, 2026** base-model cutover; **Feb 4, 2027** end of LTS window.

#### GPT-5.4 — GA Mar 5, 2026
Pro, Pro+, Business, Enterprise. Multiplier **1×**.

> "GPT-5.4, OpenAI's latest agentic coding model, is now rolling out in GitHub Copilot. In our early testing of real-world, agentic, and software development capabilities, GPT-5.4 consistently hits new rates of success. It also shows enhanced logical reasoning and task execution for intricate, multi-step, tool-dependent processes."
> — Source: [GPT-5.4 is generally available in GitHub Copilot](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot)

Surfaces at GA: VS Code v1.104.1+, Visual Studio 17.14.19+, JetBrains 1.5.66+, Xcode 0.48.0+, Eclipse 0.15.1+, github.com, GitHub Mobile, GitHub CLI, Copilot Coding Agent.

#### GPT-5.4 mini — GA Mar 17, 2026
Pro, Pro+, Business, Enterprise. Added to Student Auto pool Apr 1.

> "In early tests, GPT‑5.4 mini appears to be OpenAI's highest-performing mini model yet. It delivers the fastest time to first token, is stronger at codebase exploration, and is especially effective when using grep-style tools. Note, while this model is launching with a .33x premium request multiplier, pricing is tentative and subject to change"
> — Source: [GPT-5.4 mini is now generally available for GitHub Copilot](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)

Multiplier **0.33×** (paid plans; per current docs).

#### GPT-5.4 nano (context)
Appears in `docs.github.com/en/copilot/concepts/billing/copilot-requests` with multiplier **0.25×** but no explicit in-window changelog post announcing it. Noted here for completeness.

### 4.3 Google

#### Gemini 3.1 Pro — Public preview Feb 19, 2026; expanded Mar 23
Pro, Pro+, Business, Enterprise.

> "Gemini 3.1 Pro, Google's latest agentic coding model, is now rolling out in GitHub Copilot. In early testing, this model excels on effective and efficient edit-then-test loops with high tool precision, achieving strong resolution success with fewer tool calls per benchmark."
> — Source: [Gemini 3.1 Pro is now in public preview in GitHub Copilot](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot)

Surfaces at launch: VS Code (all modes), Visual Studio (agent/ask), github.com, GitHub Mobile. Mar 23 added **JetBrains, Xcode, Eclipse**. Multiplier **1×** (per docs).

### 4.4 xAI

#### Grok Code Fast 1 in Copilot Free Auto — Mar 4, 2026
Grok Code Fast 1 itself existed pre-window; the announcement is **its inclusion in Copilot Free's Auto routing**.

> "Grok Code Fast 1 is generally available to Copilot Free plans via Copilot auto model selection. This model is now added to the list of possible models that Copilot might choose in auto model selection. It's part of Auto in GitHub Copilot Chat on Visual Studio Code, Visual Studio, JetBrains IDEs, Xcode, and Eclipse."
> — Source: [Grok Code Fast 1 is now available in Copilot Free auto model selection](https://github.blog/changelog/2026-03-04-grok-code-fast-1-is-now-available-in-copilot-free-auto-model-selection)

Multiplier: **0.25×** paid, 1× Free (per docs).

### 4.5 Third-party agents on github.com (Claude & Codex as *agents*, not just models)

Feb 4, 2026: Claude (Anthropic) and Codex (OpenAI) agents launched in public preview for **Pro+ and Enterprise**.

> "Claude by Anthropic and OpenAI Codex are now available as coding agents for Copilot Pro+ and Copilot Enterprise customers. You can start agent sessions and assign work to these agents from github.com, GitHub Mobile, and VS Code. … No additional subscriptions are required. Access to Claude and Codex is included with your existing Copilot subscription. Each coding agent session consumes one premium request during public preview."
> — Source: [Claude and Codex are now available in public preview on GitHub](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github)

Feb 26: Expanded to **Business and Pro** (rollout to remaining plans):

> "Claude by Anthropic and OpenAI Codex are now available as coding agents for Copilot Business and Copilot Pro customers. Copilot Enterprise and Pro+ customers received access earlier this month, and today we're expanding availability to more teams. … Claude, Codex, and Copilot run on a single shared platform inside GitHub with unified governance, shared context, and shared memory."
> — Source: [Claude and Codex now available for Copilot Business/Pro users](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users)

Apr 14: Per-session model picker for the Claude/Codex agents on github.com:

> "When using the Claude coding agent, the following models are currently available: Claude Sonnet 4.6, Claude Opus 4.6, Claude Sonnet 4.5, Claude Opus 4.5. When using the Codex coding agent, the following models are currently available: GPT-5.2-Codex, GPT-5.3-Codex, GPT-5.4."
> — Source: [Model selection for Claude and Codex agents on github.com](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)

### 4.6 BYOK & local models

- **Copilot CLI BYOK + local (Apr 7):** "Configure Copilot CLI to use Azure OpenAI, Anthropic, or any OpenAI-compatible endpoint … This works with remote services like OpenAI and Azure OpenAI, as well as locally running models like Ollama, vLLM, and Foundry Local." Offline mode via `COPILOT_OFFLINE=true` disables telemetry and blocks GitHub servers. GitHub auth is optional when using BYOK. ([source](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models))
- **VS Code BYOK GA for Business/Enterprise (Apr 22):** "BYOK lets teams reuse their API keys to access models from providers like Anthropic, Gemini, OpenAI, OpenRouter, and Azure, as well as locally running models through Ollama and Foundry Local. … Usage is billed directly by your chosen provider and does not count against GitHub Copilot request quotas. … The policy is enabled by default." ([source](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available))
- **Copilot SDK public preview (Apr 2)** includes **BYOK for OpenAI, Microsoft Foundry, Anthropic**. ([source](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview))

---

## 5. Per-Surface × Per-Model Availability Matrix

**Scope.** This matrix reflects the *as-announced-in-window* state. Each ✅ is sourced either to (a) the model's GA / preview changelog post listed after the model name, or (b) a dated surface-expansion changelog, shown in parentheses as `(MM-DD)`. Cells for pre-window models (Opus 4.5, Sonnet 4.5, Haiku 4.5, Gemini 3 Flash, GPT-5.2-Codex) reflect the current live snapshot of [`docs.github.com/en/copilot/get-started/plans`](https://docs.github.com/en/copilot/get-started/plans) as of 2026-04-22 and are not backed by an in-window changelog post; those rows are labeled **[live docs]**. A blank cell means the surface was **not announced in an in-window primary source** and we are not inferring availability. 3P-Agents column refers to the github.com Claude/Codex coding agents, not the general Copilot cloud agent.

### 5.1 Frontier chat / agent models

| Model | VS Code | Visual Studio | JetBrains | Xcode | Eclipse | github.com chat | GitHub Mobile | Copilot CLI | Copilot Cloud Agent (CCA) | Claude/Codex 3P agents on github.com |
|---|---|---|---|---|---|---|---|---|---|---|
| **Claude Opus 4.6** (GA [02-05](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot)) | ✅ | ✅ | ✅ ([02-18](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse)) | ✅ ([02-18](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse)) | ✅ ([02-18](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse)) | ✅ | ✅ | ✅ | ✅ (Pro/Pro+ at launch; Business/Ent via picker [02-19](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users)) | ✅ (Claude agent, [04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **Claude Opus 4.6 Fast** (preview [02-07](https://github.blog/changelog/2026-02-07-claude-opus-4-6-fast-is-now-in-public-preview-for-github-copilot); retired from Pro+ [04-10](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro)) | ✅ | | | | | | | ✅ | | |
| **Claude Opus 4.7** (GA [04-16](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | |
| **Claude Sonnet 4.6** (GA [02-17](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot)) | ✅ | ✅ | | | | ✅ | ✅ | ✅ | ✅ | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **Claude Opus 4.5** [live docs] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (in picker [02-11](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent)/[02-19](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users)) | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **Claude Sonnet 4.5** [live docs] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **Claude Haiku 4.5** [live docs; referenced in Auto] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | Auto routing | |
| **GPT-5.3-Codex** (GA [02-09](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot); surface expansion [02-25](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)) | ✅ | ✅ ([02-25](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)) | | | | ✅ ([02-25](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)) | ✅ ([02-25](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)) | ✅ | ✅ | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **GPT-5.4** (GA [03-05](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot)) | ✅ (v1.104.1+) | ✅ (17.14.19+) | ✅ (1.5.66+) | ✅ (0.48.0+) | ✅ (0.15.1+) | ✅ | ✅ | ✅ | ✅ | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **GPT-5.4 mini** (GA [03-17](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | | |
| **GPT-5.2-Codex** [live docs] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (in picker [02-11](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent)) | ✅ ([04-14](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)) |
| **GPT-5.1-Codex-Max** (pre-window, [deprecated 04-01](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated)) | — (deprecated) | — | — | — | — | — | — | — | Was in [02-11](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent) picker | — |
| **Gemini 3.1 Pro** (preview [02-19](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot); expanded [03-23](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)) | ✅ | ✅ | ✅ ([03-23](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)) | ✅ ([03-23](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)) | ✅ ([03-23](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)) | ✅ | ✅ | | | |
| **Gemini 3 Flash** [live docs] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | | | |
| **Grok Code Fast 1** (Auto on Free [03-04](https://github.blog/changelog/2026-03-04-grok-code-fast-1-is-now-available-in-copilot-free-auto-model-selection)) | Auto | Auto | Auto | Auto | Auto | | | | | |
| **Included models** (GPT-5 mini / GPT-4.1 / GPT-4o) [live docs] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (no premium cost) | — | — |

**Notes on cells that were removed or blanked in Round 2:**
- **GPT-5.3-Codex → JetBrains / Xcode / Eclipse / GitHub Mobile:** The Feb 25 surface-expansion changelog names only "github.com, GitHub Mobile, and Visual Studio"; Round 1 listed JetBrains "via chat picker" without a dated in-window source, so that inference is now blank. (GitHub Mobile *is* named in the Feb 25 post and remains cited.)
- **Claude Sonnet 4.6 → JetBrains:** No in-window changelog announces Sonnet 4.6 on JetBrains/Xcode/Eclipse; Round 1 said "later via chat picker" without a dated source, so it is now blank.
- **Grok Code Fast 1:** The Mar 4 post scopes Copilot Free's Auto routing to "Visual Studio Code, Visual Studio, JetBrains IDEs, Xcode, and Eclipse." `github.com chat`, `GitHub Mobile`, `Copilot CLI`, and `CCA` are therefore blanked.

### 5.2 Per-plan model gating highlights (post-Apr-20)

| | Free | Student | Pro | Pro+ | Business | Enterprise |
|---|---|---|---|---|---|---|
| Opus 4.7 | — | — | ❌ (removed Apr 20) | ✅ | ✅ (admin policy) | ✅ (admin policy) |
| Opus 4.6 | — | — | ❌ (removed per Apr 20 forthcoming) | ❌ (scheduled removal) | ✅ (admin policy) | ✅ (admin policy) |
| Opus 4.5 | — | — | ❌ (removed) | ❌ (scheduled removal) | ✅ | ✅ |
| Opus 4.6 Fast | — | — | — | ❌ (retired Apr 10) | — | — |
| Sonnet 4.6 / 4.5 | — | ✅ (some) | ✅ | ✅ | ✅ (admin policy) | ✅ (admin policy) |
| Haiku 4.5 | — | ✅ | ✅ | ✅ | ✅ | ✅ |
| GPT-5.3-Codex | — | ✅ | ✅ | ✅ | ✅ (LTS, base May 17) | ✅ (LTS, base May 17) |
| GPT-5.4 / 5.4 mini | — | Auto (5.4 mini, 04-01) | ✅ | ✅ | ✅ | ✅ |
| Gemini 3.1 Pro | — | — | ✅ | ✅ | ✅ (admin policy) | ✅ (admin policy) |
| Grok Code Fast 1 | ✅ (in Auto, 03-04) | ✅ | ✅ | ✅ | ✅ | ✅ |
| Included (GPT-5 mini / 4.1 / 4o) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

*Row content for gating above cross-references the current `docs.github.com/en/copilot/get-started/plans` table and the Apr 20 plan-change changelog.*

---

## 6. Premium-Request Multipliers, Auto Routing, and Rate Limits

### 6.1 Multiplier table (authoritative — GitHub docs, live)

> "Each model has a premium request multiplier, based on its complexity and resource usage. If you are on a paid Copilot plan, your premium request allowance is deducted according to this multiplier. GPT-5 mini, GPT-4.1 and GPT-4o are the included models, and do not consume any premium requests if you are on a paid plan."
> — Source: [Requests in GitHub Copilot (docs.github.com)](https://docs.github.com/en/copilot/concepts/billing/copilot-requests)

| Model | Paid-plan multiplier | Copilot Free multiplier |
|---|---|---|
| Claude Haiku 4.5 | 0.33 | 1 |
| Claude Opus 4.5 | 3 | N/A |
| Claude Opus 4.6 | 3 | N/A |
| Claude Opus 4.6 (fast mode) (preview) | 30 | N/A |
| Claude Opus 4.7 | 7.5 | N/A |
| Claude Sonnet 4 | 1 | N/A |
| Claude Sonnet 4.5 | 1 | N/A |
| Claude Sonnet 4.6 | 1 | N/A |
| Gemini 2.5 Pro | 1 | N/A |
| Gemini 3 Flash | 0.33 | N/A |
| Gemini 3.1 Pro | 1 | N/A |
| GPT-4.1 | 0 | 1 |
| GPT-4o | 0 | 1 |
| GPT-5 mini | 0 | 1 |
| GPT-5.2 | 1 | N/A |
| GPT-5.2-Codex | 1 | N/A |
| GPT-5.3-Codex | 1 | N/A |
| GPT-5.4 | 1 | N/A |
| GPT-5.4 mini | 0.33 | N/A |
| GPT-5.4 nano | 0.25 | N/A |
| Grok Code Fast 1 | 0.25 | 1 |
| Raptor mini | 0 | 1 |
| Goldeneye | N/A | 1 |

> "For GitHub Enterprise Cloud, requests processed with data residency or FedRAMP enforcement include an additional 10% multiplier."
> — Source: same

### 6.2 Auto model selection

Auto was previewing pre-window; in this window it reached GA on JetBrains (Mar 12) and CLI (Apr 17), and its metrics representation improved (Mar 20).

> "Auto is dynamic, giving you reliable access to your favorite models while mitigating rate limits. It routes to models like GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, and Haiku 4.5 depending on your plan and policies. Which models auto routes to will change over time."
> — Source: [Copilot auto model selection is generally available in JetBrains IDEs](https://github.blog/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides)

**The 10% Auto discount (paid plans only):**

> "Premium request use for auto is billed based on the model it selects, which is currently limited to models with 0x to 1x multipliers like those listed above. All paid subscribers get a 10% discount on the model multiplier when using auto. For example, when auto uses a model that has a 1x multiplier, you'll draw down 0.9 premium requests instead of 1."
> — Source: same (and restated Apr 17 for CLI: [GitHub Copilot CLI now supports Copilot auto model selection](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection))

**Auto now resolves in metrics (Mar 20):**

> "Activity that previously appeared under a generic 'Auto' label now resolves to the actual model name, giving admins a complete and accurate view of which models their teams are using. This applies to model breakdowns across the Copilot usage metrics REST API and dashboard, including totals_by_model_feature in the enterprise, org, and user level reports."
> — Source: [Copilot usage metrics now resolve auto model selection to actual models](https://github.blog/changelog/2026-03-20-copilot-usage-metrics-now-resolve-auto-model-selection-to-actual-models)

**Auto on Copilot Free now includes Grok Code Fast 1 (Mar 4)** and on Student includes GPT-5.4 mini (Apr 1).

### 6.3 Rate-limit tightening (Apr 10 → Apr 20)

> "As GitHub Copilot continues to rapidly grow, we continue to observe an increase in patterns of high concurrency and intense usage. … There will be two types of limits that users may see. Both are meant to balance capacity and protect the system for everyone. Limits for overall service reliability [and] Limits for specific models or model family capacity. … When you hit a service reliability limit, you will need to wait until your current session resets. … When you hit a usage limit for specific models or model family, you can switch to an alternative model or use Auto mode."
> — Source: [Enforcing new limits and retiring Opus 4.6 Fast from Copilot Pro+](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro)

Apr 20 further tightened individual-plan limits:

> "Tighter usage limits for individual plans. Pro+ plans offer more than 5X the limits of Pro. Users on the Pro plan who need higher limits can upgrade to Pro+. Users will see warning notifications in VS Code and Copilot CLI as they approach their limit, and usage progress tracking is coming soon."
> — Source: [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals)

### 6.4 Premium-request counting — platform rules
Key mechanics restated in docs (unchanged in the window, but important for the audience):

- Each user prompt in Chat (ask/edit/agent/plan) = 1 × model multiplier.
- Copilot CLI prompt = 1 × model multiplier (default model).
- CCA session = 1 × model multiplier; each real-time steering comment = 1 × model multiplier.
- Code review = 1 premium request per PR review or IDE review.
- **Third-party coding agents (Claude/Codex, preview) = 1 flat premium request per prompt** (not multiplied).
- Copilot CLI `/plan` = 1 premium request; follow-ups each count as 1.
- Tool calls / autonomous actions do **not** each count (only your prompts do).
- Source: [Requests in GitHub Copilot (docs.github.com)](https://docs.github.com/en/copilot/concepts/billing/copilot-requests)

### 6.5 Plan allowances (live docs snapshot)

| | Free | Student | Pro | Pro+ | Business | Enterprise |
|---|---|---|---|---|---|---|
| Price | — | Free | $10/mo | $39/mo | $19/seat/mo | $39/seat/mo |
| Premium requests | 50/mo | 300/mo | 300/mo | 1,500/mo | 300/user/mo | 1,000/user/mo |
| Additional PR purchase | N/A | N/A | $0.04/req | $0.04/req | $0.04/req | $0.04/req |
| Chat messages included | 50/mo | Unlimited w/ included models | Unlimited w/ included models | Unlimited w/ included models | Unlimited w/ included models | Unlimited w/ included models |
| Inline completions | 2,000/mo | Unlimited w/ included models | Unlimited | Unlimited | Unlimited | Unlimited |

> — Source: [Plans for GitHub Copilot (docs.github.com)](https://docs.github.com/en/copilot/get-started/plans)

---

## 7. Pricing & Plan Changes

### 7.1 Copilot Student — new plan (Mar 13, 2026)

> "Starting today, students with GitHub Education benefits are now on the new GitHub Copilot Student plan. As part of this transition, we've updated the available model lineup. The new GitHub Copilot Student plan allows us to focus on building a long-term, sustainable Copilot experience tailored for students with continued investment in AI-native learning tools."
> — Source: [Updates to GitHub Copilot for Students](https://github.blog/changelog/2026-03-13-updates-to-github-copilot-for-students)

Follow-up: GPT-5.4 mini added to Student Auto on Apr 1.

### 7.2 Pausing new Pro trials (Apr 10, amended Apr 13)

> "April 13, 2026 update: All GitHub Copilot Pro trials, including existing trials, have been paused while our investigation continues. In the meantime, if you were on a Copilot trial, you can change your plan to Copilot Free or upgrade to either a Copilot Pro or Pro+ subscription. As GitHub Copilot continues to grow, we've seen a significant rise in abuse of our free trial system."
> — Source: [Pausing new GitHub Copilot Pro trials](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials)

### 7.3 Changes to Copilot plans for individuals (Apr 20, 2026) — **the biggest pricing/policy shift**

Four actions bundled in one post:

**(a) New sign-ups paused:**

> "To prioritize service quality for existing paying customers, we will be pausing new signups for our Student, Pro, and Pro+ plans. Copilot Free remains open for new signups, and existing users can still upgrade between plans."
> — Source: [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals)

**(b) Tighter usage limits on Pro / Pro+:** Pro+ "more than 5×" the limits of Pro; warnings in VS Code + CLI when approaching.

**(c) Opus removed from Pro:**

> "Opus models are no longer available on Copilot Pro. Opus 4.7 remains available on Pro+. As previously announced, Opus 4.5 and 4.6 will also be removed from Pro+."
> — Source: same

**(d) Refund window:**

> "If you hit unexpected limits or these changes just don't work for you, you can cancel your Pro or Pro+ subscription and receive a refund for the time remaining on your current subscription. To request a refund, go to Settings → Billing and licensing → Licensing, select Manage subscription, then choose Cancel and refund subscription. This option will be available until May 20."
> — Source: same

### 7.4 Data-residency / FedRAMP surcharge (Apr 13)

> "Data-resident and FedRAMP requests carry a 10% increase in the model multiplier, reflecting provider costs for regional and compliance-certified endpoints. For example, a model that normally costs 1 premium request will cost 1.1 premium requests under data residency."
> — Source: [Copilot data residency in US + EU and FedRAMP compliance now available](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available)

### 7.5 "Promotional pricing" pattern
Three models in-window launched at temporary multipliers subject to change: Sonnet 4.6 (1×, "tentative"), Opus 4.6 Fast (promo then 30×), GPT-5.4 mini (0.33×, "tentative"), Opus 4.7 (7.5× "until April 30th"). Expect post-window adjustments.

---

## 8. Enterprise Controls, Data Residency, Privacy

### 8.1 Simplified individual model enablement (Feb 3)
> "We've made it easier to discover and use the latest models across all Copilot features. If you're a Copilot Pro+, Pro, or Free user, newly released models are now available directly within Copilot — no need to manage policies or visit your settings pages to access them. … All existing data-usage policies remain unchanged and continue to apply."
> — Source: [Simplified Copilot model enablement experience for individual users](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users)

Note: this is individual plans only — **Business/Enterprise still require admin policy enable per model** (reiterated in every subsequent model-GA post).

### 8.2 Enterprise AI Controls & Agent Control Plane — GA Feb 26

> "We are now announcing general availability of GitHub's Enterprise AI Controls and agent control plane, a suite of enterprise governance features designed to give GitHub Enterprise administrators deeper control and greater auditability around the use of AI controls and agents across their environments."
> — Source: [Enterprise AI Controls / Agent Control Plane now GA](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available)

Key capabilities confirmed GA:
- **AI Controls tab** is the consolidated top-level nav for AI admin tasks (the old Copilot policies page is fully removed and its redirect gone).
- **Custom enterprise role** for AI administrators with fine-grained permissions (view audit logs, agent session activity, manage AI Controls).
- **Audit logs** include `actor_is_agent`, `user`, `user_id`, plus new `agent_session.task` events (started / finished / failed).
- **Custom agents** — API support to apply enterprise-wide custom-agent definitions from `.github-private/agents/*.md`; 1-click push rule protecting `.github/agents/*.md`.
- **Cloud-agent session activity** now beyond the initial 1,000-record limit; all sessions in last 24 hours visible and traceable to session detail.
- **MCP enterprise allowlists remain in public preview** (not GA).

### 8.3 Content exclusion REST API (public preview, Feb 26)
> "Organization and enterprise administrators can now programmatically manage Copilot content exclusion rules using the new Content Exclusion REST API. This JSON API is available in public preview and supports GET and SET operations at both the organization and enterprise levels."
> — Source: [Copilot content exclusion REST API in public preview](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview)

### 8.4 Data residency + FedRAMP Moderate GA (Apr 13)

> "GitHub Copilot now supports data residency for US and EU regions, ensuring all inference processing and associated data stay within your designated geography. For US government customers, all model hosts and infrastructure also meet FedRAMP Moderate authorization standards."
> — Source: [Copilot data residency in US + EU and FedRAMP compliance now available](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available)

Salient details:
- All GA features covered: agent mode, inline suggestions, chat, CCA, code review, PR summaries, Copilot CLI.
- Launch lineup: "GPT-5.4, Claude Sonnet 4.6, Claude Opus 4.6, and more."
- **Gemini not yet supported** — "GCP does not currently offer data-resident inference endpoints."
- Policies are **off by default**; admins must opt-in.
- **+10% multiplier surcharge** (see §7.4).
- Additional "Proxima regions (e.g., Japan and Australia) are on the roadmap for later in 2026."

### 8.5 Organization custom instructions GA (Apr 2)
Applies to Copilot Chat on github.com, Copilot code review, Copilot cloud agent. ([source](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available))

### 8.6 CCA organization-level firewall (Apr 3)
> "Until now, the firewall was configured at the repository level by repository admins. Organization admins can now manage the agent firewall across all repositories in their organization. … [They can] Turn the firewall on or off across all repositories, or allow each repository to decide. Turn the recommended allowlist on or off … Add entries to an organization-wide custom allowlist … Control whether repository admins are allowed to add their own custom allowlist entries. By default, all settings allow each repository to decide, preserving existing behavior."
> — Source: [Organization firewall settings for Copilot cloud agent](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent)

### 8.7 CCA enablement via custom properties (Apr 15)
> "You can now selectively enable GitHub Copilot cloud agent (CCA) access on a per-organization basis. Previously, enterprise admins and AI managers could only enable the agent everywhere, disable it everywhere, or let each organization decide. With this release, you can selectively enable CCA for specific organizations, individually or by using organization custom properties. … Please note that using custom properties to enable CCA is evaluated once at the time of configuration. Organizations will not be automatically enabled or disabled for CCA if the custom property is added, removed, or modified later."
> — Source: [Enable Copilot cloud agent via custom properties](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties)

Three new REST endpoints: PUT (set policy state), POST (add orgs), DELETE (disable for orgs).

### 8.8 Privacy / ToS update — training data (Mar 25, effective Apr 24)
> "From April 24 onward we will begin using interaction data — specifically inputs, outputs, code snippets, and associated context — from Copilot Free, Pro, and Pro+ users to train and improve our AI models unless you opt out. Copilot Business and Copilot Enterprise users are not affected by this update."
> — Source: [Updates to our privacy statement and terms of service — how we use your data](https://github.blog/changelog/2026-03-25-updates-to-our-privacy-statement-and-terms-of-service-how-we-use-your-data)

Additional explicit points from the post:
- Opt-out setting is retained from prior product-improvement opt-out.
- "We will not share your inputs or outputs with third-party AI model providers for their own independent training."
- Private-repository **content at rest is not** used for training, but interaction data generated while working in a private repo may be.
- Shares data with **GitHub affiliates (including Microsoft)** for AI/ML development subject to the same opt-out.

---

## 9. Deprecations in the Window

| Deprecation date | Model(s) retired | Suggested alternative | Announcement |
|---|---|---|---|
| 2026-02-17 | Claude Opus 4.1 | Claude Opus 4.6 | [Selected Anthropic and OpenAI models deprecated](https://github.blog/changelog/2026-02-19-selected-anthropic-and-openai-models-are-now-deprecated) |
| 2026-02-17 | GPT-5 | GPT-5.2 | same |
| 2026-02-17 | GPT-5-Codex | GPT-5.2-Codex | same |
| 2026-03-26 | Gemini 3 Pro (accelerated due to provider deprecation) | Gemini 3.1 Pro | [Upcoming deprecation of Gemini 3 Pro and GPT-5.1 models](https://github.blog/changelog/2026-03-02-upcoming-deprecation-of-gemini-3-pro-and-gpt-5-1-models); [Gemini 3 Pro deprecated](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated) |
| 2026-04-01 | GPT-5.1-Codex | GPT-5.3-Codex | [GPT-5.1-Codex / -Max / -Mini deprecated](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated) |
| 2026-04-01 | GPT-5.1-Codex-Mini | GPT-5.3-Codex | same |
| 2026-04-01 | GPT-5.1-Codex-Max | GPT-5.3-Codex | same |
| 2026-04-10 | **Claude Opus 4.6 Fast** (removed from Pro+; was Pro+/Enterprise preview) | Claude Opus 4.6 | [Enforcing new limits and retiring Opus 4.6 Fast from Copilot Pro+](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro) |
| 2026-04-15 | GPT-5.1 | GPT-5.3-Codex | [Same post, per Apr 15 editor's note](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated) |
| 2026-04-20 | **Opus 4.5 & 4.6 removed from Pro (effectively)**; scheduled Pro+ removal | Opus 4.7 (Pro+ only) | [Changes to GitHub Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals) |
| 2026-05-01 (announced in-window) | Claude Sonnet 4 (pre-window 4.0 model) | Claude Sonnet 4.6 | [Upcoming deprecation of Claude Sonnet 4](https://github.blog/changelog/2026-03-31-upcoming-deprecation-of-claude-sonnet-4-in-github-copilot) |

---

## 10. GA / Public Preview Transitions Summary

### Moved to GA in-window
- **Claude Opus 4.6** ([Feb 5](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot)) — GA
- **Claude Sonnet 4.6** ([Feb 17](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot)) — GA
- **GPT-5.3-Codex** ([Feb 9](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot)) — GA; designated LTS ([Mar 18](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot))
- **GPT-5.4** ([Mar 5](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot)) — GA
- **GPT-5.4 mini** ([Mar 17](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)) — GA
- **Claude Opus 4.7** ([Apr 16](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)) — GA
- **GitHub Copilot CLI** ([Feb 25](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)) — GA
- **Enterprise AI Controls / Agent Control Plane** ([Feb 26](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available)) — GA (MCP allowlists remain preview)
- **Auto model selection** in JetBrains ([Mar 12](https://github.blog/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides)) and in Copilot CLI ([Apr 17](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)) — GA
- **Organization custom instructions** ([Apr 2](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available)) — GA
- **Copilot data residency (US/EU) + FedRAMP Moderate** ([Apr 13](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available)) — GA
- **Copilot metrics** ([Feb 27](https://github.blog/changelog/2026-02-27-github-copilot-metrics-is-now-generally-available)) — GA (see appendix)
- **GPT-5.3-Codex across github.com / GitHub Mobile / Visual Studio surfaces** ([Feb 25](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)) — GA
- **Claude Opus 4.6 across Visual Studio / JetBrains / Xcode / Eclipse** ([Feb 18](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse)) — GA
- **Gemini 3.1 Pro in JetBrains / Xcode / Eclipse** ([Mar 23](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)) — preview expanded
- **BYOK in VS Code (Business/Enterprise)** ([Apr 22](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available)) — GA
- **Claude / Codex agents for Copilot Business & Pro** ([Feb 26](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users)) — GA (the agents themselves remain "preview" in docs, but plan-availability expanded)
- **GitHub Copilot for Zed** ([Feb 19](https://github.blog/changelog/2026-02-19-github-copilot-support-in-zed-generally-available)) — GA (adjacent; see appendix)

### Entered public preview in-window
- **Claude Opus 4.6 Fast** ([Feb 7](https://github.blog/changelog/2026-02-07-claude-opus-4-6-fast-is-now-in-public-preview-for-github-copilot); then retired [Apr 10](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro))
- **Gemini 3.1 Pro** ([Feb 19](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot))
- **Claude & Codex third-party coding agents on github.com** ([Feb 4](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github), expanded [Feb 26](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users))
- **Copilot content exclusion REST API** ([Feb 26](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview))
- **Copilot SDK** ([Apr 2](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview); five languages: Node/TS, Python, Go, .NET, Java)
- **C++ code intelligence for Copilot CLI** ([Apr 22](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview), adjacent)

---

## 11. Research Limitations

- **GPT-5.3-Codex launch-date source conflict (Feb 5 vs Feb 9).** The dated GA changelog [_GPT-5.3-Codex is now generally available for GitHub Copilot_](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot) is **published Feb 9, 2026** and uses present-tense "rolling out" language, which we read as the public-GA anchor. The later [_GPT-5.3-Codex long-term support in GitHub Copilot_](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot) post from Mar 18 states, verbatim: "The model launched on February 5, 2026, and will remain available through February 4, 2027 for Copilot Business and Copilot Enterprise users." Both are primary GitHub Changelog posts and both are authoritative. **This report uses Feb 9, 2026** as the GA / availability-announcement date in §3, §4.2, §5.1, §10, because that is the date a dated changelog post exists under that URL slug, and because "February 4, 2027" as LTS-end (12 months from "Feb 5") is a downstream claim that does not itself invalidate the Feb 9 public-GA anchor. It is plausible that Feb 5, 2026 was an internal model-launch / partner-launch date with public rollout announced Feb 9. The conflict is unresolved in primary sources and is flagged here so downstream readers using Feb 4, 2027 for LTS-end calculations know the +12-month basis is GitHub's stated "Feb 5" anchor, not this report's Feb 9 anchor.
- **Editor's-note date typo in the Feb 7 Opus 4.6 Fast post.** The editor's note references "February 13, 2025" and "Feb 16, 2025" for promo period end. The post itself is published **Feb 7, 2026** and the model clearly launched in-window; I've treated "2025" as a likely GitHub typo for "2026." Readers should assume **Feb 16, 2026** was the end of the promotional 0× window.
- **"Copilot coding agent" vs "Copilot cloud agent" naming drift.** GitHub uses both terms interchangeably within the window (with "cloud agent" / CCA becoming dominant from Apr 1 onward). I've preserved whichever term appears in each cited post.
- **Promotional multipliers are tentative.** Sonnet 4.6 (1×), GPT-5.4 mini (0.33×), Opus 4.7 (7.5× through Apr 30), and Opus 4.6 Fast (30×) were all explicitly labeled tentative/promotional. Current docs snapshot used for §6.1 reflects as-of report-date values; post-Apr-30 changes cannot be inferred from this window.
- **Claude Sonnet 4.0 deprecation** announced Mar 31, 2026 but takes effect **May 1, 2026** — outside this window's *effective-date* range but in-scope as an *announcement*. Flagged in §9.
- **GPT-5.4 nano** appears in the authoritative multiplier table with a 0.25× multiplier, but I found **no in-window changelog post** announcing it. Included in §6.1 for completeness only.
- **BYOK specifics on Codex / Jetbrains / Xcode.** Apr 22 BYOK GA applies to VS Code only; Copilot CLI BYOK is Apr 7. No in-window announcement of BYOK for Visual Studio, JetBrains, Xcode, or Eclipse.
- **Pricing for "additional premium requests at $0.04/req"** is stated on the current plans doc but was not announced in-window; it is pre-window policy carried over.
- **Pre-window context used sparingly** (Opus 4.5, Sonnet 4.5, GPT-5.1-Codex family, Gemini 3 Flash, Grok Code Fast 1 initial availability) — these were already shipped and are referenced only to explain deprecations or Auto pools. In §5.1 such rows are labeled `[live docs]` because no in-window changelog post re-announces their surface availability.
- **Matrix cells sourced to live docs vs. dated posts.** In §5.1 the "as-announced-in-window" convention is strict: cells without a dated changelog source within Feb 1 – Apr 22, 2026 are either blanked or flagged `[live docs]` against `docs.github.com/en/copilot/get-started/plans`. Readers who want a purely current-state matrix should consult the live docs directly.
- **Sonnet 4.6 and GPT-5.3-Codex on JetBrains/Xcode/Eclipse.** No in-window changelog post announces either of these combinations, even though they are likely present via the standard chat model picker. Round 1 of this report inferred them as "later via chat picker"; Round 2 blanked those cells because the inference could not be sourced to a dated in-window post.
- **No secondary-source corroboration in-body.** All facts come from github.blog or docs.github.com. I did not cross-reference external tech press because the scope explicitly prioritized primary sources and the official changelog is unambiguous in this window.
- **Exact premium-request allowances for the new Student plan** are in the docs table (300/mo) but the Mar 13 changelog itself points to a Community Discussion for details — which was not fetched.
- **Quantitative rate-limit numbers** for "service reliability" and "model family capacity" limits (Apr 10) are not disclosed in the changelog post; GitHub references its docs on rate limiting without publishing specific per-minute / per-hour numbers.

---

## 12. Appendix A — "What Else Shipped" (adjacent items)

Items not about models/pricing/enterprise-controls directly, but frequently adjacent in audience conversations. Still in the window.

- **2026-02-04** — [VS Code 1.109 January release (Copilot)](https://github.blog/changelog/2026-02-04-github-copilot-in-visual-studio-code-v1-109-january-release).
- **2026-02-13** — [Network config changes for Copilot coding agent](https://github.blog/changelog/2026-02-13-network-configuration-changes-for-copilot-coding-agent); **2026-03-02** — [those changes now in effect](https://github.blog/changelog/2026-03-02-network-configuration-changes-for-copilot-coding-agent-now-in-effect).
- **2026-02-17** — [MCP registry + Copilot in Eclipse improvements](https://github.blog/changelog/2026-02-17-mcp-registry-and-more-improvements-in-copilot-in-eclipse); [Raycast assignment](https://github.blog/changelog/2026-02-17-assign-issues-to-copilot-coding-agent-from-raycast).
- **2026-02-19** — [**GitHub Copilot support in Zed GA.**](https://github.blog/changelog/2026-02-19-github-copilot-support-in-zed-generally-available)
- **2026-02-25** — [Improved web search in Copilot on github.com](https://github.blog/changelog/2026-02-25-improved-web-search-in-copilot-on-github-com); Copilot CLI GA (covered in §3).
- **2026-02-27** — [Copilot metrics GA](https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available); [CLI usage in enterprise-level metrics](https://github.blog/changelog/2026-02-27-copilot-usage-metrics-now-includes-enterprise-level-github-copilot-cli-activity).
- **2026-03-05** — [Copilot code review moved to agentic architecture](https://github.blog/changelog/2026-03-05-copilot-code-review-now-runs-on-an-agentic-architecture); [Copilot coding agent for Jira public preview](https://github.blog/changelog/2026-03-05-github-copilot-coding-agent-for-jira-is-now-in-public-preview).
- **2026-03-11** — [Major JetBrains agentic improvements](https://github.blog/changelog/2026-03-11-major-agentic-capabilities-improvements-in-github-copilot-for-jetbrains-ides); [`gh copilot review`](https://github.blog/changelog/2026-03-11-request-copilot-code-review-from-github-cli) via GitHub CLI.
- **2026-03-17 → 03-19** — [CCA starts 50% faster](https://github.blog/changelog/2026-03-19-copilot-coding-agent-now-starts-work-50-faster); [semantic code search for CCA](https://github.blog/changelog/2026-03-17-copilot-coding-agent-works-faster-with-semantic-code-search); [monitor CCA logs live in Raycast](https://github.blog/changelog/2026-03-20-monitor-copilot-coding-agent-logs-live-in-raycast).
- **2026-03-25** — [Copilot for Jira public-preview enhancements](https://github.blog/changelog/2026-03-25-github-copilot-for-jira-public-preview-enhancements).
- **2026-03-26** — [Ask Copilot to resolve merge conflicts on pull requests](https://github.blog/changelog/2026-03-26-ask-copilot-to-resolve-merge-conflicts-on-pull-requests).
- **2026-04-02** — [Copilot SDK public preview](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview) (Node/TS, Python, Go, .NET, Java).
- **2026-04-03** — [Organization runner controls for CCA](https://github.blog/changelog/2026-04-03-organization-runner-controls-for-copilot-cloud-agent); [cloud agent signs its commits](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits).
- **2026-04-06** — [Usage metrics now identify active vs. passive code-review users](https://github.blog/changelog/2026-04-06-copilot-usage-metrics-now-identify-active-and-passive-copilot-code-review-users).
- **2026-04-13** — [Merge-conflict fixing in three clicks (CCA)](https://github.blog/changelog/2026-04-13-fix-merge-conflicts-in-three-clicks-with-copilot-cloud-agent); [remote control of CLI sessions from web/mobile (public preview)](https://github.blog/changelog/2026-04-13-remote-control-cli-sessions-on-web-and-mobile-in-public-preview).
- **2026-04-16** — [Manage agent skills with GitHub CLI](https://github.blog/changelog/2026-04-16-manage-agent-skills-with-github-cli).
- **2026-04-22** — [C++ code intelligence for Copilot CLI (public preview)](https://github.blog/changelog/2026-04-22-c-code-intelligence-for-github-copilot-cli-in-public-preview).

---

## 13. Complete Reference List

### Primary — GitHub Changelog posts (within window)
*(all URLs verbatim from `github.blog/changelog/...`; full titles in §3 table)*

Models / model surfaces (Anthropic):
- [2026-02-05 Claude Opus 4.6 GA](https://github.blog/changelog/2026-02-05-claude-opus-4-6-is-now-generally-available-for-github-copilot)
- [2026-02-07 Claude Opus 4.6 Fast preview](https://github.blog/changelog/2026-02-07-claude-opus-4-6-fast-is-now-in-public-preview-for-github-copilot)
- [2026-02-17 Claude Sonnet 4.6 GA](https://github.blog/changelog/2026-02-17-claude-sonnet-4-6-is-now-generally-available-in-github-copilot)
- [2026-02-18 Opus 4.6 in VS/JetBrains/Xcode/Eclipse](https://github.blog/changelog/2026-02-18-claude-opus-4-6-is-now-available-in-visual-studio-jetbrains-ides-xcode-and-eclipse)
- [2026-04-16 Claude Opus 4.7 GA](https://github.blog/changelog/2026-04-16-claude-opus-4-7-is-generally-available)

Models / model surfaces (OpenAI):
- [2026-02-09 GPT-5.3-Codex GA](https://github.blog/changelog/2026-02-09-gpt-5-3-codex-is-now-generally-available-for-github-copilot)
- [2026-02-25 GPT-5.3-Codex on github.com/Mobile/VS](https://github.blog/changelog/2026-02-25-gpt-5-3-codex-is-now-available-in-github-com-github-mobile-and-visual-studio)
- [2026-03-05 GPT-5.4 GA](https://github.blog/changelog/2026-03-05-gpt-5-4-is-generally-available-in-github-copilot)
- [2026-03-17 GPT-5.4 mini GA](https://github.blog/changelog/2026-03-17-gpt-5-4-mini-is-now-generally-available-for-github-copilot)
- [2026-03-18 GPT-5.3-Codex LTS](https://github.blog/changelog/2026-03-18-gpt-5-3-codex-long-term-support-in-github-copilot)

Models / model surfaces (Google, xAI):
- [2026-02-19 Gemini 3.1 Pro preview](https://github.blog/changelog/2026-02-19-gemini-3-1-pro-is-now-in-public-preview-in-github-copilot)
- [2026-03-23 Gemini 3.1 Pro JetBrains/Xcode/Eclipse](https://github.blog/changelog/2026-03-23-gemini-3-1-pro-is-now-available-in-jetbrains-ides-xcode-and-eclipse)
- [2026-03-04 Grok Code Fast 1 in Free Auto](https://github.blog/changelog/2026-03-04-grok-code-fast-1-is-now-available-in-copilot-free-auto-model-selection)

Auto / routing / per-surface pickers:
- [2026-02-03 Simplified individual model enablement](https://github.blog/changelog/2026-02-03-simplified-copilot-model-enablement-experience-for-individual-users)
- [2026-02-11 GitHub Mobile model picker for CCA](https://github.blog/changelog/2026-02-11-github-mobile-model-picker-for-copilot-coding-agent)
- [2026-02-19 Model picker for CCA Business/Enterprise](https://github.blog/changelog/2026-02-19-model-picker-for-copilot-coding-agent-for-copilot-business-and-enterprise-users)
- [2026-03-05 Pick a model for Copilot in PR comments](https://github.blog/changelog/2026-03-05-pick-a-model-for-copilot-in-pull-request-comments)
- [2026-03-12 Auto GA in JetBrains](https://github.blog/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides)
- [2026-03-20 Usage metrics resolve Auto to actual models](https://github.blog/changelog/2026-03-20-copilot-usage-metrics-now-resolve-auto-model-selection-to-actual-models)
- [2026-04-01 GPT-5.4 mini in Student Auto](https://github.blog/changelog/2026-04-01-gpt-5-4-mini-is-now-available-in-copilot-student-auto-model-selection)
- [2026-04-14 Model selection for Claude/Codex agents on github.com](https://github.blog/changelog/2026-04-14-model-selection-for-claude-and-codex-agents-on-github-com)
- [2026-04-17 Auto GA in Copilot CLI](https://github.blog/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection)

3P agents (Claude/Codex on github.com):
- [2026-02-04 Claude & Codex public preview on GitHub](https://github.blog/changelog/2026-02-04-claude-and-codex-are-now-available-in-public-preview-on-github)
- [2026-02-26 Claude & Codex for Business & Pro](https://github.blog/changelog/2026-02-26-claude-and-codex-now-available-for-copilot-business-pro-users)

Platform / CLI / SDK / BYOK:
- [2026-02-25 Copilot CLI GA](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available)
- [2026-04-02 Copilot SDK public preview](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview)
- [2026-04-07 Copilot CLI BYOK + local models](https://github.blog/changelog/2026-04-07-copilot-cli-now-supports-byok-and-local-models)
- [2026-04-22 BYOK in VS Code GA](https://github.blog/changelog/2026-04-22-bring-your-own-language-model-key-in-vs-code-now-available)

Enterprise controls / data residency / privacy:
- [2026-02-26 Content Exclusion REST API preview](https://github.blog/changelog/2026-02-26-copilot-content-exclusion-rest-api-in-public-preview)
- [2026-02-26 Enterprise AI Controls / Agent Control Plane GA](https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available)
- [2026-03-25 Privacy / ToS updates (training data)](https://github.blog/changelog/2026-03-25-updates-to-our-privacy-statement-and-terms-of-service-how-we-use-your-data)
- [2026-04-02 Org custom instructions GA](https://github.blog/changelog/2026-04-02-copilot-organization-custom-instructions-are-generally-available)
- [2026-04-03 Org firewall settings for CCA](https://github.blog/changelog/2026-04-03-organization-firewall-settings-for-copilot-cloud-agent)
- [2026-04-13 Data residency US/EU + FedRAMP GA](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available)
- [2026-04-15 Enable CCA via custom properties](https://github.blog/changelog/2026-04-15-enable-copilot-cloud-agent-via-custom-properties)

Rate limits / plans / pricing:
- [2026-03-13 Updates to Copilot for Students](https://github.blog/changelog/2026-03-13-updates-to-github-copilot-for-students)
- [2026-04-10 New limits + retire Opus 4.6 Fast](https://github.blog/changelog/2026-04-10-enforcing-new-limits-and-retiring-opus-4-6-fast-from-copilot-pro)
- [2026-04-10 Pausing new Copilot Pro trials](https://github.blog/changelog/2026-04-10-pausing-new-github-copilot-pro-trials)
- [2026-04-20 Changes to Copilot plans for individuals](https://github.blog/changelog/2026-04-20-changes-to-github-copilot-plans-for-individuals)

Deprecations:
- [2026-02-19 Selected Anthropic/OpenAI models deprecated](https://github.blog/changelog/2026-02-19-selected-anthropic-and-openai-models-are-now-deprecated)
- [2026-03-02 Upcoming Gemini 3 Pro + GPT-5.1 deprecations](https://github.blog/changelog/2026-03-02-upcoming-deprecation-of-gemini-3-pro-and-gpt-5-1-models)
- [2026-03-26 Gemini 3 Pro deprecated](https://github.blog/changelog/2026-03-26-gemini-3-pro-deprecated)
- [2026-03-31 Upcoming Claude Sonnet 4 deprecation](https://github.blog/changelog/2026-03-31-upcoming-deprecation-of-claude-sonnet-4-in-github-copilot)
- [2026-04-03 GPT-5.1 / Codex family deprecated](https://github.blog/changelog/2026-04-03-gpt-5-1-codex-gpt-5-1-codex-max-and-gpt-5-1-codex-mini-deprecated)

### Primary — GitHub Docs (reference pages, live)
- [Requests in GitHub Copilot — premium requests, multipliers](https://docs.github.com/en/copilot/concepts/billing/copilot-requests) — Authoritative multiplier table and request-counting semantics.
- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) — Per-plan pricing, allowances, and per-plan model availability matrix.

### GitHub Repositories
- No GitHub repositories were required to corroborate the in-window announcements; all primary sources are GitHub's own changelog / docs.

### Code Samples
- None required for this research scope (non-code-oriented — focuses on announcements, policies, and pricing).
