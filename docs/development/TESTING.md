# Testing

## Testing pyramid

### Unit

Test:

- context assembly;
- deterministic model-input byte proxies for initial, resumed, and long-history turns;
- bounded model-visible ToolResult projection while canonical persistence stays complete;
- aggregate current-turn budgeting across many tool calls;
- complete historical user-turn boundaries, including an oversized tool turn;
- tool-call/result pairing, duplicate-ID rejection, collection counts, and exact
  `SourceRef` preservation under projection;
- registry/provider schema cache mutation isolation;
- tool registry;
- tool schema conversion;
- provider adapters;
- ToolResult normalization;
- project source scoping;
- document parsers/chunking/retrieval components;
- persistence.

### Contract

Verify each registered tool can be serialized to every supported provider adapter and dispatched back to the correct handler.

### Runtime vertical slices

Use fake model + fake tools:

```text
direct chat → final
chat → one tool → final
chat → several tools → final
project → project RAG → final
project → RAG + calculator → final
tool failure → model explains/uses fallback
```

### RAG

Test:

- session-source isolation;
- project-source isolation;
- exact document read;
- semantic search;
- cross-document comparison fixtures;
- deletion/reindex recovery;
- citation metadata.

### Live model

Run narrow live probes only after deterministic runtime tests pass.

Live tests should prove the configured model can naturally use model-facing tool schemas without special keyword routing.

## Current commands

Use the Python and Node versions in `.python-version` and `.node-version`.
Run these commands from the repository root on Windows or Linux.

```text
python scripts/refactor/dev.py bootstrap
python scripts/refactor/dev.py check
```

Add `--backend-only` to omit the UI steps. Windows uses a focused native backend
regression suite. Linux runs the complete backend suite and, with the UI
enabled, the isolated operations lifecycle check. The Make targets assume a
POSIX shell and `.venv/bin`.

For manual testing from an editable checkout, start or restart `orion web` after changing
frontend source. Startup builds and replaces the packaged `.orion-ui` automatically; do not
copy `ui/dist/client` by hand. Installed runtime uses the bundle prepared by `install.sh`.

## Hosted CI

CI and Windows CI are manually dispatched. Check runs against the exact
candidate SHA. See [branch protection](../operations/BRANCH_PROTECTION.md)
for the active rules and historical settings payload. Offline CI exercises
source and fixture behavior. The `acceptance-extra` job runs the packaged UI in
Chromium and WebKit after the source installer builds it. The Playwright test
image supplies both browsers and their Linux dependencies. Keep its version
aligned with the Python Playwright entry in `scripts/refactor/locks/dev.txt`.
Live model quality requires separate validation.

## Native Windows installer gate

The manually dispatched **Windows CI / windows-smoke** job runs on
`windows-latest`. Its focused regression suite covers the scheduler and Remote
Access route policy, including IANA/DST behavior backed by the packaged
`tzdata` dependency.

The job parses the source/release installers with Windows PowerShell, then exercises
the source installer with real Python 3.12 discovery, venv creation/reuse, `npm.cmd`
UI builds, and installation/data paths containing spaces. The source checkout also
lives in a path containing spaces. It builds a wheel and archives with the
existing release payload builder from a separate clean checkout of the same commit,
using the UI already built by source smoke. It verifies the Windows archive checksum, extracts
it outside the checkout, and runs the same installer/runtime probes on that bundle.
The **Release bundles / smoke-windows** job uses the same probes.

Before installing dependencies, both Windows jobs execute the actual launcher
filesystem statements from both installers in isolation. This deterministic test
covers first creation, unchanged rerun, replacement with a different managed target,
and refusal of unrelated, empty, and incorrectly cased ownership markers. It checks
temporary-file cleanup and never changes user PATH. Managed launchers use
`File.Replace` with a same-directory staged file; first creation uses `File.Move`.
PowerShell's `[NullString]::Value` supplies the null backup filename required by
`File.Replace` rather than an empty string.
The ownership check explicitly disposes its reader before replacement, avoiding
Windows PowerShell 5's lazy `ReadLines` pipeline holding the destination open.
Interpreter and source build-tool discovery uses the first PATH match when
Windows has several copies of an executable installed.

Both installers are run twice with default settings and no model provisioning,
then with explicit embedding opt-in, a deterministic provisioning failure and an
unrelated launcher. Checks cover the managed
`%LOCALAPPDATA%\Orion\bin\orion.cmd`, launcher `help`, current-process PATH,
case/quote/environment-variable/trailing-slash user PATH deduplication, retention
of unrelated PATH entries, and failure before publishing a launcher. A snapshot
of the original user PATH registry value and type is restored in `finally`, even
when the installer exits its PowerShell process. Installation/data/launcher paths
are temporary; no preexisting Orion state is required.

A temporary `sitecustomize.py` replaces the model provisioning function only for
`orion model install embeddings`, records each invocation, and deterministically
succeeds or fails. It blocks that process's model download boundary before import,
and aborts on import failure. No E5 files are downloaded. Python dependencies and
source UI dependencies are installed normally; this is not a fully offline gate.

The runtime probe checks Remote Access configuration parsing with a disposable
password hash, verifies the actual listener is only `127.0.0.1`, and fetches
`/api/health`, the packaged HTML, and a JavaScript asset without a login cookie.
Browser opening is suppressed. Release smoke forbids invoking source build tools.

To run on a native Windows machine with Python 3.12 and Node.js 22.12+:

```powershell
.\scripts\windows\installer-check.ps1 -ParseOnly
.\scripts\windows\test-launcher.ps1
python scripts/windows/installer_smoke.py "$PWD"
python scripts/release/smoke.py 'C:\Extracted Release With Spaces\orion-<version>-windows-x64' windows-x64
```

Linux/static checks do not establish Windows acceptance. Issue #159 requires a
successful native GitHub Actions run of these scenarios before it can be closed.

## Scheduler v1 deterministic checks

```bash
PYTHONPATH=backend/src .venv/bin/python -m pytest backend/tests/test_scheduler.py backend/tests/test_scheduler_api.py backend/tests/test_remote_access.py
```

These tests use injected UTC clocks, wake waiters and the scripted model backend;
they do not wait on real schedule minutes or call a live external model.

## Endpoint gates

`pytest backend/tests/test_endpoints.py backend/tests/test_endpoint_native.py`
checks deterministic pairing/protocol/policy/worker contracts. Provision Chromium
explicitly with `python -m playwright install chromium`; native integration uses
`ORION_NATIVE_TESTS=1` and Xvfb on Linux or Windows desktop in CI. CI installs/builds
the executor wheel, then `scripts/worker/smoke.py` tests the extracted artifact
through real pairing/WebSocket/system/file/revoke/update/uninstall flows. Release
workflow smokes both worker archives and existing full Orion bundles before publish.

Remote Endpoint v1's primary mode is a zero-install **Remote Control** portable
worker with temporary in-memory credentials, foreground Disconnect/Exit and
explicit remembered mode. Its endpoint workspace contains Device Chat, Desktop,
Files, Processes, Browser and Connection. Device Chat uses the same canonical
ChatRuntime with persisted server-owned endpoint binding, separate history/mutation
mode and no Project/attachments. Cross-device endpoint calls are rejected.
Portable platform artifacts carry version/source SHA/checksums; source builds
without compatible release metadata show unavailable. Confirmed End & forget
removes endpoint-owned metadata/history under existing active-request safeguards.
See the endpoint operations/architecture reference for platform prerequisites,
cleanup/expiry, download integrity and native artifact smoke coverage.
