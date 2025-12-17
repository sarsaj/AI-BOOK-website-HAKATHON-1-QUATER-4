---
id: 1
title: Create Project Constitution
stage: constitution
date: 2025-12-16
surface: agent
model: gpt-4
feature: none
branch: main
user: dell
command: /sp.constitution
labels: [constitution,specification,setup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - history/prompts/constitution/1-create-project-constitution.constitution.prompt.md
tests:
 - null
---

## Prompt

```
---
description: Create or update the project constitution from interactive or provided principle inputs, ensuring all dependent templates stay in sync
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution template at `.specify/memory/constitution.md`.
   - Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`.
   **IMPORTANT**: The user might require less or more principles than the ones used in the template. If a number is specified, respect that - follow the general template. You will update the doc accordingly.

2. Collect/derive values for placeholders:
   - If user input (conversation) supplies a value, use it.
   - Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
   - For governance dates: `RATIFICATION_DATE` is the original adoption date (if unknown ask or mark TODO), `LAST_AMENDED_DATE` is today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION` must increment according to semantic versioning rules:
     - MAJOR: Backward incompatible governance/principle removals or redefinitions.
     - MINOR: New principle/section added or materially expanded guidance.
     - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
   - If version bump type ambiguous, propose reasoning before finalizing.

3. Draft the updated constitution content:
   - Replace every placeholder with concrete text (no bracketed tokens left except intentionally retained template slots that the project has chosen not to define yet—explicitly justify any left).
   - Preserve heading hierarchy and comments can be removed once replaced unless they still add clarifying guidance.
   - Ensure each Principle section: succinct name line, paragraph (or bullet list) capturing non‑negotiable rules, explicit rationale if not obvious.
   - Ensure Governance section lists amendment procedure, versioning policy, and compliance review expectations.

4. Consistency propagation checklist (convert prior checklist into active validations):
   - Read `.specify/templates/plan-template.md` and ensure any "Constitution Check" or rules align with updated principles.
   - Read `.specify/templates/spec-template.md` for scope/requirements alignment—update if constitution adds/removes mandatory sections or constraints.
   - Read `.specify/templates/tasks-template.md` and ensure task categorization reflects new or removed principle-driven task types (e.g., observability, versioning, testing discipline).
   - Read each command file in `.specify/templates/commands/*.md` (including this one) to verify no outdated references (agent-specific names like CLAUDE only) remain when generic guidance is required.
   - Read any runtime guidance docs (e.g., `README.md`, `docs/quickstart.md`, or agent-specific guidance files if present). Update references to principles changed.

5. Produce a Sync Impact Report (prepend as an HTML comment at top of the constitution file after update):
   - Version change: old → new
   - List of modified principles (old title → new title if renamed)
   - Added sections
   - Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with file paths
   - Follow-up TODOs if any placeholders intentionally deferred.

6. Validation before final output:
   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, and free of vague language ("should" → replace with MUST/SHOULD rationale where appropriate).

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary to the user with:
   - New version and bump rationale.
   - Any files flagged for manual follow-up.
   - Suggested commit message (e.g., `docs: amend constitution to vX.Y.Z (principle additions + governance update)`).

Formatting & Style Requirements:

- Use Markdown headings exactly as in the template (do not demote/promote levels).
- Wrap long rationale lines to keep readability (<100 chars ideally) but do not hard enforce with awkward breaks.
- Keep a single blank line between sections.
- Avoid trailing whitespace.

If the user supplies partial updates (e.g., only one principle revision), still perform validation and version decision steps.

If critical info missing (e.g., ratification date truly unknown), insert `TODO(<FIELD_NAME>): explanation` and include in the Sync Impact Report under deferred items.

Do not create a new template; always operate on the existing `.specify/memory/constitution.md` file.

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.

/sp.constitution /sp.constitution
Project: Integrated RAG Chatbot for Published Book using Cohere, Qwen CLI, and SpecifyKitPlus
Core principles:

Accuracy in responses grounded solely in book content or user-selected text
Efficiency with free-tier constraints (Qdrant Cloud, Neon Serverless)
Modularity for easy embedding and maintenance
User-centric design for intuitive interactions within the book
Key standards:
All responses must cite or reference specific book sections
API integration: Exclusively use Cohere API for embeddings and generation; no OpenAI dependencies
Development tools: Qwen CLI for prototyping and testing; SpecifyKitPlus for defining schemas, APIs, and workflows
Code quality: 100% test coverage for core functions; linting with tools like Black and Flake8
Security: Secure handling of Cohere API keys (e.g., via environment variables); no exposure in code
Performance: Response time under 5 seconds; optimize retrieval with top-k=5-10 results
Constraints:
Tech stack: Cohere API, FastAPI, Neon Serverless Postgres, Qdrant Cloud Free Tier, Qwen CLI, SpecifyKitPlus
Book content handling: Support up to 1GB indexed data; chunking strategy for large texts (e.g., 512-token chunks)
Compatibility: Embeddable in digital book formats (e.g., EPUB, PDF with JS); cross-browser support
Budget: Zero-cost beyond free tiers; no paid upgrades unless justified
Success criteria:
95%+ accuracy on test queries (evaluated via manual review or similarity metrics)
Successful embedding and functionality in a sample book viewer
Zero hallucinations in responses (verified against book content)
Passes integration tests with Cohere API and vector retrieval
Documentation complete via SpecifyKitPlus outputs
```

## Response snapshot

Completed the project constitution for the Integrated RAG Chatbot for Published Book using Cohere, Qwen CLI, and SpecifyKitPlus. The constitution now includes all the specified principles:

1. Accuracy in responses - All responses must be grounded solely in book content or user-selected text
2. Efficiency with free-tier constraints - Operate within free-tier limitations
3. Modularity for easy embedding - Design architecture to be modular for easy embedding and maintenance
4. User-centric design - Prioritize intuitive interactions within the book
5. API Integration Standards - Exclusively use Cohere API for embeddings and generation
6. Code Quality & Security - Maintain 100% test coverage and secure handling of API keys

The constitution also includes sections on Performance Standards and Success Criteria based on your requirements. The file has been written to `.specify/memory/constitution.md` and includes a Sync Impact Report at the top.

## Outcome

- ✅ Impact: Created the project constitution with all specified principles
- 🧪 Tests: N/A for this documentation task
- 📁 Files: Updated .specify/memory/constitution.md with the complete constitution
- 🔁 Next prompts: Ready to proceed with project planning and implementation
- 🧠 Reflection: Successfully mapped user-provided principles to the constitution template

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin project planning based on the established principles