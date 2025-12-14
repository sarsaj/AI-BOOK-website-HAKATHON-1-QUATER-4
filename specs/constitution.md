# Constitution for AI/Spec-Driven Book: Integrating AI with Humanoid Robotics

## Preamble
This constitution establishes the non-negotiable principles guiding the specification-driven development of this book project. The book, titled "Integrating AI with Humanoid Robotics: From Simulation to Action," is built as a Docusaurus-powered documentation site. It leverages Spec-Kit Plus for structured, evolvable specifications and Claude Code for AI-assisted code and content generation. These principles ensure consistency, quality, and scalability throughout the project's lifecycle, from initial specs to deployment and maintenance.

## Core Principles

### 1. Specification-Driven Approach
- All content, structure, and features must originate from explicit specifications created using Spec-Kit Plus.
- Specs are living Markdown documents stored in a `specs` directory, evolving through iterative refinement via slash commands like `/specify`, `/plan`, and `/tasks`.
- No content or code is added without a corresponding spec; this prevents "vibe coding" and ensures predictable outcomes.
- Specifications treat architecture history, prompt history, tests, and evaluations as first-class artifacts.

### 2. Technology Stack
- **Framework**: Docusaurus (latest stable version) as the primary static site generator for building the book as an interactive documentation site.
- **Deployment**: GitHub Pages for hosting, with automatic deployment via GitHub Actions on merges to the main branch.
- **AI Assistance**: Claude Code for generating code snippets, diagrams, and content drafts. OpenAI Agents SDK integration via Spec-Kit Plus for multi-agent workflows where applicable (e.g., content validation agents).
- **Additional Tools**:
    - Markdown for all content authoring.
    - YAML for configuration files (e.g., Docusaurus config).
    - Git for version control, with feature branches for each spec implementation.

**No deviations from this stack without amending this constitution.**

### 3. Content Structure and Style
- **Modular Organization**: The book is divided into modules as outlined in the initial project spec:
    - **Module 1**: The Robotic Nervous System (ROS 2)
    - **Module 2**: The Digital Twin (Gazebo & Unity)
    - **Module 3**: The AI-Robot Brain (NVIDIA Isaac™)
    - **Module 4**: Vision-Language-Action (VLA)
    - **Capstone Project**: The Autonomous Humanoid
- **Module Template**: Each module follows a consistent template: Introduction, Key Concepts, Tutorials/Examples, Code Snippets, and Exercises.
- **Writing Style**:
    - Clear, concise, and accessible to intermediate learners in AI and robotics.
    - Use active voice, avoid jargon without explanation.
    - Include diagrams, code blocks, and interactive elements (e.g., via Docusaurus plugins).
- **Inclusivity**: Content must be unbiased, accessible (e.g., alt text for images), and promote ethical AI practices in robotics.

### 4. Quality Assurance
- **Testing**:
    - Automated linting for Markdown and code snippets (e.g., using Prettier and ESLint).
    - Manual reviews for each spec implementation.
    - Integration tests for Docusaurus builds to ensure no broken links or rendering issues.
- **Evaluations**: Use Spec-Kit Plus's automated evaluations to assess content completeness, accuracy, and alignment with learning objectives.
- **Versioning**: Semantic versioning for releases (e.g., v1.0.0 for initial deployment).

### 5. Collaboration and Governance
- **Multi-Agent Integration**: Leverage Spec-Kit Plus for scalable multi-agent AI systems, including agents for research, content generation, and validation.
- **Amendments**: This constitution can only be amended via a dedicated spec proposal, reviewed and approved by project leads.
- **Ethical Guidelines**: All AI-generated content must be reviewed for accuracy and originality. Promote open-source principles; the project repository is public on GitHub.
