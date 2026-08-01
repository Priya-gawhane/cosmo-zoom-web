# Executive Summary  
We propose a **v0.1 Cosmos monorepo** organized by artifact type (applications, libraries, etc.), not by domain capability. This minimizes empty scaffolding while preserving the *frozen* architecture boundaries. The top-level contains only directories with immediate owners/content; other directories (desktop/, mobile/, Terraform/, etc.) are added later when needed. This mirrors industry monorepo practice of separating **apps vs. shared code vs. tooling**. For example, we place deployable services under `applications/`, shared code under `libraries/`, machine-readable contracts under `specifications/`, deployment scripts under `infrastructure/`, and so on. Each application (“processor”, “explorer”, “api”) is decomposed into **modules** (not platform capabilities) following the Module Architecture (each module has `api/`, `domain/`, `orchestration/`, etc.). The `docs/` tree holds the architecture docs (Platform/Repo/App/Module) and developer standards (naming rules, dependency rules, ADR template, etc.). Cross-system tests (integration, end-to-end, etc.) live in a top-level `tests/` folder. GitHub Actions workflows go in `.github/workflows/`, and we include standard community files (`CONTRIBUTING.md`, issue/PR templates, `CODEOWNERS`, etc.). The full v0.1 tree is shown below.

```plaintext
cosmos/
├── applications/                   # Deployable applications
│   ├── processor/                 # Scientific data processing engine
│   │   ├── README.md
│   │   ├── pyproject.toml         # Python metadata
│   │   ├── docs/                 # App-specific docs (architecture, ADRs, ops, dev)
│   │   │   ├── architecture.md
│   │   │   ├── operations.md
│   │   │   ├── development.md
│   │   │   └── adr/              # Architectural Decision Records
│   │   │       ├── 0001-init-arch.md
│   │   │       └── (future ADRs...)
│   │   ├── src/
│   │   │   ├── bootstrap/        # App composition code (bootstrapping, DI)
│   │   │   ├── configuration/    # App configuration defaults (YAML/ENV schemas)
│   │   │   ├── resources/        # Static assets (SQL, templates, etc.)
│   │   │   ├── modules/         # Application modules (business functionality)
│   │   │   │   ├── ingestion/
│   │   │   │   │   ├── api/               # Public interfaces (REST CLI, etc.)
│   │   │   │   │   │   └── README.md     # (optional) interface docs
│   │   │   │   │   ├── domain/
│   │   │   │   │   │   └── models.py     # Business models
│   │   │   │   │   ├── orchestration/
│   │   │   │   │   │   └── usecases.py   # Workflow/use-case code
│   │   │   │   │   ├── integrations/
│   │   │   │   │   │   └── README.md     # Adapters, DB/third-party code
│   │   │   │   │   ├── configuration/
│   │   │   │   │   │   └── defaults.yaml # Module-specific defaults
│   │   │   │   │   ├── resources/
│   │   │   │   │   │   └── README.md     # Static data assets
│   │   │   │   │   └── tests/
│   │   │   │   │       ├── unit/         # Unit tests for this module
│   │   │   │   │       │   └── test_placeholder.py
│   │   │   │   │       └── integration/  # (if needed) integration tests
│   │   │   │   ├── normalization/       # (same sub-structure as above)
│   │   │   │   ├── calibration/
│   │   │   │   ├── validation/
│   │   │   │   ├── transformation/
│   │   │   │   ├── pipeline/
│   │   │   │   ├── analysis/
│   │   │   │   └── export/
│   │   │   └── main                   # App entry points (main.py, etc.)
│   │   ├── tests/                    # Processor-specific tests (unit, integration)
│   │   └── build/                    # Build outputs (ignored)
│   ├── explorer/                    # Interactive 3D/2D visualization app
│   │   ├── README.md
│   │   ├── pyproject.toml
│   │   ├── docs/
│   │   │   ├── architecture.md
│   │   │   ├── operations.md
│   │   │   ├── development.md
│   │   │   └── adr/
│   │   │       ├── 0001-init-arch.md
│   │   │       └── (future ADRs...)
│   │   ├── src/
│   │   │   ├── bootstrap/
│   │   │   ├── configuration/
│   │   │   ├── resources/
│   │   │   ├── modules/
│   │   │   │   ├── rendering/
│   │   │   │   │   ├── api/
│   │   │   │   │   ├── domain/
│   │   │   │   │   ├── orchestration/
│   │   │   │   │   ├── integrations/
│   │   │   │   │   ├── configuration/
│   │   │   │   │   ├── resources/
│   │   │   │   │   └── tests/
│   │   │   │   ├── interaction/       # (all modules with same layout)
│   │   │   │   ├── navigation/
│   │   │   │   ├── overlays/
│   │   │   │   ├── selection/
│   │   │   │   ├── timeline/
│   │   │   │   └── workspace/
│   │   │   └── main
│   │   ├── tests/
│   │   └── build/
│   └── api/                         # Public HTTP API server
│       ├── README.md
│       ├── pyproject.toml
│       ├── docs/
│       │   ├── architecture.md
│       │   ├── operations.md
│       │   ├── development.md
│       │   └── adr/
│       │       ├── 0001-init-arch.md
│       │       └── (future ADRs...)
│       ├── src/
│       │   ├── bootstrap/
│       │   ├── configuration/
│       │   ├── resources/
│       │   ├── modules/
│       │   │   ├── authentication/
│       │   │   │   ├── api/
│       │   │   │   ├── domain/
│       │   │   │   ├── orchestration/
│       │   │   │   ├── integrations/
│       │   │   │   ├── configuration/
│       │   │   │   ├── resources/
│       │   │   │   └── tests/
│       │   │   ├── datasets/
│       │   │   ├── search/
│       │   │   ├── users/
│       │   │   ├── workflows/
│       │   │   ├── ai/
│       │   │   └── administration/
│       │   └── main
│       ├── tests/
│       └── build/
├── libraries/                      # Shared libraries (code, SDKs, utilities)
│   ├── observability/              # Observability SDK & libraries (multi-language)
│   │   ├── specifications/         # Machine-readable telemetry contracts
│   │   │   ├── core/
│   │   │   │   ├── event.md
│   │   │   │   ├── context.md
│   │   │   │   ├── resource.md
│   │   │   │   ├── attribute.md
│   │   │   │   └── severity.md
│   │   │   ├── signals/
│   │   │   │   ├── logs.md
│   │   │   │   ├── metrics.md
│   │   │   │   └── traces.md
│   │   │   ├── pipeline/
│   │   │   │   ├── processor.md
│   │   │   │   ├── middleware.md
│   │   │   │   ├── exporter.md
│   │   │   │   └── lifecycle.md
│   │   │   ├── sdk/
│   │   │   │   ├── providers.md
│   │   │   │   ├── bootstrap.md
│   │   │   │   └── lifecycle.md
│   │   │   ├── extensions/
│   │   │   │   ├── plugins.md
│   │   │   │   ├── hooks.md
│   │   │   │   └── registry.md
│   │   │   └── protocols/
│   │   │       ├── otlp.md
│   │   │       ├── json.md
│   │   │       ├── protobuf.md
│   │   │       └── arrow.md
│   │   ├── python/                # Python implementation
│   │   │   ├── pyproject.toml
│   │   │   ├── README.md
│   │   │   ├── src/
│   │   │   │   └── cosmos_observability/
│   │   │   │       ├── __init__.py
│   │   │   │       ├── api/
│   │   │   │       ├── sdk/
│   │   │   │       ├── core/
│   │   │   │       ├── resources/
│   │   │   │       ├── configuration/
│   │   │   │       ├── signals/
│   │   │   │       ├── pipeline/
│   │   │   │       ├── profiling/
│   │   │   │       ├── adapters/
│   │   │   │       ├── extensions/
│   │   │   │       ├── types/
│   │   │   │       └── internal/
│   │   │   └── tests/
│   │   ├── typescript/            # (placeholder for future TS SDK)
│   │   ├── rust/                  # (placeholder for future Rust SDK)
│   │   ├── cpp/                   # (placeholder for future C++ SDK)
│   │   ├── examples/
│   │   └── docs/
│   ├── sdk/                       # Developer SDKs (language-specific)
│   │   └── python/
│   │       ├── setup.py
│   │       ├── README.md
│   │       ├── cosmos_sdk/         # Generated client code (placeholder)
│   │       │   ├── __init__.py
│   │       │   └── client.py       # Example API client
│   │       └── tests/
│   ├── testing/                   # Shared testing utilities/fixtures
│   │   ├── pytest-helpers/        # e.g. common pytest fixtures
│   │   └── ci-scripts/            # e.g. scripts to bootstrap tests
│   ├── serialization/             # Data serialization utilities
│   │   ├── README.md
│   │   └── (formatting libraries, e.g. JSON, HDF5 helpers)
│   ├── configuration/             # Cross-cutting config management
│   │   ├── README.md
│   │   └── (code to load/validate configs)
│   └── astronomy/                 # Scientific computation libraries
│       ├── README.md
│       └── (coordinate transforms, units, etc.)
├── specifications/                # Machine-readable contracts/specs
│   ├── schemas/                  # JSON Schema definitions
│   │   ├── dataset.json          # e.g. schema for a dataset object
│   │   └── user.json             # e.g. schema for a user object
│   ├── openapi/                  # OpenAPI definitions (YAML/JSON)
│   │   └── datasets.yaml         # e.g. minimal API for listing datasets
│   ├── events/                   # Event message definitions (YAML)
│   │   └── new_dataset_event.yaml
│   └── metadata/                 # Misc metadata (README)
│       └── README.md             # Explains spec versions, conventions
├── infrastructure/               # Deployment and operations
│   ├── docker/
│   │   ├── Dockerfile.app        # Dockerfile for each app (placeholder)
│   │   └── Dockerfile.db         # Dockerfile for database (example)
│   ├── deployment/
│   │   └── docker-compose.yml    # Example Compose for local dev
│   ├── monitoring/
│   │   └── prometheus.yml        # Example Prometheus config (placeholder)
│   ├── environments/
│   │   ├── dev.env               # Env var samples for dev
│   │   └── staging.env           # Env var samples for staging
│   └── ci/                      # CI/CD infrastructure (Jenkinsfiles, etc.)
│       └── Jenkinsfile          # Example Jenkins pipeline (placeholder)
├── docs/                         # Human-readable documentation
│   ├── architecture/            # Canonical architecture docs (v1.0 frozen)
│   │   ├── platform.md          # Overview of capabilities (this constitution)
│   │   ├── repository.md        # Repo architecture doc
│   │   ├── application.md       # App architecture spec
│   │   ├── module.md            # Module architecture spec
│   │   ├── capabilities/        # One doc per capability (15 total)
│   │   │   ├── identity.md
│   │   │   ├── workspace.md
│   │   │   ├── data.md
│   │   │   ├── knowledge.md
│   │   │   ├── search.md
│   │   │   ├── astronomy.md
│   │   │   ├── visualization.md
│   │   │   ├── analysis.md
│   │   │   ├── workflow.md
│   │   │   ├── compute.md
│   │   │   ├── ai.md
│   │   │   ├── collaboration.md
│   │   │   ├── platform.md
│   │   │   ├── observability.md
│   │   │   └── extension.md
│   │   ├── diagrams/           # Architecture diagrams
│   │   └── decisions/          # ADR summaries
│   ├── developer/
│   │   ├── standards/          # Developer standards and conventions
│   │   │   ├── naming.md       # Naming conventions
│   │   │   ├── dependency-rules.md # Allowed dependencies
│   │   │   ├── testing.md      # Testing guidelines
│   │   │   ├── versioning.md   # Versioning and release policy
│   │   │   └── ADR_TEMPLATE.md # Architecture Decision Record template
│   ├── api/                   # User-facing API docs (REST/SDK usage)
│   ├── research/              # Scientific background / workflows
│   └── roadmap/               # Project roadmap
├── development/                # Developer tools and scripts
│   ├── generators/            # Code/SDK generators (OpenAPI codegen, etc.)
│   ├── formatting/            # Linters, format scripts (prettier, black configs)
│   ├── benchmarking/          # Benchmark scripts
│   ├── maintenance/           # E.g. DB migrations, data refresh scripts
│   └── scripts/               # Misc scripts (bootstrapping, build_all.sh, etc.)
├── examples/                   # Sample apps, notebooks, tutorials
│   ├── sample_processor_app/  # Example minimal processor app
│   ├── sample_explorer_app/
│   ├── sample_api_app/
│   └── sample_notebooks/      # Jupyter notebooks for tutorials
├── tests/                      # Cross-project test suites
│   ├── integration/           # End-to-end system tests
│   │   └── README.md
│   ├── contract/              # API/Schema contract tests
│   │   └── README.md
│   ├── end_to_end/            # Critical workflow scenarios
│   │   └── sample_test.sh
│   ├── performance/           # Load/performance benchmarks
│   │   └── benchmarks.md
│   ├── regression/            # Regression test list/automation
│   │   └── regression_tests.md
│   ├── security/              # Security tests (vuln scans)
│   │   └── security_checks.md
│   ├── acceptance/            # Customer acceptance criteria tests
│   │   └── acceptance_tests.md
│   └── datasets/              # Test datasets
│       └── sample_dataset.csv
├── .github/                   # GitHub configuration (CI, templates)
│   ├── workflows/
│   │   ├── ci.yml             # CI workflow (run tests on PR)
│   │   └── release.yml        # Release workflow (tagging/publish)
│   ├── ISSUE_TEMPLATE/        # Issue templates
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── CODEOWNERS           # Enforce code ownership per directory
├── .gitignore
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

**Figure: Mermaids diagrams of the repository structure.** Below, we illustrate the **repository→applications→modules→module-internals** hierarchy. In this mermaid flowchart, the `cosmos/` repo contains `applications/`, which contains (for example) the `processor/` app. Inside `processor/` is `modules/`, and each module (e.g. `ingestion/`) has the standard subfolders (`api/`, `domain/`, `orchestration/`, etc.).

```mermaid
flowchart LR
    cosmos["cosmos/ (repo)"] --> apps["applications/"]
    apps --> processor["processor/ (app)"]
    processor --> modules["modules/"]
    modules --> ingestion["ingestion/ (module)"]
    ingestion --> api_api["api/"]
    ingestion --> domain["domain/"]
    ingestion --> orchestration["orchestration/"]
    ingestion --> integrations["integrations/"]
    ingestion --> config["configuration/"]
    ingestion --> resources["resources/"]
    ingestion --> tests_mod["tests/"]
```

## Key Points by Directory

- **applications/**: Deployable apps (processor, explorer, api). Each is independently buildable (with its own `pyproject.toml`, `src/`, `tests/`). We include only those with immediate content (others like `desktop/`, `mobile/` come later). Inside each app, business logic is moved into *modules*, each with the standard **Module Architecture** layout. This keeps the app “thin” (the `bootstrap/` folder handles DI/startup) and maximizes modularity.  
- **libraries/**: Shared code libraries. We include **observability/** (multi-language telemetry SDK; see structure above), **sdk/python/** (Cosmos API client), **testing/** (common test fixtures), **serialization/**, **configuration/**, and **astronomy/** libraries. We avoid a generic `common/`; each library has a clear responsibility. This follows the “packages/” structure in successful monorepos.  
- **specifications/**: All machine-readable contracts. We include JSON Schema under `schemas/`, OpenAPI under `openapi/`, event definitions under `events/`, and a `metadata/` folder (with README explaining spec usage). For example, `openapi/datasets.yaml` might start with:  
  ```yaml
  openapi: 3.0.4
  info:
    title: Cosmos Data API
    version: 0.1.0
  paths:
    /datasets:
      get:
        summary: List datasets
        responses:
          "200":
            description: Array of dataset objects
            content:
              application/json:
                schema:
                  type: array
                  items:
                    $ref: '#/components/schemas/Dataset'
  components:
    schemas:
      Dataset:
        type: object
        properties:
          id:
            type: string
          title:
            type: string
  ```  
  (See Swagger documentation for this YAML structure.) Similarly, `schemas/dataset.json` might contain:
  ```json
  {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Dataset",
    "type": "object",
    "properties": {
      "id": { "type": "string" },
      "title": { "type": "string" }
    },
    "required": ["id", "title"]
  }
  ```
  (Based on standard JSON Schema patterns.)  
- **infrastructure/**: All deployment/configuration scripts. E.g., `docker/Dockerfile.app`, `deployment/docker-compose.yml` (for local dev), `monitoring/prometheus.yml` (placeholder Prometheus config), `environments/dev.env` (sample env vars), etc. No business logic here; just ops code (Docker, k8s, Terraform, CI/CD configs).  
- **docs/**: Human-readable docs. Key subfolders: `architecture/` (with the four layers of docs: platform, repository, application, module) plus one file per **capability** (the 12 domain + 3 platform capabilities, e.g. `identity.md`, `workspace.md`, …, `observability.md`, `extension.md`). These are the *architecture records* of Cosmos. We also include `developer/standards/` with guidelines (e.g. `naming.md`, `dependency-rules.md`, `testing.md`, `versioning.md`, and an `ADR_TEMPLATE.md`). For example, `ADR_TEMPLATE.md` provides the decision-record format as per industry practice.  
- **development/**: Developer tools (code generators, formatters, benchmarks, maintenance scripts). This includes templating or generation scripts, formatting/lint configs, data migration scripts, etc. These help build or maintain the codebase but are not part of any app’s runtime.  
- **examples/**: Self-contained tutorials and reference apps (not mandatory at v0.1, but placeholder for soon). Could include a minimal “sample_processor_app/” or notebooks to illustrate usage.  
- **tests/**: Cross-application test suites (end-to-end, integration, performance, etc.) separate from each app’s unit tests. E.g. `integration/`, `contract/`, `end_to_end/`, `performance/`, `acceptance/`, plus `datasets/` for shared sample data. Graphite recommends keeping such cross-service tests in a dedicated folder.  
- **.github/**: GitHub configs – we include `workflows/ci.yml` and `release.yml` for our CI/CD (GitHub Actions workflows go here), issue/PR templates, and a `CODEOWNERS` file (to assign code-review responsibility).  

## Merkle Tree and Diagrams  
Below is a **mermaid flowchart** illustrating the containment hierarchy (Repository → Application → Module → internals). We’ve highlighted one path (cosmos → applications → processor → modules → ingestion → its subfolders). This shows how the monorepo and application/module structure are layered. 

```mermaid
flowchart TD
    R[cosmos/ (repo)] --> A[applications/]
    A --> P1[processor/ (app)]
    P1 --> M[modules/]
    M --> M1[ingestion/]
    M1 --> M1a[api/]
    M1 --> M1b[domain/]
    M1 --> M1c[orchestration/]
    M1 --> M1d[integrations/]
    M1 --> M1e[configuration/]
    M1 --> M1f[resources/]
    M1 --> M1g[tests/]
```

The **ASCII tree** above (in the first code block) shows *all* directories and files for v0.1. Each folder is accompanied by its sample files. For example, every application has a `README.md` and a `pyproject.toml` (or language equivalent), and each module has subfolders per the Module Architecture (with placeholder files inside).

## Ownership and Dependencies

We assign clear ownership for stability. For example:

| Directory                    | Owner (Team/Role)         |
|------------------------------|---------------------------|
| applications/processor/      | Data Engineering Team     |
| applications/explorer/       | UI/Visualization Team     |
| applications/api/            | API Platform Team         |
| libraries/observability/     | Platform/Infra Team       |
| libraries/sdk/              | Developer Experience Team |
| libraries/testing/           | QA/Testing Team           |
| libraries/serialization/     | Data Infrastructure Team  |
| libraries/configuration/     | Core Platform Team        |
| libraries/astronomy/         | Science Computing Team    |
| specifications/              | API Architecture Team     |
| infrastructure/              | DevOps/Cloud Team         |
| docs/architecture/           | Architect Team            |
| docs/developer/standards/    | Engineering Process Team  |
| development/                 | DevTools Team             |
| examples/                    | Developer Advocacy Team   |
| tests/                       | QA/Integration Team       |
| .github/                     | Community Maintainers     |
| (root files)                 | Cosmos Project Leads      |

When unspecified, we mark owners as TBD or the most relevant internal group. The `CODEOWNERS` file (placed in `.github/`) will formalize these assignments, ensuring changes get reviewed by the right experts.

Dependency rules follow our architecture: apps depend on libraries and specs; libraries may depend on specs; no circular ownership. For example, the `processor` app code may depend on the `serialization` or `configuration` libraries, but those libraries will not depend on any application code. Each module internally may import from its own `api/` or `domain/` code but not violate module boundaries. We enforce this by code review and CI tests (e.g. forbid imports directly from sibling modules in CI) in line with our developer standards (see `docs/developer/standards/dependency-rules.md`).

## Rationale and Compliance with Principles

This structure closely follows our **Platform Architecture** constraints: we do not represent capabilities as directories (capabilities are logical, documented in `docs/architecture/capabilities/` instead). We do group by technical role. It also aligns with monorepo best practices: separate deployables (apps) from libraries, and keep specifications and docs at known locations. This layout can scale to 100+ devs, multiple languages and apps, without reorg.  

Notably, we kept **development/** and **examples/** minimal until needed. This meets our “lean v0.1” criterion: only introduce a folder when it has content. E.g., we plan `desktop/` or `sdk/java/` in the future, but they won’t appear in v0.1 until implemented.  

By freezing this structure now, we anchor all future development. New functionality will add files or modules _within_ this tree, or at most add a new leaf directory (e.g. a new app under `applications/` or a new library). We will **not** restructure the top-level unless a truly new artifact category emerges.

In summary, the v0.1 repository layout is both **minimal** (no wasted directories) and **architecturally complete** (every major concern has a home). It satisfies our principles: **single responsibility** (each directory has a clear concern), **cohesion** (related code lives together), and **low coupling** (apps use libraries via stable contracts, e.g. OpenAPI/JSON schemas). It also follows the established practice that “deployable applications live under `applications/` and shared libraries under `libraries/`”.

