# Quickstart

For the Windows desktop app, install the x64 setup executable from a Windows
Preview release. See the [desktop requirements](operations/INSTALLATION.md#windows-desktop-app).

For the standalone CLI and web server, use a release that provides your
platform's server archive. On Linux:

```bash
tar -xzf orion-<version>-linux-x86_64.tar.gz
cd orion-<version>-linux-x86_64
./install.sh
orion
```

On Windows PowerShell:

```powershell
Expand-Archive .\orion-<version>-windows-x64.zip -DestinationPath .
cd .\orion-<version>-windows-x64
.\install.ps1
orion
```

Python 3.12+ is required during release installation. The first install needs network
access for uncached dependencies. E5 is optional: use `--with-embeddings` on Linux or
`-WithEmbeddings` on Windows to install semantic dependencies and the pinned model.
The model is stored as application data outside the repository; reruns reuse the verified
cache. Installation does not run semantic indexing or enable hybrid retrieval.
`orion model install embeddings` repairs or reprovisions an opted-in model.

Orion opens in your default browser when it is ready.

Developers using a source checkout can run the root `install.sh` or `install.ps1` instead;
those scripts require Node.js 22.12+ and npm to build the UI.

Common commands are:

```text
orion          Start Orion
orion web      Start Orion
orion log      Show Orion logs
orion help     Show this help
orion --version  Show installed Orion version
```


## Development checks

From a checkout, use the cross-platform [development commands](development/TESTING.md)
with the pinned Python and Node versions.

```text
python scripts/refactor/dev.py bootstrap
python scripts/refactor/dev.py check
```

## Chat and Project behavior

```text
message
→ direct answer or the model enables capabilities with tools.enable
→ model selects tools from the enabled schemas
→ Orion executes the registered tool
→ ToolResult back to the same model
→ repeat as useful
→ final answer
```

There is no manual tool selection step in Chat or Project.

## Pair a remote device

Enable `ORION_ENDPOINTS=1`, create a token in Thiết bị, install the matching worker,
run configure, pair (interactive token prompt), then run. Ask Chat: “List endpoints
and inspect the system on Lab Linux.” Enable only the local roots/capabilities
needed; see [endpoint quickstart](operations/ENDPOINTS.md).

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
