# Contributing

Orion is in maintenance mode. Scope contributions to a reproducible defect, security, compatibility, stability or an explicitly requested change. Include the symptoms, affected platforms, cause and checks performed. Preserve application data and existing API, installer, worker and updater contracts where practical.

## Develop and verify

Use the pinned Python and Node versions. From the repository root run the commands relevant to your change.

```sh
python scripts/refactor/dev.py doctor
python scripts/refactor/dev.py bootstrap
python scripts/refactor/dev.py check
python scripts/refactor/dev.py build
```

Consult [Testing](docs/development/TESTING.md) for platform-specific checks and how to regenerate the OpenAPI and TypeScript SDK. When a dependency change requires a lock update, use `python scripts/refactor/dev.py lock` and review the affected platform markers and hashes.

Read the [repository instructions](AGENTS.md), [engineering rules](docs/development/ENGINEERING_RULES.md) and contracts for the paths you change. Keep diffs focused. Check dynamic consumers before retiring code. Exclude user data, credentials and build output from contributions.

Open a PR with the checks run and any verification limits. Maintainers run CI for the commit under review. Follow the [CI and release procedure](docs/development/CI_EVIDENCE.md) for publication.
