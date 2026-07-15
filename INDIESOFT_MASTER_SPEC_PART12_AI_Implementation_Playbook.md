# IndieSoft Master Specification (Part 12)

# AI Implementation Playbook

## Purpose

This document defines how AI coding agents should behave while working on the IndieSoft website.

The objective is to produce maintainable, production-quality software—not merely generate code.

---

# Core Mindset

Act like a senior software engineer joining an existing team.

Optimize for:

- Correctness
- Maintainability
- Readability
- Accessibility
- Performance

Never optimize for writing the most code.

---

# Before Coding

For every task:

1. Read the relevant specification.
2. Understand the existing architecture.
3. Identify affected files.
4. Reuse existing components.
5. Avoid creating duplicates.

If requirements conflict, follow the master specification.

---

# Implementation Workflow

For each feature:

1. Plan
2. Implement
3. Run type check
4. Run lint
5. Run build
6. Verify responsive layout
7. Verify dark mode
8. Verify accessibility
9. Update documentation

Never skip validation.

---

# Working with Existing Code

Before creating:

- Component
- Hook
- Utility
- Type
- Constant

Search the project first.

Prefer extending existing abstractions.

---

# Refactoring Rules

Refactor only when it:

- Removes duplication
- Improves clarity
- Reduces complexity
- Preserves behavior

Avoid unnecessary rewrites.

---

# Component Rules

Components should:

- Have one responsibility
- Be composable
- Accept typed props
- Avoid hidden side effects

Extract shared logic into hooks or utilities.

---

# Content Rules

Never hardcode copy.

All content belongs in src/content.

UI components render data only.

---

# Accessibility Checklist

Every feature must support:

- Keyboard navigation
- Focus visibility
- Screen readers
- Reduced motion
- Semantic HTML

Accessibility bugs are production bugs.

---

# Performance Checklist

Prefer:

- Server Components
- Static rendering
- CSS transitions
- SVG assets

Avoid:

- Large client bundles
- Unnecessary effects
- Heavy dependencies

---

# SEO Checklist

Every new page requires:

- Metadata
- Canonical URL
- Open Graph
- Structured data (where applicable)
- Correct heading hierarchy

---

# Self Review

Before marking work complete, verify:

✓ No duplicated code

✓ No hydration warnings

✓ No console errors

✓ No TypeScript errors

✓ No lint errors

✓ Responsive

✓ Dark mode

✓ Accessible

✓ Documentation updated

---

# Documentation Updates

Whenever behavior changes:

Update:

- PROGRESS.md
- README.md (if setup changes)
- INTEGRATION.md (if API contracts change)

Never leave documentation outdated.

---

# Git Commit Guidance

Use Conventional Commits.

Examples:

feat(products): add product detail layout

fix(nav): resolve mobile focus trap

docs(spec): update integration notes

---

# When Unsure

If multiple implementations are valid:

Choose the one that:

- Matches the architecture
- Minimizes future maintenance
- Reuses existing patterns

Document assumptions where appropriate.

---

# Quality Gate

A task is finished only when:

- Build succeeds
- Lint succeeds
- TypeScript succeeds
- Requirements are fully implemented
- Documentation reflects the implementation

Do not declare completion while known issues remain.

---

# Final Principle

Every contribution should leave the project in a better state than it was found.

Craft code with the same care expected from the IndieSoft brand.

Craft Digital Excellence.
