# Implementation and verification status

Orion is in maintenance mode. Install and operate it using the [current documentation](../README.md). The historical task graph and intermediate reports are available at the [pre-handover commit](https://github.com/phamhuubinh/infrastructure-agent/tree/44e45406186ffc48a076d20ea689a6e19dcaabf4/docs/refactor).

| Area | Implemented behavior | Verification and limits |
| --- | --- | --- |
| Runtime and tools | One [ChatRuntime](../../backend/src/orion/chat/runtime.py) serves Chat, Projects and Device Chat. Tool-capable profiles load request-local schemas via `tools.enable`. | Automated tests cover scope, discovery and mutation policy. |
| Providers | [DeepSeek, Claude and OpenAI adapters](../../backend/src/orion/models/providers/factory.py), plus a Chat Completions-compatible profile. | Protocol fixtures cover tool round trips and streaming. Live provider quality requires separate evidence. |
| Project RAG | [Scoped document retrieval](../../backend/src/orion/knowledge/service.py), with lexical retrieval by default and optional hybrid E5. | Isolation and citation tests passed. The CPU E5 benchmark ran with the pinned model. |
| OS commands | [Run/status/cancel](../architecture/SYSTEM_COMMANDS.md) on eligible Windows, paired worker and configured Linux SSH targets. | Windows/Linux fixtures cover lifecycle and policy. A particular SSH host still needs deployment acceptance. |
| Skills, MCP and scheduler | [Skill catalogs](../architecture/SKILL_LIFECYCLE.md), configured stdio/HTTP MCP and [read-only scheduler](../architecture/SCHEDULER.md). | Lifecycle, authorization and scheduler tests passed. |
| Windows, Linux and Web | Bundled Windows desktop Host, Windows/Linux server archives and CLI, packaged browser UI. | Clean archive install and restart, UI, CLI and data-preserving uninstall were exercised on Windows and Ubuntu. Chromium and WebKit passed in CI. |
| Workers and remote access | [Paired Windows/Linux workers](../operations/ENDPOINTS.md), [Owner HTTPS access](../operations/REMOTE_ACCESS.md) and [native enrollment](../architecture/NATIVE_AUTH.md). | Worker install through revoke and uninstall passed. Existing Tailscale route returned health 200 and protected API 401 from the Host. Internet access from an independent device remains separate. |
| Mobile | Android and iOS clients use the same server. | Android emulator exercised enrollment and reconnect. iOS simulator built, installed and launched. Physical devices and App Store distribution have separate acceptance. |

The maintenance baseline passed [CI](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/46784048748) and [Windows CI](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/46784053011). The tested tree matched the merge tree in [PR #175](https://github.com/phamhuubinh/infrastructure-agent/pull/175).

## Published assets

| Release | Source | Assets and evidence |
| --- | --- | --- |
| [Preview 0.1.8](https://github.com/phamhuubinh/infrastructure-agent/releases/tag/orion-preview-v0.1.8) | `ec009e3` | Latest desktop Preview. Windows x64 NSIS checksum and timestamped Authenticode validated. Release notes record isolated install and rollback. |
| [Preview 0.1.7](https://github.com/phamhuubinh/infrastructure-agent/releases/tag/orion-preview-v0.1.7) and [0.1.6](https://github.com/phamhuubinh/infrastructure-agent/releases/tag/orion-preview-v0.1.6) | `f41c403` | Distinct signed installers with verified SHA-256. Retained for provenance and recovery. Release notes record isolated install and rollback. |
| [Stable 0.1.2](https://github.com/phamhuubinh/infrastructure-agent/releases/tag/v0.1.2) | `5f75dfe` | Windows and Linux server archives with verified SHA-256. Retained for legacy installs and version provenance. |

Current source is version 0.1.5 and contains later source changes. Automatic desktop update requires a higher version in the selected channel. Follow [installation](../operations/INSTALLATION.md), [Windows recovery](../operations/WINDOWS_UPDATES.md) and [release gates](CI_EVIDENCE.md) when handling deployed builds.
