# Orion documentation

Use the product and operations pages for current behavior. The implementation status records what was verified and on which platform. The original redesign plans and intermediate reports remain in Git history.

| Area | Start here |
| --- | --- |
| Product | [Product surfaces](PRODUCT.md), [tool reference](tools/README.md), [glossary](reference/GLOSSARY.md) |
| Installation | [Quickstart](QUICKSTART.md), [installation and release channels](operations/INSTALLATION.md), [headless CLI](operations/HEADLESS.md) |
| Operations | [Local run](operations/LOCAL_RUN.md), [configuration](operations/CONFIGURATION.md), [models](operations/MODELS.md), [remote access](operations/REMOTE_ACCESS.md), [paired workers](operations/ENDPOINTS.md), [SSH](operations/SSH_COMMANDS.md), [MCP](operations/MCP.md), [RAG](operations/RAG_SERVICE.md), [troubleshooting](operations/TROUBLESHOOTING.md) |
| Architecture | [Overview](architecture/OVERVIEW.md), [contracts](architecture/CONTRACTS.md), [API](architecture/BACKEND_API.md), [runtime](architecture/CHAT_RUNTIME.md), [tool system](architecture/TOOL_SYSTEM.md), [security](architecture/SECURITY_LOCAL_FIRST.md), [decisions](decisions/README.md) |
| Development | [Contributing](../CONTRIBUTING.md), [engineering rules](development/ENGINEERING_RULES.md), [source layout](development/TARGET_CODE_LAYOUT.md), [tests](development/TESTING.md), [acceptance criteria](development/ACCEPTANCE_CRITERIA.md) |
| Maintenance | [Repository instructions](../AGENTS.md), [implementation and evidence](development/IMPLEMENTATION_STATUS.md), [CI and publication](development/CI_EVIDENCE.md), [branch rules](operations/BRANCH_PROTECTION.md), [Windows update and recovery](operations/WINDOWS_UPDATES.md), [audit](refactor/audit/SUMMARY.md) |

For API consumers use the [generated OpenAPI contract](../ui/openapi.json) and [SDK contract](architecture/SDK.md). For Windows Preview maintainers use the [signing runbook](operations/PREVIEW_SIGNING.md).
