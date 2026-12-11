---
title: OpenAPI Discovery & Specs
doc_type: reference
---

# OpenAPI Discovery & Specs

Both Medios daemons embed an OpenAPI 3.1.0 specification in the binary and serve it with `Content-Type: application/openapi+json` at standard discovery paths. The specifications published on this site are built from the same source files in `medios-lab/medios`, so a daemon serves the specification for its own release. Releases up to and including `v0.1.14` embed a shorter specification that types each v1 call and event only by its `type` field.

In the published OpenAPI 3.1.0 specs, every v1 typed RPC union (`SchedulerCall`, `SchedulerEvent`, `ControllerCall`, `ControllerResponse`, `ControllerEvent`, `NodeCall`, `NodeResponse`, `ExecutorCall`, `ExecutorEvent`, `ResourceProviderCall`, `ResourceProviderEvent`) is modeled with discriminated `oneOf` ProtoJSON schemas, written by hand to match `include/medios/v1/**/*.proto`, with `additionalProperties: false` on protocol messages.

## Runtime discovery endpoints

Fetch the live specification directly from any running daemon:

```sh
curl -s http://<controller>:5050/openapi.json
curl -s http://<controller>:5050/.well-known/openapi.json

curl -s http://<node>:5051/openapi.json
curl -s http://<node>:5051/.well-known/openapi.json
```

## Published specifications

Download the static OpenAPI 3.1.0 specifications bundled with this documentation build:

- [Controller OpenAPI 3.1.0 JSON](pathname:///openapi/controller.openapi.json)
- [Node OpenAPI 3.1.0 JSON](pathname:///openapi/node.openapi.json)

## Building clients in any language

The v1 APIs use a typed `POST` envelope whose `type` field selects the logical call (for example `SUBSCRIBE`, `ACCEPT`, `DECLINE`, or `GET_STATE`). Use the OpenAPI specs to inspect routes, status codes, and headers, and pair them with [RecordIO Framing](/api/recordio) for the `SUBSCRIBE` event stream.

If you are writing a framework in Go, use the reference [Go SDK](/frameworks/go-sdk).

## What's next

- [Scheduler HTTP API](/api/scheduler)
- [Operator HTTP API](/api/operator)
- [RecordIO Framing](/api/recordio)
