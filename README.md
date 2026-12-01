# Orion

> Refactor requirements: [REFACTOR_REQUEST.md](REFACTOR_REQUEST.md).
> [Design](docs/refactor/DESIGN.md) and [verification status](docs/development/IMPLEMENTATION_STATUS.md).

Orion is a local-first AI technical workbench with web, desktop, mobile and CLI clients.
One main model/runtime handles conversation and calls tools or skills as needed.
Projects hold context, documents and history. Remote machines run model-free
workers; they do not run separate AI agents.

## Product

| Surface | Purpose | Runtime and data |
| --- | --- | --- |
| Chat | General conversation, attachments and technical tasks | Canonical ChatRuntime; conversation-owned history |
| Projects | Work with project instructions and documents | Same runtime; project-scoped knowledge and conversations |
| Remote Control | Download/pair workers and operate connected devices | Same runtime; endpoint-owned Device Chat plus manual controls |

Each Remote Control device workspace contains **Chat, Desktop, Files, Processes,
Browser and Connection**. Device Chat has separate history and a server-owned
endpoint binding. It inherits no ordinary Chat attachments or Project knowledge.

The user states the task without a tool picker. Chat, Project and Device Chat
let the model call `tools.enable` to load capability schemas from the canonical registry
for the current request. A simple turn can answer directly. The runtime validates scope
and execution permission independently. There is no semantic pre-router or separate
Project/device agent.

```text
Web UI → authenticated API → ChatRuntime → configured ModelBackend
                                  │
                                  ├── scoped context and Knowledge/RAG
                                  └── ToolRegistry / ToolRunner
                                           ├── calculator / Internet
                                           ├── Windows/Linux commands
                                           ├── MCP and scheduler tools
                                           └── endpoint gateway ← outbound WSS ← worker
```

## Design and implementation status

The [2026-10-29 baseline](docs/architecture/BASELINE_2026-10-29.md) consolidates the
redesign. [ADR 0016](docs/decisions/0016-single-runtime-redesign.md) defines its
relationship to earlier decisions; [ADR 0017](docs/decisions/0017-windows-linux-command-focus.md)
focuses OS work on Windows/Linux commands. Read [Product](docs/PRODUCT.md),
[Architecture](docs/architecture/OVERVIEW.md) and the
[implementation inventory](docs/development/IMPLEMENTATION_STATUS.md) next.

The runtime includes project-scoped Knowledge/RAG, the skill loader and catalog,
MCP, and a read-only scheduler. The canonical [command contract](docs/architecture/SYSTEM_COMMANDS.md)
supports PowerShell/cmd on Windows and sh/bash on Linux through the supported
local, paired worker, and configured SSH targets. Dedicated Grafana/Zabbix
adapters have been removed. Configured Linux SSH probes remain available.

## Install a release

For Windows desktop, use the x64 installer from an available Windows Preview.
The desktop app bundles its backend and requires WebView2 at runtime.

For CLI and web server use, choose a release that publishes the corresponding
server archive. Server installation requires Python 3.12+ and the prebuilt
archive includes the web UI.

Follow the [server quickstart](docs/QUICKSTART.md) for platform-specific commands
and the optional E5 setup.

The portable **remote worker** is a separate artifact with its Python runtime
bundled. Customer-machine use requires no Python/Node/npm installation, service,
autostart or inbound port. Browser provisioning, platform policies and capability
limits are described in [endpoint operations](docs/operations/ENDPOINTS.md).

## Develop from source

Run `./install.sh` on Linux or `.\install.ps1` in Windows PowerShell, then
`orion`. Source installers require Python 3.12+, Node.js 22.12+ and npm.
Optional model assets stay outside the repository and verified cached assets are
reused. Default installation neither installs E5 dependencies nor downloads its
model. The same opt-in flags apply to source installers; they do not activate hybrid retrieval.

The default local UI/API is `http://127.0.0.1:61888/`. Optional remote browser
access uses owner authentication through an HTTPS tunnel/reverse proxy or private
network; a browser alone cannot grant Orion access to that browser's host OS.

See [Quickstart](docs/QUICKSTART.md), [Testing](docs/development/TESTING.md) and
[Remote Access](docs/operations/REMOTE_ACCESS.md).

Publish personal Windows Preview builds using the [local release runbook](docs/refactor/PREVIEW_SIGNING.md) and [focused test matrix](docs/refactor/CI_EVIDENCE.md).

## Documentation authority

Current user instructions take precedence. The [refactor requirements](REFACTOR_REQUEST.md)
set the product boundary. [ADR 0019](docs/decisions/0019-request-local-tools-and-public-access.md)
defines how model capabilities are loaded and how public access is enabled. Operations documents describe implemented commands and configuration;
source/tests establish implementation evidence. Run the relevant checks before
claiming behavior works. Reading a design does not authorize a migration, deletion,
commit or push.
