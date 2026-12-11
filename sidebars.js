/**
 * Medios public documentation sidebar (medios-lab/docs).
 * Top level is organized by reader: cluster operators, framework authors and
 * task authors. Inside each reader section, pages are grouped as tutorials,
 * how-to guides and explanation. Reference is shared by all readers.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  docsSidebar: [
    "overview",
    "quick-start",
    {
      "type": "category",
      "label": "Run a cluster",
      "items": [
        {
          "type": "category",
          "label": "How-to guides",
          "items": [
            "cluster/install",
            "cluster/docker",
            "cluster/build-from-source",
            "cluster/uninstall",
            "cluster/persistence",
            "cluster/leader-election",
            "cluster/upgrades",
            "cluster/maintenance",
            "cluster/gpus",
            "cluster/stores",
            "cluster/tls",
            "cluster/authentication",
            "cluster/authorization",
            "cluster/hardening"
          ]
        },
        {
          "type": "category",
          "label": "Explanation",
          "items": [
            "cluster/deployment-modes",
            "cluster/security",
            "cluster/networking"
          ]
        }
      ],
      "link": {
        "type": "doc",
        "id": "cluster/index"
      }
    },
    {
      "type": "category",
      "label": "Write a framework",
      "items": [
        {
          "type": "category",
          "label": "Tutorials",
          "items": [
            "frameworks/agents",
            "frameworks/writing-a-framework"
          ]
        },
        {
          "type": "category",
          "label": "How-to guides",
          "items": [
            "frameworks/sandboxes",
            "frameworks/ray-on-medios",
            "frameworks/go-sdk-examples"
          ]
        },
        {
          "type": "category",
          "label": "Explanation",
          "items": [
            "frameworks/architecture",
            "frameworks/offers",
            "frameworks/extending-resources",
            "frameworks/gang-admission",
            "frameworks/go-sdk"
          ]
        }
      ],
      "link": {
        "type": "doc",
        "id": "frameworks/index"
      }
    },
    {
      "type": "category",
      "label": "Write tasks",
      "items": [
        {
          "type": "category",
          "label": "Tutorials",
          "items": [
            "tasks/first-observed-task"
          ]
        },
        {
          "type": "category",
          "label": "How-to guides",
          "items": [
            "tasks/containers",
            "tasks/task-uris",
            "tasks/watch-for-nan",
            "tasks/token-budget"
          ]
        },
        {
          "type": "category",
          "label": "Explanation",
          "items": [
            "tasks/task-observers",
            "tasks/progress-and-stalls",
            "tasks/multi-agent-budget"
          ]
        }
      ],
      "link": {
        "type": "doc",
        "id": "tasks/index"
      }
    },
    {
      "type": "category",
      "label": "Reference",
      "items": [
        {
          "type": "category",
          "label": "CLI",
          "items": [
            "cli/controller",
            "cli/node",
            "cli/execute",
            "cli/helpers"
          ],
          "link": {
            "type": "doc",
            "id": "cli/index"
          }
        },
        {
          "type": "category",
          "label": "HTTP API",
          "items": [
            "api/openapi",
            "api/scheduler",
            "reference/scheduler-contract",
            "api/operator",
            "api/executor",
            "api/recordio",
            "reference/cpp-driver"
          ],
          "link": {
            "type": "doc",
            "id": "api/index"
          }
        },
        "reference/go-sdk-packages",
        "reference/task-fields",
        "reference/containerizers",
        "reference/task-lifecycle",
        "reference/finish-hooks",
        "reference/task-state-reasons",
        "reference/requirements",
        "reference/env-variables",
        "reference/metrics"
      ]
    },
    {
      "type": "category",
      "label": "Release Notes",
      "items": [
        "release-notes/v0.1.14"
      ]
    },
    "known-issues",
    "faq"
  ],
};

module.exports = sidebars;
