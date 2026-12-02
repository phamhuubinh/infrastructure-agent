# Changelog

## Unreleased

- Move repository guidance to maintenance mode and consolidate current documentation.
- Normalize archive installer and checksum line endings across Windows and Linux.
- Run packaged Chromium and WebKit checks in CI. Remove the unused React Query dependency.
- Use `tools.enable` to load request-scoped schemas from the canonical registry under ADR 0019.

## Source history

Published binaries and their notes are listed in [GitHub Releases](https://github.com/phamhuubinh/infrastructure-agent/releases). Source milestones below may describe work without a corresponding binary release.

### 0.1.4

- Start Windows Desktop without opening a console and log managed backend startup failures.
- Run authorized Windows Desktop commands against the explicit local target.

### 0.1.3

- Paired Windows/Linux model-free worker, isolated browser automation and authenticated Remote Desktop.
- Lightweight worker artifacts with native Linux/Windows CI and release smoke coverage.
- Zero-install portable Windows/Linux binaries, temporary in-memory credentials and explicit remembered mode.
- Remote Control downloads with exact-build checksums and endpoint-bound Device Chat on the canonical runtime.

## Earlier architecture milestones

MCP v1 client/host integration:

- added explicit local stdio/Streamable HTTP server configuration and tool allowlists;
- registered namespaced MCP tools in the existing canonical runtime with local operation policy;
- retained conversation confirmation, server ceilings and scheduler forced-read-only behavior;
- added bounded results, secret redaction, protected inspection and owned async SDK cleanup;
- added deterministic official-SDK tests on Linux and native Windows.

Architecture and implementation alignment:

- redefined Orion as a local-first AI technical workbench;
- made Chat the base runtime;
- defined Project as Chat plus project-scoped knowledge/RAG;
- removed manual tool selection from Chat and Project;
- made every registered/configured ordinary tool discoverable to the model through the canonical registry;
- adopted first-turn schema disclosure in ADR 0007, superseded by request-scoped loading in ADR 0019;
- kept semantic tool choice model-driven instead of Orion pre-routing;
- kept canonical registry validation, `ToolRunner`, `RuntimeScope`, and execution permissions independent of request-local schema exposure;
- removed product-level quota/rate-limit layers from the core tool architecture while retaining bounded failure/watchdog safety mechanisms;
- documented the tool families available at that milestone, including the retired Grafana and Zabbix adapters;
- documented installation, model, RAG, testing, and troubleshooting flows;
- removed `.clinerules` from the documentation package.
