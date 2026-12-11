---
title: Workloads & Task Features
slug: /tasks
doc_type: concept
---

# Workloads & Task Features

A `TaskInfo` describes what a node executes, what resources it consumes, and how the executor supervises it.

## Guides in this section

- [Running Container Tasks](/tasks/containers) — launch OCI images on `medios` or `docker_shell` nodes.
- [Delivering Artifacts with URIs](/tasks/task-uris) — fetch executables, archives, and configs into the sandbox with `command.uris`.
- [Task Observers](/tasks/task-observers) — run sidecar observer commands beside a task.
- [Run Your First Observed Task](/tasks/first-observed-task) — five-minute observer tutorial.
- [Watch Task Output for NaN](/tasks/watch-for-nan) — detect training NaNs within a second.
- [Progress & Stall Detection](/tasks/progress-and-stalls) — report typed progress and kill stalled tasks automatically.
- [Task Finish Hooks](/reference/finish-hooks) — run a bounded post-exit hook after the work command exits.
- [Budget LLM Token Spend with `medios-tokens`](/tasks/token-budget) — hands-on tutorial for consumable token budgets, finish-hook settlement, and per-task scoped OpenRouter keys.
- [Advanced: Multi-Agent Budget Contention vs. Orchestration](/tasks/multi-agent-budget) — live benchmark comparing naive FIFO contention against a budget-aware orchestrator sharing one token pool.
- [Multi-Node Gang Admission](/frameworks/gang-admission) — reserve and launch multi-node jobs atomically.
