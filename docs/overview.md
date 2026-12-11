---
title: Overview
slug: /
doc_type: concept
---

# Medios

Medios is an open-source resource broker and task-execution system for agentic and AI workloads. It allows independently developed frameworks to share finite resources while retaining their own scheduling policies.

Medios has three core functions:

1. **Allocate resources.** Track available capacity and offer it to frameworks. Resources include compute, reusable equipment, and consumable budgets supplied by external resource providers.
2. **Execute tasks.** Validate task submissions against accepted offers, launch tasks on nodes, and enforce configured isolation.
3. **Track execution.** Maintain cluster and task state, deliver status updates to frameworks, and expose operational APIs.

Frameworks decide what work to run and which offers to accept. They own queuing, placement, retries, and application semantics. A framework may be a small agent-written scheduler or an integration with a distributed runtime such as [Ray](/frameworks/ray-on-medios).

A cluster consists of one active controller and one or more nodes. Nodes advertise resources and execute tasks. The controller manages resource offers, validates allocations, and tracks execution. Frameworks communicate with the controller through an HTTP API.

## Architecture

```mermaid
flowchart LR
    FW["Framework"]
    CTRL["medios-controller"]
    N1["medios-node"]
    N2["medios-node"]
    ETCD["etcd (optional)"]

    FW <-->|"offers, launches, status<br/>/api/v1/scheduler"| CTRL
    CTRL <-->|"resources, tasks, status"| N1
    CTRL <-->|"resources, tasks, status"| N2
    CTRL -.->|"leader election"| ETCD
```

Every machine that gives resources to the cluster runs the node process, `medios-node`. One machine runs the controller process, `medios-controller`.

When a node starts, it registers with the controller and reports its resources: CPUs, memory, disk and ports, which it detects unless the operator sets them, plus any GPUs and dataset stores the operator configures. The controller records which nodes are registered, what each has free, which frameworks are subscribed and which tasks run where.

The controller offers free resources to subscribed frameworks. A framework either declines an offer or accepts it with one or more tasks. The controller checks each task against the accepted offer and sends it to the node, which runs it in its own container or process and reports each state change back to the controller. The controller forwards those updates to the framework. Frameworks talk only to the controller; they never connect to a node.

Standby controllers can run next to the active one. They hold an election through etcd, and a standby takes over within seconds when the active controller stops; running tasks keep running during the switch. See [Leader Election](/cluster/leader-election).

### APIs

All APIs are HTTP with JSON or protobuf bodies. Each v1 endpoint takes a POST whose `type` field names the call.

| Endpoint | Served by | Used by |
| --- | --- | --- |
| [`/api/v1/scheduler`](/api/scheduler) | Controller | Frameworks: subscribe, receive offers and status updates, and send launch, decline, kill and reconcile calls. |
| [`/api/v1`](/api/operator) | Controller and every node | Operators and tools: cluster state, maintenance and other operator calls. |
| [`/api/v1/executor`](/api/executor) | Node | Executors running tasks on that node. |
| [`/api/v1/resource_provider`](/frameworks/extending-resources) | Node and controller | Resource providers. A provider on a node offers resources from that node; a provider on the controller offers a pool that belongs to the whole cluster. |

The controller and each node serve the OpenAPI specification for their own endpoints at `/openapi.json`. See [OpenAPI Discovery & Specs](/api/openapi).
