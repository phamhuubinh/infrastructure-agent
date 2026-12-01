# Implementation status

[STATE.json](../refactor/STATE.json) tracks acceptance gates and dated evidence.
The [execution log](../refactor/EXECUTION_LOG.md) records host and release checks.

| Area | Current implementation | Verification boundary |
| --- | --- | --- |
| Runtime and tools | [ChatRuntime](../../backend/src/orion/chat/runtime.py) serves Chat, Projects and Device Chat. Tool-capable profiles can enable request-local schemas through [tools.enable](../../backend/src/orion/tool_runtime/lazy.py). | Runtime, scope, tool discovery, and mutation policy have automated tests. |
| Providers | [DeepSeek, Claude and OpenAI adapters](../../backend/src/orion/models/providers/factory.py). | Protocol fixtures are available. R22–R24 track live provider acceptance. |
| Project RAG | [KnowledgeService](../../backend/src/orion/knowledge/service.py) stores and retrieves scoped documents. Lexical retrieval is the default. Hybrid E5 retrieval requires explicit configuration and provisioned model assets. | Scope, persistence, and retrieval have automated tests. |
| OS commands | [Command service](../../backend/src/orion/application/commands.py) provides run/status/cancel for eligible local, paired worker, and configured SSH targets. [Linux SSH probes](../../backend/src/orion/tool_runtime/infrastructure.py) remain available when configured. | Target policy, command lifecycle and verification vary by platform and transport. |
| Skills and MCP | [Skill catalog and loader](../../backend/src/orion/skills/service.py), and [MCP manager](../../backend/src/orion/integrations/mcp/manager.py) for configured stdio/HTTP servers. | Automated lifecycle and permission fixtures cover both integrations. |
| Scheduler | [Scheduler engine](../../backend/src/orion/scheduler/engine.py) runs scheduled requests under read-only policy. | Scheduling and policy have automated tests. |
| Remote access | [Remote browser and desktop Host Mode](../operations/REMOTE_ACCESS.md), native client enrollment, and [paired workers](../operations/ENDPOINTS.md). | Deployment acceptance depends on the actual configuration, network and client. |
| Windows desktop | Bundled backend and Windows Preview installer/updater. | The execution log records local 0.1.8 updater acceptance. |
| Linux | [Headless CLI and service](../operations/HEADLESS.md) plus server and worker archive build paths. | R26 records native Linux checks on named snapshots. |
| Mobile | Android and iOS clients connect to the same backend. | R27 records Android emulator checks. R28 records simulator launch evidence and outstanding iOS functional checks. |

Release packaging supports different asset sets. Windows Preview publishes the
desktop setup executable and checksum. Server and worker archives are separate
build outputs. See [installation](../operations/INSTALLATION.md) for requirements.
