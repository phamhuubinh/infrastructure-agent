# Tools

## Current catalog

Tool-capable models in Chat, Project and Device Chat use `tools.enable` to load
scoped schemas for the current request. Execution requires valid scope and permissions.

| Family | Role |
| --- | --- |
| Knowledge/RAG | Scoped documents and exact reads |
| Calculator | Deterministic arithmetic |
| Internet | Search/fetch evidence |
| Windows/Linux commands | PowerShell/cmd/sh/bash on one exact machine |
| Scheduler | Read-only scheduled runtime requests and task management |
| Optional MCP | Configured external tools in the same registry |
| Endpoint conveniences | Existing files/process/browser/desktop capabilities |

The primary OS contract is [system.command.run/status/cancel](../architecture/SYSTEM_COMMANDS.md),
through workers or configured Linux SSH. It accepts actual command text rather
than requiring a specialized operation for every system task.
Dedicated monitoring adapters are removed from the target catalog; do not add
replacement product-specific monitoring integrations.

## Source status

Generic commands are implemented for supported targets. Configured Linux SSH
probes and endpoint convenience operations also remain registered where enabled.
Dedicated Grafana/Zabbix adapters have been removed.
See [implementation inventory](../development/IMPLEMENTATION_STATUS.md).

## Model-driven workflow

A user may ask to inspect Windows services, find Linux disk usage or fix a
configuration. The model chooses a suitable command for the actual shell and
machine, receives bounded stdout/stderr and exit/timeout state, and verifies the
relevant result. It does not need a separate AI agent or an intent router.

Raw commands are mutation-capable. read_only and scheduler cannot dispatch them;
confirm binds the exact command/target, while auto obeys explicit target capability
and OS rights. Status observations never relaunch the process.

[Endpoint conveniences](ENDPOINTS.md) and [legacy fixed Linux tools](LINUX.md) remain
implementation references. [MCP](../operations/MCP.md) and
[Scheduler](../architecture/SCHEDULER.md) retain their existing scope and policy.
