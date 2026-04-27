# Build vs Buy Decision Model - AI Agent Skill

This repository contains an advanced **Agent Skill** designed to empower AI Coding Agents with a rigorous, multicriteria decision model for technology governance. It helps systematically evaluate whether to **Build, Buy, Rent, or Partner** for a specific technology initiative.

By installing this skill, your agent will natively adopt a strategic framework measuring:
- Strategic Value (SVS)
- Internal Capability (ICS)
- Technology Maturity (TMAS)
- Economic Attractiveness (EAS)
- Control, Compliance & Sovereignty (CCSS)
- Risk Exposure (RES)
- Flexibility & Reversibility (FRS)

Crucially, the skill embeds strict behavioral rules, structurally mandating the AI agent to query real-time external economic data, benchmark industry realities, and perform mathematical guardrail checks before formulating a final **Executive Decision Package**.

## Installation

This skill adheres to the [Vercel Labs Agent Skills framework](https://skills.sh), making it seamlessly, universally compatible with over 40+ leading AI Agent interfaces and IDEs.

To install this skill globally across all auto-detected agents on your machine, simply run:

```bash
npx skills add yannickhuchard/build_vs_buy
```

*(Note: If you are testing this locally on your hard drive before pushing to GitHub, you can use `npx skills add D:\development\build_vs_buy`)*

### Targeting Specific Agentic IDEs

If you want to inject the skill specifically into your preferred daily driver rather than across all tools, you can use the `-a` (agent) target flag.

Here are the installation commands for the primary ecosystems:

- **Antigravity:** `npx skills add yannickhuchard/build_vs_buy -a antigravity`
- **Claude Code:** `npx skills add yannickhuchard/build_vs_buy -a claude-code`
- **Codex:** `npx skills add yannickhuchard/build_vs_buy -a codex`
- **Cursor:** `npx skills add yannickhuchard/build_vs_buy -a cursor`
- **Gemini CLI:** `npx skills add yannickhuchard/build_vs_buy -a gemini-cli`
- **Mistral Vibe:** `npx skills add yannickhuchard/build_vs_buy -a mistral-vibe`
- **OpenCode:** `npx skills add yannickhuchard/build_vs_buy -a opencode`

## Usage

Once installed, simply prompt your Agent:
> *"Run the Build vs Buy decision model for our proposed new Cloud CRM platform. We are a medium-sized enterprise in France."*

The agent will seamlessly inject the skill into its context window, browse the web for real-time market/labor statistics, calculate the multidimensional utility score, cross-check mandatory regulatory/sovereignty rules, and deliver a comprehensive **Executive Summary**.

💡 **Pro Tip for Best Results:**
To maximize the accuracy of the mathematical scoring and the strategic decision, provide the Agent with as much contextual information as possible during your prompt. Upload any relevant business cases, Excel spreadsheets, architectural constraints, local talent strengths, known tech debt, or major upcoming milestones. The more context the AI has, the more precise and actionable the resulting Utility Scores will be!

### Example Output

When prompted with a scenario such as:
> *"As a 120-year old European bank, evaluate replacing our core banking system given we now have Agentic Coding."*

The Agent automatically searches market constraints (e.g., European DORA regulations, current legacy migration failure rates) and outputs a mathematically-backed decision package:

| Element | Description |
| :--- | :--- |
| **Primary Recommendation** | **BUILD** |
| **Secondary Recommendation** | **PARTNER** (With a joint-venture systems integrator) |
| **Utility Scores** | Build: 72.36 \| Partner: 64.29 \| Buy: 40.86 \| Rent: N/A |
| **Confidence Score** | **8.07** *(Moderate/Strong Preference for Build)* |
| **Dominant Drivers** | 1. `CCSS` (DORA mandates absolute control).<br>2. `ICS` (Agentic Coding neutralizes the technical talent barrier).<br>3. `SVS` (Core banking is the absolute market differentiator). |
| **Critical Risks** | Long-term operational maintenance (`IC5`) relies heavily on the reliability of AI agents in production environments. |
| **Reuse Recommendation** | **Yes (Mandatory)**: A progressive, modular build integrating established ledger microservices rather than a monolithic rebuild. |
| **Review Interval** | 6 Months (To reassess Agentic workflow velocity). |
| **Executive Summary** | Historically, a 120-year-old bank attempting to build a custom core banking suite would suffer timeline bloat (favoring a strict "Buy" strategy). However, 2026 market data indicates high failure rates with monolithic "Buy" migrations due to integration friction and DORA regulations. By introducing **Agentic Coding** into the equation, the most strategic and compliant approach flips mathematically to a modular **Build strategy** utilizing AI code generation to progressively replace legacy architecture while maintaining absolute data sovereignty. |

---

## Author & License

**Created By:** Yannick Huchard
- 🌐 [yannickhuchard.com](https://yannickhuchard.com)
- 💼 [LinkedIn Profile](https://linkedin.com/in/yhuchard)

*This skill is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.*
