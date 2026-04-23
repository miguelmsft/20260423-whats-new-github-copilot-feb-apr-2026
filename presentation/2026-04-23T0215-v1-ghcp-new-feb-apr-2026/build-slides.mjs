// Generator script — builds all slide HTML files.
// Each slide is defined inline below for precision.
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/slides');
fs.mkdirSync(outDir, { recursive: true });

function slide(n, { section, type, title, body, notes }) {
  const padded = String(n).padStart(3, '0');
  const html = `<article class="slide" data-number="${n}" data-type="${type}" data-section="${section}">
  <div class="slide-bg"></div>
  <div class="slide-content">
    ${title ? `<h1 class="slide-title">${title}</h1>` : ''}
    ${body}
  </div>
  <aside class="speaker-notes" hidden>${notes}</aside>
</article>
`;
  fs.writeFileSync(path.join(outDir, `slide-${padded}.html`), html);
}

// === SLIDES ===

slide(1, {
  section: 'Opening', type: 'title-slide',
  title: 'GitHub Copilot:<br/>What Shipped Feb 1 – Apr 22, 2026',
  body: `<p class="slide-subtitle">A 12-week tour of the releases that reshaped every Copilot surface.</p>`,
  notes: `Set the tone: this is a dense window. We'll move surface-by-surface (CLI → VS Code → cloud agent → github.com → models) and land on concrete things they can try this week. Audience assumption: everyone here already uses Copilot, so we skip the 101. No live Q&amp;A slide — invite interruptions throughout.`
});

slide(2, {
  section: 'Opening', type: 'list',
  title: 'Agenda',
  body: `<ol class="slide-list">
    <li><strong>Copilot CLI</strong> — GA, BYOK, <code>--remote</code>, <code>auto</code></li>
    <li><strong>Copilot in VS Code</strong> — weekly cadence, Autopilot, plugins, BYOK</li>
    <li><strong>Copilot cloud coding agent</strong> — rename + research/plan/branch-only</li>
    <li><strong>Copilot on github.com</strong> — agentic code review GA, PR surface, chat</li>
    <li><strong>Models &amp; platform</strong> — frontier refresh, LTS, plan changes, governance</li>
    <li><strong>Try it this week</strong></li>
  </ol>`,
  notes: `Five surfaces, one closing. The deliberate order: CLI first (shortest, most change per square inch), then VS Code (most features), cloud agent (biggest product pivot), github.com (where most humans see Copilot), models/platform (cross-cutting layer). No separate admin section — governance is inline and light.`
});

slide(3, {
  section: 'Opening', type: 'boxes',
  title: `What&#x27;s new at a glance`,
  body: `<div class="tool-grid">
    <div class="tool-card"><div class="tool-card-icon">💻</div><div class="tool-card-title">CLI went GA</div><div class="tool-card-body">Feb 25 — plus BYOK/local, <code>--remote</code>, and <code>auto</code>.</div></div>
    <div class="tool-card"><div class="tool-card-icon">🧩</div><div class="tool-card-title">VS Code weekly Stable</div><div class="tool-card-body">Mar 9 — Autopilot, Agent Plugins, built-in Copilot.</div></div>
    <div class="tool-card"><div class="tool-card-icon">☁️</div><div class="tool-card-title">Cloud coding agent → cloud agent</div><div class="tool-card-body">Apr 1 — stopped being PR-only.</div></div>
    <div class="tool-card"><div class="tool-card-icon">🔍</div><div class="tool-card-title">Code review agentic + GA</div><div class="tool-card-body">Mar 5 — all paid plans.</div></div>
    <div class="tool-card"><div class="tool-card-icon">🧠</div><div class="tool-card-title">Frontier refresh</div><div class="tool-card-body">Opus 4.6/4.7, Sonnet 4.6, GPT-5.3-Codex, 5.4, 5.4-mini, Gemini 3.1 Pro.</div></div>
    <div class="tool-card"><div class="tool-card-icon">⏸️</div><div class="tool-card-title">Plan pause &amp; tighter limits</div><div class="tool-card-body">Apr 10/20 — individuals.</div></div>
  </div>`,
  notes: `One slide, one elevator pitch. GitHub Spark is intentionally out of scope. Two directional themes: (1) every surface grew agentic autonomy + observability, (2) enterprise governance caught up. The last bullet is the uncomfortable note — individual plan economics tightened in the final week of the window.`
});

slide(4, {
  section: 'Copilot CLI', type: 'title-slide',
  title: 'Section 1 — Copilot CLI',
  body: `<p class="slide-subtitle">The terminal agent grew up.</p>`,
  notes: `Frame the CLI arc in one sentence: "CLI went GA in February, and by late April it runs with any model, anywhere, remotely steerable, with admin-visible metrics." Everything in this section is one more axis along which that statement got more true.`
});

slide(5, {
  section: 'Copilot CLI', type: 'single-point',
  title: `Copilot CLI is generally available`,
  body: `<div class="callout-wrap"><span class="date-callout">Feb 25, 2026</span></div>
  <p class="slide-body center">The terminal-native agent leaves public preview for all paid Copilot plans, bundling <strong>hundreds of improvements</strong> shipped since September 2025.</p>`,
  notes: `GA does not introduce a single feature — it promotes the whole preview surface. Plan gating: Pro, Pro+, Business, Enterprise. For Business/Enterprise, an admin has to enable CLI from the Policies page.`
});

slide(6, {
  section: 'Copilot CLI', type: 'boxes',
  title: 'What you get at GA',
  body: `<div class="tool-grid">
    <div class="tool-card"><div class="tool-card-icon">🎛️</div><div class="tool-card-title">Three modes</div><div class="tool-card-body">interactive · <code>/plan</code> (Shift+Tab) · autopilot</div></div>
    <div class="tool-card"><div class="tool-card-icon">🤝</div><div class="tool-card-title">Built-in sub-agents</div><div class="tool-card-body">Explore · Task · Code Review · Plan — runnable in parallel</div></div>
    <div class="tool-card"><div class="tool-card-icon">↩️</div><div class="tool-card-title">Review &amp; undo</div><div class="tool-card-body"><code>/diff</code>, <code>/review</code>, <code>Esc–Esc</code> rewind to any session snapshot</div></div>
    <div class="tool-card"><div class="tool-card-icon">♾️</div><div class="tool-card-title">Infinite sessions</div><div class="tool-card-body">auto-compaction at ~95% context; repo memory across sessions</div></div>
  </div>`,
  notes: `Catalog slide, trimmed to what matters. Extensibility (MCP, <code>/plugin install owner/repo</code>, .agent.md custom agents, pre/postToolUse hooks) and install surfaces (npm / Homebrew / WinGet / install script / Codespaces / Dev Containers on macOS, Linux, Windows) are in these notes — pull up if asked. Two least-obvious capabilities: (1) <code>&amp;</code> prefix delegates a prompt to the cloud agent (preview of section 3); (2) infinite sessions via auto-compaction means you don't restart mid-task. Demo: run <code>copilot</code> in a repo, try /plan → autopilot → /review before commit.`
});

slide(7, {
  section: 'Copilot CLI', type: 'single-point',
  title: 'BYOK, local models, and offline mode',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 7, 2026</span></div>
  <p class="slide-body center">Point the CLI at any <strong>OpenAI-compatible endpoint</strong>, Azure OpenAI, Anthropic, or a local runtime (Ollama, vLLM, Foundry Local) — and GitHub authentication becomes optional.</p>`,
  notes: `Bigger deal than it sounds. Before Apr 7 the CLI only talked to GitHub-hosted routing. Now you can air-gap it. Important guarantee from the changelog: <strong>no silent fallback</strong> — if your provider config is invalid, the CLI errors out rather than leaking context to GitHub-hosted infra.`
});

slide(8, {
  section: 'Copilot CLI', type: 'code-example',
  title: 'BYOK: environment-variable driven',
  body: `<div class="code-block"><span class="cmt"># Local Ollama</span>
<span class="kw">export</span> COPILOT_PROVIDER_BASE_URL=<span class="str">http://localhost:11434</span>
<span class="kw">export</span> COPILOT_MODEL=<span class="str">llama3.2</span>
<span class="fn">copilot</span>

<span class="cmt"># Fully air-gapped (offline + local)</span>
<span class="kw">export</span> COPILOT_PROVIDER_BASE_URL=<span class="str">http://localhost:11434</span>
<span class="kw">export</span> COPILOT_MODEL=<span class="str">llama3.2</span>
<span class="kw">export</span> COPILOT_OFFLINE=<span class="num">true</span>
<span class="fn">copilot</span></div>
  <p class="slide-body" style="font-size:26px"><code>COPILOT_PROVIDER_TYPE</code>: <code>openai</code> (default) | <code>azure</code> | <code>anthropic</code>. <code>COPILOT_OFFLINE=true</code> disables telemetry and blocks GitHub servers — but only guarantees isolation if your provider is also local.</p>`,
  notes: `Slots cleanly into direnv, shell profiles, container images. Models need tool-calling, streaming, ideally 128k+ context. Built-in sub-agents inherit the provider config. Cost: BYOK usage is billed by your chosen provider (CLI research doesn't state anything about Copilot request-quota treatment for CLI BYOK — don't claim that on stage).`
});

slide(9, {
  section: 'Copilot CLI', type: 'single-point',
  title: `<code>copilot --remote</code>: steer a session from a phone`,
  body: `<div class="callout-wrap"><span class="date-callout">Apr 13, 2026</span></div>
  <p class="slide-body center">The CLI prints a link and a QR code; a running session becomes a <strong>first-class thing on github.com</strong> and in the GitHub Mobile apps.</p>`,
  notes: `Mid-session you can send new messages, review/modify plans, switch between plan/interactive/autopilot, approve or deny permission prompts, and answer ask_user questions from a browser or phone. Public preview. This closes the loop with the cloud agent story — a local session now has a remote control surface without becoming a cloud session.`
});

slide(10, {
  section: 'Copilot CLI', type: 'single-point',
  title: `<code>auto</code> model selection GA in the CLI`,
  body: `<div class="callout-wrap"><span class="date-callout">Apr 17, 2026</span></div>
  <p class="slide-body center">Copilot picks the model per request and gives you a <strong>10% premium-request discount</strong> on paid plans.</p>`,
  notes: `<code>auto</code> was already GA in JetBrains (Mar 12); it lands in the CLI on Apr 17. Router picks among GPT-5.4, GPT-5.3-Codex, Sonnet 4.6, Haiku 4.5. You can still pin with /model or --model. Demo: switch models mid-session in the CLI with /model and show the same in VS Code's model picker.`
});

slide(11, {
  section: 'Copilot CLI', type: 'list',
  title: 'Admin observability: CLI enters the metrics API',
  body: `<ul class="slide-list">
    <li><strong>Feb 27</strong> — enterprise-level CLI activity</li>
    <li><strong>Mar 5</strong> — user-level CLI activity</li>
    <li><strong>Mar 17</strong> — organization-level CLI activity</li>
    <li><strong>Apr 2</strong> — per-user CLI activity in organization reports</li>
    <li><strong>Apr 10</strong> — CLI folded into <strong>top-level totals</strong> and <code>totals_by_feature</code> / <code>totals_by_language_feature</code> / <code>totals_by_model_feature</code></li>
  </ul>`,
  notes: `Keep tight — two minutes max. Important: from Apr 10 onward, any dashboard you had that measured "IDE usage" now reports combined IDE+CLI. If chargeback reports suddenly spiked on Apr 10, that's why. Light touch on enterprise/admin per audience preference.`
});

slide(12, {
  section: 'Copilot CLI', type: 'list',
  title: 'Also in the window',
  body: `<ul class="slide-list">
    <li><strong>Apr 1</strong> — <code>/fleet</code> runs multiple sub-agents in parallel (experimental blog post).</li>
    <li><strong>Apr 6</strong> — Rubber Duck: cross-family second-opinion review (experimental).</li>
    <li><strong>Apr 22</strong> — Microsoft <strong>C++ Language Server</strong> public preview for symbol-accurate intelligence.</li>
    <li><strong>Apr 20</strong> — Pro/Pro+/Student changes surface as warning notifications inside the CLI.</li>
  </ul>`,
  notes: `Tight roundup — the "what else shipped" slide. /fleet and Rubber Duck are /experimental — interesting to engineers but not production-bet. C++ LSP is the first native language-server integration for the CLI. The Apr 20 notification is the CLI's way of surfacing the plan-pause story we'll return to in section 5.`
});

slide(13, {
  section: 'Copilot CLI', type: 'recap',
  title: 'CLI recap',
  body: `<p class="slide-body">GA in February; by late April the CLI runs with <strong>any model</strong>, <strong>anywhere</strong>, is <strong>remotely steerable</strong>, and is <strong>visible to admins</strong> — with a 10% discount when you let it pick.</p>`,
  notes: `One-line summary for the audience walk-out. Transition: "the same 'agentic + observable + extensible' story plays out in VS Code, only with twice the slide count."`
});

slide(14, {
  section: 'Copilot in VS Code', type: 'title-slide',
  title: 'Section 2 — Copilot in VS Code',
  body: `<p class="slide-subtitle">From &#x201C;chat + agent mode&#x201D; to a fully agentic, multi-surface platform.</p>`,
  notes: `Eight stable releases shipped in this window: v1.110 (Feb monthly, released Mar 4) plus seven weekly releases v1.111–v1.117. Most change-per-week of any surface.`
});

slide(15, {
  section: 'Copilot in VS Code', type: 'single-point',
  title: 'VS Code Stable goes weekly',
  body: `<div class="callout-wrap"><span class="date-callout">Mar 9, 2026 — v1.111</span></div>
  <p class="slide-body center">v1.111 is the first weekly Stable release. Every Copilot-in-VS-Code feature after this ships under a <strong>weekly cadence</strong>.</p>`,
  notes: `Structural announcement that makes everything else make sense. Monthly cadence shipped v1.110 (the big "February" release dated Mar 4). After v1.111, each weekly release adds 3–6 focused items. Engineering scaffolding (test-plan pipelines, media-to-issue automation) enabled the shift.`
});

slide(16, {
  section: 'Copilot in VS Code', type: 'table',
  title: 'The three-level permissions picker (v1.111)',
  body: `<table class="slide-table">
    <thead><tr><th>Level</th><th>Behavior</th></tr></thead>
    <tbody>
      <tr><td><strong>Default Approvals</strong></td><td>Uses your configured approvals; tools that require approval prompt.</td></tr>
      <tr><td><strong>Bypass Approvals</strong></td><td>Auto-approves all tool calls, auto-retries on errors.</td></tr>
      <tr><td><strong>Autopilot</strong> (Preview)</td><td>Auto-approves, auto-retries, <strong>auto-answers questions</strong>, iterates until the agent calls <code>task_complete</code>.</td></tr>
    </tbody>
  </table>
  <p class="slide-body center" style="font-size:28px">Setting: <code>chat.autopilot.enabled</code> (off in Stable, on in Insiders). Bypass/Autopilot gate behind a first-run warning.</p>`,
  notes: `Autopilot is the first user-facing <strong>loop-termination contract</strong> in Copilot-in-VS-Code. The agent owns the "am I done?" decision via the dedicated task_complete tool. Demo: VS Code agent mode edit across 3 files in Autopilot and watch it call task_complete. Extended to Copilot CLI sessions in v1.112.`
});

slide(17, {
  section: 'Copilot in VS Code', type: 'boxes',
  title: 'Agent plugins (v1.110, Experimental)',
  body: `<div class="tool-grid">
    <div class="tool-card"><div class="tool-card-icon">📦</div><div class="tool-card-title">Prepackaged bundles</div><div class="tool-card-body">skills · commands · agents · Model Context Protocol (MCP) servers · hooks</div></div>
    <div class="tool-card"><div class="tool-card-icon">🛒</div><div class="tool-card-title">Installed from GitHub repos</div><div class="tool-card-body">Marketplaces: <code>copilot-plugins</code>, <code>awesome-copilot</code>. Add your own — including Claude-style (<code>anthropics/claude-code</code>).</div></div>
    <div class="tool-card"><div class="tool-card-icon">⚙️</div><div class="tool-card-title">Enable &amp; browse</div><div class="tool-card-body"><code>chat.plugins.enabled</code>; browse via <code>@agentPlugins</code> in Extensions view.</div></div>
    <div class="tool-card"><div class="tool-card-icon">🆕</div><div class="tool-card-title">v1.113 additions</div><div class="tool-card-body">Marketplace management UI + <code>vscode://chat-plugin/…</code> URL handlers.</div></div>
  </div>`,
  notes: `Extensibility headline of v1.110. For engineers: plugins are <em>just git repos</em>. Your team can publish an internal marketplace as a private repo and control rollout via <code>chat.plugins.marketplaces</code>. Org-managed setting.`
});

slide(18, {
  section: 'Copilot in VS Code', type: 'comparison',
  title: 'Edit Mode deprecated; Ask Mode becomes a custom agent',
  body: `<div class="comparison">
    <div class="comparison-col deprecated">
      <h3>Edit Mode — deprecated</h3>
      <p>Hidden by default (<code>chat.editMode.hidden</code>), removed at v1.125.</p>
      <p><em>"Agent mode now handles everything edit mode can do and more."</em></p>
    </div>
    <div class="comparison-col">
      <h3>Ask Mode — custom agent</h3>
      <p>Backed by a <strong>custom-agent definition</strong>. You no longer need a new session to switch between ask and agent mode.</p>
      <p><code>View edit agent</code> surfaces the declaration so you can fork it as a template.</p>
    </div>
  </div>`,
  notes: `Practical: stop teaching new joiners about Edit Mode. The mode-switch friction is the real UX win — ask mode now lives inside the same session as your agent work, not beside it.`
});

slide(19, {
  section: 'Copilot in VS Code', type: 'list',
  title: 'Smarter sessions (v1.110)',
  body: `<ul class="slide-list">
    <li><strong>Session memory</strong> — Plan-agent plans persist across turns and survive compaction.</li>
    <li><strong>Context compaction</strong> — auto at the window limit; manual with <code>/compact</code>, including steering: <code>/compact focus on the database schema decisions</code>.</li>
    <li><strong>Fork a chat session</strong> — <code>/fork</code>, or hover-a-request → <em>Fork Conversation</em> to branch from a checkpoint.</li>
    <li><strong>Explore subagent</strong> — Plan agent delegates codebase research to a read-only Explore subagent on fast models (Haiku 4.5, Gemini 3 Flash).</li>
  </ul>`,
  notes: `Call these the "session quality of life" group. The steerable /compact is the sleeper feature — lets you trim history without losing the decisions you care about.`
});

slide(20, {
  section: 'Copilot in VS Code', type: 'list',
  title: 'The security story (easy to conflate)',
  body: `<ol class="slide-list">
    <li><strong>Agent permissions</strong> (v1.111) — <em>who decides if a tool runs</em>.</li>
    <li><strong>Terminal sandboxing</strong> (improved v1.110) — <code>chat.tools.terminal.sandbox.*</code> with <code>allowTrustedDomains</code>.</li>
    <li><strong>MCP server sandboxing</strong> (v1.112) — per-<code>mcp.json</code> <code>"sandboxEnabled": true</code> on macOS/Linux.</li>
    <li><strong>Agent network filter</strong> (v1.116, group policy) — <code>chat.agent.allowedNetworkDomains</code> / <code>deniedNetworkDomains</code> for <code>fetch</code> and the integrated browser.</li>
  </ol>`,
  notes: `Four orthogonal concepts shipping in the same window. Easy to confuse on code-review. Light touch on (4) — group policy enterprise admins will want to know exists.`
});

slide(21, {
  section: 'Copilot in VS Code', type: 'list',
  title: 'Visibility &amp; debugging',
  body: `<ul class="slide-list">
    <li><strong>Agent Debug panel</strong> (v1.110, Preview) — chronological view of chat customization events, system prompts, tool calls; shows which prompt files, skills, hooks loaded.</li>
    <li><strong><code>/troubleshoot</code> skill</strong> (v1.112) — diagnose a stuck agent from inside chat.</li>
    <li><strong>Exportable JSONL logs</strong> (v1.112) — share a session for bug reports.</li>
    <li><strong>Debug previous sessions</strong> (v1.114) + <strong>persistent logs across restarts</strong> (v1.116).</li>
  </ul>`,
  notes: `Answer to the most common preview question: "why did the agent just do that?" Open via Command Palette → Developer: Open Agent Debug Panel, or the gear in Chat view → View Agent Logs.`
});

slide(22, {
  section: 'Copilot in VS Code', type: 'table',
  title: 'Extensibility, release by release',
  body: `<table class="slide-table">
    <thead><tr><th>Release</th><th>Shipped</th></tr></thead>
    <tbody>
      <tr><td><strong>v1.111</strong></td><td>Agent-scoped hooks (YAML frontmatter on <code>.agent.md</code>).</td></tr>
      <tr><td><strong>v1.112</strong></td><td>Sandboxed local Model Context Protocol (MCP) servers; monorepo-parent customization discovery; agent image &amp; binary file support.</td></tr>
      <tr><td><strong>v1.113</strong></td><td><strong>Chat Customizations editor</strong> — unified UI over instructions / prompts / agents / skills / hooks / MCP / plugins; nested subagents; thinking-effort submenus in the model picker; MCP in Copilot CLI &amp; Claude agents.</td></tr>
    </tbody>
  </table>`,
  notes: `Visual timeline of the "fill in the gaps" releases that made v1.110's extensibility surface usable. Chat Customizations editor (v1.113) is the highlight: before it, managing seven kinds of customization meant navigating seven settings/doc pages. MCP = Model Context Protocol, the open standard Copilot uses to talk to tool servers.`
});

slide(23, {
  section: 'Copilot in VS Code', type: 'single-point',
  title: 'Visual Studio Code Agents, the companion app',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 8, 2026 — v1.115</span></div>
  <p class="slide-body center">A standalone desktop app (<strong>Insiders-only, Preview</strong>) that lets you monitor and steer VS Code agent sessions <em>without the editor in the foreground</em>.</p>`,
  notes: `Think of it as the VS Code analogue to copilot --remote. Pair with the send_to_terminal tool (same release) that feeds commands into background terminals — keep long-running tasks going while you're away from the editor. Insiders-only for now.`
});

slide(24, {
  section: 'Copilot in VS Code', type: 'single-point',
  title: 'GitHub Copilot is now built into VS Code',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 15, 2026 — v1.116</span></div>
  <p class="slide-body center">No more extension install. Copilot ships as a <strong>built-in</strong>. The JS/TS Chat Features extension handles language-specific behaviors.</p>`,
  notes: `Practical consequence: new machines get Copilot the moment they open VS Code (subject to sign-in + plan). Same release adds tool confirmation <strong>carousel</strong> (batch multiple pending approvals), agent network filter group policy, and foreground-terminal support for send_to_terminal.`
});

slide(25, {
  section: 'Copilot in VS Code', type: 'single-point',
  title: 'BYOK for Copilot Business &amp; Enterprise',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 22, 2026 — v1.117</span></div>
  <p class="slide-body center">Teams reuse API keys for Anthropic, Gemini, OpenAI, OpenRouter, Azure, Ollama, Foundry Local. Usage is billed by your provider and <strong>doesn&#x27;t count against Copilot quotas</strong>. Policy enabled by default.</p>`,
  notes: `Mirrors the CLI BYOK story (Apr 7), six weeks later, in VS Code and gated for Business/Enterprise plans. Same day: incremental block-by-block chat rendering (Experimental) and Copilot CLI launchable from any terminal profile. BYOK policy is org-managed — default of "on" is the headline for admins.`
});

slide(26, {
  section: 'Copilot in VS Code', type: 'recap',
  title: 'VS Code recap',
  body: `<p class="slide-body">Weekly cadence → Autopilot → plugins + subagents + sandboxing → built-in Copilot → BYOK.<br/><br/>The platform no longer distinguishes <strong>&#x201C;chat&#x201D;</strong> from <strong>&#x201C;agent&#x201D;</strong>.</p>`,
  notes: `Transition: "Two of the VS Code releases this window — v1.110's & background delegation and v1.115's companion app — exist because of what happens in the cloud. That's section 3."`
});

slide(27, {
  section: 'Copilot cloud coding agent', type: 'title-slide',
  title: 'Section 3 — Copilot cloud coding agent',
  body: `<p class="slide-subtitle">The async, in-cloud agent that opens PRs while you&#x27;re asleep.</p>`,
  notes: `Shape: assign an issue (or mention @copilot, or delegate from VS / Raycast / Mobile / Jira) → agent spins up its own Actions-backed dev environment → investigates, edits, validates → opens (or doesn't open) a PR. Biggest product pivot of the window.`
});

slide(28, {
  section: 'Copilot cloud coding agent', type: 'single-point',
  title: 'Rename + research / plan / branch-only modes',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 1, 2026</span></div>
  <p class="slide-body center"><strong>&#x201C;Copilot coding agent&#x201D;</strong> → <strong>Copilot cloud agent</strong>. No longer PR-only: <strong>research</strong> (answer a question), <strong>implementation plan</strong> (approve before coding), <strong>branch-only</strong> (push without opening a PR), or the full PR workflow.</p>`,
  notes: `Single biggest conceptual shift. Before Apr 1, deliverable was always "a draft PR." After Apr 1, deliverable is whatever you asked for. Naming caveat: audit-log and usage-metrics fields still read <code>coding_agent</code> at window close — GitHub says schema will be updated "in the coming weeks." Demo: delegate an Issue and show the PR.`
});

slide(29, {
  section: 'Copilot cloud coding agent', type: 'diagram',
  title: 'Execution flow',
  body: `<div class="flow-container">
    <div class="flow-step">
      <div class="flow-step-title">Delegation surface</div>
      <div class="flow-step-desc">issue · PR · Agents tab · VS · Raycast · Mobile · Jira · REST</div>
    </div>
    <div class="flow-connector"></div>
    <div class="flow-step">
      <div class="flow-step-title">Copilot control plane</div>
      <div class="flow-step-desc">policy check · model routing · audit event</div>
    </div>
    <div class="flow-connector"></div>
    <div class="flow-step flow-highlight">
      <div class="flow-step-title">GitHub Actions runner</div>
      <div class="flow-step-desc">
        Linux default · Windows opt-in · self-hosted · larger<br/>
        › built-in: clone, start agent firewall<br/>
        › <code>.github/workflows/copilot-setup-steps.yml</code> (your setup)<br/>
        › agent loop: plan → tools → edits → subagents<br/>
        › validation (parallel): CodeQL, GHAD, secret scanning, Copilot code review<br/>
        › commit (signed, co-author = delegator) with trailer <code>Agent-Logs-Url: &lt;session log link&gt;</code>
      </div>
    </div>
    <div class="flow-connector"></div>
    <div class="flow-step">
      <div class="flow-step-title">push → optionally open draft PR</div>
    </div>
  </div>`,
  notes: `Walk top-to-bottom. The single most important box is <code>copilot-setup-steps.yml</code> — <strong>that</strong> is where you teach the agent to build your project. The job must be named <code>copilot-setup-steps</code> or the agent ignores the file.`
});

slide(30, {
  section: 'Copilot cloud coding agent', type: 'list',
  title: 'New delegation &amp; intake surfaces in the window',
  body: `<ul class="slide-list">
    <li><strong>Feb 17</strong> — Visual Studio 2026 (18.1.0+): <em>Send to Copilot Coding Agent</em> button.</li>
    <li><strong>Feb 17</strong> — Raycast (macOS/Windows): <em>Assign Issue to Copilot</em>, <em>Create Task</em>, <em>View Tasks</em>; Mar 20 adds live log streaming.</li>
    <li><strong>Mar 5</strong> — <strong>Jira Cloud</strong> via Rovo — public preview; Jira issues assigned to Copilot.</li>
    <li><strong>Feb 11 → Apr 8</strong> — GitHub Mobile: model picker, Live Activities, refreshed Copilot tab with native session logs, research/plan/branch-only on mobile.</li>
    <li><strong>Mar 24 / Apr 15</strong> — REST API: org repo access (preview) + enterprise policy endpoints.</li>
    <li><strong>Mar 30</strong> — <strong>Slack</strong> <code>@GitHub</code>: create issues (and sub-issues) from Slack with Copilot — intake surface that feeds the same agent workflow.</li>
  </ul>`,
  notes: `The agent stopped being a github.com-only feature this window. For an engineering team: VS button and Raycast are the two likely to show up on your desktop first. Slack is not a delegation surface per se — it's an intake surface that creates the issues you then assign to Copilot — but belongs in the same mental model.`
});

slide(31, {
  section: 'Copilot cloud coding agent', type: 'list',
  title: '<code>@copilot</code> on pull requests — three upgrades',
  body: `<ul class="slide-list">
    <li><strong>Mar 24</strong> — <code>@copilot</code> can make changes to <strong>any</strong> PR, not just agent-opened ones. Runs on the cloud agent; pushes commits to the existing branch. (Forks not supported.)</li>
    <li><strong>Mar 26</strong> — <code>@copilot Merge in main and resolve the conflicts</code> — canonical phrasing.</li>
    <li><strong>Apr 13</strong> — <strong>&#x201C;Fix with Copilot&#x201D;</strong> button on the merge-conflict page: three clicks, prepopulated comment, agent fixes, verifies build/tests, pushes.</li>
  </ul>`,
  notes: `PR-lifecycle trilogy. Teach your team <code>@copilot Fix the failing tests</code> and <code>@copilot Address this comment</code> as default shortcuts. Demo: "Fix with Copilot" here <em>and</em> "request Copilot code review" at the end of section 4 — keep separate to show different parts of the PR flow.`
});

slide(32, {
  section: 'Copilot cloud coding agent', type: 'list',
  title: 'Trust &amp; auditability',
  body: `<ul class="slide-list">
    <li><strong>Apr 3</strong> — <strong>Signed commits</strong>, unblocking the &#x201C;Require signed commits&#x201D; ruleset. Copilot is author, delegator is co-author.</li>
    <li><strong>Mar 20</strong> — <strong><code>Agent-Logs-Url</code> commit trailer</strong>: every agent commit links back to its session log.</li>
    <li><strong>Mar 19</strong> — Richer session logs: setup-step output, subagent activity (collapsed by default).</li>
    <li><strong>Mar 25</strong> — Per-user <code>used_copilot_coding_agent</code> flag in usage metrics; Apr 10 adds DAU/WAU/MAU aggregates.</li>
  </ul>`,
  notes: `The "can I actually let it commit in production?" slide. Answer in this window: "yes, with a paper trail." Blame → signed commit → commit trailer → session log → subagent activity → audit event agent_session.task with actor_is_agent.`
});

slide(33, {
  section: 'Copilot cloud coding agent', type: 'list',
  title: 'Performance &amp; quality',
  body: `<ul class="slide-list">
    <li><strong>Mar 17</strong> — <strong>Semantic code search tool</strong> added to the agent.</li>
    <li><strong>Mar 18</strong> — Configurable <strong>validation tools</strong> (CodeQL, GitHub Advisory Database (GHAD), secret scanning, Copilot code review) per repo.</li>
    <li><strong>Mar 19</strong> — Startup <strong>50% faster</strong>.</li>
    <li><strong>Mar 13</strong> — Opt-in: skip human approval for agent-triggered Actions workflows.</li>
    <li><strong>Apr 10</strong> — Validation tools run in <strong>parallel</strong> → 20% faster.</li>
  </ul>`,
  notes: `Run-of-the-mill "ops" slide. Self-reviewing PR story (Copilot code review baked into validation) means PRs arrive already commented on — saves reviewer time, adds noise if your team isn't used to it. Mar 13 opt-in flags for security-conscious teams: lets CCA-triggered workflows run without a human approval gate.`
});

slide(34, {
  section: 'Copilot cloud coding agent', type: 'table',
  title: 'Governance catches up — what admins gained, by layer',
  body: `<table class="slide-table">
    <thead><tr><th>Layer</th><th>Before</th><th>After</th></tr></thead>
    <tbody>
      <tr><td><strong>Runner OS</strong></td><td>Linux-only</td><td>Linux + Windows (Feb 18, via <code>runs-on</code> override)</td></tr>
      <tr><td><strong>Enterprise policy plane</strong></td><td>Fragmented settings</td><td><strong>Enterprise AI Controls / Agent Control Plane GA</strong> (Feb 26) — AI policies, audit, MCP registry, <code>.github/agents/*.md</code> push protection</td></tr>
      <tr><td><strong>Org defaults</strong></td><td>Enterprise-level only</td><td><strong>Org-level runner defaults + lockdown</strong> and <strong>org-level firewall</strong> (Apr 3)</td></tr>
      <tr><td><strong>Turn-on granularity</strong></td><td>All-or-nothing per enterprise</td><td><strong>Per-org via custom properties</strong> + three new REST endpoints (Apr 15)</td></tr>
    </tbody>
  </table>`,
  notes: `Light touch per audience preferences. One sentence: "Before this window, turning the agent on was all-or-nothing at the enterprise; after this window, admins can gate by custom property, default the runner, and lock the firewall at the org level." Feb 26 Agent Control Plane is the centerpiece — rest are refinements on top.`
});

slide(35, {
  section: 'Copilot cloud coding agent', type: 'recap',
  title: 'Cloud agent recap',
  body: `<p class="slide-body">The cloud agent stopped being a PR-only product, grew <strong>five new delegation surfaces</strong>, signs its commits, traces every commit to a session log, and is now <strong>governable per-org</strong>.</p>`,
  notes: `Transition: "Everything we just described has a github.com UI. That's where the rest of your team sees Copilot."`
});

slide(36, {
  section: 'Copilot on github.com', type: 'title-slide',
  title: 'Section 4 — Copilot on github.com',
  body: `<p class="slide-subtitle">Where most humans meet Copilot: PR pages, code review, chat.</p>`,
  notes: `Three storylines: (a) PR page became the primary place you <em>talk to</em> Copilot, (b) code review went agentic, (c) Claude and Codex joined as first-class agents alongside Copilot.`
});

slide(37, {
  section: 'Copilot on github.com', type: 'single-point',
  title: 'Copilot code review is agentic and GA',
  body: `<div class="callout-wrap"><span class="date-callout">Mar 5, 2026</span></div>
  <p class="slide-body center">Runs on an <strong>agentic tool-calling architecture</strong> backed by GitHub Actions; gathers broader repo context (code, directory structure, references) so feedback reflects how your changes fit the larger architecture. <strong>GA for Pro, Pro+, Business, and Enterprise.</strong></p>`,
  notes: `Two operational facts: (1) consumes free Actions minutes on GitHub-hosted runners; larger runners billed per-minute. (2) If Actions unavailable, reviews fall back to limited non-agentic review. Language-agnostic; excludes lockfiles, log files, SVGs. Demo: request Copilot code review on a PR — show tool-call trace in the review.`
});

slide(38, {
  section: 'Copilot on github.com', type: 'table',
  title: 'Code review telemetry (the April cascade)',
  body: `<table class="slide-table">
    <thead><tr><th>Date</th><th>New metric</th></tr></thead>
    <tbody>
      <tr><td><strong>Apr 6</strong></td><td><code>used_copilot_code_review_active</code> vs <code>_passive</code> per user</td></tr>
      <tr><td><strong>Apr 8</strong></td><td><code>total_merged_reviewed_by_copilot</code> + <code>median_minutes_to_merge_copilot_reviewed</code></td></tr>
      <tr><td><strong>Apr 22</strong></td><td>Daily/weekly/monthly <strong>active</strong> + <strong>passive</strong> CCR user aggregates</td></tr>
    </tbody>
  </table>
  <p class="slide-body center" style="font-size:28px">Active (assigned Copilot, re-requested, or applied a suggestion) always trumps passive on the same day.</p>`,
  notes: `Punchline: you can now separate "my team is <em>using</em> code review" from "code review ran because of a repo policy and no one engaged." Useful for rollout measurement. Light touch.`
});

slide(39, {
  section: 'Copilot on github.com', type: 'list',
  title: 'The PR page, piece by piece',
  body: `<ul class="slide-list">
    <li><strong>Feb 25</strong> — <strong>Generate PR titles</strong> from commit messages (GA on the web).</li>
    <li><strong>Mar 5</strong> — Per-comment <strong>model picker</strong> for <code>@copilot</code> in PR comments.</li>
    <li><strong>Mar 24</strong> — <code>@copilot</code> can change <strong>any</strong> PR.</li>
    <li><strong>Mar 26</strong> — <code>@copilot</code> resolves merge conflicts.</li>
    <li><strong>Apr 13</strong> — <strong>&#x201C;Fix with Copilot&#x201D;</strong> three-click button on conflict pages.</li>
    <li>Plus: Copilot code review runs as an agentic reviewer.</li>
  </ul>`,
  notes: `Consolidated PR page walkthrough — useful for "what changed" in one screenshot's worth. Note: model picker is still github.com-only and PR comments only (not PR review comments) as of Apr 22.`
});

slide(40, {
  section: 'Copilot on github.com', type: 'list',
  title: 'Copilot Chat on github.com',
  body: `<ul class="slide-list">
    <li><strong>Feb 4</strong> — Tool-call visualization + chat export (JSON/Markdown) + repo-attachment search.</li>
    <li><strong>Feb 25</strong> — Model-native <strong>web search</strong> inside chat.</li>
    <li><strong>Mar 11</strong> — <strong>Repo file-tree explorer</strong> inside chat (preview).</li>
  </ul>`,
  notes: `Chat on github.com quietly became a competitive surface to the IDE chat — particularly for cross-repo questions, where file-tree explorer and web search make it the better starting point. (Mar 30 Slack @GitHub integration is an adjacent intake surface, not a github.com chat feature — covered on Slide 30.)`
});

slide(41, {
  section: 'Copilot on github.com', type: 'single-point',
  title: 'Claude and Codex as first-class agents',
  body: `<div class="callout-wrap"><span class="date-callout">Feb 4 &amp; Feb 26, 2026</span></div>
  <p class="slide-body center">Claude (Anthropic) and Codex (OpenAI) join Copilot as agents assignable from the <strong>Assignees</strong> dropdown.<br/>Feb 4 → Pro+ and Enterprise; Feb 26 → Business and Pro. Apr 14 → per-session model picker for each agent.</p>`,
  notes: `Two points: (1) No additional subscription; included with your Copilot plan. Each session consumes one premium request during preview. (2) Assign an issue to multiple agents to compare approaches — a diff review UX that didn't exist before this window.`
});

slide(42, {
  section: 'Copilot on github.com', type: 'recap',
  title: 'github.com recap',
  body: `<p class="slide-body">The PR page is where you <strong>talk to</strong> Copilot now. Code review went agentic + GA. Chat got web search and a file-tree explorer. Claude and Codex are first-class agents.</p>`,
  notes: `Transition: "Every one of those UIs has a model behind it. The model lineup changed dramatically this window — and so did the pricing."`
});

slide(43, {
  section: 'Models & platform', type: 'title-slide',
  title: 'Section 5 — Models &amp; platform',
  body: `<p class="slide-subtitle">The cross-cutting layer: what&#x27;s under the model picker, what it costs, and who can use it.</p>`,
  notes: `Light touch on admin minutiae. Focus on the model refresh (what's new in the picker today) and the two pricing pivots (Auto discount, individual plan pause).`
});

slide(44, {
  section: 'Models & platform', type: 'table',
  title: 'Frontier model refresh',
  body: `<table class="slide-table">
    <thead><tr><th>Date</th><th>Model</th><th>Multiplier</th></tr></thead>
    <tbody>
      <tr><td>Feb 5</td><td><strong>Claude Opus 4.6</strong> (GA)</td><td>3×</td></tr>
      <tr><td>Feb 9</td><td><strong>GPT-5.3-Codex</strong> (GA)</td><td>1×</td></tr>
      <tr><td>Feb 17</td><td><strong>Claude Sonnet 4.6</strong> (GA)</td><td>1×</td></tr>
      <tr><td>Feb 19</td><td><strong>Gemini 3.1 Pro</strong> (public preview)</td><td>1×</td></tr>
      <tr><td>Mar 5</td><td><strong>GPT-5.4</strong> (GA)</td><td>1×</td></tr>
      <tr><td>Mar 17</td><td><strong>GPT-5.4 mini</strong> (GA)</td><td>0.33×</td></tr>
      <tr><td>Apr 16</td><td><strong>Claude Opus 4.7</strong> (GA)</td><td>7.5× (promo through Apr 30)</td></tr>
    </tbody>
  </table>
  <p class="slide-body center" style="font-size:26px">Deprecated in window: Claude 4.1, GPT-5, GPT-5.1-Codex family, Gemini 3 Pro; Sonnet 4 announced for May 1.</p>`,
  notes: `Close to a full generation refresh in 10 weeks. Practical picker-order: Opus 4.7 (hard agentic tasks), GPT-5.4 or Sonnet 4.6 (day-to-day), 5.4-mini or Haiku 4.5 (fast).`
});

slide(45, {
  section: 'Models & platform', type: 'single-point',
  title: `Auto model selection: GA in JetBrains &amp; CLI`,
  body: `<div class="callout-wrap"><span class="date-callout">Mar 12 · Apr 17, 2026</span></div>
  <p class="slide-body center">GitHub&#x27;s router picks the model per request; paid plans get <strong>10% off premium requests</strong>. Usage metrics resolve Auto back to the actual models used (Mar 20).</p>`,
  notes: `Discount is the quiet behavior lever: if you have no strong model preference, Auto is cheaper by default. Mar 20 metrics change matters for chargeback — Auto no longer shows up as a black-box row.`
});

slide(46, {
  section: 'Models & platform', type: 'single-point',
  title: 'GPT-5.3-Codex designated as the first LTS model',
  body: `<div class="callout-wrap"><span class="date-callout">Mar 18, 2026</span></div>
  <p class="slide-body center">Available for <strong>12 months</strong> from launch (through Feb 4, 2027) for Business and Enterprise; becomes the <strong>new base model</strong> on <strong>May 17, 2026</strong>, replacing GPT-4.1.</p>`,
  notes: `Two new ideas packed in: <strong>LTS model</strong> = a model GitHub commits to keeping available for 12 months. <strong>Base model</strong> = what Business/Enterprise gets when no other model is policy-enabled. GPT-4.1 remains force-enabled at 0× for now. If you manage a Copilot policy, this is the one slide you'll revisit.`
});

slide(47, {
  section: 'Models & platform', type: 'list',
  title: 'BYOK is now everywhere that matters',
  body: `<ul class="slide-list">
    <li><strong>Apr 7</strong> — Copilot <strong>CLI</strong>: OpenAI-compatible, Azure OpenAI, Anthropic, local (Ollama / vLLM / Foundry Local); offline mode.</li>
    <li><strong>Apr 2</strong> — Copilot <strong>SDK</strong> public preview with BYOK for OpenAI, Microsoft Foundry, Anthropic.</li>
    <li><strong>Apr 22</strong> — <strong>VS Code</strong> BYOK GA for Business &amp; Enterprise; billed by the provider, does not count against Copilot quotas.</li>
  </ul>`,
  notes: `The "Copilot is a front-end, not a model provider" slide. Three announcements, one theme. Demo suggestion (already placed in section 1): switch models in the CLI and in VS Code.`
});

slide(48, {
  section: 'Models & platform', type: 'single-point',
  title: 'Data residency (US+EU) and FedRAMP Moderate GA',
  body: `<div class="callout-wrap"><span class="date-callout">Apr 13, 2026</span></div>
  <p class="slide-body center">Data-resident routes requests entirely through US- or EU-regional (or FedRAMP-compliant) endpoints. Carries a <strong>+10% multiplier</strong> on top of the model&#x27;s normal multiplier.</p>`,
  notes: `Light touch. For regulated industries this is the unlock; for everyone else it's context. Pair with Feb 26's Enterprise AI Controls GA (agent control plane, audit-log actor_is_agent, MCP registry) — together they're the enterprise governance backbone now.`
});

slide(49, {
  section: 'Models & platform', type: 'list',
  title: 'The plan-pause for individuals',
  body: `<ul class="slide-list">
    <li><strong>Apr 10</strong> — New <strong>Pro trials paused</strong>; Opus 4.6 Fast retired from Pro+.</li>
    <li><strong>Apr 20</strong> — New sign-ups for <strong>Pro / Pro+ / Student paused</strong>; <strong>tighter individual rate limits</strong>; <strong>Opus models removed from Pro</strong>.</li>
    <li>Surfaced as warning notifications inside <strong>Copilot CLI and VS Code</strong>.</li>
  </ul>`,
  notes: `The uncomfortable slide. GitHub's stated reason is infrastructure strain and trial abuse. Audience is an internal team likely on Business or Enterprise — practical impact small. But contractors and new joiners in free-tier-land will feel it. Apr 20 also removed Opus from the Pro tier; Opus 4.7 launched Apr 16 was Pro+/Business/Enterprise only.`
});

slide(50, {
  section: 'Models & platform', type: 'recap',
  title: 'Models &amp; platform recap',
  body: `<p class="slide-body">A full frontier refresh, LTS commitments, Auto discount, BYOK everywhere, data residency + FedRAMP — and a <strong>sharp pull-back</strong> on the consumer growth funnel.</p>`,
  notes: `Transition into closing: "Across every surface, three arcs: more autonomy, more observability, more governance. Here's what to do on Monday."`
});

slide(51, {
  section: 'Closing', type: 'boxes',
  title: 'Cross-surface recap',
  body: `<div class="tool-grid">
    <div class="tool-card"><div class="tool-card-icon">🚀</div><div class="tool-card-title">Autonomy</div><div class="tool-card-body">Autopilot in VS Code · autopilot + <code>/fleet</code> in CLI · research/plan/branch-only in cloud agent</div></div>
    <div class="tool-card"><div class="tool-card-icon">🔭</div><div class="tool-card-title">Observability</div><div class="tool-card-body">Agent Debug panel · exportable JSONL logs · <code>Agent-Logs-Url</code> trailer · CLI in metrics API</div></div>
    <div class="tool-card"><div class="tool-card-icon">🔌</div><div class="tool-card-title">Extensibility</div><div class="tool-card-body">Agent plugins · MCP everywhere · custom agents · BYOK in CLI, SDK, VS Code</div></div>
    <div class="tool-card"><div class="tool-card-icon">🛡️</div><div class="tool-card-title">Governance</div><div class="tool-card-body">Enterprise AI Controls GA · signed commits · org firewall/runner · data residency + FedRAMP</div></div>
  </div>`,
  notes: `One slide, four arcs. The audience should be able to place any announcement from the deck into one of these four boxes — that's the mental model to walk out with.`
});

slide(52, {
  section: 'Closing', type: 'list',
  title: 'Try it this week',
  body: `<ol class="slide-list">
    <li><strong>Install the CLI:</strong> <code>brew install copilot-cli</code> (or <code>npm install -g @github/copilot</code>, or WinGet) — run <code>copilot</code> in a real repo; try <code>/plan</code> + <code>&amp;</code> background delegation.</li>
    <li><strong>Switch on Autopilot in VS Code Insiders</strong> for a throwaway branch; watch it call <code>task_complete</code>.</li>
    <li><strong>Delegate an issue</strong> to the cloud agent, then ask <code>@copilot</code> to fix a failing test on the resulting PR.</li>
    <li><strong>Request Copilot code review</strong> on your next PR (assign <code>@copilot</code> or <code>gh pr edit --add-reviewer @copilot</code>).</li>
    <li><strong>Try Auto</strong> (<code>/model auto</code> in the CLI, or the model picker in VS Code) for the 10% discount.</li>
    <li><strong>Configure <code>.github/workflows/copilot-setup-steps.yml</code></strong> in one of your repos so the cloud agent builds it correctly.</li>
  </ol>`,
  notes: `Keep concrete and short. Order is deliberately "easiest first." Items 3 and 4 are the two PR-flow demos; item 6 is the "unblock cloud agent in our codebase" action item. If anyone asks about BYOK, point them at Apr 22 VS Code BYOK (Business/Enterprise) or Apr 7 CLI BYOK.`
});

slide(53, {
  section: 'Closing', type: 'list',
  title: 'Resources',
  body: `<ul class="slide-list">
    <li><strong>GitHub Changelog</strong> — <code>github.blog/changelog</code> (primary source for every date in this deck).</li>
    <li><strong>VS Code release notes</strong> — <code>code.visualstudio.com/updates/v1_110</code> through <code>v1_117</code>.</li>
    <li><strong>Docs: billing &amp; requests</strong> — <code>docs.github.com/en/copilot/concepts/billing/copilot-requests</code>.</li>
    <li><strong>Docs: customize the agent environment</strong> — <code>docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment</code>.</li>
    <li><strong>Docs: CLI BYOK</strong> — <code>docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models</code>.</li>
  </ul>`,
  notes: `Final slide. Offer to share the deck and the research reports. Invite questions informally — we intentionally skipped a Q&amp;A slide.`
});

console.log('Wrote 53 slides to', outDir);
