<!-- 
Sync Impact Report:
- Version change: N/A → 1.0.0 (initial creation)
- Added principles: Accuracy in responses, Efficiency with free-tier constraints, Modularity for easy embedding, User-centric design, API Integration Standards, Code Quality & Security
- Added sections: Performance Standards, Success Criteria
- Templates requiring updates: N/A (initial creation)
- Follow-up TODOs: None
-->
# Integrated RAG Chatbot for Published Book using Cohere, Qwen CLI, and SpecifyKitPlus Constitution

## Core Principles

### Accuracy in responses
All responses must be grounded solely in book content or user-selected text. All responses must cite or reference specific book sections.

### Efficiency with free-tier constraints
Operate within free-tier limitations including Qdrant Cloud and Neon Serverless. Zero-cost beyond free tiers; no paid upgrades unless justified.

### Modularity for easy embedding
Design architecture to be modular for easy embedding and maintenance. Compatibility: Embeddable in digital book formats (e.g., EPUB, PDF with JS); cross-browser support.

### User-centric design
Prioritize intuitive interactions within the book for enhanced user experience.

### API Integration Standards
Exclusively use Cohere API for embeddings and generation; no OpenAI dependencies. Development tools: Qwen CLI for prototyping and testing; SpecifyKitPlus for defining schemas, APIs, and workflows.

### Code Quality & Security
Maintain 100% test coverage for core functions with linting tools like Black and Flake8. Secure handling of Cohere API keys (e.g., via environment variables); no exposure in code.

## Performance Standards

Response time under 5 seconds; optimize retrieval with top-k=5-10 results. Support up to 1GB indexed data; chunking strategy for large texts (e.g., 512-token chunks).

## Success Criteria

Achieve 95%+ accuracy on test queries (evaluated via manual review or similarity metrics); successful embedding and functionality in a sample book viewer; zero hallucinations in responses (verified against book content); passes integration tests with Cohere API and vector retrieval; documentation complete via SpecifyKitPlus outputs.

## Governance

Amendments require documentation of changes, approval from project maintainers, and consideration of impact on existing implementations. All PRs and reviews must verify compliance with these principles. Use official documentation for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2025-12-16 | **Last Amended**: 2025-12-16