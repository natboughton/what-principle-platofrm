The WHAT Principle Tools Platform

Open index.html in a browser. Upload the entire folder to GoDaddy or another web host. Each dashboard includes local note saving, print/save PDF, download notes, and a starter WHAT-aligned coaching agent.

Files included:
- index.html
- what-alignment.html
- personal-network.html
- erie-transformation.html
- leadership.html
- teaming.html
- org-design.html
- recovery-amends.html
- life-alignment.html
- agent-prompt-library.html
- styles.css
- what-agent.js

Note: These agents run in the browser and use rule-based guidance. To create true AI agents, use the prompt library with a custom GPT or API integration trained on The WHAT Principle manuscript and dashboard frameworks.

Industry Benchmark data (added):
Every dashboard (except Personal Network, Recovery & Amends carve-outs, and the Prompt Library) now has an "Industry context" dropdown right under the nav bar, and an "Industry Benchmark" card above the coaching agent. Pick K-12 Education, Healthcare, Nonprofit, Corporate/Professional Services, or Trades & Hospitality once on any page, and it's remembered (via the browser's localStorage) across every tool on the site. The coaching agent also folds the relevant benchmark into its chat answers alongside the book alignment, so a question gets both "what the book says" and "how this compares to published research."

This is a static site with no backend, so there's no live data feed — the benchmark figures are a hand-curated dataset pulled from published third-party research (Gallup, McKinsey, Edelman, AMA, SAMHSA) and cited inline with source + year. To update or expand this data later:
- Open what-agent.js and find the BENCHMARKS constant near the top.
- Each industry has a small set of {stat, source} entries; add, edit, or add a new industry key the same way.
- TOOL_METRICS just below it controls which benchmark keys show up on which dashboard.
- Re-check every few months, since engagement/burnout/trust figures move year to year — there's no reminder built in.
