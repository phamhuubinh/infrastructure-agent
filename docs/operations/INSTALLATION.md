# Installation

## Release channels

Windows desktop Preview 0.1.8 is the latest published desktop installer. Stable 0.1.2 contains older server archives. Use the release checksums and the [update and recovery procedure](WINDOWS_UPDATES.md). The current source version is 0.1.5 and includes later maintenance fixes. Verify asset availability on the [Releases page](https://github.com/phamhuubinh/infrastructure-agent/releases).

## Windows desktop app

The Windows x64 desktop build includes WebView2 integration and a bundled Orion
backend. Install the NSIS artifact, or extract the desktop ZIP and open `Orion.exe`
with the adjacent backend directory and loader DLL in place. The target machine
needs the WebView2 runtime. Python, Node.js and npm are build tools for this app.

Orion opens its local backend by default. Use Settings to add a remote Orion
server and enroll with a code from its owner. Native session credentials live in
Windows Credential Manager. The local backend keeps its database and logs under
`%LOCALAPPDATA%\io.orion.desktop\managed`.

Close Orion before installing a newer build or replacing a portable directory.
The NSIS uninstaller removes the app installation. Retain the managed data
directory to reuse the local database on a later install.

In the desktop app's local backend, `local:windows` identifies the current PC.
Ask Orion to inspect this PC and choose **Hỏi trước khi sửa** to review the exact
PowerShell or CMD command. Each shell run follows the current session's policy
and uses the current Windows account's permissions. Device Chat and configured
SSH targets retain their own bindings.

For a development build, use Windows x64 with Rust, Microsoft C++ Build Tools
and the Windows SDK. Use a standalone CPython 3.12 installation for PyInstaller.
A Python interpreter bundled with another application can build an executable
that starts but fails when its first HTTP client is initialized. Verify chat
and worker pairing with the exact frozen binaries. Build the backend wheel with `scripts/refactor/dev.py build
--backend-only`, then use `scripts/desktop/build_sidecar.py` to stage it at
`release-work/managed-backend`. From `ui`, run `npm ci` and `npm run desktop:build`.
`scripts/desktop/portable.py` packages the app, WebView2 loader and exact sidecar
files into a checksummed ZIP. For a private unsigned installer, run
`npm run desktop:build -- --debug --bundles nsis --no-sign`.
See [implementation status](../development/IMPLEMENTATION_STATUS.md) for current validation boundaries.

## CLI and web installation from a release

Download the archive for your platform from the matching GitHub Release. Orion needs
Python 3.12 or newer. No Git, Node.js, npm, or source checkout is needed on the target.

Linux x86_64:

```bash
tar -xzf orion-<version>-linux-x86_64.tar.gz
cd orion-<version>-linux-x86_64
./install.sh
orion
```

Native Windows x64 PowerShell:

```powershell
Expand-Archive .\orion-<version>-windows-x64.zip -DestinationPath .
cd .\orion-<version>-windows-x64
.\install.ps1
orion
```

The release installers verify the bundled wheel and every packaged UI file against
`release-manifest.json` before installing anything. They create or reuse an install-owned
virtual environment, install the bundled wheel and copy the prebuilt UI. With
Python 3.12, the standard install uses the hash-verified dependency lock in the
archive. Newer Python versions and the optional semantic extra resolve dependencies
from wheel metadata. First installation needs network access for uncached packages.
E5 semantic retrieval is optional:
`--with-embeddings` (Linux) or `-WithEmbeddings` (Windows) installs the `semantic` extra
and calls `orion model install embeddings` to provision the pinned model. E5 is never
included in release archives. A verified cache is reused; corrupt data is repaired by the
model installer. When explicitly requested, provisioning failure fails installation.

The default Linux prefix is `~/.local/share/orion-install`; Windows uses
`%LOCALAPPDATA%\Orion\install`. Use `./install.sh --prefix /path/to/install` or
`.\install.ps1 -Prefix 'C:\Path With Spaces\Orion'` for another location. A custom prefix
does not change the user launcher unless `--global-launcher` or `-GlobalLauncher` is also
specified. The Linux launcher is `~/.local/bin/orion` (or `XDG_BIN_HOME/orion`). The Windows
launcher is `%LOCALAPPDATA%\Orion\bin\orion.cmd` and that directory is added once to the
user PATH. Existing unrelated launchers are never overwritten. Repeating installation is safe.

`ORION_PYTHON` chooses Python explicitly. `ORION_DATA_DIR` and `XDG_DATA_HOME` keep their
normal application-data meanings; model data stays outside the installation prefix. Installing
does not enable hybrid retrieval, run semantic indexing, or start the server. Remote Access v1
retains loopback by default and its normal authentication and non-loopback checks.

To update, stop Orion and rerun the newer archive installer with the same prefix.
To uninstall, stop Orion and run `python payload.py uninstall --prefix INSTALL_PREFIX`
from the extracted archive with Python outside that prefix. Add `--launcher LAUNCHER_PATH`
to remove the matching managed launcher. Application data is separate from the
installation and can be reused by a later install.

The release manifest records the version, exact source commit, platform, wheel SHA-256, and
individual UI file SHA-256 digests. `SHA256SUMS` covers both final archives. Compare an archive
with that checksum file before extracting when transferring it outside GitHub Releases.

## Source/developer installation

For a Linux installation that only needs the API and terminal client, follow
[the headless setup](HEADLESS.md) to install just the backend wheel and run
`orion serve` directly or through systemd.

From a repository checkout, use `./install.sh` on Linux or `.\install.ps1` in Windows
PowerShell. These source installers require Python 3.12+, Node.js 22.12+, and npm. They
install the backend editable and build the UI locally. `--no-dev`/`-NoDev` omits developer
dependencies. Source installation supports the same optional embedding flags and runtime.
Existing environments can install `./backend[semantic]` (source) or the matching release
wheel's `[semantic]` extra, then run `orion model install embeddings`. Ordinary Chat,
Projects, lexical/exact knowledge and data export/import need neither E5 nor its dependencies.

## Publishing CLI, web and worker bundles

For a Stable release, set `backend/src/orion/_version.py` to an X.Y.Z version
greater than all published Stable and Preview desktop versions. After merging,
run **CI** and **Windows CI** manually on that exact `main` commit. Dispatch
**Release bundles** with the same version and the Stable signing environment
configured. The workflow builds and checks the server, worker and signed Windows
updater artifacts before creating the GitHub Release. An existing tag must point
to that commit. The workflow uses `gh release create`, so an existing release needs
a separate reviewed asset-update operation.

For package checks during development, use [the testing guide](../development/TESTING.md).
Use [the local Preview runbook](PREVIEW_SIGNING.md) for personal Windows Preview builds.

## Lightweight endpoint installation

Windows/Linux `orion-worker` archives use Python 3.12+, one executor-only wheel
and `install.py`. No full server, UI, Node or E5 installation is required. Updates
preserve worker data; see [ENDPOINTS.md](ENDPOINTS.md).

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
