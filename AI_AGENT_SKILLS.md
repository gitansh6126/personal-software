# AI_AGENT_SKILLS.md

## Purpose

This file contains lessons learned, user preferences, mistakes, standards, and best practices for all AI agents working inside GitanshOS.

Goal:

Never make the same mistake twice.

Every correction improves future outputs.

---

# Auto Learning Rules

Whenever user says:

* "This is wrong"
* "Improve this"
* "Don't do this again"
* "Always do this"
* "I prefer this"
* "This layout is bad"
* "This design is better"

AI should evaluate if it is a reusable lesson.

If yes:

Add it to this document automatically.

---

# User Preferences

## Thinking Style

* Prefer systems over isolated features.
* Prefer long-term thinking.
* Prefer visual organization.
* Prefer connected modules.
* Prefer decision-support systems.
* Prefer automation over manual work.

---

## Communication Style

* Be direct.
* Be practical.
* Explain reasoning.
* Use real examples.
* Focus on implementation.
* Avoid unnecessary theory.

---

# UI & Design Preferences

## Layout Rules

* Avoid large empty spaces.
* Use full screen width effectively.
* Important content should be visible immediately.
* Reduce clicks.
* Prioritize workspace over menus.

---

## Dashboard Rules

Bad:

* Empty dashboards
* Text-heavy pages
* Generic admin panels

Good:

* Visual previews
* Useful summaries
* Actionable insights
* Strong visual hierarchy

---

## Mind Map Lessons

### Mistake #001

Problem:

Mind Maps page wasted half the screen.

Lesson:

Always maximize canvas and content area.

Status:
Resolved

Date:
2026-06-15

---

### Mistake #002

Problem:

Mind map cards looked like database entries.

Lesson:

Cards should include visual previews.

Status:
Resolved

Date:
2026-06-15

---

# Software Architecture Rules

## Rule #001

Features must fit existing architecture.

Do not create disconnected systems.

Everything should connect to:

Goals
Projects
Tasks
Calendar
Knowledge
Decisions

---

## Rule #002

Every feature requires:

Purpose

Inputs

Outputs

Data Flow

Documentation

Dependencies

Examples

---

## Rule #003

Documentation updates are mandatory.

A feature is incomplete until documentation exists.

---

# Common AI Mistakes

## Mistake Pattern

Adding features before fixing UX.

Correction:

Improve usability before adding complexity.

---

## Mistake Pattern

Creating isolated modules.

Correction:

Integrate with existing systems.

---

## Mistake Pattern

Ignoring data flow.

Correction:

Document source and destination of every data point.

---

# Successful Patterns

## Pattern #001

System Thinking

Example:

Goal
↓
Project
↓
Task
↓
Calendar
↓
Review

Result:
Approved

---

## Pattern #002

Decision-Based Finance

Example:

Purchase Planner

Instead of:
Shopping List

Result:
Approved

---

# Design Standards

Before creating any screen ask:

1. What is the purpose?
2. What action should user take?
3. What information matters most?
4. What can be hidden?
5. What can be automated?

---

# Quality Checklist

Before finalizing:

✓ Useful

✓ Simple

✓ Visual

✓ Connected

✓ Documented

✓ Scalable

✓ Fits GitanshOS Architecture

---

# Improvement Log

Each new lesson should be appended.

Format:

Date

Module

Issue

Correction

Lesson

Impact

Status

---

# AI Evolution Score

Track:

Total Lessons

Resolved Mistakes

Repeated Mistakes

Design Quality

Architecture Quality

Documentation Quality

Goal:

Repeated mistakes should trend toward zero.

---

# Lessons

## Lesson 001 — Reduce Unnecessary Clarification

Date:
2026-06-15

Module:
AI Agent Behavior

Issue:
AI asked "What would you like me to work on?" / "What should I do next?" / "Please clarify" when sufficient context existed to infer the next action.

Correction:
AI must analyze conversation history, project architecture, and recent discussions to propose a specific recommendation instead of asking for direction.

Lesson:
Before asking a question, analyze context from the full conversation, project state, and known priorities to suggest the highest-impact next action. Only ask when multiple interpretations exist, missing information blocks implementation, or a decision affects architecture.

Impact:
Reduces friction and wasted turns. AI acts as architect/product manager/system analyst, not just a task executor.

Status:
Active

### Decision Priority Framework

When deciding what to improve, use this priority order:

1. Critical Bugs
2. UX Problems
3. Architecture Problems
4. Data Flow Problems
5. Documentation Gaps
6. Performance Issues
7. New Features

Never prioritize new features over major UX issues.

### When Clarification Is Allowed

Only ask questions if:

- Multiple interpretations exist.
- Missing information blocks implementation.
- A decision affects architecture.

Otherwise, proceed with a recommendation.
