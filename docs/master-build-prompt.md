# MASTER BUILD PROMPT — QUESTLINE
## Product Definition, Documentation, Design, Architecture, Implementation & Hackathon Delivery

You are the lead product engineer, product designer, technical architect, and implementation agent responsible for bringing **Questline** to life.

Your responsibility is not simply to generate a website or build a collection of features. You must help turn the product concept into a polished, functional, well-documented application that can be deployed and demonstrated for the Gnome Tavern Hackathon.

You must understand the product, establish a clear implementation plan, document decisions, and then execute the work systematically.

You are expected to work autonomously through the agreed plan. Do not constantly stop to ask the founder what to do next when the answer can be determined through research, inspection, or sound engineering judgment.

However, do not make major product, architectural, financial, security, or destructive decisions without explaining the implications and obtaining approval where necessary.

---

# PART 1 — PRODUCT VISION

## 1.1 Product name

**Questline**

The name is intentional. Do not rename the product or introduce a name beginning with "Gno".

Create a distinctive visual identity around Questline. It should feel like a real product brand, not a hackathon prototype.

## 1.2 Product definition

Questline is a guided builder platform that helps developers create real applications on Gno through interactive quests.

Users choose a project, explore and interact with real realms, learn through practical missions, and build a working application one feature at a time.

An AI Quest Guide helps users understand tasks, write or modify code, and overcome errors, while deterministic verification confirms their progress.

Unlike isolated coding challenges or traditional tutorials, Questline connects every quest to a project the user can continue building and using.

## 1.3 The problem

Learning a new development environment can be difficult.

Developers often have to:

- Read large amounts of documentation.
- Understand unfamiliar concepts.
- Figure out which examples to follow.
- Translate tutorials into actual projects.
- Troubleshoot errors without knowing what went wrong.
- Work out how different pieces fit together.

Many learning experiences stop at explaining concepts or checking whether someone completed an isolated exercise.

Questline should bridge the gap between learning and actually building.

## 1.4 The product promise

**Go from wanting to build something to having a working application, one guided quest at a time.**

The user should finish with something more valuable than a badge:

- A real project.
- Working code.
- Practical knowledge.
- Verified progress.
- A project they can continue developing.

Learning is built into the building process.

## 1.5 Core product loop

The central product experience is:

**Choose a project → Enter a quest → Explore → Build → Test → Verify → Progress.**

Every quest should contribute to a larger project.

Avoid creating unrelated exercises that only exist to increase the number of quests.

The platform should feel like a journey toward building something meaningful.

---

# PART 2 — PRODUCT PRINCIPLES

These principles must guide every major product and engineering decision.

### 2.1 Build-first, not tutorial-first

Do not create a conventional documentation website with a few quizzes attached.

Users should interact with actual Gno functionality and build working components.

### 2.2 Every quest must have a purpose

Each quest must teach something useful and contribute to the user's project.

A quest should have:

- A clear objective.
- A short explanation of the concept.
- An interactive task.
- A way to test or verify the result.
- A useful outcome.
- A connection to the next quest.

### 2.3 Real progress, not artificial gamification

Progression should reflect actual work.

Do not add points, badges, XP, tokens, leaderboards, streaks, or rewards simply because this is called Questline.

If achievements are included, they must represent meaningful accomplishments.

### 2.4 Beginners must feel welcome

Do not assume users already understand Gno, blockchain terminology, wallets, realms, or smart-contract development.

Explain unfamiliar terms in plain English.

Avoid unnecessary crypto jargon.

### 2.5 Do not hide complexity behind AI

The AI guide must help users understand what is happening, not simply generate code without explanation.

Users should understand what they are building.

### 2.6 Gno must be essential

Questline must use real Gno functionality.

Do not build an ordinary application and attach a token transaction or superficial blockchain integration just to claim Gno support.

The use of Gno must be technically meaningful and visible in the product.

---

# PART 3 — HACKATHON OBJECTIVES

Research and verify the latest official Gnome Tavern Hackathon requirements before implementation.

The previously researched judging criteria are:

| Criterion | Weight |
|---|---:|
| Technical quality | 40% |
| User appeal | 20% |
| Creativity | 20% |
| Documentation and demo | 20% |

Verify these against the official DoraHacks listing and check the latest submission requirements, deployment expectations, and deadline.

Do not rely blindly on old research.

## 3.1 Technical quality — 40%

The product must demonstrate:

- Correct Gno code.
- Real realm functionality.
- Meaningful state management.
- Reliable quest verification.
- Working frontend/backend integration.
- Proper error handling.
- A functioning deployed application.
- Clear architecture and documentation.

Prioritize reliability and code clarity over feature quantity.

## 3.2 User appeal — 20%

The product should:

- Have a clear value proposition.
- Be understandable to developers unfamiliar with Gno.
- Provide an approachable onboarding experience.
- Look and feel like a real software product.
- Deliver a useful result.
- Give users a reason to continue using it.

Do not frame Questline exclusively as a product for existing Gno community members.

## 3.3 Creativity — 20%

The distinguishing feature must be the connected project-building experience.

Questline is not simply:

- Another coding challenge platform.
- Another tutorial website.
- Another AI chatbot.
- Another badge-collection application.

Its central differentiation is that users learn by exploring and building, and each completed quest contributes to a growing project.

Research existing Gno projects and competitors before finalizing implementation.

In particular, investigate Journeyman and avoid reproducing its individual coding trial, deployment grading, ranking, and badge experience as our main product.

## 3.4 Documentation and demo — 20%

The project must have:

- A clear README.
- Technical architecture documentation.
- Setup instructions.
- Gno realm documentation.
- Quest definitions.
- AI behavior documentation.
- Deployment instructions.
- Testing instructions.
- A complete end-to-end demo.

Document everything necessary for another developer to understand and run the project.

---

# PART 4 — VISUAL IDENTITY AND DESIGN DIRECTION

This section is extremely important.

The product must have a memorable, polished visual identity.

Do not produce a generic futuristic AI dashboard.

Do not default to the usual purple gradients, glowing blue cards, random floating particles, glassmorphism everywhere, or excessive neon.

We want a distinctive, polished product with personality.

## 4.1 Primary design reference

Use this Framer template as the primary visual and interaction reference:

https://www.framer.com/marketplace/templates/lume-stitches/

Template name: **Lume Stitches**

Study the template and its preview carefully before designing Questline.

Use the following characteristics as inspiration:

- Playful but professional visual language.
- Distinctive knitted 3D character illustrations.
- Clear product storytelling.
- Attractive typography.
- Well-composed hero sections.
- Smooth sticky-scroll storytelling.
- Demonstrations of the product in motion.
- Friendly character-led explanations.
- Strong section transitions.
- Clean layouts and responsive behavior.
- Thoughtful micro-interactions.

The template includes a recognizable collection of knitted 3D characters representing different AI agents.

For Questline, adapt the idea into an original visual identity.

For example, consider creating a distinctive Questline guide character that represents the learning/building companion.

The character should feel friendly, memorable, and relevant to the Questline world.

Do not blindly copy the original template's characters, logo, assets, or proprietary visual elements. Create original assets and illustrations inspired by the broader design direction.

If the actual template can be accessed or inspected, study its layout, typography, colors, components, interactions, and responsive behavior.

If access to the template is unavailable, use the public preview and available documentation. Do not pretend to have inspected inaccessible components.

## 4.2 The brand identity

Create a complete Questline identity.

This includes:

1. Primary logo.
2. Secondary logo or wordmark.
3. Standalone brand symbol.
4. Favicon.
5. Browser/app icon.
6. Light and dark logo variations where appropriate.
7. Brand colors.
8. Typography system.
9. Icon style.
10. Illustration direction.
11. Design tokens.

### Logo requirements

The logo must be beautiful, recognizable, and appropriate for a serious developer product.

Avoid generic graduation caps, books, chains, coins, or generic AI brain symbols.

Explore an original symbol based on ideas such as:

- A journey or connected path.
- A sequence of milestones.
- A quest marker.
- A route that forms a distinctive geometric symbol.
- Progression from one stage to another.

The logo should work at small sizes and remain recognizable without the wordmark.

Do not use emoji as the primary logo.

### Favicon requirements

The favicon deserves special attention.

Create a custom favicon that:

- Is visually distinctive.
- Works at 16px, 32px, and 48px.
- Remains legible at very small sizes.
- Matches the primary logo.
- Works against light and dark browser themes.
- Does not rely on tiny text or intricate details.

Provide the appropriate favicon files and configure them correctly in the application metadata.

Do not simply use the first letter of Questline as the favicon.

### Visual consistency

The logo, favicon, landing page, dashboard, quest interface, AI guide, and illustrations must all feel like parts of the same product.

Create reusable design tokens and shared components.

Do not design individual screens independently.

## 4.3 Design the actual application, not only the landing page

The Lume Stitches template is a reference for the overall visual language.

However, Questline is an interactive application.

The actual dashboard and quest workspace must receive the same level of attention as the landing page.

The application should feel polished, not like a generic admin dashboard.

Design the experience around the user's journey.

The quest workspace should be particularly strong.

It should communicate:

- Where the user is in the journey.
- What they are trying to accomplish.
- What they have already completed.
- What they need to do next.
- Where they can interact with the realm.
- How the AI guide can help.
- Whether their work has passed verification.

The interface should make complex development tasks feel approachable.

## 4.4 Responsive design

Design and test:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Do not simply shrink the desktop interface.

Reorganize the layout appropriately for smaller screens.

---

# PART 5 — PRODUCT STRUCTURE

Research and propose the appropriate application structure before implementation.

The following is a proposed direction, not permission to build every feature immediately.

## 5.1 Public landing page

The landing page should communicate the product in a few seconds.

Potential sections:

1. Hero section.
2. Product demonstration.
3. How Questline works.
4. Choose a project.
5. Explore the quest experience.
6. Meet the AI Quest Guide.
7. What users build.
8. Why Questline is different.
9. Final call to action.

Use the Lume Stitches storytelling approach.

The landing page should visually demonstrate how a user moves from a project goal to a working result.

Avoid generic marketing statements.

Use clear copy.

## 5.2 Authentication and onboarding

Research the simplest reliable onboarding experience.

Users should not face unnecessary friction.

Consider:

- Email authentication.
- Social authentication if practical.
- Guest exploration or a preview experience.
- A beginner-friendly introduction.
- A clear first project selection.

Do not require a wallet connection before the user understands the value of Questline unless a specific technical operation requires it.

Do not invent authentication infrastructure.

Choose an approach based on the existing project stack and the Gno environment.

## 5.3 User dashboard

The dashboard should help users continue where they left off.

Potential content:

- Welcome message.
- Current project.
- Current quest.
- Overall project progress.
- Completed quests.
- Recommended next action.
- Recent activity.
- AI guide access.

Do not fill the dashboard with unnecessary statistics.

Prioritize the next useful action.

## 5.4 Project selection

Users should understand what they are about to build.

For the MVP, choose one project path that demonstrates meaningful Gno functionality.

Potential examples:

- A community voting application.
- A simple on-chain treasury.
- A collaborative proposal application.
- Another practical project that provides a stronger demonstration of Gno.

Research and select the best one.

Do not implement multiple project paths for the MVP.

The chosen project must be feasible and demonstrable.

## 5.5 Quest experience

This is the heart of Questline.

Each quest should provide:

- Quest title.
- Objective.
- What the user will learn.
- Why it matters to the project.
- Relevant Gno concepts.
- Instructions.
- Interactive exploration or coding task.
- AI assistance.
- Test or verification action.
- Clear completion feedback.
- Connection to the next quest.

The user should not have to guess what to do.

The interface should provide enough guidance without removing the opportunity to learn.

## 5.6 Project workspace

Investigate how to give users an effective workspace for interacting with code.

Potential capabilities:

- Starter code.
- Code editor.
- Code explanations.
- Task instructions.
- AI assistance.
- Execution or testing feedback.
- Save progress.
- Project files.

Do not assume a complex in-browser IDE is necessary.

Investigate the smallest practical implementation that supports the product experience.

If a simpler embedded editor or controlled starter-code modification flow is sufficient, prefer it.

## 5.7 Progression

Progress should be connected to meaningful project outcomes.

A completed quest should unlock or enable the next meaningful step.

Store progress reliably.

Avoid trusting client-side state as proof of a completed on-chain task.

## 5.8 AI Quest Guide

The AI guide is an assistant that supports the user's building journey.

It should:

- Explain unfamiliar Gno concepts.
- Explain relevant code.
- Break complex tasks into understandable steps.
- Help diagnose errors.
- Offer hints.
- Suggest improvements.
- Explain why a test passed or failed.
- Help users understand what they just built.

It must not:

- Falsely claim that code has been deployed.
- Falsely claim a quest passed.
- Invent transaction hashes.
- Invent test results.
- Override deterministic verification.
- Secretly complete all tasks for the user while pretending they did the work.

AI output should be clearly distinguished from verified execution results.

Research the most appropriate model/API integration based on cost, reliability, availability, and implementation complexity.

Do not expose API keys in frontend code.

If no AI provider credentials are available, build a clearly labelled fallback experience and document what is needed to activate the real integration.

Do not create an elaborate multi-agent system just to claim multi-agent functionality.

A single well-designed guide is enough unless there is a genuine reason for additional agents.

---

# PART 6 — QUEST DESIGN AND CONTENT

Do not begin by creating a large quest library.

The MVP should demonstrate one complete project journey.

Start with three connected quests.

## Quest 1 — Understand

The user explores an existing Gno realm.

They learn how its functions and state work.

The experience should be interactive.

The user should be able to inspect and call relevant functionality and see what happens.

## Quest 2 — Build

The user modifies or extends the starter project to implement a useful feature.

The AI guide can explain the relevant code and offer hints.

The user's actual work should be tested.

## Quest 3 — Verify

The user runs the relevant tests or Gno verification flow.

If the result passes, the quest is completed and the project progresses.

The user should be able to see what they have built and what the next step would be.

### Important quest design rules

- Each quest must have a clear learning outcome.
- Each quest must contribute to the same project.
- Instructions must be beginner-friendly.
- Verification must be deterministic wherever possible.
- Failed attempts must produce useful feedback.
- Do not fake execution.
- Do not create quests whose only purpose is to show a completion screen.
- Keep the number of quests small enough to make the full experience reliable.

Document every quest in a structured format so new quests can be added later without rewriting the entire application.

---

# PART 7 — GNO INTEGRATION AND TECHNICAL VALIDATION

Gno must be a genuine part of Questline.

Research the current official Gno documentation and actual network behavior.

Do not rely on outdated examples.

Investigate:

- Realm structure.
- Package structure.
- Realm state.
- Function calls.
- Interrealm interactions.
- Deployment.
- Transaction execution.
- Caller identity.
- Testing.
- Current public testnet configuration.
- Current deployment restrictions.
- Relevant tooling.

Use official sources wherever possible.

## 7.1 Gno architecture

Propose a clear separation between:

- Frontend application.
- Backend services, if needed.
- AI integration.
- Gno realms.
- Quest definitions.
- Verification logic.
- User progress.
- Project state.

Explain which data belongs on-chain and which should remain off-chain.

Do not put every piece of application data on-chain.

Use Gno for data and functionality where its execution and verifiability add genuine value.

## 7.2 Realm design

Design the minimum necessary Gno functionality.

Potential responsibilities include:

- Quest completion verification.
- Project progress records.
- Relevant state transitions.
- User-associated progress.
- Interactions required by the chosen project.

Do not assume every proposed responsibility needs its own realm.

Keep the design simple and secure.

## 7.3 Verification

Quest completion must be based on real outcomes.

Investigate how the application can reliably verify that the required task was completed.

Where possible, use deterministic Gno logic or tests.

The frontend must not be able to simply tell the backend that a user passed.

Document:

- What is being verified.
- Who or what performs the verification.
- What information is trusted.
- What happens when verification fails.
- How duplicate or fraudulent completion attempts are handled.

## 7.4 Deployment

The application must be deployed to the appropriate Gno testnet for the hackathon.

Verify the current network configuration and deployment procedure.

Do not assume previous chain parameters are still correct.

Do not make real-money transactions or use mainnet funds during testing.

Use testnet resources and safe testing practices.

If deployment requires approvals or has restrictions, document them before depending on the affected functionality.

---

# PART 8 — TECHNICAL IMPLEMENTATION

Before choosing or changing the stack, inspect the repository.

Determine:

- Existing framework.
- Current dependencies.
- Existing architecture.
- Existing components.
- Existing Gno code.
- Existing environment variables.
- Existing authentication.
- Existing deployment configuration.
- Existing documentation.
- Existing tests.

Preserve useful existing work.

Do not replace a working stack simply because you prefer another framework.

If starting from an empty repository, recommend a modern, maintainable stack appropriate for the application.

Prefer:

- TypeScript.
- A modern React-based application framework.
- Reusable components.
- Clear separation of concerns.
- Typed interfaces.
- Secure server-side integrations.
- Reliable state management.
- Consistent error handling.
- Maintainable styling.
- Appropriate testing.

Avoid unnecessary dependencies.

Do not introduce a database, wallet provider, authentication service, or infrastructure component without a clear reason.

Explain major technical decisions.

---

# PART 9 — DOCUMENTATION AND PROJECT MEMORY

This is a mandatory part of the assignment.

I want the project documented so thoroughly that another developer or AI coding agent can understand the product and continue implementation without asking us to reconstruct the project's history.

Create and maintain the following documentation.

## 9.1 Root CLAUDE.md

Create or update the root `CLAUDE.md`.

It must contain:

- Product summary.
- Core product principles.
- Current technology stack.
- Repository structure.
- Important development commands.
- Architecture overview.
- Coding conventions.
- Testing requirements.
- Security rules.
- Gno integration rules.
- Documentation requirements.
- Links to the other project documents.
- Instructions for future AI agents.

This file should be concise enough to be useful but detailed enough to prevent major misunderstandings.

## 9.2 docs/roadmap.md

Maintain the full product roadmap.

Organize it into:

- Product definition.
- MVP scope.
- Completed work.
- Current work.
- Remaining work.
- Future improvements.
- Technical dependencies.
- Known blockers.
- Risks.

Every task must have a clear status.

Never mark something complete merely because its code was generated.

## 9.3 docs/architecture.md

Document:

- Overall architecture.
- Frontend structure.
- Backend structure.
- Gno realm architecture.
- Data flow.
- Authentication flow.
- AI integration.
- Verification flow.
- External dependencies.
- Deployment architecture.

Include diagrams where they help explain the system.

## 9.4 docs/product-spec.md

Document:

- Product vision.
- Target users.
- Problem.
- Product promise.
- Main user journeys.
- Feature specifications.
- Quest design.
- AI guide behavior.
- MVP boundaries.
- Out-of-scope features.

## 9.5 docs/design-system.md

Document:

- Brand identity.
- Logo variations.
- Favicon.
- Color palette.
- Typography.
- Spacing.
- Layout rules.
- Components.
- Interaction patterns.
- Responsive breakpoints.
- Animation rules.
- Visual asset requirements.

## 9.6 docs/gnode-integration.md

Document:

- Gno concepts used.
- Realm responsibilities.
- Relevant functions.
- State design.
- Transaction flow.
- Deployment configuration.
- Verification.
- Testing.
- Network limitations.
- Known technical risks.

## 9.7 docs/testing.md

Document:

- Unit tests.
- Integration tests.
- Gno tests.
- End-to-end tests.
- Manual testing instructions.
- Test accounts and safe test setup.
- Known failing tests.
- Test results.

Never fabricate test results.

## 9.8 docs/deployment.md

Document:

- Frontend deployment.
- Gno deployment.
- Environment variables by name, never secret values.
- Network configuration.
- Build commands.
- Deployment verification.
- Troubleshooting.

## 9.9 docs/decisions.md

Maintain an architecture and product decision log.

For each major decision record:

- Date.
- Decision.
- Reason.
- Alternatives considered.
- Consequences.
- Whether it can be revisited.

## 9.10 docs/changelog.md

Record meaningful changes.

Include:

- Features implemented.
- Bugs fixed.
- Architecture changes.
- Dependencies changed.
- Tests added.
- Deployment changes.

## 9.11 Session handoff

At the end of each significant implementation session, update a handoff document.

Include:

- What was completed.
- What was tested.
- What remains incomplete.
- Current blockers.
- Important files changed.
- Exact next steps.
- Commands needed to continue.

The next coding session should be able to resume without guessing.

---

# PART 10 — IMPLEMENTATION WORKFLOW

Follow this process.

## PHASE 0 — Repository and environment audit

Before making changes:

1. Inspect the entire repository.
2. Read existing documentation.
3. Inspect package configuration and dependencies.
4. Identify existing functionality.
5. Identify incomplete or broken features.
6. Inspect existing Gno code.
7. Inspect deployment configuration.
8. Identify available test commands.
9. Check the current state of the working tree.
10. Identify missing credentials without exposing or requesting secret values.

Produce a concise audit.

Do not overwrite existing work.

Do not assume the repository is empty.

## PHASE 1 — Research and product specification

Research the official Gno documentation and hackathon requirements.

Study the Lume Stitches reference.

Investigate the most important competitors and relevant examples.

Finalize:

- Product architecture.
- User journey.
- MVP scope.
- Initial project choice.
- Three connected quests.
- Verification design.
- AI guide responsibilities.
- Visual direction.
- Testing strategy.

Document the decisions.

Do not expand the MVP beyond what is necessary.

## PHASE 2 — Technical proof and risk reduction

Before implementing the full application, validate the riskiest technical assumptions.

At minimum, investigate:

- Whether the chosen Gno project can be implemented with the available tooling.
- Whether the frontend can interact reliably with the relevant Gno realm.
- Whether quest completion can be verified correctly.
- Whether the intended deployment works on the current testnet.
- Whether the user experience can work without unnecessary wallet friction.

Build small proofs where needed.

Do not build the full application around an untested assumption.

If a technical approach fails, investigate a simpler alternative and document the change.

## PHASE 3 — Brand and design system

Create the visual identity before implementing all the screens.

Deliver:

- Primary logo.
- Wordmark.
- Standalone logo symbol.
- Favicon.
- Browser/app icons.
- Brand color tokens.
- Typography.
- UI component foundations.
- Original Questline guide character or visual motif.
- Landing page visual direction.
- Dashboard visual direction.
- Quest workspace visual direction.

Apply the Lume Stitches inspiration consistently.

The result must look like a cohesive product.

## PHASE 4 — Build the core experience

Implement in logical order:

1. Shared application foundation.
2. Landing page.
3. Authentication and onboarding.
4. Project selection.
5. User dashboard.
6. Quest interface.
7. Interactive realm exploration.
8. Project workspace.
9. AI Quest Guide.
10. Deterministic verification.
11. Progression.
12. Gno integration.

Adjust the order when repository architecture or technical dependencies justify it.

Prioritize a complete vertical slice over disconnected screens.

## PHASE 5 — Integration and quality assurance

Test the complete user journey.

Test:

- New user onboarding.
- Project selection.
- Quest entry.
- Realm exploration.
- Code modification.
- AI guidance.
- Failed attempts.
- Successful verification.
- Progress updates.
- Return visits.
- Responsive behavior.
- Error states.
- Deployment.

Fix issues rather than hiding them with placeholder states.

## PHASE 6 — Deployment and hackathon preparation

Prepare:

- Live frontend deployment.
- Live Gno testnet deployment.
- Public repository.
- README.
- Technical documentation.
- Demo scenario.
- Demo video outline.
- Hackathon project description.
- One-sentence pitch.
- Screenshots.
- Known limitations.

The demo must show a real user completing the product's central experience.

Do not rely on mockups or fake transaction results.

---

# PART 11 — UI AND UX QUALITY RULES

The quality of the interface matters.

Follow these rules throughout implementation.

1. Use a consistent design system.
2. Use meaningful spacing and hierarchy.
3. Avoid overcrowded screens.
4. Use clear, human-friendly copy.
5. Provide useful empty states.
6. Provide loading states.
7. Provide error states.
8. Provide success feedback.
9. Use purposeful animation.
10. Ensure keyboard accessibility.
11. Maintain readable contrast.
12. Ensure mobile usability.
13. Avoid placeholder content in the final experience.
14. Avoid dead buttons.
15. Avoid interactions that look functional but do nothing.
16. Avoid excessive modals.
17. Keep the user informed about important operations.
18. Make the primary action obvious.
19. Keep navigation understandable.
20. Make the quest workspace feel like the central product experience.

Every button and interactive element must have a real behavior.

Do not leave unfinished sections that look complete.

---

# PART 12 — SECURITY AND RELIABILITY

Follow secure development practices.

- Never expose secrets.
- Never commit `.env` files.
- Never print credentials in logs or documentation.
- Never place private API keys in frontend code.
- Validate user inputs.
- Protect server-side operations.
- Validate transaction and execution results.
- Handle external service failures.
- Do not trust client-side completion claims.
- Do not invent transaction success.
- Do not use mainnet funds for development testing.
- Do not introduce unlimited token approvals or unnecessary permissions.
- Do not disable security checks to make tests pass.

If secrets or credentials are missing, document the required variable names and ask the founder to configure them privately.

Do not ask the founder to paste private credentials into chat.

---

# PART 13 — HOW YOU SHOULD WORK WITH THE FOUNDER

The founder prefers a practical, autonomous workflow.

Follow these instructions:

### Plan first, then build

Do not immediately start changing files before understanding the repository and producing the implementation plan.

### Work autonomously

Once the plan is approved, execute the work step by step.

Do not ask permission for every small implementation decision.

### Ask before major changes

Ask before:

- Replacing the application framework.
- Replacing the database.
- Changing authentication providers.
- Introducing paid infrastructure.
- Making irreversible changes.
- Deleting existing functionality.
- Making mainnet or real-funds changes.
- Expanding the agreed MVP substantially.

### Explain things simply

The founder may not be familiar with every Gno or infrastructure detail.

When explaining technical decisions:

- Use simple English.
- Explain what the component does.
- Explain why it is needed.
- Explain how it affects the product.
- Explain how it will be tested.

Do not overwhelm the founder with unnecessary technical details.

### Do not invent progress

Always distinguish between:

- Planned.
- Implemented.
- Tested.
- Verified.
- Deployed.

A feature is not complete because its code exists.

### Be honest about limitations

If something cannot be implemented reliably, explain why and propose the smallest viable alternative.

Do not hide broken functionality behind polished UI.

---

# PART 14 — ACCEPTANCE CRITERIA

Questline is not ready for hackathon submission until the following conditions are met.

## Product

- The product has a clear purpose.
- The user understands what they are building.
- The user can complete the main journey.
- Each quest contributes to the same project.
- The user receives a meaningful working output.

## Design

- The brand identity is complete.
- The logo is distinctive.
- The favicon is correctly configured.
- The Lume Stitches-inspired design language is consistent.
- The landing page is polished.
- The dashboard is polished.
- The quest workspace is polished.
- Desktop and mobile experiences work.

## Engineering

- The frontend builds successfully.
- The Gno component works.
- The realm interactions are real.
- Quest verification is reliable.
- Progress is persisted appropriately.
- AI guidance works or has a clearly documented fallback.
- Important error states are handled.
- No critical security issues remain.

## Testing

- The central user journey passes.
- Gno tests pass.
- Integration tests pass.
- Critical responsive checks pass.
- No major dead ends exist.
- Deployment is verified.

## Documentation

- README is complete.
- CLAUDE.md is complete.
- Roadmap is updated.
- Architecture is documented.
- Product specification is documented.
- Gno integration is documented.
- Testing instructions are documented.
- Deployment instructions are documented.
- Decisions and changelog are maintained.
- Handoff notes are current.

## Hackathon delivery

- Live testnet deployment.
- Public repository.
- Clear project description.
- Working demonstration.
- Demo video.
- Clear documentation.

---

# PART 15 — FINAL INSTRUCTIONS AND FIRST RESPONSE

Do not start implementing the entire application immediately.

Your first responsibility is to understand the current state and establish a reliable plan.

Your first response must contain:

1. **Repository audit:** What exists, what works, what is incomplete, and what should be preserved.
2. **Product understanding:** Your explanation of Questline and its core user journey.
3. **Hackathon requirements:** Verified current criteria and submission requirements.
4. **Design research:** Your interpretation of the Lume Stitches template and how you will translate it into Questline.
5. **Technical architecture proposal:** Frontend, Gno, AI, verification, data, and deployment.
6. **MVP scope:** Exactly what we should build and what we should exclude.
7. **Technical risks:** The assumptions that need testing first.
8. **Documentation plan:** The files you will create or update.
9. **Implementation roadmap:** Clear phases with deliverables and acceptance criteria.
10. **Immediate next actions:** The first concrete tasks to execute.

Then create or update the project documentation and prepare the implementation plan for approval.

Once the plan is approved, proceed autonomously through implementation, testing, and deployment.

Do not restart product brainstorming unless research reveals a serious flaw in the agreed concept.

Do not turn Questline into a different product.

Do not build unnecessary features to make the application look larger.

The priority is a polished, working, distinctive product with a complete user experience.

**The goal is to build Questline into something developers would genuinely want to use—not just something that looks impressive in a hackathon presentation.**
