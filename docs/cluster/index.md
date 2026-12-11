---
title: Cluster Operations
slug: /cluster
doc_type: concept
---

# Cluster Operations

Day-1 and Day-2 procedures for operating a Medios controller and node fleet.

## Operational guides

- [Persistence & Controller Restart](/cluster/persistence) — `in_memory` vs. `leveldb`, restart reconnection semantics, and registry backup/restore.
- [Leader Election (etcd)](/cluster/leader-election) — run standby controllers with automatic lease-based failover.
- [Upgrades & Rollback](/cluster/upgrades) — upgrade controller, node, and executor binaries safely.
- [Node Maintenance & Draining](/cluster/maintenance) — schedule maintenance windows, drain nodes, and control node allowlists.
- [Declaring GPUs & Hardware](/cluster/gpus) — configure operator-declared GPU units with `libmedios_gpu` or `docker_shell`.
- [Shared Dataset Stores](/cluster/stores) — declare shared `store/<name>` dataset resources with reader/writer units.
