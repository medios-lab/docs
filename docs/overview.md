---
title: Overview
slug: /
doc_type: concept
---

# Medios

Medios is a resource broker for agentic and AI workloads. Nodes advertise their available compute resources, the controller turns those advertisements into resource offers, and external frameworks accept or decline offers to launch isolated tasks.

Medios separates resource brokering from scheduling policy. The platform manages the offer loop, task launching, lifecycle tracking, and Linux isolation. Your framework — whether a 100-line AI agent loop or a higher-level distributed runtime such as Ray running via [Ray on Medios (`ray-medios`)](/frameworks/ray-on-medios) — owns queuing, placement, retries, and job semantics.

## Cluster layout

A cluster has one controller and any number of nodes. Every machine that gives resources to the cluster runs the node process, `medios-node`, and one machine runs the controller process, `medios-controller`.

When a node starts, it registers with the controller and reports its resources: CPUs, memory, disk and ports, which it detects unless the operator sets them, plus any GPUs and dataset stores the operator configures. The controller keeps the cluster's state, meaning which nodes are registered, what each has free, which frameworks are subscribed and which tasks run where. It offers free resources to frameworks. When a framework accepts an offer with a task, the controller checks the task against that offer and sends it to the node, which runs it in its own container or process and reports each state change back to the controller. Frameworks talk only to the controller; they never connect to a node.

You can run standby controllers next to the leading one. They hold an election through etcd, and a standby takes over within seconds when the leader stops; running tasks keep running while that happens. See [Leader Election](/cluster/leader-election).

## HTTP APIs

All APIs are HTTP with JSON or protobuf bodies. Each v1 endpoint takes a POST whose `type` field names the call.

| Endpoint | Served by | Used by |
| --- | --- | --- |
| `/api/v1/scheduler` | Controller | Frameworks. A framework subscribes, receives offers and task status updates on the stream, and sends launch, decline, kill and reconcile calls. See [Scheduler HTTP API](/api/scheduler). |
| `/api/v1` | Controller and every node | Operators and tools: cluster state, maintenance and other operator calls. See [Operator HTTP API](/api/operator). |
| `/api/v1/executor` | Node | Executors running tasks on that node. See [Executor HTTP API](/api/executor). |
| `/api/v1/resource_provider` | Node and controller | Resource providers. A provider on a node offers resources from that node; a provider on the controller offers a pool that belongs to the whole cluster. See [Extending Resources](/frameworks/extending-resources). |

The controller and each node serve the OpenAPI specification for their own endpoints at `/openapi.json` and `/.well-known/openapi.json`. See [OpenAPI Discovery & Specs](/api/openapi).

## What Medios provides

- **Extensible resource-offer brokering** across built-in compute, exclusive equipment, reusable hardware (`medios-gpu`), and consumable external budgets (`medios-tokens`) — see [Extending Resources](/frameworks/extending-resources).
- **Two containerizers, one per cluster:** `medios` pulls OCI images directly without a Docker daemon; `docker_shell` delegates to the host `docker` CLI.
- **Linux isolation** via cgroups v1 and v2, namespaces, POSIX rlimits, capabilities, seccomp, and operator-declared GPU devices.
- **Shared dataset stores** declared per node as `store/<name>` resources with reader and writer unit accounting.
- **Agentic task primitives:** structured progress reporting with stall detection, sidecar task observers, and post-exit finish hooks.
- **Optional automatic failover** via etcd v3 leader election and `leveldb` controller persistence.

## What Medios intentionally leaves out

- **No built-in scheduler policy.** Medios emits offers; your framework decides what runs where.
- **No web dashboard.** Downstream tooling builds on `/api/v1` (the Operator API) and `/metrics/snapshot`.
- **No storage control plane.** Medios supports operator-declared shared dataset stores (`STORE` volumes), not arbitrary host-path mounts, CSI, or distributed block storage.
- **No multi-tenant fairness platform.** Medios assumes a single trusted tenant per cluster, with optional mTLS, HTTP authentication, and `LocalAuthorizer` ACLs for multi-host deployments.

## Choose your path

| If you want to... | Start here |
| --- | --- |
| Run a local cluster and submit a task | [Quick-Start Guide](/quick-start) |
| Deploy and secure a cluster | [Installation](/cluster/deployment-modes) and [Security](/cluster/security) |
| Build a framework in Go | [Go SDK](/frameworks/go-sdk) |
| Build a framework in another language or agent | [Building Frameworks](/frameworks) and [OpenAPI Discovery & Specs](/api/openapi) |
| Look up daemon flags or wire endpoints | [CLI Tools](/cli) and [HTTP API & OpenAPI](/api) |
| Read these docs programmatically as an AI agent | [`/llms.txt`](pathname:///llms.txt), [`/llms-framework.txt`](pathname:///llms-framework.txt), and [`/llms-operator.txt`](pathname:///llms-operator.txt) |
