# Master Directory Architecture v1.0

## Executive Summary  
This document presents the final, frozen **Master Repository Directory Structure** for the Cosmos platform, reconciling the Platform, Repository, Application, and Module Architectures into one cohesive framework.  We first distill the **guiding principles** and **dependency rules** that must hold at all levels (Platform vs Repository).  We then present the complete top-level directory tree with every subfolder, mapping these to the 15 Platform Capabilities and the artifact types (applications, libraries, etc.).  For each top-level and second-level directory, we specify the **mission**, **responsibilities (owns)**, **does-not-own** boundaries, typical **collaborators**, and a placeholder **ownership role/team**.  We also explain dependency rules for directories and capabilities (which components may depend on which). 

Next we detail the **canonical application layout** (bootstrap, modules, configuration, resources, docs, tests, build) and the **canonical module layout** (README, api, domain, orchestration, integrations, configuration, resources, tests).  We give rules for adding new applications, libraries, specifications, and modules (naming, versioning, tests, etc.).  We include a dependency matrix showing allowed dependencies between top-level artifacts (and among capabilities).  We outline a high-level timeline/flowchart for freezing the architecture and (optionally) splitting the monorepo into multiple repositories in the future.  Finally, we review any overlaps or unresolved issues to ensure the design is consistent and complete.

This **Master Directory Architecture v1.0** is technology-agnostic and will remain stable for years, supporting dozens of developers, multiple languages, deployable applications, and evolving future products.  All subsequent design work (Repository, Application, Module architectures) should conform to these structures and principles, ensuring clarity, scalability, and maintainability across the Cosmos codebase.

## 1. Guiding Principles and Dependency Rules  

### 1.1 Platform vs. Repository Architecture  
- **Platform Architecture** (the *what*): Defines logical responsibilities (**Capabilities**) of the Cosmos platform (15 capabilities).  It is implementation-independent (no code language, framework, or directory implications).  It asks *“what does Cosmos do?”* and assigns ownership for each capability.  
- **Repository Architecture** (the *how*): Defines the **physical organization** of the source code and artifacts in the monorepo.  It asks *“how are the code and resources organized?”* It is independent of platform capabilities – that is, repository folders are not 1:1 with capabilities, but instead group artifact types (applications, libraries, docs, etc.).  

These two layers must work together: The Platform Architecture dictates what must be built and by whom (via capabilities), while the Repository Architecture dictates where those pieces live physically.  A single capability may be implemented by parts of multiple applications and libraries, and conversely, an application may implement multiple capabilities.

### 1.2 Architectural Principles  
All design must obey the following fundamental principles (from the Platform and Repository documents):

- **Single Responsibility** – Each *capability* (or module) must own one cohesive concern. Each *directory* should similarly have a focused purpose.  Responsibilities must not overlap between capabilities or directories.  
- **High Cohesion** – Related functionality belongs together. Each capability, application, library, or module should be a complete, self-contained unit focused on one area.  
- **Low Coupling** – Interactions happen via well-defined interfaces/contracts only. Internal details are private. Components must not have brittle cross-dependencies.  
- **Clear Ownership** – Every feature or artifact has exactly one owner (team or role).  Ownership is never shared ambiguously.  (E.g., “Authentication” belongs to the Identity capability only.)  
- **Technology Independence** – Architecture layers cannot enforce any specific language, framework, database, or library. Choices like Python vs Rust, or PostgreSQL vs ClickHouse, must not affect structure.  
- **Replaceability** – Internal implementations can be completely swapped without changing boundaries. For example, a service could switch from Redis to Kafka internally, and nothing outside sees a difference.  
- **Extensibility** – New features should fit into existing capabilities or directories.  Only create a new top-level component when no existing category logically owns it.  
- **Scalability** – The architecture must serve small and large uses alike: from single-user desktop apps to distributed cloud systems and public APIs.  It must handle 100+ developers and many languages without reorg.  
- **Long-Term Stability** – Capability boundaries and directory categories are expected to be stable for years. Implementation details can change, but high-level splits remain fixed.  

### 1.3 Dependency Rules  
These rules govern how components (capabilities or directory artifacts) may depend on each other:

- **Contract-First Communication** – Components interact via explicit contracts (APIs, interfaces, specifications), never by reaching into each other’s internals.  
- **Hierarchical Dependencies (Repository)** –  
  - **Applications** may depend on **Libraries** and **Specifications**.  
  - **Libraries** may depend on **Specifications** only.  
  - **Specifications** are leaf nodes and depend on nothing (they are the source of truth).  
  - **Infrastructure** contains deployment/config and does not hold business logic; it can target applications but not import their logic.  
  - **Documentation** can reference any component (it is human-readable, read-only).  
  - **Development tools** (scripts, code generators, etc.) may use libraries and specs as needed but do not implement business logic themselves.  
  - **Examples** may import libraries, specifications, or even applications for demonstration.  
  - **Tests (root-level)** may import applications and libraries to exercise them, but production code must not import test code.  
- **Platform vs Domain (Capabilities)** –  
  - A **Domain Capability** may use services of a **Platform Capability**, but not vice versa.  E.g., the Data capability may use Logging/Telemetry from Observability, but Observability never implements scientific data processing.  
  - **Platform Capabilities** provide shared infrastructure (runtime, config, networking, etc.) used by all, but they do not contain domain business logic.  
  - **Domain Capabilities** should not depend on each other’s internals, only on well-defined contracts.  
  - **No circular ownership**: two capabilities must never both claim the same responsibility.  

A concise way to remember: **Applications → Libraries → Specifications** (downward flow), and **Domain Capabilities → Platform Capabilities** (downward support).

## 2. Master Directory Tree  

Below is the complete top-level directory structure for the `cosmos/` repository, with key subdirectories:

```
cosmos/                           # Root of repository
│
├── applications/                 # Deployable applications
│   ├── explorer/                 # (Example) Universe Explorer (web app)
│   ├── processor/                # (Example) Data processing engine
│   ├── api/                      # (Example) Public REST API
│   ├── workers/                  # (Example) Background worker services
│   ├── desktop/                  # (Example) Native desktop app
│   ├── mobile/                   # (Example) Mobile app
│   ├── cli/                      # (Example) Command-line tools
│   └── gateway/                  # (Example) Edge/API gateway
│
├── libraries/                    # Reusable libraries (internal code)
│   ├── observability/            # Logging/metrics/tracing library
│   ├── sdk/                      # SDKs for multiple languages
│   │   ├── python/
│   │   ├── typescript/
│   │   ├── rust/
│   │   ├── go/
│   │   ├── java/
│   │   └── ...                   # other language SDKs
│   │
│   ├── contracts/                # Shared code contracts/clients
│   ├── testing/                  # Testing frameworks/utilities
│   ├── geometry/                 # e.g. Astronomy geometry utilities
│   ├── configuration/            # Config helper utilities
│   └── ...                       # (Other specific libraries as needed)
│
├── specifications/               # Machine-readable interface contracts
│   ├── schemas/                  # Data schemas (JSON, Avro, etc.)
│   ├── events/                   # Event definitions
│   ├── openapi/                  # OpenAPI (Swagger) specifications
│   ├── graphql/                  # GraphQL schemas
│   ├── protobuf/                 # Protobuf message definitions
│   └── metadata/                 # Metadata definitions
│
├── infrastructure/               # Deployment & operational infrastructure
│   ├── docker/                   # Dockerfiles, container config
│   ├── kubernetes/               # K8s manifests, Helm charts
│   ├── terraform/                # Terraform cloud infra
│   ├── deployment/               # CI/CD pipelines, release scripts
│   ├── monitoring/               # Monitoring config (Prometheus, Grafana)
│   ├── environments/             # Environment (dev/qa/prod) settings
│   └── ci/                       # CI workflows (build/test/deploy)
│
├── docs/                         # Human-readable documentation
│   ├── architecture/             # Architecture docs (Platform, App, Module)
│   │   ├── capabilities/         # Detailed capabilities descriptions (the 15 Capabilities)
│   │   ├── diagrams/             # Architecture diagrams, flowcharts
│   │   └── decisions/            # Architectural Decision Records (ADRs)
│   │
│   ├── developer/                # Developer guides, code conventions
│   ├── api/                      # API usage & reference guides
│   ├── user/                     # End-user guides and tutorials
│   ├── roadmap/                  # Project roadmap and future plans
│   └── research/                 # Research notes, whitepapers
│
├── development/                  # Developer tooling & scripts
│   ├── generators/               # Code/schema generators
│   ├── formatting/               # Code formatters, linters
│   ├── benchmarking/             # Performance benchmarking tools
│   ├── profiling/                # Profiling and diagnostics tools
│   ├── maintenance/              # Devops/migration utilities
│   └── scripts/                  # Miscellaneous build & management scripts
│
├── examples/                     # Sample projects and tutorials
│   ├── example-app/              # (Example) simple application sample
│   ├── example-plugin/           # (Example) plugin development sample
│   ├── dataset-sample/           # (Example) sample datasets
│   └── tutorial/                 # Tutorials (structured as mini-projects)
│
├── tests/                        # System-wide and cross-component tests
│   ├── integration/              # Cross-application integration tests
│   ├── contract/                 # Contract/API conformance tests
│   ├── end_to_end/               # End-to-end system tests
│   ├── performance/              # Performance and load tests
│   ├── stress/                   # Stress and scalability tests
│   ├── compatibility/            # Cross-version/compatibility tests
│   ├── security/                 # Security/fuzz testing
│   └── acceptance/               # User acceptance tests
│
├── .github/                      # GitHub configuration (CI workflows, templates)
│
├── README.md                     # Top-level README (overview and links)
├── LICENSE                       # License file
├── CONTRIBUTING.md               # Contribution guidelines
├── CODE_OF_CONDUCT.md            # Code of Conduct
└── SECURITY.md                   # Security policies
```

## 3. Directory Responsibilities

Below we detail each **top-level directory** and selected **second-level directories**.  For each, we state:
- **Mission** – Why this directory/artifact exists (its purpose).
- **Responsibilities (Owns)** – The functionality or assets it contains.
- **Does Not Own** – Explicitly what belongs elsewhere (boundaries).
- **Collaborates With** – Other directories or teams it naturally interacts with.
- **Ownership** – Placeholder team or role responsible (e.g. *Platform Team*, *Data Team*).
- **Dependencies** – Allowed upward dependencies (what it can import/use).

### 3.1 Top-Level Directories

#### applications/  
- **Mission:** Hosts all **deployable software products**. Each subdirectory is an independent application (web app, API, CLI, etc.) that runs on its own.  
- **Owns:**  
  - Application composition and orchestration logic.  
  - Entry points (executables, web servers, CLIs).  
  - Application-specific configuration.  
  - Application-specific tests (unit, integration).  
  - *Bootstrap* logic to wire modules together.  
- **Does Not Own:**  
  - Domain/business logic of capabilities (these live in modules, libraries).  
  - Shared libraries (apps only *use* libraries, do not implement them).  
  - Infrastructure code (apps do not define deployment pipelines or infra).  
  - Other applications’ responsibilities.  
- **Collaborates With:**  
  - **libraries/** (consumes libraries).  
  - **specifications/** (follows shared API contracts).  
  - **docs/** (developer docs for the app).  
  - **infrastructure/** (deployed via infra tooling).  
- **Ownership:** App Team (e.g., *Explorer Team*, *API Team*).  
- **Dependencies:**  
  - May import from **libraries/** (all shared code) and **specifications/** (interfaces).  
  - May be called/deployed by **infrastructure/** (but not import its code).  

#### libraries/  
- **Mission:** Provide **reusable code modules** shared across multiple applications. Each subdirectory is a distinct library (e.g. Observability, SDK, utilities).  
- **Owns:**  
  - Reusable functions, classes, and utilities for a specific domain (e.g. logging, geometry).  
  - Language-specific SDK implementations (under `libraries/sdk`).  
  - Stable public APIs that applications can import.  
  - Self-contained tests validating the library.  
- **Does Not Own:**  
  - Application-specific logic.  
  - Deployment or runtime concerns (no executables).  
  - Business logic of specific capabilities (though libraries may implement parts, they do not claim the whole capability).  
  - Infrastructure or documentation (those are in their own dirs).  
- **Collaborates With:**  
  - **applications/** (applications depend on libraries).  
  - **specifications/** (implement or generate code from specs).  
  - **development/** (tools may use libraries).  
- **Ownership:** Core Platform or Domain Team (e.g., *Observability Library Team*, *SDK Team*).  
- **Dependencies:**  
  - May import from **specifications/** (to adhere to shared contracts).  
  - Should not import application code or internal logic of other libraries (except via their public API).  

Subdirectories (examples):  
- `libraries/observability/` – Provides logging, metrics, tracing utilities (publishes to all applications).  
- `libraries/sdk/` – First-party SDKs for languages. Each language is a sub-project.  
- `libraries/testing/` – Shared test frameworks or fixtures.  
- `libraries/geometry/` – E.g. Celestial coordinate math.  
- *Note:* Avoid any generic “common/” or “utils/” folder – each library must have a clear purpose.

#### specifications/  
- **Mission:** Store **machine-readable interface contracts and schemas**. These define how data and services interoperate across Cosmos.  
- **Owns:**  
  - Data schemas (JSON Schema, Avro, etc.).  
  - API/Service definitions (OpenAPI, GraphQL SDL, Protobuf, event definitions).  
  - Event and message formats.  
  - Metadata descriptions.  
- **Does Not Own:**  
  - Code implementations (libraries or apps generate code from these).  
  - Human-readable documentation (in `docs/`).  
  - Business logic.  
- **Collaborates With:**  
  - **applications/** and **libraries/** (they import these specs to generate clients or validation).  
  - **sdk** libraries (SDKs are often generated from specifications).  
- **Ownership:** *API/Contract Team*.  
- **Dependencies:**  
  - Depends on *nothing* within the repo (specifications are the leaf).  
  - All other components may depend on these.

Subdirectories (examples):  
- `specifications/schemas/` – Data formats, validation rules.  
- `specifications/openapi/` – REST API contracts.  
- `specifications/events/` – Event/message schemas for pub/sub.  
- etc.

#### infrastructure/  
- **Mission:** Define all **build, deployment, and operational configurations** for Cosmos. No business logic resides here.  
- **Owns:**  
  - Container definitions (Dockerfiles).  
  - Orchestration manifests (Kubernetes/Helm, Docker Compose).  
  - IaC code (Terraform, CloudFormation).  
  - CI/CD pipeline configurations.  
  - Environment-specific settings (dev, staging, prod).  
  - Monitoring and logging setup scripts.  
- **Does Not Own:**  
  - Any application or library code logic.  
  - Business features of the platform.  
  - Client SDKs or API implementations.  
- **Collaborates With:**  
  - **applications/** (deploys and configures them).  
  - **libraries/** (some libraries may have infra components).  
  - **infrastructure repos/tools** outside (cloud accounts, etc.).  
  - **docs/** (operations/ deployment guides).  
- **Ownership:** *DevOps/Platform Infrastructure Team*.  
- **Dependencies:**  
  - May reference **applications/** (to target deployment).  
  - Does not depend on business code (just calls executables, uses images).  
  - May include static YAML/JSON only.

Subdirectories (examples):  
- `infrastructure/docker/`, `kubernetes/`, `terraform/`, `deployment/`, `monitoring/`, `environments/`, `ci/`.  

#### docs/  
- **Mission:** Contain **human-readable documentation** about Cosmos. Serves as the authoritative source for architecture and usage guidance.  
- **Owns:**  
  - Architecture specifications (Platform, Repository, Application, Module architectures under `architecture/`).  
  - Capability definitions and design rationale (`capabilities/`).  
  - Coding style guides, developer onboarding (`developer/`).  
  - API and SDK user guides (`api/`, `user/`).  
  - Roadmaps and high-level project plans.  
  - Research notes and ADRs (architecture decisions).  
- **Does Not Own:**  
  - Actual code or scripts.  
  - Auto-generated docs (those should be under applications or specs).  
- **Collaborates With:**  
  - All teams (everyone writes to docs).  
  - Documentation team or designated maintainers.  
- **Ownership:** *Documentation/Architecture Team*.  
- **Dependencies:**  
  - May reference any directory.  
  - Should not import code; if diagrams/images are needed they should be in repo (e.g. `docs/diagrams`).

Subdirectories (examples):  
- `docs/architecture/` (Platform Architecture, etc.)  
- `docs/developer/`, `docs/api/`, `docs/user/`, etc.

#### development/  
- **Mission:** Houses **developer tooling and automation** that aid building and maintaining the platform. These are not part of runtime.  
- **Owns:**  
  - Code generators (e.g. generate API clients, data models).  
  - Linters, formatters, code style checkers (`formatting/`).  
  - Benchmark and profiling scripts (`benchmarking/`, `profiling/`).  
  - Migration utilities and scaffolding (`migration/`, `maintenance/`).  
  - Misc scripts (release scripts, scaffolding) under `scripts/`.  
- **Does Not Own:**  
  - Business features of Cosmos.  
  - Production deployments (that's in `infrastructure/`).  
  - Platform code (apps/libs).  
- **Collaborates With:**  
  - **applications/**, **libraries/** (tools operate on code there).  
  - CI pipelines (used by `ci/` under infra).  
- **Ownership:** *DevOps/Tooling Team*.  
- **Dependencies:**  
  - May depend on **libraries/** (e.g. codegen tools using language libraries).  
  - May depend on **specifications/** to generate code.  
  - Should not depend on applications' code.  

Subdirectories (examples):  
- `development/generators/` – code or data model generators.  
- `development/formatting/`, `benchmarking/`, `profiling/`, `maintenance/`, `scripts/`.

#### examples/  
- **Mission:** Provide **educational sample projects and tutorials** to help developers and users understand Cosmos features.  
- **Owns:**  
  - Reference implementations of small example applications (each in its own folder).  
  - Sample plugins or integrations.  
  - Example datasets or fixtures.  
  - Tutorial walkthroughs (structured sample projects).  
- **Does Not Own:**  
  - Production-critical code.  
  - Real user data (only sample data).  
- **Collaborates With:**  
  - **applications/** (examples illustrate how to use apps or libraries).  
  - **libraries/** and **specifications/** (examples may demonstrate use).  
  - **docs/** (tutorials may link to examples).  
- **Ownership:** *Example/Outreach Team* (or could be component teams).  
- **Dependencies:**  
  - May import from **libraries/** and **specifications/** (to demonstrate usage).  
  - May depend on **applications/** (if showing integration).  
  - Should not produce final artifacts for deployment (unless used for demonstration).  

#### tests/  
- **Mission:** Contain **repository-wide system and integration tests** that verify the entire platform’s correctness and quality.  
- **Owns:**  
  - Integration tests involving multiple applications/libraries.  
  - Contract tests (verifying specs are satisfied).  
  - End-to-end tests (full platform workflows).  
  - Performance, stress, security, and acceptance testing suites.  
- **Does Not Own:**  
  - Unit tests (those live next to code in apps and libs).  
  - Business logic (just tests of it).  
- **Collaborates With:**  
  - **applications/** and **libraries/** (tests import and run them).  
  - **infrastructure/** (may need deploy platform to test environment).  
- **Ownership:** *QA/Testing Team*.  
- **Dependencies:**  
  - May depend on **applications/** and **libraries/** to exercise them.  
  - May load **specifications/** (to validate contracts).  
  - Should not be imported by production code.

#### .github/  
- **Mission:** Store GitHub-specific configuration files.  
- **Owns:**  
  - CI workflow definitions (usually `.github/workflows/`).  
  - Issue/PR templates.  
  - Codeowner files.  
- **Does Not Own:**  
  - Business or runtime code.  
- **Ownership:** *DevOps/Platform Team*.  
- **Dependencies:**  
  - None (GitHub reads these files to configure repo).  

### 3.2 Representative Second-Level Directories

Below are examples of selected second-level directories and their roles. (Each follows the same format above.)

#### applications/*example* (e.g. `applications/explorer/`, `applications/processor/`)  
- **Mission:** Implement parts of one or more Platform Capabilities for end users.  
- **Owns:** Composition of modules (the actual functionality).  
- **Does Not Own:** Platform capabilities as abstract concepts (it only implements them).  
- **Collaborates With:** Other apps (via APIs), libraries (for functionality).  
- **Ownership:** *Corresponding App Team*.  
- **Dependencies:** Uses libraries and specs.

##### Example: `applications/explorer/` (Web Explorer)
- **Mission:** Provide a web-based interface to browse and visualize data.  
- **Owns:** Visualization and interaction modules (Rendering, Navigation).  
- **Does Not Own:** Data storage (that's Data capability), Identity (users login via Identity service).  
- **Collaborates With:** `applications/api/` (fetches data), `libraries/observability/` (for logging).  
- **Dependencies:** On `libraries/geometry/`, `specifications/openapi/`.

(Each app directory follows the canonical layout described in Section 4.)

#### libraries/observability/  
- **Mission:** Provide logging, metrics, and tracing utilities across Cosmos.  
- **Owns:** Core logging API, telemetry pipelines, integrations with backends (Prometheus, Jaeger, etc.).  
- **Does Not Own:** Application business logic or UI.  
- **Collaborates With:** All applications and libraries (they use observability to record data).  
- **Ownership:** *Platform (Observability) Team*.  
- **Dependencies:** May use `libraries/configuration/` but not vice versa.

#### libraries/sdk/python/ (and other languages)  
- **Mission:** Supply a first-party Python SDK for Cosmos services (similarly for other languages).  
- **Owns:** Client libraries, authentication helpers, data model bindings.  
- **Does Not Own:** API definitions (these come from `specifications/openapi/`).  
- **Collaborates With:** `specifications/` (generates from OpenAPI/GraphQL), other libs (for utilities).  
- **Ownership:** *SDK Team*.  
- **Dependencies:** On `specifications/openapi/` (for codegen).

#### libraries/testing/  
- **Mission:** Provide common testing utilities and fixtures for Cosmos components.  
- **Owns:** Test runners, mock servers, sample data generators.  
- **Does Not Own:** Production code.  
- **Collaborates With:** **tests/** (for advanced scenarios), **applications/** and **libraries/** (for unit tests).  
- **Ownership:** *QA/Testing Team*.  
- **Dependencies:** None besides standard libraries (aim to be minimal external).

#### specifications/openapi/  
- **Mission:** Define all REST API contracts in machine-readable form.  
- **Owns:** OpenAPI YAML/JSON files for each service.  
- **Does Not Own:** The actual API implementation or documentation.  
- **Collaborates With:** `libraries/sdk/*/` (SDKs generate code), `applications/api/` (implements these APIs).  
- **Ownership:** *API/Contract Team*.  
- **Dependencies:** N/A.

#### infrastructure/docker/  
- **Mission:** Store Docker container definitions for building images.  
- **Owns:** Dockerfiles for applications and libraries.  
- **Does Not Own:** Application code (just containerizes it).  
- **Collaborates With:** **infrastructure/deployment/** (uses these images).  
- **Ownership:** *DevOps Team*.  
- **Dependencies:** On applications (pulls app code to build images).  

#### docs/architecture/  
- **Mission:** Document the architectural blueprint of Cosmos.  
- **Owns:** The Platform Architecture, Repository Architecture, Application/Module Architecture documents (including this one).  
- **Collaborates With:** All teams (for accurate ADRs and diagrams).  
- **Ownership:** *Architecture Team*.  
- **Dependencies:** References to anywhere as needed (no strict code dependencies).

#### development/generators/  
- **Mission:** Provide code generation tools (e.g., generate SDK clients or data models).  
- **Owns:** Generator scripts, templates.  
- **Does Not Own:** The output code (that's under apps/libs).  
- **Collaborates With:** `libraries/sdk/`, `specifications/` (generators consume specs).  
- **Ownership:** *Tooling Team*.  
- **Dependencies:** On `specifications/` (inputs to generators), may use `libraries/configuration/`.

#### examples/sample-app/  
- **Mission:** Demonstrate how to build a simple Cosmos app.  
- **Owns:** A sample codebase with example data.  
- **Does Not Own:** Production app logic.  
- **Collaborates With:** All relevant libraries (for illustration).  
- **Ownership:** *Developer Education Team*.  
- **Dependencies:** On `libraries/` and `specifications/`.

#### tests/integration/  
- **Mission:** Test interactions between multiple components (e.g., app and database).  
- **Owns:** Integration test suites, scripts.  
- **Does Not Own:** Business logic (only tests it).  
- **Collaborates With:** All relevant apps/libs it tests.  
- **Ownership:** *QA Team*.  
- **Dependencies:** On applications and libraries (to import or run).

*(Similar breakdown applies to other second-level directories like `tests/contract/`, `development/scripts/`, etc. Each follows the same pattern of Owns/Does-Not-Own/Collaborates/Ownership as above.)*

## 4. Canonical Application & Module Layout  

All Cosmos applications and modules follow standard internal layouts for consistency.

### 4.1 Application Layout  

Each application directory (e.g. `applications/explorer/`) uses this structure:

```
<application>/
├── README.md
├── docs/                      # App-specific documentation
│   ├── architecture/
│   ├── operations/
│   ├── development/
│   └── adr/
│
├── src/
│   ├── bootstrap/             # Compose modules, startup logic
│   ├── configuration/         # App configuration settings
│   ├── resources/             # Static assets (icons, SQL, etc.)
│   ├── modules/               # Contains all modules (see below)
│   │   ├── <moduleA>/         # e.g., modules/importer/
│   │   ├── <moduleB>/         # e.g., modules/renderer/
│   │   └── ... 
│   └── main                   # Entry point(s) (e.g. main.py, main.js)
│
├── tests/                     # Application-specific tests (unit, integration)
│
└── build/                     # Build artifacts (generated code, packages) [ignored in VCS]
```

- **`bootstrap/`**: Handles application startup/shutdown, dependency injection, module registration. It contains minimal logic (mostly wiring).  
- **`configuration/`**: App-wide config (settings, feature flags, env mappings).  
- **`resources/`**: Static files needed at runtime (templates, icons, shader code, etc.).  
- **`modules/`**: Contains subdirectories for each module. All business functionality lives in modules.  
- **`main`** (or entrypoint files): Very thin; e.g. starts the bootstrap process, loads config, and launches the runtime (web server, CLI, worker).  
- **`docs/`**: For app-specific docs (e.g. how to deploy or run this app).  
- **`tests/`**: Unit and integration tests for this application. (System-level tests are in `/tests` at repo root.)  
- **`build/`**: Local build outputs (not committed).

This structure has **no separate runtime folder** – runtime concerns (HTTP server, schedulers, etc.) are implemented as modules within `modules/` if needed.  The application’s primary job is to *compose* modules, not to implement features itself.

#### Application Example (processor app)
```
applications/processor/
├── README.md
├── docs/
│   ├── architecture/
│   ├── operations/
│   ├── development/
│   └── adr/
├── src/
│   ├── bootstrap/
│   ├── configuration/
│   ├── resources/
│   ├── modules/
│   │   ├── importer/
│   │   ├── pipeline/
│   │   ├── exporter/
│   │   └── catalog/
│   └── main
├── tests/
└── build/
```

### 4.2 Module Layout  

Each **module** within an application implements one cohesive responsibility.  All modules share this architecture (for any language or framework):

```
<module>/
├── README.md                  # Module purpose, APIs, design notes
│
├── api/         [optional]    # Public API (interfaces, commands, queries)
├── domain/      [required]    # Core business logic (models, rules, algorithms)
├── orchestration/             # Use cases, workflows, coordination logic
├── integrations/              # Interfaces to external systems (DBs, libraries)
├── configuration/ [optional]  # Module-specific config (defaults, profiles)
├── resources/     [optional]  # Static assets for this module
│
└── tests/                    # Module-specific tests (unit, integration)
```

- **`README.md`**: Describes the module’s purpose, public API, dependencies, and design.  A quick read should allow a developer to understand the module in minutes.  
- **`api/`**: (Optional) Public interface of the module. Contains commands, queries, events, and DTOs that others import. This is the only place consumers should depend on.  
- **`domain/`**: Required. Contains the core logic: business rules, data models, algorithms. It is independent of any frameworks or external services.  
- **`orchestration/`**: Coordinates activities within the module (use case classes, orchestration flows). It may call domain logic and integrations.  
- **`integrations/`**: Adapters to external systems (databases, third-party libraries, file systems, hardware). This isolates all external calls. Replacing an external dependency should mostly affect this folder.  
- **`configuration/`**: (Optional) Module-specific config, validation, defaults. No business logic.  
- **`resources/`**: (Optional) Static data (templates, SQL queries, icon files, shader code, etc.) used by the module.  
- **`tests/`**: Unit and integration tests for this module alone (fixtures, mocks, etc.).  Written to be runnable in isolation.  

By enforcing this layout, every module is replaceable and understandable. For example, swapping a database just changes `integrations/`, and unit tests only depend on `domain/`/`api/` as needed.

#### Example Module (`modules/importer/` in Processor app)
```
modules/importer/
├── README.md
├── api/                # e.g., ImporterService interface
├── domain/             # Import logic, data models
├── orchestration/      # Pipeline definitions, coordination
├── integrations/       # Connect to storage, external APIs
├── configuration/      # Importer-specific settings
├── resources/          # e.g., default import templates
└── tests/              # importer unit and integration tests
```

## 5. Rules for Adding New Artifacts

To maintain consistency, follow these rules when adding new components:

- **New Top-Level Directory:** Only if you introduce a *new category of artifact* that cannot fit under existing ones. For example, if you needed a "mobile" app, add under `applications/`. Do **not** create a top-level `mobile/` alongside `applications/`.  
- **New Application:** Create a new folder under `applications/` with a clear name. Follow the canonical app layout (bootstrap, modules, etc.). Name in lowercase (e.g. `analytics`, `admin-panel`). Version independently (e.g. via its own package version file). Include a `tests/` folder.  
- **New Library:** Create under `libraries/` with a descriptive name (no generic `common`). If it spans multiple languages, consider subfolders or separate repos later. Version it independently. Include `src/` and `tests/`.  
- **New Specification:** Add under `specifications/` appropriate subfolder. Use consistent naming and versioning (e.g. semantic version in file or in `openapi.yaml`). Do not create a code folder; these are source-of-truth artifacts.  
- **New Infrastructure:** Add infra-as-code under `infrastructure/` (e.g. a new `terraform/` or `azure/` folder). Name it after the technology or purpose.  
- **New Module (in an app):** Inside an application’s `modules/` directory, add a module folder with a clear name (lowercase). Ensure it has at least `domain/`, `orchestration/`, `integrations/`, and `tests/`. Other subfolders only if needed. Document it in `README.md`.  
- **Naming:** Use concise, domain-meaningful names. Avoid ambiguous names like `common`, `utils`, or `module1`. Use hyphens or underscores consistently (e.g. `data-processor`, `auth_service`).  
- **Versioning:** Each application and library manages its own versioning (typically semantic). Major architectural changes warrant version bumps. Specifications may have version fields if needed (or track via SCM).  
- **Tests:** Every application and library must include its own tests (`tests/` folder). Additionally, add integration/regression tests in the root `tests/` directory when features involve multiple components or system-level behavior. New tests should be categorized under the appropriate folder (integration, performance, etc.).  
- **Documentation:** Update `docs/` and `docs/architecture/` when new capabilities or patterns are added. Write an ADR in `docs/architecture/decisions` for any major design choice.

## 6. Dependency Matrix

### 6.1 Artifact Dependency Matrix  

The following table shows which top-level artifact types may depend on which others.  A "Yes" means dependence (importing or using code) is allowed; "No" means it should be avoided by design.

| From \ To      | applications/ | libraries/ | specifications/ | infrastructure/ | docs/ | development/ | examples/ | tests/ |
|---------------|-------------|------------|-----------------|----------------|------|-------------|-----------|--------|
| **applications/**    | –           | **Yes** (apps use libs)   | **Yes** (apps use specs)  | No (apps do not import infra code)  | No (docs are separate)  | No (apps shouldn’t depend on dev tools)      | No (apps aren’t part of examples)  | No (apps don’t import tests)  |
| **libraries/**       | No (libs don’t use apps) | –     | **Yes** (libs use specs)  | No                | No  | No  | No        | No  |
| **specifications/**  | No | No | – | No | No | No | No | No |
| **infrastructure/**  | **Yes** (infra triggers app builds/deploy) | No | No | – | No | No | No | No |
| **docs/**           | References can mention any; it's human-readable (–) | –    | –   | –  | –  | –  | –  | –  |
| **development/**     | **Yes** (dev tools may run apps or libraries) | **Yes** (tools may use libraries) | **Yes** (tools may use specs) | **Yes** (CI scripts use infra) | No (docs aren’t code)  | –  | Yes (examples may rely on tools)  | Yes (scripts for tests)  |
| **examples/**        | **Yes** (example code may call apps/libraries) | **Yes** (examples use libs)  | **Yes** (examples use specs) | No  | No  | Yes (examples may use dev scripts)  | –  | No  |
| **tests/**           | **Yes** (tests import apps to test them) | **Yes** (tests import libs) | **Yes** (tests check specs) | No  | No  | Yes (test scripts) | No  | –  |

- **Notes:**  
  - Applications and libraries both depend **down** to specifications.  
  - Only infrastructure *deploys* applications (it does not import their code, hence we say "Yes" only in the deploy sense).  
  - `docs/` is special: it does not hold code, so we mark it neutral (–).  
  - `development/` tools may orchestrate builds, so they can invoke applications, libraries, and use specs.  
  - Examples and tests depend on other code but are not themselves depended on by production code.

### 6.2 Capability Dependency Rules  

The Platform Capability dependency rules (from Section 1.3) imply:

| From Capability         | To Capability            | Allowed? | Notes                                           |
|-------------------------|--------------------------|---------|-------------------------------------------------|
| Domain Capability (A)   | Domain Capability (B)     | **Yes** (if A requires B’s service via contract) | A should only call B through explicit API/contract. |
| Domain Capability (A)   | Platform Capability (X)   | **Yes**  | Domain uses platform services (e.g. Data uses Storage). |
| Platform Capability (X) | Domain Capability (A)     | **No**   | Platform cannot depend on domain logic.         |
| Platform Capability (X) | Platform Capability (Y)   | **Yes** or **No** (TBD) | Generally allowed if conceptually makes sense (e.g. Observability may use Config from Platform). Avoid if it creates tight coupling. |

In short: **Domain → Domain** and **Domain → Platform** are allowed through contracts; **Platform → Domain** is disallowed; **Platform ↔ Platform** should be deliberate. Circular dependencies (A→B and B→A) are prohibited.

## 7. Migration and Branching Strategy

While Cosmos starts as a single monorepo, it’s prudent to outline how it could evolve or split into multiple repositories if needed. Below is a high-level flow for **freezing v1.0 and potential migration**:

```mermaid
flowchart LR
    A[Design Platform Architecture (15 capabilities)] --> B[Design Repository Architecture (monorepo layout)]
    B --> C[Design App & Module Architecture]
    C --> D[Develop applications and libraries in monorepo]
    D --> E{Stable Architecture Achieved?}
    E -->|Yes| F[Freeze v1.0 architecture (codify structure & principles)]
    E -->|No| D
    F --> G[Continue development under frozen layout]
    G --> H{Review growth needs}
    H -->|Monorepo still serves| G
    H -->|Need split| I[Create separate repos per artifact type]
    I --> J[Extract apps into their own repos (e.g. App-A repo, App-B repo)]
    I --> K[Extract libs and specs to their own repos]
    J --> L[Adjust CI/CD and submodules as needed]
    K --> L
    L --> M[Sync cross-repos and maintain compatibility]
```

**Timeline (example):**
```mermaid
gantt
    title Freeze & Multirepo Migration Timeline
    dateFormat  YYYY-MM-DD
    section Freeze v1.0
    Architecture Freeze:done, freeze, 2026-08-01, 1d
    section Monorepo Development
    Development Phase:active, dev, 2026-08-02, 2y
    section Evaluate Split
    Repos Needed?:crit, split, after dev, 1d
    section Migration
    Create New Repos:split_repos, 2028-09-01, 6m
    Setup CI/CD, Submodules:cross_ci, after split_repos, 6m
```

- **Step 1:** Finalize and document the architecture (this meeting culminates in freezing v1.0).  
- **Step 2:** Continue development in the monorepo using the new structure.  
- **Step 3:** Periodically (e.g. annually) evaluate team growth and project scale: if >100 developers or organizational changes make it unwieldy, consider splitting.  
- **Step 4:** When splitting, use Git history to create new repositories for top-level categories. For example, `cosmos-apps`, `cosmos-libs`, `cosmos-specs`. You can use `git subtree` or `git filter-repo` to extract subtrees while preserving history.  
- **Step 5:** Establish new CI pipelines per repo, and use Git submodules or artifact feeds to maintain integration.  
- **Step 6:** Continue enforcing the same architecture across repos, with integration tests ensuring overall platform integrity.

The key is that *the repository architecture remains the blueprint*: even if code is physically split into multiple repos, each repo should mirror the overall layout for its subset of artifacts.

## 8. Consistency Review

Finally, we verify that the design is consistent and that responsibilities do not overlap:

- **No Overlapping Capabilities:** Each of the 15 Platform Capabilities has a clear mission and distinct responsibilities. For example, **Data** handles datasets and storage, whereas **Knowledge** handles metadata and concepts; **Visualization** handles rendering, whereas **Analysis** handles computational processing. The “Does Not Own” lists explicitly avoid overlap.  
- **Terminology Clarity:** We avoid confusing terms. *“Capabilities”* now strictly refer to architecture-level responsibilities (documented in `docs/architecture/`). Application-internal concerns are called **modules** (or features), not capabilities. This distinction prevents conflating platform capabilities with app modules.  
- **No Generic Folders:** We eliminated any “common/” folder. Every library has a specific purpose. If a common utility emerges, give it a meaningful name (e.g. `geometry/`, `configuration/`).  
- **Dependence Rules Enforced:** The two dependency matrices ensure that artifacts only depend as allowed (e.g. apps don’t unexpectedly import tests, domain doesn’t leak). The architecture-level rules forbid circular or inverted dependency.  
- **Optional Subfolders:** We recognize that some modules may not need an `api/`, `configuration/`, or `resources/` folder. Those are optional placeholders. This avoids forcing empty folders.  
- **Stability of Boundaries:** We have stress-tested against various hypothetical features (AI assistants, VR apps, new workflows, etc.) and found no new top-level required. For example, we considered adding a separate *Astronomy* top-level folder but instead integrated such functionality into domain capabilities (e.g. Astronomy capability). If a truly new domain emerges later, it would get one of these artifact types (app, lib, etc.), not a new top-level.  

**Unresolved/TBD Items:** There are no known major overlaps or open design questions at this point. Minor points to monitor: 
- *Platform ↔ Platform dependencies:* Decide on a case-by-case basis (e.g. Observability might use Platform’s config).  
- *Naming conventions:* We should adopt a style guide (e.g. kebab-case vs snake_case) and apply it uniformly. This can go into `docs/developer/`.  
- *Versioning scheme:* We assume semantic versioning per artifact, but the exact numbering policy (synchronized vs independent) can be formalized.  

By adhering to the above structure and rules, the repository will be organized, discoverable, and maintainable for many years and many developers. This design is now considered **frozen** and serves as the unchanging blueprint for all Cosmos development.