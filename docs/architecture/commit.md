# Commit Message Guidelines (Cosmos)

To keep our repository history clear and useful, **all commits must follow a structured format**. We adopt a Conventional Commits–style convention, with our own extended commit types. Every commit message **MUST** start with a type, optional scope in parentheses, and a concise description, e.g.:

```
<type>(<scope>): <short summary>
```

The **type** and **scope** are critical: they communicate *what* changed and *which area* of the codebase it affects. For example, in `feat(rendering): enable ray tracing`, `feat` is the type (a new feature) and `rendering` is the scope (the module affected). The **description** should be imperative (commands) and kept under ~50 characters (see below). If more detail is needed, leave a blank line and add a body that explains *what* was done and *why*, possibly with bullet points. If a breaking change is introduced, either append a `!` after the type/scope (e.g. `feat(api)!:`) or add a footer line like `BREAKING CHANGE: ...`.

> **Example format:**  
> `feat(explorer): add object bookmarking`  
> **Body:** “Add support for users to bookmark objects for quick access.”  
> (Optionally, references like `Closes #123` can go in the footer.)  

The Conventional Commits spec dictates this structure (type, optional scope, colon, description), and we follow it precisely. A scope *should* be a noun describing the area or module (e.g., `rendering`, `navigation`, `infra`, `api`). If you’re unsure of the scope name, pick one from our architecture (e.g. `explorer`, `api`, `sdk-python`, `observability`, etc.) or the relevant library or configuration area.

---

## Commit Types

We define the following **commit types** and their purposes. **Select the type that best matches the change you are committing** (one commit = one type). The **scope** should indicate which part of the system is affected (application, module, library, docs, etc.).

| **Type**      | **Purpose**                                                                                                                                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **feat**      | Introduces **new functionality** or user-visible capabilities. (Minor version bump)                                                                                                       |
| **fix**       | **Bug fixes** or corrections of unintended behavior. (Patch version bump)                                                                                                                    |
| **refactor**  | Internal improvements: reorganize, simplify, or clarify code **without changing external behavior** (e.g. cleaning up, renaming, restructuring).                                         |
| **docs**      | Changes **documentation only**: updates to prose, READMEs, ADRs, architecture diagrams, developer notes, or design docs.                                                    |
| **spec**      | **Specification changes**: modifications to machine-readable contracts (OpenAPI schemas, GraphQL/JSON schemas, telemetry/event definitions, metadata formats, etc.). These are not code features but affect APIs and data contracts. |
| **test**      | **Tests**: adding or updating tests, test data, or test configuration (unit, integration, performance, end-to-end tests).                                                                  |
| **infra**     | **Infrastructure or devops** changes: CI/CD pipelines, Docker, Kubernetes, cloud infra, deployment configs, repo structure, monitoring, logging setups. (Operational/system-level work)        |
| **build**     | **Build/packaging** changes: build system configs, dependency updates, packaging, code generation tools, project files (e.g. `package.json`, `Cargo.toml`, `pyproject.toml`).                |
| **perf**      | **Performance** improvements: optimize speed, memory, scalability without changing functionality.                                                                                          |
| **security**  | **Security** fixes or enhancements: authentication, authorization, encryption, secrets management, vulnerability patches, etc.                                                             |
| **research**  | **Experiments and studies**: scientific investigations, performance or benchmarking experiments, feasibility studies, architecture evaluations, or design research. (Knowledge-building commits.)      |
| **revert**    | Reverts one or more previous commits (an explicit undo).                                                                                                                              |

Each type must appear exactly as above (lowercase) in commit headers. This list **extends** the usual Conventional Commits types with *spec* and *research*, reflecting our focus on contracts and science. (We do **not** use `chore`, `style`, or `ci` as standalone types; those changes fall under the categories above, e.g. simple formatting can be `refactor`, CI scripts under `infra`, etc.)

We took inspiration from the Conventional Commits spec and examples. For instance, the Conventional spec notes that *other types* beyond `feat`/`fix` are allowed and recommends types like `docs`, `refactor`, `perf`, `test`, etc.. Our commit types align with that guidance but adapt to Cosmos’s architecture and scope. 


### Examples Mapped to Types

Here are some representative commit messages and how they map to our types (stress-tested across scenarios):

- **`feat(explorer): add object bookmarks`** – adds a new feature to the Explorer application. ✅ (**feat**)  
- **`fix(rendering): correct camera clipping`** – fixes a bug in the rendering module. ✅ (**fix**)  
- **`infra(repository): initialize Cosmos repository`** – sets up the overall repo structure. ✅ (**infra**)  
- **`infra(docker): add development container`** – adds Docker config. ✅ (**infra**)  
- **`infra(ci): add release workflow`** – adds GitHub Actions release job. ✅ (**infra**)  
- **`refactor(rendering): separate scene graph from renderer`** – moves code in rendering module without changing behavior. ✅ (**refactor**)  
- **`perf(rendering): reduce GPU buffer allocations`** – optimizes rendering performance. ✅ (**perf**)  
- **`docs(platform): freeze Platform Architecture v1.0`** – updates architecture documentation. ✅ (**docs**)  
- **`research(optics): compare PSF interpolation methods`** – adds a scientific analysis. ✅ (**research**)  
- **`research(calibration): evaluate detector linearity correction`** – documents an experiment on hardware. ✅ (**research**)  
- **`feat(sdk-python): expose astronomy coordinate conversions`** – adds functionality to the Python SDK. ✅ (**feat**)  
- **`spec(openapi): add dataset search endpoint`** – modifies the API contract (OpenAPI spec). ✅ (**spec**)  
- **`build(sdk-python): update PyPI packaging`** – changes setup/config for the Python SDK. ✅ (**build**)  

Each of the above follows `<type>(<scope>): <desc>` and uses the type that best fits the change. Note that specification changes (e.g. only updating an OpenAPI YAML) are **not** `feat` or `docs` or `infra` – we use `spec` to highlight that it's a contract/schema change, reflecting that our architecture treats specifications as first-class artifacts.

For *breaking changes*, mark them explicitly. You can either put an exclamation `!` after the type/scope (e.g. `feat(api)!:`) or add `BREAKING CHANGE: <details>` in the commit body/footer. This alerts anyone reading the history that something is incompatible and typically requires a major version bump.

---

## Commit Message Style and Format

In addition to the structure above, follow these best practices for the commit message content:

- **Imperative Mood & Present Tense:** Use a verb (Add, Fix, Update, Refactor) as if giving a command. For example, write “Add user login support” instead of “Added user login”. This style helps keep messages consistent and clearly describes what applying the commit will do.    
- **Capitalization and Punctuation:** Capitalize the first word of the description. Do *not* end the subject line with a period. (The example `docs: Update README...` above is properly capitalized and without a trailing period.)    
- **Keep the Header Short (≈50 chars):** Limit the summary line to about 50 characters or less. This ensures readability in `git log` outputs. If the subject naturally exceeds ~50 characters, consider shortening or splitting into multiple commits.    
- **Add a Body if Needed:** If you need to explain *what* and *why*, add a body. Separate it from the header with a blank line. Wrap lines at ~72 characters for readability. In the body, describe the reasoning, context, and any side effects, using bullet points if helpful.    
- **Reference Issues/Tickets:** If the commit relates to an issue or task, mention it in the body or footer (e.g. “Closes #123” or “Fixes JIRA-456”). This creates links in GitHub/GitLab and helps with tracking.    
- **Review Before Committing:** Proofread your message. Spelling, clarity, and proper format save time later. A good commit message is part of professional development practice.    

These rules follow established Git practices. For example, it’s recommended to “[Separate subject from body with a blank line]”, “[Capitalize the subject line]”, “[Use the imperative mood]”, and “[wrap body at 72 characters]”, and to explain *what* and *why* in the commit body. Adhering to these makes our history much more navigable and useful for everyone.

---

## Commit Message Templates

To help contributors, we provide a **commit template** that pre-fills hints. This template (to be placed in `.gitcommitmsg` or set via `git config`) includes commented instructions. For example, it might contain:

```
# <type>(<scope>): <summary>
#
# Types: feat, fix, refactor, docs, spec, test, infra, build, perf, security, research, revert.
# Scope: subsystem or module (e.g. explorer, rendering, api, observability, etc.)
# Summary: Brief description (imperative, <50 chars, no period). Example: feat(explorer): add dark mode toggle
# 
# Body (optional, add blank line above): Explain what changed and why. Mention issues or PRs if any.
# Bullet points or lists are fine. Wrap text at ~72 chars.
# 
# Footer (optional): E.g. "BREAKING CHANGE: description", "Closes #123".
```

With this template, a commit editor will guide developers to fill in the type, scope, and description. For instance, one might fill:  

```
feat(explorer): enable user-defined object flags

Allow users to assign custom flags to objects (like ``favorite`` or ``to-buy``). 
These flags can be used for filtering and persistence in the workspace.

Closes #456
```

This approach ensures consistency and reminds contributors of the rules. Many Git hosting services also allow setting a default commit message template under project settings or repository `.git/` configuration.

---

## Changelog and Versioning Policy

Our commit conventions enable **automated changelog generation and semantic versioning**. In general:

- **new features (`feat`)** trigger a *minor* version bump (e.g. 1.2.0 → 1.3.0)  
- **bug fixes (`fix`)** trigger a *patch* version bump (e.g. 1.2.1 → 1.2.2)  
- **breaking changes (`BREAKING CHANGE` or `!`)** trigger a *major* version bump (e.g. 1.x.x → 2.0.0).  

Documentation (`docs`), refactoring (`refactor`), test, infra, build, perf, security, or research commits do not by themselves require a version bump, but they should still be included in the changelog as appropriate. Tools like **standard-version** or **semantic-release** can parse our commit history to auto-generate changelog entries and version numbers based on these types. Our goal is that every merged commit will appear in the project CHANGELOG, grouped by type.

As an example, a changelog section might look like:

```
### [1.3.0] - 2026-08-01
#### Added
- feat(explorer): add object bookmarks
- spec(openapi): add dataset search endpoint

#### Fixed
- fix(rendering): correct camera clipping

#### Performance
- perf(rendering): reduce GPU buffer allocations

#### Docs
- docs(platform): freeze Platform Architecture v1.0

#### Research
- research(optics): compare PSF interpolation methods
```

This organization follows the commit types above. Only `feat`, `fix`, and `BREAKING CHANGE` determine version bumps; all other types just appear in the log.

---

## Guidelines Recap for Contributors

1. **Use the correct type/scope:** Make sure you pick one of the above types and a meaningful scope. (If in doubt, ask a maintainer or use a generic scope like `explorer`.)  
2. **Format strictly:** `<type>(<scope>): <summary>` in imperative mood, no trailing period, and ≤50 characters. If needed, add a detailed body after a blank line.  
3. **Write clear descriptions:** The first line should stand alone as a short summary; additional context goes in the body (explain *what* changed and *why*, not *how*). Use bullet lists for multiple changes.  
4. **Reference issues:** If this commit closes or refers to an issue, say so. E.g. `Closes #123` or `Relates to JIRA-456`.  
5. **Check before commit:** Proofread for typos and clarity. Confirm it follows these rules. A helpful checklist is: capital letter, correct tense, scope in parentheses, etc..  

Following this convention will make our project’s history consistent, searchable, and easy to generate release notes from. As Conventional Commits recommends, a structured history “[makes it easier for people to contribute]” and supports auto-automation of changelogs and versioning.

**In summary:** always format commit messages as `<type>(<scope>): <short description>` (imperative, concise). Use the **table of types above** to choose the correct type. Fill in scope thoughtfully. Write good descriptions. With these rules, our commit history will clearly communicate *what* changed and *why* for every contribution.

