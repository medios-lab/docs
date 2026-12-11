# Medios Documentation (`medios-lab/docs`)

Public documentation site for [Medios](https://github.com/medios-lab/medios) and its reference Go SDK ([`medios-lab/medios-sdk-go`](https://github.com/medios-lab/medios-sdk-go)), built with Docusaurus 3 and offline local search.

## Local development

```sh
npm install
# generate the reference pages first; see "Reference pages built from medios-lab/medios"
npm start
```

## Lint and build

```sh
npm run lint:docs
npm run build
```

`npm run lint:docs` enforces:

- Every doc page carries valid `title` and `doc_type` (`concept`, `tutorial`, `how-to`, `reference`, `release-notes`) frontmatter.
- Every `sidebars.js` ID resolves to a Markdown file in `docs/` with no orphaned files.
- No internal decision-record numbers, issue numbers, private hostnames/IPs, internal project names, or deprecated upstream vocabulary appear in published product pages.

## Reference pages built from medios-lab/medios

The OpenAPI specs (`static/openapi/*.json`) and the controller, node and execute CLI references (`docs/cli/{controller,node,execute}.md`) are generated from a `medios-lab/medios` checkout and are not committed. CI checks out `medios-lab/medios` and generates them on every run; see `.github/workflows/ci.yml` for the ref it builds from. Edit the specs and daemon flags in `medios-lab/medios`, not here.

To build the site locally, generate them first from a local checkout:

```sh
node scripts/sync-sources.mjs --medios-dir <path to medios checkout>
node scripts/gen-cli-reference.mjs --medios-dir <path to medios checkout>
```

## Scope

This repository publishes **public product documentation only**:

- Platform concepts, installation, cluster operations, security, workloads, CLI reference, and HTTP API + OpenAPI specs (`medios-lab/medios`).
- Reference Go SDK documentation (`medios-lab/medios-sdk-go`).
- Design principles (`FAC3-*`), research papers, internal handoffs, and experimental SDKs are intentionally excluded from this site.
